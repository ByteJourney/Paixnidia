/* keeps a copy of the games on the device, so they also open without internet.
   the newest version always comes first from the internet; the copy is used only when there is no answer */
const STORE = 'game-kids';
const FILES = [
  "common/font-greek.woff2",
  "common/font-latin.woff2",
  "common/kids.css",
  "common/kids.js",
  "common/pics.js",
  "games/grammata.html",
  "games/magazaki.html",
  "games/mpalonia.html",
  "games/parking.html",
  "games/rompot.html",
  "games/solines.html",
  "games/sximata.html",
  "games/treno.html",
  "games/xorodia.html",
  "games/zevgaria.html",
  "games/zoa.html",
  "games/zografiki.html",
  "icon-192.png",
  "icon-maskable.png",
  "icon.png",
  "index.html",
  "manifest.webmanifest",
  "voice/grammata.js",
  "voice/magazaki.js",
  "voice/mpalonia.js",
  "voice/parking.js",
  "voice/rompot.js",
  "voice/solines.js",
  "voice/sximata.js",
  "voice/treno.js",
  "voice/xorodia.js",
  "voice/zevgaria.js",
  "voice/zoa.js",
  "voice/zografiki.js"
];
const PATIENCE = 3000;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(STORE), base = new URL(self.registration.scope).pathname;
  for (const q of await c.keys()) if (!new URL(q.url).pathname.startsWith(base)) await c.delete(q);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), base = new URL(self.registration.scope).pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(base)) return;
  const key = url.pathname === base ? base + 'index.html' : url.pathname;
  const net = fetch(e.request).then(async r => {
    if (r.ok) { const copy = r.clone(); await caches.open(STORE).then(c => c.put(key, copy)).catch(() => {}); }
    return r;
  });
  const kept = () => caches.open(STORE).then(c => c.match(key));
  const late = new Promise(done => setTimeout(done, PATIENCE)).then(kept).then(r => r || net);
  e.respondWith(Promise.race([net, late]).catch(async () => await kept() || Response.error()));
  e.waitUntil(net.catch(() => {}));
});
