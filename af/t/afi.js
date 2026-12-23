const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking']});
const p=await b.newPage({viewport:{width:900,height:600}});p.on('console',m=>console.log('C',m.text().slice(0,300)));p.on('pageerror',e=>console.log('E',e.message));await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
await p.goto('http://localhost:8790/'+process.env.P,{waitUntil:'load'});for(let i=0;i<14;i++){await p.waitForTimeout(2500);console.log(await p.evaluate(()=>JSON.stringify([__app.AFI.k,__app.AFI.ok,__app.AFI.t|0,performance.now()|0,__app.BAKE.busy,__app.BAKE.want,__app.BAKE.done,__app.uL.uMx.value,__app.BAKE.k])))}
await b.close()})();
