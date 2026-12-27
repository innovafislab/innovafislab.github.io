/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('newton',604333141,'E5v6UOWNvgsjNZyJHDqu8Qo7nkDYu0Li36ZbUyECHHoKwPECkounVCOJUQQ0vbbDJpeb99l/t2AvQH1Y81kwir/tqccig+WYRFnU9ByambZpGoLROw/Sh+jKqWQZKp/eugJbukZTokf5Qhx5LBqwUr5aYA==');
{const u=sala({az:-75,k:1.02});mate();fondoS(u)}mesaSuave();
/* ================= el mueble llega hasta el suelo ================= */
// Zócalo oscuro, metido hacia dentro, y la sombra que deja alrededor. En las demás prácticas no se ve
const YSU=-.800;{const T=SCN.tbl,w=T.x1-T.x0,d=T.z1-T.z0,cx=(T.x0+T.x1)/2,cz=(T.z0+T.z1)/2,B=new Body(SC);B.add(rbox(w-.150,-YSU-.645,d-.150,.002,.11,1),mat('#2f3236',.55,0,{nocast:true,cloud:.2,dust:.10,id:'zoc',frag:'{float y=vOP.y+.65;if(y<0.)diffuseColor.rgb*=1.-.55*exp(y*22.);}'}),MX(cx,(YSU-.645)/2,cz));B.done();B.g.traverse(o=>{o.userData.noFit=true;o.renderOrder=820}); /* después de la mesa y del mueble, que lo tapan casi entero */
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:new THREE.Vector2(w/2-.075,d/2-.075)}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p;uniform vec2 h;void main(){vec2 q=abs(p)-h;float d=length(max(q,0.))+min(max(q.x,q.y),0.),a=.62*exp(-max(d,0.)*13.)+.20*exp(-max(d,0.)*3.2);a*=1.-smoothstep(.55,.85,max(q.x,q.y));gl_FragColor=vec4(.02,.022,.026,a);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(w+1.7,d+1.7),m);q.rotation.x=-Math.PI/2;q.position.set(cx,YSU+.0008,cz);q.raycast=()=>{};q.userData.noFit=true;q.renderOrder=-20;SC.add(q);RF.hide.push(q)} // antes que la orilla del tablero (−10), que no tapa lo transparente que se dibuja después
/* ================= el carril ================= */
// MO: todo el montaje; su origen, el cero de la regla del carril, en la mesa. En él, x son milímetros de la regla
const X0M=-.755,MO=new THREE.Group();MO.position.x=X0M;SC.add(MO);
const RAI=new Body(MO);carrilN(RAI);topeN(RAI);RAI.done();const REG=new Body(MO);REG.add(G_RGN(),MF.rgn).done();
const UPO=new Body(MO);cajaPN(UPO);UPO.done();const RUE=ruedaN(MO);RUE.g.position.set(mm(PLN.xe),mm(PLN.ye),0);
/* ================= el carrito ================= */
// Arranca en el extremo izquierdo del carril: en reposo, el centro de su pantalla queda en la marca XF0, la de 7,0 cm
const XF0=70,XC=XF0-NEW.xf,DSP=HP.ds*1000,CAR=new THREE.Group();MO.add(CAR);CAR.position.set(mm(XC),mm(NEW.yc),0);const CB=new Body(CAR);carritoN(CB,DSP);CB.done();
/* ================= el disparador y su soporte ================= */
// El pasador entra en el agujero de la tapa de la izquierda y el bloque sobresale por ese extremo. PSI, su giro; VF y VG, las dos varillas (x, z): la gruesa sube junto al extremo del carril
const PSI=45*DEG,XB=XC+7,YB=mm(NEW.yc+45+22.2+BLN.h/2),cP=Math.cos(PSI),sP=Math.sin(PSI),VF=[mm(XB+BLN.xv*cP),mm(BLN.xv*sP)],VG=[mm(-44.5),mm(-4)],YN=.2720;
const DIS=bloqueN(MO);DIS.g.position.set(mm(XB),YB,0);DIS.g.rotation.y=-PSI;DIS.g.updateMatrixWorld(true);
const SOP=new Body(MO);soporteN(SOP,VG[0]*1000,VG[1]*1000,318,-1,4);SOP.add(lathe([[0,YB+mm(BLN.h/2)-.0002],[.0050,YB+mm(BLN.h/2)-.0002],[.0050,.3400],[0,.3400]],.0009,30,{cell:.02}),MP.cro,MX(VF[0],0,VF[1]));nuezN(SOP,VF,VG,YN,.35,1.0);
// el cable de disparo sube, se dobla y cuelga por la izquierda; su émbolo queda bajo, para que la mano que lo aprieta no tape ni el pasador ni el carrito, y algo inclinado, para que el antebrazo pase por encima de la mesa sin hundirse en ella
const enB=(x,y,z)=>{const v=V3(mm(x),mm(y),mm(z)).applyMatrix4(DIS.g.matrix);return v},CDI=(()=>{const p=enB(BLN.xc,BLN.h/2+17.5,0),q=[p,p.clone().add(V3(0,.012,.0004))];for(const [x,y,z] of[[.9,32.3,5.3],[-4.7,55.4,12.6],[-17.8,72.7,21.6],[-37.2,78.8,32.7],[-55.4,69.1,43.2],[-66.9,49.7,49.7],[-74.2,27.5,52.5],[-81.7,5.2,53.7],[-89.4,-17.1,54],[-96.7,-39.6,54],[-104,-62,54]])q.push(p.clone().add(V3(mm(x),mm(y),mm(z))));return new THREE.CatmullRomCurve3(q,false,'centripetal')})();
AYZ.pon('cdi');SOP.add(conTapas(new THREE.TubeGeometry(CDI,170,.0021,12,false)),MF.esp);AYZ.pon('');
const EMB=(()=>{const p=CDI.getPointAt(1),t=CDI.getTangentAt(1),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t);return emboloP(SOP,MO,new THREE.Matrix4().compose(p,q,V3(1,1,1)))})();SOP.done();
/* ================= las manos ================= */
// La izquierda mantiene apretado el pulsador del cable de disparo, que tiene metido el pasador; al dejar de apretar, sube y suelta el carrito. El índice y el corazón, sobre la brida, con el cable entre ellos, y el pulgar, por debajo, en el botón. La derecha coge el carrito por el borde de delante y lo lleva hasta su sitio. EM0 y EMZ: dónde está el émbolo y por dónde llega la mano a él
const MIZ=mano(MO,MANO_DIS,1),MDE=mano(CAR,MANO_CAR),EM0=EMB.g.position.clone(),EMY=V3(0,1,0).applyQuaternion(EMB.g.quaternion),EMZ=V3(),
 // el émbolo es redondo: la mano puede venir por donde se quiera. a: por dónde viene el antebrazo, desde quien mira hacia la izquierda
 vieneIZ=a=>{const b=V3(-Math.sin(a),0,Math.cos(a));b.addScaledVector(EMY,-b.dot(EMY)).normalize();const c=EMY.clone().cross(b),e=MANO_DIS.e,t=Math.atan2(e[0],e[2]);EMZ.copy(b).multiplyScalar(Math.cos(t)).addScaledVector(c,Math.sin(t));MIZ.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(EMY.clone().cross(EMZ),EMY,EMZ))};vieneIZ(1.68);aparta([MIZ,true],[MDE]);
