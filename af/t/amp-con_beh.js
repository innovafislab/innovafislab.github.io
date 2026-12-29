// amp-con_beh.js: Condensador: la placa, las planchas, las teclas del polímetro y las dos medidas en la propia mesa, con el calibre y con la regla. DEDO=1: en el móvil, con el dedo
const D=!!process.env.DEDO;
require('./base.js')({p:'_amp-con.html',w:D?430:1440,h:D?860:process.env.ANCHA?680:860,touch:D},async({p,ev,S,w,drag:arr,rueda,donde,ok,cdp})=>{let s;const C=D?await cdp():null;
 const drag=async(a,b,n=8)=>{if(!D)return arr(a,b,n);const e=(t,q)=>C.send('Input.dispatchTouchEvent',{type:t,touchPoints:q?[{x:q[0],y:q[1]}]:[]});await e('touchStart',a);for(let i=1;i<=n;i++)await e('touchMove',[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);await e('touchEnd');await w(160)},
  toque=async q=>{if(D)await p.touchscreen.tap(...q);else await p.mouse.click(...q);await w(D?420:60)},
  lee=()=>ev(()=>{__app.mide();return __app.MM.L.s==='off'?'off':JSON.parse(__app.MM.L.s)}),
  fr=(u,v)=>ev(([u,v])=>{const A=__app;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3((u-125.5)/1000,(91-v)/1000,.001).applyMatrix4(A.MM.M))},[u,v]),
  sl=v=>p.locator('.msl input').first().evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),
  hasta=async(f,a,n=80)=>{for(let i=0;i<n;i++){if(await ev(f,a))return true;await w(150)}return false},
  fin=()=>hasta(()=>!__app.CM.on&&__app.CM.s>=1&&__app.PLF.k===0&&__app.PLA.every((q,i)=>q.q===(i<__app.S().n?1:0))&&Math.abs(__app.DN()-(__app.S().n?__app.PLA.slice(0,__app.S().n).reduce((a,q)=>a+q.t,0):__app.S().d))<1e-7),
  // ya se puede leer, con el calibre cerrado sobre lo que se mide
  mide=()=>hasta(()=>{const A=__app,k=A.S().m;return A.CM.dentro()&&(k>13||Math.abs(A.S().q-A.grM(k))<1e-9)});
 let l=await lee();ok('al abrir mide la capacidad residual, en nF',l.un==='nF'&&/0\.06[789]/.test(l.s),l);
 // separación: deslizador y arrastre de la placa
 await sl(.18);await w(250);s=await S();ok('deslizador: 18 cm',Math.abs(s.d-.18)<1e-9&&Math.abs((await ev(()=>__app.DN()))-.18)<1e-9,s.d);l=await lee();ok('con las placas más cerca, más capacidad',+l.s>.0705,l);
 const pla=()=>ev(()=>{const A=__app;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3(.079,.345,.10).applyMatrix4(A.MG.matrixWorld))});
 {const q=D?[45,40]:[90,25],a=await pla();await drag(a,[a[0]+q[0],a[1]+q[1]]);s=await S();ok('arrastrar la placa hacia la fija la acerca',s.d<.16&&s.d>.01,s.d);const b=await donde('mov');await drag(b,[b[0]-q[0]*4,b[1]-q[1]*4]);s=await S();ok('y no pasa del final del banco',s.d<=.36+1e-9&&s.d>.15,s.d);if(!D)await rueda('la placa',await pla(),['d'])}
 // planchas: selector, toque en la pila y toque en las puestas
 await p.locator('#ntabs .tab').nth(2).click();ok('entran dos planchas y la placa llega a tope',await fin());s=await S();l=await lee();const c2=await ev(()=>__app.solve());ok('lectura con dos planchas',s.n===2&&Math.abs(+l.s-c2.C*1e9)<.0025&&Math.abs(c2.d-.00595)<1e-9,[l,c2]);
 ok('con planchas no hay deslizador',await p.locator('.msl').first().evaluate(e=>getComputedStyle(e).visibility==='hidden'));
 {await toque(await donde('pln'));ok('un toque en la pila mete la tercera',await fin()&&(await S()).n===3);const b=await ev(()=>{const A=__app;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3(0,.1410,.06).applyMatrix4(A.PLA[1].g.matrixWorld))});await toque(b);ok('un toque en las puestas saca la última',await fin()&&(await S()).n===2,(await S()).n)}
 await p.locator('#ntabs .tab').nth(7).click();ok('las siete',await fin()&&(await S()).n===7);l=await lee();ok('lectura con las siete: 0,176 nF',Math.abs(+l.s-.1760)<.0025,l);
 // el grosor, con el calibre: las siete salen de las placas y van al canto de la mesa
 const c0=await ev(()=>__app.camState().dist);await p.click('#mG');ok('medir grosor: la plancha 1 y el calibre, en su sitio',await mide());s=await S();ok('la 1 mide 3,00 mm y siguen puestas siete',s.m===0&&Math.abs(s.q-3)<1e-9&&s.n===7,[s.m,s.q,s.n]);ok('la vista se ha acercado y se ve el nonio',(await ev(()=>__app.camState().dist))<c0*.8&&await p.locator('#pinN').isVisible());
 await p.locator('.cms .nu .tab').nth(4).click();ok('la plancha 5: 3,10 mm',await mide()&&Math.abs((await S()).q-3.1)<1e-9,(await S()).q);await p.locator('.cms .ju .tab').nth(1).click();ok('las cinco primeras juntas: 15,10 mm',await mide()&&Math.abs((await S()).q-15.1)<1e-9,(await S()).q);
 await sl(20);await w(200);ok('se abre con el deslizador',Math.abs((await S()).q-20)<.06,(await S()).q);await sl(0);await w(200);ok('y al cerrarlo hace tope en las planchas',Math.abs((await S()).q-15.1)<1e-9);
 {const a=await ev(()=>{const A=__app;A.SC.updateMatrixWorld(true);return A.scrP(new THREE.Vector3((A.S().q+4)/1000,-.020,.003).applyMatrix4(A.CMV.matrixWorld))});await drag(a,[a[0],a[1]-60]);ok('arrastrar la pata móvil abre el calibre',(await S()).q>16,(await S()).q)}
 // el lado, con la regla
 await p.click(await p.isVisible('#mL')?'#mL':'.otr');ok('medir L: la regla, sobre la plancha 1',await mide()&&(await S()).m===14);ok('se ven los dos extremos',await p.locator('#pinE').isVisible()&&!(await p.locator('#pinN').isVisible())&&!(await p.locator('.cms').isVisible()));
 {const x=await ev(()=>{const A=__app;A.SC.updateMatrixWorld(true);const I=A.RGG.matrixWorld.clone();I.invert?I.invert():I.getInverse(A.RGG.matrixWorld);const g=A.PLA[0].g.matrixWorld;return [-1,1].map(q=>{const v=new THREE.Vector3(0,0,q*.1415).applyMatrix4(g).applyMatrix4(I);return +(v.x*1000).toFixed(2)}).sort((a,b)=>a-b)});ok('los bordes, en 0 y 28,30 cm de la regla',Math.abs(x[0])<.05&&Math.abs(x[1]-283)<.05,x)}
 await sl(-5);await w(200);ok('la regla se corre 5 mm',Math.abs((await S()).rx+5)<1e-9);
 if(D)await p.locator('.calov.esc .x:not(.otr)').click();else await p.keyboard.press('Escape');ok('al cerrar, las siete vuelven entre las placas',await fin()&&(await S()).n===7);await w(800);ok('y la vista, a donde estaba',Math.abs((await ev(()=>__app.camState().dist))-c0)<.01);
 await p.click('#mG');await w(400);await p.locator('#ntabs .tab').nth(0).click();ok('elegir planchas cierra la medida: fuera todas, y la placa donde estaba',await fin()&&(await S()).n===0);
 // teclas del polímetro
 if(D)await ev(()=>{const [t,d,a,e]=__app.MM.vista();__app.view(a,e,d,t.x,t.y,t.z)});await w(200);
 await toque(await fr(47,54.9));await w(250);l=await lee();ok('tecla DCV',(await S()).bm.fn==='DCV'&&l.un==='V',l);await toque(await fr(156,71.9));await w(150);ok('SHIFT no cambia la medida',(await S()).bm.fn==='DCV');await toque(await fr(83.3,54.9));await w(250);l=await lee();ok('Ω: fuera de escala',/OL/.test(l.s),l);
 await toque(await fr(101.5,71.9));await w(250);l=await lee();ok('tecla de capacidad',(await S()).bm.fn==='CAP'&&l.un==='nF',l);await toque(await fr(119.7,71.9));await w(200);{const a=JSON.stringify(await lee()),b=JSON.stringify(await lee());ok('HOLD retiene la lectura',a===b&&/"h":1/.test(a),a)}await toque(await fr(119.7,71.9));await w(200);
 {const n=await ev(async()=>{const A=__app,T=[];for(const b of A.BODIES)if(b.g.userData&&b.g.userData.bot)T.push(1);return T.length});await toque(await fr(10.4,78.6));await w(250);ok('POWER lo apaga',(await lee())==='off'&&!(await S()).bm.on);await toque(await fr(10.4,78.6));await w(250);ok('y lo enciende',(await S()).bm.on&&(await lee()).un==='nF')}
 await p.click('#vwBtn');await w(900);
 if(!D){const a0=await ev(()=>__app.camState().dist),a=await fr(125,2);await p.mouse.dblclick(...a);await w(1000);const c1=await ev(()=>__app.camState().dist);await p.mouse.dblclick(...await fr(125,2));await w(1000);const c3=await ev(()=>__app.camState().dist);ok('doble clic en el polímetro acerca y otro devuelve',c1<a0*.7&&Math.abs(c3-a0)<.01,[a0,c1,c3])}
 // naranja, vista, sesión y reinicio
 await p.click('#augBtn');await w(300);ok('naranja: campo y cargas',await ev(()=>__app.CEL.q.visible));await p.click('#augBtn');await w(200);ok('naranja apagado',await ev(()=>!__app.CEL.q.visible));
 {const a0=await ev(()=>__app.camState());const yb=await ev(()=>innerHeight-50);await drag(D?[60,690]:[760,yb],D?[150,680]:[860,yb-10]);const c1=await ev(()=>__app.camState());ok('arrastrar la mesa gira la vista',Math.abs(c1.az-a0.az)>.2);await p.click('#vwBtn');await w(900);const c3=await ev(()=>__app.camState());ok('vista inicial',Math.abs(c3.az-a0.az)<.01&&Math.abs(c3.dist-a0.dist)<.01)}
 await p.locator('#ntabs .tab').nth(4).click();await fin();await (u=>p.goto('about:blank').then(()=>p.goto(u,{waitUntil:'load'})))(p.url());await p.waitForFunction(()=>window.__app);await w(500);s=await S();ok('al volver a entrar sigue como estaba',s.n===4&&Math.abs((await ev(()=>__app.DN()))-.0120)<1e-9,s);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(400);s=await S();ok('reinicio',s.n===0&&s.d===.36&&s.bm.fn==='CAP',s);await p.click('#sndBtn');ok('sonido quitado',await p.locator('#sndBtn').evaluate(e=>e.classList.contains('mudo')));await p.click('#sndBtn');
});
