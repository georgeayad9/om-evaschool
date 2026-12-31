// ===================== Revision before a retake (Dec 2026) =====================
// One task per assessment: the students × the failed learning outcomes, the assessor's comments, "last chance",
// the outcomes many students failed ("class problem"), ticks, and a revision session in a free session before the
// retake (server: Revision.gs). Used by the teacher page (Team hub → To do) and the admin page (Assessments →
// Revision, and Team hub → Tasks: choose several tasks and mark them done, move them, give them or cancel them).
(function revMain() {
  "use strict";
  const $ = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = d => { if (!d) return ""; const [y, m, x] = String(d).slice(0, 10).split("-").map(Number); const w = new Date(Date.UTC(y, m - 1, x)).getUTCDay(); return DAYS[w] + " " + x + " " + MON[m - 1]; };
  const first = n => String(n || "").split(" ")[0];

  function css() {
    if ($("revCss")) return;
    const s = document.createElement("style"); s.id = "revCss";
    s.textContent = `
.revOv{position:fixed;inset:0;z-index:240;background:rgba(0,0,0,.42);display:flex;align-items:flex-start;justify-content:center;padding:4vh 12px;overflow:auto}
.revCard{background:var(--card,#fff);color:var(--ink,#18181b);border-radius:16px;width:min(760px,100%);padding:18px 18px 14px;box-shadow:0 20px 60px rgba(0,0,0,.25)}
.revHead{display:flex;gap:10px;align-items:flex-start}.revHead h2{font-size:17px;margin:0;flex:1;line-height:1.3}
.revX{border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--muted,#666);min-width:40px;min-height:40px}
.revSub{color:var(--muted,#666);font-size:13px;margin:4px 0 10px}
.revWarn{background:#FEF3C7;color:#92400E;border-radius:10px;padding:9px 12px;font-size:13.5px;margin:8px 0}
[data-theme="dark"] .revWarn{background:#3a2e10;color:#FDE68A}
.revTw{overflow-x:auto}
.revT{width:100%;border-collapse:collapse;font-size:14px;min-width:0}
.revT th,.revT td{padding:8px 6px;border-bottom:1px solid var(--line,#e4e4e7);text-align:center;vertical-align:middle}
.revT th{font-size:12px;color:var(--muted,#666);font-weight:600}.revT th:nth-child(2),.revT td:nth-child(2){text-align:start}
.revT tr.done td{opacity:.55}.revT tr.done td:first-child{opacity:1}
.revT input[type=checkbox]{width:20px;height:20px;margin:0;cursor:pointer}
.revF{display:inline-block;min-width:24px;padding:2px 6px;border-radius:6px;background:#FEE2E2;color:#991B1B;font-weight:700;font-size:12.5px;cursor:help}
.revP{color:#15803D;font-weight:700}.revD{color:var(--muted,#999)}
.revTag{display:inline-block;margin-inline-start:6px;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:600;background:#FEF3C7;color:#92400E}
.revTag.ok{background:#DCFCE7;color:#166534}.revTag.f{background:#FEE2E2;color:#991B1B}.revTag.b{background:#EDE9FE;color:#4C1D95}
.revNote{display:block;font-size:12px;color:var(--muted,#666);margin-top:3px;font-weight:400}
.revRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}
.revBtn{min-height:42px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:inherit;font:inherit;font-weight:600;font-size:14px;cursor:pointer}
.revBtn.main{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .revBtn.main{background:#F7C948;color:#18181B;border-color:#F7C948}
.revBtn:disabled{opacity:.5;cursor:default}
.revSlots{margin-top:10px;border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:10px}
.revSlots .d{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}.revSlots .d b{min-width:96px;font-size:13.5px}
.revSlots button{min-width:44px;min-height:40px;border-radius:9px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:inherit;font:inherit;font-weight:600;cursor:pointer}
.revSlots button:hover{background:#FEF3C7}
.revMsg{font-size:13.5px;margin-top:8px;min-height:18px}.revMsg.err{color:#B91C1C}.revMsg.ok{color:#15803D}
/* admin: Assessments → Revision */
.revSet{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin:6px 0 4px}
.revSet label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted,#666)}
.revSeg{display:inline-flex;background:var(--bg,#f4f4f5);border-radius:10px;padding:3px;gap:2px;flex-wrap:wrap}
.revSeg button{border:0;background:transparent;color:var(--muted,#666);font:inherit;font-size:13px;padding:7px 11px;border-radius:8px;cursor:pointer}
.revSeg button.on{background:var(--card,#fff);color:var(--ink,#18181b);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.revL{width:100%;border-collapse:collapse;font-size:14px}.revL th,.revL td{padding:9px 8px;border-bottom:1px solid var(--line,#e4e4e7);text-align:start}
.revL th{font-size:12px;color:var(--muted,#666)}.revL tr[data-revt]{cursor:pointer}.revL tr[data-revt]:hover{background:var(--bg,#f6f6f4)}
.revBar{height:6px;border-radius:9px;background:var(--line,#eee);overflow:hidden;min-width:60px}.revBar i{display:block;height:100%;background:#22C55E}
/* admin: Team hub → several tasks at once */
.hbSelRow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0 6px;font-size:13px}
.hbSelRow select{min-height:36px;border-radius:9px;width:auto!important;flex:none;padding:0 10px}.hbSelRow input[type=checkbox],.hbPick input{width:18px!important;height:18px;margin:0;flex:none}
.hbPick{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--muted,#666);cursor:pointer}
.hubItem.hbHas{position:relative;padding-inline-start:46px!important}
.hbSel{position:absolute;inset-inline-start:14px;top:16px;width:20px;height:20px;margin:0;cursor:pointer}
.hubItem.hbOn{outline:2px solid #F7C948;background:var(--brand-soft,#FEF6DA)}
.hbBulk{position:sticky;bottom:12px;z-index:30;display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;padding:10px 12px;border-radius:14px;background:#18181B;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.hbBulk b{font-weight:700;margin-inline-end:auto}
.hbBulk button,.hbBulk select,.hbBulk input{min-height:38px;border-radius:9px;border:0;padding:0 12px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;background:rgba(255,255,255,.14);color:#fff}
.hbBulk > *{width:auto!important;flex:none;margin:0!important}.hbBulk b{flex:1 1 auto!important}.hbBulk input[type=date]{color-scheme:dark}.hbBulk select option{color:#18181B}.hbBulk .main{background:#F7C948;color:#18181B}
@media (max-width:899px){.hbBulk{bottom:calc(86px + env(safe-area-inset-bottom))}}
`;
    document.head.appendChild(s);
  }

  // ---------- the revision window ----------
  function open(task, opt) {
    css();
    opt = opt || {};
    const ov = document.createElement("div"); ov.className = "revOv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Revision");
    ov.innerHTML = '<div class="revCard"><div class="revSub">Loading…</div></div>';
    document.body.appendChild(ov);
    let I = null, sel = new Set();
    const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); if (opt.onClose) opt.onClose(I); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov) close(); });
    const msg = (t, ok) => { const m = ov.querySelector(".revMsg"); if (m) { m.textContent = t || ""; m.className = "revMsg" + (t ? ok ? " ok" : " err" : ""); } };
    async function call(action, data) { return opt.post(action, Object.assign({ task: task }, data || {})); }
    function draw() {
      const c = ov.querySelector(".revCard");
      const settled = r => r.settled ? (/^passed/.test(r.settled) ? `<span class="revTag ok">${esc(r.settled)}</span>` : r.settled === "F" ? '<span class="revTag f">F · repeats the year</span>' : '<span class="revTag b">retaken</span>') : "";
      const outs = I.outcomes.map(o => esc(o.split(" ")[0]));
      c.innerHTML = `<div class="revHead"><h2>Revision before the retake · ${esc(I.code)} ${esc(I.name)} · ${esc(I.cls)}</h2><button type="button" class="revX" aria-label="Close">×</button></div>
        <div class="revSub">${opt.admin ? "For " + esc(I.task.assigned) + " · " : ""}Assessed ${day(I.date)} by ${esc(I.assessor)} (attempt ${I.attempt}) · ${I.retake ? "retake <b>" + day(I.retake.date) + "</b> · " + esc(first(I.retake.assessor)) : "retake not planned yet"} · due ${day(I.task.due)}</div>
        ${I.problems.map(p => `<div class="revWarn"><b>${esc(p.outcome)}</b>: ${p.failed} of ${p.of} students failed → plan one class revision for this outcome.</div>`).join("")}
        <div class="revTw"><table class="revT"><tr><th><input type="checkbox" class="revAll" aria-label="Choose all"></th><th>Student</th>${outs.map((o, i) => `<th title="${esc(I.outcomes[i])}">${o}</th>`).join("")}<th>Revised</th></tr>
        ${I.rows.map((r, k) => `<tr class="${r.done ? "done" : ""}"><td><input type="checkbox" data-k="${k}" ${sel.has(k) ? "checked" : ""} aria-label="Choose ${esc(r.student)}"></td>
          <td><b>${esc(r.student)}</b>${r.lastChance && !r.done ? '<span class="revTag">last chance</span>' : ""}${settled(r)}
            ${r.marks.map((m, i) => m === "F" && r.notes[i] ? `<span class="revNote">${esc(I.outcomes[i].split(" ")[0])}: ${esc(r.notes[i])}</span>` : "").join("")}</td>
          ${r.marks.map((m, i) => `<td>${m === "F" ? `<span class="revF" title="${esc(r.notes[i] || "No comment yet")}">✗</span>` : m === "P" ? '<span class="revP">✓</span>' : '<span class="revD">·</span>'}</td>`).join("")}
          <td>${r.tick ? `✓ <span class="revNote">${esc(first(r.tick.by))} · ${day(r.tick.at)}</span>` : r.settled ? "—" : ""}</td></tr>`).join("")}</table></div>
        <div class="revRow"><button type="button" class="revBtn main" data-a="tick" disabled>Mark chosen as revised</button><button type="button" class="revBtn" data-a="untick" disabled>Not revised</button>
          <button type="button" class="revBtn" data-a="slots">+ Plan revision session</button></div>
        ${I.sessions.length ? `<div class="revSub" style="margin-top:8px">Revision sessions: ${I.sessions.map(s => day(s.date) + " · session " + s.session).join(", ")}</div>` : ""}
        <div class="revSlotsBox"></div>
        <div class="revMsg" aria-live="polite"></div>
        <div class="revSub">${I.left ? I.left + " of " + I.total + " students still to revise." : "Every student is done. " + (I.doneNote ? "(" + esc(I.doneNote) + ")" : "")} The retake doesn't wait: the assessor can mark at any time. A row ticks itself when the retake decides it.</div>`;
      c.querySelector(".revX").onclick = close;
      const pick = () => { c.querySelectorAll("[data-a=tick],[data-a=untick]").forEach(b => { b.disabled = !sel.size; }); };
      c.querySelectorAll("input[data-k]").forEach(x => x.onchange = () => { const k = +x.dataset.k; x.checked ? sel.add(k) : sel.delete(k); pick(); });
      c.querySelector(".revAll").onchange = e => { sel = new Set(e.target.checked ? I.rows.map((r, k) => k).filter(k => !I.rows[k].settled) : []); draw(); };
      pick();
      c.querySelectorAll("[data-a]").forEach(b => b.onclick = async () => {
        const a = b.dataset.a;
        if (a === "slots") return slots();
        b.disabled = true;
        try { I = await call("asRevTick", { students: [...sel].map(k => I.rows[k].student), on: a === "tick" }); sel.clear(); draw(); msg(a === "tick" ? "Saved." : "Ticks removed.", true); if (opt.onChange) opt.onChange(I); }
        catch (e) { msg(e.message); b.disabled = false; }
      });
    }
    async function slots() {
      const box = ov.querySelector(".revSlotsBox");
      box.innerHTML = '<div class="revSlots">Finding free sessions…</div>';
      try {
        const S = await call("asRevSlots");
        box.innerHTML = `<div class="revSlots"><b>Free sessions of ${esc(first(S.teacher))} before the retake</b>
          ${S.days.length ? S.days.map(d => `<div class="d"><b>${day(d.date)}</b>${d.sessions.map(n => `<button type="button" data-d="${d.date}" data-n="${n}" aria-label="${day(d.date)} session ${n}">${n}</button>`).join("")}</div>`).join("") : '<div class="revSub">No free session before the retake. Ask George or Ramy to move a class or the retake.</div>'}
          <div class="revSub">Only sessions where ${esc(first(S.teacher))} has no class, cover or duty, and never the retake's own session. It goes on the timetable, so nobody gives them cover then.</div></div>`;
        box.querySelectorAll("[data-d]").forEach(b => b.onclick = async () => {
          b.disabled = true;
          try { I = await call("asRevSession", { date: b.dataset.d, session: Number(b.dataset.n) }); draw(); msg("Revision session planned: " + day(b.dataset.d) + " · session " + b.dataset.n + ".", true); if (opt.onChange) opt.onChange(I); }
          catch (e) { msg(e.message); b.disabled = false; }
        });
      } catch (e) { box.innerHTML = ""; msg(e.message); }
    }
    call("asRevision").then(r => { I = r; draw(); }).catch(e => { ov.querySelector(".revCard").innerHTML = `<div class="revHead"><h2>Revision</h2><button type="button" class="revX" aria-label="Close">×</button></div><div class="revMsg err">${esc(e.message)}</div>`; ov.querySelector(".revX").onclick = close; });
  }

  // ---------- admin: Assessments → Revision ----------
  async function adminPanel(box, opt) {
    css();
    box.innerHTML = '<div class="card"><p class="hint">Loading…</p></div>';
    let R;
    try { R = await opt.post("asRevList", {}); } catch (e) { box.innerHTML = `<div class="card"><div class="msg err">${esc(e.message)}</div></div>`; return; }
    const seg = (k, opts, v) => `<div class="revSeg" data-k="${k}">${opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === v ? "on" : ""}">${o[1]}</button>`).join("")}</div>`;
    const ru = R.rules, openL = R.list.filter(x => !x.done), done = R.list.filter(x => x.done);
    const rowH = x => `<tr data-revt="${esc(x.task)}"><td><b>${esc(x.code)} ${esc(x.name)}</b> · ${esc(x.cls)}${x.problems.length ? ` <span class="revTag f">class problem · ${esc(x.problems.map(p => p.split(" ")[0]).join(", "))}</span>` : ""}${x.lastChance ? ` <span class="revTag">${x.lastChance} last chance</span>` : ""}</td>
      <td>${esc(x.teacher)}</td><td>${x.total - x.left}/${x.total}<div class="revBar"><i style="width:${x.total ? Math.round(100 * (x.total - x.left) / x.total) : 0}%"></i></div></td>
      <td>${x.retake ? day(x.retake.date) : "—"}</td><td>${day(x.due)}</td><td>${x.sessions ? "✓ " + x.sessions : ""}</td></tr>`;
    box.innerHTML = `<div class="card"><h2>Revision settings</h2>
        <div class="revSet">
          <label>Teacher tasks ${seg("mode", [["assessment", "1 per assessment"], ["student", "1 per student"], ["off", "Off"]], ru.mode)}</label>
          <label>Goes to ${seg("to", [["taught", "Who taught it"], ["assessor", "Assessor"], ["both", "Both"]], ru.to)}</label>
          <label>Class problem when <span><input type="number" id="revPct" min="10" max="100" step="5" value="${ru.pct}" style="width:80px"> % of the class fail one outcome</span></label>
        </div>
        <div class="revRow"><button type="button" class="btn save" id="revSave">Save settings</button><span class="hint" id="revSetMsg"></span></div>
        <p class="hint">The retake never waits for the revision: the assessor can mark at any time.</p></div>
      <div class="card"><h2>Open revisions · ${openL.length}</h2>
        ${openL.length ? `<div class="tw"><table class="revL"><tr><th>Assessment</th><th>Teacher</th><th>Done</th><th>Retake</th><th>Due</th><th>Session</th></tr>${openL.map(rowH).join("")}</table></div>` : '<p class="hint">No open revision. ✓</p>'}
        ${done.length ? `<details style="margin-top:10px"><summary>Done · ${done.length}</summary><div class="tw"><table class="revL">${done.map(rowH).join("")}</table></div></details>` : ""}
        <p class="hint">Click a row to open it: tick students for the teacher, plan a revision session. To give it to someone else or move the due date: Team hub → Tasks.</p></div>`;
    const cur = { mode: ru.mode, to: ru.to };
    box.querySelectorAll(".revSeg").forEach(s => s.onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; cur[s.dataset.k] = b.dataset.v; s.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
    $("revSave").onclick = async () => {
      $("revSave").disabled = true;
      try { await opt.post("asRevRulesSave", { mode: cur.mode, to: cur.to, pct: Number($("revPct").value) }); $("revSetMsg").textContent = "Saved. New assessments follow these settings."; }
      catch (e) { $("revSetMsg").textContent = e.message; }
      $("revSave").disabled = false;
    };
    box.querySelectorAll("[data-revt]").forEach(tr => tr.onclick = () => open(tr.dataset.revt, { admin: true, post: opt.post, onClose: () => adminPanel(box, opt) }));
    if (opt.count) opt.count(openL.length);
  }

  // ---------- admin: Team hub → choose several tasks ----------
  function bulk(list, opt) {
    css();
    let sel = new Set(), F = { show: "open", who: "" };
    const items = () => [...list.querySelectorAll(".hubItem[data-tid]")];
    const data = el => { try { return JSON.parse(el.dataset.open || "[]"); } catch (e) { return []; } };
    function decorate() {
      const all = items();
      if (!all.length) return;
      const people = [...new Set(all.flatMap(el => String(el.dataset.who || "").split("|").filter(Boolean)))].sort();
      let row = list.previousElementSibling && list.previousElementSibling.classList.contains("hbSelRow") ? list.previousElementSibling : null;
      if (!row) { row = document.createElement("div"); row.className = "hbSelRow"; list.parentNode.insertBefore(row, list); }
      row.innerHTML = `<label class="hbPick"><input type="checkbox" id="hbAll"> Select all shown</label>
        <select id="hbShow" aria-label="Show"><option value="open">Not done yet</option><option value="overdue">Overdue</option><option value="revision">Revision</option><option value="all">All tasks</option></select>
        <select id="hbWho" aria-label="Teacher"><option value="">Every teacher</option>${people.map(p => `<option>${esc(p)}</option>`).join("")}</select>`;
      $("hbShow").value = F.show; $("hbWho").value = people.includes(F.who) ? F.who : (F.who = "");
      all.forEach(el => {
        if (!el.querySelector(".hbSel")) { const c = document.createElement("input"); c.type = "checkbox"; c.className = "hbSel"; c.setAttribute("aria-label", "Choose this task"); el.prepend(c); el.classList.add("hbHas"); }
        const st = el.dataset.state, kind = el.dataset.kind, who = String(el.dataset.who || "").split("|");
        const show = (F.show === "all" || (F.show === "open" && st !== "done") || (F.show === "overdue" && st === "overdue") || (F.show === "revision" && kind === "revision")) && (!F.who || who.includes(F.who));
        el.hidden = !show;
        if (!show) sel.delete(el.dataset.tid);
        const c = el.querySelector(".hbSel"); c.checked = sel.has(el.dataset.tid); el.classList.toggle("hbOn", c.checked);
        if (kind === "revision" && !el.querySelector("[data-hbrev]")) { const act = el.querySelector(".hubAct"); if (act) act.insertAdjacentHTML("afterbegin", `<button class="btn save" type="button" data-hbrev="${esc(el.dataset.tid)}">Open the revision</button>`); }
      });
      $("hbShow").onchange = e => { F.show = e.target.value; decorate(); };
      $("hbWho").onchange = e => { F.who = e.target.value; decorate(); };
      $("hbAll").onchange = e => { items().filter(el => !el.hidden).forEach(el => e.target.checked ? sel.add(el.dataset.tid) : sel.delete(el.dataset.tid)); decorate(); };
      drawBar();
    }
    function drawBar() {
      let bar = list.parentNode.querySelector(".hbBulk");
      if (!sel.size) { if (bar) bar.remove(); return; }
      if (!bar) { bar = document.createElement("div"); bar.className = "hbBulk"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Chosen tasks"); list.after(bar); }
      const people = opt.teachers ? opt.teachers() : [];
      bar.innerHTML = `<b>${sel.size} selected</b><button type="button" class="main" data-op="done">Mark done</button>
        <input type="date" id="hbDue" aria-label="New due date"><button type="button" data-op="due">Move due date</button>
        <select id="hbTo" aria-label="Give to"><option value="">Give to…</option>${people.map(p => `<option>${esc(p)}</option>`).join("")}</select>
        <button type="button" data-op="cancel">Cancel tasks</button><button type="button" data-op="clear" aria-label="Clear the choice">✕</button>`;
      bar.querySelectorAll("[data-op]").forEach(b => b.onclick = () => run(b.dataset.op));
      $("hbTo").onchange = () => { if ($("hbTo").value) run("assign"); };
    }
    async function run(op) {
      if (op === "clear") { sel.clear(); decorate(); return; }
      const chosen = items().filter(el => sel.has(el.dataset.tid));
      let body = { op: op };
      if (op === "done") body.items = chosen.flatMap(el => { const o = data(el); return (o.length ? o : [""]).map(t => ({ task: el.dataset.tid, occurrence: el.dataset.occ, teacher: t })); });
      else body.items = chosen.map(el => ({ task: el.dataset.tid }));
      if (op === "due") { body.due = $("hbDue").value; if (!body.due) { $("hbDue").focus(); return; } }
      if (op === "assign") body.to = $("hbTo").value;
      if (op === "cancel" && !window.confirm("Cancel " + chosen.length + " task(s)? The teachers won't see them any more.")) return;
      try {
        const r = await opt.post("hubTaskBulk", body);
        sel.clear();
        if (opt.reload) await opt.reload();
        if (opt.say) opt.say((op === "done" ? "Marked done: " : op === "due" ? "Due date moved: " : op === "assign" ? "Given to " + body.to + ": " : "Cancelled: ") + r.changed + " task(s).", true);
      } catch (e) { if (opt.say) opt.say(e.message, false); }
    }
    list.addEventListener("change", e => { const c = e.target.closest(".hbSel"); if (!c) return; const el = c.closest(".hubItem"); c.checked ? sel.add(el.dataset.tid) : sel.delete(el.dataset.tid); el.classList.toggle("hbOn", c.checked); drawBar(); });
    list.addEventListener("click", e => { const b = e.target.closest("[data-hbrev]"); if (b) open(b.dataset.hbrev, { admin: true, post: opt.post, onClose: () => opt.reload && opt.reload() }); });
    new MutationObserver(() => { if (!list.querySelector(".hubItem[data-tid]:not(.hbHas)")) return; decorate(); }).observe(list, { childList: true });
    decorate();
  }

  window.REV = { open, adminPanel, bulk };
})();
