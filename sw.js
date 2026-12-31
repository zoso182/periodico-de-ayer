const CACHE = 'periodico-v11';
const FILES = ['./', './index.html', './manifest.json', './sw.js'];

function isFirebaseTraffic(url){
  return /googleapis\.com|firebaseapp\.com|firebaseio\.com|firebase\.google\.com|gstatic\.com\/firebasejs|accounts\.google\.com|google\.com\/identitytoolkit|securetoken\.google\.com/.test(url);
}

function isFirebaseReservedPath(url){
  try{
    const path = new URL(url, self.location.href).pathname;
    return path === '/__/auth' || path.startsWith('/__/auth/')
      || path === '/__/firebase' || path.startsWith('/__/firebase/')
      || path.startsWith('/__/');
  }catch(e){
    return /\/__\/(auth|firebase)(\/|$)/.test(url);
  }
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = req.url;
  if (isFirebaseReservedPath(url)) return;
  if (isFirebaseTraffic(url)) {
    if (/gstatic\.com\/firebasejs/.test(url)) {
      e.respondWith(
        caches.match(req).then(cached => cached || fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{});
          }
          return res;
        }).catch(() => caches.match(req)))
      );
    }
    return;
  }
  if (req.mode === 'navigate' || url.includes('index.html')) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(()=>{});
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(r => r || fetch(req).then(res => {
      if (res && res.ok && new URL(url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(()=>{});
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
