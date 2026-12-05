// network first, cached copy when offline; the rate API (other origin) is never cached
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open('v1').then(async c=>{
    try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
    catch{return await c.match(e.request)||Response.error()}
  }));
});