/* ================= la puerta fotoeléctrica ================= */
// PUE se corre a lo largo del carril; su origen, el haz. CLP: sus tres clavijas, giradas por el peso del cable, que sale hacia abajo y hacia la izquierda
const PUE=new THREE.Group();MO.add(PUE);const PB=new Body(PUE);puertaN(PB);const CLP=[0,1,2].map(i=>mul(encPH(i),MX(0,0,0,0,0,.80)));[M.red,M.blu,M.yel].forEach((c,i)=>clavA(PB,CLP[i],c));PB.done();
/* ================= el portapesas ================= */
// Al principio, su cara de abajo queda 80 cm por encima del suelo, a la altura del tablero
const YP0=YSU+.800,MAS=new THREE.Group();MO.add(MAS);const MB=new Body(MAS);portaN(MB);MB.done();
/* ================= el cronómetro ================= */
// Sobre la canaleta de enchufes de la mesa, donde se ve entero por encima del carril
const ZCN=-.385,XTM=X0M+1.130,TMG=new THREE.Group(),BQT=new THREE.Group();SC.add(BQT);BQT.position.set(XTM,0,ZCN+.008);BQT.rotation.y=-.07;
const BQB=new Body(SC),XEN=XTM-.330;canalN(BQB,MX(0,0,ZCN),SCN.tbl.x0*1000+12,SCN.tbl.x1*1000-12);enchufeN(BQB,MX(XEN,.0425,ZCN+mm(CANA.z)));BQB.done();BQB.g.userData.noFit=true;
BQT.add(TMG);TMG.position.set(0,mm(CANA.h),0);BQT.updateMatrixWorld(true);const CRN=cronoN(TMG);
// CLT: dónde va cada clavija y cuánto se gira para que su cable no tropiece con la de abajo
const CLT={Ia:[M.blu,-.95],Ib:[M.red,-.60],'1r':[M.red,-.58],'1b':[M.blu,-.55],'3a':[M.yel,-.40]},CTB=new Body(TMG),clt=k=>mul(enPN(HTN[k][0],HTN[k][1],1.6),MX(0,0,0,0,0,CLT[k][1]));for(const k in CLT)clavA(CTB,clt(k),CLT[k][0]);CTB.done();
/* ================= los cables ================= */
const A3=v=>[v.x,v.y,v.z],RCB=.0018,sal=(M_,m,l=0)=>{const q=mul(M_,m),p=V3(...CLE).applyMatrix4(q),d=V3(0,-1,0).transformDirection(q);return {p,d,e:s=>A3(p.clone().addScaledVector(d,s))}};
// Los del disparador, a «Inicio»: el azul baja por delante, junto al extremo del carril, donde no estorba a la mano que trae el carrito, y pasa por debajo; el rojo, por detrás
{MO.updateMatrixWorld(true);TMG.updateMatrixWorld(true);const B=new Body(SC),D=DIS.g.matrixWorld,W=(x,y,z)=>[X0M+mm(x),mm(y),mm(z)],a=sal(D,mul(DIS.enc(1),MX(0,0,0,0,0,.12))),b=sal(TMG.matrixWorld,clt('Ia')),c=sal(D,mul(DIS.enc(-1),MX(0,0,0,0,0,.10))),d=sal(TMG.matrixWorld,clt('Ib'));
 const lin_=(z,f)=>Array.from({length:7},(_,i)=>{const x=300+i*82;return W(x,RCB*1000,z+2.2*Math.sin(x*.011+f))});
 cableAt(B,[a.e(-.003),a.e(.005),W(52.6,165,42.5),W(45,159,50),W(33,151.5,59),W(20.5,134,70),W(10,107,81.5),W(4.5,76,91),W(2,50,95.5),W(0,30.5,92),W(-3,18.6,81),W(-7.5,13.9,63),W(-12,13.7,36),W(-14,13.7,4),W(-13,13.7,-34),W(-8,14.2,-70),W(2,9.6,-97),W(20,3.2,-120),W(50,RCB*1000,-146),W(88,RCB*1000,-174),W(132,RCB*1000,-198),W(196,RCB*1000,-221),W(256,RCB*1000,-230),...lin_(-231,0),W(862,RCB*1000,-230),b.e(.092),b.e(.024),b.e(.004),b.e(-.003)],M.blu,RCB,{paso:.005});
 cableAt(B,[c.e(-.003),c.e(.006),c.e(.016),W(-33,118,-57),W(-37,62,-88),W(-24,18,-130),W(14,RCB*1000,-174),W(86,RCB*1000,-210),W(170,RCB*1000,-230),...lin_(-238,.5),W(884,RCB*1000,-239),d.e(.088),d.e(.022),d.e(.004),d.e(-.003)],M.red,RCB,{paso:.005});
 // el de la red pasa por encima de la canaleta y baja al enchufe
 const m=mul(TMG.matrixWorld,CRN.red),q=(a,b)=>A3(V3(0,b,a).applyMatrix4(m)),h=mm(CANA.h)+.0034,E=MX(XEN+ENX,.0425,ZCN+mm(CANA.z)+ENZ),x=q(.046,0)[0],e=XEN+ENX,ze=ZCN+mm(CANA.z)+ENZ+CLR_[2];cableRed(B,m);clavRedN(B,E);
 const [,yr,zr]=q(.046,0),arc=k=>[e+.001*(1-k/3),h-.027*(1-Math.cos(k*Math.PI/6)),ze-.027+.027*Math.sin(k*Math.PI/6)],PL=[[-.006,-.0085],[-.027,-.0145],[-.057,-.0085],[-.092,.0105],[-.127,.0390],[-.160,.0735],[-.189,.1090],[-.2125,.1420],[-.2310,.1690]],LP=PL.map((p,i)=>i?Math.hypot(p[0]-PL[i-1][0],p[1]-PL[i-1][1]):.010).map((q=>v=>q+=v)(0));
 cableAt(B,[q(.038,0),q(.046,-.0004),...PL.map((p,i)=>[x+p[0],h+(yr-.0008-h)*Math.pow(1-LP[i]/LP[8],1.55),zr+p[1]]),[e+.005,h,ZCN+.060],arc(0),arc(1),arc(2),arc(3),[e,.0815,ze]],M.cab,.0032,{paso:.004});B.done()}
