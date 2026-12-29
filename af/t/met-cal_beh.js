// Calor latente y calor específico: se comporta como debe (P=_met-cal.html node met-cal_beh.js)
require('./base.js')({p:'_met-cal.html',w:1500,h:900},async T=>{const {p,ev,ok,w}=T,S=T.S,btn=t=>p.locator('.mmbtn',{hasText:t}).first(),seg=t=>p.locator('.mrow.segs .seg',{hasText:t}).first();
 let s=await S();ok('al abrir, conectada y midiendo',s.f===2&&s.run&&s.U===12&&s.A===2,[s.f,s.t.toFixed(0),s.Th.toFixed(2),(s.i*1000).toFixed(1)]);
 ok('la fusión ha empezado y el termómetro está cerca de 0 °C',s.i>.08&&s.i<.098&&Math.abs(s.Th)<.9,s.Th);
 await w(700);let q=await S();ok('el tiempo corre',q.t>s.t+.3);
 await seg('Pausa').click();await w(150);q=await S();await w(500);let r=await S();ok('la pausa para el tiempo',r.t===q.t&&r.i===q.i);
 await seg('×30').click();q=await S();await w(1000);r=await S();ok('×30',(r.t-q.t)>18&&(r.t-q.t)<42,r.t-q.t);await seg('×1').click();
 // tensión y límite de corriente
 await ev(()=>__app.setU(6));q=await ev(()=>[__app.D.V,__app.D.I,__app.D.cc,__app.LABF().R]);ok('6 V: la mitad de corriente',Math.abs(q[0]-6)<1e-6&&Math.abs(q[1]-6/q[3])<1e-6,q);
 await ev(()=>{__app.setU(12);__app.setA(1)});q=await ev(()=>[__app.D.V,__app.D.I,__app.D.cc]);ok('con el límite en 1 A, la tensión baja',Math.abs(q[1]-1)<1e-9&&q[0]<7.5&&q[2],q);await ev(()=>__app.setA(2));
 await p.locator('.msl input').first().evaluate(e=>{e.value=9;e.dispatchEvent(new Event('input',{bubbles:true}))});ok('el deslizador cambia la tensión',Math.abs((await S()).U-9)<.2,(await S()).U);await ev(()=>__app.setU(12));
 // porción nueva
 await btn('Nuevo hielo').click();await w(60);ok('se saca la clavija y se corta la corriente',await ev(()=>new Promise(r=>{const f=()=>{const a=__app.AN();if(!a)r(false);else if(a.k==='quita'&&a.t>.05)r(__app.D.I===0);else setTimeout(f,5)};f()})));await p.waitForFunction(()=>!__app.AN()&&__app.S().f===0,null,{timeout:20000});s=await S();ok('nuevo hielo en la balanza',s.f===0&&!s.run&&s.t===0&&s.m>=96&&s.m<=106&&Math.abs(s.i-s.m/1000)<1e-9,s.m);
 q=await ev(()=>[__app.D.I,__app.D.V]);ok('sin conectar no hay corriente, y el voltímetro mide la fuente',q[0]===0&&q[1]===12,q);
 ok('Agitar está apagado',await btn('Agitar').isDisabled());
 await btn('Echar el hielo').click();await w(300);ok('mientras cae, el botón está apagado',await btn('Echar el hielo').isDisabled());await p.waitForFunction(()=>!__app.AN(),null,{timeout:30000});s=await S();ok('el hielo está en el calorímetro',s.f===1&&s.t===0&&!s.run);
 await btn('Conectar').click();await p.waitForFunction(()=>!__app.AN(),null,{timeout:20000});await w(200);s=await S();ok('conectada: arranca el cronómetro',s.f===2&&s.run&&s.t<3,s.t);q=await ev(()=>__app.D.I);ok('pasa corriente',q>1.6&&q<1.9,q);
 // agitar
 await btn('Agitar').click();await w(500);ok('el agitador se mueve',(await ev(()=>__app.AGI.a))>.3);
 // polímetros: en otra posición no miden
 await ev(()=>{__app.S().vel=0});q=await ev(()=>{const a=__app,o=[];a.PA.set('DCV20');a.S().d1='DCV20';a.mide();o.push(a.PA.txt||a.PA.v||'');return o});await ev(()=>{const a=__app;a.PA.set('DCA10');a.S().d1='DCA10';a.mide()});
 // hasta el final
 await ev(()=>__app.avanza(1300,true));s=await S();ok('a los 22 min aún queda hielo',s.i>0,[s.i*1000,s.Tw]);await ev(()=>__app.avanza(420,true));s=await S();ok('a los 29 min ya no',s.i===0&&s.Tw>.5,s.Tw);await ev(()=>{__app.pinta(true)});
 await ev(()=>__app.avanza(270,true));s=await S();ok('unos minutos después, cerca de la temperatura ambiente',s.Tw>11&&s.Tw<30,s.Tw);
 await ev(()=>__app.avanza(9000,true));s=await S();ok('mucho después, muy caliente, pero sin hervir',s.Tw>80&&s.Tw<99,s.Tw);
 // mano: tocar las piezas
 await btn('Nuevo hielo').click();await p.waitForFunction(()=>!__app.AN()&&__app.S().f===0,null,{timeout:20000});await ev(()=>{__app.S().vel=1});await w(300);const toca=async(x,y,z)=>{const c=await T.P(x,y,z);await p.mouse.click(c.x??c[0],c.y??c[1])};
 q=await ev(()=>__app.GC.position.toArray());await toca(q[0],q[1]+.04,q[2]+.03);await w(300);ok('tocar el vaso echa el hielo',(await ev(()=>!!__app.AN())));await p.waitForFunction(()=>!__app.AN(),null,{timeout:30000});
 q=await ev(()=>__app.GP.localToWorld(new THREE.Vector3(0,0,.018)).toArray());await toca(...q);await w(200);await p.waitForFunction(()=>!__app.AN()&&__app.S().f===2,null,{timeout:20000}).catch(()=>{});ok('tocar la clavija la enchufa',(await S()).f===2);
 q=await ev(()=>__app.GR.position.toArray());await toca(q[0],.018,q[2]);await w(200);ok('tocar el cronómetro lo para',!(await S()).run);
 // la sesión se conserva
 await ev(()=>{__app.S().vel=0});s=await S();await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0);await w(400);r=await S();ok('al volver a entrar, como estaba',r.f===2&&Math.abs(r.i-s.i)<1e-4&&Math.abs(r.m-s.m)<1e-9&&r.vel===0,[r.f,r.i,s.i]);
 await p.locator('#rstBtn').click();await p.locator('#dlgYes').click();await w(400);r=await S();ok('reiniciar vuelve al principio',r.f===2&&r.vel===1&&r.t>239&&r.t<250,r.t);
 // aparatos: fuente, polímetros, balanza y cronómetro
 const K=k=>ev(k=>{__app.KEYS[k].tap({});return new Promise(r=>setTimeout(r,180))},k),lcd=o=>ev(o=>__app[o].L.s,o),bal=()=>ev(()=>__app.BAD.s);
 await ev(()=>{__app.S().vel=0});await K('red');q=await ev(()=>[__app.D.I,__app.D.V,__app.SRC.on]);ok('fuente apagada: ni corriente ni tensión',q[0]===0&&q[1]===0&&!q[2],q);await w(420);ok('y los polímetros marcan cero',/^\| 000/.test(await lcd('PA'))&&/^\| 000/.test(await lcd('PV')),[await lcd('PA'),await lcd('PV')]);await K('red');await w(420);ok('encendida otra vez',(await ev(()=>__app.D.V))===12);
 await K('pvp');ok('polímetro apagado',(await lcd('PV'))==='off');await K('pvp');await w(400);await K('pvh');q=await lcd('PV');await ev(()=>__app.setU(5));await w(450);ok('«Retener» congela la lectura',(await lcd('PV'))===q&&/H/.test(q),q);await K('pvh');await w(420);ok('y la suelta',/ (49|50)./.test(await lcd('PV')),await lcd('PV'));await ev(()=>__app.setU(12));
 await ev(()=>__app.setDial(1,'DCV2'));await w(420);ok('12 V en el alcance de 2 V: fuera de escala',/\|1   \|/.test(await lcd('PV')),await lcd('PV'));await ev(()=>__app.setDial(1,'DCV20'));
 ok('balanza: vaso vacío, descontado',(await bal())==='0,0|g',await bal());await K('blt0');ok('apagada',(await bal())==='');await K('blt0');ok('al encenderla ya no descuenta nada',(await bal())==='94,3|g',await bal());await K('blt1');ok('en onzas',(await bal())==='3,326|oz',await bal());await K('blt1');await K('blt1');await K('blt3');ok('tara',(await bal())==='0,0|g',await bal());
 await ev(()=>{const s=__app.S();s.run=true;s.t=61.5});await w(120);await K('crb0');q=await ev(()=>[__app.CRO.par,__app.S().run]);ok('parcial: la cifra se queda y el tiempo sigue',q[0]>=61.5&&q[1],q);await K('crb0');await K('crb1');ok('paro',!(await S()).run);await K('crb0');ok('cero',(await S()).t===0);await K('crb2');ok('modo: la hora',await ev(()=>__app.CRO.hora));await K('crb2');
 ok('solo tres recuadros: los polímetros se leen en la escena',await ev(()=>document.querySelectorAll('#pinL figure').length)===3);
 // el altavoz: el primer toque enciende, no apaga
 q=await ev(async()=>{const a=__app.SON,o=[a.mudo];if(a.ctx)await a.ctx.suspend();dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#sndBtn').onclick();await new Promise(r=>setTimeout(r,250));o.push(a.mudo,a.ctx&&a.ctx.state);dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#sndBtn').onclick();o.push(a.mudo);dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#sndBtn').onclick();o.push(a.mudo);return o});ok('altavoz: un toque para oír, otro para callar',!q[0]&&!q[1]&&q[2]==='running'&&q[3]===true&&q[4]===false,q);
 // la clavija y el vaso responden en cualquier momento
 await ev(()=>{const s=__app.S();s.vel=1;s.run=true});const an=()=>p.waitForFunction(()=>!__app.AN(),null,{timeout:20000});
 await K('clp');await an();await w(200);q=await ev(()=>{const a=__app,s=a.S();return [s.f,s.z,a.D.I,a.D.V,s.run,s.t]});ok('sacar la clavija a mitad: sin corriente, y el cronómetro sigue',q[0]===2&&q[1]===1&&q[2]===0&&q[3]===12&&q[4],q);
 await w(500);ok('el tiempo sigue corriendo',(await S()).t>q[5]);await ev(()=>{__app.S().vel=0});await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await p.waitForFunction(()=>window.__app&&__app.BAKE.done>0);await w(400);q=await ev(()=>[__app.S().z,__app.D.I]);ok('al volver a entrar sigue sacada',q[0]===1&&q[1]===0,q);
 await K('clp');await an();await w(200);q=await ev(()=>[__app.S().z,__app.D.I,__app.S().f]);ok('meterla otra vez: vuelve la corriente',q[0]===0&&q[1]>1.6&&q[2]===2,q);
 await K('clp');await an();await btn('Nuevo hielo').click();await an();await w(150);q=await ev(()=>[__app.S().f,__app.S().z,__app.D.I]);ok('nuevo hielo con la clavija sacada',q[0]===0&&!q[1]&&q[2]===0,q);
 await p.locator('#rstBtn').click();await p.locator('#dlgYes').click();await w(400);q=[await bal()];await ev(()=>__app.KEYS.cub.tap({}));let mx=0;for(let k=0;k<12;k++){await w(70);mx=Math.max(mx,parseFloat((await bal()).replace(',','.')))}await w(300);ok('apretar el vaso vacío: la balanza marca de más y vuelve',mx>15&&(await bal())===q[0],[mx,await bal()]);
 // doble clic en el vaso del hielo, en la balanza: se acerca, pero no lo echa
 await p.locator('#rstBtn').click();await p.locator('#dlgYes').click();await w(400);await btn('Nuevo hielo').click();await an();await w(300);{const g=await ev(()=>__app.GC.position.toArray()),c=await T.P(g[0],g[1]+.04,g[2]+.03),m0=await S();await p.mouse.dblclick(c.x??c[0],c.y??c[1],{delay:30});await w(1200);q=await S();ok('doble clic en el vaso: no echa el hielo',q.f===0&&!(await ev(()=>!!__app.AN()))&&Math.abs(q.m-m0.m)<1e-9,[q.f,q.m,m0.m]);ok('y sigue en la balanza',Math.abs((await ev(()=>__app.GC.position.y))-g[1])<1e-6);await ev(()=>document.querySelector('#vwBtn').click());await w(900)}
 // interior
 await p.locator('#augBtn').click();await w(400);q=await ev(()=>{let o=1;__app.FIE.g.traverse(c=>{if(c.material)o=c.material.opacity});return [o,__app.FIE.L.I.length]});ok('interior: fieltro transparente y sin sombra',q[0]<.2&&q[1]===0,q);await p.locator('#augBtn').click();await w(400);q=await ev(()=>{let o=0;__app.FIE.g.traverse(c=>{if(c.material)o=c.material.opacity});return [o,__app.FIE.L.I.length]});ok('y vuelve',q[0]===1&&q[1]>0,q)});
