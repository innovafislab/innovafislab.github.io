// marcha.js página… : cada página en marcha normal, con la ayuda y el botón naranja encendidos y apagados; dice los errores
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run']});
for(const pg of process.argv.slice(2)){const p=await b.newPage({viewport:{width:900,height:520}});p.setDefaultTimeout(110000);let e=[];p.on('pageerror',x=>e.push('ERR '+x.message));p.on('console',c=>{if(/error|warning/.test(c.type())&&!/Failed to load|ERR_|AudioContext|GPU stall|swiftshader|GL Driver/i.test(c.text()))e.push('CONS '+c.text().slice(0,220))});
await p.route('**/*',r=>/^(http:\/\/localhost|data:|blob:)/.test(r.request().url())?r.continue():r.abort());
await p.goto('http://localhost:8790/'+pg);await p.waitForFunction(()=>window.__app&&(!__app.HQ||__app.BAKE.done>0&&!__app.BAKE.busy),null,{polling:400}).catch(()=>e.push('sin luz'));await p.waitForTimeout(2500);
for(const id of['augBtn','ayuBtn'])for(let k=0;k<2;k++){await p.evaluate(i=>{const q=document.getElementById(i);if(q)q.click();else console.error('no hay '+i)},id);await p.waitForTimeout(900)}
console.log(pg,e.length?[...new Set(e)].join(' | '):'sin errores');await p.close()}
await b.close()})().catch(e=>{console.log('FALLO',e.message);process.exit(1)});
