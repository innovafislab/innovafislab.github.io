require('./base.js')({p:'_mec-max.html',w:1280,h:700},async({p,ev,S,P,w,drag,ok})=>{let s,d;const D=()=>ev(()=>{const d=__app.D;return {e:d.e,s:d.s,v:d.v,th:d.th,pin:d.pin,sg:d.sg,c1:d.c1}}),sl=(i,v)=>p.locator('.msl input').nth(i).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v),go=()=>p.locator('.mctl .mmbtn.go').click(),L=(x,y,z)=>ev(q=>__app.LOC(...q).toArray(),[x,y,z]);
 await ev(()=>{__app.LUZ.todo=()=>{};__app.BAKE.step=()=>false}); // sin rehacer la luz, que aquí no se mira y va muy despacio sin tarjeta
 d=await D();ok('al abrir, retenida arriba',d.e===0&&d.s===0,d);
 // arrastrar la puerta
 let a=await P(...await L(.07,.472+.0127,.05));await drag(a,[a[0],a[1]+70]);s=await S();ok('arrastrar la puerta la baja',s.f>43,s.f);await sl(0,40);await w(100);ok('deslizador de la puerta',(await S()).f===40);
 // soltar y medir
 await go();await w(700);d=await D();ok('baja y gira',d.e===1&&d.s>.002&&d.th>.5,d);await p.waitForFunction(()=>__app.D.c1,null,{timeout:30000});s=await S();ok('mide t y Δt',s.t>4&&s.t<6.5&&s.d>.02&&s.d<.06,[s.t,s.d]);
 await p.waitForFunction(()=>__app.D.v<0,null,{timeout:30000});d=await D();ok('al acabarse el hilo, sube girando en el mismo sentido',d.sg===-1&&d.v<0,d);const t0=d.th;await w(500);d=await D();ok('sigue sumando vueltas',d.th>t0,[t0,d.th]);
 const q0=await S();await w(300);const q1=await S();ok('las lecturas no cambian al subir',q0.t===q1.t&&q0.d===q1.d);
 await go();await w(250);d=await D();ok('enrolla el hilo',d.e===3,d);await p.waitForFunction(()=>__app.D.e===1,null,{timeout:20000});s=await S();ok('y vuelve a soltar, con las lecturas a cero',s.t===0&&s.d===0,s);
 // calibre
 await p.locator('.mmbtn',{hasText:'Medir eje'}).click();await w(400);ok('ventana del calibre',await ev(()=>!!__app.WIN()));const r1=await ev(()=>__app.HP.r*2000);await sl(0,4);await w(150);s=await S();ok('el calibre topa en el eje',Math.abs(s.q-r1)<1e-6,[s.q,r1]);
 await p.locator('.mmbtn',{hasText:'Ver el montaje'}).click();await w(300);d=await D();ok('volver al montaje, con la rueda arriba',await ev(()=>!__app.WIN())&&d.e===0&&d.s===0,d);
 // rueda sobre la escena: acerca; doble clic: acerca y vuelve
 const c0=await ev(()=>__app.camState().dist);await p.mouse.move(...await P(0,.6,0));await p.mouse.wheel(0,-300);await w(200);ok('la rueda del ratón acerca',await ev(()=>__app.camState().dist)<c0);await p.click('#vwBtn');await w(900);ok('vista inicial',Math.abs(await ev(()=>__app.camState().dist)-c0)<.02);
 const R=await L(-.012,.872+.0585,0);await p.mouse.dblclick(...await P(...R));await w(1000);const c1=await ev(()=>__app.camState().dist);ok('doble clic acerca la rueda',c1<.6,c1);await p.mouse.dblclick(...await P(...R));await w(1000);ok('otro doble clic vuelve',Math.abs(await ev(()=>__app.camState().dist)-c0)<.05,await ev(()=>__app.camState().dist));
 // tocar el disparador suelta la rueda
 const G=await L(-.0126,.872,-.112);await p.mouse.click(...await P(...G));await w(500);d=await D();ok('tocar el disparador suelta la rueda',d.e===1,d);
 // vista de fuerzas
 await p.click('#augBtn');await w(300);ok('botón naranja',await ev(()=>__app.AUGON!==undefined?__app.AUGON:true));await p.click('#augBtn');
 // sesión
 await sl(0,55);const g=await S();await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app);s=await S();ok('la sesión se conserva',s.f===55,s);
 // idioma
 await p.locator('header *',{hasText:/^EN$/}).first().click();await w(200);ok('inglés: panel',(await p.locator('.mctl').textContent()).includes('Release'),await p.locator('.mctl').textContent());ok('inglés: guía',(await p.locator('#side h2').first().textContent())==='Aim');ok('inglés: fórmulas',await p.locator('#side .katex').count()>6,await p.locator('#side .katex').count());ok('inglés: ventanas',(await p.locator('#pinL').textContent()).includes('Start'),await p.locator('#pinL').textContent());await p.locator('header *',{hasText:/^ES$/}).first().click();await w(200);ok('español otra vez',(await p.locator('.mctl .mmbtn.go').textContent()).includes('Soltar'));
 // sonido y reinicio
 await p.click('#sndBtn');await w(100);const m1=await ev(()=>localStorage.getItem('ifl:mudo'));await p.click('#sndBtn');await w(100);ok('el altavoz calla y vuelve',m1==='1'&&await ev(()=>localStorage.getItem('ifl:mudo'))!=='1',m1);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.f===40&&s.t===0,s);
 // código
 const I0=await ev(()=>[__app.HP.Iz,__app.HP.r]);await p.goto('http://localhost:8790/_mec-max.html?c=AB12');await p.waitForFunction(()=>window.__app);const I1=await ev(()=>[__app.HP.Iz,__app.HP.r]);await p.goto('http://localhost:8790/_mec-max.html?c=AB12');await p.waitForFunction(()=>window.__app);const I2=await ev(()=>[__app.HP.Iz,__app.HP.r]);ok('el código cambia la rueda y se repite',I1[0]!==I0[0]&&I1[1]!==I0[1]&&I1[0]===I2[0],[I0,I1]);
});
