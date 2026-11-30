const CACHE='tivodoro-v1.11.10';
const ASSETS=['./','index.html','privacy.html','manifest.webmanifest',
'icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/favicon-48.png','icons/apple-touch-icon.png',
'fonts/plex-ar-400.woff2','fonts/plex-ar-500.woff2','fonts/plex-ar-700.woff2','fonts/plex-la-400.woff2','fonts/plex-la-500.woff2','fonts/plex-la-700.woff2',
'fonts/readex-300.woff2','fonts/readex-500.woff2','fonts/readex-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
