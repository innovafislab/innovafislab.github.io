// evalúa un guion en la app sin dibujar: P=... node ev.js archivo.js
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run']});
const p=await b.newPage({viewport:{width:+(process.env.VW||900),height:+(process.env.VH||560)}});await p.addInitScript(()=>{window.__draw=false});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('http://localhost:8790/'+(process.env.P||'_rot.html'),{waitUntil:'load'});await p.waitForFunction(()=>window.__app);const r=await p.evaluate(fs.readFileSync(process.argv[2],'utf8'));console.log(JSON.stringify(r,null,0));await b.close()})();
