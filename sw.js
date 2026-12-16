const CACHE='arqami-v1';
const ASSETS=['index.html','manifest.json',
'audio/correct.mp3','audio/n1.mp3','audio/n10.mp3','audio/n2.mp3','audio/n3.mp3','audio/n4.mp3','audio/n5.mp3','audio/n6.mp3','audio/n7.mp3','audio/n8.mp3','audio/n9.mp3','audio/q1.mp3','audio/q10.mp3','audio/q11.mp3','audio/q12.mp3','audio/q13.mp3','audio/q14.mp3','audio/q15.mp3','audio/q16.mp3','audio/q2.mp3','audio/q3.mp3','audio/q4.mp3','audio/q5.mp3','audio/q6.mp3','audio/q7.mp3','audio/q8.mp3','audio/q9.mp3','audio/tap.mp3','audio/wrong.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))));
});
