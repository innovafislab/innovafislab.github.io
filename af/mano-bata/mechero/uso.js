// uso.js página W H idioma : la práctica entera pulsando sus botones (el tiempo se adelanta a pasos), y lo que pasa al interrumpir a la mano
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const [,,u,W,H,lg='es']=process.argv,t=+W<821;const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking']});
const cx=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,hasTouch:t,isMobile:t}),p=await cx.newPage();p.setDefaultTimeout(60000);let ne=0;const mal=m=>{ne++;console.log('  *** MAL:',m)};
p.on('pageerror',e=>{mal('ERR '+e.message.slice(0,400)+(e.stack||'').slice(0,300))});p.on('console',m=>{if(/warn|error/.test(m.type())&&!/ERR_FAILED|GPU stall|AudioContext|tfe_mano/.test(m.text()))mal(m.type()+' '+m.text().slice(0,300))});
await p.addInitScript(l=>{try{if(!localStorage.getItem('lang'))localStorage.setItem('lang',l)}catch(e){}},lg);
const SM=!!process.env.SINMANO;await p.route('**/*',r=>r.request().url().startsWith('http://localhost')&&!(SM&&/stirling\.bin|piel_/.test(r.request().url()))?r.continue():r.abort());
const abre=async()=>{await p.waitForFunction(()=>window.__app);if(!SM)await p.waitForFunction(()=>__app.MBA&&__app.MBA.lista,null,{timeout:60000});else await p.waitForTimeout(5000);await p.evaluate(()=>{window.__frz=true})};
await p.goto('http://localhost:8790/'+u);await abre();
const L=lg==='en'?{cal:'Calibrate',pes:'Weigh',enc:'Light',imp:'Push',apa:'Put out',sal:'Skip'}:{cal:'Calibrar',pes:'Pesar',enc:'Encender',imp:'Impulsar',apa:'Apagar',sal:'Saltar'};
const bot=()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.closest('header')).map(e=>({t:e.textContent.trim(),d:e.disabled||e.getAttribute('aria-disabled')==='true',c:e.className})));
const pulsa=async(n,i=0)=>{const r=await p.evaluate(([n,i])=>{const e=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&e.textContent.trim().replace(/^✓\s*/,'')===n)[i];if(!e)return 'no está';if(e.disabled)return 'apagado';const r=e.getBoundingClientRect(),q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!q||!e.contains(q))return 'tapado por '+(q&&(q.id||q.className||q.tagName));e.click();return ''},[n,i]);if(r)mal(r+': '+n+' '+i);await p.waitForTimeout(60);return !r};
const corre=(s,has)=>p.evaluate(([s,h])=>{const A=__app,f=h?new Function('A','S','return '+h):null;let q=0;for(;q<s;q+=1/60){A.paso(1/60);if(f&&f(A,A.S()))break}A.inv();return +q.toFixed(2)},[s,has||'']);
const est=()=>p.evaluate(()=>{const A=__app,S=A.S(),D=A.D;return {an:D.an,AN:A.AN()&&A.AN().k,tue:!!A.MEH.tue(),b:S.b,fu:S.fu,cal:S.cal,m:+S.m.toFixed(1),t:+S.t.toFixed(1),w:+D.w.toFixed(1),u:S.u,Du:+D.u.toFixed(3),T1:A.DT1.s.trim(),n:A.DN.s.trim(),ma:A.MBA.G.visible,p:S.p,tv:Math.round(D.tv*57.3%360),bal:A.BAL&&A.BAL.s}});
const paso=async(q)=>{const e=await est();console.log(q,JSON.stringify(e));return e};const ok=(c,m)=>{if(!c)mal(m)};
const lista=async()=>console.log('   botones:',(await bot()).filter(e=>/Calibr|Pesar|Encend|Impuls|Apag|Weigh|Light|Start|Put|Calent|Saltar|Skip/i.test(e.t)).map(e=>e.t+(e.d?'(off)':'')).join(' · '));
let e;await paso('al abrir');await lista();
await pulsa(L.cal);await corre(1.2);await lista();await corre(14,'!A.AN()');e=await paso('calibrado');ok(e.cal===2&&e.tv===0&&!e.ma,'calibrar');await lista();
await pulsa(L.pes);await corre(14,'!A.AN()');e=await paso('pesado lleno');ok(e.b===0&&!e.ma,'pesar lleno');await lista();const m0=e.m;
await pulsa(L.enc);await corre(20,'!A.AN()');e=await paso('encendido');ok(e.fu&&e.b===1&&!e.ma,'encender');await lista();
await corre(70);e=await paso('70 s después');ok(e.t>60,'cronómetro');await lista();
await pulsa(L.imp);await corre(6,'!A.AN()');await corre(40);e=await paso('impulsado');ok(e.w>30,'girar');await lista();
await pulsa(L.apa);await corre(1);await lista();await corre(12,'!A.AN()');e=await paso('apagado');ok(!e.fu&&e.b===2&&!e.ma,'apagar');const t1=e.t;await corre(3);e=await est();ok(e.t===t1,'el cronómetro sigue');ok(e.m<m0,'masa');await lista();
await pulsa(L.pes,1);await corre(12,'!A.AN()');e=await paso('pesado al acabar');ok(e.b===0&&!e.ma,'pesar al acabar');await lista();
// segunda vuelta, desde ahí, saltando
await corre(60);await pulsa(L.enc);await corre(.8);SM?await corre(20,'!A.AN()'):ok(await pulsa(L.sal),'saltar enc');await corre(.1);e=await paso('encender, saltado');ok(e.fu&&e.b===1&&!e.AN&&!e.ma,'saltar enc');
await pulsa(L.apa);await corre(.8);SM?await corre(20,'!A.AN()'):await pulsa(L.sal);await corre(.1);e=await paso('apagar, saltado');ok(!e.fu&&e.b===2&&!e.AN&&!e.ma,'saltar apa');await lista();
await pulsa(L.pes,1);await corre(.5);SM?await corre(20,'!A.AN()'):await pulsa(L.sal);await corre(.1);e=await paso('pesar, saltado');ok(e.b===0&&!e.AN&&!e.ma,'saltar pes');await lista();
// parte 2
await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(e=>/Parte 2|Part 2/.test(e.textContent)&&e.offsetParent);t.click()});{let a=-1;for(let k=0;k<12;k++){await corre(2);const m=await p.evaluate(()=>__app.D.mo);if(m===a)break;a=m}}e=await paso('parte 2');await lista();
if(e.cal!==2){await pulsa(L.cal);await corre(14,'!A.AN()');e=await paso('calibrado');ok(e.cal===2,'calibrar 2')}
await pulsa(L.enc);await corre(20,'!A.AN()');await corre(70);await pulsa(L.imp);await corre(6,'!A.AN()');await corre(60);e=await paso('en marcha');ok(e.w>30,'girar 2');await lista();
const sl=await p.evaluateHandle(()=>[...document.querySelectorAll('input[type=range]')].find(e=>e.offsetParent&&/reno|rake/.test(e.getAttribute('aria-label')||e.closest('label,div').textContent)));
const freno=v=>sl.asElement().evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},v);
await freno(.2);await corre(1);e=await paso('freno a 0,2: 1 s');ok((SM||e.ma)&&e.Du>0,'mano en el freno');await corre(5);e=await paso('y 5 s después');ok(!e.ma&&e.Du===.2,'freno puesto');
await freno(.3);await corre(1);await pulsa(L.apa);e=await paso('apagar con la mano en el freno');await corre(12,'!A.AN()');e=await paso('hecho');ok(!e.fu&&e.b===2&&e.Du<.3,'apagar desde el freno');await corre(6);e=await paso('y la mano termina con el freno');ok(e.Du===.3&&!e.ma,'freno acabado');
await freno(.05);await corre(.9);await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(e=>/Parte 1|Part 1/.test(e.textContent)&&e.offsetParent);t.click()});await corre(20,'A.D.mo===0');await corre(1);e=await paso('parte 1 con la mano en el freno');ok(!e.ma&&!e.tue,'mano suelta');await lista();
await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(e=>/Parte 2|Part 2/.test(e.textContent)&&e.offsetParent);t.click()});{let a=-1;for(let k=0;k<12;k++){await corre(2);const m=await p.evaluate(()=>__app.D.mo);if(m===a)break;a=m}}e=await paso('otra vez la 2');ok(e.Du===e.u,'D.u y S.u');await lista();
// recargar
await p.waitForTimeout(700);await p.reload();await abre();await corre(1);e=await paso('recargada');await lista();ok(e.p===2&&e.Du===e.u,'recarga');
console.log(ne?'FALLOS '+ne:'TODO BIEN');await b.close()})().catch(e=>{console.log('FALLO',e.message.slice(0,500));process.exit(1)});
