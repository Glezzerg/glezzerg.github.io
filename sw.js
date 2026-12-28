const C='woxt-v10',F=['./','index.html','three.min.js','GLTFLoader.js','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png','tank_m1.glb','tank_m2.glb','tank_m3.glb','tank_m5.glb','map_ice.glb','map_pass.glb','tankdb.json','hole.png','flag_ussr.jpg','flag_ger.jpg','flag_usa.jpg','tektur-latin-400.woff2','tektur-latin-700.woff2','tektur-cyrillic-400.woff2','tektur-cyrillic-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// html и json всегда берутся из сети (чтобы правки tankdb.json применялись), остальное из кэша
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),nf=e.request.mode==='navigate'||/(\/|\.html|\.json)$/.test(u.pathname);
 const net=()=>fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n});
 e.respondWith(nf?net().catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))):caches.match(e.request).then(r=>r||net().catch(()=>caches.match('index.html'))))});
