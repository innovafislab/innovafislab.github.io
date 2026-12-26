// calibre3_prueba.js página W H [dedo] [prefijo de fotos]: arrastrar la corredera, el deslizador, el teclado, la rueda, el doble clic, dos dedos y «Vista inicial»
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const [U,W,H,DE,PF]=process.argv.slice(2),dedo=DE==='dedo';const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-background-networking','--no-first-run']});
const x=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:dedo?3:1.5,hasTouch:dedo,isMobile:dedo}),p=await x.newPage();let err=0;p.on('pageerror',e=>{err++;console.log('ERR',e.message)});p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text())){err++;console.log('CON',m.text().slice(0,300))}});
const ped=[];p.on('request',r=>{if(/recursos/.test(r.url()))ped.push(r.url().split('/').pop())});p.on('response',r=>{if(r.status()>=400)console.log('FALTA',r.url())});
await p.route('**/*',r=>/^(http:\/\/localhost|data:|blob:)/.test(r.request().url())?r.continue():r.abort());await p.goto('http://localhost:8790/'+U,{waitUntil:'load'});await p.waitForTimeout(700);
const cdp=await x.newCDPSession(p),T=(t,...q)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:q.map((c,i)=>({x:c[0],y:c[1],id:i+1}))}),foto=async n=>{if(PF)await p.screenshot({path:PF+n+'.png'})};
const S=(X,Y)=>p.evaluate(([X,Y])=>{const s=document.getElementById('cal'),q=s.createSVGPoint();q.x=X;q.y=Y;const r=q.matrixTransform(document.querySelector('#cal .corr').parentNode.getScreenCTM());return[r.x,r.y]},[X,Y]);
const L=()=>p.evaluate(()=>[__cal.pos(),document.querySelector('#slide').value,[...document.querySelectorAll('.pnl')].map(e=>e.innerText.replace(/\s+/g,' ')).join(' | ').slice(0,200)]);
const V=()=>p.evaluate(()=>{const g=document.querySelector('#cal>g'),m=g.transform.baseVal;return[m.numberOfItems?+m.getItem(0).matrix.a.toFixed(3):1,[...document.querySelectorAll('.zini')].some(e=>!e.hidden)]});
console.log('al abrir',JSON.stringify(await L()),JSON.stringify(ped));
// la corredera, cogida por el apoyo del pulgar
const v=await p.evaluate(()=>__cal.pos()),a=await S(v+2+22,14),c=await S(v+2+22+8.33,14);
if(dedo){await T('touchStart',a);for(let i=1;i<=8;i++){await T('touchMove',[a[0]+(c[0]-a[0])*i/8,a[1]+(c[1]-a[1])*i/8]);await p.waitForTimeout(12)}await T('touchEnd')}else{await p.mouse.move(...a);await p.mouse.down();for(let i=1;i<=8;i++)await p.mouse.move(a[0]+(c[0]-a[0])*i/8,a[1]+(c[1]-a[1])*i/8);await p.mouse.up()}
await p.waitForTimeout(200);console.log('corredera +8,33',JSON.stringify(await L()));
// el deslizador
const r=await p.evaluate(()=>{const e=document.querySelector('#slide').getBoundingClientRect();return[e.x,e.y,e.width,e.height]}),pie=r[3]>r[2],q=t=>pie?[r[0]+r[2]/2,r[1]+r[3]*t]:[r[0]+r[2]*t,r[1]+r[3]/2];
if(dedo){await T('touchStart',q(.3));for(let i=1;i<=6;i++)await T('touchMove',q(.3+.07*i));await T('touchEnd')}else{await p.mouse.move(...q(.3));await p.mouse.down();for(let i=1;i<=6;i++)await p.mouse.move(...q(.3+.07*i));await p.mouse.up()}
await p.waitForTimeout(200);console.log('deslizador',pie?'de pie':'tumbado',JSON.stringify(await L()));
await p.focus('#slide');await p.keyboard.press('ArrowRight');console.log('flecha derecha',JSON.stringify((await L()).slice(0,2)));
await p.evaluate(()=>__cal.pone(23.65));await p.waitForTimeout(200);await foto('0');
// acercarse a la escala
const e=await S(23,1);if(dedo){const d=18;await T('touchStart',[e[0]-d,e[1]],[e[0]+d,e[1]]);for(let i=1;i<=12;i++){await T('touchMove',[e[0]-d-7*i,e[1]],[e[0]+d+7*i,e[1]]);await p.waitForTimeout(16)}await T('touchEnd')}else{await p.mouse.move(...e);for(let i=0;i<9;i++){await p.mouse.wheel(0,-120);await p.waitForTimeout(40)}}
await p.waitForTimeout(2600);console.log('acercado',JSON.stringify(await V()),JSON.stringify(ped.filter(f=>/-g/.test(f))));await foto('1');
await p.evaluate(()=>{[...document.querySelectorAll('.zini')].filter(e=>!e.hidden).forEach(e=>e.click())});await p.waitForTimeout(700);console.log('Vista inicial',JSON.stringify(await V()));
// doble clic en las bocas: se acerca; otro, vuelve
const j=await S(12,-24);if(dedo){for(let k=0;k<2;k++){await p.touchscreen.tap(...j);await p.waitForTimeout(90)}}else await p.mouse.dblclick(...j);await p.waitForTimeout(1500);console.log('doble clic',JSON.stringify(await V()));await foto('2');
await p.waitForTimeout(500);if(dedo){for(let k=0;k<2;k++){await p.touchscreen.tap(...j);await p.waitForTimeout(90)}}else await p.mouse.dblclick(...j);await p.waitForTimeout(900);console.log('otro',JSON.stringify(await V()));
console.log('errores',err);await b.close()})();
