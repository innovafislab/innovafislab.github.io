require('./base.js')({p:'_emo-carga-condensador.html',w:1440,h:860},async({p,ev,S,w,drag,ok})=>{let s,a;
 const q=(o,x,y,z)=>ev(([o,x,y,z])=>{const A=__app;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3(x,y,z).applyMatrix4(eval(o).matrixWorld))},[o,x,y,z]),bt=i=>p.locator('.mmbtn:visible').nth(i),tx=i=>bt(i).textContent(),lcd=()=>ev(()=>__app.MET.L.s),es=(o,k,v,r)=>ev(([o,v,r])=>{const A=__app,K=A.SRC[o],t=K.an(v)*Math.PI/180;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3(r*Math.sin(t),r*Math.cos(t),.004).applyMatrix4(K.g.parent.matrixWorld))},[o,v,r]);
 await w(700);s=await S();{const l=await lcd();ok('al abrir: cargándose, cronómetro en marcha, polímetro en microamperios',s.sw===0&&s.run===1&&s.t>.2&&s.n===4&&s.c===0&&s.V===10&&/µA/.test(l)&&/^\|\s*2/.test(l),[s,l])}
 {const t0=(await S()).t;await w(1000);const t1=(await S()).t;ok('el tiempo corre a ×1',Math.abs(t1-t0-1)<.25,t1-t0)}
 ok('botones de la parte I',/4,7/.test(await tx(0))&&/32/.test(await tx(1))&&/64/.test(await tx(2))&&/Pausa/.test(await tx(3))&&/Descargar/.test(await tx(7)),await p.locator('.mmbtn:visible').allTextContents());
 await bt(3).click();await w(200);{const t0=(await S()).t;await w(500);ok('Pausa detiene todo',(await S()).t===t0,t0)}
 await bt(5).click();{const t0=(await S()).t;await w(1000);const d=(await S()).t-t0;ok('×5',d>4&&d<6,d)}await bt(6).click();{const t0=(await S()).t;await w(1000);const d=(await S()).t-t0;ok('×15',d>12&&d<18,d)}
 await bt(4).click();await bt(7).click();await w(500);s=await S();{const l=await lcd();ok('Descargar: conmutador en b, cronómetro desde cero, corriente negativa',s.sw===1&&s.run===1&&s.t<.9&&l.startsWith('-|'),[s.sw,s.t,l]);ok('el botón pasa a Cargar',/^Cargar/.test(await tx(7)),await tx(7))}
 // tocar el conmutador
 a=await q('A.SWB.gp',0,.015,.004);await p.mouse.click(...a);await w(500);s=await S();ok('tocar el conmutador carga',s.sw===0&&s.t<.9,[s.sw,s.t]);
 // cronómetro
 await p.mouse.click(...await q('A.CRO.g',.020,.016,-.022));await w(250);s=await S();ok('botón derecho del cronómetro: para',s.run===0,s.run);await p.mouse.click(...await q('A.CRO.g',-.020,.016,-.022));await w(250);s=await S();ok('el izquierdo: a cero',s.t===0,s.t);await p.mouse.click(...await q('A.CRO.g',.020,.016,-.022));await w(400);s=await S();ok('y vuelve a andar',s.run===1&&s.t>.1,s.t);await p.mouse.click(...await q('A.CRO.g',-.020,.016,-.022));await w(300);s=await S();ok('en marcha, el izquierdo congela la lectura',s.pa!==null&&s.t>s.pa,[s.pa,s.t]);await p.mouse.click(...await q('A.CRO.g',-.020,.016,-.022));
 // condensadores
 await bt(1).click();await w(400);{const l=await lcd();s=await S();ok('32 µF: con las clavijas en el aire no hay corriente',s.c===1&&s.sw===1&&s.t===0&&s.run===0&&/000|\s0/.test(l.split('|')[1]),[l,s.sw,s.t])}
 await bt(7).click();await w(1800);s=await S();{const l=await lcd();ok('Cargar pedido a medias: se hace al acabar el cambio',s.sw===0&&s.run===1&&/^\|\s*2/.test(l),[s.sw,s.t,l])}
 await bt(2).click();await w(1600);s=await S();{const u=await ev(()=>[__app.PUS[0].g.position.y,__app.MOV.every(q=>q.u===1)]);ok('64 µF: puentes puestos',s.c===2&&u[0]>.03&&u[1],u)}
 a=await ev(()=>{const A=__app;return A.scrP(new THREE.Vector3(-.0250,.0365+.046,.0095).applyMatrix4(A.CCB.W))});await p.mouse.click(...a);await w(2000);s=await S();ok('tocar el condensador de 4,7 µF lo conecta',s.c===0&&s.u[0]===0,[s.c,s.u]);
 a=await ev(()=>{const A=__app;return A.scrP(new THREE.Vector3(.027,.150,.017).applyMatrix4(A.BOT.W))});await p.mouse.click(...a);await w(2000);s=await S();ok('tocar los botes conecta uno',s.c===1,s.c);
 // partes
 await p.locator('.tab').nth(1).click();await w(1400);s=await S();ok('parte II: 1 MΩ y 32 µF',s.part===1&&s.n===1&&s.c===1&&s.V===10,s);{const t=await p.locator('.mmbtn:visible').allTextContents();ok('botones de resistencia',/1 MΩ/.test(t[0])&&/4 MΩ/.test(t[3]),t)}
 await bt(8).click();await w(500);{const l=await lcd();ok('con 1 MΩ, unos 10 µA',/^\|(1?\s*9|1 ?0)/.test(l)||parseInt(l.split('|')[1])>900,l)}await bt(2).click();await w(1400);s=await S();ok('3 MΩ',s.n===3&&s.sw===1,s.n);
 a=await ev(()=>{const A=__app;return A.scrP(new THREE.Vector3(.0250,.036+.0325,.0390).applyMatrix4(A.CRB.W))});await p.mouse.click(...a);await w(1400);s=await S();ok('tocar la cuarta resistencia incluye las cuatro',s.n===4,s.n);
 await p.locator('.tab').nth(2).click();await w(1400);s=await S();ok('parte III: 2 MΩ y 32 µF',s.part===2&&s.n===2&&s.c===1,s);
 // tensión
 await p.locator('.msl input:visible').first().evaluate(e=>{e.value=8;e.dispatchEvent(new Event('input'))});await w(200);s=await S();ok('deslizador de la tensión',s.V===8,s.V);await p.mouse.move(...await q('A.SRC.V.g',0,0,.015));await p.mouse.wheel(0,-100);await w(200);s=await S();ok('rueda en el mando: 0,1 V',s.V>8&&s.V<=8.2,s.V);await p.mouse.click(...await es('V','',6,.0205));await w(200);s=await S();ok('tocar el 6',s.V===6,s.V);await drag(await es('V','',6,.0095),await es('V','',8,.0095));await w(200);s=await S();ok('arrastrar el mando',s.V>7&&s.V<9,s.V);
 // interruptor y límite de corriente
 await p.mouse.click(...await q('A.SRC.S.g.parent',0,0,.006));await w(300);s=await S();ok('interruptor de la fuente',s.on===0,s.on);await p.mouse.click(...await q('A.SRC.S.g.parent',0,0,.006));await w(300);s=await S();ok('y otra vez',s.on===1);
 // polímetro
 await p.mouse.move(...await q('A.MET.gs',0,0,.012));await p.mouse.wheel(0,-100);await w(200);s=await S();const d1=s.d;await p.mouse.wheel(0,100);await w(200);s=await S();ok('rueda en el selector: cambia y vuelve',d1!=='DCA20µ'&&s.d==='DCA20µ',[d1,s.d]);
 {const c0=await ev(()=>__app.camState().dist),n=(await p.locator('.mmbtn:visible').count())-1;await bt(n).click();await w(1100);const c1=await ev(()=>__app.camState().dist);await bt(n).click();await w(1100);const c2=await ev(()=>__app.camState().dist);ok('el botón Polímetro acerca y devuelve la vista',c1<c0*.75&&Math.abs(c2-c0)<.02,[c0,c1,c2])}
 // vista
 {const c0=await ev(()=>__app.camState());await drag([520,690],[620,680]);const c1=await ev(()=>__app.camState());ok('arrastrar la mesa gira la vista',Math.abs(c1.az-c0.az)>.2);await p.click('#vwBtn');await w(900);const c3=await ev(()=>__app.camState());ok('vista inicial',Math.abs(c3.dist-c0.dist)<.01&&Math.abs(c3.az-c0.az)<.001,[c0.dist,c3.dist])}
 await p.click('#augBtn');await w(400);ok('naranja encendido',await p.locator('#augBtn').evaluate(e=>e.classList.contains('on')));{const v=await ev(()=>__app.COR.L.R2.q.visible!==undefined);ok('corriente dibujable',v)}await p.click('#augBtn');await w(200);
 await bt(0).click();await w(300);const g=await S();await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app);s=await S();ok('la sesión se conserva',g.part===s.part&&g.c===s.c&&g.n===s.n&&g.V===s.V&&g.vel===s.vel&&Math.abs(g.t-s.t)<.3,[g,s]);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.part===0&&s.on===1&&s.c===0&&s.n===4&&s.vel===1&&s.t<1,s);ok('botón del sonido',await p.locator('#sndBtn').isVisible());
});
