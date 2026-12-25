const C='kat-1.6.2',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kat-')&&n!==C&&n!=='kat-yazi').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(s=>setTimeout(()=>s(old),3000))])})());return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('kat-yazi').then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}));return}
 if(u.origin===location.origin)e.respondWith(caches.match(r).then(h=>h||fetch(r)))});
