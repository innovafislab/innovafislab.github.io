/* ================= péndulos acoplados de FAI ================= */
// Como en las fotos del 30 de octubre de 2026: dos bases grises con su varilla de acero y su nuez con gancho; de cada gancho cuelga, de un hilo, una pesa de latón de 50 g; otro hilo, atado a los dos a la misma altura, forma una uve de la que cuelga el portapesas. Las varillas son de 1 m porque los hilos miden unos 70 cm, como dice la ficha (en las fotos eran más cortos)
const HP=COD.ini('acoplados'); // Lm: longitud medida con la cinta (m); Le y c: las que entran en la física
// detrás, el laboratorio, desenfocado; y la sombra de lo que se mueve en la mesa, muy difuminada
sala({az:12,k:.90});mesaSuave();
/* ----- medidas ----- */
// DG: separación de los puntos de suspensión; YS: su altura; LA: hilo, de ahí al nudo; LV: cada mitad de la uve, del nudo al gancho del portapesas; XV, ZV: sitio de las varillas (los hilos están en z = 0)
const DG=.2235,YS=.8520,LA=.2650,LV=.1150,XV=.1900,YV=1.0040,AXG=Math.acos((XV-DG/2)/NG.x),ZV=-NG.x*Math.sin(AXG),YC=YS+NG.r-NG.y,MP5=.050;
// equilibrio de los nudos con una masa M (kg) en el centro: ángulos del hilo de arriba y de la uve con la vertical
const equil=M=>{let a=0,b=.9;const mu=M/2/(MP5+M/2),be=x=>Math.atan(Math.tan(x)/mu);for(let i=0;i<60;i++){const m=(a+b)/2;if(LA*Math.sin(m)+LV*Math.sin(be(m))<DG/2)a=m;else b=m}return [a,be(a)]};
// LB: hilo, del nudo al gancho de la pesa. Con M = 30 g y todo en reposo, de punta a punta, del punto de suspensión al centro de la pesa hay justo la L medida
const LB=(()=>{const a=equil(.030)[0],s=LA*Math.sin(a);return Math.sqrt(HP.Lm*HP.Lm-s*s)-LA*Math.cos(a)-PO5.c})();
/* ================= los dos soportes ================= */
// s: −1, el de la izquierda; 1, el de la derecha. a: hacia dónde va el primer brazo; pq, gi: giros de la palomilla y del disco; cab: por dónde van los cabos sueltos del hilo, desde el nudo (mm)
SPF.e1=esmF('a',.92,.13);SPF.e2=esmF('b',.30,.57);
const soporte=(s,a,mt,pq,gi,cab)=>{const f=a+60*DEG,bx=.0018*Math.cos(f),bz=.0018*Math.sin(f),B=baseF(SC,s*XV+bx,ZV+bz,a,mt,pq),h=[-s*(XV-DG/2)-bx,YC+NG.y,-ZV-bz],an=s<0?-AXG:Math.PI+AXG;
 B.push(MX(0,0,0,0,a));varillaF(B,-bx,-bz,YV);nuezGan(B,MX(-bx,YC,-bz,0,an),gi);
 const n=[h[0],h[1]-.0053,h[2]];B.add(lazoF(NG.r,.0053,-1),HILM,MX(...h,0,an+Math.PI/2)).add(nudoF(.0010),HILM,MX(...n,.4,.7));for(const c of cab)B.add(hiloF(c.map(q=>q.map((v,i)=>n[i]+mm(v))),70),HILM);B.pop();B.done();return B};
const SOI=soporte(-1,137*DEG,SPF.e1,.95,.50,[[[0,0,0],[7,2,4],[21,0,8],[37,-14,11],[49,-35,13],[57,-57,13],[65,-72,13],[72,-75,14],[75,-69,15]]]),
 SOD=soporte(1,14*DEG,SPF.e2,-.55,-.62,[[[0,0,0],[6,-9,7],[18,-26,11],[31,-42,13],[43,-56,13],[49,-66,11],[45,-71,9],[37,-62,8],[31,-46,9],[29,-30,10]],[[0,0,0],[-4,-6,3],[-9,-15,5],[-11,-25,6]]]);
