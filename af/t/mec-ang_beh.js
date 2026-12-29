require('./base.js')({p:'_mec-ang.html',w:1280,h:700},async({p,ev,S,P,w,drag,ok,toca})=>{let s;const D=()=>ev(()=>{const d=__app.D;return {e:d.e,th:d.th,pin:d.pin,yt:d.yt}}),sl=(i,v)=>p.locator('.msl input').nth(i).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v),go=()=>p.locator('.mctl .mmbtn.go').click(),YD=.197;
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
 // calibre, en el propio aparato: el hilo se quita, el portapesas queda en la mesa y el calibre va al canal
 const den=()=>p.waitForFunction(()=>__app.CM.dentro(),null,{timeout:15000}).then(()=>true).catch(()=>false),fue=()=>p.waitForFunction(()=>!__app.CM.on&&__app.D.fh===0&&__app.CM.s>=1,null,{timeout:15000}).then(()=>true).catch(()=>false);
 await p.locator('.mmbtn',{hasText:'Medir canal'}).click();ok('el calibre llega al canal',await den());ok('el hilo, quitado',await ev(()=>__app.D.fh===1));const r1=await ev(()=>__app.RG[0]*2000);await sl(0,28);await w(150);s=await S();ok('el calibre topa en el fondo del canal',Math.abs(s.q-r1)<1e-6,[s.q,r1]);
 await p.locator('.seg',{hasText:'Grande'}).click();await w(200);ok('otro canal sin salir',await den());s=await S();const r3=await ev(()=>__app.RG[2]*2000);ok('llega abierto',s.g===2&&s.q>r3+10,[s.g,s.q,r3]);await sl(0,28);await w(150);ok('y topa',Math.abs((await S()).q-r3)<1e-6);
 await p.locator('.mmbtn',{hasText:'Volver'}).click();await w(60);await go();ok('soltar mientras se recoge el calibre: espera al hilo',await ev(()=>__app.D.go===1&&__app.D.e===0));ok('vuelve al montaje',await fue());ok('y entonces suelta',await p.waitForFunction(()=>__app.D.e===1,null,{timeout:5000}).then(()=>true).catch(()=>false));
 await p.waitForFunction(()=>__app.D.e===2,null,{timeout:30000});await toca('cal');ok('tocar el calibre abre la medida',await ev(()=>__app.CM.on)&&await den());await p.locator('.calov.esc.on .x').click();await fue();
 // la balanza: el portapesas va a ella, se lee su masa y vuelve al hilo
 const pes=()=>p.waitForFunction(()=>__app.PSR.u===1&&Math.abs(__app.PSR.M.W()-__app.masa(__app.S().n)*1000)<1e-9,null,{timeout:15000}).then(()=>true).catch(()=>false),lee=()=>ev(()=>__app.BAL.D.s),cue=()=>p.waitForFunction(()=>!__app.PSR.on&&__app.PSR.u===0&&__app.PSR.M.W()===0,null,{timeout:15000}).then(()=>true).catch(()=>false),m0=n=>ev(n=>(__app.masa(n)*1000).toFixed(2).replace('.',',')+'|g',n);
 await sl(1,5);await p.locator('.mmbtn',{hasText:'Pesar'}).click();ok('el portapesas llega a la balanza',await pes());ok('la balanza da su masa, a 0,01 g',(await lee())===await m0(5),[await lee(),await m0(5)]);
 await sl(1,8);await w(600);ok('en la balanza se ponen y quitan pesas',(await pes())&&(await lee())===await m0(8),[await lee(),await m0(8)]);
 await p.locator('.mmbtn',{hasText:'Medir canal'}).click();ok('de la balanza al calibre: cuelga el portapesas y mide',await den()&&await ev(()=>!__app.PSR.on&&__app.PSR.u===0));await p.locator('.mmbtn',{hasText:'Pesar'}).click();ok('y del calibre a la balanza',await pes()&&await ev(()=>!__app.CM.on&&__app.D.fh===0));
 await p.locator('.mmbtn',{hasText:'Volver'}).click();ok('el portapesas vuelve al hilo y la balanza, a cero',await cue()&&(await lee())==='0,00|g',await lee());
 await go();await p.waitForFunction(()=>__app.D.e===1&&__app.D.th>.3,null,{timeout:15000});await p.locator('.mmbtn',{hasText:'Pesar'}).click();ok('pesar con el plato en marcha: primero lo recoge',await pes()&&await ev(()=>__app.D.th===0&&__app.D.e===0));await ev(()=>__app.soltar());ok('el disparador lo cuelga y suelta el plato',await p.waitForFunction(()=>__app.D.e===1&&__app.PSR.u===0,null,{timeout:15000}).then(()=>true).catch(()=>false));await p.waitForFunction(()=>__app.D.e===2,null,{timeout:30000});
 // rueda sobre la escena: acerca; doble clic: acerca y vuelve
 const c0=await ev(()=>__app.camState().dist);await p.mouse.move(...await P(0,.21,0));await p.mouse.wheel(0,-300);await w(200);ok('la rueda acerca',await ev(()=>__app.camState().dist)<c0);await p.click('#vwBtn');await w(900);ok('vista inicial',Math.abs(await ev(()=>__app.camState().dist)-c0)<.02);
 await p.mouse.dblclick(...await P(-.108,.13,.17));await w(1000);const c1=await ev(()=>__app.camState().dist);ok('doble clic acerca el disparador',c1<.5,c1);await p.mouse.dblclick(...await P(-.103,.14,.17));await w(1000);ok('otro doble clic vuelve',Math.abs(await ev(()=>__app.camState().dist)-c0)<.05,await ev(()=>__app.camState().dist));
 // sesión
 await sl(0,130);const g=await S();await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await p.waitForFunction(()=>window.__app);s=await S();ok('la sesión se conserva',s.f===130&&s.n===g.n&&s.g===g.g,s);
 // idioma
 await p.locator('header *',{hasText:/^EN$/}).first().click();await w(200);ok('inglés: botón',(await p.locator('.mctl .mmbtn.go').textContent()).includes('Release'),await p.locator('.mctl .mmbtn.go').textContent());ok('inglés: guía',(await p.locator('#side h2').first().textContent())==='Aim',await p.locator('#side h2').first().textContent());ok('inglés: fórmulas',await p.locator('#side .katex').count()>2,await p.locator('#side .katex').count());await p.locator('header *',{hasText:/^ES$/}).first().click();await w(200);ok('español otra vez',(await p.locator('.mctl .mmbtn.go').textContent()).includes('Soltar'));
 // sonido
 ok('altavoz encendido',await ev(()=>!__app.SNM.mudo||typeof __app.SNM.mudo==='function'?!localStorage.getItem('ifl:mudo')||localStorage.getItem('ifl:mudo')==='0':true));await p.click('#sndBtn');await w(100);const m1=await ev(()=>localStorage.getItem('ifl:mudo'));await p.click('#sndBtn');await w(100);ok('el altavoz calla y vuelve',m1==='1'&&await ev(()=>localStorage.getItem('ifl:mudo'))!=='1',m1);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.g===2&&s.n===9&&s.f===90,s);
 // código: cambia el plato y siempre igual
 const I0=await ev(()=>__app.HP.I);await p.goto('http://localhost:8790/_mec-ang.html?c=AB12');await p.waitForFunction(()=>window.__app);const I1=await ev(()=>__app.HP.I);await p.goto('http://localhost:8790/_mec-ang.html?c=AB12');await p.waitForFunction(()=>window.__app);const I2=await ev(()=>__app.HP.I);ok('el código cambia el plato y se repite',I1!==I0&&I1===I2,[I0,I1,I2]);
});
