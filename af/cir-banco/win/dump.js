// node dump.js pagina.html carpeta: guarda los programas de la tarjeta gráfica que usa la página
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');
(async()=>{const [P,D]=process.argv.slice(2);fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run']});
const p=await b.newPage({viewport:{width:1000,height:700},deviceScaleFactor:1});p.setDefaultTimeout(200000);await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
await p.goto('http://localhost:8790/'+P,{waitUntil:'load'});await p.waitForFunction(()=>window.__app&&window.__env!==undefined&&!__app.BAKE.busy&&!__app.BAKE.want&&(!__app.HQ||__app.BAKE.done>0),null,{polling:300});await p.waitForTimeout(1500);
const R=await p.evaluate(()=>{const g=__app.R3.getContext(),I=__app.R3.info.programs,N=new Map();const C=__app.SC||__app.SCN||null;return I.map(q=>({n:q.name,u:q.usedTimes,k:String(q.cacheKey||'').length,v:g.getShaderSource(q.vertexShader),f:g.getShaderSource(q.fragmentShader)}))});
R.forEach((q,i)=>{fs.writeFileSync(D+'/'+i+'.vert',q.v);fs.writeFileSync(D+'/'+i+'.frag',q.f)});fs.writeFileSync(D+'/lista.txt',R.map((q,i)=>i+' '+q.n+' usos '+q.u+' frag '+q.f.length).join('\n'));console.log(R.length+' programas');await b.close()})();
