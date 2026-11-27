/* Guarda a montra e as fotos no aparelho para funcionar sem internet */
const CACHE='montra-v2';
const BASE=['./','index.html','montra.html','montra-canetas.html','index-lite.html','montra-lite.html','montra-canetas-lite.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const same=new URL(r.url).origin===location.origin;
  if(same){ // páginas: tenta a internet primeiro (para apanhar preços novos), senão usa a cópia guardada
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r)));
  }else{ // fotos e letras: usa a cópia guardada; se não houver, vai buscar e guarda
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));
  }
});
