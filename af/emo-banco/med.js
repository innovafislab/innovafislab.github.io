// node med.js <app>: mide la práctica como un alumno (af/t/<app>_med.js, una expresión que devuelve el resultado)
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
(async()=>{const a=process.argv[2],b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());await p.addInitScript(()=>{window.__draw=false});
await p.goto('http://localhost:8790/_'+a+'.html',{waitUntil:'load'});await p.waitForFunction(()=>window.__app);const r=await p.evaluate(fs.readFileSync('/home/claude/w/af/t/'+a+'_med.js','utf8'));console.log(JSON.stringify(r,null,1).replace(/\n\s{3,}/g,' '));await b.close()})();
