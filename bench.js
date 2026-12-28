// ===================== Bench plans (Dec 2026) =====================
// Where each student of a class sits in a workshop for training (usually 2 per bench, sometimes 1 or 3), for the year.
// Opened from the Workshop page (Benches tab) and from class grading. Any teacher of the class can change it (Bench.gs).
// Prints: class sheet, bench labels (every class on each bench), assessment round cards (round 1 = first student of each bench).
(function () {
  "use strict";
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const BAD = { missing: "device missing", damaged: "device broken", maintenance: "needs maintenance", wrong: "device on another bench" };
  let O = null, D = null, ov = null, ST = { ws: "", grade: "", cls: "", plan: {}, sel: null, dirty: false, msg: "" };
  const W = () => D.workshops.find(w => w.id === ST.ws) || D.workshops[0];
  const C = () => D.classes.find(c => c.name === ST.cls);
  const saved = (ws, cls) => (D.plans.find(p => p.workshop === ws && p.cls === cls) || {}).plan || {};
  const seated = () => new Set(Object.values(ST.plan).flat());
  const clone = p => JSON.parse(JSON.stringify(p || {}));

  // even split: 18 students on 12 benches → 6 with 2 + 6 with 1; 25 → 11 with 2 + 1 with 3; benches with a problem last
  function split(students, benches, state) {
    const good = benches.filter(b => !state[b]), use = good.length >= Math.ceil(students.length / 3) ? good : benches;
    const n = students.length, B = Math.min(use.length, n) || 1, base = Math.floor(n / B), extra = n % B, plan = {};
    let k = 0;
    use.slice(0, B).forEach((b, i) => { const m = base + (i < extra ? 1 : 0); if (m) plan[b] = students.slice(k, k + m); k += m; });
    return plan;
  }
  function splitText(n, B) {
    if (!n) return "No students in this class.";
    if (n <= B) return `${n} students → one per bench (${B - n} bench${B - n === 1 ? "" : "es"} free)`;
    const base = Math.floor(n / B), extra = n % B;
    return `${n} students on ${B} benches → ` + (extra ? `${extra} bench${extra > 1 ? "es" : ""} with ${base + 1}, ` : "") + `${B - extra} with ${base}`;
  }

  function css() {
    if (document.getElementById("bpCss")) return;
    const s = document.createElement("style"); s.id = "bpCss";
    s.textContent = `
#bpOv{position:fixed;inset:0;z-index:96;background:rgba(0,0,0,.45);display:flex;align-items:stretch;justify-content:center}
#bpOv .bpIn{background:var(--card,#fff);color:var(--ink,#18181b);width:min(980px,100%);overflow:auto;padding:14px 16px calc(16px + env(safe-area-inset-bottom))}
@media (min-width:760px){#bpOv{align-items:center}#bpOv .bpIn{max-height:92vh;border-radius:18px}}
.bpTop{display:flex;align-items:center;gap:10px;margin:0 0 8px}.bpTop h2{flex:1;margin:0;font-size:19px}
.bpX{border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:inherit;border-radius:10px;width:38px;height:38px;font-size:18px;cursor:pointer}
.bpCh{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px}.bpCh button{flex:0 0 auto;border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:inherit;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}
.bpCh button.on{background:#18181B;color:#fff;border-color:#18181B}.bpCh button small{opacity:.75;margin-left:4px}.bpCh button.ro{opacity:.6}
[data-theme="dark"] .bpCh button.on{background:#fafafa;color:#18181b}
.bpInfo{font-size:13px;color:var(--muted,#71717a);margin:4px 0 10px}.bpInfo b{color:var(--ink,#18181b)}
.bpG{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media (max-width:560px){.bpG{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bpB{border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:8px;min-height:74px;cursor:pointer;background:var(--card,#fff);text-align:start;font:inherit;color:inherit;display:flex;flex-direction:column;gap:4px}
.bpB>b{font-size:15px;display:flex;justify-content:space-between;gap:4px}.bpB>b small{font-size:11px;font-weight:600;color:var(--muted,#71717a)}
.bpB.bad{border-color:#DC2626;background:#FEF2F2}.bpB.bad>b small{color:#B91C1C}.bpB.n3{border-color:#F59E0B}.bpB.drop{outline:2px dashed #B45309;outline-offset:-3px}
[data-theme="dark"] .bpB.bad{background:#3b1414;border-color:#f87171}
.bpS{display:block;border:0;border-radius:8px;padding:5px 8px;font:inherit;font-size:13px;text-align:start;background:#E0ECFF;color:#1E3A8A;cursor:pointer;width:100%}
.bpS.sel{background:#18181B;color:#fff}[data-theme="dark"] .bpS{background:#172554;color:#93c5fd}[data-theme="dark"] .bpS.sel{background:#fafafa;color:#18181b}
.bpUn{margin:10px 0 0;border:1px dashed var(--line,#d4d4d8);border-radius:12px;padding:8px;cursor:pointer}.bpUn>b{display:block;font-size:13px;margin:0 0 6px}
.bpUn .bpS{display:inline-block;width:auto;margin:0 4px 4px 0;background:#FEF3C7;color:#92400E}.bpUn .bpS.sel{background:#18181B;color:#fff}
.bpBt{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0}.bpBt button{border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:inherit;border-radius:10px;padding:9px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;min-height:42px}
.bpBt button.p{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .bpBt button.p{background:#fafafa;color:#18181b}.bpBt .sp{flex:1}
.bpMsg{font-size:13px;margin:8px 0 0;min-height:18px}.bpMsg.err{color:#B91C1C}.bpMsg.ok{color:#15803D}
.bpPr{border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:10px 12px;margin:10px 0 0;display:flex;flex-direction:column;gap:8px}
.bpPr label{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600}.bpPr input{font:inherit;font-size:15px;padding:8px 10px;border:1px solid var(--line,#e4e4e7);border-radius:8px;background:var(--card,#fff);color:inherit}
.bpRO{font-size:13px;color:#B45309;margin:0 0 8px}`;
    document.head.appendChild(s);
  }

  function draw() {
    const w = W(), c = C(), B = w ? w.benches : [], state = (w && w.state) || {};
    const grades = [...new Set(D.classes.map(x => x.grade))].sort((a, b) => D.grades.indexOf(a) - D.grades.indexOf(b));
    if (!ST.grade) ST.grade = (D.classes.find(x => x.mine) || D.classes.find(x => x.canEdit) || D.classes[0] || {}).grade || "";
    const cl = D.classes.filter(x => x.grade === ST.grade);
    const can = c && c.canEdit, have = seated(), un = c ? c.students.filter(n => !have.has(n)) : [];
    const cnt = Object.values(ST.plan).reduce((a, l) => a + l.length, 0);
    ov.querySelector(".bpIn").innerHTML = `<div class="bpTop"><h2>Bench plans</h2><button type="button" class="bpX" data-bp="close" aria-label="Close">✕</button></div>
      ${D.workshops.length > 1 ? `<div class="bpCh">${D.workshops.map(x => `<button type="button" data-bpws="${esc(x.id)}" class="${x.id === (w && w.id) ? "on" : ""}">${esc(x.name)}</button>`).join("")}</div>` : `<div class="bpInfo"><b>${esc(w ? w.name : "")}</b> workshop · ${esc(D.year)}</div>`}
      <div class="bpCh">${grades.map(g => `<button type="button" data-bpg="${esc(g)}" class="${g === ST.grade ? "on" : ""}">${esc(g)}</button>`).join("")}</div>
      <div class="bpCh">${cl.map(x => { const p = w ? saved(w.id, x.name) : {}, n = Object.values(p).flat().length;
        return `<button type="button" data-bpc="${esc(x.name)}" class="${x.name === ST.cls ? "on" : ""}${x.canEdit ? "" : " ro"}">${esc(x.name)}<small>${n ? n + "/" + x.students.length : x.students.length}</small></button>`; }).join("")}</div>
      ${!c ? `<p class="bpInfo">Choose a class.</p>` : `
      ${can ? "" : `<p class="bpRO">You can look at this plan. Only the teachers of ${esc(c.name)}, the workshop's responsible teachers and the seniors can change it.</p>`}
      <p class="bpInfo"><b>${esc(c.name)} · ${esc(splitText(c.students.length, B.filter(b => !state[b]).length || B.length))}</b>${can ? " · tap a student, then a bench" : ""}. Seated ${cnt} of ${c.students.length}.</p>
      <div class="bpG">${B.map(b => { const L = ST.plan[b] || [];
        return `<div class="bpB${state[b] ? " bad" : ""}${L.length >= 3 ? " n3" : ""}${ST.sel && can ? " drop" : ""}" data-bpb="${esc(b)}" role="button" tabindex="0" aria-label="Bench ${esc(b)}">
          <b>${esc(b)}${state[b] ? `<small>${esc(BAD[state[b]] || state[b])}</small>` : L.length ? `<small>${L.length}</small>` : ""}</b>
          ${L.map(n => `<button type="button" class="bpS${ST.sel === n ? " sel" : ""}" data-bps="${esc(n)}">${esc(n)}</button>`).join("")}</div>`; }).join("")}</div>
      <div class="bpUn" data-bpb="" role="button" tabindex="0"><b>Not seated · ${un.length}</b>${un.map(n => `<button type="button" class="bpS${ST.sel === n ? " sel" : ""}" data-bps="${esc(n)}">${esc(n)}</button>`).join("") || '<span class="bpInfo">Everyone has a bench.</span>'}</div>
      <div class="bpBt">${can ? `<button type="button" data-bp="split">Suggest even split</button><button type="button" data-bp="az">A–Z</button><button type="button" data-bp="clear">Clear</button>` : ""}
        <span class="sp"></span><button type="button" data-bp="tv">Show on TV</button><button type="button" data-bp="print">Print…</button>${can ? `<button type="button" class="p" data-bp="save">${ST.dirty ? "Save plan" : "Saved ✓"}</button>` : ""}</div>
      <div class="bpMsg${ST.msgOk ? " ok" : ST.msg ? " err" : ""}" aria-live="polite">${esc(ST.msg)}</div>
      <div id="bpPrBox"></div>`}`;
  }
  function pickClass(name) {
    const w = W(); ST.cls = name; ST.plan = clone(w ? saved(w.id, name) : {}); ST.sel = null; ST.dirty = false; ST.msg = "";
  }
  function leave() { return !ST.dirty || window.confirm("The bench plan has changes that are not saved. Leave without saving?"); }

  async function save() {
    const w = W(), c = C(); ST.msg = ""; ST.msgOk = false;
    try {
      const r = await O.call("benchSave", { workshop: w.id, cls: c.name, plan: ST.plan });
      const i = D.plans.findIndex(p => p.workshop === w.id && p.cls === c.name), rec = { workshop: w.id, cls: c.name, plan: clone(ST.plan), updated: r.updated, by: r.by };
      if (i === -1) D.plans.push(rec); else D.plans[i] = rec;
      ST.dirty = false; ST.msg = `Saved · ${r.seated} of ${r.of} students seated.`; ST.msgOk = true;
      try { const tv = JSON.parse(localStorage.getItem("benchTV") || "null"); if (tv && tv.cls === c.name) { tv.plan = ST.plan; tv.at = Date.now(); localStorage.setItem("benchTV", JSON.stringify(tv)); } } catch (e) {}
    } catch (e) { ST.msg = e.message; }
    draw();
  }

  // ---------- printing (prPrint is the site's A4 print helper) ----------
  function printBox() {
    const box = ov.querySelector("#bpPrBox"); if (!box) return;
    const today = new Date().toISOString().slice(0, 10);
    box.innerHTML = `<div class="bpPr"><b>Print</b>
      <div class="bpBt" style="margin:0"><button type="button" class="p" data-bpp="ccards">Class cards · ${esc(ST.cls)} (8 per page)</button><button type="button" data-bpp="sheet">Door sheet · ${esc(ST.cls)}</button></div>
      <div class="bpBt" style="margin:0"><button type="button" data-bpp="labels">Bench labels (no names) · stick once</button></div>
      <b style="margin-top:4px">Assessment round cards</b>
      <label>Competency<input id="bpPrT" placeholder="e.g. 5-02 Motor circuits"></label>
      <label>Day<input type="date" id="bpPrD" value="${today}"></label>
      <div class="bpBt" style="margin:0"><button type="button" class="p" data-bpp="cards">Print round cards · ${esc(ST.cls)}</button></div>
      <span class="bpInfo" style="margin:0">Round 1 is the first student on each bench, round 2 the second, and so on.</span></div>`;
    box.scrollIntoView({ behavior: "smooth", block: "start" });     // on a phone the options are below the benches
  }
  // the site's print helper is defined after this file loads: look it up when printing
  const P = o => window.prPrint ? window.prPrint(o) : (() => { const w = window.open("", "_blank"); w.document.write(o.pages.map(p => `<h2>${p.title}</h2>${p.html}`).join("")); w.print(); })();
  // C · one A4 for the door: the class big, the benches in pairs as in the workshop, names big
  function printSheet() {
    const w = W(), c = C(), B = w.benches, have = seated(), un = c.students.filter(n => !have.has(n));
    const rows = []; for (let i = 0; i < B.length; i += 2) rows.push(B.slice(i, i + 2));
    const cell = b => !b ? "<td></td>" : `<td style="width:50%;border:.4mm solid #111;border-radius:2mm;padding:2.5mm 3mm;vertical-align:top">
      <div style="font:700 26px Arial;line-height:1">${esc(b)}</div>
      <div dir="rtl" style="text-align:right;font:700 19px Arial;line-height:1.45;margin-top:1.5mm">${(ST.plan[b] || []).map(esc).join("<br>") || '<span style="color:#999;font-weight:400;font-size:13px">—</span>'}</div></td>`;
    P({ file: `Door sheet - ${c.name} - ${w.name}`, pages: [{ title: "",
      html: `<div style="display:flex;justify-content:space-between;align-items:flex-end;margin:0 0 4mm"><div><div style="font:700 34px Arial;line-height:1.1">${esc(c.name)}</div><div style="font-size:13px;color:#444">${esc(wsTitle(w))} · ${esc(D.year)} · ${c.students.length} students · find your bench</div></div><div style="font:700 15px Arial;color:#fff;background:#111;border-radius:2mm;padding:1mm 4mm">${esc(shortCls(c.name))}</div></div>
        <table style="width:100%;border-collapse:separate;border-spacing:3mm">${rows.map(r => `<tr>${cell(r[0])}${cell(r[1])}</tr>`).join("")}</table>` +
        (un.length ? `<p style="margin-top:3mm;font-size:13px"><b>Not seated yet:</b> ${esc(un.join(" · "))}</p>` : "") }] });
  }

  // Dec 2026: 4 cut-out cards per A4 (2 × 2), dashed cut lines, the school logo on each, big names
  const wsTitle = w => /workshop$/i.test(String(w.name).trim()) ? w.name : w.name + " workshop";
  const natural = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true });
  const SCISSORS = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg>';
  const benchUrl = (w, b) => new URL("./", location.href).href + "#ws=" + encodeURIComponent(w.id + ":bench=" + b);
  // ---- Dec 2026 (design D): 4 cut-out cards per A4. Fixed zones: logo + QR | bench code | names (shrink to fit) | footer.
  // Up to 8 names per card; names never wrap; nothing can push the QR off the card. A preview comes first.
  const shortCls = n => { const m = /^([A-Za-z\u0600-\u06FF]+)\s*(\d+)$/.exec(String(n).trim()); return m ? m[1][0].toUpperCase() + m[2] : String(n); };
  const MAXN = 8;
  async function logoImg() {
    let b = ""; try { b = window.prLogo ? await window.prLogo() : ""; } catch (e) { b = ""; }
    if (!b) return "";
    const src = "data:image/png;base64," + b, im = new Image(); im.src = src;
    try { await im.decode(); } catch (e) { return ""; }
    const h = 37, w = Math.round(h * im.naturalWidth / im.naturalHeight);   // px at 96 dpi (≈ 10 mm high)
    return `<img src="${src}" width="${w}" height="${h}" alt="" style="width:${w}px;height:${h}px;max-width:220px;object-fit:contain;display:block">`;
  }
  function cardHtml(w, b, rows, logo) {
    const qr = window.wsQR ? window.wsQR(benchUrl(w, b)).replace("<svg ", '<svg width="100%" height="100%" ') : "";
    const dev = ((w.devices || {})[b] || []).map(d => d.name);
    const mark = pos => `<div style="position:absolute;width:5mm;height:5mm;border:0 solid #111;${pos}"></div>`;
    return `<div class="bl" style="position:relative;height:130mm;box-sizing:border-box;padding:5mm 5mm 3.5mm;display:flex;flex-direction:column;background:#fff;color:#111;font-family:Arial,sans-serif;overflow:hidden;border:.25mm dashed #bbb">
      ${mark("top:0;left:0;border-top-width:.7mm;border-left-width:.7mm")}${mark("top:0;right:0;border-top-width:.7mm;border-right-width:.7mm")}${mark("bottom:0;left:0;border-bottom-width:.7mm;border-left-width:.7mm")}${mark("bottom:0;right:0;border-bottom-width:.7mm;border-right-width:.7mm")}
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:3mm;flex:none;height:22mm">
        <div style="min-width:0;overflow:hidden">${logo || '<b style="font-size:12px">OMHG EVA SCHOOL</b>'}</div>
        <div style="width:22mm;height:22mm;flex:none">${qr}</div></div>
      <div style="flex:none;text-align:center;font:700 ${rows === null ? 104 : 60}px Arial;line-height:1;margin:${rows === null ? "6mm 0 6mm" : "1.5mm 0 2mm"}">${esc(b)}</div>
      ${rows === null ? `<div style="flex:1;border-top:.6mm solid #111;padding-top:3mm;display:flex;flex-direction:column;gap:2mm;font-size:12px;color:#333">
          ${((w.devices || {})[b] || []).length ? "<b>On this bench</b>" + ((w.devices || {})[b] || []).slice(0, 8).map(d => `<div>${esc(d.name)} <span style="color:#777">· ${esc(d.id)}</span></div>`).join("") : '<span style="color:#777">No devices registered on this bench yet.</span>'}
          <div style="margin-top:auto;font-size:11px;color:#555">Scan the QR code to report a broken or missing device.</div></div>` : `
      <div class="blN" style="flex:1;min-height:0;overflow:hidden;border-top:.6mm solid #111;padding-top:1.5mm;display:flex;flex-direction:column;justify-content:space-evenly;font-size:17px">
        ${rows.length ? rows.map(r => `<div style="display:flex;flex-direction:row-reverse;align-items:center;gap:2.5mm;min-width:0">
          <span style="flex:none;font:700 .62em Arial;color:#fff;background:#111;border-radius:1mm;padding:.4mm 1.4mm">${esc(r.c)}</span>
          <span class="blT" dir="rtl" style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;font-weight:700;text-align:right">${esc(r.n)}</span></div>`).join("")
          : '<div style="font-size:13px;color:#777">No class seated here yet.</div>'}</div>`}
      <div style="flex:none;height:5mm;margin-top:1.5mm;font-size:8.5px;color:#444;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:.2mm solid #ccc;padding-top:1mm">${esc(wsTitle(w))} · ${esc(D.year)}${rows !== null && dev.length ? " · " + esc(dev.join(" · ")) : ""}</div></div>`;
  }
  // names start at 17px and get smaller (to 9px) until every name fits on its line and the list fits its box
  function fit(root) {
    root.querySelectorAll(".blN").forEach(box => {
      let fs = 17;
      const bad = () => box.scrollHeight > box.clientHeight + 1 || [...box.querySelectorAll(".blT")].some(t => t.scrollWidth > t.clientWidth + 1);
      while (bad() && fs > 9) { fs -= 0.5; box.style.fontSize = fs + "px"; }
    });
  }
  function benchRowsOf(w, b) {
    const rank = g => { const i = D.grades.indexOf(g); return i === -1 ? 99 : i; };
    const classes = D.classes.slice().sort((a, c) => rank(a.grade) - rank(c.grade) || natural(a.name, c.name));
    const out = [];
    classes.forEach(c => { const p = c.name === ST.cls && w.id === (W() || {}).id ? ST.plan : saved(w.id, c.name); (p[b] || []).forEach(n => out.push({ c: shortCls(c.name), n })); });
    return out;
  }
  // A · one card per bench for one class: bench code, class tag, its 1–3 names very big (8 per A4, for card sleeves)
  async function printClassCards() {
    const w = W(), c = C(), logo = await logoImg(), tag = shortCls(c.name);
    const used = w.benches.filter(b => (ST.plan[b] || []).length);
    if (!used.length) { ST.msg = "No student is seated in " + c.name + " yet."; draw(); return; }
    const mark = pos => `<div style="position:absolute;width:4mm;height:4mm;border:0 solid #111;${pos}"></div>`;
    const tmp = document.createElement("div"); tmp.style.cssText = "position:absolute;left:-30000px;top:0;width:92mm";
    tmp.innerHTML = used.map(b => `<div class="bl" style="position:relative;height:66mm;box-sizing:border-box;padding:4mm 4.5mm 3mm;display:flex;flex-direction:column;background:#fff;color:#111;font-family:Arial,sans-serif;overflow:hidden;border:.25mm dashed #bbb">
      ${mark("top:0;left:0;border-top-width:.6mm;border-left-width:.6mm")}${mark("top:0;right:0;border-top-width:.6mm;border-right-width:.6mm")}${mark("bottom:0;left:0;border-bottom-width:.6mm;border-left-width:.6mm")}${mark("bottom:0;right:0;border-bottom-width:.6mm;border-right-width:.6mm")}
      <div style="display:flex;justify-content:space-between;align-items:center;flex:none">
        <span style="font:700 40px Arial;line-height:1">${esc(b)}</span>
        <span style="font:700 20px Arial;color:#fff;background:#111;border-radius:1.5mm;padding:.8mm 3mm">${esc(tag)}</span></div>
      <div class="blN" style="flex:1;min-height:0;overflow:hidden;border-top:.5mm solid #111;margin-top:2mm;padding-top:1mm;display:flex;flex-direction:column;justify-content:space-evenly;font-size:22px">
        ${(ST.plan[b] || []).map(n => `<div class="blT" dir="rtl" style="white-space:nowrap;overflow:hidden;font-weight:700;text-align:right">${esc(n)}</div>`).join("")}</div>
      <div style="flex:none;display:flex;justify-content:space-between;align-items:center;gap:2mm;border-top:.2mm solid #ccc;padding-top:1mm;font-size:8px;color:#444">
        <span>${esc(c.name)} · ${esc(wsTitle(w))} · ${esc(D.year)}</span>${logo ? logo.replace(/width="\d+" height="\d+"/, "").replace(/style="[^"]*"/, 'style="height:5mm;width:auto;display:block"') : ""}</div></div>`).join("");
    document.body.appendChild(tmp);
    tmp.querySelectorAll(".blN").forEach(box => { let fs = 22; const bad = () => box.scrollHeight > box.clientHeight + 1 || [...box.querySelectorAll(".blT")].some(t => t.scrollWidth > t.clientWidth + 1); while (bad() && fs > 10) { fs -= 0.5; box.style.fontSize = fs + "px"; } });
    const cards = [...tmp.children].map(x => x.outerHTML); tmp.remove();
    preview(w, cards, { per: 8, cw: "92mm", gap: "2mm", title: "Class cards · " + c.name, file: `Class cards - ${c.name} - ${w.name}` });
  }
  // B · the workshop TV: a second window (dragged to the TV, or opened there when the browser can) shows one class
  async function showOnTv() {
    const w = W(), c = C(); if (!c) return;
    const logo = await (async () => { try { return window.prLogo ? await window.prLogo() : ""; } catch (e) { return ""; } })();
    const data = { ws: wsTitle(w), year: D.year, cls: c.name, tag: shortCls(c.name), benches: w.benches, plan: ST.plan, state: w.state || {}, at: Date.now() };
    try { localStorage.setItem("benchTV", JSON.stringify(data)); if (logo) localStorage.setItem("benchTVlogo", logo); } catch (e) {}
    const url = new URL("bench-tv.html", location.href).href;
    let feat = "popup,width=1280,height=720";
    try {   // Chrome/Edge on a laptop: open it straight on the TV (the extended screen) when allowed
      if ("getScreenDetails" in window) { const sd = await window.getScreenDetails(), tv = sd.screens.find(x => !x.isPrimary);
        if (tv) feat = `popup,left=${tv.availLeft},top=${tv.availTop},width=${tv.availWidth},height=${tv.availHeight}`; }
    } catch (e) {}
    const win = window.open(url, "benchTV", feat);
    ST.msg = win ? `${c.name} is on the TV window. Move it to the TV and press "Full screen" there. Changing the plan updates it.` : "The browser blocked the TV window. Allow pop-ups for this site and try again.";
    ST.msgOk = !!win; draw();
  }
  async function printLabels() {
    const w = W(), logo = await logoImg();
    // build the cards off screen at their printed size, shrink the names, then preview
    const tmp = document.createElement("div");
    tmp.style.cssText = "position:absolute;left:-30000px;top:0;width:94.5mm";
    tmp.innerHTML = w.benches.map(b => cardHtml(w, b, null, logo)).join("");
    document.body.appendChild(tmp); fit(tmp);
    const cards = [...tmp.children].map(x => x.outerHTML); tmp.remove();
    preview(w, cards);
  }
  let pvTitle = "";
  function preview(w, cards, opt) {
    opt = opt || {}; pvTitle = opt.title || "Bench labels";
    const per = opt.per || 4, cw = opt.cw || "94.5mm";
    const pv = document.createElement("div"); pv.id = "bpPrev";
    pv.style.cssText = "position:fixed;inset:0;z-index:110;background:rgba(0,0,0,.6);overflow:auto;padding:12px 10px 90px";
    const over = opt.per ? [] : [];
    pv.innerHTML = `<div style="max-width:780px;margin:0 auto">
      <div style="background:var(--card,#fff);color:var(--ink,#111);border-radius:14px;padding:10px 12px;margin:0 0 10px;font-size:14px">
        <b>Preview · ${esc(pvTitle || "")}${pvTitle ? " · " : ""}${cards.length} cards · ${Math.ceil(cards.length / per)} page${Math.ceil(cards.length / per) > 1 ? "s" : ""}</b></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(${cw},1fr));gap:10px;justify-items:center">${cards.map(c => `<div style="width:${cw}">${c}</div>`).join("")}</div></div>
      <div style="position:fixed;left:0;right:0;bottom:0;display:flex;gap:8px;justify-content:center;padding:12px 12px calc(12px + env(safe-area-inset-bottom));background:rgba(0,0,0,.75)">
        <button type="button" data-pv="back" style="border:0;border-radius:10px;padding:12px 18px;font:600 15px system-ui;background:#fff;color:#111">Back</button>
        <button type="button" data-pv="print" style="border:0;border-radius:10px;padding:12px 18px;font:700 15px system-ui;background:#FACC15;color:#111">Print / Save PDF</button></div>`;
    document.body.appendChild(pv);
    pv.addEventListener("click", e => {
      const a = e.target.closest("[data-pv]"); if (!a) return;
      if (a.dataset.pv === "back") { pv.remove(); return; }
      const pages = []; for (let i = 0; i < cards.length; i += per) pages.push({ title: "", html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:${opt.gap || "3mm"}">${cards.slice(i, i + per).join("")}</div>` });
      pv.remove(); P({ bare: true, file: opt.file || `Bench labels - ${w.name} - ${D.year}`, pages });
    });
  }
  function printCards() {
    const w = W(), c = C(), t = (ov.querySelector("#bpPrT").value || "").trim(), d = ov.querySelector("#bpPrD").value;
    const rounds = Math.max(1, ...Object.values(ST.plan).map(l => l.length)), have = seated(), extra = c.students.filter(n => !have.has(n));
    const cards = [];
    for (let r = 0; r < rounds; r++) w.benches.forEach(b => { const n = (ST.plan[b] || [])[r]; if (n) cards.push({ b, n, r: r + 1 }); });
    extra.forEach(n => cards.push({ b: "—", n, r: rounds + 1 }));
    const per = 8, pages = [];
    for (let i = 0; i < cards.length; i += per) pages.push({ title: "", html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">${cards.slice(i, i + per).map(k => `
      <div style="border:.4mm dashed #888;border-radius:2mm;padding:5mm;height:62mm;box-sizing:border-box;display:flex;flex-direction:column">
        <div style="font-size:11px;color:#444">${esc(t || "Assessment")} · ${esc(c.name)}${d ? " · " + esc(d) : ""} · Round ${k.r}</div>
        <div style="font:700 54px Arial;line-height:1.05;margin:3mm 0">${esc(k.b)}</div><div style="font:700 20px Arial">${esc(k.n)}</div>
        <div style="margin-top:auto;font-size:10px;color:#555">${esc(w.name)} workshop</div></div>`).join("")}</div>` });
    P({ file: `Round cards - ${c.name}${t ? " - " + t : ""}`, pages: pages.length ? pages : [{ title: "No students seated", html: "" }] });
  }

  function onClick(e) {
    const t = e.target, b = t.closest("[data-bp]");
    if (t === ov || (b && b.dataset.bp === "close")) { if (leave()) close(); return; }
    const ws = t.closest("[data-bpws]"); if (ws) { if (!leave()) return; ST.ws = ws.dataset.bpws; pickClass(ST.cls); draw(); return; }
    const g = t.closest("[data-bpg]"); if (g) { ST.grade = g.dataset.bpg; draw(); return; }
    const c = t.closest("[data-bpc]"); if (c) { if (c.dataset.bpc !== ST.cls && !leave()) return; pickClass(c.dataset.bpc); draw(); return; }
    const can = C() && C().canEdit;
    const s = t.closest("[data-bps]");
    // a student picked and another one tapped: the picked one goes to that student's bench (tapping a bench full of names works)
    if (s && can && (ST.sel == null || ST.sel === s.dataset.bps)) { const n = s.dataset.bps; ST.sel = ST.sel === n ? null : n; draw(); return; }
    const bb = t.closest("[data-bpb]");
    if (bb && can && ST.sel != null) {
      const to = bb.dataset.bpb, n = ST.sel;
      Object.keys(ST.plan).forEach(k => { ST.plan[k] = ST.plan[k].filter(x => x !== n); if (!ST.plan[k].length) delete ST.plan[k]; });
      if (to) (ST.plan[to] = ST.plan[to] || []).push(n);
      ST.sel = null; ST.dirty = true; ST.msg = ""; draw(); return;
    }
    const pp = t.closest("[data-bpp]");
    if (pp) { const k = pp.dataset.bpp; if (k === "sheet") printSheet(); else if (k === "labels") printLabels(); else if (k === "ccards") printClassCards(); else printCards(); return; }
    if (!b) return;
    const w = W(), cl = C();
    if (b.dataset.bp === "split") { ST.plan = split(cl.students, w.benches, w.state || {}); ST.dirty = true; ST.msg = ""; draw(); }
    else if (b.dataset.bp === "az") { ST.plan = split([...cl.students].sort((x, y) => x.localeCompare(y)), w.benches, w.state || {}); ST.dirty = true; ST.msg = ""; draw(); }
    else if (b.dataset.bp === "clear") { if (window.confirm("Take every student off the benches?")) { ST.plan = {}; ST.dirty = true; draw(); } }
    else if (b.dataset.bp === "save") { if (ST.dirty) save(); }
    else if (b.dataset.bp === "tv") { showOnTv(); }
    else if (b.dataset.bp === "print") { if (ST.dirty) { ST.msg = "Save the plan first, then print."; draw(); return; } printBox(); }
  }
  function close() { if (ov) ov.remove(); ov = null; document.body.style.overflow = ""; }

  // opts: { call(action, data), workshop?, cls? }
  async function open(opts) {
    O = opts; css(); close();
    ov = document.createElement("div"); ov.id = "bpOv"; ov.innerHTML = '<div class="bpIn" role="dialog" aria-modal="true" aria-label="Bench plans"><p class="bpInfo">Loading…</p></div>';
    document.body.appendChild(ov); document.body.style.overflow = "hidden";
    ov.addEventListener("click", onClick);
    ov.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-bpb]")) { e.preventDefault(); e.target.click(); } if (e.key === "Escape" && leave()) close(); });
    try { D = await O.call("benchGet", {}); } catch (e) { ov.querySelector(".bpIn").innerHTML = `<div class="bpTop"><h2>Bench plans</h2><button type="button" class="bpX" data-bp="close">✕</button></div><p class="bpMsg err">${esc(e.message)}</p>`; return; }
    if (!D.workshops.length) { ov.querySelector(".bpIn").innerHTML = `<div class="bpTop"><h2>Bench plans</h2><button type="button" class="bpX" data-bp="close">✕</button></div><p class="bpInfo">No workshop yet. Add one in Workshop first.</p>`; return; }
    ST = { ws: opts.workshop && D.workshops.some(w => w.id === opts.workshop) ? opts.workshop : D.workshops[0].id, grade: "", cls: "", plan: {}, sel: null, dirty: false, msg: "" };
    const want = opts.cls && D.classes.find(c => c.name.toLowerCase() === String(opts.cls).toLowerCase());
    const first = want || D.classes.find(c => c.mine) || D.classes.find(c => c.canEdit) || D.classes[0];
    if (first) { ST.grade = first.grade; pickClass(first.name); }
    draw();
  }
  window.BENCH = { open, _split: split };
})();
