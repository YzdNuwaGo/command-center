const C='cc-v1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cc-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first, so an online phone always shows the latest board; the saved copy is only for no connection.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const nav=e.request.mode==='navigate',key=nav?new URL('./',self.registration.scope).href:u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),t=new AbortController(),id=setTimeout(()=>t.abort(),8000);
  try{const r=await fetch(nav?key:e.request.url,{cache:'no-cache',signal:t.signal});if(r.ok)e.waitUntil(c.put(key,r.clone()));else{const o=await c.match(key);if(o)return o}return r}
  catch(x){const o=await c.match(key);if(o)return o;throw x}finally{clearTimeout(id)}})())});
