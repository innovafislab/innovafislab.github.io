/* ================= cajas de conexiones blancas ================= */
// Caja de plástico blanco con las pistas del circuito impresas arriba. Origen: centro de la base. w × h × d
function cajaB(B,w,h,d){B.add(rbox(w,h-.0030,d,.0030,.011,3),ME.bla,MX(0,(h-.0030)/2+.0030,0)).add(rbox(w-.0060,.0034,d-.0060,.0008,.02),M.gom,MX(0,.0018,0));return B}
// pistas y rótulos de la cara de arriba: f(x, X, Y), en milímetros desde el centro; Y crece hacia atrás
const cajaR=(B,w,h,d,f,id,k=9)=>rotulo(B,w-.004,d-.004,k,(x,a,b)=>{x.strokeStyle=x.fillStyle='#17191b';x.lineCap='butt';x.lineJoin='miter';f(x,v=>a/2+v,v=>b/2-v)},id,MX(0,h+.00010,0,-Math.PI/2));
// hembrilla en la cara de arriba: devuelve su matriz (el eje z sale hacia arriba; el y, hacia atrás)
const cajaH=(x,z,h)=>MX(x,h,z,-Math.PI/2);
// pomo de conmutador: cilindro negro de canto estriado sobre su vástago
const pomoC=(B,m)=>B.add(lathe([[0,.0030],[.0108,.0030],[.0116,.0040],[.0116,.0170],[.0104,.0186],[0,.0186]],.0010,60,{mod:KN(30,.030),r0:.0112}),ME.neg,m).add(cyl(.0046,-.002,.0034,.0003,20),M.nik,m).add(rbox(.0014,.0008,.0150,.0002,.01),M.wht,mul(m,MX(0,.0187,0)));
