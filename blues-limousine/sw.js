const APP="blues-limousine-app-v5",AUDIO="blues-limousine-audio-v1",FONTS="blues-limousine-fonts-v1";
const root=new URL("./",self.location.href);
const core=["index.html","logo-original.jpg","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"].map(p=>new URL(p,root).href);
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(APP);await Promise.all(core.map(async u=>{const r=await fetch(u,{cache:"reload"});if(!r.ok)throw Error(u);await c.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("blues-limousine-app-")&&k!==APP)await caches.delete(k);await self.clients.claim()})()));
async function networkFirst(req,cache,key=req){const c=await caches.open(cache);try{const r=await fetch(req,{cache:"no-cache"});if(r.ok||r.type==="opaque")await c.put(key,r.clone()).catch(()=>{});return r}catch(e){const hit=await c.match(key);if(hit)return hit;throw e}}
async function cacheFirst(req,cache){const c=await caches.open(cache),hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok||r.type==="opaque")await c.put(req,r.clone()).catch(()=>{});return r}
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const u=new URL(req.url);
if(u.origin===root.origin&&u.pathname.startsWith(root.pathname)){
 if(req.mode==="navigate"){e.respondWith(networkFirst(req,APP,new URL("index.html",root).href));return}
 if(u.pathname.startsWith(root.pathname+"audio/")||u.pathname.startsWith(root.pathname+"videos/")){e.respondWith(cacheFirst(req,AUDIO));return}
 e.respondWith(networkFirst(req,APP));return
}
if(["fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname))e.respondWith(cacheFirst(req,FONTS));
});
