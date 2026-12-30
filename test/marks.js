// ===================== Compact marking: pass by default (Dec 2026) =====================
// One line per student: the learning outcomes they need sit in one small box as numbers. Everybody starts as ✓;
// tap a number to turn it ✗ (tap again: back to ✓). A legend at the top names each number (also on hover, and with a
// long press on a phone). ✎ keeps an optional note; Absent at the end. Used by the teacher page and the admin page.
(function () {
  "use strict";
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function css() {
    if (document.getElementById("mkuCss")) return;
    const s = document.createElement("style"); s.id = "mkuCss";
    s.textContent = `
.mkuLeg{position:sticky;top:0;z-index:2;background:var(--card,#fff);border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:12.5px}
.mkuLeg div{display:flex;gap:8px;padding:2px 0;align-items:baseline}.mkuLeg b{min-width:18px;text-align:center;font-size:12px;border-radius:6px;background:var(--line,#f4f4f5)}
.mkuLeg small{color:var(--muted,#71717a);margin-left:auto;direction:rtl;text-align:right}
.mkuAS{display:none}
@media (max-width:700px){
  .mkuBox button{width:33px;height:34px;font-size:12.5px}.mkuT{height:34px;min-width:34px;padding:0 7px}.mkuRow{gap:6px}
  .mkuAL{display:none}.mkuAS{display:inline}
  .mkuLeg{cursor:pointer;padding:6px 9px}.mkuLeg:not(.full) div span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mkuLeg:not(.full) small{display:none}
  .mkuLeg:not(.full)::after{content:"Tap to see the whole outcomes";display:block;font-size:11px;color:var(--muted,#71717a);margin-top:2px}
}
.mkuRow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 4px;border-bottom:1px solid var(--line,#e4e4e7)}
.mkuRow.abs .mkuNm{color:var(--muted,#71717a);text-decoration:line-through}
.mkuNm{flex:1 1 90px;min-width:0;font-weight:600;font-size:14.5px;line-height:1.3;direction:rtl;text-align:right;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mkuRt{flex:none;font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;background:#FEF3C7;color:#92400E}
.mkuBox{display:inline-flex;border:1px solid var(--line,#d4d4d8);border-radius:999px;overflow:hidden}
.mkuBox button{width:38px;height:36px;border:0;border-left:1px solid var(--line,#e4e4e7);font:inherit;font-size:13px;font-weight:700;cursor:pointer;background:#DCFCE7;color:#166534;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.mkuBox button:first-child{border-left:0}
.mkuBox button.f{background:#FEE2E2;color:#991B1B}.mkuBox button.x{background:var(--line,#f4f4f5);color:var(--muted,#a1a1aa);cursor:default;font-weight:500}
[data-theme="dark"] .mkuBox button{background:#12301d;color:#86EFAC}[data-theme="dark"] .mkuBox button.f{background:#3A1E1E;color:#FCA5A5}[data-theme="dark"] .mkuBox button.x{background:#27272a;color:#71717a}
.mkuAbsent .mkuBox{opacity:.35;pointer-events:none}
.mkuT{border:1px solid var(--line,#d4d4d8);background:var(--card,#fff);color:inherit;border-radius:10px;height:36px;min-width:38px;padding:0 10px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;position:relative}
.mkuT.on{background:#FEF3C7;color:#92400E;border-color:#F59E0B}.mkuT.has::after{content:"";position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:#D97706}
.mkuNote{flex:1 1 100%;margin:2px 0 0}.mkuNote textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:8px 10px;border:1px solid var(--line,#d4d4d8);border-radius:10px;background:var(--card,#fff);color:inherit}
.mkuFail{flex:1 1 100%;font-size:12px;color:#991B1B;direction:ltr}[data-theme="dark"] .mkuFail{color:#FCA5A5}
.mkuTip{position:fixed;z-index:200;max-width:260px;background:#18181B;color:#fff;font-size:13px;line-height:1.4;padding:8px 10px;border-radius:10px;pointer-events:none}`;
    document.head.appendChild(s);
  }
  // pass by default: every outcome a student needs and has no mark yet becomes ✓ (not for absent students)
  function fill(M, MARKS) {
    M.students.forEach(s => { const m = MARKS[s.name]; if (!m || m.absent) return; s.need.forEach(o => { if (m.marks[o] !== "P" && m.marks[o] !== "F") m.marks[o] = "P"; }); });
  }
  const num = (M, o) => M.outcomes.indexOf(o) + 1;
  let LEGFULL = false;
  document.addEventListener("click", ev => { const l = ev.target.closest && ev.target.closest("[data-mkuleg]"); if (l) { LEGFULL = !LEGFULL; l.classList.toggle("full", LEGFULL); } });
  function legend(M) {
    return `<div class="mkuLeg${LEGFULL ? " full" : ""}" data-mkuleg aria-label="Learning outcomes">${M.outcomes.map((o, i) => `<div><b>${i + 1}</b><span>${esc(o)}</span>${(M.outcomesAr || [])[i] ? `<small>${esc(M.outcomesAr[i])}</small>` : ""}</div>`).join("")}</div>`;
  }
  // opt: { readOnly, openNote (name), noteKey: 'memo' }
  function html(M, MARKS, opt) {
    css(); opt = opt || {};
    return legend(M) + M.students.map(s => {
      const m = MARKS[s.name], memo = String(m.memo || "").trim();
      const failed = s.need.filter(o => m.marks[o] === "F");
      const cells = M.outcomes.map((o, i) => s.need.indexOf(o) === -1
        ? `<button type="button" class="x" disabled title="${esc(o)} · passed before" aria-label="${i + 1} ${esc(o)}: passed before">–</button>`
        : `<button type="button" class="${m.marks[o] === "F" ? "f" : ""}" data-mku="${esc(s.name)}" data-o="${esc(o)}" title="${i + 1} · ${esc(o)}" aria-label="${i + 1} ${esc(o)}: ${m.marks[o] === "F" ? "failed" : "passed"}" aria-pressed="${m.marks[o] === "F"}">${m.marks[o] === "F" ? "✗" + (i + 1) : i + 1}</button>`).join("");
      return `<div class="mkuRow${m.absent ? " abs mkuAbsent" : ""}"><span class="mkuNm" dir="auto">${esc(s.name)}</span>${s.tries ? `<span class="mkuRt" title="Retake · attempt ${s.tries + 1}">↻${s.tries + 1}</span>` : ""}
        <span class="mkuBox" role="group" aria-label="${esc(s.name)}">${cells}</span>
        ${opt.readOnly ? "" : `<button type="button" class="mkuT${memo ? " has" : ""}" data-mkunote="${esc(s.name)}" aria-label="Note for ${esc(s.name)} (optional)" title="Note (optional)">✎</button>
        <button type="button" class="mkuT${m.absent ? " on" : ""}" data-mkuabs="${esc(s.name)}" aria-pressed="${!!m.absent}"><span class="mkuAL">${m.absent ? "Absent ✓" : "Absent"}</span><span class="mkuAS">Abs</span></button>`}
        ${failed.length && !m.absent ? `<div class="mkuFail">✗ ${failed.map(o => num(M, o) + " " + esc(o)).join(" · ")}${Object.keys(m.notes || {}).some(o => failed.indexOf(o) !== -1 && String(m.notes[o]).trim()) ? " · reason written" : ""}</div>` : ""}
        ${!opt.readOnly && (opt.openNote === s.name || memo) ? `<div class="mkuNote"><textarea rows="2" dir="auto" data-mkumemo="${esc(s.name)}" placeholder="Note (optional): why ${esc(s.name)} failed. You can also write it after saving.">${esc(m.memo || "")}</textarea></div>` : ""}
      </div>`;
    }).join("");
  }
  // returns 'note:<name>' for the ✎ button, true when a mark changed, false otherwise
  function click(ev, M, MARKS) {
    if (TIP.held) { TIP.held = false; return false; }               // the long press showed the name: no toggle
    const c = ev.target.closest("[data-mku]");
    if (c) { const m = MARKS[c.dataset.mku]; if (m.absent) return false; m.marks[c.dataset.o] = m.marks[c.dataset.o] === "F" ? "P" : "F"; return true; }
    const a = ev.target.closest("[data-mkuabs]");
    if (a) { const s = M.students.find(x => x.name === a.dataset.mkuabs), m = MARKS[s.name]; m.absent = !m.absent; if (!m.absent) s.need.forEach(o => { if (!m.marks[o]) m.marks[o] = "P"; }); return true; }
    const n = ev.target.closest("[data-mkunote]"); if (n) return "note:" + n.dataset.mkunote;
    return false;
  }
  // the note of a student goes to each ✗ that has no reason yet
  function applyMemo(M, MARKS) {
    M.students.forEach(s => { const m = MARKS[s.name], memo = String(m.memo || "").trim(); if (!memo || m.absent) return;
      m.notes = m.notes || {}; s.need.forEach(o => { if (m.marks[o] === "F" && !String(m.notes[o] || "").trim()) m.notes[o] = memo; }); });
  }
  function counts(M, MARKS) {
    let pass = 0, fail = 0, abs = 0; const who = [];
    M.students.forEach(s => { const m = MARKS[s.name]; if (m.absent) { abs++; return; }
      const f = s.need.filter(o => m.marks[o] === "F"); if (f.length) { fail++; who.push(s.name + " (" + f.map(o => num(M, o)).join(", ") + ")"); } else pass++; });
    return { pass, fail, abs, who };
  }
  // what Save will send, said once before saving (pass by default must not save a whole class by accident)
  function confirmText(M, MARKS) {
    const c = counts(M, MARKS);
    return `Save these results?\n\n✓ ${c.pass} pass every learning outcome\n✗ ${c.fail} need a retake${c.who.length ? ":\n   " + c.who.join("\n   ") : ""}\n${c.abs ? "• " + c.abs + " absent\n" : ""}`;
  }
  // long press (phone) or hover (computer: the title) shows the name of a number
  const TIP = { t: 0, at: 0, el: null };
  function tipShow(btn) {
    const o = btn.dataset.o || btn.title || ""; if (!o) return;
    let el = document.querySelector(".mkuTip"); if (!el) { el = document.createElement("div"); el.className = "mkuTip"; document.body.appendChild(el); }
    el.textContent = btn.title || o; const r = btn.getBoundingClientRect();
    el.style.left = Math.max(8, Math.min(window.innerWidth - 270, r.left - 100)) + "px"; el.style.top = Math.max(8, r.top - 52) + "px"; el.hidden = false;
    TIP.at = Date.now(); TIP.held = true; clearTimeout(TIP.h); TIP.h = setTimeout(() => { el.hidden = true; }, 2200);
  }
  document.addEventListener("pointerdown", ev => {
    TIP.held = false;
    const b = ev.target.closest && ev.target.closest(".mkuBox button"); if (!b || ev.pointerType === "mouse") return;
    clearTimeout(TIP.t); TIP.t = setTimeout(() => tipShow(b), 450);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(k => document.addEventListener(k, () => clearTimeout(TIP.t)));
  document.addEventListener("contextmenu", ev => { if (ev.target.closest && ev.target.closest(".mkuBox")) ev.preventDefault(); });

  window.MARKUI = { html, click, fill, applyMemo, counts, confirmText };
})();
