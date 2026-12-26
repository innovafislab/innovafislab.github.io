// multimetro_prueba.js página W H [dedo] [prefijo de fotos]: las nueve tareas arrastrando de verdad, con el ratón o con el dedo; el fusible, la rueda, HOLD y volver a empezar
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const [U,W,H,DE,PF]=process.argv.slice(2),dedo=DE==='dedo';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-background-networking','--no-first-run']});
const x=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:dedo?2:1,hasTouch:dedo,isMobile:dedo}),p=await x.newPage();let err=0;p.on('pageerror',e=>{err++;console.log('ERR',e.message)});p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text())){err++;console.log('CON',m.text().slice(0,300))}});
await p.route('**/*',r=>/^(http:\/\/localhost|data:|blob:)/.test(r.request().url())?r.continue():r.abort());await p.goto('http://localhost:8790/'+U,{waitUntil:'load'});await p.waitForTimeout(700);
const cdp=await x.newCDPSession(p),T=(t,q)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:q?[{x:q[0],y:q[1],id:1}]:[]});
const S=(x,y)=>p.evaluate(([x,y])=>{const g=document.getElementById('todo'),q=document.getElementById('mm').createSVGPoint();q.x=x;q.y=y;const r=q.matrixTransform(g.getScreenCTM());return[r.x,r.y]},[x,y]);
const L=(k,w)=>p.evaluate(([k,w])=>{const o=__mm.leads()[k][w];return[o.x,o.y,o.jack||o.pad||null]},[k,w]),sitio=(w,id)=>p.evaluate(([w,id])=>{const q=__mm.sitio(w,id);return[q.x,q.y]},[w,id]);
const arr=async(k,w,id)=>{const l=await L(k,w),a=await S(l[0]+(w==='plug'?0:11),l[1]+(w==='plug'?20:-40)),c=await S(...await sitio(w,id));
  if(!dedo){const l0=await S(l[0],l[1]);await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=8;i++)await p.mouse.move(a[0]+(c[0]-l0[0])*i/8,a[1]+(c[1]-l0[1])*i/8);await p.mouse.up()}
  else{let f=[...a];await T('touchStart',f);for(let i=1;i<=6;i++){f=[a[0]+(c[0]-a[0])*i/6,a[1]+(c[1]-a[1])*i/6];await T('touchMove',f);await p.waitForTimeout(16)}
    // como lo haría una persona: corrige hasta que la punta está en su sitio
    for(let n=0;n<14;n++){await p.waitForTimeout(40);const q=await L(k,w),s=await S(q[0],q[1]),d=[c[0]-s[0],c[1]-s[1]];if(Math.hypot(...d)<1.5)break;f=[f[0]+d[0],f[1]+d[1]];await T('touchMove',f)}
    if(f[1]>+H-4||f[0]<2||f[0]>+W-2)console.log('  dedo fuera de la pantalla:',k,w,id,f.map(Math.round).join());await T('touchEnd')}
  await p.waitForTimeout(60);const z=await L(k,w);if(z[2]!==id)console.log('  NO ENCAJA',k,w,id,'→',z[2])};
const clic=async q=>{const r=await p.evaluate(q=>{const e=document.querySelector(q).getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]},q);if(dedo)await p.touchscreen.tap(r[0],r[1]);else await p.mouse.click(r[0],r[1]);await p.waitForTimeout(80)};
const R=()=>p.evaluate(()=>[__mm.lcd?JSON.stringify(__mm.lcd()):'',document.getElementById('statusTx').textContent.slice(0,200)]),dial=async(f,r)=>{await p.evaluate(([f,r])=>__mm.dial(f,r),[f,r]);await p.waitForTimeout(80)};
const cl=(k,id)=>arr(k,'plug',id),pon=(k,id)=>arr(k,'probe',id),fin=async n=>{await p.waitForTimeout(700);if(PF)await p.screenshot({path:PF+n+'.png'});const r=await R();console.log(n,r[0],'|',r[1]);await p.waitForTimeout(2700)};
if(PF)await p.screenshot({path:PF+'0.png'});
await cl('black','COM');await cl('red','V');await dial('Vdc','20');await pon('black','G');await pon('red','A1');await fin('1');
await pon('red','C');await fin('2');
await cl('red','A');await clic('[data-jumper=J1]');await dial('Adc','10A');await pon('black','B');await pon('red','A1');await fin('3');
await clic('[data-task="3"]');await cl('red','V');await dial('Vac','20');await pon('red','P');await pon('black','N');await fin('4');
await pon('red','S');await fin('5');
await cl('red','mA');await clic('[data-jumper=J3]');await dial('Aac','20m');await pon('black','Q');await pon('red','P');await fin('6');
await cl('red','V');await dial('Ohm','200k');await pon('red','K1');await pon('black','K2');await fin('7');
await dial('F','200n');await pon('red','L1');await pon('black','L2');await fin('8');
await dial('F','20µ');await pon('red','M1');await pon('black','M2');await fin('9');
console.log('hechas',await p.evaluate(()=>document.querySelectorAll('#tasks li.done').length),'·',(await R())[1]);
await clic('#holdBtn');console.log('HOLD',await p.evaluate(()=>__mm.st.hold));await clic('#holdBtn');
await clic('[data-task="0"]');await clic('[data-vbtn="dc:1"]');await clic('[data-vbtn="dc:-1"]');await clic('[data-vbtn="dc:-1"]');console.log('fuente (11,9)',await p.evaluate(()=>__mm.st.vdc));
await clic('[data-switch=dcOn]');console.log('apagada',await p.evaluate(()=>!__mm.st.dcOn));await clic('[data-switch=dcOn]');
if(await p.evaluate(()=>!__mm.st.J1))await clic('[data-jumper=J1]');await cl('red','mA');await dial('Adc','20m');await pon('red','A1');await pon('black','G');await p.waitForTimeout(300);if(PF)await p.screenshot({path:PF+'f.png'});console.log('fusible',(await R())[1]);
await clic('#fuseBtn');await p.waitForTimeout(150);console.log('cambiado',(await R())[1]);
// la rueda, arrastrando, y en su corona, pulsando
const a=await S(...await p.evaluate(()=>{const m=document.getElementById('meter').transform.baseVal,t=m.numberOfItems?m.getItem(0).matrix:{e:0,f:0};return[1031+t.e,290+t.f]})),k=await p.evaluate(()=>__mm.D().S),c=[a[0]+69*k,a[1]+70*k];
if(dedo){await T('touchStart',a);for(let i=1;i<=10;i++)await T('touchMove',[a[0]+(c[0]-a[0])*i/10,a[1]+(c[1]-a[1])*i/10]);await T('touchEnd')}else{await p.mouse.move(...a);await p.mouse.down();for(let i=1;i<=10;i++)await p.mouse.move(a[0]+(c[0]-a[0])*i/10,a[1]+(c[1]-a[1])*i/10);await p.mouse.up()}
await p.waitForTimeout(500);console.log('rueda arrastrada',await p.evaluate(()=>__mm.st.dial));const q=[a[0]-134*k,a[1]+70*k];if(dedo)await p.touchscreen.tap(...q);else await p.mouse.click(...q);await p.waitForTimeout(500);console.log('corona, a la izquierda',await p.evaluate(()=>__mm.st.dial));
await clic(await p.evaluate(()=>document.getElementById('reset').offsetWidth?'#reset':'#reset2'));await p.waitForTimeout(500);console.log('de nuevo',(await R())[1],await p.evaluate(()=>[__mm.st.dial,document.querySelectorAll('#tasks li.done').length].join()));
console.log('errores',err);await b.close()})();
