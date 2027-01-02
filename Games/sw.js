/* keeps a copy of the games on the device, so they also open without internet.
   the newest version always comes first from the internet; the copy is used only when there is no answer */
const STORE = 'paixnidia';
const FILES = ['index.html', 'manifest.webmanifest', 'favicon.ico', 'icon.png', 'icon-192.png', 'icon-maskable.png', 'apple-touch-icon.png',
  'games/amyna.html',
  'games/asteroeideis.html',
  'games/3d.js',
  'games/3d-nea.js',
  'games/agonia.html',
  'games/bilardo.html',
  'games/fidaki.html',
  'games/flipper.html',
  'games/kino.html',
  'games/koukouvagia.html',
  'games/kremala.html',
  'games/lavyrinthos.html',
  'games/lexi.html',
  'games/mahjong.html',
  'games/narkalieftis.html',
  'games/odigies.js',
  'games/pasientza.html',
  'games/penalti.html',
  'games/pingpong.html',
  'games/stoiva.html',
  'games/sudoku.html',
  'games/tavli.html',
  'games/tessera.html',
  'games/touvla.html',
  'games/triliza.html',
  'games/vatrachaki.html',
  'games/vomves.html',
  'games/xeri.html',
];
const PATIENCE = 3000;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
/* what an older folder of the same site left behind is thrown away */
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
  /* a very slow line: after three seconds the copy opens, and the new version is stored for the next time */
  const late = new Promise(done => setTimeout(done, PATIENCE)).then(kept).then(r => r || net);
  e.respondWith(Promise.race([net, late]).catch(async () => await kept() || Response.error()));
  e.waitUntil(net.catch(() => {}));
});
