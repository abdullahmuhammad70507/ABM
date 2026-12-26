/* ABM service worker v18.
   - الصفحة نفسها (index/manifest): شبكة أولًا دائمًا حتى لا تظهر نسخة قديمة،
     والكاش بديل عند انقطاع النت فقط.
   - الملفات الثابتة بإصدار (app.js?v=18) ومكتبات PDF والأيقونات: كاش أولًا،
     فلا تُنزَّل من جديد في كل فتح (كانت v17 تنزّل كل شيء no-store كل مرة،
     وتعيد تنزيل ~2.7MB عند كل تحديث).
   - مكتبات PDF لا تُنزَّل مسبقًا؛ تُحفظ في الكاش عند أول استعمال فعلي.
   عند تغيير app.js أو أي مكتبة: ارفع رقم الإصدار هنا وفي ?v= داخل index.html. */
const CACHE = 'abm-v18';
const SHELL = ['./', 'index.html', 'app.js?v=18', 'manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'privacy.html'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(a =>
        fetch(new Request(a, { cache: 'no-store' }))
          .then(r => { if (r.ok) return c.put(a, r); })
          .catch(() => {})
      )))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isShellPage(url, request) {
  return request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/privacy.html');
}
function isStaticAsset(url) {
  return /\/app\.js$/.test(url.pathname) ||
    url.pathname.includes('/vendor/') ||
    url.pathname.includes('/icons/');
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;

  if (isStaticAsset(u)) {
    // كاش أولًا: هذه الملفات لا تتغير إلا مع رفع رقم الإصدار
    e.respondWith(
      caches.match(e.request, { ignoreSearch: false }).then(hit => {
        if (hit) return hit;
        return fetch(e.request).then(r => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
          }
          return r;
        });
      })
    );
    return;
  }

  // الصفحة وباقي الطلبات: شبكة أولًا (لا نسخة قديمة أبدًا)، كاش عند الانقطاع
  e.respondWith(
    fetch(e.request.url, { cache: 'no-store', credentials: 'same-origin' })
      .then(r => {
        if (r.ok && isShellPage(u, e.request)) {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(r => r || caches.match('index.html')))
  );
});
