// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
const C='ga990-v8',F=['./','index.html','css/style.css','js/questions.js','js/app.js','data/words.js','data/de-1.js','data/de-1-dap-an.js','data/de-2.js','data/nghe-1.js','data/ets.js','assets/icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ga990-')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
