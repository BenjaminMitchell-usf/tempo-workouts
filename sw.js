
const version="tempo-core-055d458f3e47e4", demos='tempo-demos-v1', root=self.registration.scope
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","mark.svg","training.webp","covers.webp","assets/dm-sans-latin-wght-normal-B-1ZcOuy.woff2","assets/index-CPDCQ3LG.js","assets/index-CUQRGP13.css","assets/manrope-latin-wght-normal-DJf-PKTH.woff2"]))))
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith('tempo-core-')&&k!==version) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener("fetch",e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(root))return
  e.respondWith((async()=>{
    const demo=e.request.url.startsWith(root+'demos/')
    const c=await caches.open(demo?demos:version)
    const cached=await c.match(e.request,{ignoreSearch:true})
    if(cached)return cached
    if(e.request.mode==='navigate')return (await c.match(root))||fetch(e.request)
    const response=await fetch(e.request)
    if(demo&&response.ok)try{await c.put(e.request,response.clone())}catch{}
    return response
  })())
})
