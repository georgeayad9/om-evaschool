// ===================== One sign-in, three views (Dec 2026) =====================
// The teacher page (index.html) is the one place to sign in:
//  - a teacher picks their name and types their PIN (as before);
//  - George or Ramy can type their PIN (Teacher view only) or their own admin password (Teacher, Admin and Board views);
//  - "Board" at the end of the list, with the board password, opens the Board view.
// Each view keeps its own sign-in token on this device, exactly as before, so every action is still checked on the
// server on its own. This file only decides which page to open, adds "View as" to the round button, and signs out
// of every view at once.
(function rolesMain() {
  "use strict";
  const $ = id => document.getElementById(id);
  const ls = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const ss = k => { try { return sessionStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const set = (store, k, v) => { try { (store === "s" ? sessionStorage : localStorage)[v ? "setItem" : "removeItem"](k, v); } catch (e) { /* private mode */ } };
  const PAGE = /\/board\//.test(location.pathname) ? "board" : /admin\.html$/.test(location.pathname) ? "admin" : "teacher";
  const ROOT = PAGE === "board" ? "../" : "";
  const URL_OF = { teacher: ROOT + "index.html", admin: ROOT + "admin.html", board: ROOT + "board/index.html" };
  const NAMES = { teacher: "Teacher", admin: "Admin", board: "Board" };
  const SENIORS_DEF = ["George Ayad", "Ramy Nabih"];
  const seniors = () => { try { const v = JSON.parse(ls("seniorNames") || "null"); if (Array.isArray(v) && v.length) return v; } catch (e) { /* default */ } return SENIORS_DEF; };
  const same = (a, b) => String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  const isSenior = n => seniors().some(s => same(s, n));

  // what this device is signed in to
  const cred = {
    teacher: () => (ss("teacher") && ss("pin")) ? { name: ss("teacher"), token: ss("pin") } : (ls("keepTeacher") && ls("keepPin")) ? { name: ls("keepTeacher"), token: ls("keepPin") } : null,
    admin: () => ls("adminKey") || ss("adminKey") || "",
    board: () => ls("boardTok") || ss("boardKey") || ""
  };
  function views() {
    const v = [];
    if (cred.teacher()) v.push("teacher");
    if (cred.admin()) v.push("admin");
    if (cred.board() || cred.admin()) v.push("board");         // a senior's sign-in also opens the board's pages
    return v;
  }
  const remember = v => set("l", "lastView", v);
  function go(v) { remember(v); location.href = URL_OF[v]; }

  // ---------- sign out of everything on this device ----------
  function beacon(body) {
    const cfg = window.FEEDBACK_CONFIG || {};
    if (!cfg.url) return;
    try { navigator.sendBeacon(cfg.url, JSON.stringify(Object.assign({ key: cfg.key }, body))); } catch (e) { /* the tokens end by themselves */ }
  }
  function signOutAll() {
    const t = cred.teacher(), a = cred.admin(), b = cred.board();
    if (t && String(t.token).indexOf("tt_") === 0) beacon({ action: "signOutToken", teacher: t.name, pin: t.token });
    if (String(a).indexOf("at_") === 0) beacon({ action: "adminLogout", key: a });
    if (String(b).indexOf("bt_") === 0) beacon({ action: "boardLogout", key: b });
    ["teacher", "pin", "adminKey", "boardKey"].forEach(k => set("s", k, ""));
    ["keepTeacher", "keepPin", "adminKey", "boardTok", "lastView"].forEach(k => set("l", k, ""));
    location.href = URL_OF.teacher;
  }
  // one view's sign-in ended (expired or changed): forget only that one and go to the sign-in
  function ended(view, note) {
    if (view === "admin") { set("l", "adminKey", ""); set("s", "adminKey", ""); }
    if (view === "board") { const k = cred.board() || cred.admin(); set("l", "boardTok", ""); set("s", "boardKey", ""); if (String(k).indexOf("at_") === 0) { set("l", "adminKey", ""); set("s", "adminKey", ""); } }
    remember(cred.teacher() ? "teacher" : "");
    if (note) set("s", "rolesNote", note);
    set("s", "rolesNoBounce", "1");
    location.href = URL_OF.teacher + "?go=" + view;
  }

  // ---------- "View as" items for the round button (mobile.js, the admin page) ----------
  function menuItems() {
    const have = views(), out = [];
    ["teacher", "admin", "board"].forEach(v => {
      if (v === PAGE) return;
      if (have.includes(v)) out.push({ ic: "⇄", t: "View as " + NAMES[v], go: () => go(v) });
      else if (v === "admin" && PAGE === "teacher" && cred.teacher() && isSenior(cred.teacher().name)) out.push({ ic: "⇄", t: "View as Admin", go: () => askAdmin(cred.teacher().name) });
    });
    return out;
  }

  // a senior signed in with their PIN asks for Admin: their admin password, once on this device
  function askAdmin(name) {
    const ov = document.createElement("div");
    ov.className = "rolesOv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Admin password");
    ov.innerHTML = `<div class="rolesCard"><b>Admin view</b><p>Type your admin password once on this device.</p>
      <input type="password" id="rolesPw" autocomplete="current-password" placeholder="Your admin password">
      <label class="rolesKeep"><input type="checkbox" id="rolesKeep" checked> Keep me signed in</label>
      <div class="rolesMsg" id="rolesMsg" aria-live="polite"></div>
      <div class="rolesRow"><button type="button" id="rolesNo">Cancel</button><button type="button" id="rolesGo" class="rolesMain">Open Admin</button></div></div>`;
    document.body.appendChild(ov);
    const pw = $("rolesPw"); pw.focus();
    const close = () => ov.remove();
    $("rolesNo").onclick = close;
    ov.addEventListener("click", e => { if (e.target === ov) close(); });
    ov.addEventListener("keydown", e => { if (e.key === "Escape") close(); if (e.key === "Enter") $("rolesGo").click(); });
    $("rolesGo").onclick = async () => {
      if (!pw.value) { $("rolesMsg").textContent = "Type your password first."; return; }
      $("rolesGo").disabled = true;
      try {
        const r = await window.post("signIn", { who: name, secret: pw.value, keep: $("rolesKeep").checked });
        keepAdmin(r.admin, $("rolesKeep").checked);
        go("admin");
      } catch (e) { $("rolesMsg").textContent = e.message; $("rolesGo").disabled = false; }
    };
  }
  function keepAdmin(a, keep) {
    set("l", "adminKey", ""); set("s", "adminKey", "");
    set(keep ? "l" : "s", "adminKey", a.token);
    set("l", "adminUser", a.user); set("l", "hubSenior", a.user);
  }

  function css() {
    if ($("rolesCss")) return;
    const s = document.createElement("style"); s.id = "rolesCss";
    s.textContent = `.rolesOv{position:fixed;inset:0;z-index:400;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;padding:16px}
.rolesCard{background:var(--card,#fff);color:var(--ink,#18181b);border-radius:16px;padding:18px;width:min(360px,100%);box-shadow:0 20px 50px rgba(0,0,0,.25)}
.rolesCard p{margin:6px 0 12px;color:var(--muted,#666);font-size:14px}.rolesCard input[type=password]{width:100%;font-size:16px}
.rolesKeep{display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px}.rolesKeep input{width:auto;margin:0}
.rolesMsg{color:#B91C1C;font-size:13.5px;min-height:18px;margin-top:8px}
.rolesRow{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}.rolesRow button{min-height:42px;padding:0 16px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:inherit;font:inherit;font-weight:600;cursor:pointer}
.rolesRow .rolesMain{background:#18181B;color:#fff;border-color:#18181B}
#gPinNote{font-size:12.5px;color:var(--muted,#666);margin-top:6px}`;
    document.head.appendChild(s);
  }

  // ---------- the teacher page: the one sign-in ----------
  function teacherPage() {
    const q = new URLSearchParams(location.search), want = q.get("go") || "";
    const noBounce = ss("rolesNoBounce"); set("s", "rolesNoBounce", "");
    // open the view used last (once signed in), before the teacher page shows
    if (!noBounce && !want) {
      const last = ls("lastView"), have = views();
      if ((last === "admin" || last === "board") && have.includes(last)) { location.replace(URL_OF[last]); return; }
      if (!have.includes("teacher") && have.length) { location.replace(URL_OF[have.includes("admin") ? "admin" : "board"]); return; }
    }
    const ready = () => {
      css();
      const gName = $("gName"), gPin = $("gPin"), gBtn = $("gBtn"), lab = document.querySelector('label[for="gPin"]');
      if (!gName || !gPin || !gBtn) return;
      // the seniors' names, for the password box (and the menu)
      window.post && window.post("adminAccounts", {}).then(r => { if (r && Array.isArray(r.seniors)) set("l", "seniorNames", JSON.stringify(r.seniors.map(s => s.name))); }).catch(() => {});
      const note = document.createElement("div"); note.id = "gPinNote"; gPin.after(note);
      // "Board" at the end of the names
      const addBoard = () => {
        if (gName.querySelector('option[value="Board"]')) return;
        const g = document.createElement("optgroup"); g.label = "Board · المجلس";
        g.appendChild(new Option("Board · المجلس", "Board")); gName.appendChild(g);
      };
      new MutationObserver(addBoard).observe(gName, { childList: true });
      addBoard();
      const kind = () => gName.value === "Board" ? "board" : isSenior(gName.value) ? "senior" : "teacher";
      const fit = () => {
        const k = kind();
        if (k === "teacher") { lab.textContent = "PIN"; gPin.setAttribute("inputmode", "numeric"); gPin.setAttribute("maxlength", "6"); gPin.placeholder = "Your PIN"; note.textContent = ""; }
        else { gPin.setAttribute("inputmode", "text"); gPin.removeAttribute("maxlength");
          if (k === "board") { lab.textContent = "Board password · كلمة سر المجلس"; gPin.placeholder = "Board password"; note.textContent = "Opens the Board view."; }
          else { lab.textContent = "PIN or admin password"; gPin.placeholder = "PIN or admin password"; note.textContent = "Your PIN opens the Teacher view. Your admin password opens Teacher, Admin and Board."; } }
      };
      gName.addEventListener("change", fit);
      new MutationObserver(fit).observe(gName, { childList: true, subtree: true });
      if (want === "board") gName.value = "Board";
      else if (want === "admin") { const u = ls("adminUser"); if (u && [...gName.options].some(o => o.value === u)) gName.value = u; }
      fit();
      const msg = ss("rolesNote"); if (msg) { set("s", "rolesNote", ""); const m = $("gMsg"); if (m) m.innerHTML = `<div class="msg">${msg.replace(/[<>&]/g, "")}</div>`; }
      // the board and a senior's password go through "signIn"; a PIN goes the teacher's usual way
      const mine = () => { const k = kind(); return k === "board" || (k === "senior" && !/^\d{4,6}$/.test(gPin.value.trim())); };
      async function run() {
        const who = gName.value, secret = gPin.value, keep = !!($("gKeep") || {}).checked, m = $("gMsg");
        const say = t => { if (window.showIn && m) window.showIn(m, t, false); else if (m) m.textContent = t; };
        if (!secret) return say("Type your password.");
        gBtn.disabled = true;
        try {
          const r = await window.post("signIn", { who, secret, keep });
          gPin.value = "";
          if (r.board && !r.admin) {
            set("l", "boardTok", ""); set("s", "boardKey", "");
            set(keep ? "l" : "s", keep ? "boardTok" : "boardKey", r.board.token);
            return go("board");
          }
          keepAdmin(r.admin, keep);
          const next = want === "board" ? "board" : want === "teacher" && r.teacher ? "teacher" : (ls("lastView") === "teacher" && r.teacher) ? "teacher" : "admin";
          if (r.teacher) {
            if (next === "teacher" && window.signedIn) { remember("teacher"); window.signedIn(r.teacher); return; }
            set("s", "teacher", r.teacher.teacher); set("s", "pin", r.teacher.token); set("l", "lastTeacher", r.teacher.teacher);
            if (keep) { set("l", "keepTeacher", r.teacher.teacher); set("l", "keepPin", r.teacher.token); }
            if (Array.isArray(r.teacher.lists)) try { localStorage.setItem("listsCache", JSON.stringify(r.teacher.lists)); } catch (e) { /* full */ }
          }
          go(next);
        } catch (e) {
          say(/NO_ACCOUNT/.test(e.message) ? "First time: make your own admin password on the admin page (admin.html?gate=1), then sign in here." : /unauthorized/.test(e.message) ? "That password is not correct." : e.message);
        } finally { gBtn.disabled = false; }
      }
      document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#gBtn") && mine()) { e.preventDefault(); e.stopImmediatePropagation(); run(); } }, true);
      document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target === gPin && mine()) { e.preventDefault(); e.stopImmediatePropagation(); run(); } }, true);
      // the Teacher view is open: that is the view to come back to
      const app = $("app");
      if (app) { const seen = () => { if (!app.hidden) remember("teacher"); }; new MutationObserver(seen).observe(app, { attributes: true, attributeFilter: ["hidden"] }); seen(); }
      // arriving for Admin while signed in as a senior teacher (e.g. the admin sign-in ended): ask for the password
      if (want === "admin" && cred.teacher() && isSenior(cred.teacher().name) && !cred.admin()) setTimeout(() => askAdmin(cred.teacher().name), 600);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
  }

  window.ROLES = { page: PAGE, views, go, signOutAll, ended, menuItems, remember, cred };
  if (PAGE === "teacher") teacherPage();
  // not signed in to this view: straight to the one sign-in, before the old sign-in box shows
  else if (window.self === window.top && !/[?&]gate=1/.test(location.search) && !(PAGE === "admin" ? cred.admin() : (cred.board() || cred.admin()))) location.replace(URL_OF.teacher + "?go=" + PAGE);
  else remember(PAGE === "admin" ? (cred.admin() ? "admin" : ls("lastView")) : (cred.board() || cred.admin() ? "board" : ls("lastView")));
})();
