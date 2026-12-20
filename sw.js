/* Offline: serve the saved copy instantly, refresh it in the background.
   Bump VERSION when shipping a change you want picked up on the next open. */
const VERSION='q2-v9';
const SHELL=['./','index.html','intro.html','copy.js','manifest.webmanifest','icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),same=u.origin===location.origin;
 if(!same&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;  /* sync and other services always go to the network */
 e.respondWith(caches.open(VERSION).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res.ok&&(same||res.type==='cors'))c.put(r,res.clone());return res}).catch(()=>hit);
  return hit||net;
 }));
});
