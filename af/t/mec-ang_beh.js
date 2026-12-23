require('./base.js')({p:'_mec-ang.html',w:1280,h:700},async({p,ev,S,P,w,drag,ok})=>{let s;const D=()=>ev(()=>{const d=__app.D;return {e:d.e,th:d.th,pin:d.pin,yt:d.yt}}),sl=(i,v)=>p.locator('.msl input').nth(i).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v),go=()=>p.locator('.mctl .mmbtn.go').click(),YD=.197;
 await ev(()=>{__app.LUZ.todo=()=>{};__app.BAKE.step=()=>false}); // sin rehacer la luz, que aquí no se mira y va muy despacio sin tarjeta
 const q=await ev(()=>{const A0=Math.PI-Math.asin(__app.SC?.0:0);return null});
 // arrastrar la puerta por su caja
 const pt=await ev(()=>{const b=__app.BODIES.find(b=>b.casters.some(q=>q.userData.k==='pf')),c=new THREE.Box3().setFromObject(b.g).getCenter(new THREE.Vector3());return c.toArray()});
 let a=await P(pt[0],.262,pt[2]);await drag(a,[a[0]+60,a[1]-2]);s=await S();ok('arrastrar la puerta cambia el ángulo',Math.abs(s.f-90)>6,s.f);await sl(0,90);await w(100);ok('deslizador de la puerta',(await S()).f===90);
 // soltar y medir
 await go();await w(700);let d=await D();ok('gira',d.e===1&&d.th>.05,d);await p.waitForFunction(()=>__app.D.e===2,null,{timeout:30000});s=await S();ok('mide t y Δt',s.t>2&&s.t<4&&s.d>.1&&s.d<.5,[s.t,s.d]);
 await go();await w(300);d=await D();ok('recoge el hilo',d.e===3,d);await p.waitForFunction(()=>__app.D.e===1,null,{timeout:20000});ok('y vuelve a soltar',true);
 // cambiar de canal en marcha: vuelve al principio y sube el hilo
 await p.locator('.seg',{hasText:'Pequeño'}).click();await w(3500);d=await D();s=await S();ok('canal pequeño, recogido y a su altura',s.g===0&&d.e===0&&Math.abs(d.yt-.0120)<1e-6,[s.g,d]);
 // pesas con la rueda no; tocándolas, una más
 await sl(1,4);await w(100);ok('pesas 4',(await S()).n===4);
 // calibre
 await p.locator('.mmbtn',{hasText:'Medir canal'}).click();await w(400);ok('ventana del calibre',await ev(()=>!!__app.WIN()));const r1=await ev(()=>__app.RG[0]*2000);await sl(0,28);await w(150);s=await S();ok('el calibre topa en el fondo del canal',Math.abs(s.q-r1)<1e-6,[s.q,r1]);
 await p.locator('.mmbtn',{hasText:'Ver el montaje'}).click();await w(300);ok('volver al montaje',await ev(()=>!__app.WIN()));
 // rueda sobre la escena: acerca; doble clic: acerca y vuelve
 const c0=await ev(()=>__app.camState().dist);await p.mouse.move(...await P(0,.21,0));await p.mouse.wheel(0,-300);await w(200);ok('la rueda acerca',await ev(()=>__app.camState().dist)<c0);await p.click('#vwBtn');await w(900);ok('vista inicial',Math.abs(await ev(()=>__app.camState().dist)-c0)<.02);
 await p.mouse.dblclick(...await P(-.108,.13,.17));await w(1000);const c1=await ev(()=>__app.camState().dist);ok('doble clic acerca el disparador',c1<.5,c1);await p.mouse.dblclick(...await P(-.103,.14,.17));await w(1000);ok('otro doble clic vuelve',Math.abs(await ev(()=>__app.camState().dist)-c0)<.05,await ev(()=>__app.camState().dist));
 // sesión
 await sl(0,130);const g=await S();await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app);s=await S();ok('la sesión se conserva',s.f===130&&s.n===g.n&&s.g===g.g,s);
 // idioma
 await p.locator('header *',{hasText:/^EN$/}).first().click();await w(200);ok('inglés: botón',(await p.locator('.mctl .mmbtn.go').textContent()).includes('Release'),await p.locator('.mctl .mmbtn.go').textContent());ok('inglés: guía',(await p.locator('#side h2').first().textContent())==='Aim',await p.locator('#side h2').first().textContent());ok('inglés: fórmulas',await p.locator('#side .katex').count()>6,await p.locator('#side .katex').count());await p.locator('header *',{hasText:/^ES$/}).first().click();await w(200);ok('español otra vez',(await p.locator('.mctl .mmbtn.go').textContent()).includes('Soltar'));
 // sonido
 ok('altavoz encendido',await ev(()=>!__app.SNM.mudo||typeof __app.SNM.mudo==='function'?!localStorage.getItem('ifl:mudo')||localStorage.getItem('ifl:mudo')==='0':true));await p.click('#sndBtn');await w(100);const m1=await ev(()=>localStorage.getItem('ifl:mudo'));await p.click('#sndBtn');await w(100);ok('el altavoz calla y vuelve',m1==='1'&&await ev(()=>localStorage.getItem('ifl:mudo'))!=='1',m1);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.g===2&&s.n===9&&s.f===90,s);
 // código: cambia el plato y siempre igual
 const I0=await ev(()=>__app.HP.I);await p.goto('http://localhost:8790/_mec-ang.html?c=AB12');await p.waitForFunction(()=>window.__app);const I1=await ev(()=>__app.HP.I);await p.goto('http://localhost:8790/_mec-ang.html?c=AB12');await p.waitForFunction(()=>window.__app);const I2=await ev(()=>__app.HP.I);ok('el código cambia el plato y se repite',I1!==I0&&I1===I2,[I0,I1,I2]);
});
