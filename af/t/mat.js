// estados × puntos de vista
const E={
rot:[['V=0','A.setV(0)',12],['V=5','A.setV(5)',9],['V=12','A.setV(12)',9],['parando','A.setV(0)',1.2]],
vac:[['lleno','0',1],['chorro','A.tapon()',4],['a 10 cm','0',60],['vacío','0',90],['llenando','A.grifo()',2.5]],
vis:[['15 cm','0',2],['chorro','A.setG(1)',22],['probeta','A.setG(0);A.recoger()',30],['vaciando','A.recoger();A.vaciar()',5],['vacío','0',60]],
dar:[['nivel bajo','A.setH(A.S().h*0+.045)',12],['nivel alto','A.setH(.44)',14],['recogiendo','A.recoger()',8],['rebosa','0',30],['quitado','A.recoger()',4]],
arq:[['fuera','0',2],['a medias','A.setH(.43)',4],['dentro','A.setH(.38)',4],['fondo','A.setH(.30)',4],['plomo 5 N','A.setH(.60);A.dinam(2);A.esfera(4)',5]],
ten:[['película','0',2],['dentro','A.setV(0);A.setF(0)',8],['fuera','A.setV(60);A.setF(9)',8],['caliente','A.setP(95);A.setV(40);A.setF(5)',40]],
den:[['glicerol','0',2],['agua','A.liq(1)',3],['pesas','A.setA(0);A.setB(0)',4],['pesas 2','A.setA(20);A.setB(.2)',4],['50 °C','A.setP(50);A.setA(10);A.setB(.1)',60]],
mod:[['n=2','0',2],['n=1','A.setF(14.3);A.setA(100)',4],['n=5','A.setF(71.5)',4],['cerca','A.setX(9)',3],['lejos','A.setX(-9);A.setA(0)',3]],
vib:[['pulsado','A.pulsa()',.3],['cobre','A.hilo(1);A.setT(40);A.pulsa()',.4],['juntas','A.setL(.15)',2],['separadas','A.setL(.64);A.setT(5)',2]],
ond:[['3','0',2],['cambio','A.diap(6)',.28],['golpe','A.setV;A.golpea("S")',.36],['grandes','A.pestana(1);A.setW(.12)',2],['pesa arriba','A.setW(.96);A.golpea("A")',.36]]};
const VI=[['frente',0,.10],['izq',-1.25,.28],['der',1.25,.28],['atrás',3.0,.35],['arriba',.05,1.30]];
const K={rot:.62,vac:.62,vis:.62,dar:.62,arq:.55,ten:.55,den:.60,mod:.60,vib:.60,ond:.62};
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking']});
for(const a of process.argv.slice(2)){const c=await b.newContext({viewport:{width:560,height:420},deviceScaleFactor:1}),p=await c.newPage();const X=[];p.on('pageerror',e=>X.push(e.message));await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());await p.addInitScript(()=>{window.__draw=false});await p.goto('http://localhost:8790/_'+a+'.html');await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0&&!__app.BAKE.busy,null,{timeout:120000});await p.addStyleTag({content:'.pin,#mctl,.tl,.vbtns,#vwBtn,#augBtn,#sndBtn,#rstBtn,header,.right,.foot{visibility:hidden!important}'});await p.evaluate(()=>{window.__frz=true;__app.refit()});
let i=0;const d0=await p.evaluate(()=>__app.camState().dist);for(const [n,js,s] of E[a]){await p.evaluate(([js,s])=>{const A=__app;try{eval(js)}catch(e){window.__ex=(window.__ex||'')+js+': '+e.message+'; '}for(let i=0;i<s*60;i++)A.paso(1/60,performance.now())},[js,s]);let j=0;for(const [vn,az,el] of VI){await p.evaluate(([az,el,k,d])=>{const A=__app,T=A.camState().TG;if(!window.__t0)window.__t0=[T.x,T.y,T.z];const t=window.__t0;A.view(az,el,d*k,t[0],t[1],t[2]);A.AFI.ok=false;window.__draw=true;A.inv()},[az,el,K[a],d0]);await p.waitForTimeout(150);await p.waitForFunction(()=>__app.AFI.ok,null,{timeout:9000}).catch(()=>{});await p.evaluate(()=>{window.__draw=false});const q=await p.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}});await p.screenshot({path:`/tmp/mat/${a}_${i}_${j++}.png`,clip:q})}i++}
console.log(a,i,X.slice(0,2),await p.evaluate(()=>window.__ex||''));await c.close()}await b.close()})();
