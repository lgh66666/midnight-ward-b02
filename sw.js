const shell='midnight-b02-v7',base=self.registration.scope;
const home=new URL('index.html?v=7',base).href;
const assets=['ward.png','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(shell);
 await c.add(home);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 await caches.delete('midnight-b02-v6');
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 u.search='';
 if(u.href===base||u.href===new URL('index.html',base).href){
  e.respondWith((async()=>{
   const c=await caches.open(shell),hit=await c.match(home);
   if(hit && (!new URL(r.url).search || r.url.endsWith('?v=7')))return hit;
   try{return await fetch(r)}catch{return hit||Response.error()}
  })());
 }else if(assets.includes(r.url)){
  e.respondWith((async()=>{
   const c=await caches.open(shell),hit=await c.match(r);
   if(hit)return hit;
   const res=await fetch(r);
   if(res.ok)await c.put(r,res.clone()).catch(()=>{});
   return res;
  })());
 }
});
