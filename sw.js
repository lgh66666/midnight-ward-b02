const name='midnight-b02-v4';
const files=['./index.html','./icon-180.png','./icon-192.png','./icon-512.png','./manifest.webmanifest','./ward.png','./Build/MobileWeb.loader.js','./Build/MobileWeb.framework.js','./Build/ward.bin','./Build/engine.bin'];
const base=self.registration.scope;
const known=new Set(files.map(f=>new URL(f,base).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(name);
 await store.addAll(files.map(f=>new Request(new URL(f,base),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('midnight-b02-')&&k!==name)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 let key=event.request.url;
 if(key===base)key=new URL('./index.html',base).href;
 if(!known.has(key))return;
 event.respondWith(caches.open(name).then(async c=>(await c.match(key))||fetch(event.request)));
});


