// circuito RLC de FAI en el móvil: dedos
require('./base.js')({p:'_fai-rlc.html',w:393,h:714,touch:true,dpr:2},async({p,ev,S,w,ok,cdp})=>{const c=await cdp(),T=(t,P)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:P.map(([x,y],i)=>({x,y,id:i}))}),val=()=>ev(()=>__app.valR());
 await p.locator('.dec .dc').nth(1).locator('button').nth(0).tap();ok('tocar + en las centenas',await val()===300,await val());
 {const q=await ev(()=>{__app.SC.updateMatrixWorld(true);return __app.scrP(__app.CAJ.sitio(7+4))});await p.touchscreen.tap(...q);await w(200);const v=await val();ok('tocar un interruptor de la caja lo cambia',v!==300,v)}
 const L=p.locator('#pinO .vp'),b=await L.boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;
 await T('touchStart',[[x-20,y],[x+20,y]]);for(let i=1;i<=8;i++)await T('touchMove',[[x-20-6*i,y],[x+20+6*i,y]]);await T('touchEnd',[]);await w(200);ok('pellizcar amplía la pantalla del osciloscopio',(await ev(()=>__app.PZ.z))>2,await ev(()=>__app.PZ.z));
 await T('touchStart',[[x,y]]);for(let i=1;i<=6;i++)await T('touchMove',[[x-10*i,y]]);await T('touchEnd',[]);await w(100);ok('y arrastrando se desplaza',(await ev(()=>__app.PZ.x))>.05,await ev(()=>__app.PZ.x));
 await T('touchStart',[[x,y]]);await T('touchEnd',[]);await w(90);await T('touchStart',[[x,y]]);await T('touchEnd',[]);await w(300);const g=await L.boundingBox();ok('doble toque: en grande',g.width>b.width*1.5,[b.width,g.width]);
 {const e=await ev(()=>{const b=document.querySelector('#v3').getBoundingClientRect();return [b.left,b.top,b.right,b.bottom]});ok('cabe en la escena',g.x>=e[0]-1&&g.x+g.width<=e[2]+1&&g.y>=e[1]&&g.y+g.height<=e[3]+1,[g,e])}
 await p.locator('.mmbtn.go').tap();await w(200);ok('y el botón la reduce',Math.abs((await L.boundingBox()).width-b.width)<1);
 const d0=await ev(()=>__app.camState().dist);await T('touchStart',[[200,330],[240,330]]);for(let i=1;i<=8;i++)await T('touchMove',[[200-8*i,330],[240+8*i,330]]);await T('touchEnd',[]);await w(200);ok('pellizcar la escena acerca',(await ev(()=>__app.camState().dist))<d0*.8);await p.locator('#vwBtn').tap();await w(900);ok('vista inicial',Math.abs((await ev(()=>__app.camState().dist))-d0)<.01);
 await p.locator('#gbtn').tap();await w(300);ok('se abre la guía',await ev(()=>document.body.classList.contains('guide')));await p.locator('.back').tap();await w(300);ok('atrás vuelve al experimento',await ev(()=>!document.body.classList.contains('guide'))&&/fai-rlc/.test(p.url()),p.url());
 {const H=await ev(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,m:document.querySelector('#mctl').getBoundingClientRect().bottom,W:innerWidth,A:innerHeight}));ok('todo a la vista, sin desplazarse',H.w<=H.W&&H.m<=H.A+1,H)}
});
