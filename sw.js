/* 離線快取：改了 PRECACHE 裡的檔案要把 CACHE 版本號加一 */
const CACHE = "chiayi4-v21";
const PRECACHE = [
 "./",
 "./index.html",
 "./manifest.json",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-180.png",
 "./images/art/0505264f13.webp",
 "./images/art/078d464610.webp",
 "./images/art/17b5058858.webp",
 "./images/art/1a305f93dd.webp",
 "./images/art/205b2a26bb.webp",
 "./images/art/208881674e.webp",
 "./images/art/25b633ca1f.webp",
 "./images/art/280076b9b1.webp",
 "./images/art/2e8a899bfb.webp",
 "./images/art/3ffd073bcb.webp",
 "./images/art/4678a14fbf.webp",
 "./images/art/4e5bd3818a.webp",
 "./images/art/53d1343e90.webp",
 "./images/art/6046a802ec.webp",
 "./images/art/616fd3b269.webp",
 "./images/art/62fa6142f6.webp",
 "./images/art/669b0ab444.webp",
 "./images/art/684569fa7f.webp",
 "./images/art/6dac0894fe.webp",
 "./images/art/82ff696592.webp",
 "./images/art/89350ba380.webp",
 "./images/art/8b382d4c4d.webp",
 "./images/art/991d88d71b.webp",
 "./images/art/aaf08619f1.webp",
 "./images/art/ac57465b3d.webp",
 "./images/art/b3170a4eec.webp",
 "./images/art/be20049bcc.webp",
 "./images/art/be96725f1a.webp",
 "./images/art/c0a20961b3.webp",
 "./images/art/c22de16197.webp",
 "./images/art/c478c688ad.webp",
 "./images/art/ca0f21a0e3.webp",
 "./images/art/cd5b2fe660.webp",
 "./images/art/d71e220ef6.webp",
 "./images/art/f0fb3eb58d.webp"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // 一律先跟伺服器確認有沒有新版（不用瀏覽器的舊快取），沒網路時才用離線快取
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(cc => cc.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
