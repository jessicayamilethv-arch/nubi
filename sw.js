// NUBI abre sin internet. Microsoft y Google nunca pasan por aqui.
const C='nubi-v5',A=['./','./manifest.webmanifest','./icon-r-192.png','./icon-r-512.png','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const llenar=()=>caches.open(C).then(c=>Promise.all(A.map(u=>c.match(u).then(r=>r||c.add(u)).catch(()=>{}))));
self.addEventListener('install',e=>{e.waitUntil(llenar());self.skipWaiting()});
// Solo borra versiones viejas de NUBI, nunca lo de NEMBI
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nubi-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok){const cp=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',cp)).then(llenar))}return r}).catch(()=>caches.open(C).then(c=>c.match('./'))));return}
 e.respondWith(caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(q)))});
