const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run','--enable-logging=stderr','--v=0']});
const p=await b.newPage({viewport:{width:900,height:560}});await p.addInitScript(()=>{window.__draw=false});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());p.on('console',m=>console.log(m.type(),m.text().slice(0,300)));
await p.goto('http://localhost:8790/'+(process.env.P||'_vis.html'),{waitUntil:'load'});await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0,null,{timeout:60000});
await p.evaluate(js=>{(0,eval)(js)},process.argv[2]||'0');
for(let i=0;i<4;i++){await p.evaluate(()=>{window.__draw=true;__app.inv()});await p.waitForTimeout(700);console.log(i,await p.evaluate(()=>[__app.R3.getContext().isContextLost(),__app.R3.info.memory.textures,__app.R3.info.memory.geometries,__app.R3.info.programs.length]))}
await b.close()})();
