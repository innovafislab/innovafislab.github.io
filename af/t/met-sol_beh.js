// Irradiación solar: se comporta como debe (P=_met-sol.html node met-sol_beh.js)
require('./base.js')({p:'_met-sol.html',w:1500,h:900},async T=>{const {p,ev,ok,w}=T,S=T.S,btn=t=>p.locator('.mmbtn',{hasText:t}).first(),xy=async(o,q)=>{const c=await ev(([o,q])=>{const g=o.split('.').reduce((a,k)=>a[k],__app),v=g.localToWorld(new THREE.Vector3(...q));const s=__app.scrP(v);return [s.x??s[0],s.y??s[1]]},[o,q]);return c},toca=async(o,q)=>{await p.mouse.click(...await xy(o,q))},Vq=()=>ev(()=>__app.D.V),Eq=()=>ev(()=>__app.D.E),L=()=>ev(()=>__app.LABF()),pan=()=>ev(()=>[__app.POL.L.s,__app.LXO.L.s]);
 let s=await S(),q,r,v;const cer=(a,b,e)=>Math.abs(a-b)<=e;
 ok('al abrir, foco encendido, 30°, 0,75 m, polímetro en 2 V y fotómetro en lux',s.on===1&&s.a===30&&s.d===.75&&s.pos==='DCV2'&&s.u==='lx'&&s.lx===1&&!s.f,s);ok('luce',await ev(()=>__app.KL())>.99);v=await Vq();ok('mide algo',v>.12&&v<.3,v);await w(900);q=await pan();ok('las dos pantallas marcan',/^\|[ 0][12]\d\d\|0\|DC\|V/.test(q[0])&&/^\s*\d{3}/.test(q[1]),q);
 // el polímetro se apaga y retiene
 {await ev(()=>__app.KEYS.polp.tap());await w(400);ok('el polímetro se apaga',(await pan())[0]==='off'&&(await S()).ep===0);await ev(()=>__app.KEYS.polp.tap());await w(500);await ev(()=>__app.KEYS.polh.tap());await w(400);const a=(await pan())[0];await ev(()=>__app.setA(80));await w(700);ok('y retiene la lectura',/\|H\|/.test(a)&&(await pan())[0]===a,[a,(await pan())[0]]);await ev(()=>{__app.KEYS.polh.tap();__app.setA(30)});await w(600)}
 // la luz oscila
 {const A=[];for(let i=0;i<12;i++){await w(260);A.push((await pan())[0])}ok('la última cifra cambia',new Set(A).size>1&&new Set(A).size<9,[...new Set(A)])}
 // deslizadores: − y +
 const mas=(n,i)=>p.locator('.msl').nth(n).locator('button').nth(i);
 {const n=await p.locator('.msl').count();ok('dos deslizadores',n===2,n)}
 // arrastrar la placa la gira; arrastrar el disco lo desliza
 await ev(()=>__app.setA(45));await w(200);let a=await xy('CELU.g',[.045,.150,.012]);q=(await S()).a;await T.drag(a,[a[0]-40,a[1]+6]);r=(await S()).a;ok('arrastrar la placa la gira',Math.abs(r-q)>4,[q,r]);
 await ev(()=>{__app.setA(30);__app.setD(.6)});await w(200);a=await xy('CAR',[.0,.003,.085]);const b=await ev(()=>{const c=__app.B2W(.8,.085);const s=__app.scrP(new THREE.Vector3(c[0],.003,c[1]));return [s.x??s[0],s.y??s[1]]});await T.drag(a,b);r=(await S()).d;ok('arrastrar el disco lo desliza y sigue al puntero',cer(r,.8,.012),r);
 await T.drag(await xy('CAR',[.0,.003,.085]),[1000,500]);r=(await S()).d;ok('no pasa del final de la regla',r<=1&&r>.95,r);await ev(()=>__app.setD(.3));await w(100);
 // la tensión: sin α y 1/d²
 const V=async(a,d)=>{await ev(([a,d])=>{__app.setA(a);__app.setD(d)},[a,d]);await w(120);return Vq()};
 const v90=await V(90,1),v30=await V(30,1),v0=await V(0,1),v7=await V(90,.7);ok('a 30°, casi la mitad que a 90°',cer((v30-v0)/(v90-v0),.5,.04),[(v30-v0)/(v90-v0)]);ok('a 0°, solo la luz de la sala',v0>.002&&v0<.009,v0);ok('a 0,7 m, 1/0,49 veces más',cer((v7-v0)/(v90-v0),1/.49,.06),(v7-v0)/(v90-v0));
 // foco
 await btn('Foco').click();await w(900);v=await Vq();ok('foco apagado: quedan unos milivoltios',v<.01&&await ev(()=>__app.KL())===0,v);r=await Eq();ok('y en el fotómetro, la luz de la sala',r>40&&r<85,r);await toca('SWI.g',[.012,.018,.004]);await w(900);ok('tocar el interruptor lo enciende',(await S()).on===1&&await ev(()=>__app.KL())>.99);
 // fotómetro
 await btn('Fotómetro').click();await w(250);ok('mientras se mueve, el botón está apagado',await btn('Fotómetro').isDisabled());await p.waitForFunction(()=>!__app.AN(),null,{timeout:20000});await w(700);r=await Eq();q=(await pan())[1];ok('sensor delante del pie: sube la lectura',(await S()).f===1&&r>1500&&/^\s*\d{4}\|lx/.test(q),[r,q]);
 await btn('Unidad').click();await w(700);r=await Eq();q=(await pan())[1];ok('en pies-candela, lux entre 10,76',cer(parseFloat(q),r/10.764,Math.max(.012*r/10.764,1)),[q,r/10.764]);await ev(()=>{const c=__app.LXO.g.position;__app.view(0,.95,.45,c.x,.02,c.z)});await w(300);await toca('LXO.T.lx.g',[0,.002,0]);await w(500);ok('la tecla lx del aparato',(await S()).u==='lx');await toca('LXO.T.ret.g',[0,.002,0]);await w(500);q=(await pan())[1];await btn('Foco').click();await w(1200);r=(await pan())[1];ok('RET. retiene la lectura',(await S()).ret===1&&q===r,[q,r]);await btn('Foco').click();await toca('LXO.T.ret.g',[0,.002,0]);await w(500);await toca('LXO.T.off.g',[0,.002,0]);await w(500);ok('apagado, no marca y la unidad no se puede cambiar',(await pan())[1]==='off'&&await btn('Unidad').isDisabled(),(await pan())[1]);await toca('LXO.T.on.g',[0,.002,0]);await w(500);ok('encendido otra vez',/lx/.test((await pan())[1]));
 await p.locator('#vwBtn').click();await w(900);await toca('LXO.S.g',[.02,.0215,.01]);await p.waitForFunction(()=>!__app.AN(),null,{timeout:20000});await w(300);ok('tocar el sensor lo quita',(await S()).f===0);
 // polímetro
 await ev(()=>__app.setPol('DCV20'));await w(600);q=(await pan())[0];ok('en 20 V, dos decimales',/^\| 0\d\d\|1\|DC\|V/.test(q),q);await ev(()=>__app.setPol('DCV2'));await w(500);
 // la rueda acerca y no mueve nada
 await ev(()=>{__app.setA(60);__app.setD(.6)});await w(200);await T.rueda('la célula',await xy('CELU.g',[0,.19,.01]),['a','d']);await T.rueda('el disco',await xy('CAR',[.0,.003,.085]),['a','d']);
 // rayos
 await p.locator('#augBtn').click();await w(900);const n=async(a,d)=>{await ev(([a,d])=>{__app.setA(a);__app.setD(d)},[a,d]);return ev(()=>__app.RAY.n)};const n9=await n(90,.5),n3=await n(30,.5),n0=await n(0,.5),nl=await n(90,1);ok('se ven los rayos',await ev(()=>__app.RAY.q.visible));ok('recoge más de frente y más cerca',n9>n3&&n3>n0&&n0===0&&n9>nl&&nl>0,[n9,n3,n0,nl]);await p.locator('#augBtn').click();await w(800);ok('y se quitan',!await ev(()=>__app.RAY.q.visible));
 // la sesión se conserva
 await ev(()=>{__app.setA(75);__app.setD(.873)});await btn('Unidad').click();await w(300);s=await S();const l0=await L();await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await w(500);r=await S();ok('al volver a entrar, como estaba',r.a===75&&r.d===.873&&r.u==='fc'&&r.on===1&&JSON.stringify(await L())===JSON.stringify(l0),r);
 await p.locator('#rstBtn').click();await p.locator('#dlgYes').click();await w(500);r=await S();ok('reiniciar vuelve al principio',r.a===30&&r.d===.75&&r.u==='lx'&&!r.f,r)});
