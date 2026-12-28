/* only one job: when a page cannot be reached, show the wilted flower. nothing else is stored */
var C='flower-1',U=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add(new Request(U,{cache:'reload'}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('flower-')==0&&n!=C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.mode!='navigate')return;e.respondWith(fetch(e.request).catch(function(){return caches.match(U)}))});
