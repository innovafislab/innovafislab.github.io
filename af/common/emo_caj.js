/* ================= cajas de conexiones, blancas y azules ================= */
// Caja de plástico blanco con las pistas del circuito impresas arriba. Origen: centro de la base. w × h × d
function cajaB(B,w,h,d,mt=ME.bla){B.add(rbox(w,h-.0030,d,.0030,.011,3),mt,MX(0,(h-.0030)/2+.0030,0)).add(rbox(w-.0060,.0034,d-.0060,.0008,.02),M.gom,MX(0,.0018,0));return B}
// pistas y rótulos de la cara de arriba: f(x, X, Y), en milímetros desde el centro; Y crece hacia atrás
const cajaR=(B,w,h,d,f,id,k=9)=>rotulo(B,w-.004,d-.004,k,(x,a,b)=>{x.strokeStyle=x.fillStyle='#17191b';x.lineCap='butt';x.lineJoin='miter';f(x,v=>a/2+v,v=>b/2-v)},id,MX(0,h+.00010,0,-Math.PI/2));
// hembrilla en la cara de arriba: devuelve su matriz (el eje z sale hacia arriba; el y, hacia atrás)
const cajaH=(x,z,h)=>MX(x,h,z,-Math.PI/2);
// pomo de conmutador: cilindro negro de canto estriado sobre su vástago
const pomoC=(B,m)=>B.add(lathe([[0,.0030],[.0108,.0030],[.0116,.0040],[.0116,.0170],[.0104,.0186],[0,.0186]],.0010,60,{mod:KN(30,.030),r0:.0112}),ME.neg,m).add(cyl(.0046,-.002,.0034,.0003,20),M.nik,m).add(rbox(.0014,.0008,.0150,.0002,.01),M.wht,mul(m,MX(0,.0187,0)));
// caja azul, con las pistas impresas en blanco
const cjAz=mat('#333769',.48,0,{grain:.000026,gs:.022,cloud:.18,scr:.26,id:'cjz'});
const cajaAzul=(B,w,h,d)=>B.add(rbox(w,h-.0024,d,.0016,.011,2),cjAz,MX(0,(h-.0024)/2+.0024,0)).add(rbox(w-.0012,.0010,d-.0012,.0003,.02,1),M.blk2,MX(0,h*.58,0)).add(rbox(w+.0004,h*.52,d+.0004,.0012,.012,2),cjAz,MX(0,h*.29+.0016,0)).add(rbox(w-.0060,.0030,d-.0060,.0008,.02),M.gom,MX(0,.0016,0));
const cajaRz=(B,w,h,d,f,id,k=9)=>rotulo(B,w-.004,d-.004,k,(x,a,b)=>{x.strokeStyle=x.fillStyle='#eceeea';x.lineCap='butt';x.lineJoin='miter';f(x,v=>a/2+v,v=>b/2-v)},id,MX(0,h+.00010,0,-Math.PI/2));
// mando de conmutador con su aleta: gira alrededor de y; la aleta apunta hacia −z
const pomoA=B=>{const s=new THREE.Shape(),r=.0096,e=.0027,L=.0225,a=Math.asin(e/r);s.absarc(0,0,r,Math.PI/2+a,Math.PI/2-a+2*Math.PI,false);s.lineTo(e,L-e);s.absarc(0,L-e,e,0,Math.PI,false);s.closePath();const b=.0009;return B.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0172-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:26}).translate(0,0,b),34).rotateX(-Math.PI/2),ME.neg,MX(0,.0022,0)).add(cyl(.0046,-.0010,.0030,.0003,20),M.nik).add(rbox(.0008,.0004,.0130,.0001,.01,1),M.wht,MX(0,.0194,-.0130))};
