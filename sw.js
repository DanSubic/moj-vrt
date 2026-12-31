const V='moj-vrt-b46fcf745d',F=['./', 'baloo-2-latin-700.woff2', 'baloo-2-latin-ext-700.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'manifest.webmanifest', 'nunito-sans-latin-400.woff2', 'nunito-sans-latin-600.woff2', 'nunito-sans-latin-700.woff2', 'nunito-sans-latin-ext-400.woff2', 'nunito-sans-latin-ext-600.woff2', 'nunito-sans-latin-ext-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('moj-vrt-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put('./',c))}return x}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
