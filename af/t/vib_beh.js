require('./base.js')({p:'_vib.html'},async({p,ev,S,P,w,drag,ok,rueda})=>{let s;const dd=()=>ev(()=>({A:__app.D.A,tp:__app.D.tp,f:__app.frec()})),sl=async(i,v)=>p.locator('.msl input').nth(i).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v),go=()=>p.locator('.mctl .mmbtn.go').click();
 await go();await w(300);let d=await dd();ok('pulsar: vibra',d.A>.005,d);await w(1300);s=await S();ok('el contador da la frecuencia',Math.abs(s.f-d.f)<2.2,[s.f,d.f]);await w(7000);d=await dd();ok('se apaga y la lectura se queda',d.A<.0009&&(await S()).f===s.f||Math.abs((await S()).f-s.f)<=2,[d.A,(await S()).f]);
 await sl(1,300);await w(400);s=await S();ok('cuñas a 30 cm, centradas',Math.abs(s.x2-s.x1-.3)<1e-9&&Math.abs(s.x1+s.x2)<1e-9,s);await go();await w(1500);const f3=(await S()).f;d=await dd();ok('la mitad de longitud, el doble de frecuencia',Math.abs(f3-d.f)<3.5,[f3,d.f]);
 const a=await P(-.165,.020,.010);await drag(a,[a[0]-40,a[1]+4]);s=await S();ok('arrastrar una cuña mueve solo esa',s.x1<-.16&&s.x2===.15,[s.x1,s.x2]);await sl(1,400);
 await sl(0,30);await w(700);ok('tensión 30',(await S()).T===30);const q=await P(.6585,.0655,.015);await rueda('la palomilla del tensor',q,'T');
 const h=await P(.055,.0455,0);await p.mouse.click(...h);await w(200);d=await dd();ok('tocar el hilo lo pulsa',d.A>.003,d.A);await p.locator('.seg',{hasText:'Cobre'}).click();await w(200);ok('cobre',(await S()).h===1&&(await dd()).A===0);
 // osciloscopio
 await ev(()=>{__app.view(0,.24,.42,-.19,.135,-.225)});await w(500);await rueda('TIEMPO/DIV',await P(-.069,.1322,-.2271),['td','vd']);
 await p.mouse.click(...await P(-.0847,.1419,-.2459));await w(300);ok('tocar el 1 de la escala: 1 ms',(await S()).td===5,(await S()).td);ok('rótulo de la escala',(await p.locator('.fo figcaption').textContent()).includes('1 ms/div'),await p.locator('.fo figcaption').textContent());
 {const c=await P(-.069,.1322,-.2271),r=14;await drag([c[0]-r,c[1]],[c[0],c[1]-r]);ok('arrastrar el mando un cuarto de vuelta',Math.abs((await S()).td-9.5)<=1.5,(await S()).td)}
 await rueda('VOLTIOS/DIV',await P(-.1744,.1240,-.2280),['td','vd']);await ev(()=>__app.refit&&__app.refit());await w(300);
 await go();await w(1400);const g=await S();await p.reload({waitUntil:'load'});await p.waitForFunction(()=>window.__app);s=await S();ok('sesión',s.td===g.td&&s.vd===g.vd&&s.h===1&&s.T===g.T&&s.f===g.f,s);await p.click('#augBtn');await w(900);ok('cámara lenta: no se apaga',(await dd()).A>.003);await p.click('#rstBtn');await p.click('#dlgYes');await w(300);s=await S();ok('reinicio',s.h===0&&s.T===20&&s.x1===-.3,s);
});
