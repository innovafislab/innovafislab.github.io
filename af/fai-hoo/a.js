/* ================= parámetros del montaje ================= */
// Los valores salen del código de FAI: kr y kb, constantes de los muelles rojo y azul (N/m); m0r y m0b, la masa que oscila con cada uno además de la colgada; mp, el portapesas; wr y wb, las cinco pesas de 10 g y las cinco de 20 g (kg)
const HP=COD.ini('hooke');
// El aparato es el del Laboratorio de Física (af/common/fis_tub.js). Los muelles de los códigos de FAI son más blandos que los de allí y se alargan hasta 20 cm, así que el tubo y su escala van 8 cm más largos
Object.assign(HT,{s:.2000,yb:.3565,g:.37035});
/* ================= soporte: pie negro de tres brazos, varilla y nuez con gancho ================= */
// Del fondo de la V de la nuez, en el eje vertical del origen, cuelga el tubo. HA: altura de ese punto; con el muelle más blando y todas las pesas, el portapesas se queda a más de un centímetro de la mesa
const HA=.6840,YRT=.7410,RX=-.0540,RZ=-.0265,AB=Math.atan2(RZ,-RX),SOP=new Body(SC);tripodeN(SOP,RX,RZ,AB+Math.PI);rodV(SOP,RX,RZ,.0100,YRT,.0050,MP.cro);nuezG(SOP,MX(RX,HA-NZG.y,RZ,0,AB));SOP.done();
/* ================= los dos tubos: el del muelle rojo, blando, y el del azul, duro ================= */
const TUB=['rojo','azul'].map(col=>tuboH(SC,{col,ga:AB+Math.PI/2}));
/* ================= portapesas, cinco pesas de 10 g y cinco de 20 g ================= */
// La altura de cada pesa sale de su masa y de la densidad del metal, con la ranura descontada
const NP=5,HPE=[.010,.020].map(m=>m/8550/(Math.PI*PES.R*PES.R-PES.w*(PES.R+PES.w*.2))),POS=new THREE.Group();SC.add(POS);const PB=new Body(POS);portaP(PB,MX(0,0,0),1.15);PB.done();
const GIR=[.5,2.9,-1.2,1.9,-2.6],PEW=[0,1].map(k=>Array.from({length:NP},()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);pesaR(B,MX(0,0,0),HPE[k],k?'20 g':'10 g');B.done();return {g,B}}));
/* ================= cronómetro ================= */
const CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(MX(),[[4,36],[11,43],[26,47],[46,41],[60,27],[73,20],[86,26],[88,40],[75,52],[52,60],[26,62],[5,56],[-5,46],[-4,36]]);CRG.add(CRO.B.g);
/* ================= dónde espera cada cosa ================= */
// tubos tumbados, con la escala hacia arriba y algo hacia delante, apoyados en las alas de sus tapones: centro (x, z) y giro; pesas, en pilas algo descolocadas, de tres y de dos; portapesas, de pie mientras se cambia de tubo. coloca() lo reparte por la mesa según la pantalla
const REP=[{p:V3(),q:new THREE.Quaternion()},{p:V3(),q:new THREE.Quaternion()}],SPE=[0,1].map(()=>Array.from({length:NP},()=>({p:V3(),a:0}))),SPO=V3();
function tumba(k,x,z,a){const d=V3(Math.cos(a),0,-Math.sin(a)),Y=d.clone().negate(),Z=V3(Math.sin(a)*.62,.785,Math.cos(a)*.62).normalize(),X=Y.clone().cross(Z),r=REP[k];r.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));r.p.set(x,HT.rf+.0002,z).addScaledVector(d,-(HT.T0+HT.yb)/2)}
const DES=[[0,0,.4],[.0007,-.0005,2.3],[-.0004,.0006,-1.1],[0,0,-2.4],[-.0006,.0003,.9]];
// S4: [pila de tres de 10 g, pila de dos de 10 g, pila de tres de 20 g, pila de dos de 20 g], cada una [x, z]
function pilas(S4){for(let k=0;k<2;k++)for(let i=0;i<NP;i++){const j=NP-1-i,c=S4[2*k+(j<3?0:1)],n=j<3?j:j-3,q=DES[j],o=SPE[k][i];o.p.set(c[0]+q[0],.0002+n*(HPE[k]+.00002),c[1]+q[1]);o.a=q[2]+k}}
function coloca(t){if(t){tumba(0,.012,.205,.05);tumba(1,.020,.245,-.03);pilas([[.082,.090],[.118,.104],[.150,.076],[.158,.128]]);SPO.set(.070,.0002,.135);CRG.position.set(-.105,0,.128);CRG.rotation.y=.10}
 else{tumba(0,.300,-.105,.03);tumba(1,.308,-.058,-.05);pilas([[.112,.052],[.148,.064],[.132,.010],[.172,.018]]);SPO.set(.085,.0002,.085);CRG.position.set(.262,0,.058);CRG.rotation.y=-.12}}
coloca(false);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(POS,CRG,...TUB.map(t=>t.g),...PEW.flat().map(p=>p.g));