// para los accesorios sueltos se dan aparte las clavijas del disparador
{const B=new Body(DIS.g);clavA(B,mul(DIS.enc(1),MX(0,0,0,0,0,.12)),M.blu);clavA(B,mul(DIS.enc(-1),MX(0,0,0,0,0,.10)),M.red);B.done();DIS.C=B}
/* Los tres de la puerta no cambian de longitud: van juntos por la mesa hacia la izquierda, dan media vuelta y vuelven al cronómetro. Al correr la puerta, la vuelta avanza la mitad */
const LPU=[['1r',M.red],['1b',M.blu],['3a',M.yel]].map(([k,c])=>({k,c:new CabV(c,RCB,170,8)})),LCP=[],larg=p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]);return l};
const herm=(a,u,b,v,n,o)=>{for(let i=1;i<=n;i++){const t=i/n,q=t*t,c=q*t,A=2*c-3*q+1,B=c-2*q+t,C=3*q-2*c,E=c-q;o.push([0,1,2].map(k=>{const x=A*a[k]+B*u[k]+C*b[k]+E*v[k];return k===1?Math.max(RCB,x):x}))}return o};
// i: cuál; xv: hasta dónde llega la vuelta (m)
function rutaP(i,xv){const s=sal(PUE.matrixWorld,CLP[i]),t=sal(TMG.matrixWorld,clt(LPU[i].k)),R=.030+.0065*(2-i),zc=-.156,zb=zc+R,za=zc-R,p=[s.e(-.003),s.e(.004)],o=s.e(.012),xb=o[0]-.098-.015*(2-i),w=(x,f)=>.0022*Math.sin(23*x+f+i*.4);p.push(o);
 herm(o,[s.d.x*.150,s.d.y*(.150+.02*(2-i)),.002],[xb,RCB,zb],[-.150-.012*(2-i),0,.004],20,p);const n=Math.max(3,Math.round((xb-xv)/.03));for(let j=1;j<=n;j++){const x=xb+(xv-xb)*j/n;p.push([x,RCB,zb+w(x,0)*Math.sin(Math.PI*j/n)])}
 for(let j=1;j<=14;j++){const a=j/14*Math.PI;p.push([xv-R*Math.sin(a),RCB,zc+R*Math.cos(a)])}
 const e=t.e(.0055),xa=e[0]-.108-.010*(2-i),m=Math.max(3,Math.round((xa-xv)/.03));for(let j=1;j<=m;j++){const x=xv+(xa-xv)*j/m;p.push([x,RCB,za+w(x,1.7)*Math.sin(Math.PI*j/m)])}
 herm([xa,RCB,za],[.150,0,0],e,[-.165*t.d.x,-.165*t.d.y,-.165*t.d.z],22,p);p.push(t.e(-.003));return p}
