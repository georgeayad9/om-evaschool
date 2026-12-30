// Background script for notifications (OMHG EVA SCHOOL).
// The server wakes this device with an empty message; this script asks the server what's new (pushInbox),
// shows it, and puts the number on the app icon. The same file is in test/ (it reads the config.js next to it).
self.window = self;
try { importScripts("config.js"); } catch (e) {}
const CFG = self.FEEDBACK_CONFIG || {};
const IN_TEST = /\/test\/sw\.js/.test(self.location.pathname);
const ICON = new URL((IN_TEST ? "../" : "") + "icons/icon-192.png", self.location).href;
const BOARD_ICON = new URL((IN_TEST ? "../" : "") + "icons/board-icon-192.png", self.location).href;

self.addEventListener("install", () => self.skipWaiting());

// ---------- fast opening: the pages and scripts are kept on the device ----------
// The page opens at once from the copy on the device, while a fresh copy is fetched in the background.
// When that fresh copy is different (a new version was published), the open page is told, and shows
// "A new version is ready · Refresh". The server's data (Convex) is never kept here: only the site's own files.
const PAGE_CACHE = "omhg-pages-v1";
const IS_FILE = /\.(html|js|css|png|svg|webmanifest)$/;
async function tellPages(path) {
  for (const w of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) w.postMessage({ type: "omhg-updated", path: path });
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || /\/sw\.js$/.test(url.pathname)) return;
  if (!(req.mode === "navigate" || IS_FILE.test(url.pathname))) return;
  // ?go=time and the like share one copy of a page; a script's ?v=… is a new version and gets its own copy (Dec 2026)
  const key = url.origin + url.pathname + (req.mode !== "navigate" && /\.(js|css)$/.test(url.pathname) ? url.search : "");
  e.respondWith((async () => {
    const cache = await caches.open(PAGE_CACHE);
    const hit = await cache.match(key);
    const fresh = fetch(req, { cache: "no-cache" }).then(async res => {
      if (res && res.ok && res.type === "basic") {
        const before = hit ? (hit.headers.get("etag") || hit.headers.get("last-modified") || "") : "";
        const now = res.headers.get("etag") || res.headers.get("last-modified") || "";
        await cache.put(key, res.clone());
        if (hit && before && now && before !== now) await tellPages(url.pathname);
      }
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(fresh); return hit; }
    return (await fresh) || new Response("You're offline and this page isn't saved on this device yet.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  })());
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => e.waitUntil((async () => {
  const sub = await self.registration.pushManager.getSubscription();
  let out = null;
  try {
    const res = await fetch(CFG.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "pushInbox", key: CFG.key, endpoint: sub ? sub.endpoint : "" }) });
    out = await res.json();
  } catch (err) {}
  if (out && typeof out.badge === "number" && self.navigator.setAppBadge) {
    try { out.badge ? await self.navigator.setAppBadge(out.badge) : await self.navigator.clearAppBadge(); } catch (err) {}
  }
  const board = out && out.role === "board";
  const msgs = (out && out.messages) || [];
  // phones require a visible notification for every wake-up
  if (!msgs.length) return self.registration.showNotification("OMHG EVA SCHOOL", { body: "You have an update.", icon: board ? BOARD_ICON : ICON, tag: "omhg-update" });
  for (const m of msgs) {
    await self.registration.showNotification(m.title || "OMHG EVA SCHOOL", {
      body: m.body || "", icon: board ? BOARD_ICON : ICON, badge: ICON, tag: m.id || undefined,
      data: { url: new URL(m.url || "./", self.registration.scope).href } });
  }
})()));

// tap a notification: open the page (or bring it to the front)
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const same = wins.find(w => w.url.split("#")[0] === url.split("#")[0]);
    if (same) { await same.focus(); if (url.includes("#")) try { same.navigate(url); } catch (err) {} return; }
    await self.clients.openWindow(url);
  })());
});
