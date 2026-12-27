// vivo.js puerto pagina W H [dk]: la página abierta, para mirarla y probarla sin volver a cargarla. POST /ev (js) ; GET /cap?f=salida.jpg&c=x,y,w,h ; GET /ir?p=pagina
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),http=require('http'),fs=require('fs');
(async()=>{const [,,port,pg0,W,H,dk='']=process.argv;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--no-first-run','--mute-audio']});
const m=+W<900||+H<500,p=await b.newPage({viewport:{width:+W,height:+H},hasTouch:m,isMobile:m,deviceScaleFactor:+(process.env.DPR||1),colorScheme:dk?'dark':'light'});p.setDefaultTimeout(100000);let L=[];p.on('pageerror',e=>L.push('ERR '+e.message));p.on('console',c=>{if(/error|warning/.test(c.type())&&!/Failed to load|ERR_|GL Driver|GPU stall|swiftshader/i.test(c.text()))L.push('CONS '+c.text().slice(0,300))});
await p.route('**/*',async r=>{const u=r.request().url();if(!/^(http:\/\/localhost|data:|blob:)/.test(u))return r.abort();if(/\.html(\?|$)/.test(u)){const q=await r.fetch();let s=await q.text();s=s.replace(/window\.__app=Object\.assign\(\{/,'window.__ev=c=>eval(c);$&');return r.fulfill({response:q,body:s})}r.continue()});
await p.addInitScript(d=>{window.__draw=false;if(d)try{localStorage.setItem('tema','dark');localStorage.setItem('ifl:tema','dark')}catch(e){}},dk);
const ir=async pg=>{L=[];await p.goto('http://localhost:8790/'+pg);await p.waitForFunction(()=>window.__app&&(!__app.HQ||__app.BAKE.done>0&&!__app.BAKE.busy),null,{polling:200}).catch(()=>L.push('sin luz'));await p.waitForTimeout(300);await p.evaluate(()=>{window.__frz=1})};
await ir(pg0);
http.createServer(async(q,r)=>{let B='';q.on('data',d=>B+=d);q.on('end',async()=>{const u=new URL(q.url,'http://x');let o='';try{
 if(u.pathname==='/ir'){await ir(u.searchParams.get('p')||pg0);o='ok'}
 else if(u.pathname==='/ev'){const v=await p.evaluate(c=>{const x=window.__ev(c);return typeof x==='object'?JSON.stringify(x):x},B);o=String(v)}
 else if(u.pathname==='/pg'){const v=await p.evaluate(B);o=String(v)}
 else if(u.pathname==='/cap'){await p.evaluate(()=>new Promise(k=>{window.__draw=true;__app.inv();__app.draw();requestAnimationFrame(()=>requestAnimationFrame(k))}));await p.waitForTimeout(+(u.searchParams.get('t')||120));const c=u.searchParams.get('c'),f=u.searchParams.get('f'),z=c&&c.split(',').map(Number);await p.screenshot({path:f,type:/png$/.test(f)?'png':'jpeg',...( /png$/.test(f)?{}:{quality:94}),...(z?{clip:{x:z[0],y:z[1],width:z[2],height:z[3]}}:{})});await p.evaluate(()=>{window.__draw=false});o=f}
 else if(u.pathname==='/vp'){await p.setViewportSize({width:+u.searchParams.get('w'),height:+u.searchParams.get('h')});await p.waitForTimeout(500);o='ok'}
 else if(u.pathname==='/fin'){r.end('adios');await b.close();process.exit(0)}
 }catch(e){o='FALLO '+e.message}
 if(L.length){o+='\n'+L.join('\n');L=[]}r.end(o+'\n')})}).listen(+port);console.log('listo')})();