// con la puerta en 37 cm, las tres vueltas llegan a XVU y quedan una dentro de otra; de ahí sale lo que mide cada cable
const XVU=-.537;function cables(){PUE.updateMatrixWorld(true);LPU.forEach((L,i)=>{if(!LCP[i]){const x=PUE.position.x;PUE.position.x=.370;PUE.updateMatrixWorld(true);LCP[i]=larg(rutaP(i,XVU));PUE.position.x=x;PUE.updateMatrixWorld(true)}let a=PUE.position.x+X0M-1.0,b=PUE.position.x+X0M-.10;for(let k=0;k<13;k++){const m=(a+b)/2;if(larg(rutaP(i,m))>LCP[i])a=m;else b=m}L.x=b;L.c.pon(rutaP(i,b),{s:.004})})}
/* ================= el hilo ================= */
// Va del pie de la varilla del carrito a la garganta de la polea y, de ahí, al gancho del portapesas. Cerca de la polea se apoya en el canto de la tapa del carrito (HL5: de ahí a la polea)
const HMT=hiloN(),HL1=hiloL(MO,HMT,HRN),HL2=hiloL(MO,HMT,HRN),HL3=hiloL(MO,HMT,HRN),HL4=hiloL(MO,HMT,HRN),HL5=hiloL(MO,HMT,HRN),RGA_=mm(PLN.r)+HRN,HAR=(()=>{const B=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length:15},(_,i)=>{const a=i/14*92*DEG;return V3(RGA_*Math.cos(a),RGA_*Math.sin(a),0)})),24,HRN,8,false),HMT);B.position.copy(RUE.g.position);MO.add(B);return B})(),HLZ=new CabV(HMT,HRN,288,6),HLF=new CabV(HMT,HRN,180,6);
const ATD=new Body(CAR);lazoN(ATD,MX(mm(NEW.xf),mm(NEW.yh-NEW.yc),0),.00185);ATD.done();
/* ================= el calibre, en la mesa ================= */
CAL_T.position.set(X0M+.560,.0004,.205);CAL_T.rotation.set(-Math.PI/2,0,.10);
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(CAR,PUE,RUE.g,MAS,DIS.p,EMB.g,MIZ.g,CAL,...Object.values(CRN.T).map(q=>q.g),HLZ.B.g,HLF.B.g,...LPU.map(o=>o.c.B.g));
// se mueven juntos, y por aquí: con eso no hay que rehacer nada a mitad de camino (fis_luz.js)
BAKE.grupo=new Set([CB,ATD,RUE.B,MB,HLZ.B,HLF.B,DIS.P,EMB.P,MIZ.B,MDE.B]);BAKE.zona={c:V3(-.195,-.14,.084),r:1.32};for(const b of[CB,RUE.B,MB])sombraQ(b);
