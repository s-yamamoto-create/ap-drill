// 応用情報 午前ドリル: オフライン用キャッシュ (自動生成)
const CACHE = "ap-drill-v2";
const ASSETS = ["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "img/r07a/q01.png", "img/r07a/q02.png", "img/r07a/q03.png", "img/r07a/q04.png", "img/r07a/q05.png", "img/r07a/q06.png", "img/r07a/q07.png", "img/r07a/q08.png", "img/r07a/q09.png", "img/r07a/q10.png", "img/r07a/q11.png", "img/r07a/q12.png", "img/r07a/q13.png", "img/r07a/q14.png", "img/r07a/q15.png", "img/r07a/q16.png", "img/r07a/q17.png", "img/r07a/q18.png", "img/r07a/q19.png", "img/r07a/q20.png", "img/r07a/q21.png", "img/r07a/q22.png", "img/r07a/q23.png", "img/r07a/q24.png", "img/r07a/q25.png", "img/r07a/q26.png", "img/r07a/q27.png", "img/r07a/q28.png", "img/r07a/q29.png", "img/r07a/q30.png", "img/r07a/q31.png", "img/r07a/q32.png", "img/r07a/q33.png", "img/r07a/q34.png", "img/r07a/q35.png", "img/r07a/q36.png", "img/r07a/q37.png", "img/r07a/q38.png", "img/r07a/q39.png", "img/r07a/q40.png", "img/r07a/q41.png", "img/r07a/q42.png", "img/r07a/q43.png", "img/r07a/q44.png", "img/r07a/q45.png", "img/r07a/q46.png", "img/r07a/q47.png", "img/r07a/q48.png", "img/r07a/q49.png", "img/r07a/q50.png", "img/r07a/q51.png", "img/r07a/q52.png", "img/r07a/q53.png", "img/r07a/q54.png", "img/r07a/q55.png", "img/r07a/q56.png", "img/r07a/q57.png", "img/r07a/q58.png", "img/r07a/q59.png", "img/r07a/q60.png", "img/r07a/q61.png", "img/r07a/q62.png", "img/r07a/q63.png", "img/r07a/q64.png", "img/r07a/q65.png", "img/r07a/q66.png", "img/r07a/q67.png", "img/r07a/q68.png", "img/r07a/q69.png", "img/r07a/q70.png", "img/r07a/q71.png", "img/r07a/q72.png", "img/r07a/q73.png", "img/r07a/q74.png", "img/r07a/q75.png", "img/r07a/q76.png", "img/r07a/q77.png", "img/r07a/q78.png", "img/r07a/q79.png", "img/r07a/q80.png"];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // 1件ずつ取得(途中で失敗しても、取れた分は残して次回に続きから)
    for (const url of ASSETS) {
      const hit = await c.match(url);
      if (hit) continue;
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) throw new Error('fetch failed: ' + url);
      await c.put(url, res);
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ap-drill-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const shell = await c.match('index.html');
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