/* ================= lo que se mueve ================= */
const GRU=()=>{const g=new THREE.Group();SC.add(g);return g},cuer=(g,f)=>{const B=new Body(g);f(B);B.done();return {g,B}},cabo=(B,P)=>B.add(hiloF(P.map(q=>q.map(mm)),46),HILM);
// hilos: HA, del gancho al nudo; HB, del nudo a la pesa; HV, las dos mitades de la uve
const HA=[0,1].map(()=>cuer(GRU(),B=>B.add(tramoF(LA-.0012),HILM,MX(0,-.0012,0)))),HB=[0,1].map(()=>cuer(GRU(),B=>B.add(tramoF(LB-.0036),HILM))),HV=[0,1].map(()=>cuer(GRU(),B=>B.add(tramoF(LV),HILM)));
// nudos en los que se atan los dos hilos, con sus cabos
const NU=[cuer(GRU(),B=>{B.add(nudoF(.00115),HILM,MX(0,0,0,.3,1.1));cabo(B,[[0,0,0],[-8,5,2],[-19,9,4],[-28,7,5],[-30,0,5],[-23,-9,5],[-10,-18,5],[3,-26,5],[11,-31,6]])}),cuer(GRU(),B=>{B.add(nudoF(.00115),HILM,MX(0,0,0,-.4,.2));cabo(B,[[0,0,0],[5,7,3],[9,16,4],[10,26,5],[8,33,5],[7,39,6]])})];
// pesas de 50 g: el gancho de la primera se ve de lado y el de la segunda, de canto. Llevan el lazo del hilo, su nudo y el cabo
const ORO=[-.12,1.42].map((y,i)=>cuer(GRU(),B=>{B.push(MX(0,0,0,0,y));pesaOro(B);B.pop();B.add(lazoF(PO5.w,.0036,1),HILM,MX(0,0,0,0,y+Math.PI/2)).add(nudoF(.00095),HILM,MX(0,.0036,0,.2,.9*i));cabo(B,i?[[0,3.6,0],[5,3.4,4],[13,-.5,7],[22,-2.5,9],[31,2,11]]:[[0,3.6,0],[6,3.0,3],[14,-1.5,5],[23,-3.0,7],[32,2.5,9]])}));
// portapesas: el gancho, de canto. El hilo pasa por debajo de su alambre y lo rodea: ese trozo curvo, de radio RVP, va con el portapesas y las dos mitades rectas acaban donde empieza (lo coloca wSync)
const RVP=PP.a+HIR+.00004,POR=cuer(GRU(),B=>{B.push(MX(0,0,0,0,1.42));portaF(B);B.pop();const p=[];for(let i=0;i<=16;i++){const t=(-64+8*i)*DEG;p.push([RVP*Math.sin(t),-RVP*Math.cos(t),0])}B.add(hiloF(p,24),HILM)});
/* ----- pesas de ranura: dos de 20 g y una de 10 g. Con el portapesas, de 10 g, dan 30, 40, 50 y 60 g ----- */
// a: hacia dónde mira la ranura puesta en el portapesas (por ahí entra la varilla); la primera no se quita nunca; las otras dos esperan en la mesa
const PES=[[20,2.45],[20,2.15],[10,2.75]].map(([m,a])=>Object.assign(cuer(GRU(),B=>pesaRan(B,m)),{m,a,h:gruF(m),s:V3(),sa:0}));
/* ================= cronómetro y rótulos de la mesa ================= */
const CRG=GRU(),CRO=cronoM(MX(),[[13,31],[22,39],[35,33],[43,14],[44,-10],[36,-33],[14,-46],[-14,-47],[-35,-34],[-43,-10],[-42,14],[-33,33],[-20,39],[-12,33]]);CRG.add(CRO.B.g);
// los números de los péndulos, como serigrafiados en la mesa y alargados hacia el fondo, para que se lean desde delante
const RNU=['1','2'].map(t=>{const f=(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle='rgba(22,28,33,.92)';x.textAlign='center';x.textBaseline='alphabetic';x.font='800 236px '+FONT;x.fillText(t,W/2,H-38)},k=canvasTex(192,256,f);k.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{f(k.image.getContext('2d'),192,256);k.needsUpdate=true});
 const m=mat('#ffffff',.55,0,{map:k,transparent:true,opacity:.80,depthWrite:false,nocast:true,id:'mesaT',plane:'r'}),q=new THREE.Mesh(new THREE.PlaneGeometry(.036,.066).rotateX(-Math.PI/2),m);q.renderOrder=0;q.position.y=.0003;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};SC.add(q);return q});
/* ================= las dos manos que los sueltan ================= */
// Cada una coge su pesa por el canto, con el pulgar delante y el índice detrás, y llega desde fuera y desde arriba, con la varilla de la pesa entre los dedos: la izquierda, a la del péndulo 1; la derecha, a la del 2. La postura es la de la ley de Hooke (af/fai-hoo), cuyas pesas son casi tan anchas como estas
const POM={"c":[-0.00273,-0.05097,0.12754],"u":[-0.2896,0.3953,0.8717],"ce":{"f1-1":[-31.4,-6.7,24.7],"f1-2":[-3.7,0.0,0.0],"f1-3":[9.8,0.0,0.0],"f2-1":[24.1,-12.5,0.0],"f2-2":[27.2,0.0,0.0],"f2-3":[9.7,0.0,0.0],"f3-1":[57.4,-1.7,0.0],"f3-2":[57.4,0.0,0.0],"f3-3":[30.0,0.0,0.0],"f4-1":[62.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[64.0,-6.0,0.0],"f5-2":[62.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-14.0,-10.0,0.0]},"ab":{"f1-1":[-32.5,-1.1,29.9],"f1-2":[-4.3,0.0,0.0],"f1-3":[12.3,0.0,0.0],"f2-1":[13.1,-11.0,0.0],"f2-2":[29.1,0.0,0.0],"f2-3":[17.3,0.0,0.0],"f3-1":[60.1,0.1,0.0],"f3-2":[53.1,0.0,0.0],"f3-3":[29.3,0.0,0.0],"f4-1":[62.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[64.0,-6.0,0.0],"f5-2":[62.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-14.0,-10.0,0.0]},"e":[0.4839,0.8342,-0.2645]},
 MANS=[mano(SC,POM,true).ejes(V3(0,1,0),V3(-.60,0,.80)),mano(SC,POM).ejes(V3(0,1,0),V3(.60,0,.80))];
movil(...MANS.map(m=>m.g),CRG,...CRO.t.map(q=>q.g),...HA.map(o=>o.g),...HB.map(o=>o.g),...HV.map(o=>o.g),...NU.map(o=>o.g),...ORO.map(o=>o.g),POR.g,...PES.map(o=>o.g));
