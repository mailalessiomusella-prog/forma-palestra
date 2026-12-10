const V='appperforma-v2',F=["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./fonts/barlow-condensed-latin-600-normal.woff2", "./fonts/barlow-condensed-latin-700-italic.woff2", "./fonts/barlow-condensed-latin-700-normal.woff2", "./fonts/barlow-condensed-latin-800-italic.woff2", "./fonts/barlow-condensed-latin-800-normal.woff2", "./fonts/dm-sans-latin-400-normal.woff2", "./fonts/dm-sans-latin-500-normal.woff2", "./fonts/dm-sans-latin-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{
  const net=fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(V).then(z=>z.put(r,y))}return x}).catch(()=>c||caches.match('./index.html'));
  return c||net}))});
