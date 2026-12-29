// Convección térmica: se comporta como debe (P=_met-con.html node met-con_beh.js)
require('./base.js')({p:'_met-con.html',w:1500,h:900},async T=>{const {p,ev,ok,w}=T,S=T.S,btn=t=>p.locator('.mmbtn',{hasText:t}).first(),seg=t=>p.locator('.seg',{hasText:t}).first(),pan=()=>ev(()=>__app.CON.L.s),D=()=>ev(()=>Object.assign({},__app.D)),
 xy=async(o,q)=>ev(([o,q])=>{const g=o.split('.').reduce((a,k)=>a[k],__app),v=g.localToWorld(new THREE.Vector3(...q)),s=__app.scrP(v);return [s.x??s[0],s.y??s[1]]},[o,q]),F=async(x,y,z)=>ev(([x,y,z])=>{const v=new THREE.Vector3(x/1000,y/1000,z||0).applyMatrix4(new THREE.Matrix4().multiplyMatrices(__app.CON.W,__app.CON.F)),s=__app.scrP(v);return [s.x??s[0],s.y??s[1]]},[x,y,z]);
 let s=await S(),q,r,a,b;const cer=(a,b,e)=>Math.abs(a-b)<=e;
 ok('al abrir: 3 W, todo encendido, sin ventilador y a ×1',s.P===3&&s.he===1&&s.on===1&&s.v===0&&s.vel===1&&s.t>=2700,s);await w(1200);q=await pan();ok('la pantalla da las cuatro lecturas y el tiempo',/^2\d,\d\|4\d,\d\|(3,0\d|2,9\d)\|0,1\d\|45:0\d$/.test(q),q);
 a=s.T[0];await ev(()=>{for(let i=0;i<1200;i++)__app.fisica(.5)});s=await S();ok('la placa ya estaba estable',cer(a,s.T[0],.06),[a,s.T[0]]);
 {const A=[];for(let i=0;i<14;i++){await w(260);A.push(await pan())}ok('la última cifra tiembla un poco',new Set(A).size>2,[...new Set(A)])}
 // deslizadores
 const mas=(n,i)=>p.locator('.msl').nth(n).locator('button').nth(i);ok('dos deslizadores',await p.locator('.msl').count()===2);
 await mas(0,1).click();s=await S();ok('+ del calefactor: 0,05 W',cer(s.P,3.05,1e-9),s.P);await mas(0,0).click();await mas(1,1).click();s=await S();ok('+ del ventilador: 0,1',cer(s.v,.1,1e-9)&&cer(s.P,3,1e-9),[s.v,s.P]);await mas(1,0).click();
 // mandos: arrastrar, rueda y pinchar un número de la escala
 await ev(()=>__app.view(.10,.22,.56,-.27,.09,.06));await w(500);q=await F(-98,35.5,.012);
 {const c=q,R=26,at=g=>[c[0]+R*Math.sin(g),c[1]-R*Math.cos(g)];await p.mouse.move(...at(-1.6));await p.mouse.down();for(let i=1;i<=12;i++)await p.mouse.move(...at(-1.6+i*.1));await p.mouse.up();s=await S();ok('arrastrar el mando del calefactor lo gira',s.P>4.5&&s.P<10,s.P)}
 await ev(()=>__app.setP(3));{const d0=await ev(()=>__app.camState().dist);await p.mouse.move(...q);await p.mouse.wheel(0,-200);await w(400);s=await S();ok('la rueda encima de un mando acerca la vista y no lo mueve',s.P===3&&await ev(()=>__app.camState().dist)<d0,s.P);await ev(()=>__app.view(.10,.22,.56,-.27,.09,.06));await w(400)}
 {const g=(-135+13.5*10)*Math.PI/180;q=await F(-98+20*Math.sin(g),35.5+20*Math.cos(g),0);await p.mouse.click(...q);await w(500);s=await S();ok('pinchar en el 10 de la escala lleva el mando a 10 W',cer(s.P,10,.6),s.P)}
 {const g=(-135+27*4)*Math.PI/180;q=await F(-12+20*Math.sin(g),35.5+20*Math.cos(g),0);await p.mouse.click(...q);await w(500);s=await S();ok('y en el 4 de la otra, el del ventilador a 4',cer(s.v,4,.6),s.v)}
 // interruptor
 q=await F(-55,35.5,.006);await p.mouse.click(...q);await w(1600);s=await S();ok('el interruptor apaga el calefactor',s.he===0&&/\|0,00\|/.test(await pan()),await pan());await w(500);await btn('Calefactor').click();s=await S();ok('y el botón lo enciende',s.he===1);
 // rueda fuera de los mandos: acerca
 await ev(()=>{__app.setP(3);__app.setV(0)});q=await F(98,62,0);await T.rueda('el panel',q,['P','v']);
 // doble clic acerca y otro vuelve
 await p.locator('button',{hasText:'Vista inicial'}).click();await w(900);r=await ev(()=>__app.camState());q=await xy('TOR',[0,.33,-.03]);await p.mouse.dblclick(...q);await w(1100);a=await ev(()=>__app.camState());ok('doble clic en la placa acerca',a.dist<r.dist*.7,[r.dist,a.dist]);await p.mouse.dblclick(...await xy('TOR',[0,.33,-.03]));await w(1100);a=await ev(()=>__app.camState());ok('otro doble clic vuelve',cer(a.dist,r.dist,.02),[r.dist,a.dist]);
 // pulsador del tiempo, el de la unidad y el del panel
 q=await F(35,33,.006);await p.mouse.click(...q);await w(600);s=await S();ok('el botón verde pone el tiempo a cero y sigue contando',s.t<2.5&&s.t>0,s.t);await w(1500);q=await pan();ok('y se ve en la pantalla',/\|00:0[1-4]$/.test(q),q);await ev(()=>{__app.S().t=500});await btn('Tiempo a 0').click();await w(200);s=await S();ok('el del panel hace lo mismo',s.t<1,s.t);
 // tecla de red
 q=await F(-138,33,.006);await p.mouse.click(...q);await w(700);s=await S();a=await D();ok('la tecla de red apaga la unidad: ni calienta ni se ve nada en la pantalla',s.on===0&&a.P===0&&await pan()==='off',[s.on,a.P,await pan()]);await p.mouse.click(...q);await w(700);s=await S();a=await D();ok('y la vuelve a encender, con el tiempo desde cero',s.on===1&&a.P>2.9&&s.t<2,[s.on,a.P,s.t]);
 // tiempo
 await seg('Pausa').click();await w(200);a=await S();await w(900);b=await S();ok('en pausa no pasa nada',a.t===b.t&&a.T[0]===b.T[0]);q=await pan();await w(1100);ok('ni cambia la pantalla',q===await pan(),q);await seg('×60').click();a=await S();const t0=Date.now();await w(2000);b=await S();const e=(Date.now()-t0)/1000;ok('×60',b.t-a.t>60*e*.45&&b.t-a.t<60*e*1.15,[b.t-a.t,e]);await seg('×1').click();
 await ev(()=>{__app.S().t=3725});await w(700);q=await pan();ok('pasada la hora, el tiempo da horas, minutos y segundos',/\|1:02:0\d$/.test(q),q);
 // ventilador
 await ev(()=>{__app.setP(8);__app.setV(7.2)});await w(2500);q=await D();ok('el ventilador mueve el aire a unos 3 m/s',q.vf>2.7&&q.vf<3.3,q.vf);ok('el rotor gira',(await ev(()=>__app.FX().WF))===1);ok('con viento h es mayor',q.h>17&&q.h<26,q.h);await ev(()=>{__app.setV(0)});await w(5200);ok('y se para',(await ev(()=>__app.FX().WF))===0);
 // corte térmico
 await ev(()=>{__app.setP(20);__app.S().vel=0;for(let i=0;i<14000&&!__app.S().c;i++)__app.fisica(.5)});s=await S();ok('a 95 °C salta el corte térmico',s.c===1&&cer(s.T[0],95,.3),s.T);await ev(()=>{for(let i=0;i<20;i++)__app.fisica(.5)});q=await D();ok('y el calefactor deja de dar potencia',q.P===0,q.P);await ev(()=>{for(let i=0;i<14000&&__app.S().c;i++)__app.fisica(.5)});s=await S();ok('por debajo de 80 °C vuelve a encenderse',s.c===0&&cer(s.T[0],80,.3),s.T);
 // aire visible
 await ev(()=>{__app.setP(4);__app.S().vel=1;__app.setAug(true)});await w(900);ok('se ve el aire',await ev(()=>__app.AIR.q.visible&&__app.AIR.m.uniforms.uA.value===1));await ev(()=>__app.setAug(false));await w(700);ok('y se quita',!(await ev(()=>__app.AIR.q.visible)));
 // sesión
 await ev(()=>{__app.setP(6.35);__app.setV(4.4)});await w(700);a=await S();const la=await ev(()=>__app.LABF());await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await w(600);b=await S();ok('al volver, todo sigue como estaba',b.P===a.P&&b.v===a.v&&cer(b.T[0],a.T[0],1)&&Math.abs(b.t-a.t)<8,[a,b]);ok('y es el mismo montaje',JSON.stringify(la)===JSON.stringify(await ev(()=>__app.LABF())));
 await p.locator('#rstBtn').click();await w(200);await p.locator('#dlgYes,#dlgSi').first().click();await w(500);s=await S();ok('reiniciar vuelve al principio',s.P===3&&s.v===0&&s.vel===1&&s.he===1&&s.on===1,s)});
