/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('plano',973474476,'0SBqhdXE5yS6p2kyzjprPhOBWYFXNr0kt7f9OkmxSdv894b0WSqss79pVPLYGMikuib+Dts0OKw5j7fe5893IKHWB11D3cpnimLAMIQll7Rxm+txkCfEayl0');
{const u=sala({az:-150,k:1.02});mate();fondoS(u)}mesaSuave();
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
const GI2={value:0}; // en 1, las cifras de la escala, derechas para quien la mira tumbada: solo mientras se dibuja su recuadro
const D2=dinaT(D2G,{vt:VTD,n:2,m:10,ga:0,e:{p:[.1,.5,1],l:[2.6,3.8,5.2],n:1,n0:-.5,k:2,dec:true}});D2G.traverse(q=>{const m=q.material;if(m&&/float numd\(/.test(m.fragmentShader||'')){m.uniforms.uGi=GI2;m.fragmentShader=m.fragmentShader.replace('float numd(','uniform float uGi;float numv(').replace('void main(){','float numd(vec2 q,float k,vec2 dx,vec2 dy){return uGi>.5?numv(vec2(q.y-.5,.5-q.x),k,vec2(dx.y,-dx.x),vec2(dy.y,-dy.x)):numv(q,k,dx,dy);}void main(){')}});
const D5G=new THREE.Group();SC.add(D5G);const D5=dinaT(D5G,{vt:VTD,n:5,m:5,dv:'0,05',lam:MF.lzz,ga:Math.PI/2,e:{p:[.05,.5,1],l:[2.6,3.8,5.2],n:1,n0:-.5}});
/* ================= la mano que sostiene el de 5 N ================= */
// Como en el laboratorio: el tubo, cogido por arriba entre el pulgar y los dos primeros dedos, y el antebrazo hacia la derecha y hacia quien mira. Va con el dinamómetro. Postura, de af/mano_fis (tubo.py)
const MAN=mano(D5G,MANO_PLA),PMA=V3(0,-DT.T0-.0270,0);aparta([MAN]);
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
// se mueven juntos, y por aquí: con eso no hay que rehacer nada a mitad de camino (fis_luz.js). También las pesas del carro y el dinamómetro de 5 N, enganchado (wSync)
BAKE.grupo=new Set(bajo(PLA,VAR));BAKE.zona={c:V3(-.045,.262,-.08),r:.54};const D5L=bajo(D5G);for(const b of[PB,CAR.B,...CAR.R.map(q=>q.B)])sombraQ(b,.002);
/* ================= detrás, un bloc con el collar de Stevin, y el collar ================= */
const BLO=blocM('pla',{dib:dibStevin}),LAP=apaH('lap');{const B=LAP.B=new Body(LAP.g);lapizM(B,new THREE.Matrix4(),'#c23a2c','#a82f25');B.done()}
const COL=apaH('col');collarM(COL,0,0,0);
