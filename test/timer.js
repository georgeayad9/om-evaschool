// ===================== Assessment timer (Dec 2026) =====================
// Each bench has its own clock: Waiting → ▶ Start → Working → ✋ Check (time paused) → ✓ Correct (done, saved)
// or ✗ Not yet (back to working). When a student is done, the next student of that bench starts with their own Start.
// The laptop keeps the clocks and drives the TV (timer-tv.html, same browser storage). A phone can be a remote:
// the laptop opens a code (Timer.gs), the phone sends taps, the laptop applies them about every 1.5 s.
// Leaderboard: fastest first-attempt times for the competency across every class of the same grade (Timer.gs).
(function () {
  "use strict";
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const mmss = ms => { ms = Math.max(0, ms || 0); const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
  // stopwatch: minutes:seconds and hundredths (the hundredths drawn smaller)
  const sw = ms => { ms = Math.max(0, Math.floor(ms || 0)); return mmss(ms) + '<small class="tzCs">.' + String(Math.floor(ms / 10) % 100).padStart(2, "0") + "</small>"; };
  const LOCK = {};
  let O = null, S = null, ov = null, tick = null, sync = null, dirty = false, REMOTE = null, skew = 0;

  // ---------- the clock of one bench ----------
  const now = () => Date.now() + (REMOTE ? skew : 0);
  const elapsed = c => !c ? 0 : (c.acc || 0) + (c.st === "run" && c.t0 ? now() - c.t0 : 0);
  function apply(op, b, v) {          // every change goes through here (laptop taps and phone taps)
    if (op === "limit") { S.limit = Number(v) || 0; return save(); }
    if (op === "startAll") {                    // every bench whose student is waiting starts at the same moment
      const t = now(); let n = 0;
      S.benches.forEach(B => { const c = B.cur; if (c && c.st === "wait") { c.st = "run"; c.t0 = t; c.acc = 0; n++; } });
      if (n) save(); return;
    }
    if (op === "show") { S.show = v === "board" ? "board" : "timers"; if (S.show === "board" && !REMOTE) loadBoard(); return save(); }
    const B = S.benches.find(x => x.b === b); if (!B || !B.cur) return;
    const c = B.cur, t = now();   // on the phone: the laptop's clock (instant feedback, the laptop's time still counts)
    if (op === "start" && c.st === "wait") { c.st = "run"; c.t0 = t; c.acc = 0; }
    else if (op === "check" && c.st === "run") { c.acc += t - c.t0; c.st = "check"; c.t0 = 0; }
    else if (op === "notyet" && c.st === "check") { c.st = "run"; c.t0 = t; c.tries = (c.tries || 0) + 1; }
    else if (op === "ok" && (c.st === "check" || c.st === "run")) { if (c.st === "run") c.acc += t - c.t0; c.st = "done"; c.t0 = 0; result(B, c, "done"); }
    else if (op === "dnf" && (c.st === "check" || c.st === "run" || c.st === "wait")) { if (c.st === "run") c.acc += t - c.t0; c.st = "dnf"; c.t0 = 0; result(B, c, "dnf"); }
    else if (op === "undo" && (c.st === "done" || c.st === "dnf")) { c.st = "check"; S.results = S.results.filter(r => !(r.name === c.name && r.bench === B.b)); }
    else if (op === "next" && (c.st === "done" || c.st === "dnf")) { B.i++; B.cur = B.queue[B.i] ? { name: B.queue[B.i], st: "wait", acc: 0, t0: 0 } : null; }
    else return;
    save();
  }
  function result(B, c, res) {
    S.results = S.results.filter(r => r.name !== c.name).concat({ name: c.name, bench: B.b, ms: c.acc, res, at: Date.now() });
    if (!S.demo) (S.pending = S.pending || []).push({ student: c.name, bench: B.b, ms: c.acc, result: res });
    flush();
  }
  async function flush() {            // finish times go to the school server (kept and retried when offline)
    if (REMOTE || !S || !S.pending || !S.pending.length) return;
    const p = S.pending.slice();
    for (const x of p) { try { await O.call("timerSave", Object.assign({ assessmentId: S.id }, x)); S.pending = S.pending.filter(y => y !== x); } catch (e) { break; } }
    store();
  }
  async function loadBoard() {
    let list = [];
    if (!S.demo) { try { list = (await O.call("timerBoard", { code: S.code, cls: S.cls })).list || []; } catch (e) { list = []; } }
    // today's times count straight away (first attempts only), even before the server has them
    if (S.attempt === 1) S.results.filter(r => r.res === "done").forEach(r => {
      const k = r.name.toLowerCase(), have = list.find(x => String(x.student).toLowerCase() === k), sec = Math.round(r.ms / 10) / 100;
      if (!have) list.push({ student: r.name, cls: S.cls, bench: r.bench, seconds: sec, today: true });
      else if (sec <= have.seconds) Object.assign(have, { seconds: sec, today: true, bench: r.bench, cls: S.cls });
    });
    S.board = list.sort((a, b) => a.seconds - b.seconds).slice(0, 5); save();
  }
  function store() { if (!S || REMOTE) return; try { localStorage.setItem("timer:" + S.id, JSON.stringify(S)); localStorage.setItem("timerTV", JSON.stringify(S)); } catch (e) {} }
  function save() { S.v = (S.v || 0) + 1; S.now = Date.now(); dirty = true; store(); draw(); }

  // ---------- who sits where: the class's bench plan, extra students go to the lightest benches ----------
  async function queues(a) {
    let w = null, plan = {};
    try {
      const D = await O.call("benchGet", {});
      for (const ws of D.workshops) { const p = (D.plans.find(x => x.workshop === ws.id && x.cls === a.cls) || {}).plan; if (p && Object.keys(p).length) { w = ws; plan = p; break; } }
      if (!w) w = D.workshops[0] || null;
    } catch (e) { w = null; }
    const benches = w ? w.benches.filter(b => !(w.state || {})[b]) : Array.from({ length: 8 }, (_, i) => String(i + 1));
    const left = new Set(a.students), Q = {};
    benches.forEach(b => { Q[b] = (plan[b] || []).filter(n => left.has(n)); Q[b].forEach(n => left.delete(n)); });
    [...left].forEach(n => { const b = benches.slice().sort((x, y) => Q[x].length - Q[y].length)[0]; Q[b].push(n); });
    return { ws: w ? (/workshop$/i.test(w.name) ? w.name : w.name + " workshop") : "Workshop",
      benches: benches.filter(b => Q[b].length).map(b => ({ b, queue: Q[b], i: 0, cur: { name: Q[b][0], st: "wait", acc: 0, t0: 0 } })) };
  }

  // ---------- the panel (laptop, or the phone as a remote) ----------
  function css() {
    if (document.getElementById("tzCss")) return;
    const s = document.createElement("style"); s.id = "tzCss";
    s.textContent = `
#tzOv{position:fixed;inset:0;z-index:97;background:rgba(0,0,0,.45);display:flex;justify-content:center;align-items:stretch}
#tzOv .tzIn{background:var(--card,#fff);color:var(--ink,#18181b);width:min(860px,100%);overflow:auto;padding:14px 16px calc(18px + env(safe-area-inset-bottom))}
@media (min-width:760px){#tzOv{align-items:center}#tzOv .tzIn{max-height:94vh;border-radius:18px}}
.tzTop{display:flex;align-items:flex-start;gap:10px}.tzTop h2{flex:1;margin:0;font-size:18px}.tzTop small{display:block;font-size:12.5px;color:var(--muted,#71717a);font-weight:400}
.tzX{border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:inherit;border-radius:10px;width:38px;height:38px;font-size:18px;cursor:pointer}
.tzBar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:10px 0}.tzBar button,.tzBar select{border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:inherit;border-radius:10px;padding:8px 12px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;min-height:40px}
.tzBar .on{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .tzBar .on{background:#fafafa;color:#18181b}
.tzCode{font-size:13px;color:var(--muted,#71717a)}.tzCode b{font-size:18px;color:var(--ink,#18181b);letter-spacing:3px}
.tzB{border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:9px 11px;margin:0 0 8px}.tzB.run{border-color:#18181B}.tzB.check{border-color:#F59E0B;background:#FFFBEB}.tzB.done{border-color:#16A34A;background:#F0FDF4}.tzB.dnf{opacity:.7}
[data-theme="dark"] .tzB.check{background:#2b2210}[data-theme="dark"] .tzB.done{background:#12301d}
.tzH{display:flex;align-items:center;gap:10px}.tzH>b{font-size:17px;min-width:34px}.tzH .nm{flex:1;min-width:0;direction:rtl;text-align:right;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tzH .tm{font:700 20px ui-monospace,Menlo,monospace;min-width:100px;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.tzCs{font-size:.7em;opacity:.75}.tzH small{display:block;font-size:11px;color:var(--muted,#71717a);font-weight:400;direction:ltr;text-align:right}
.tzA{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;margin-top:7px}.tzA button{border:0;border-radius:10px;padding:10px 14px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;min-height:44px}
.tzA button{text-decoration:none;box-shadow:none}.tzA .tzGo{background:#18181B;color:#fff}.tzA .tzCk{background:#FDE68A;color:#78350F}.tzA .tzOk{background:#16A34A;color:#fff}.tzA .tzNo{background:#FEE2E2;color:#991B1B}.tzA .tzLt{background:transparent;color:var(--muted,#71717a);font-weight:600;padding:10px 6px}
[data-theme="dark"] .tzA .tzGo{background:#fafafa;color:#18181b}
.tzR{margin:14px 0 0}.tzR b{font-size:14px}.tzR div{display:flex;justify-content:space-between;font-size:13.5px;padding:5px 0;border-bottom:1px solid var(--line,#e4e4e7)}
.tzMsg{font-size:13px;color:#B91C1C;min-height:16px;margin:4px 0}`;
    document.head.appendChild(s);
  }
  function btns(B) {
    const c = B.cur, next = B.queue[B.i + 1];
    if (!c) return `<div class="tzA"><span class="tzCode">Bench finished</span></div>`;
    if (c.st === "wait") return `<div class="tzA"><button class="tzLt" data-op="dnf" data-b="${esc(B.b)}">Absent / skip</button><button class="tzGo" data-op="start" data-b="${esc(B.b)}">▶ Start</button></div>`;
    if (c.st === "run") return `<div class="tzA"><button class="tzLt" data-op="dnf" data-b="${esc(B.b)}">Did not finish</button><button class="tzCk" data-op="check" data-b="${esc(B.b)}">✋ Check</button></div>`;
    if (c.st === "check") return `<div class="tzA"><button class="tzNo" data-op="notyet" data-b="${esc(B.b)}">✗ Not yet · continue</button><button class="tzOk" data-op="ok" data-b="${esc(B.b)}">✓ Correct · done</button></div>`;
    return `<div class="tzA"><button class="tzLt" data-op="undo" data-b="${esc(B.b)}">Undo</button>${next ? `<button class="tzGo" data-op="next" data-b="${esc(B.b)}">Next: ${esc(next)}</button>` : `<button class="tzLt" data-op="next" data-b="${esc(B.b)}">Close bench</button>`}</div>`;
  }
  const label = { wait: "waiting", run: "working", check: "checking · time paused", done: "done ✓", dnf: "did not finish" };
  function draw() {
    if (!ov || !S) return;
    const done = S.results.filter(r => r.res === "done").sort((a, b) => a.ms - b.ms), total = S.benches.reduce((a, B) => a + B.queue.length, 0);
    ov.querySelector(".tzIn").innerHTML = `<div class="tzTop"><h2>⏱ ${esc(S.code)} ${esc(S.name)} · ${esc(S.cls)}${S.demo ? " · demo" : ""}<small>${REMOTE ? "Phone remote · the laptop keeps the clocks" : esc(S.ws)} · ${done.length} of ${total} done${S.attempt > 1 ? " · retake: not on the leaderboard" : ""}</small></h2><button type="button" class="tzX" data-tm="close" aria-label="Close">✕</button></div>
      <div class="tzBar">${S.benches.some(B => B.cur && B.cur.st === "wait") ? `<button type="button" class="on" data-tm="startAll">▶ Start all (${S.benches.filter(B => B.cur && B.cur.st === "wait").length})</button>` : ""}${REMOTE ? "" : `<button type="button" data-tm="tv">Show on TV</button>`}
        <button type="button" data-tm="show" class="${S.show === "board" ? "on" : ""}">${S.show === "board" ? "Leaderboard on TV ✓" : "Leaderboard"}</button>
        <select data-tm="limit" aria-label="Time limit"><option value="0">No time limit</option>${[15, 20, 30, 45, 60, 90].map(m => `<option value="${m * 60000}" ${S.limit === m * 60000 ? "selected" : ""}>${m} min limit</option>`).join("")}</select>
        ${REMOTE ? `<span class="tzCode">Linked · code <b>${esc(REMOTE.code)}</b></span>` : S.link ? `<span class="tzCode">Phone remote code <b>${esc(S.link)}</b> · on the phone: Assess → ⏱ Timer remote</span>` : `<button type="button" data-tm="link">Use my phone as remote</button>`}</div>
      <div class="tzMsg" aria-live="polite">${esc(S.msg || "")}</div>
      ${S.benches.map(B => { const c = B.cur || {}; const over = S.limit && elapsed(c) > S.limit && (c.st === "run" || c.st === "check");
        return `<div class="tzB ${esc(c.st || "dnf")}"><div class="tzH"><b>${esc(B.b)}</b><span class="nm">${esc(c.name || "—")}<small>${esc(label[c.st] || "finished")} · student ${Math.min(B.i + 1, B.queue.length)} of ${B.queue.length}</small></span>
          <span class="tm" data-tmt="${esc(B.b)}" style="${over ? "color:#DC2626" : ""}">${c.name ? sw(elapsed(c)) : ""}</span></div>${btns(B)}</div>`; }).join("")}
      ${done.length ? `<div class="tzR"><b>Finished (fastest first)</b>${done.map((r, i) => `<div><span><b style="display:inline-block;min-width:22px">${i + 1}</b> <span dir="auto">${esc(r.name)}</span></span><span>${esc(r.bench)} · ${sw(r.ms)}</span></div>`).join("")}</div>` : ""}`;
  }
  function tickNow() {
    if (!ov || !S) return;
    ov.querySelectorAll("[data-tmt]").forEach(el => { const B = S.benches.find(x => x.b === el.dataset.tmt); if (B && B.cur) { el.innerHTML = sw(elapsed(B.cur)); el.style.color = S.limit && elapsed(B.cur) > S.limit && (B.cur.st === "run" || B.cur.st === "check") ? "#DC2626" : ""; } });
  }
  async function onClick(e) {
    const t = e.target, op = t.closest("[data-op]"), tm = t.closest("[data-tm]");
    if (op) {
      const k = op.dataset.b, t = Date.now(); LOCK[k] = LOCK[k] || 0;
      if (t - LOCK[k] < 800) return;                 // a double tap must not press the button that replaces Check
      LOCK[k] = t;
      if (op.dataset.op === "dnf" && !window.confirm("Mark this student as not finished?")) return; return tap(op.dataset.op, op.dataset.b);
    }
    if (!tm) return;
    const k = tm.dataset.tm;
    if (k === "close") { close(); return; }
    if (k === "join") return join();
    if (k === "practice") { const o = O; close(); return demo(o); }
    if (k === "tv") return openTv();
    if (k === "startAll") return tap("startAll", "");
    if (k === "show") return tap("show", "", S.show === "board" ? "timers" : "board");
    if (k === "link") {
      try { const r = await O.call("timerLink", { assessmentId: S.id, state: S }); S.link = r.code; S.msg = ""; startSync(); }
      catch (err) { S.msg = "The phone remote needs internet: " + err.message; }
      store(); draw();
    }
  }
  function onChange(e) { if (e.target.matches('[data-tm="limit"]')) tap("limit", "", e.target.value); }
  async function tap(op, b, v) {
    if (!REMOTE) return apply(op, b, v);
    // the phone shows the change at once; laptop answers older than this tap are ignored for a few seconds
    const id = Date.now() * 10 + Math.floor(Math.random() * 10);
    REMOTE.hold = { id, until: Date.now() + 8000 };
    try { const keep = S.pending; apply(op, b, v); S.pending = keep; } catch (e) {}
    try { await O.call("timerCmd", { code: REMOTE.code, cmd: { op, bench: b, v, id } }); S.msg = ""; setTimeout(pullRemote, 300); }
    catch (err) { S.msg = err.message; draw(); }
  }
  // laptop: send the state when it changed, apply the phone's taps
  function startSync() {
    clearInterval(sync);
    let busy = false;
    const once = async () => {
      const beat = Date.now() - (S.pushed || 0) > 8000;
      if (dirty || beat) { S.now = Date.now(); S.pushed = S.now; }
      const send = dirty || beat; dirty = false;
      const r = await O.call("timerSync", { code: S.link, state: send ? S : undefined });
      if (r.srv) S.off = Date.now() - r.srv;                    // laptop clock − server clock (the phone uses it)
      (r.cmds || []).forEach(c => { apply(c.op, c.bench, c.v); if (c.id) { S.ack = Math.max(S.ack || 0, c.id); dirty = true; } });
      return (r.cmds || []).length;
    };
    sync = setInterval(async () => {
      if (!S || !S.link || busy) return;
      busy = true;
      try { if (await once() && dirty) await once(); flush(); }  // the phone's taps: the new state goes back straight away
      catch (e) { /* offline: the laptop keeps working; the phone sees nothing until it is back */ }
      busy = false;
    }, 700);
  }
  // phone: read the laptop's state
  async function pullRemote() {
    if (!REMOTE) return;
    if (REMOTE.busy) return; REMOTE.busy = true;
    try {
      const r = await O.call("timerRemote", { code: REMOTE.code, since: REMOTE.v == null ? undefined : REMOTE.v });
      const st = r.state;
      if (st && st.benches) {
        const h = REMOTE.hold;
        if (!(h && Date.now() < h.until && (Number(st.ack) || 0) < h.id)) {   // only once the laptop has this phone's last tap
          REMOTE.hold = null; REMOTE.v = Number(st.v); const m = S && S.msg; S = st; S.msg = m || "";
          if (r.srv) skew = r.srv + (Number(st.off) || 0) - Date.now();
          draw();
        }
      } else if (r.same && r.srv && S) skew = r.srv + (Number(S.off) || 0) - Date.now();
      if (S && S.msg && !r.error) { S.msg = ""; draw(); }
    }
    catch (e) { if (S) { S.msg = e.message; draw(); } }
    REMOTE.busy = false;
  }
  function openTv() {
    store();
    const url = new URL("timer-tv.html?v=" + Date.now(), location.href).href;   // never an old copy of the TV page
    (async () => {
      let feat = "popup,width=1280,height=720";
      try { if ("getScreenDetails" in window) { const sd = await window.getScreenDetails(), tv = sd.screens.find(x => !x.isPrimary); if (tv) feat = `popup,left=${tv.availLeft},top=${tv.availTop},width=${tv.availWidth},height=${tv.availHeight}`; } } catch (e) {}
      try { const lg = window.prLogo ? await window.prLogo() : ""; if (lg) localStorage.setItem("benchTVlogo", lg); } catch (e) {}
      const w = window.open(url, "timerTV", feat);
      S.msg = w ? "" : "The browser blocked the TV window. Allow pop-ups for this site and try again."; draw();
    })();
  }
  function shell() {
    css(); if (ov) ov.remove();
    ov = document.createElement("div"); ov.id = "tzOv"; ov.innerHTML = '<div class="tzIn" role="dialog" aria-modal="true" aria-label="Assessment timer"><p>Loading…</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = "hidden";
    ov.addEventListener("click", onClick); ov.addEventListener("change", onChange);
    clearInterval(tick); tick = setInterval(tickNow, 47);
  }
  function close() { clearInterval(tick); clearInterval(sync); if (REMOTE) clearInterval(REMOTE.poll); REMOTE = null; if (ov) ov.remove(); ov = null; document.body.style.overflow = ""; }

  // opts: { call, assessment: { id, code, name, cls, attempt, students: [names present] }, demo }
  async function open(opts) {
    O = opts; REMOTE = null; shell();
    const a = opts.assessment;
    let keep = null; try { keep = JSON.parse(localStorage.getItem("timer:" + a.id) || "null"); } catch (e) {}
    if (keep && keep.benches && window.confirm("Continue the timer you already started for this assessment? (Cancel starts again.)")) S = keep;
    else {
      const q = await queues(a);
      S = { id: a.id, code: a.code, name: a.name, cls: a.cls, attempt: Number(a.attempt) || 1, ws: q.ws, year: "", demo: !!opts.demo, limit: 0, show: "timers",
        benches: q.benches, results: [], board: [], pending: [], v: 0 };
    }
    save(); if (S.link) startSync(); flush();
  }
  // the phone: link to a timer that runs on the laptop, with the code the laptop shows
  function remote(opts) {
    O = opts; REMOTE = null; S = null; shell();
    ov.querySelector(".tzIn").innerHTML = `<div class="tzTop"><h2>⏱ Timer remote<small>Control a timer that is running on the laptop, from this phone</small></h2><button type="button" class="tzX" data-tm="close" aria-label="Close">✕</button></div>
      <ol style="font-size:14.5px;line-height:1.7;padding-left:20px;margin:12px 0">
        <li><b>On the laptop:</b> open the timer: an electrical assessment → <b>⏱ Timer &amp; TV</b>, or <b>Try the timer</b> to practise.</li>
        <li>On the laptop, tap <b>Use my phone as remote</b>. A 3-digit code appears at the top.</li>
        <li><b>On this phone:</b> type that code here.</li></ol>
      <div style="display:flex;gap:8px;align-items:center"><input id="tzCodeIn" inputmode="numeric" maxlength="3" placeholder="123" autocomplete="off"
        style="width:110px;font:700 24px ui-monospace,Menlo,monospace;letter-spacing:6px;text-align:center;padding:10px;border:1px solid var(--line,#e4e4e7);border-radius:12px;background:var(--card,#fff);color:inherit">
        <div class="tzA" style="margin:0"><button type="button" class="tzGo" data-tm="join">Connect</button></div></div>
      <div class="tzMsg" id="tzJoinMsg" aria-live="polite"></div>
      <p style="font-size:13px;color:var(--muted,#71717a);margin:14px 0 0">On the laptop itself you don't need this. <button type="button" data-tm="practice" style="border:0;background:none;color:inherit;text-decoration:underline;font:inherit;cursor:pointer;padding:0">Start the practice timer here instead</button>.</p>`;
    const inp = ov.querySelector("#tzCodeIn"); inp.focus();
    inp.addEventListener("keydown", e => { if (e.key === "Enter") join(); });
  }
  async function join() {
    const inp = ov && ov.querySelector("#tzCodeIn"), msg = ov && ov.querySelector("#tzJoinMsg"); if (!inp) return;
    const code = inp.value.replace(/\D/g, "");
    if (code.length !== 3) { msg.textContent = "Type the 3-digit code shown on the laptop."; return; }
    msg.textContent = "Connecting…";
    try { const r = await O.call("timerRemote", { code }); if (!r.state || !r.state.benches) throw new Error("No timer with that code."); REMOTE = { code, v: Number(r.state.v) }; S = r.state; S.msg = ""; if (r.srv) skew = r.srv + (Number(S.off) || 0) - Date.now(); draw(); }
    catch (e) { msg.textContent = /No timer/.test(e.message) ? "No timer with that code. On the laptop, open the timer and tap Use my phone as remote, then type the code it shows." : e.message; return; }
    REMOTE.poll = setInterval(pullRemote, 1000);
  }
  // a demo with sample students: nothing is saved anywhere
  function demo(opts) {
    const names = ["أحمد وليد أحمد", "آدم سامح محمد", "عمر حسن علي", "كريم علي سعيد", "يوسف نبيل فؤاد", "مينا عادل نصيف", "زياد محمد كمال", "مارك فادي صبحي", "علي سعيد حسن", "سيف ربيع محمد", "بيتر سمير عزت", "حسن عمرو نبيل"];
    try { localStorage.removeItem("timer:demo"); } catch (e) {}
    // the practice run uses the real server only for the phone remote (no school data is read or saved)
    const real = opts && opts.call;
    return open({ call: async (a, d) => { if (real && /^timer(Link|Sync)$/.test(a)) return real(a, d); if (a === "benchGet") throw new Error("demo"); return {}; }, demo: true,
      assessment: { id: "demo", code: "5-02", name: "Motor circuits", cls: "Demo class", attempt: 1, students: names } });
  }
  window.TIMER = { open, remote, demo, _apply: (op, b, v) => apply(op, b, v), _state: () => S };
})();
