// node af/t/cro.js _vis _vac _dar _rot: los tres pulsadores del cronómetro (motor/cro.js), tocados en su sitio de la pantalla desde la vista de cerca
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog','--disable-background-networking']});let mal=0;
for(const app of process.argv.slice(2)){const c=await b.newContext({viewport:{width:1280,height:640},deviceScaleFactor:1}),p=await c.newPage();p.on('pageerror',e=>{mal++;console.log('ERR',e.message)});await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());
await p.addInitScript(()=>{window.__draw=false});await p.goto('http://localhost:8790/'+app+'.html');await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0&&!__app.BAKE.busy,null,{timeout:120000});await p.waitForTimeout(500);
const ok=(t,v,x)=>{if(!v)mal++;console.log(app,v?'bien':'MAL ',t,x===undefined?'':JSON.stringify(x))},txt=()=>p.evaluate(()=>{let t=null;__app.SC.traverse(q=>{if(q.isMesh&&q.userData.k==='chr'&&q.material.map&&q.material.map.image)t=q});return __app.CHR?__app.CHR.s:null}),st=()=>p.evaluate(()=>__app.S());
const v=await p.evaluate(()=>{const f=__app.KEYS.chr.dbl();return [f[2],f[3],f[1],f[0].x,f[0].y,f[0].z]});await p.evaluate(v=>__app.view(...v),v);await p.waitForTimeout(200);
// dónde queda cada pulsador en la pantalla
const sitio=k=>p.evaluate(k=>{let q=null;__app.SC.updateMatrixWorld(true);__app.CAM.updateMatrixWorld();__app.SC.traverse(o=>{if(o.isMesh&&o.userData.k===k&&!q)q=o});const g=q.geometry;g.computeBoundingBox();const c=new THREE.Vector3();g.boundingBox.getCenter(c);c.y+=.002;c.applyMatrix4(q.matrixWorld);__app.draw&&0;const s=c.clone().project(__app.CAM),r=document.querySelector('.sim3').getBoundingClientRect();return [r.left+(s.x+1)/2*r.width,r.top+(1-s.y)/2*r.height]},k);
await p.evaluate(()=>{window.__draw=true;__app.inv()});await p.waitForTimeout(400);await p.evaluate(()=>{window.__draw=false});
const toca=async k=>{const [x,y]=await sitio(k);await p.mouse.click(x,y);await p.waitForTimeout(500)};
const t0=await txt();await toca('cr0');await p.waitForTimeout(2600);let s=await st(),t1=await txt();ok('MARCHA/PARO lo pone en marcha',s.t>1&&t1!==t0,[t1,s.t]);
await toca('cr1');const a=await txt();await p.waitForTimeout(900);const d=await txt(),s2=await st();ok('PARCIAL congela la cifra y sigue contando',a===d&&s2.t>s.t+.8,[a,d,s2.t]);
await toca('cr1');const e=await txt();ok('otra vez, y la suelta',e!==d,e);
await toca('cr0');const f=await txt();await p.waitForTimeout(500);ok('PARO lo para',f===await txt()&&f!=='00:00,00',f);
await toca('cr2');const h=await txt();ok('MODO enseña la hora',/^\d\d:\d\d,\d\d$/.test(h)&&h!==f,h);await p.waitForTimeout(1300);ok('y la hora avanza',h!==await txt());
await toca('cr2');ok('y vuelve al tiempo medido',f===await txt(),await txt());await toca('cr1');ok('A CERO, parado, lo pone a cero',await txt()==='00:00,00',await txt());
await c.close()}
console.log(mal?'MAL: '+mal:'TODO BIEN');await b.close()})();
