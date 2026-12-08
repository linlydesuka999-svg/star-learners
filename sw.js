const C='sl-v8';
const PRE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png',"audio/bank-1.mp3","audio/bank-2.mp3","audio/bank-3.mp3","audio/bank-4.mp3","audio/bank-5.mp3","audio/bank-6.mp3","audio/book-feelings-1.mp3","audio/book-feelings-2.mp3","audio/book-feelings-3.mp3","audio/book-feelings-4.mp3","audio/book-feelings-5.mp3","audio/book-feelings-6.mp3","audio/book-feelings-7.mp3","audio/book-feelings-8.mp3","audio/book-mirror-1.mp3","audio/book-mirror-2.mp3","audio/book-mirror-3.mp3","audio/book-mirror-4.mp3","audio/book-mirror-5.mp3","audio/book-mirror-6.mp3","audio/book-mirror-7.mp3","audio/book-mirror-8.mp3","audio/book-mistake-1.mp3","audio/book-mistake-2.mp3","audio/book-mistake-3.mp3","audio/book-mistake-4.mp3","audio/book-mistake-5.mp3","audio/book-mistake-6.mp3","audio/book-mistake-7.mp3","audio/book-mistake-8.mp3","audio/book-speakup-1.mp3","audio/book-speakup-2.mp3","audio/book-speakup-3.mp3","audio/book-speakup-4.mp3","audio/book-speakup-5.mp3","audio/book-speakup-6.mp3","audio/book-speakup-7.mp3","audio/book-speakup-8.mp3","audio/book-yet-1.mp3","audio/book-yet-2.mp3","audio/book-yet-3.mp3","audio/book-yet-4.mp3","audio/book-yet-5.mp3","audio/book-yet-6.mp3","audio/book-yet-7.mp3","audio/book-yet-8.mp3","audio/goal-1.mp3","audio/goal-2.mp3","audio/goal-3.mp3","audio/goal-4.mp3","audio/goal-5.mp3","audio/goal-6.mp3","audio/jars-1.mp3","audio/jars-2.mp3","audio/jars-3.mp3","audio/jars-4.mp3","audio/jars-5.mp3","audio/jars-6.mp3","audio/lemonade-1.mp3","audio/lemonade-2.mp3","audio/lemonade-3.mp3","audio/lemonade-4.mp3","audio/lemonade-5.mp3","audio/lemonade-6.mp3","audio/needwant-1.mp3","audio/needwant-2.mp3","audio/needwant-3.mp3","audio/needwant-4.mp3","audio/needwant-5.mp3","audio/needwant-6.mp3","audio/safe-1.mp3","audio/safe-2.mp3","audio/safe-3.mp3","audio/safe-4.mp3","audio/safe-5.mp3","audio/safe-6.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(PRE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function rangeResponse(req,res){
  const rng=req.headers.get('range');if(!rng||res.status!==200)return res;
  const buf=await res.clone().arrayBuffer();const m=/bytes=(\d*)-(\d*)/.exec(rng);if(!m)return res;
  const start=m[1]?parseInt(m[1],10):0;const end=m[2]?Math.min(parseInt(m[2],10),buf.byteLength-1):buf.byteLength-1;
  return new Response(buf.slice(start,end+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+buf.byteLength,'Content-Length':String(end-start+1)}});
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith((async()=>{
    const key=new Request(r.url);let m=await caches.match(key);
    if(!m){try{const res=await fetch(new Request(r.url));if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}m=res}catch(err){return new Response('',{status:504})}}
    return rangeResponse(r,m);
  })());
});
