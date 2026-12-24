// mmt.js url: las 9 tareas del multímetro hechas con el ratón, arrastrando de verdad
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const U=process.argv[2]||'_multimetro.html';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-background-networking','--no-first-run']});
const p=await b.newPage({viewport:{width:1536,height:730}});let err=0;p.on('pageerror',e=>{err++;console.log('ERR',e.message)});p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text()))console.log('CON',m.text().slice(0,300))});
await p.route('**/*',r=>r.request().url().startsWith('http://localhost')||r.request().url().startsWith('data:')?r.continue():r.abort());
await p.goto('http://localhost:8790/'+U,{waitUntil:'load'});await p.waitForTimeout(600);
const S=async(x,y)=>p.evaluate(([x,y])=>{const s=document.getElementById('mm'),q=s.createSVGPoint();q.x=x;q.y=y;const r=q.matrixTransform(s.getScreenCTM());return[r.x,r.y]},[x,y]);
const L=()=>p.evaluate(()=>{const l=window.__mm.leads();return JSON.parse(JSON.stringify(l))});
const arr=async(k,w,x,y)=>{const l=(await L())[k][w];const a=await S(l.x,l.y+(w==='plug'?20:-6)),c=await S(x,y+(w==='plug'?20:-6));await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=8;i++)await p.mouse.move(a[0]+(c[0]-a[0])*i/8,a[1]+(c[1]-a[1])*i/8);await p.mouse.up();await p.waitForTimeout(40)};
const PD=await p.evaluate(()=>window.__mm.PADS||null);
const clic=async(q)=>{const r=await p.evaluate(q=>{const e=document.querySelector(q).getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]},q);await p.mouse.click(r[0],r[1]);await p.waitForTimeout(60)};
const R=async()=>p.evaluate(()=>[window.__mm.lcd?JSON.stringify(window.__mm.lcd()):'',document.getElementById('statusTx').textContent.slice(0,170)]);
const J={A:[900,584],mA:[985,584],COM:[1070,584],V:[1155,584]};
const P=await p.evaluate(()=>window.__pads);
const dial=async(f,r)=>{const i=await p.evaluate(([f,r])=>{const q=[...document.querySelectorAll('[data-pos]')];return q.findIndex(e=>0)},[f,r]);await p.evaluate(([f,r])=>window.__mm.dial(f,r),[f,r]);await p.waitForTimeout(80)};
const pads=JSON.parse(process.argv[3]);const pon=async(k,id)=>arr(k,'probe',pads[id][0],pads[id][1]),cl=async(k,id)=>arr(k,'plug',J[id][0],J[id][1]);
const fin=async n=>{await p.waitForTimeout(150);const r=await R();console.log(n,r[0],'|',r[1]);await p.waitForTimeout(2700)};
await cl('black','COM');await cl('red','V');
await dial('Vdc','20');await pon('black','G');await pon('red','A');await fin('1');
await pon('red','C');await fin('2');
await cl('red','A');await clic('[data-jumper=J1]');await dial('Adc','10A');await pon('black','B');await pon('red','A1');await fin('3');
await clic('[data-jumper=J1]');await cl('red','V');await dial('Vac','20');await pon('red','P');await pon('black','N');await fin('4');
await pon('red','S');await fin('5');
await cl('red','mA');await clic('[data-jumper=J3]');await dial('Aac','20m');await pon('black','Q');await pon('red','P');await fin('6');
await cl('red','V');await dial('Ohm','200k');await pon('red','K1');await pon('black','K2');await fin('7');
await dial('F','200n');await pon('red','L1');await pon('black','L2');await fin('8');
await dial('F','20µ');await pon('red','M1');await pon('black','M2');await fin('9');
console.log('hechas',await p.evaluate(()=>document.querySelectorAll('#tasks li.done').length),'errores',err);
// HOLD, fuente, fusible, reinicio
await clic('#holdBtn');console.log('hold',await p.evaluate(()=>window.__mm.st.hold+' '+getComputedStyle(document.getElementById('lcdHold')).display+' '+document.getElementById('lcdHold').getAttribute('opacity')));await clic('#holdBtn');
await clic('[data-vbtn="dc:1"]');await clic('[data-vbtn="dc:-1"]');await clic('[data-vbtn="dc:-1"]');console.log('vdc',await p.evaluate(()=>window.__mm.st.vdc));
await clic('[data-switch=dcOn]');console.log('dc',await p.evaluate(()=>window.__mm.st.dcOn+' '+document.getElementById('cdcOn').style.display));await clic('[data-switch=dcOn]');
await cl('red','mA');await dial('Adc','20m');await pon('red','A');await pon('black','G');await p.waitForTimeout(200);console.log('fusible',(await R())[1]);
await clic('#fuseBtn');await p.waitForTimeout(100);console.log('cambiado',(await R())[1]);await clic('#reset');await p.waitForTimeout(700);console.log('reinicio',(await R())[1],await p.evaluate(()=>document.getElementById('kn').getAttribute('viewBox')));
// rueda con el ratón
const a=await S(1031,290),c=await S(1100,360);await p.mouse.move(a[0],a[1]);await p.mouse.down();for(let i=1;i<=10;i++)await p.mouse.move(a[0]+(c[0]-a[0])*i/10,a[1]+(c[1]-a[1])*i/10);await p.mouse.up();await p.waitForTimeout(500);console.log('rueda',await p.evaluate(()=>window.__mm.st.dial+' '+document.getElementById('kn').getAttribute('viewBox')));
console.log('errores',err);await b.close()})();
