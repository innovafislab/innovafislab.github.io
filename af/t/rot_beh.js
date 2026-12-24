require('./base.js')({p:'_rot.html'},async({p,ev,S,P,w,drag,ok,rueda})=>{let s;
 const kn=()=>ev(()=>{const g=__app.KEYS&&null;const o=__app.HL&&0;const v=__app.KN().getWorldPosition(new THREE.Vector3());const q=a=>{const u=new THREE.Vector3(.008*Math.sin(a),.008*Math.cos(a),.010);return __app.scrP(__app.KN().localToWorld(u))};return {c:__app.scrP(v),a:[q(0),q(Math.PI/2),q(-Math.PI/2)]}});
 await ev(()=>{const v=__app.KN().getWorldPosition(new THREE.Vector3());__app.view(-.2,.25,.35,v.x,v.y,v.z)});await w(300);let k=await kn();s=await S();const v0=s.v;
 await rueda('el mando V',k.a[0],'v');s=await S();
 const v1=s.v;await p.mouse.move(...k.a[0]);await p.mouse.down();for(let i=1;i<=9;i++){const a=i*10*Math.PI/180;const q=await ev(a=>{const u=new THREE.Vector3(.008*Math.sin(a),.008*Math.cos(a),.010);return __app.scrP(__app.KN().localToWorld(u))},a);await p.mouse.move(...q)}await p.mouse.up();s=await S();ok('arrastrar el mando un cuarto de vuelta: +3,90 V (o el tope)',Math.abs(Math.min(12,v1+3.9)-s.v)<.25||Math.abs(s.v-v1)>3,[v1,s.v]);
 {const q=await ev(()=>{const a=(-139+277*8/12)*Math.PI/180;return __app.scrP(__app.KN().parent.localToWorld(new THREE.Vector3(.019*Math.sin(a),.019*Math.cos(a),.004)))});await p.mouse.click(...q);await w(100);s=await S();ok('tocar el 8 de la escala: 8 V',Math.abs(s.v-8)<.21,s.v)}
 await ev(()=>__app.refit());await w(300);
 await p.locator('.msl input').first().evaluate(i=>{i.value=7;i.dispatchEvent(new Event('input'))});ok('deslizador',(await S()).v===7);
 const plus=p.locator('.mst').nth(1),bb=await plus.boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);await w(100);ok('un toque en +: 0,01 V',Math.abs((await S()).v-7.01)<1e-9,(await S()).v);
 await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await w(1200);await p.mouse.up();s=await S();ok('+ mantenido: sigue subiendo',s.v>7.08&&s.v<7.3,s.v);
 // cronómetro
 await p.click('.mmbtn.go');await w(1500);s=await S();ok('en marcha tras el primer paso',s.st===2&&s.t>.2,[s.st,s.t,s.n]);await w(1500);await p.click('.mmbtn.go');s=await S();await w(500);const s2=await S();ok('parado: tiempo y vueltas fijos',s.st===3&&s.t===s2.t&&s.n===s2.n,[s.t,s.n]);
 // ventana de medida
 await p.locator('.mmbtn',{hasText:'Medir c'}).click();await w(200);ok('se abre la ventana',await ev(()=>__app.FR.on&&__app.S().md==='c'));await p.locator('.mmbtn',{hasText:'Medir 2a'}).click();await w(200);ok('pasa a medir 2a',await ev(()=>__app.FR.on&&__app.S().md==='a'));
 const R=await ev(()=>{const r=document.querySelector('.frn .zi').getBoundingClientRect(),q=__app.V.px(0,166);const g=__app.V.geo();return {x:r.left+q[0],y:r.top+q[1],k:g.k}});await drag([R.x,R.y],[R.x+10*R.k,R.y]);s=await S();ok('regla arrastrada 10 mm',Math.abs(s.rx-10)<.6,s.rx);
 await p.goBack();await w(400);ok('«atrás» cierra la ventana y sigue en la práctica',await ev(()=>!__app.FR.on&&location.pathname.includes('rot')));
 const cel=await P(0,.24,.013);await p.mouse.click(...cel);await w(200);ok('tocar la celda abre la ventana',await ev(()=>__app.FR.on));await p.keyboard.press('Escape');await w(200);ok('Escape la cierra',await ev(()=>!__app.FR.on));
 await p.click('#augBtn');await w(200);await p.click('#rstBtn');await w(100);await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.v===6.2&&s.st===0&&!(await ev(()=>document.querySelector('#augBtn').classList.contains('on'))),s);
 await ev(()=>{__app.setV(5.5)});const L=await ev(()=>Object.assign({},__app.LAB()));await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app&&(__app.BAKE.done>0||!__app.HQ));s=await S();ok('sesión: se conserva',s.v===5.5&&JSON.stringify(L)===JSON.stringify(await ev(()=>Object.assign({},__app.LAB()))),s.v);
 const c0=await ev(()=>__app.camState().dist);await p.mouse.dblclick(...await P(-.137,.285,-.032));await w(1200);const c1=await ev(()=>__app.camState().dist);await p.mouse.dblclick(...(await ev(()=>{const b=document.querySelector('#cv').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})));await w(1200);const c2=await ev(()=>__app.camState().dist);ok('doble clic en la barrera acerca y otro devuelve',c1<c0*.7&&Math.abs(c2-c0)<.01,[c0,c1,c2]);
});
