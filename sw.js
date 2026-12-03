var C='sanad-v6';
var FILES=['./','index.html','app.html','manifest.webmanifest','logo.svg','1-1-app.46ea4393.css','2-2-app.46ea4393.js','3-icon-192.png','4-icon-512.png','5-icon-maskable-512.png','6-apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(r){return r}).catch(function(){
      if(e.request.mode==='navigate')return caches.match('app.html');
    });
  }));
});
