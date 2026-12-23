// Line-art faces (Dec 2026). Each teacher builds a face from simple line pieces; only a short code is saved,
// e.g. "F0·R0·H1·B1·E0·G1·M0·D2·C0" (server: Hub.gs → Faces tab). This file draws a face from its code and
// opens the "Make my face" screen.
//   Faces.svg(code, size, name)   → SVG text (no code: the name's initial in a coloured circle)
//   Faces.edit({ code, onSave })  → opens the builder; onSave(code) returns a promise
(function () {
  const P = {
    face: [["Oval", "M50 24 C67 24 75 38 75 55 C75 74 64 85 50 85 C36 85 25 74 25 55 C25 38 33 24 50 24 Z"],
           ["Round", "M50 25 C68 25 78 38 78 56 C78 74 66 85 50 85 C34 85 22 74 22 56 C22 38 32 25 50 25 Z"],
           ["Square", "M31 28 Q50 21 69 28 Q77 34 76 56 Q75 78 50 85 Q25 78 24 56 Q23 34 31 28 Z"]],
    ears: [["Normal", "M25 54 Q18 54 19 61 Q20 67 26 66 M75 54 Q82 54 81 61 Q80 67 74 66"],
           ["Small", "M25 56 Q21 57 22 61 Q23 64 26 64 M75 56 Q79 57 78 61 Q77 64 74 64"],
           ["Big", "M25 50 Q13 50 14 60 Q15 70 26 68 M75 50 Q87 50 86 60 Q85 70 74 68"]],
    hair: [["Bald", "M40 29 Q50 25 60 29"],
           ["Short", "M25 48 C23 28 38 18 51 19 C66 19 78 30 75 48 C71 38 61 34 50 35 C39 34 30 38 25 48"],
           ["Curly", "M25 46 Q21 36 29 31 Q29 22 38 22 Q42 15 51 18 Q59 14 64 21 Q73 21 73 30 Q80 35 75 46 Q70 38 60 38 Q50 32 40 38 Q30 38 25 46"],
           ["Side part", "M25 48 C24 30 36 19 50 19 C66 19 77 30 75 48 C66 40 52 34 42 26 C38 34 32 40 25 48"],
           ["Long", "M25 50 C22 28 37 17 51 18 C67 18 80 30 75 52 L79 82 M25 50 L21 82 M75 48 C68 38 58 33 50 34 C42 33 32 38 25 48"],
           ["Cap", "M24 47 C24 29 36 20 50 20 C64 20 76 29 76 47 Z M76 47 H88 M50 20 V24 M36 25 Q50 34 64 25"],
           ["Hijab", "M50 13 C73 13 85 32 85 56 C85 77 74 93 50 95 C26 93 15 77 15 56 C15 32 27 13 50 13 Z M27 50 C28 33 38 25 50 25 C62 25 72 33 73 50"],
           // added 23 Dec 2026 (codes keep their numbers: new styles go at the end)
           ["Textured", "M25 50 C23 34 29 23 39 21 Q42 15 48 18 Q52 13 57 18 Q62 14 65 21 Q74 23 75 35 Q77 43 75 50 C72 40 63 34 50 34 C38 34 29 40 25 50 M37 27 L40 31 M46 23 L47 28 M55 23 L54 28 M64 26 L61 30"],
           ["Buzz cut", "M26 47 C27 32 37 24 50 24 C63 24 73 32 74 47 M31 37 Q50 29 69 37"],
           ["Spiky", "M25 48 L28 34 L33 38 L36 24 L42 32 L46 18 L51 30 L56 18 L60 31 L65 22 L67 36 L72 32 L75 48"],
           ["Slicked back", "M25 48 C24 28 38 18 51 18 C66 18 77 28 75 48 C72 36 62 30 50 30 C40 30 32 34 25 48 M36 24 Q50 21 66 27 M33 30 Q50 25 69 32"],
           ["Bob", "M27 47 C25 28 38 18 50 18 C62 18 75 28 73 47 L76 74 Q71 77 67 72 M27 47 L24 74 Q29 77 33 72 M73 46 C66 36 56 30 44 32 C36 34 30 40 27 47"],
           ["Ponytail", "M25 48 C23 28 38 18 51 19 C66 19 78 30 75 48 C70 38 60 33 50 34 C40 33 31 38 25 48 M74 30 Q87 34 86 50 Q85 63 78 72 M74 28 l4 4"],
           ["Bun", "M25 48 C24 30 36 21 50 21 C64 21 76 30 75 48 C70 38 60 33 50 34 C40 33 30 38 25 48 M41 14 a9 7.5 0 1 0 18 0 a9 7.5 0 1 0 -18 0"],
           ["Long curly", "M25 48 Q19 40 24 32 Q24 20 36 19 Q42 13 50 16 Q58 13 64 19 Q76 20 76 32 Q81 40 75 48 M25 48 Q19 56 23 64 Q18 72 24 80 M75 48 Q81 56 77 64 Q82 72 76 80 M75 46 C68 37 58 33 50 34 C42 33 32 37 25 46"],
           ["Braid", "M25 50 C22 28 37 17 51 18 C67 18 80 30 75 52 M75 48 C68 38 58 33 50 34 C42 33 32 38 25 48 M25 50 L22 70 M76 52 q5 4 0 8 q5 4 0 8 q5 4 0 8 q5 4 0 8"]],
    brows: [["None", ""], ["Straight", "M37 46 H46 M54 46 H63"], ["Arched", "M36 47 Q41 43 46 47 M54 47 Q59 43 64 47"], ["Thick", "M36 46 L46 45 M54 45 L64 46"]],
    eyes: [["Dots", "M41 55 v0.1 M59 55 v0.1"], ["Lashes", "M41 55 v0.1 M59 55 v0.1", "M36 51 L38.5 53 M41 49.5 V52 M46 51 L43.5 53 M54 51 L56.5 53 M59 49.5 V52 M64 51 L61.5 53"],
           ["Happy", "M37 56 Q41 52 45 56 M55 56 Q59 52 63 56"], ["Open", "M38 55 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M56 55 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0"]],
    glasses: [["None", ""], ["Round", "M34 55 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M52 55 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M48 55 H52"],
              ["Square", "M33 50 H47 V60 H33 Z M53 50 H67 V60 H53 Z M47 54 H53"],
              ["Sunglasses", "M33 56 a8 7.5 0 1 0 16 0 a8 7.5 0 1 0 -16 0 M51 56 a8 7.5 0 1 0 16 0 a8 7.5 0 1 0 -16 0 M49 55 H51 M33 54 L25 52 M67 54 L75 52", "#3A3340"]],
    mouth: [["Smile", "M42 73 Q50 79 58 73"], ["Big smile", "M41 71 Q50 81 59 71 Z"], ["Calm", "M44 74 H56"], ["Grin", "M39 70 Q50 82 61 70 Z M40.5 72 H59.5", "#FFFFFF"]],
    beard: [["None", ""], ["Moustache", "M42 68 Q46 65 50 68 Q54 65 58 68"], ["Full beard", "M26 60 C28 79 40 87 50 87 C60 87 72 79 74 60 M41 76 Q50 81 59 76"], ["Goatee", "M45 78 Q50 86 55 78"], ["Stubble", "M26.8 68.2 v0.1 M28.3 71.9 v0.1 M30.6 75.3 v0.1 M33.6 78.3 v0.1 M37.1 80.7 v0.1 M41.2 82.5 v0.1 M45.5 83.6 v0.1 M50 84 v0.1 M54.5 83.6 v0.1 M58.8 82.5 v0.1 M62.9 80.7 v0.1 M66.4 78.3 v0.1 M69.4 75.3 v0.1 M71.7 71.9 v0.1 M73.2 68.2 v0.1 M43 67.2 v0.1 M46.5 67.2 v0.1 M50 67.2 v0.1 M53.5 67.2 v0.1 M57 67.2 v0.1 M44 80.5 v0.1 M50 80.5 v0.1 M56 80.5 v0.1", 1.7]],
    color: [["Yellow", "#F7C948"], ["Mint", "#BFE3C8"], ["Sky", "#BFD7F0"], ["Rose", "#F3C7C0"], ["Lavender", "#D8CCF0"], ["Sand", "#EADBC0"]]
  };
  // code letters, in the order they are saved
  const KEYS = [["face", "F"], ["ears", "R"], ["hair", "H"], ["brows", "B"], ["eyes", "E"], ["glasses", "G"], ["mouth", "M"], ["beard", "D"], ["color", "C"]];
  const TABS = { en: { face: "Face", ears: "Ears", hair: "Hair", brows: "Brows", eyes: "Eyes", glasses: "Glasses", beard: "Beard", mouth: "Mouth", color: "Colour" },
                 ar: { face: "الوجه", ears: "الأذن", hair: "الشعر", brows: "الحواجب", eyes: "العيون", glasses: "النظارة", beard: "اللحية", mouth: "الفم", color: "اللون" } };
  const TX = { en: { title: "Make my face", random: "Random", save: "Save my face", cancel: "Cancel", saved: "Saved", note: "Only you can change it. A senior can reset it.", code: "Saved as a short code:" },
               ar: { title: "اصنع وجهي", random: "عشوائي", save: "احفظ وجهي", cancel: "إلغاء", saved: "تم الحفظ", note: "أنت فقط تستطيع تغييره، ويمكن للسينيور إعادة ضبطه.", code: "يُحفظ ككود قصير:" } };
  const ORDER = ["face", "ears", "hair", "brows", "eyes", "glasses", "beard", "mouth", "color"];
  // the Hair tab in two groups (numbers = places in P.hair)
  const HAIR_GROUPS = [["boys", [0, 8, 1, 7, 9, 10, 3, 2, 5]], ["girls", [4, 15, 13, 14, 12, 11, 6]]];
  const HG = { en: { boys: "Boys", girls: "Girls" }, ar: { boys: "شباب", girls: "بنات" } };
  const DEF = { face: 0, ears: 0, hair: 1, brows: 1, eyes: 0, glasses: 0, mouth: 0, beard: 0, color: 0 };

  function parse(code) {
    if (!code) return null;
    const s = Object.assign({}, DEF);
    String(code).split("·").forEach(p => { const k = KEYS.find(x => x[1] === p[0]); const n = Number(p.slice(1)); if (k && P[k[0]][n]) s[k[0]] = n; });
    return s;
  }
  const encode = s => KEYS.map(([k, l]) => l + (s[k] || 0)).join("·");
  function parts(s) {
    const hijab = P.hair[s.hair][0] === "Hijab", out = [];
    if (hijab) out.push([P.hair[s.hair][1], 2.6]);
    out.push([P.face[s.face][1], 2.6]);
    if (!hijab) { out.push([P.ears[s.ears][1], 2.4]); out.push([P.hair[s.hair][1], 2.6]); }
    const ey = P.eyes[s.eyes], dots = ey[0] === "Dots" || ey[0] === "Lashes";
    if (P.brows[s.brows][1]) out.push([P.brows[s.brows][1], 2.6]);
    out.push([ey[1], dots ? 5 : 2.4]);
    if (ey[2]) out.push([ey[2], 1.8]);
    const gl = P.glasses[s.glasses], mo = P.mouth[s.mouth];
    if (gl[1]) out.push([gl[1], 2.2, gl[2]]);
    out.push(["M50 58 Q47 64 51 66", 2.2]);
    out.push([mo[1], 2.4, mo[2]]);
    if (P.beard[s.beard][1]) out.push([P.beard[s.beard][1], P.beard[s.beard][2] || 2.4]);
    return out;
  }
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function drawSel(s, size, label) {
    return `<svg class="fcSvg" viewBox="0 0 100 100" width="${size}" height="${size}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><circle cx="50" cy="50" r="50" fill="${P.color[s.color][1]}"/>` +
      `<g fill="none" stroke="#1D1D1D" stroke-linecap="round" stroke-linejoin="round">${parts(s).map(([d, w, f]) => `<path d="${d}" stroke-width="${w}"${f ? ` fill="${f}"` : ""}/>`).join("")}</g></svg>`;
  }
  const INIT_COL = ["#F7C948", "#BFE3C8", "#BFD7F0", "#F3C7C0", "#D8CCF0", "#EADBC0"];
  function svg(code, size, name) {
    const s = parse(code);
    if (s) return drawSel(s, size || 40, name || "");
    const n = String(name || "?").trim(), col = INIT_COL[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % INIT_COL.length];
    return `<svg class="fcSvg" viewBox="0 0 100 100" width="${size || 40}" height="${size || 40}" ${name ? `role="img" aria-label="${esc(name)}"` : 'aria-hidden="true"'}><circle cx="50" cy="50" r="50" fill="${col}"/>` +
      `<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="42" fill="#1D1D1D">${esc(n.charAt(0).toUpperCase())}</text></svg>`;
  }
  function css() {
    if (document.getElementById("fcCss")) return;
    const st = document.createElement("style"); st.id = "fcCss";
    st.textContent = `.fcOvl{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}
.fcDlg{background:var(--bg,#FBF8EE);color:var(--ink,#1d1d1d);width:min(440px,100%);max-height:94vh;overflow:auto;border-radius:22px 22px 0 0;display:flex;flex-direction:column;font-family:inherit}
@media(min-width:600px){.fcOvl{align-items:center}.fcDlg{border-radius:22px}}
.fcTop{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 4px}.fcTop h2{margin:0;font-size:18px}
.fcBtn{height:40px;border:1px solid var(--line,#E6DFCF);border-radius:20px;background:var(--card,#fff);color:var(--ink,#1d1d1d);padding:0 14px;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}
.fcPrev{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 0 10px}.fcCode{font-size:12px;color:var(--muted,#666)}.fcCode b{font-family:ui-monospace,Menlo,monospace;font-weight:500;color:var(--ink,#1d1d1d)}
.fcTabs{display:flex;gap:8px;overflow-x:auto;padding:2px 16px 10px;scrollbar-width:none}.fcTabs::-webkit-scrollbar{display:none}
.fcTab{flex:none;height:38px;border-radius:19px;padding:0 14px;border:1px solid var(--line,#E6DFCF);background:var(--card,#fff);color:var(--ink,#1d1d1d);font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}.fcTab.on{background:#F7C948;border-color:#F7C948;color:#18181B}
.fcSheet{background:var(--card,#fff);border-radius:22px 22px 0 0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:12px}
.fcGH{font-size:13px;font-weight:700;color:var(--muted,#666);letter-spacing:.04em;text-transform:uppercase;margin-top:2px}.fcGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.fcOpt{aspect-ratio:1/1;border-radius:18px;border:1px solid var(--line,#E6DFCF);background:var(--bg,#FBF8EE);padding:6px;display:flex;align-items:center;justify-content:center;cursor:pointer}.fcOpt.on{border:3px solid #C99A0B}.fcOpt svg{width:100%;height:100%}
.fcSave{min-height:50px;border-radius:25px;border:0;background:#F7C948;color:#18181B;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer}.fcNote{font-size:12px;color:var(--muted,#666);text-align:center}.fcErr{color:#b91c1c;font-size:13.5px;text-align:center}`;
    document.head.appendChild(st);
  }
  function edit(opt) {
    css();
    const ar = (opt.lang || document.documentElement.lang) === "ar", T = TX[ar ? "ar" : "en"], TB = TABS[ar ? "ar" : "en"];
    let s = parse(opt.code) || Object.assign({}, DEF), tab = "hair";
    const o = document.createElement("div"); o.className = "fcOvl";
    o.innerHTML = `<div class="fcDlg" role="dialog" aria-label="${esc(T.title)}" dir="${ar ? "rtl" : "ltr"}"></div>`;
    document.body.appendChild(o);
    const box = o.firstChild;
    const draw = () => {
      box.innerHTML = `<div class="fcTop"><button type="button" class="fcBtn" data-fx>${esc(T.cancel)}</button><h2>${esc(T.title)}</h2><button type="button" class="fcBtn" data-fr>${esc(T.random)}</button></div>
        <div class="fcPrev">${drawSel(s, 160, T.title)}<div class="fcCode">${esc(T.code)} <b>${esc(encode(s))}</b></div></div>
        <div class="fcTabs">${ORDER.map(k => `<button type="button" class="fcTab${k === tab ? " on" : ""}" data-ft="${k}">${esc(TB[k])}</button>`).join("")}</div>
        <div class="fcSheet">${(tab === "hair" ? HAIR_GROUPS : [["", P[tab].map((x, i) => i)]]).map(([g, ids]) => (g ? `<div class="fcGH">${esc(HG[ar ? "ar" : "en"][g])}</div>` : "") +
          `<div class="fcGrid">${ids.filter(i => P[tab][i]).map(i => { const x = P[tab][i], s2 = Object.assign({}, s, { [tab]: i });
          return `<button type="button" class="fcOpt${s[tab] === i ? " on" : ""}" data-fo="${i}" aria-label="${esc(x[0])}" title="${esc(x[0])}">${tab === "color" ? `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${x[1]}"/></svg>` : drawSel(s2, 70, "")}</button>`; }).join("")}</div>`).join("")}
          <div class="fcErr" data-fe></div><button type="button" class="fcSave" data-fs>${esc(T.save)}</button><div class="fcNote">${esc(T.note)}</div></div>`;
    };
    draw();
    o.addEventListener("click", async ev => {
      const t = ev.target;
      if (t === o || t.closest("[data-fx]")) { o.remove(); return; }
      if (t.closest("[data-fr]")) { const r = n => Math.floor(Math.random() * n); ORDER.forEach(k => { s[k] = r(P[k].length); }); draw(); return; }
      const tb = t.closest("[data-ft]"); if (tb) { tab = tb.dataset.ft; draw(); return; }
      const op = t.closest("[data-fo]"); if (op) { s[tab] = Number(op.dataset.fo); draw(); return; }
      const sv = t.closest("[data-fs]");
      if (sv) {
        sv.disabled = true;
        try { await opt.onSave(encode(s)); o.remove(); }
        catch (e) { sv.disabled = false; box.querySelector("[data-fe]").textContent = e.message || String(e); }
      }
    });
  }
  window.Faces = { svg, edit, parse, encode };
})();
