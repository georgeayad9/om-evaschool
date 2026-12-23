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
    hair: [{ n: "Bald", line: "M40 29 Q50 25 60 29" },
           { n: "Short", front: "M24 50 C22 30 36 18 51 18 C67 18 79 30 76 50 C73 41 66 36 58 35 C52 38 44 36 38 33 C32 37 27 42 24 50 Z" },
           { n: "Curly", front: "M24 48 Q19 38 26 32 Q25 22 35 21 Q39 14 48 16 Q55 11 62 17 Q72 16 74 26 Q82 31 77 41 Q78 46 76 49 Q72 40 62 38 Q56 41 50 38 Q43 41 37 38 Q29 40 24 48 Z" },
           { n: "Side part", front: "M24 50 C23 30 35 18 50 18 C66 18 78 29 76 50 C72 42 64 37 55 35 C48 33 42 29 40 25 C36 33 30 40 24 50 Z" },
           { n: "Long", back: "M22 46 C20 26 36 15 51 15 C68 15 82 27 78 50 L81 86 Q66 90 60 82 L40 82 Q34 90 19 86 Z", front: "M24 52 C21 30 36 18 51 18 C67 18 80 30 76 52 C72 40 64 35 50 35 C38 35 29 41 24 52 Z" },
           { n: "Cap", front: "M24 47 C24 29 36 20 50 20 C64 20 76 29 76 47 Z M73 43 H90 Q91 48 86 48 H73 Z", lines: "M36 26 Q50 33 64 26 M50 20 V24" },
           { n: "Hijab", back: "M50 13 C73 13 85 32 85 56 C85 77 74 93 50 95 C26 93 15 77 15 56 C15 32 27 13 50 13 Z", front: "M25 52 C25 32 36 23 50 23 C64 23 75 32 75 52 C72 40 62 33 50 33 C38 33 28 40 25 52 Z", noEars: true },
           { n: "Textured", front: "M24 50 C22 35 28 24 37 21 Q41 15 47 18 Q51 13 56 17 Q61 14 65 20 Q74 22 76 34 Q78 43 76 50 C72 41 63 35 50 35 C38 35 28 41 24 50 Z", lines: "M40 25 L42 29 M48 22 L49 27 M56 22 L55 27 M64 25 L62 29" },
           { n: "Buzz cut", front: "M25 47 C26 31 37 23 50 23 C63 23 74 31 75 47 C70 38 61 33 50 33 C39 33 30 38 25 47 Z", fill: "#55504A" },
           { n: "Spiky", front: "M24 48 L27 33 L32 37 L35 22 L41 31 L46 16 L51 29 L56 16 L60 30 L65 21 L67 35 L72 31 L76 48 C71 40 62 35 50 35 C38 35 29 40 24 48 Z" },
           { n: "Slicked back", front: "M24 48 C23 27 37 17 51 17 C66 17 78 27 76 48 C72 36 62 30 50 30 C39 30 30 35 24 48 Z", lines: "M36 24 Q50 21 66 26 M33 29 Q50 25 69 31" },
           { n: "Bob", back: "M22 44 C20 24 36 15 50 15 C64 15 80 24 78 44 L80 76 Q72 79 64 76 L36 76 Q28 79 20 76 Z", front: "M24 52 C23 30 36 19 50 19 C64 19 77 30 76 52 C73 40 62 33 47 33 C36 34 28 42 24 52 Z" },
           { n: "Ponytail", back: "M68 24 Q89 26 89 46 Q89 64 79 76 Q75 62 76 50 Q76 38 68 31 Z", front: "M24 50 C22 30 36 18 51 18 C67 18 79 30 76 50 C72 40 62 35 50 35 C38 35 29 40 24 50 Z" },
           { n: "Bun", front: "M24 49 C23 30 36 21 50 21 C64 21 77 30 76 49 C71 39 61 34 50 34 C39 34 29 39 24 49 Z M41 15 a9 7.5 0 1 0 18 0 a9 7.5 0 1 0 -18 0 Z" },
           { n: "Long curly", back: "M22 46 Q15 36 22 28 Q22 16 35 15 Q42 9 50 12 Q58 9 65 15 Q78 16 78 28 Q85 36 78 46 Q84 56 79 64 Q85 72 78 82 Q70 86 64 80 L36 80 Q30 86 22 82 Q15 72 21 64 Q16 56 22 46 Z", front: "M24 48 Q19 38 26 32 Q25 22 35 21 Q39 14 48 16 Q55 11 62 17 Q72 16 74 26 Q82 31 77 41 Q78 46 76 49 Q72 40 62 38 Q56 41 50 38 Q43 41 37 38 Q29 40 24 48 Z" },
           { n: "Braid", back: "M71 48 Q83 52 77 60 Q83 64 77 70 Q83 74 77 80 Q81 87 74 89 Q69 85 73 80 Q67 74 73 70 Q67 64 73 60 Q67 54 71 48 Z", front: "M24 52 C21 30 36 18 51 18 C67 18 80 30 76 52 C72 40 64 35 50 35 C38 35 29 41 24 52 Z" }],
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
  // draws one face: add(d, strokeWidth, fill, stroke) for each piece, back to front
  function mk(s, add) {
    const H = P.hair[s.hair], bg = P.color[s.color][1], ink = "#1D1D1D";
    if (H.back) add(H.back, 2, H.fill || ink, ink);
    if (!H.noEars) add(P.ears[s.ears || 0][1], 2.4);
    add(P.face[s.face][1], 2.6, bg);
    if (H.front) add(H.front, 2, H.fill || ink, ink);
    if (H.lines) add(H.lines, 1.6, "none", "#FFFFFF");
    if (H.line) add(H.line, 2.6);
    const ey = P.eyes[s.eyes], dots = ey[0] === "Dots" || ey[0] === "Lashes";
    if (P.brows[s.brows][1]) add(P.brows[s.brows][1], 2.6);
    add(ey[1], dots ? 5 : 2.4); if (ey[2]) add(ey[2], 1.8);
    const gl = P.glasses[s.glasses], mo = P.mouth[s.mouth], bd = P.beard[s.beard];
    if (gl[1]) add(gl[1], 2.2, gl[2]);
    add("M50 58 Q47 64 51 66", 2.2);
    add(mo[1], 2.4, mo[2]);
    if (bd[1]) add(bd[1], bd[2] || 2.4);
  }
  function parts(s) { const out = []; mk(s, (d, w, f, c) => out.push([d, w, f, c])); return out; }
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function drawSel(s, size, label) {
    return `<svg class="fcSvg" viewBox="0 0 100 100" width="${size}" height="${size}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><circle cx="50" cy="50" r="50" fill="${P.color[s.color][1]}"/>` +
      `<g fill="none" stroke="#1D1D1D" stroke-linecap="round" stroke-linejoin="round">${parts(s).map(([d, w, f, c]) => `<path d="${d}" stroke-width="${w}"${f ? ` fill="${f}"` : ""}${c ? ` stroke="${c}"` : ""}/>`).join("")}</g></svg>`;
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
.fcDlg{background:var(--bg,#FBF8EE);color:var(--ink,#1d1d1d);width:min(460px,100%);height:100%;max-height:100%;height:100dvh;border-radius:0;display:flex;flex-direction:column;overflow:hidden;font-family:inherit;box-sizing:border-box}
@media(min-width:600px){.fcOvl{align-items:center}.fcDlg{height:min(780px,94vh);border-radius:22px}}
.fcTop{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 14px 2px}.fcTop h2{margin:0;font-size:17px;white-space:nowrap}
.fcBtn{height:40px;border:1px solid var(--line,#E6DFCF);border-radius:20px;background:var(--card,#fff);color:var(--ink,#1d1d1d);padding:0 14px;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}
.fcPrev{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px 0 8px}.fcCode{font-size:11.5px;color:var(--muted,#666)}.fcCode b{font-family:ui-monospace,Menlo,monospace;font-weight:500;color:var(--ink,#1d1d1d)}
.fcTabs{flex:none;display:flex;gap:6px;overflow-x:auto;padding:2px 14px 10px;scrollbar-width:none}.fcTabs::-webkit-scrollbar{display:none}
.fcTab{flex:none;height:36px;border-radius:18px;padding:0 13px;border:1px solid var(--line,#E6DFCF);background:var(--card,#fff);color:var(--ink,#1d1d1d);font-family:inherit;font-size:14px;font-weight:600;cursor:pointer}.fcTab.on{background:#F7C948;border-color:#F7C948;color:#18181B}
.fcSheet{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--card,#fff);border-radius:20px 20px 0 0;padding:12px 14px 14px;display:flex;flex-direction:column;gap:10px}
.fcGH{font-size:12.5px;font-weight:700;color:var(--muted,#666);letter-spacing:.04em;text-transform:uppercase;margin-top:2px}
.fcGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}@media(min-width:400px){.fcGrid{grid-template-columns:repeat(5,minmax(0,1fr))}}
.fcOpt{aspect-ratio:1/1;border-radius:16px;border:1px solid var(--line,#E6DFCF);background:var(--bg,#FBF8EE);padding:5px;display:flex;align-items:center;justify-content:center;cursor:pointer;min-width:0}.fcOpt.on{border:3px solid #C99A0B;padding:3px}.fcOpt svg{width:100%;height:100%;display:block}
.fcFoot{flex:none;background:var(--card,#fff);padding:8px 14px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line,#E6DFCF);display:flex;flex-direction:column;gap:6px}
.fcSave{min-height:50px;border-radius:25px;border:0;background:#F7C948;color:#18181B;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer}.fcNote{font-size:12px;color:var(--muted,#666);text-align:center}.fcErr{color:#b91c1c;font-size:13.5px;text-align:center}.fcErr:empty{display:none}`;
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
    let keepScroll = 0;
    const draw = () => {
      box.innerHTML = `<div class="fcTop"><button type="button" class="fcBtn" data-fx>${esc(T.cancel)}</button><h2>${esc(T.title)}</h2><button type="button" class="fcBtn" data-fr>${esc(T.random)}</button></div>
        <div class="fcPrev">${drawSel(s, 128, T.title)}<div class="fcCode">${esc(T.code)} <b>${esc(encode(s))}</b></div></div>
        <div class="fcTabs">${ORDER.map(k => `<button type="button" class="fcTab${k === tab ? " on" : ""}" data-ft="${k}">${esc(TB[k])}</button>`).join("")}</div>
        <div class="fcSheet">${(tab === "hair" ? HAIR_GROUPS : [["", P[tab].map((x, i) => i)]]).map(([g, ids]) => (g ? `<div class="fcGH">${esc(HG[ar ? "ar" : "en"][g])}</div>` : "") +
          `<div class="fcGrid">${ids.filter(i => P[tab][i]).map(i => { const x = P[tab][i], nm = Array.isArray(x) ? x[0] : x.n, s2 = Object.assign({}, s, { [tab]: i });
          return `<button type="button" class="fcOpt${s[tab] === i ? " on" : ""}" data-fo="${i}" aria-label="${esc(nm)}" title="${esc(nm)}">${tab === "color" ? `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${x[1]}"/></svg>` : drawSel(s2, 70, "")}</button>`; }).join("")}</div>`).join("")}
</div><div class="fcFoot"><div class="fcErr" data-fe></div><button type="button" class="fcSave" data-fs>${esc(T.save)}</button><div class="fcNote">${esc(T.note)}</div></div>`;
      const sh = box.querySelector(".fcSheet"); if (sh) sh.scrollTop = keepScroll; keepScroll = 0;
    };
    draw();
    o.addEventListener("click", async ev => {
      const t = ev.target;
      if (t === o || t.closest("[data-fx]")) { o.remove(); return; }
      if (t.closest("[data-fr]")) { const r = n => Math.floor(Math.random() * n); ORDER.forEach(k => { s[k] = r(P[k].length); }); draw(); return; }
      const tb = t.closest("[data-ft]"); if (tb) { tab = tb.dataset.ft; draw(); return; }
      const op = t.closest("[data-fo]"); if (op) { const sh = box.querySelector(".fcSheet"); keepScroll = sh ? sh.scrollTop : 0; s[tab] = Number(op.dataset.fo); draw(); return; }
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
