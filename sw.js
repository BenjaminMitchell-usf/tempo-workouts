
const version="tempo-core-25958770a5f562", demos='tempo-demos-v1', root=self.registration.scope
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","mark.svg","training.webp","covers.webp","assets/ibm-plex-mono-latin-500-normal-drBo8nZk.woff2","assets/index-BA1trlYT.css","assets/index-DGNWbaMy.js","assets/manrope-latin-wght-normal-DJf-PKTH.woff2"])).then(()=>self.skipWaiting())))
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith('tempo-core-')&&k!==version) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener("message",e=>{
  if(e.data?.type!=="prepare"||!Array.isArray(e.data.paths))return
  e.waitUntil((async()=>{
    const c=await caches.open(demos)
    const files=e.data.paths.filter(path=>typeof path==="string"&&/^demos[/](still[/])?[a-z0-9-]+[.]webp$/.test(path)).slice(0,105)
    async function download(){
      while(files.length){
        const file=files.shift()
        try{
          if(await c.match(file,{ignoreVary:true}))continue
          const result=await fetch(file)
          if(result.ok)await c.put(file,result)
        }catch{return}
      }
    }
    await Promise.all([download(),download(),download()])
  })())
})
self.addEventListener("fetch",e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(root))return
  e.respondWith((async()=>{
    const demo=e.request.url.startsWith(root+'demos/')
    const c=await caches.open(demo?demos:version)
    const cached=await c.match(e.request,{ignoreSearch:true,ignoreVary:true})
    if(cached)return cached
    if(e.request.mode==='navigate')return (await c.match(root))||fetch(e.request)
    const response=await fetch(e.request)
    if(demo&&response.ok)try{await c.put(e.request,response.clone())}catch{}
    return response
  })())
})
