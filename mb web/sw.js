const CACHE = 'mb-snack-v1';
const ASSETS = [
  './',
  './index.html',
  './preorder.html',
  './poll.html',
  './admin.html',
  './assets/css/style.css',
  './assets/js/main.js',
  './assets/js/preorder.js',
  './assets/js/poll.js',
  './assets/js/admin.js',
  './data/menu.json',
  './assets/img/logo.svg',
  './assets/img/placeholder.svg'
];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate', e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  );
});
self.addEventListener('fetch', e=>{
  const url = new URL(e.request.url);
  if(url.origin===location.origin){
    e.respondWith(
      caches.match(e.request).then(r=> r || fetch(e.request).then(resp=>{
        const copy = resp.clone();
        caches.open(CACHE).then(c=>c.put(e.request, copy));
        return resp;
      }).catch(()=> caches.match('./index.html')))
    );
  }
});
