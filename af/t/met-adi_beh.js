require('./base.js')({p:'_met-adi.html'},async({p,ev,S,P,w,drag,rueda,ok})=>{let s,q;const wp=f=>ev(f).then(v=>P(...v)),lab=()=>ev(()=>{const L=__app.LAB();return [L.p0,L.d,L.m,L.V]});
 s=await S();ok('al abrir: la bomba empuja, el contador cuenta y el cronómetro está a cero',s.u===.45&&!s.run&&s.t===0,s);const y=[];for(let i=0;i<30;i++){y.push(await ev(()=>__app.OS.y));await w(35)}ok('el cilindro oscila',Math.max(...y)-Math.min(...y)>.03,[Math.min(...y),Math.max(...y)]);const n0=(await S()).n;await w(3000);ok('el contador suma solo',(await S()).n>n0,[n0,(await S()).n]);
 const B=t=>p.locator('.mmbtn',{hasText:t}).first();await B('Empezar').click();await w(200);s=await S();ok('«Empezar» pone todo a cero y arranca el cronómetro',s.run&&s.n<3&&s.t<.6,s);await w(2500);s=await S();ok('cuenta una vez por oscilación',Math.abs(s.t/s.n-.355)<.05&&s.n>4,[s.n,s.t]);await B('Parar').click();await w(200);const a=await S();await w(700);s=await S();ok('«Parar» deja quieto el tiempo',!s.run&&s.t===a.t&&s.t>2,[a.t,s.t]);
 // cronómetro de la mesa
 q=await wp(()=>{const g=__app.GCR.position;return [g.x,.022,g.z]});await p.mouse.click(...q);await w(200);ok('tocar el cronómetro lo arranca',(await S()).run,null);await p.mouse.click(...q);await w(250);ok('y al tocarlo otra vez se para',!(await S()).run,null);
 // válvula: con el deslizador y girando el tornillo
 const sl=async v=>p.locator('.msl input').first().evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v);await sl(.62);await w(150);ok('deslizador de la válvula',Math.abs((await S()).u-.62)<1e-6,(await S()).u);
 await ev(()=>{const o=__app.GB.position;__app.view(-.1,.25,.34,o.x,.03,o.z+.12)});await w(200);q=await ev(()=>{let k=null;__app.GB.traverse(o=>{if(o.userData&&o.userData.k==='val'&&o.isMesh&&o.userData.pick)k=o});const v=k.getWorldPosition(new THREE.Vector3());return __app.scrP(v)});const u0=(await S()).u;await p.mouse.move(q[0]+9,q[1]);await p.mouse.down();for(let i=1;i<=24;i++)await p.mouse.move(q[0]+9*Math.cos(i*.13),q[1]+9*Math.sin(i*.13));await p.mouse.up();await w(150);s=await S();ok('girar el tornillo mueve la válvula',Math.abs(s.u-u0)>.05,[u0,s.u]);
 await p.click('#vwBtn');await w(900);
 // calibre
 q=await wp(()=>{const L=__app.LAY.S.k;return [L[0],.004,L[1]]});await p.mouse.click(...q);await w(300);ok('tocar el calibre abre la medida',await ev(()=>__app.MED.on),q);ok('con la ventana abierta no se cronometra',await p.locator('button',{hasText:'Empezar'}).first().isDisabled(),null);
 const c=await ev(()=>{const r=document.querySelector('.cw .zi').getBoundingClientRect(),L=__app.LAB(),h=__app.V.px(__app.S().q-L.d/2+22,33),g=__app.V.geo();return {x:r.left+h[0],y:r.top+h[1],k:g.k}});await drag([c.x,c.y],[c.x-18*c.k,c.y]);s=await S();const L=await lab();ok('el calibre se para al tocar el cilindro',Math.abs(s.q-L[1])<1e-9,[s.q,L[1]]);
 await p.goBack();await w(300);ok('atrás cierra la ventana',await ev(()=>!__app.MED.on));
 // vista del aire
 await p.click('#augBtn');await w(300);ok('el botón naranja enseña el aire',await ev(()=>{let v=0;__app.SC.traverse(o=>{if(o.visible&&o.material&&o.material.uniforms&&o.material.uniforms.uD)v++});return v>0}));await p.click('#augBtn');
 // rueda
 await rueda('el matraz',await P(.02,.07,.05),['u','q']);await rueda('la válvula',await ev(()=>{const o=__app.GB.position;return __app.scrP(new THREE.Vector3(o.x,.03,o.z+.13))}),['u']);
 // sesión, reinicio y Termodinámica
 const b=await S(),l=await lab();await ev(()=>{const g=__app.R3.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))});await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app);s=await S();ok('sesión: vuelve el mismo montaje, con la válvula y el calibre como estaban',Math.abs(s.u-b.u)<1e-4&&Math.abs(s.q-b.q)<1e-3&&JSON.stringify(await lab())===JSON.stringify(l),[s,b]);
 await p.click('#rstBtn');await p.click('#dlgYes');await w(400);s=await S();ok('reinicio',s.u===.45&&!s.run&&s.t===0,s);
 await p.goto('http://localhost:8790/_met-adi.html?lab=termo',{waitUntil:'load'});await p.waitForFunction(()=>window.__app);q=await ev(()=>[document.body.dataset.lab,[...document.querySelectorAll('a')].map(a=>a.getAttribute('href')).filter(h=>/laboratorios/.test(h||''))]);ok('desde Termodinámica, la flecha vuelve a Termodinámica',q[0]==='termo'&&q[1].some(h=>/#termo$/.test(h)),q);
});
