// ===================== Full control of assessments (admin, Dec 2026) =====================
// The ⋯ menu of each row in Assessments → Planned: Edit details, Open marks, Plan a retake now, Remove…
// Edit details: date, duty sessions, assessor (any time); students and learning outcomes (until it is marked). PIN.
// Remove: a preview of what goes (the assessment, every retake after it, their results), then the PIN.
// Retake settings: when retakes open (marks saved / results approved) and how many school days later.
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dayTx = d => { if (!d) return ""; const [y, m, x] = d.split("-").map(Number), w = new Date(Date.UTC(y, m - 1, x)).getUTCDay(); return DAYS[w] + " " + x + " " + MON[m - 1]; };
  let C = null;        // { post, pinRun, reload, say }
  function css() {
    if ($("aeCss")) return;
    const s = document.createElement("style"); s.id = "aeCss";
    s.textContent = `
.aeMenu{position:absolute;z-index:60;background:var(--card,#fff);border:1px solid var(--line,#e4e4e7);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.18);padding:6px;width:230px}
.aeMenu button{display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;color:inherit;text-align:left;padding:10px 12px;border-radius:10px;font:inherit;font-size:14px;cursor:pointer}
.aeMenu button:hover{background:var(--line,#f4f4f5)}.aeMenu .rm{color:#B91C1C;border-top:1px solid var(--line,#e4e4e7);border-radius:0 0 10px 10px}
.aeMenu small{display:block;color:var(--muted,#71717a);font-size:12px}
#aeOvl{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px}
#aeOvl .aeIn{background:var(--card,#fff);color:var(--ink,#18181b);width:min(640px,100%);max-height:94vh;overflow:auto;border-radius:18px;padding:16px 18px}
.aeTop{display:flex;gap:10px;align-items:flex-start}.aeTop h2{flex:1;margin:0;font-size:18px}.aeTop small{display:block;font-weight:400;font-size:13px;color:var(--muted,#71717a)}
.aeX{border:1px solid var(--line,#e4e4e7);background:none;color:inherit;border-radius:10px;width:38px;height:38px;font-size:18px;cursor:pointer}
.aeG{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:14px 0}
.aeF{display:flex;flex-direction:column;gap:5px;font-size:12.5px;color:var(--muted,#71717a)}
.aeF input,.aeF select{font:inherit;font-size:14px;padding:9px 10px;border:1px solid var(--line,#d4d4d8);border-radius:10px;background:var(--card,#fff);color:var(--ink,#18181b)}
.aeH{font-size:12.5px;color:var(--muted,#71717a);margin:14px 0 6px}
.aeChips{display:flex;flex-wrap:wrap;gap:6px}
.aeChip{border:1px solid var(--line,#d4d4d8);background:var(--card,#fff);color:inherit;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer}
.aeChip.on{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .aeChip.on{background:#fafafa;color:#18181b}
.aeChip[disabled]{opacity:.45;cursor:not-allowed}
.aeChip.ses{min-width:44px;text-align:center}
.aeLock{font-size:12.5px;color:var(--muted,#71717a);margin:4px 0 0}
.aeWill{margin:14px 0 0;padding:10px 12px;border-radius:10px;background:#FEF3C7;color:#78350F;font-size:13px;line-height:1.5}
[data-theme="dark"] .aeWill{background:#3a2e10;color:#FDE68A}
.aeBtns{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}
.aeBtns button{font:inherit;font-weight:600;font-size:14px;border-radius:10px;padding:10px 16px;cursor:pointer;border:1px solid var(--line,#d4d4d8);background:var(--card,#fff);color:inherit}
.aeBtns .go{background:#18181B;color:#fff;border-color:#18181B}.aeBtns .rm{background:#B91C1C;color:#fff;border-color:#B91C1C}
[data-theme="dark"] .aeBtns .go{background:#fafafa;color:#18181b}
.aeMsg{color:#B91C1C;font-size:13px;min-height:16px;margin-top:8px}
.aeList{margin:12px 0 0;border:1px solid var(--line,#e4e4e7);border-radius:12px}.aeList div{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;font-size:13.5px;border-bottom:1px solid var(--line,#e4e4e7)}.aeList div:last-child{border:0}
.aeRules{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13.5px;padding:10px 14px;margin:0 0 10px}
.aeRules span{flex:1;min-width:220px;color:var(--muted,#71717a)}.aeRules b{color:var(--ink,#18181b);font-weight:600}
.aeRules select{font:inherit;font-size:13.5px;padding:7px 8px;border:1px solid var(--line,#d4d4d8);border-radius:10px;background:var(--card,#fff);color:inherit}
.aeRules button{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--line,#d4d4d8);background:var(--card,#fff);color:inherit;border-radius:10px;padding:7px 12px;cursor:pointer}`;
    document.head.appendChild(s);
  }

  // ---------- the ⋯ menu ----------
  function closeMenu() { const m = document.querySelector(".aeMenu"); if (m) m.remove(); }
  function menu(a, btn) {
    css(); closeMenu();
    const m = document.createElement("div"); m.className = "aeMenu"; m.setAttribute("role", "menu");
    m.innerHTML = `<button type="button" data-ae="edit"><span>✎</span><span>Edit details<small>Date, duty, assessor${a.status === "Open" ? ", students" : ""}</small></span></button>
      <button type="button" data-ae="open"><span>☑</span><span>${a.status === "Open" ? "Mark" : "Open marks"}</span></button>
      ${a.noWhy ? `<button type="button" data-ae="nowhy"><span>✎</span><span>${a.whyAsk ? esc(a.whyAsk.by.split(" ")[0]) + " asks: no comment needed" : "No comments needed…"}<small>${a.noWhy} failed student(s) without a comment</small></span></button>` : ""}
      ${a.status === "Marked" && a.source !== "import" ? `<button type="button" data-ae="retake"><span>↻</span><span>Plan a retake now<small>For whoever has no letter yet</small></span></button>` : ""}
      <button type="button" class="rm" data-ae="remove"><span>🗑</span><span>Remove…</span></button>`;
    document.body.appendChild(m);
    const r = btn.getBoundingClientRect();
    m.style.top = (window.scrollY + r.bottom + 6) + "px";
    m.style.left = Math.max(8, window.scrollX + r.right - m.offsetWidth) + "px";
    m.addEventListener("click", ev => {
      const k = ev.target.closest("[data-ae]"); if (!k) return; closeMenu();
      if (k.dataset.ae === "edit") edit(a.id);
      if (k.dataset.ae === "open") C.openMarks(a.id);
      if (k.dataset.ae === "retake") retakeNow(a.id);
      if (k.dataset.ae === "nowhy") noWhy(a);
      if (k.dataset.ae === "remove") remove(a.id);
    });
    setTimeout(() => document.addEventListener("click", function off(ev) { if (!ev.target.closest(".aeMenu")) { closeMenu(); document.removeEventListener("click", off); } }), 0);
  }

  // ---------- window shell ----------
  function shell(html) {
    css(); let o = $("aeOvl");
    if (!o) { o = document.createElement("div"); o.id = "aeOvl"; document.body.appendChild(o); o.addEventListener("click", ev => { if (ev.target === o || ev.target.closest("[data-ae-x]")) close(); }); }
    o.innerHTML = `<div class="aeIn" role="dialog" aria-modal="true">${html}</div>`; o.hidden = false;
    return o;
  }
  function close() { const o = $("aeOvl"); if (o) o.remove(); }

  // ---------- edit details ----------
  let E = null;
  async function edit(id) {
    shell('<p>Loading…</p>');
    let I;
    try { I = await C.post("asEditInfo", { id }); } catch (err) { shell(`<div class="aeTop"><h2>Edit</h2><button class="aeX" type="button" data-ae-x>✕</button></div><p class="aeMsg">${esc(err.message)}</p>`); return; }
    const d0 = (I.duty || [])[0];
    E = { I, date: I.date, assessor: I.assessor, students: I.roster.filter(s => s.in).map(s => s.name), outcomes: I.outcomes.slice(),
      ses: d0 ? d0.sessions.slice() : [], noDuty: !d0 };
    drawEdit();
  }
  function changes() {
    const I = E.I, out = [];
    if (E.date !== I.date) out.push(`Date ${dayTx(I.date)} → ${dayTx(E.date)}`);
    if (E.assessor !== I.assessor) out.push(`Assessor ${I.assessor} → ${E.assessor}`);
    const d0 = (I.duty || [])[0], was = d0 ? d0.sessions.join(",") : "", now = E.noDuty ? "" : E.ses.join(",");
    if (was !== now || (d0 && (E.date !== I.date || E.assessor !== I.assessor) && now)) {
      out.push(`${E.assessor.split(" ")[0]}'s duty: ${was ? dayTx(d0.date) + " S" + was : "none"} → ${now ? dayTx(E.date) + " S" + now : "none"}` + (d0 && d0.shared.length && now ? ` (shared with ${d0.shared.join(", ")}: moves too)` : ""));
    }
    const sIn = I.roster.filter(s => s.in).map(s => s.name);
    const add = E.students.filter(n => sIn.indexOf(n) === -1), rm = sIn.filter(n => E.students.indexOf(n) === -1);
    if (add.length) out.push(`Adds ${add.join(", ")}`);
    if (rm.length) out.push(`Takes out ${rm.join(", ")}`);
    if (E.outcomes.join("|") !== I.outcomes.join("|")) out.push(`Learning outcomes ${I.outcomes.length} → ${E.outcomes.length}`);
    if (out.length) out.push(`${[I.assessor, E.assessor].filter((x, i, l) => l.indexOf(x) === i).join(" and ")} get${E.assessor === I.assessor ? "s" : ""} a notice`);
    return out;
  }
  function drawEdit(msg) {
    const I = E.I, ch = changes();
    const title = (I.attempt > 1 ? "Retake " + I.attempt + " · " : "") + I.code + " " + I.name + " · " + I.cls;
    const lk = I.locked;
    shell(`<div class="aeTop"><h2>Edit · ${esc(title)}<small>${I.status === "Marked" ? "Marked" + (I.approved ? " and approved" : "") + " · " + I.results + " results" : "Planned · " + E.students.length + " students"}</small></h2><button class="aeX" type="button" data-ae-x aria-label="Close">✕</button></div>
      <div class="aeG">
        <label class="aeF">Date<input type="date" id="aeDate" value="${esc(E.date)}" ${I.minDate ? `min="${esc(I.minDate)}"` : ""} ${I.maxDate ? `max="${esc(I.maxDate)}"` : ""}></label>
        <label class="aeF">Assessor<select id="aeAss">${I.teachers.map(t => `<option ${t === E.assessor ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>
        <label class="aeF">Class<input value="${esc(I.cls)}${lk.cls ? " (locked: has results)" : ""}" disabled></label>
      </div>
      <p class="aeH">Assessment duty sessions on ${esc(dayTx(E.date))} (${esc(E.assessor.split(" ")[0])} leaves their classes; tap the first and the last)</p>
      <div class="aeChips">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button type="button" class="aeChip ses${!E.noDuty && E.ses.indexOf(n) !== -1 ? " on" : ""}" data-ses="${n}">S${n}</button>`).join("")}
        <button type="button" class="aeChip${E.noDuty ? " on" : ""}" data-noduty>No duty</button></div>
      <p class="aeH">Students (${E.students.length})${lk.students ? "" : " · tap to add or take out"}</p>
      <div class="aeChips">${I.roster.map(s => { const on = E.students.indexOf(s.name) !== -1;
        return `<button type="button" class="aeChip${on ? " on" : ""}" data-stu="${esc(s.name)}" ${lk.students || (!s.can && !on) ? "disabled" : ""} title="${esc(s.why || "")}" dir="auto">${on ? "✓ " : ""}${esc(s.name)}${!s.can && !on ? " · " + esc(s.why) : ""}</button>`; }).join("")}</div>
      ${lk.students ? '<p class="aeLock">It is marked, so the students and learning outcomes stay as they are. Change the marks in Open marks.</p>' : ""}
      <p class="aeH">Learning outcomes${I.attempt > 1 ? " (a retake uses the first attempt's)" : ""}</p>
      <div class="aeChips">${I.allowed.map(o => { const on = E.outcomes.indexOf(o) !== -1; return `<button type="button" class="aeChip${on ? " on" : ""}" data-out="${esc(o)}" ${lk.outcomes ? "disabled" : ""}>${on ? "✓ " : ""}${esc(o)}</button>`; }).join("")}</div>
      ${ch.length ? `<div class="aeWill"><b>Will change:</b><br>${ch.map(esc).join("<br>")}</div>` : ""}
      <div class="aeMsg" aria-live="polite">${esc(msg || "")}</div>
      <div class="aeBtns"><button type="button" data-ae-x>Cancel</button><button type="button" class="go" id="aeSave">${ch.length ? "Save changes" : "Nothing to save"}</button></div>`);
    const o = $("aeOvl");
    o.onclick = ev => {
      const t = ev.target;
      if (t === o || t.closest("[data-ae-x]")) return close();
      const s = t.closest("[data-ses]");
      if (s) {
        const n = Number(s.dataset.ses); E.noDuty = false;
        // first tap: one session; second tap: the range between
        if (E.ses.length === 1 && E.ses[0] !== n) { const a = Math.min(E.ses[0], n), b = Math.max(E.ses[0], n); E.ses = []; for (let i = a; i <= b; i++) E.ses.push(i); }
        else E.ses = [n];
        return drawEdit();
      }
      if (t.closest("[data-noduty]")) { E.noDuty = !E.noDuty; if (!E.noDuty && !E.ses.length) E.ses = [1]; return drawEdit(); }
      const st = t.closest("[data-stu]:not([disabled])");
      if (st) { const n = st.dataset.stu, i = E.students.indexOf(n); if (i === -1) E.students.push(n); else E.students.splice(i, 1); return drawEdit(); }
      const ou = t.closest("[data-out]:not([disabled])");
      if (ou) { const n = ou.dataset.out, i = E.outcomes.indexOf(n); if (i === -1) E.outcomes = I.allowed.filter(x => x === n || E.outcomes.indexOf(x) !== -1); else E.outcomes.splice(i, 1); return drawEdit(); }
      if (t.closest("#aeSave")) save();
    };
    $("aeDate").onchange = ev => { E.date = ev.target.value; drawEdit(); };
    $("aeAss").onchange = ev => { E.assessor = ev.target.value; drawEdit(); };
  }
  async function save() {
    const I = E.I, ch = changes();
    if (!ch.length) return close();
    if (!E.date) return drawEdit("Choose the date.");
    if (!I.locked.students && !E.students.length) return drawEdit("Keep at least one student, or remove the assessment.");
    if (!I.locked.outcomes && !E.outcomes.length) return drawEdit("Keep at least one learning outcome.");
    const body = { id: I.id, date: E.date, assessor: E.assessor };
    if (!I.locked.students) body.students = E.students;
    if (!I.locked.outcomes) body.outcomes = E.outcomes;
    const d0 = (I.duty || [])[0], was = d0 ? d0.sessions.join(",") : "", now = E.noDuty ? "" : E.ses.join(",");
    if (was !== now) body.duty = E.noDuty ? { none: true } : { sessions: E.ses };
    $("aeOvl").hidden = true;
    const r = await C.pinRun("asEdit", body, "edit an assessment");
    if (!r) { $("aeOvl").hidden = false; return; }
    close(); await C.reload();
    C.say(r.changed && r.changed.length ? "Saved: " + r.changed.join(" · ") + "." : "Nothing changed.", true);
  }

  // ---------- remove ----------
  async function remove(id) {
    shell('<p>Loading…</p>');
    let P;
    try { P = await C.post("asCancel", { id, preview: true }); } catch (err) { shell(`<div class="aeTop"><h2>Remove</h2><button class="aeX" type="button" data-ae-x>✕</button></div><p class="aeMsg">${esc(err.message)}</p>`); return; }
    const all = P.items, res = all.reduce((p, x) => p + x.results, 0), a = all[0];
    shell(`<div class="aeTop"><h2>Remove ${esc(a.code)} · ${esc(a.cls)}?<small>${esc(dayTx(a.date))} · ${a.attempt > 1 ? "retake " + a.attempt : "1st attempt"}</small></h2><button class="aeX" type="button" data-ae-x aria-label="Close">✕</button></div>
      <p style="font-size:14px;margin:12px 0 0">These go${all.length > 1 ? " (a retake can't stay without the attempt before it)" : ""}:</p>
      <div class="aeList">${all.map(x => `<div><span>${x.attempt > 1 ? "Retake " + x.attempt : "1st attempt"} · ${esc(dayTx(x.date))} · ${x.students} students</span><span>${x.results ? x.results + " results" : x.status === "Open" ? "planned" : "no results"}</span></div>`).join("")}</div>
      <div class="aeWill">${res ? `<b>${res} result(s) will be deleted</b> and the students' letters worked out again. ` : ""}The assessment duty${all.length > 1 ? " of each" : ""} comes off the timetable and the assessor gets a notice. This can't be undone.</div>
      <div class="aeBtns"><button type="button" data-ae-x>Keep it</button><button type="button" class="rm" id="aeRm">Remove ${all.length > 1 ? all.length + " assessments" : "it"}</button></div>`);
    $("aeRm").onclick = async () => {
      $("aeOvl").hidden = true;
      const r = await C.pinRun("asCancel", { id }, "remove an assessment");
      if (!r) { $("aeOvl").hidden = false; return; }
      close(); C.closeMarks && C.closeMarks(); await C.reload();
      C.say(`Removed ${r.removed > 1 ? r.removed + " assessments" : "the assessment"}${r.results ? " and " + r.results + " result(s)" : ""}.`, true);
    };
  }

  // ---------- "no comment needed": George or Ramy decide (asked by the assessor, or on their own) ----------
  function noWhy(a) {
    const k = a.whyAsk;
    shell(`<div class="aeTop"><h2>No comments needed? · ${esc(a.code)} · ${esc(a.cls)}<small>${a.noWhy} failed student(s) have no comment · assessed by ${esc(a.assessor)}</small></h2><button class="aeX" type="button" data-ae-x aria-label="Close">✕</button></div>
      ${k ? `<div class="aeWill" style="background:#E0E7FF;color:#3730A3"><b>${esc(k.by)} asks: no comment needed</b>${k.note ? `<br>"${esc(k.note)}"` : ""}<br><small>${esc(String(k.at).slice(0, 16))}</small></div>` : `<p style="font-size:14px;margin:12px 0 0">You can decide it yourself: the reminder goes for ${esc(a.assessor.split(" ")[0])}.</p>`}
      <p style="font-size:13px;color:var(--muted,#71717a);margin:12px 0 0">If you agree, the reminder and the "reason not written yet" tasks of the teacher who taught it are closed. Comments can still be added later.</p>
      <div class="aeBtns">${k ? '<button type="button" id="aeNwNo">Ask for the comments</button>' : '<button type="button" data-ae-x>Cancel</button>'}<button type="button" class="go" id="aeNwOk">Agree: no comments needed</button></div>`);
    const send = async ok => {
      try { const r = await C.post("asWhySkipOk", { id: a.id, ok }); close(); await C.reload();
        C.say(ok ? `No comments needed for ${a.code} · ${a.cls}${r.closed ? " · " + r.closed + " task(s) closed" : ""}. ${a.assessor.split(" ")[0]} is told.` : `${a.assessor.split(" ")[0]} is asked to write the comments.`, true);
      } catch (err) { C.say(err.message); }
    };
    $("aeNwOk").onclick = () => send(true);
    if ($("aeNwNo")) $("aeNwNo").onclick = () => send(false);
  }

  // ---------- plan a retake now ----------
  async function retakeNow(id) {
    try {
      const r = await C.post("asRetakeNow", { id });
      await C.reload();
      C.say(r.removed ? "Every student passed, so the retake was removed." : r.same ? `The retake is already planned: ${dayTx(r.date)}, ${r.students} student(s).` :
        `Retake ${r.attempt} ${r.updated ? "updated" : "planned"}: ${dayTx(r.date)} · ${r.students} student(s) · ${r.assessor}. Edit it from its ⋯ menu.`, true);
    } catch (err) { C.say(err.message); }
  }

  // ---------- retake settings (top of Planned) ----------
  let RULES = null;
  async function rulesCard(box) {
    css();
    if (!RULES) { try { RULES = await C.post("asRules", {}); } catch (e) { RULES = { when: "save", gap: 1, maxTries: 4 }; } }
    const R = RULES, gapTx = g => g === 1 ? "the next school day" : g + " school days later";
    box.innerHTML = `<div class="card aeRules" id="aeRulesC"><span>Retakes open by themselves when <b>${R.when === "save" ? "marks are saved" : "results are approved"}</b>, ${R.gap === 1 ? "on " : ""}<b>${gapTx(R.gap)}</b>, with the <b>same assessor</b>. Up to ${R.maxTries} attempts (A–D). Edit any retake from its ⋯ menu.</span><button type="button" id="aeRulesEd">Change</button></div>`;
    $("aeRulesEd").onclick = () => {
      $("aeRulesC").innerHTML = `<label>Open the retake when <select id="aeRW"><option value="save" ${R.when === "save" ? "selected" : ""}>marks are saved</option><option value="approve" ${R.when === "approve" ? "selected" : ""}>results are approved</option></select></label>
        <label>Date <select id="aeRG">${[1, 2, 3, 5, 10].map(g => `<option value="${g}" ${R.gap === g ? "selected" : ""}>${gapTx(g)}</option>`).join("")}</select></label>
        <button type="button" id="aeRS">Save</button><button type="button" id="aeRC">Cancel</button>`;
      $("aeRC").onclick = () => rulesCard(box);
      $("aeRS").onclick = async () => {
        try { RULES = await C.post("asRulesSave", { when: $("aeRW").value, gap: Number($("aeRG").value) }); rulesCard(box); C.say("Retake settings saved.", true); }
        catch (err) { C.say(err.message); }
      };
    };
  }

  window.ASEDIT = { init: c => { C = c; }, menu, edit, remove, retakeNow, rulesCard, noWhy, _dayTx: dayTx };
})();
