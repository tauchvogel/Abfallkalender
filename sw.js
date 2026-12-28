const C='v3',F=['./','index.html','m.json','icon.png','tour1.ics'];
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))};
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
