// Guarda o leitor inteiro no aparelho para abrir sem internet.
// Ao mudar qualquer arquivo, troque o número da versão.
const VERSAO='leitura-1';
const ARQUIVOS=["./", "manifest.webmanifest", "icones/192.png", "icones/512.png", "icones/512m.png", "vendor/inter.woff2", "vendor/literata.woff2", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "vendor/por.txt", "vendor/tesseract-core-simd-lstm.wasm.js", "vendor/tesseract.min.js", "vendor/worker.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSAO&&n!=='recebidos').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.method==='POST'&&u.pathname.endsWith('/receber')){
    e.respondWith((async()=>{try{const f=(await e.request.formData()).get('pdf');if(f){const c=await caches.open('recebidos');await c.put('arquivo',new Response(f,{headers:{'content-type':'application/pdf','x-nome':encodeURIComponent(f.name||'Livro.pdf')}}))}}catch{}return Response.redirect('./?recebido',303)})());return}
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(VERSAO).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)));
});
