const CACHE = "gta-hub-v3";
const SHELL = ["./", "./index.html", "./styles.css", "./manifest.webmanifest", "./assets/pwa-192.png", "./assets/pwa-512.png", "./assets/apple-touch-icon.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("gta-hub-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
 const req=event.request, url=new URL(req.url);
 if(req.method!=="GET" || url.origin!==self.location.origin) return;
 if(url.pathname.includes("supabase") || url.pathname.startsWith("/auth/") || url.pathname.startsWith("/rest/")) return;
 if(req.mode==="navigate"){
  event.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;}).catch(async()=>await caches.match(req)||await caches.match("./")||Response.error()));
  return;
 }
 if(["style","script","image","font"].includes(req.destination)){
  event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;})));
 }
});
