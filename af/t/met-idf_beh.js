// Curvas IDF: se comporta como debe (P=_met-idf.html node met-idf_beh.js)
require('./base.js')({p:'_met-idf.html',w:1500,h:900},async T=>{const {p,ev,ok,w}=T,S=T.S,btn=t=>p.locator('.mmbtn',{hasText:t}).first(),seg=t=>p.locator('.seg',{hasText:t}).first(),pan=()=>ev(()=>__app.BOM.L.s),
 xy=async(o,q)=>ev(([o,q])=>{const g=o.split('.').reduce((a,k)=>a[k],__app),v=g.localToWorld(new THREE.Vector3(...q)),s=__app.scrP(v);return [s.x??s[0],s.y??s[1]]},[o,q]),BO=await ev(()=>({T:__app.BO.T,t:__app.BO.t,B:__app.BO.B,on:__app.BO.on,lcd:__app.BO.lcd})),cerca=()=>ev(()=>{const a=__app.vMan(),t=a[0];__app.view(a[2],a[3],a[1],t.x,t.y,t.z)}),F=async(x,y,z)=>ev(([x,y,z])=>{const v=new THREE.Vector3(x/1000,y/1000,z||0).applyMatrix4(new THREE.Matrix4().multiplyMatrices(__app.BOM.W,__app.BOM.F)),s=__app.scrP(v);return [s.x??s[0],s.y??s[1]]},[x,y,z]);
 let s=await S(),q,a,b,r;const cer=(a,b,e)=>Math.abs(a-b)<=e,num=t=>+t.replace(',','.');
 ok('al abrir: 15 años, 30 min, lloviendo desde hace 12 min, a ×1',s.T===3&&s.d===30&&s.f===1&&s.vel===1&&s.s>=720&&s.s<726,s);q=await pan();ok('la pantalla da las cuatro lecturas',/^15\|30\|12:0\d\|2[01],\d$/.test(q),q);
 {const I=await ev(()=>__app.iIDF(3,30));ok('la lluvia que lleva corresponde a la curva',cer(num(q.split('|')[3]),I*.2,.7),[q,I*.2])}
 ok('el botón dice «Parar»',await btn('Parar').count()===1);
 // el reloj y las gotas
 a=await S();const t0=Date.now();await w(3000);b=await S();{const e=(Date.now()-t0)/1000;ok('a ×1, el reloj va a su paso',cer(b.s-a.s,e,.5),[b.s-a.s,e])}ok('caen gotas',await ev(()=>__app.SO().go)>8,await ev(()=>__app.SO().go));
 // un vuelco: 0,2 mm
 await ev(()=>{__app.S().vel=0;__app.S().m=3.99});a=await pan();const n0=(await S()).n;await ev(()=>{__app.S().vel=1;__app.inv()});await w(700);b=await S();ok('cada vuelco suma 0,2 mm',b.n===n0+1&&cer(num((await pan()).split('|')[3])-num(a.split('|')[3]),.2,1e-6),[a,await pan()]);await w(400);ok('y el balancín cambia de lado',cer(await ev(()=>__app.PS()),b.l*await ev(()=>__app.LU.TH),1e-6),[await ev(()=>__app.PS()),b.l]);ok('el agua sale por su desagüe y cae al vaso',await ev(()=>__app.SO().vu)>0);await w(700);ok('se oye caer en el vaso',await ev(()=>__app.SO().ch)>0,await ev(()=>__app.SO().ch));
 // deslizadores: mover uno para la lluvia, y no borra lo medido
 const mas=(n,i)=>p.locator('.msl').nth(n).locator('button').nth(i);ok('dos deslizadores',await p.locator('.msl').count()===2);a=await pan();await mas(0,1).click();s=await S();ok('+ del retorno: el siguiente, 50 años',s.T===4&&(await pan()).startsWith('50|'),await pan());ok('al cambiarlo, la lluvia se para',s.f===2&&await btn('Empezar').count()===1,s.f);ok('pero P y el tiempo siguen en la pantalla',(await pan()).split('|')[3]===a.split('|')[3],[a,await pan()]);
 b=await S();await w(900);s=await S();ok('parada, no pasa el tiempo ni llueve',s.s===b.s&&s.n===b.n);await mas(1,0).click();s=await S();ok('− de la duración: 29 min',s.d===29,s.d);
 // empezar
 await btn('Empezar').click();await w(300);s=await S();ok('«Empezar» pone a cero el tiempo y la lluvia, y llueve',s.f===1&&s.s<1.5&&s.n<=1,s);
 // mandos: arrastrar, rueda y pinchar en su escala
 await cerca();await w(500);q=await F(...BO.T,.012);
 {const R=26,at=g=>[q[0]+R*Math.sin(g),q[1]-R*Math.cos(g)];await p.mouse.move(...at(1.3));await p.mouse.down();for(let i=1;i<=14;i++)await p.mouse.move(...at(1.3-i*.12));await p.mouse.up();s=await S();ok('arrastrar el mando del retorno lo gira a saltos',s.T<4&&Number.isInteger(s.T),s.T)}
 {const d0=await ev(()=>__app.camState().dist),T0=(await S()).T;await p.mouse.move(...q);await p.mouse.wheel(0,-200);await w(400);s=await S();ok('la rueda encima de un mando acerca la vista y no lo mueve',s.T===T0&&await ev(()=>__app.camState().dist)<d0,s.T);await cerca();await w(400)}
 for(const [i,n] of[[0,'1'],[2,'5'],[5,'100']]){const g=(-125+50*i)*Math.PI/180;q=await F(BO.T[0]+20.4*Math.sin(g),BO.T[1]+20.2*Math.cos(g),0);await p.mouse.click(...q);await w(400);s=await S();ok('pinchar en el '+n+' de la escala lo lleva a '+n,s.T===i,s.T)}
 {const g=(-135+4.5*40)*Math.PI/180;q=await F(BO.t[0]+20.4*Math.sin(g),BO.t[1]+20.2*Math.cos(g),0);await p.mouse.click(...q);await w(400);s=await S();ok('y en el 40 de la otra, la duración a 40',cer(s.d,40,2),s.d)}
 // pulsador
 a=(await S()).f;q=await F(...BO.B,.006);await p.mouse.click(...q);await w(700);s=await S();ok('el pulsador verde empieza',a===2&&s.f===1,[a,s.f]);await p.mouse.click(...q);await w(700);s=await S();ok('y para',s.f===2);
 // tecla de red
 {await ev(()=>__app.marcha());await w(300);const c=await F(...BO.on,.006);await p.mouse.click(...c);await w(700);s=await S();ok('la tecla de red lo apaga: ni llueve ni hay nada en la pantalla',s.on===0&&s.f===0&&await pan()==='off'&&await ev(()=>__app.D.q)===0,[s.on,s.f,await pan()]);await p.mouse.click(...q);await w(500);s=await S();ok('apagado, el pulsador se hunde y no hace nada',s.f===0&&s.on===0);await p.mouse.click(...c);await w(700);s=await S();ok('al encenderlo, el tiempo y la lluvia están a cero',s.on===1&&/\|00:00\|0,0$/.test(await pan()),await pan())}
 // rueda fuera de los mandos
 q=await F(...BO.lcd,0);await T.rueda('la pantalla',q,['T','d']);
 // doble clic: el pluviómetro, la lámina, la bomba y el vaso
 for(const [n,o,v] of[['el pluviómetro','TOR',[0,.30,.0826]],['la lámina','GLA',[0,.05,0]],['el vaso','TOR',[.02,.10,.0650]],['el cabezal','TOR',[0,.508,.0745]]]){await p.locator('button',{hasText:'Vista inicial'}).click();await w(900);r=await ev(()=>__app.camState());await p.mouse.dblclick(...await xy(o,v));await w(1100);a=await ev(()=>__app.camState());const c=a.dist<r.dist*.75;await p.mouse.dblclick(...await xy(o,v));await w(1100);b=await ev(()=>__app.camState());ok('doble clic en '+n+' acerca, y otro vuelve',c&&cer(b.dist,r.dist,.02),[r.dist,a.dist,b.dist])}
 await btn('Lámina').click();await w(1100);a=await ev(()=>__app.camState());ok('«Lámina» la pone de frente',a.dist<r.dist*.75,[r.dist,a.dist]);await btn('Lámina').click();await w(1100);b=await ev(()=>__app.camState());ok('y otra vez, vuelve',cer(b.dist,r.dist,.02),[r.dist,b.dist]);
 // pausa y velocidades
 await ev(()=>{__app.setT(2);__app.setD(20)});await btn('Empezar').click();await seg('Pausa').click();await w(200);a=await S();await w(900);b=await S();ok('en pausa no pasa nada',a.s===b.s&&a.n===b.n);for(const v of[10,60]){await seg('×'+v).click();a=await S();const t=Date.now();await w(2000);b=await S();const e=(Date.now()-t)/1000;ok('×'+v,b.s-a.s>v*e*.6&&b.s-a.s<v*e*1.15,[b.s-a.s,e])}
 // fin del episodio
 await p.waitForFunction(()=>__app.S().f===2,null,{timeout:60000});s=await S();q=await pan();ok('al llegar a su duración, se para sola en 20:00',s.s===1200&&/^5\|20\|20:00\|/.test(q),q);{const I=await ev(()=>__app.iIDF(2,20));ok('y P es la de la curva, salvo lo que fluctúa la lluvia',cer(num(q.split('|')[3])/(I/3),1,.05),[q,I/3])}ok('el botón vuelve a decir «Empezar»',await btn('Empezar').count()===1);await seg('×1').click();
 // duración máxima y mínima
 await ev(()=>__app.setD(500));s=await S();a=s.d;await ev(()=>__app.setD(0));s=await S();ok('la duración va de 5 a 60 min',a===60&&s.d===5,[a,s.d]);
 // interior
 await ev(()=>{__app.setT(5);__app.setD(10)});await btn('Empezar').click();await ev(()=>__app.setAug(true));await w(900);ok('se ve el interior: el hilo y el agua de la cazoleta',await ev(()=>__app.HIL.visible)&&await ev(()=>__app.PLU.S1.g.visible&&!__app.PLU.S0.g.visible));await ev(()=>__app.setAug(false));await w(700);ok('y se quita',!(await ev(()=>__app.HIL.visible))&&await ev(()=>__app.PLU.S0.g.visible&&!__app.PLU.S1.g.visible));
 // sesión
 await ev(()=>{__app.setT(1);__app.setD(45)});await btn('Empezar').click();await w(900);a=await S();const la=await ev(()=>__app.LABF());await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await w(600);b=await S();ok('al volver, todo sigue como estaba',b.T===a.T&&b.d===a.d&&b.f===a.f&&cer(b.s,a.s,8),[a,b]);ok('y es el mismo montaje',JSON.stringify(la)===JSON.stringify(await ev(()=>__app.LABF())));
 await p.locator('#rstBtn').click();await w(200);await p.locator('#dlgYes,#dlgSi').first().click();await w(500);s=await S();ok('reiniciar vuelve al principio',s.T===3&&s.d===30&&s.f===1&&s.vel===1&&cer(s.s,721,4),s)});
