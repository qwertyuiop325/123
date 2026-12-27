// Gra bez internetu: najpierw próbuje pobrać najnowszą wersję, a gdy się nie uda, bierze zapisaną kopię.
const PAMIEC='gorski-zryw-1', PLIKI=['./','manifest.webmanifest','ikona-192.png','ikona-512.png','ikona-maska-512.png','ikona-180.png'];
const CZEKAJ=4000;      // po tylu ms bez odpowiedzi (słaby zasięg) uruchamia zapisaną kopię
self.addEventListener('install',e=>e.waitUntil(caches.open(PAMIEC).then(c=>c.addAll(PLIKI.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gorski-zryw-')&&n!==PAMIEC).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;
  if (q.method!=='GET' || !q.url.startsWith(self.registration.scope)) return;
  const klucz = q.mode==='navigate' ? './' : q;
  const siec = fetch(q.mode==='navigate'?q.url:q,{cache:'no-cache'}).then(async o=>{ if (o.ok){ const c=await caches.open(PAMIEC); await c.put(klucz,o.clone()); } return o; });
  e.waitUntil(siec.catch(()=>{}));
  e.respondWith((async()=>{
    const kopia=await caches.match(klucz);
    if (!kopia) return siec;
    return Promise.race([siec.then(o=>o.ok?o:kopia).catch(()=>kopia), new Promise(r=>setTimeout(()=>r(kopia),CZEKAJ))]);
  })());
});
