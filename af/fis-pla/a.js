/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('plano',973474476,'0SBqhdXE5yS6p2kyzjprPhOBWYFXNr0kt7f9OkmxSdv894b0WSqss79pVPLYGMikuib+Dts0OKw5j7fe5893IKHWB11D3cpnimLAMIQll7Rxm+txkCfEayl0');
sala({k:.90});mesaSuave();
/* ================= el plano y su base ================= */
// MO: todo el montaje; su origen, en la mesa, debajo de la bisagra; +x, hacia el extremo que se levanta. PLA: el plano, que gira en la bisagra
const MO=new THREE.Group();SC.add(MO);const BAS=new Body(MO);baseP(BAS);BAS.done();
const PLA=new THREE.Group();MO.add(PLA);PLA.position.set(0,mm(PLI.h),0);const PB=new Body(PLA);planoP(PB);PB.done();
// PZG: las dos pinzas del dinamómetro, aparte porque en el recuadro de la escala no se dibujan
const PZG=new THREE.Group();PLA.add(PZG);const PZ=new Body(PZG);for(const u of PLI.up)pinzaP(PZ,Mm(u,PLI.vm,0));PZ.done();
/* ================= la varilla: la sujeta el muñón de la base y corre por el del plano ================= */
const VAR=new THREE.Group();MO.add(VAR);VAR.position.set(mm(PLI.xv),mm(PLI.yv),0);const VB=new Body(VAR);VB.add(lathe([[0,-.0135],[mm(PLI.rv),-.0135],[mm(PLI.rv),mm(PLI.Lv)],[0,mm(PLI.Lv)]],.0008,30,{cell:.016}),MP.cro,Mm(0,0,PLI.zv));munonP(VB,MX(0,0,-mm(PLI.zb),-Math.PI/2));VB.done();
const MUP=new THREE.Group();PLA.add(MUP);MUP.position.set(mm(PLI.uv),mm(PLI.vv),0);const MB=new Body(MUP);munonP(MB,MX(0,0,-mm(PLI.zp),-Math.PI/2));MB.done();
/* ================= carro y pesas de 50 g ================= */
// TE: cuánto mira hacia arriba la escala del dinamómetro del plano
const TE=.70,CAR=carroP(PLA,{a1:Math.PI/2,a2:Math.atan2(Math.cos(TE),Math.sin(TE))});CAR.g.position.y=mm(PLI.vl);
const NP=4,PES_=Array.from({length:NP},()=>pesaB(SC));
/* ================= los dos dinamómetros ================= */
// El de 2 N, en sus pinzas, con el cero en el extremo de arriba. El de 5 N espera en la mesa y, en la segunda parte, tira del carro perpendicularmente al plano
const D2G=new THREE.Group();PLA.add(D2G);D2G.position.set(mm(PLI.ud),mm(PLI.vd),0);D2G.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0,-Math.cos(TE),Math.sin(TE)),V3(1,0,0),V3(0,Math.sin(TE),Math.cos(TE))));
const VTD={a:.022,e:.40,p:2.4,k:.75,col:'#a59c90',ce:.45,cc:'#b4aea4'}; // el tubo, sin tinte: aquí no está sobre la mesa azul, sino sobre el aluminio
const D2=dinaT(D2G,{vt:VTD,n:2,m:10,ga:0,e:{p:[.1,.5,1],l:[2.6,3.8,5.2],n:1,n0:-.5,k:2,dec:true}});
const D5G=new THREE.Group();SC.add(D5G);const D5=dinaT(D5G,{vt:VTD,n:5,m:5,dv:'0,05',lam:MF.lzz,ga:Math.PI/2,e:{p:[.05,.5,1],l:[2.6,3.8,5.2],n:1,n0:-.5}});
/* ================= la mano que sostiene el de 5 N ================= */
// Como en el laboratorio: el tubo, cogido por arriba entre el pulgar y los dos primeros dedos, y el antebrazo hacia la derecha y hacia quien mira. Va con el dinamómetro. Postura, de af/mano_fis (tubo.py)
const MAN=mano(D5G,{"c":[-0.00207,-0.06408,0.11689],"u":[-0.5552,0.1458,0.8189],"ce":{"f1-1":[-27.7,-8.2,36.1],"f1-2":[-4.6,0.0,0.0],"f1-3":[12.3,0.0,0.0],"f2-1":[26.0,8.3,0.0],"f2-2":[26.2,0.0,0.0],"f2-3":[10.7,0.0,0.0],"f3-1":[29.6,-3.6,0.0],"f3-2":[36.7,0.0,0.0],"f3-3":[21.3,0.0,0.0],"f4-1":[52.0,-2.0,0.0],"f4-2":[54.0,0.0,0.0],"f4-3":[30.0,0.0,0.0],"f5-1":[56.0,-6.0,0.0],"f5-2":[52.0,0.0,0.0],"f5-3":[30.0,0.0,0.0],"w":[-10.0,-8.0,0.0]},"ab":{"f1-1":[-27.7,-8.2,36.1],"f1-2":[-4.6,0.0,0.0],"f1-3":[12.3,0.0,0.0],"f2-1":[26.0,8.3,0.0],"f2-2":[26.2,0.0,0.0],"f2-3":[10.7,0.0,0.0],"f3-1":[29.6,-3.6,0.0],"f3-2":[36.7,0.0,0.0],"f3-3":[21.3,0.0,0.0],"f4-1":[52.0,-2.0,0.0],"f4-2":[54.0,0.0,0.0],"f4-3":[30.0,0.0,0.0],"f5-1":[56.0,-6.0,0.0],"f5-2":[52.0,0.0,0.0],"f5-3":[30.0,0.0,0.0],"w":[-10.0,-8.0,0.0]},"e":[0.4756,0.5262,0.7049]}),PMA=V3(0,-DT.T0-.0270,0);
// hacia dónde va el antebrazo: a, grados desde quien mira hacia su derecha
let MANa=null;const antebrazo=a=>{if(a===MANa)return;MANa=a;a*=DEG;MAN.ejes(V3(0,1,0),V3(Math.sin(a),0,Math.cos(a)))};antebrazo(36);
/* ================= dónde espera cada cosa ================= */
// REP: dinamómetro de 5 N, tumbado en la mesa con la escala hacia arriba; SPE: las pesas
const REP={p:V3(),q:new THREE.Quaternion()},SPE=Array.from({length:NP},()=>({p:V3(),a:0}));
function tumba5(x,z,a){const Y=V3(Math.cos(a),0,-Math.sin(a)),Z=V3(Math.sin(a)*.66,.75,Math.cos(a)*.66).normalize(),X=Y.clone().cross(Z);REP.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));REP.p.set(x,DT.R+.0002,z).addScaledVector(Y,DT.T0+DT.L/2)}
function coloca(L,d){L.forEach((q,i)=>{SPE[i].p.set(q[0],.0002,q[1]);SPE[i].a=q[2]});tumba5(...d)}
coloca([[.02,.13,.3],[.06,.145,-.5],[.10,.128,.9],[.14,.143,-.2]],[-.12,.19,.06]);
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PLA,VAR,D5G,...PES_.map(p=>p.g));
