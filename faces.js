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
           ["Hijab", "M50 13 C73 13 85 32 85 56 C85 77 74 93 50 95 C26 93 15 77 15 56 C15 32 27 13 50 13 Z M27 50 C28 33 38 25 50 25 C62 25 72 33 73 50"]],
    brows: [["None", ""], ["Straight", "M37 46 H46 M54 46 H63"], ["Arched", "M36 47 Q41 43 46 47 M54 47 Q59 43 64 47"], ["Thick", "M36 46 L46 45 M54 45 L64 46"]],
    eyes: [["Dots", "M41 55 v0.1 M59 55 v0.1"], ["Lashes", "M41 55 v0.1 M59 55 v0.1", "M36 51 L38.5 53 M41 49.5 V52 M46 51 L43.5 53 M54 51 L56.5 53 M59 49.5 V52 M64 51 L61.5 53"],
           ["Happy", "M37 56 Q41 52 45 56 M55 56 Q59 52 63 56"], ["Open", "M38 55 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M56 55 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0"]],
    glasses: [["None", ""], ["Round", "M34 55 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M52 55 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M48 55 H52"],
              ["Square", "M33 50 H47 V60 H33 Z M53 50 H67 V60 H53 Z M47 54 H53"]],
    mouth: [["Smile", "M42 73 Q50 79 58 73"], ["Big smile", "M41 71 Q50 81 59 71 Z"], ["Calm", "M44 74 H56"]],
    beard: [["None", ""], ["Moustache", "M42 68 Q46 65 50 68 Q54 65 58 68"], ["Full beard", "M26 60 C28 79 40 87 50 87 C60 87 72 79 74 60 M41 76 Q50 81 59 76"], ["Goatee", "M45 78 Q50 86 55 78"]],
    color: [["Yellow", "#F7C948"], ["Mint", "#BFE3C8"], ["Sky", "#BFD7F0"], ["Rose", "#F3C7C0"], ["Lavender", "#D8CCF0"], ["Sand", "#EADBC0"]]
  };
  // code letters, in the order they are saved
  const KEYS = [["face", "F"], ["ears", "R"], ["hair", "H"], ["brows", "B"], ["eyes", "E"], ["glasses", "G"], ["mouth", "M"], ["beard", "D"], ["color", "C"]];
  const TABS = { en: { face: "Face", ears: "Ears", hair: "Hair", brows: "Brows", eyes: "Eyes", glasses: "Glasses", beard: "Beard", mouth: "Mouth", color: "Colour" },
                 ar: { face: "الوجه", ears: "الأذن", hair: "الشعر", brows: "الحواجب", eyes: "العيون", glasses: "النظارة", beard: "اللحية", mouth: "الفم", color: "اللون" } };
  const TX = { en: { title: "Make my face", random: "Random", save: "Save my face", cancel: "Cancel", saved: "Saved", note: "Only you can change it. A senior can reset it.", code: "Saved as a short code:" },
               ar: { title: "اصنع وجهي", random: "عشوائي", save: "احفظ وجهي", cancel: "إلغاء", saved: "تم الحفظ", note: "أنت فقط تستطيع تغييره، ويمكن للسينيور إعادة ضبطه.", code: "يُحفظ ككود قصير:" } };
  const ORDER = ["face", "ears", "hair", "brows", "eyes", "glasses", "beard", "mouth", "color"];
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
    if (P.glasses[s.glasses][1]) out.push([P.glasses[s.glasses][1], 2.2]);
    out.push(["M50 58 Q47 64 51 66", 2.2]);
    out.push([P.mouth[s.mouth][1], 2.4]);
    if (P.beard[s.beard][1]) out.push([P.beard[s.beard][1], 2.4]);
    return out;
  }
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function drawSel(s, size, label) {
    return `<svg class="fcSvg" viewBox="0 0 100 100" width="${size}" height="${size}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><circle cx="50" cy="50" r="50" fill="${P.color[s.color][1]}"/>` +
      `<g fill="none" stroke="#1D1D1D" stroke-linecap="round" stroke-linejoin="round">${parts(s).map(([d, w]) => `<path d="${d}" stroke-width="${w}"/>`).join("")}</g></svg>`;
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
.fcGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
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
        <div class="fcSheet"><div class="fcGrid">${P[tab].map((x, i) => { const s2 = Object.assign({}, s, { [tab]: i });
          return `<button type="button" class="fcOpt${s[tab] === i ? " on" : ""}" data-fo="${i}" aria-label="${esc(x[0])}">${tab === "color" ? `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${x[1]}"/></svg>` : drawSel(s2, 70, "")}</button>`; }).join("")}</div>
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
