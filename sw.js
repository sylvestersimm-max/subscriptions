// Newest version when online, saved copy when offline.
const C='subscriptions-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});
