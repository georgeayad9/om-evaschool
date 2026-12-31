// What's new: shown to teachers once after each update, plus the list of all versions (Dec 2026).
// To release a new version, add an entry at the TOP of WN_VERSIONS. Only teachers see this (not admin).
// Each item: t = title, d = one short line, ic = an icon name from WN_IC below.
window.WN_VERSIONS = [
  { v: '4.19', date: '2026-12-31', items: [
    { ic: 'check', t: 'Taking tools out of the workshop', d: 'Nothing leaves a workshop without a senior\'s approval. If you are responsible for a workshop: scan a tool\'s label, tap Take out, say why and until when, and George or Ramy approve. Scan it again to bring it back. Everything outside is in Workshop → Out now.' }
  ] },
  { v: '4.18', date: '2026-12-31', items: [
    { ic: 'check', t: 'One revision task per assessment', d: 'When students fail, you now get one task for the whole assessment instead of many. Open it to see each student and the outcomes they failed, the assessor\'s comments and who is on their last chance. Tick students as you revise them; the retake ticks them too.' },
    { ic: 'star', t: 'Plan a revision session', d: 'From the revision task, choose one of your free sessions before the retake. It goes on your timetable, so nobody gives you cover then.' }
  ] },
  { v: '4.17', date: '2026-12-31', items: [
    { ic: 'star', t: 'One menu everywhere', d: 'The admin and board pages now have the same side menu (laptop) and floating bar (phone) as this page. Your name, theme, help and Sign out are in the round button at the top.' },
    { ic: 'check', t: 'One sign-in for everyone', d: 'Teachers sign in here as always, with their name and PIN. The seniors and the board now sign in on this same page too.' }
  ] },
  { v: '4.16', date: '2026-12-31', items: [
    { ic: 'star', t: 'Smoother on the laptop', d: 'On a laptop the highlight now slides down the side menu when you change page, and the menu rows are bigger and easier to click. The \u2190 and \u2192 keys still move between pages.' }
  ] },
  { v: '4.15', date: '2026-12-30', items: [
    { ic: 'star', t: 'Easier on iPhone and Android', d: 'Bigger buttons, and the iPhone no longer zooms in when you tap a box. The yellow highlight now slides from tab to tab. Your name, theme, help and Sign out are in the round button at the top. On Android, Back closes the open window first. The tab bar steps away while you type. ⋯ menus open from the bottom.' },
    { ic: 'check', t: 'No signal? Nothing is lost', d: 'If the connection drops while you save marks or comments, they wait on your phone and are sent by themselves when the signal is back. A line at the top tells you.' }
  ] },
  { v: '4.14', date: '2026-12-30', items: [
    { ic: 'bell', t: 'Red numbers on the tabs, and Updates read themselves', d: 'A small red number on Assessments shows what waits for you (to mark today, comments to write), and on Team hub what is new. Opening Updates in Team hub now counts as reading them: no "Mark all as read". To close a window (marking, comments, timer…), put your thumb on the left edge and pull it to the right.' },
    { ic: 'check', t: 'Comments: only when they are needed', d: 'Imported and older results never ask for comments. If the failed students of an assessment need no comment, tap "Ask: no comment needed" in the comments window: George or Ramy decide, and the reminder goes when they agree.' }
  ] },
  { v: '4.13', date: '2026-12-30', items: [
    { ic: 'star', t: 'Swipe between pages, pull down to refresh', d: 'On a phone or tablet, swipe left or right anywhere on the page to go to the next or previous page: a small arrow shows where you are going. Pull down at the top of a page to refresh it; the refresh button is gone. Tables that scroll sideways, text boxes and open windows work as before.' }
  ] },
  { v: '4.12', date: '2026-12-30', items: [
    { ic: 'list', t: 'Faster marking: one line per student', d: 'Each student is now one line with the learning outcomes as numbers in a small box. Everybody starts as ✓: tap a number to turn it ✗ (tap again to undo). The numbers are named at the top; hold a number (or point at it on a computer) to see its outcome. Abs marks a student absent, ✎ keeps a note. Before saving you see who passes and who needs a retake.' }
  ] },
  { v: '4.11', date: '2026-12-30', items: [
    { ic: 'check', t: 'Mark first, write the comments after', d: 'While marking, just tap ✓ or ✗. Save works straight away; a reason is no longer needed for each ✗. Right after saving, a window lists every student who failed so you can write why (from your notes on paper too): one comment per student, or one per learning outcome. The ✎ next to a student keeps a note while you mark. Tap Later and a reminder stays on Today until every comment is written.' }
  ] },
  { v: '4.10', date: '2026-12-30', items: [
    { ic: 'check', t: 'Retakes open as soon as marks are saved', d: 'When you save the marks of an assessment, the retake for the students who did not pass appears in your Coming list straight away (the next school day, by default). If you correct a mark before the retake, the retake follows: a student who now passes leaves it, one who now fails joins it. George and Ramy can change the date, sessions, assessor and students of any assessment.' }
  ] },
  { v: '4.9', date: '2026-12-28', items: [
    { ic: 'star', t: 'Timer & leaderboard for electrical assessments', d: 'In an electrical assessment (2-xx, 5-xx), tap "⏱ Timer & TV": each bench gets its own clock on the workshop TV. Start each student, tap Check (the clock stops while you check), then Correct or Not yet. The fastest first attempts of the whole grade go on the leaderboard. Use "⏱ Timer remote" on your phone to control it, or "Try the timer" to practise.' }
  ] },
  { v: '4.8', date: '2026-12-28', items: [
    { ic: 'list', t: 'Class cards, door sheet and TV', d: 'In Bench plan: print big class cards (8 per page) for the bench sleeves, a door sheet for your class, or tap "Show on TV" to put your class\'s benches on the workshop TV.' }
  ] },
  { v: '4.7', date: '2026-12-28', items: [
    { ic: 'list', t: 'Bench plans', d: 'Choose where each student of your class sits in the workshop (usually 2 per bench). Open it from class grading → Bench plan, or Workshop → Benches. Print the class sheet, the bench labels and the assessment round cards.' },
    { ic: 'check', t: 'Assessments this week stay on the card', d: 'Assessments being marked, or not marked yet, stay on the card, with every duty day.' }
  ] },
  { v: '4.6', date: '2026-12-28', items: [
    { ic: 'scan', t: 'Scan a label in the app', d: 'In Workshop, tap "Scan a label" and point at a device\'s QR sticker (or its factory serial). It opens that device\'s check, and you stay signed in.' },
    { ic: 'list', t: 'All assessments in one place', d: 'The Assess tab now has Today, Coming, Done and Team (everyone\'s dates). "All dates" on Home opens it there.' },
    { ic: 'check', t: 'All marks 10', d: 'In class grading, one tap fills every empty mark with 10 for the students who are there. Typed marks stay.' },
    { ic: 'bar', t: 'Uses less mobile data', d: 'Home shows when it was updated and only reloads after 2 minutes, or when you tap Refresh.' }
  ] },
  { v: '4.5', date: '2026-12-28', items: [
    { ic: 'check', t: 'Faster assessment marking', d: 'Just tap Pass or Fail for each student. When you save, one window asks why they failed: one reason per learning outcome for everyone who failed it, with quick reasons to tap.' }
  ] },
  { v: '4.4', date: '2026-12-28', items: [
    { ic: 'face', t: 'Absent on a factory day', d: 'If a teacher is absent on their factory day, the team view and the board show it, and who goes to the factory instead.' },
    { ic: 'box', t: 'Ask to buy a part', d: 'In a workshop check, a broken or missing part has "Ask to buy". It goes to Purchase requests and the workshop responsible is told.' }
  ] },
  { v: '4.3', date: '2026-12-28', items: [
    { ic: 'scan', t: 'Scan serial numbers', d: 'In the workshop, tap the barcode button next to a serial and point the camera at the label. On Siemens labels the serial (S) and the order number (1P → model) are filled in for you.' },
    { ic: 'check', t: 'Serials save by themselves', d: 'Every field of a unit saves as soon as you leave it, so nothing is lost if you close the sheet or open the parts list.' },
    { ic: 'box', t: 'Workshop on the phone', d: 'Units now show as cards on the phone, with big fields and sort buttons.' }
  ] },
  { v: '4.2', date: '2026-12-27', items: [
    { ic: 'scan', t: 'Check a device by its QR', d: 'Scan a device label: confirm its bench, tap OK, Broken or Missing for each part, and save. During a stock-take the check is counted for you.' },
    { ic: 'box', t: 'Benches', d: 'Every device has a bench (1A to 6B). The new Benches tab shows what needs attention on each bench, and devices found on the wrong bench.' },
    { ic: 'list', t: 'Serial numbers', d: 'Sort units by serial number. The same serial can\'t be used twice (spaces and dashes don\'t count).' }
  ] },
  { v: '4.1', date: '2026-12-27', items: [
    { ic: 'star', t: 'Your term recap', d: 'When a term closes, Today shows your recap: a few cards about your term, ready to share.' },
    { ic: 'check', t: 'Badges', d: 'Earn badges for covers, assessments, grading and more. They stay across terms (Today → Team hub → Badges).' }
  ] },
  { v: '4.0', date: '2026-12-27', items: [
    { ic: 'box', t: 'The break home', d: 'During the break, Today shows when the next term starts and your break tasks.' },
    { ic: 'check', t: 'Break tasks', d: 'Tick each break task when it is done. The seniors see who finished.' },
    { ic: 'list', t: 'Term feedback', d: 'Three short questions about the term, when the seniors open them.' }
  ] },
  { v: '3.9', date: '2026-12-27', items: [
    { ic: 'bell', t: 'Reminder 5 minutes before each session', d: 'Your phone or laptop tells you before every class you teach. Switch it off in Timetable.' },
    { ic: 'list', t: 'Times that follow the school calendar', d: 'Ramadan, short Thursdays and special days now show their own session times.' }
  ] },
  { v: '3.8', date: '2026-12-27', items: [
    { ic: 'list', t: 'Team assessment dates', d: 'See every assessment this week on Today, and all coming dates under All dates. Yours are in yellow.' }
  ] },
  { v: '3.7', date: '2026-12-27', items: [
    { ic: 'list', t: 'Classes can move to another time', d: 'A class can move to a free session, or swap with your other class. You get a message when it happens.' }
  ] },
  { v: '3.6', date: '2026-12-24', items: [
    { ic: 'list', t: 'Every cover shown to the team', d: 'Covers for an absence, a mission or an assessment duty show in the team timetable, with who it is for.' },
    { ic: 'box', t: 'Cover back to open if you are away', d: 'If the teacher covering a class is absent or away, that class needs cover again.' }
  ] },
  { v: '3.5', date: '2026-12-24', items: [
    { ic: 'list', t: 'Assessments: Today, Coming, Done', d: 'Your assessments to mark today are first. Tap Mark to start.' },
    { ic: 'check', t: 'All passed for the rest', d: 'Mark who failed or was absent, then one tap passes everyone not marked yet.' },
    { ic: 'box', t: 'Retakes plan themselves', d: 'After approval, students who failed or were absent get a retake with you on the next school day.' }
  ] },
  { v: '3.2', date: '2026-12-23', items: [
    { ic: 'face', t: 'Make your own face', d: 'Tap the circle next to your name at the top. Pick hair, eyes, glasses… It shows next to your name.' },
    { ic: 'bar', t: 'New menu bar', d: 'On the phone the menu now floats at the bottom. Icons only: the open page shows its name.' },
    { ic: 'box', t: 'New Workshop icon', d: 'Workshop now has a toolbox icon, so it is not mistaken for settings.' }
  ] },
  { v: '3.1', date: '2026-12-22', items: [
    { ic: 'qr', t: 'Workshop: one label per device', d: 'HMIs, VFDs and CPUs have their own serial number and QR label. Scan it to open the device.' },
    { ic: 'scan', t: 'Read a serial with the camera', d: 'On iPhone, use Scan Text in the serial box instead of typing.' }
  ] },
  { v: '3.0', date: '2026-12-13', items: [
    { ic: 'list', t: 'Competencies by term', d: 'Competencies are now split into Term 1 and Term 2.' }
  ] },
  { v: '2.9', date: '2026-12-11', items: [
    { ic: 'chart', t: 'Fairer KPIs', d: 'An assessment counts for the teacher who taught the class. Capstone, chemistry and extra classes no longer count.' }
  ] }
];
(function () {
  const IC = {
    face: '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01"/><path d="M8.5 14.5c1 1.2 2.1 1.8 3.5 1.8s2.5-.6 3.5-1.8"/>',
    bar: '<rect x="3" y="15" width="18" height="6" rx="3"/><path d="M7 18h.01M12 18h.01M17 18h.01"/><path d="M12 3v8M8 7l4 4 4-4"/>',
    box: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M21 18v3"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 10h8M8 14h5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-6"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
  };
  const TINT = ['#FCEFC4', '#E3EEFB', '#E2F3E8', '#F3E8FB'];
  const V = window.WN_VERSIONS, CUR = V[0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const svg = (n, s) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n] || IC.star}</svg>`;
  const day = d => { const [y, m, x] = d.split('-').map(Number); return new Date(y, m - 1, x).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const css = document.createElement('style');
  css.textContent = `
.wnOv{position:fixed;inset:0;z-index:230;background:rgba(20,18,12,.45);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}
.wnDlg{background:var(--card,#fff);color:var(--ink,#1D1D1D);border-radius:26px;padding:14px;box-shadow:0 24px 60px rgba(0,0,0,.3);display:flex;flex-direction:column;gap:18px;width:100%;max-width:420px;max-height:100%;overflow:auto;box-sizing:border-box;font-family:Inter,system-ui,sans-serif}
.wnHero{flex:none;min-height:150px;border-radius:20px;background:#F7C948;color:#1D1D1D;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:18px 20px;box-sizing:border-box}
.wnHero:before{content:"";position:absolute;right:-30px;top:-30px;width:150px;height:150px;border-radius:50%;border:18px solid rgba(255,255,255,.35)}
.wnHero:after{content:"";position:absolute;right:60px;top:30px;width:46px;height:46px;border-radius:50%;background:rgba(29,29,29,.1)}
.wnHero small{font-size:12px;font-weight:700;letter-spacing:.08em}.wnHero b{font-size:30px;letter-spacing:-.02em;line-height:1.15}.wnHero span{font-size:13px;opacity:.75}
.wnBody{display:flex;flex-direction:column;gap:18px}
.wnItems{display:flex;flex-direction:column;gap:18px;padding:0 6px}
.wnIt{display:flex;gap:14px;align-items:flex-start}.wnIc{width:44px;height:44px;flex:none;border-radius:13px;display:flex;align-items:center;justify-content:center;color:#1D1D1D}
.wnIt b{display:block;font-size:15px;margin-bottom:3px}.wnIt p{margin:0;font-size:14px;line-height:1.45;color:var(--muted,#5E584A)}
.wnFoot{display:flex;flex-direction:column;align-items:center;gap:4px}
.wnOk{align-self:stretch;height:50px;border:0;border-radius:14px;background:#1D1D1D;color:#fff;font:600 15px Inter,system-ui,sans-serif;cursor:pointer}
.wnLink{border:0;background:none;color:#7A5B00;font:600 13px Inter,system-ui,sans-serif;padding:8px;cursor:pointer}
[data-theme="dark"] .wnOk{background:#F7C948;color:#18181B}[data-theme="dark"] .wnLink{color:#F7C948}
@media (min-width:760px){.wnDlg{max-width:760px;flex-direction:row;gap:22px;padding:16px}.wnHero{width:250px;min-height:330px}.wnBody{flex:1;padding:14px 10px 4px 0}.wnItems{padding:0}
  .wnFoot{flex-direction:row-reverse;justify-content:space-between;margin-top:auto}.wnOk{align-self:auto;height:44px;padding:0 30px;border-radius:12px}}
.wnHist{max-width:440px;gap:12px;padding:18px 18px 14px}
.wnHH{display:flex;align-items:center;gap:10px}.wnHH h2{margin:0;font-size:24px;flex:1}
.wnX{width:38px;height:38px;border-radius:50%;border:1px solid var(--line,#EEE7DC);background:var(--card,#fff);color:inherit;font-size:16px;cursor:pointer}
.wnSub{margin:-4px 0 0;font-size:13px;color:var(--muted,#6B6455)}
.wnTl{display:flex;flex-direction:column}
.wnV{position:relative;padding:0 0 12px 28px}.wnV:before{content:"";position:absolute;left:7px;top:20px;bottom:-6px;width:2px;background:var(--line,#E5DECF)}.wnV:last-child:before{display:none}
.wnDot{position:absolute;left:0;top:14px;width:16px;height:16px;border-radius:50%;background:#D8D2C4}.wnV.cur .wnDot{background:#F7C948}
.wnVb{border-radius:16px;border:1px solid var(--line,#EEE7DC);padding:12px 14px;display:flex;flex-direction:column;gap:6px}.wnV.cur .wnVb{border:2px solid #F7C948}
.wnVt{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.wnVt b{font-size:16px}.wnVt i{font-style:normal;background:#F7C948;color:#1D1D1D;border-radius:8px;padding:2px 8px;font-size:11px;font-weight:700}.wnVt span{margin-left:auto;font-size:12px;color:var(--muted,#6B6455)}
.wnLi{display:flex;gap:8px;font-size:13.5px;line-height:1.4}.wnLi:before{content:"•";color:#B8B09E}
.wnInfo{display:inline-flex;align-items:center;gap:6px}`;
  document.head.appendChild(css);
  function close() { const o = document.querySelector('.wnOv'); if (o) o.remove(); document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function open(html, label) {
    close();
    const o = document.createElement('div'); o.className = 'wnOv';
    o.innerHTML = `<div class="wnDlg${label === 'Versions' ? ' wnHist' : ''}" role="dialog" aria-modal="true" aria-label="${label}">${html}</div>`;
    o.addEventListener('click', e => { if (e.target === o) close(); });
    document.body.appendChild(o); document.addEventListener('keydown', onKey);
    const f = o.querySelector('.wnOk, .wnX'); if (f) f.focus();
  }
  function seen() { try { localStorage.setItem('wnSeen', CUR.v); } catch (e) { /* private mode */ } }
  function show() {
    open(`<div class="wnHero"><small>WHAT'S NEW</small><b>Version ${esc(CUR.v)}</b><span>${esc(day(CUR.date))}</span></div>
      <div class="wnBody"><div class="wnItems">${CUR.items.slice(0, 4).map((x, i) => `<div class="wnIt"><div class="wnIc" style="background:${TINT[i % 4]}">${svg(x.ic, 22)}</div><div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div></div>`).join('')}</div>
      <div class="wnFoot"><button type="button" class="wnOk" data-wn="ok">Got it</button><button type="button" class="wnLink" data-wn="all">See all versions</button></div></div>`, "What's new");
    seen();
  }
  function history() {
    open(`<div class="wnHH"><h2>Versions</h2><button type="button" class="wnX" data-wn="ok" aria-label="Close">✕</button></div>
      <p class="wnSub">You are on <b>version ${esc(CUR.v)}</b>. Every update is listed here.</p>
      <div class="wnTl">${V.map((x, i) => `<div class="wnV${i === 0 ? ' cur' : ''}"><div class="wnDot"></div><div class="wnVb"><div class="wnVt"><b>Version ${esc(x.v)}</b>${i === 0 ? "<i>YOU'RE ON THIS</i>" : ''}<span>${esc(day(x.date))}</span></div>${x.items.map(y => `<div class="wnLi">${esc(y.t)}</div>`).join('')}</div></div>`).join('')}</div>`, 'Versions');
    seen();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wn]'); if (!b) return;
    const w = b.dataset.wn;
    if (w === 'ok') close(); else if (w === 'all' || w === 'history') history(); else if (w === 'new') show();
  });
  let seenV = ''; try { seenV = localStorage.getItem('wnSeen') || ''; } catch (e) { /* private mode */ }
  window.WhatsNew = { show, history, version: CUR.v, isNew: () => seenV !== CUR.v,
    // called by the teacher page once the teacher is signed in
    maybeShow() {
      if (seenV === CUR.v || document.querySelector('.wnOv')) return;
      seenV = CUR.v;
      let toured = true; try { toured = localStorage.getItem('teacherTour') !== null; } catch (e) { /* private mode */ }
      if (!toured) { seen(); return; }   // a first-time teacher gets the help tour (help.js) instead: nothing is "new" for them
      setTimeout(show, 700);
    } };
})();
