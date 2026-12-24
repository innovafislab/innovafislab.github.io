// fai_vivo.js [practica…]: en marcha normal, sin adelantar el tiempo a mano, lo que dice cada botón del panel coincide con lo que pasa. hoo, aco y poh llevan cronómetro
const {chromium}=require('playwright');
const Q=process.argv.slice(2).length?process.argv.slice(2):['hoo','aco','poh','pen'];
const X={hoo:{on:'__app.D.on',go:['Volver a empezar','Bajar y soltar']},aco:{on:'__app.D.con',go:['Soltar']},poh:{on:'__app.D.con',go:['Soltar']},pen:{go:['Volver a empezar','Soltar']}};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let mal=0;
for(const q of Q){const e=X[q],p=await b.newPage({viewport:{width:900,height:560}}),er=[];p.on('pageerror',x=>er.push(x.message));await p.goto('http://localhost:8790/_fai-'+q+'.html');await p.waitForTimeout(6000);
 const T=()=>p.evaluate(o=>{const t=[...document.querySelectorAll('#mc button, .mc button, button')].filter(x=>x.offsetParent).map(x=>x.innerText.trim());const on=o?eval(o):null,pa=!!(__app.D.pa||(typeof __app.S==='function'&&__app.S().pa));return {on,pa,paro:t.includes('Paro'),marcha:t.includes('Marcha'),con:t.includes('Continuar'),pau:t.includes('Pausa'),t:t.filter(x=>/Paro|Marcha|Pausa|Continuar|oltar|Volver a e/.test(x)).join(' | ')}},e.on||'');
 const mira=async(n)=>{const r=await T();let ok=true;if(e.on)ok=r.on?r.paro&&!r.marcha:r.marcha&&!r.paro;if(r.con||r.pau)ok=ok&&r.pa===r.con;if(!ok)mal++;console.log(q,ok?'ok  ':'MAL ',n,JSON.stringify(r))},pul=async t=>{const l=p.getByRole('button',{name:t,exact:true}).first();if(await l.count()&&await l.isEnabled()){await l.click();return true}return false};
 await mira('al abrir');for(const g of e.go){if(await pul(g)){await p.waitForTimeout(3000);await mira('tras «'+g+'»')}}
 if(e.on){if(await pul('Paro')){await p.waitForTimeout(500);await mira('tras «Paro»')}if(await pul('Marcha')){await p.waitForTimeout(500);await mira('tras «Marcha»')}await p.keyboard.press('Space');await p.waitForTimeout(500);await mira('tras la barra')}
 if(await pul('Pausa')){await p.waitForTimeout(500);await mira('tras «Pausa»');if(await pul('Continuar')){await p.waitForTimeout(500);await mira('tras «Continuar»')}}
 for(const g of e.go){if(await pul(g)){await p.waitForTimeout(4000);await mira('otra vez «'+g+'»')}}
 if(er.length){mal++;console.log('EXC',er)}await p.close()}
await b.close();console.log(mal?'HAY '+mal+' MAL':'TODO BIEN')})()
