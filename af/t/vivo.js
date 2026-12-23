// vivo.js <práctica>…: la imagen tal como se ve con la práctica en marcha y la que queda al afinarse con todo quieto → /tmp/afi/<práctica>_{vivo,fino}.png. Después, python3 vivo.py a,b,c 5: los sitios donde más se diferencian
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{require('fs').mkdirSync('/tmp/afi',{recursive:true});const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking','--disable-sync','--disable-component-update','--no-first-run']});
for(const a of process.argv.slice(2)){const c=await b.newContext({viewport:{width:1280,height:600},deviceScaleFactor:1.5});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
await p.addInitScript(()=>{window.__draw=false;const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return g.call(this,t,/webgl/.test(t)?Object.assign({},o,{preserveDrawingBuffer:true}):o)}});
await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());await p.goto('http://localhost:8790/_'+a+'.html');await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0&&!__app.BAKE.busy,null,{timeout:120000});
await p.evaluate(()=>{window.__frz=true});await p.waitForTimeout(600);
const sh=async(n)=>{const u=await p.evaluate(()=>document.getElementById('cv').toDataURL('image/png'));require('fs').writeFileSync('/tmp/afi/'+a+'_'+n+'.png',Buffer.from(u.split(',')[1],'base64'))};
await p.evaluate(()=>{const A=__app;A.BAKE.mueve();A.camState();A.scrP(new THREE.Vector3());A.AFI.vista()});await sh('vivo');
await p.evaluate(()=>{const A=__app.AFI;A.reset(0);for(let i=0;i<60;i++)if(!A.step(1e9))break});await sh('fino');console.log(a);await c.close()}await b.close()})();
