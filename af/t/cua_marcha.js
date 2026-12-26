// node cua_marcha.js app … : en marcha normal, con el bucle de la página y sin dar los pasos a mano, lo que se pide con cada mando pasa de verdad. (Solo se quita el dibujo, que aquí es lentísimo)
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const V={
 // [qué se hace (código de la página), qué tiene que cumplirse, segundos como mucho]
 hid:[['bt("Apagar la luz")','D.lz<.01'],['bt("Encender la luz")','D.lz>.99'],['tab(1)','S.k===1&&D.cam===0&&Math.abs(D.kv-S.kv)<.02&&D.i>0',6],['tab(0)','S.k===0&&D.cam===0&&Math.abs(D.kv-S.kv)<.02',6],['sl(0,3)','Math.abs(D.kv-3)<.06'],['sl(1,200)','Math.abs(CUR[0].g.position.x-mm(S.c[0]-LAB.xt))<1e-5']],
 dif:[['bt("Apagar la luz")','D.lz<.01'],['bt("Encender la luz")','D.lz>.99'],['sl(0,2.5)','Math.abs(D.kv-2.5)<.01&&FUE.D.s.trim()==="2.50"']],
 int:[['bt("Apagar la luz")','D.lz<.01'],['bt("Encender la luz")','D.lz>.99'],['setOn(0)','D.I===0'],['setOn(1)','D.I===1',4],['tab(1)','S.p===1'],['tab(2)','S.p===2'],['tab(0)','S.p===0']],
 zee:[['window._u=RING.U.uS.value;sl(0,40)','Math.abs(D.x-40)<.01&&RING.U.uS.value>_u*1.4'],['window._u=RING.U.uS.value;sl(0,50)','Math.abs(D.x-50)<.01&&RING.U.uS.value<_u*.7'],['bt("Poner polarizador")','S.pol===1'],['sl(1,90)','Math.abs(D.ang-90)<.1&&RING.U.uW.value.x>1'],['bt("Quitar polarizador")','S.pol===0']],
 ger:[['window._t=S.Tb;calef()','S.h===1&&S.Tb>_t+2',9],['calef()','S.h===0'],['window._s=D.sM;setI(2)','D.sM!==_s&&Math.abs(S.ip-2)<.06',3]],
 pla:[['setFil(0)','FIL[0].u===1&&FIL[3].u===0',5],['setN("u",1,0,12)','S.u===1',2]],
 ste:[['window._s=D.s.join();setK(3)','D.s.join()!==_s',4]],
 fra:[['window._s=D.s;setU("uf",7)','Math.abs(D.fc-7)<.3',20]],
 frd:[['setU("uf",7)','Math.abs(D.fc-7)<.3',20],['window._k=JSON.stringify(D.R.xy.slice(0,60));setU("ux",40)','JSON.stringify(D.R.xy.slice(0,60))!==_k&&Math.max(...D.R.xy.map(p=>p[0]))<1.2',4],['bt("Modo")','S.man===1&&Math.max(...D.R.xy.map(p=>p[0]))-Math.min(...D.R.xy.map(p=>p[0]))<.2',4]],
 fne:[['setU("uf",8.5)','Math.abs(D.fc-8.5)<.3',20],['window._k=D.key;setU("ug",3)','D.key!==_k',3],['bt("Modo")','S.man===1&&D.tr.length===1',4],['window.sl(0,40)','D.UA===40&&NEO.gas.m.visible',4]]};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking','--no-first-run']});let mal=0;
for(const q of process.argv.slice(2)){const a=q.replace('cua-',''),pg='_cua-'+a+'.html',p=await b.newPage({viewport:{width:1100,height:640}});p.on('pageerror',e=>{mal++;console.log('PAGEERR',e.message.slice(0,300))});
await p.route('**/*',async r=>{const u=r.request().url();if(!u.startsWith('http://localhost'))return r.abort();if(u.endsWith(pg)){const q=await r.fetch();let t=await q.text();t=t.replace('window.__app=Object.assign({AFI,','window.__ev=c=>eval(c);window.__app=Object.assign({AFI,');return r.fulfill({response:q,body:t})}r.continue()});
await p.goto('http://localhost:8790/'+pg,{waitUntil:'load',timeout:120000});await p.waitForFunction(()=>window.__app&&__app.BAKE.done>=1&&!__app.BAKE.busy,null,{timeout:200000});
await p.evaluate(()=>{__app.R3.render=()=>{};__app.R3.clear=()=>{};window.bt=t=>{const e=[...document.querySelectorAll('.mctl button,.ctls button')].find(e=>e.textContent.trim().startsWith(t));if(!e)throw Error('no está el botón '+t);e.click()};window.tab=i=>document.querySelectorAll('#ptabs .tab')[i].click();window.sl=(i,v)=>{const e=[...document.querySelectorAll('.mctl .msl input')][i];e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}});await p.waitForTimeout(1500);
for(const [h,c,s] of V[a]||[]){let er=null;try{await p.evaluate(h=>{__ev(h)},h)}catch(e){er=e.message.split('\n')[0]}let ok=false;const t0=Date.now();while(!er&&!ok&&Date.now()-t0<(s||2.5)*1000){await p.waitForTimeout(120);ok=await p.evaluate(c=>{try{return !!__ev(c)}catch(e){return String(e)}},c)}if(ok!==true)mal++;console.log(ok===true?'ok  ':'MAL ',a,'·',h,'→',c,er||(ok===true?((Date.now()-t0)/1000).toFixed(1)+' s':ok))}
await p.close()}console.log(mal?'FALLOS '+mal:'TODO BIEN');await b.close()})();
