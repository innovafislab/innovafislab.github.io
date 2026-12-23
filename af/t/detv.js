// vista de los recuadros en grande. P=_x.html W H i node detv.js salida
const o={p:process.env.P,touch:false,w:+process.env.W||1100,h:+process.env.H||700};
require('./base.js')(o,async({p,ev,w,ok})=>{await w(500);await ev(()=>{window.__draw=true;__app.inv()});await w(1200);const b=await p.locator('#pinL .rz').nth(+process.env.I||0).boundingBox();await p.mouse.dblclick(b.x+b.width/2,b.y+b.height/2);await w(1500);await p.screenshot({path:process.argv[2]});ok('foto',true)});
