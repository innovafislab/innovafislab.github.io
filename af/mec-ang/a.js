/* ================= medidas y valores del montaje ================= */
// Como en el laboratorio de la URJC: el plato gira sobre unos rodamientos, en un trípode; el disparador y la polea, en mordazas del canto de la mesa; la puerta fotoeléctrica, en una base que se mueve alrededor, con su adaptador.
// Ángulos en la mesa: de x hacia z, que es hacia donde gira el plato. YD: cara de arriba del plato; RD, su radio; RH, el del haz; RB, el de la base de la puerta
const HP=COD.q('momento-angular','Y14Wpgi+jxlt5MMTO96b4rtkoD7q882RnUPEUBZm/Oasmv4YDappqh2+vwGS29Q3TBpDCes8xQbzshVwcmD1wMIJvvEikU9L5ZUdGEUV1YPENcFZLP4UNJyyg2poOaOtsk6vRs0t66UE8D9DLC7TmBH2FvdVBu4hcA=='),RG=[HP.r1,HP.r2,HP.r3];
const ZE=SCN.edge.z,TH=SCN.edge.t,YD=.1970,TD=.0032,RD=.175,RH=.195,RB=RH+.077,ZP=ZE+ZMO,RP=.198,AP=Math.PI-Math.asin(ZP/RP),A0=AP-(7.5+.55)*DEG,YH=YD+.022; // AP, A0: ángulos del pasador y del centro de la pantalla en reposo; YH: altura del centro del haz
const pol=(r,a,y=0)=>V3(r*Math.cos(a),y,r*Math.sin(a));
/* ================= el plato, con su pantalla y las tres poleas acanaladas ================= */
// El plato, sus canales y su platillo son redondos: no hace falta moverlos, solo girar lo que llevan dibujado (uGi: coseno y seno del ángulo girado). Así su sombra en la mesa es la de lo quieto, limpia. En ROT va lo que sí se mueve: la pantalla, los tornillos y el hilo enrollado
const ROT=new THREE.Group(),PLG=new THREE.Group(),uGi={value:new THREE.Vector2(1,0)};SC.add(ROT,PLG);
// la escala: raya cada grado, más larga cada 5 y cada 10; cifras cada 10. RE: radio de las rayas, por fuera; HE: alto de las cifras (mm)
const HE=7.4,DM=mat('#f5f5f2',.42,0,{nocast:true,id:'plt',uniforms:Object.assign({uGi},uD),head:'uniform vec2 uGi;float gMt=1.;'+GLSL_NUM+TIN,after:'radiance*=gMt;',frag:`{vec2 p=vec2(vOP.x*uGi.x+vOP.z*uGi.y,vOP.z*uGi.x-vOP.x*uGi.y)*1000.,ax=dFdx(p),ay=dFdy(p);float r=length(p),d=mod(atan(p.y,p.x)*57.29578+360.,360.),k=.01745329*max(r,1.);vec2 er=p/max(r,1.),et=vec2(-er.y,er.x),gr=vec2(dot(er,ax),dot(er,ay)),gt=vec2(dot(et,ax),dot(et,ay));float pr=max(length(gr),1e-4),pt=max(length(gt),1e-4),px=min(pr,pt);
 if(vON.y>.7){float a=abs(mod(d,30.)-15.),s=bor((7.5-a)*k,pt)*bor(143.5-r,pr)*bor(r-27.,pr);
  float t=rayT(d*k,k,.13,pt)*bor(r-169.4,pr);t=max(t,rayT(d*k,5.*k,.17,pt)*bor(r-167.2,pr));t=max(t,rayT(d*k,10.*k,.23,pt)*bor(r-165.0,pr));t*=bor(173.8-r,pr);
  float j=floor(d/10.+.5),n=abs(r-159.2)<${(HE*.8).toFixed(1)}?cifT(vec2((10.*j-d)*k/${HE.toFixed(2)},(163.4-r)/${HE.toFixed(2)}),10.*mod(j,36.),vec2(-gt.x,-gr.x)/${HE.toFixed(2)},vec2(-gt.y,-gr.y)/${HE.toFixed(2)}):0.;float d0=d>180.?d-360.:d,l=box(d0*k,.17,pt)*step(48.,r)*bor(154.-r,pr);
  float g=texture2D(tN,p*.031).r;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.094,.300)*(1.+(g-.5)*.10*clamp((1./px-.7)/1.6,0.,1.)),s);roughnessFactor=mix(roughnessFactor,.50,s);gMt=.80-.52*s;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.016),max(max(t,n),l*.9));vec4 u1=texture2D(tN,p*.0023);roughnessFactor=clamp(roughnessFactor*(.95+.10*u1.g),.08,1.);diffuseColor.rgb*=.985+.02*u1.g;}}`});
const PLT=[],DB=new Body(PLG);ayz('pla');DB.add(lathe([[0,YD-TD],[RD,YD-TD],[RD,YD-.00002],[0,YD-.00002]],.0007,150,{cell:.0125,fs:2}),mat('#eceae4',.46,0,{cloud:.10,scr:.14,dust:.02,id:'plc'}));DB.add(new THREE.RingGeometry(.030,RD-.0007,150,18).rotateX(-Math.PI/2).translate(0,YD,0),DM);DB.done();
// eje con tres canales: de abajo arriba, el grande, el mediano y el pequeño. GY: altura del centro de cada canal sobre el plato; HU: las cuatro piezas de que está hecho
MQ.pom=mat('#1a1a1c',.24,0,{cloud:.18,scr:.30,dust:.04,id:'mqo'});const GY=[.0120,.0074,.0028],HU=[];ayz('can');{const Y=YD+.0001,cor=(r,a,b)=>[[0,a],[r,a],[r,b],[0,b]],L=[[[.0485,0,.0010],[RG[2],.0010,.0046]],[[.0485,.0046,.0056],[RG[1],.0056,.0092]],[[.0335,.0092,.0102],[RG[0],.0102,.0138]]];
 for(const q of L){const B=new Body(PLG);for(const [r,a,b] of q)B.add(lathe(cor(r,Y+a,Y+b),b-a<.002?.00022:.00010,120,{cell:.010}),b-a<.002?MQ.tof:MQ.tor);HU.push(B.done())}
 const B=new Body(PLG);B.add(lathe([[0,Y+.0138],[.0185,Y+.0138],[.0185,Y+.0176],[.0172,Y+.0188],[.0050,Y+.0190],[.0044,Y+.0186],[0,Y+.0186]],.0004,110,{cell:.008}),MQ.tor);
 // pomo negro que sujeta el plato a su eje
 ayz('pom');B.add(lathe([[0,Y+.0184],[.0052,Y+.0184],[.0046,Y+.0212],[0,Y+.0212]],.0004,30),MQ.pom).add(new THREE.SphereGeometry(.0098,40,26),MQ.pom,MX(0,Y+.0298,0));HU.push(B.done())}
// pantalla: chapa de plástico de 15° que sobresale del borde y corta el haz; una lengüeta con la raya del centro queda encima del plato, en el cero de la escala
ayz('pan');const MSK=new Body(ROT);{const pl=mat('#d5d2c2',.44,0,{grain:.000016,gs:.020,cloud:.22,scr:.35,dust:.02,id:'psk'}),se=(r0,r1,a,n=9)=>{const p=[];for(let i=0;i<=n;i++){const t=(-a+2*a*i/n)*DEG;p.push([r1*Math.cos(t),r1*Math.sin(t)])}for(let i=n;i>=0;i--){const t=(-a+2*a*i/n)*DEG;p.push([r0*Math.cos(t),r0*Math.sin(t)])}return p},pl0=(q,y,t)=>MSK.add(placaR(q,t,.0003,[],2,.010),pl,MX(0,y,0,-Math.PI/2));
 pl0(se(176.0,213,7.5),YD-.0022,.0014);pl0(redon([[158.5,-8.6,4],[182,-8.6,1],[182,8.6,1],[158.5,8.6,4]],1,4),YD+.0001,.0010);pl0(redon([[176.1,-9.4,.5],[182,-9.4,1],[182,9.4,1],[176.1,9.4,.5]],.5,2),YD-.0009,.0013);
 for(const s of[-1,1]){pl0(redon([[164,s*12-5,2],[177.6,s*12-5,.5],[177.6,s*12+5,.5],[164,s*12+5,2]],1,3),YD-TD-.0013,.0012);pl0(redon([[176.1,s*12-5,.5],[178.4,s*12-5,.5],[178.4,s*12+5,.5],[176.1,s*12+5,.5]],.4,2),YD-TD-.0013,TD+.0004)}
 rotulo(MSK,.0315,.0440,12,(x,w,h)=>{x.fillStyle='#17191c';x.fillRect(0,h/2-.45,w,.9);x.save();x.translate(w-4.2,h/2-9.5);x.rotate(-Math.PI/2);x.textAlign='center';x.font='600 2.6px '+FONT;x.fillText('PANTALLA',0,0);x.restore();x.save();x.translate(w-4.2,h/2+9.5);x.rotate(-Math.PI/2);x.textAlign='center';x.font='600 2.6px '+FONT;x.fillText('0,262 rad',0,0);x.restore()},'psk',MX(.18215+.01575,YD-.00076,0,-Math.PI/2));
 rotulo(MSK,.0232,.0160,14,(x,w,h)=>{x.fillStyle='#17191c';x.fillRect(0,h/2-.4,w,.8);for(const s of[-1,1])for(let i=1;i<4;i++)x.fillRect(1.6,h/2+s*i*2.15-.13,i===3?6.8:5,.26)},'psl',MX(.15880+.0116,YD+.00113,0,-Math.PI/2))}MSK.done();
/* ================= el eje con sus rodamientos, en el trípode ================= */
const YB=YD-TD-.0006,EST=new Body(SC);
tripodeP(EST,0,0,-92*DEG);ayz('rod');varilla(EST,0,0,.0200,YB-.0340,.0060);
EST.add(lathe([[0,YB-.0470],[.0112,YB-.0470],[.0120,YB-.0460],[.0120,YB-.0368],[.0168,YB-.0350],[.0174,YB-.0342],[.0174,YB-.0094],[.0166,YB-.0084],[0,YB-.0084]],.0006,60,{cell:.008}),MQ.tor).add(cyl(.0021,.0100,.0128,.0002,6),M.blk2,MX(0,YB-.0415,0,Math.PI/2,.5)).add(cyl(.0062,YB-.0090,YB-.0040,.0004,34),M.nik);EST.done();
// el platillo en el que se apoya el plato gira con él
{const Q=new Body(PLG),B=new Body(ROT);Q.add(lathe([[0,YB-.0074],[.0140,YB-.0074],[.0290,YB-.0052],[.0300,YB-.0044],[.0300,YB],[0,YB]],.0006,84,{cell:.008}),MQ.tor);PLT.push(Q.done());for(let k=0;k<3;k++)tornM(B,mul(MX(.0235*Math.cos(k*2.0944),YB-.0056,.0235*Math.sin(k*2.0944)),MX(0,0,0,Math.PI)),.0021,'cruz',M.nik,k);PLT.push(B.done())}
/* ================= mordazas, disparador y su cable ================= */
const XPN=RP*Math.cos(AP),XDS=XPN-mm(DS.x),YDS=YD+.0050-mm(DS.pin)-mm(DS.h)/2,XQ=.2000,MOR=new Body(SC);ayz('mor.a');mordazaP(MOR,XDS+mm(DS.v),ZE,TH);ayz('mor.b');mordazaP(MOR,XQ,ZE,TH);ayz('dis');varilla(MOR,XDS+mm(DS.v),ZP,-.1040,YDS-.0200);
const DIS=disparador(SC);DIS.g.position.set(XDS,YDS,ZP);
const x0=XPN,y0=YDS-mm(DS.h)/2-.0150,CDI=new THREE.CatmullRomCurve3([V3(x0,y0+.004,ZP),V3(x0,y0-.010,ZP),V3(x0-.0035,.080,ZP+.0060),V3(x0-.0135,.030,ZP+.0220),V3(x0-.0225,-.025,ZP+.0290),V3(x0-.0250,-.080,ZP+.0230)],false,'centripetal');ayz('dis.cab');MOR.add(new THREE.TubeGeometry(CDI,90,.0019,10,false),M.cab);
const EMB=(()=>{const p=CDI.getPointAt(1),t=CDI.getTangentAt(1),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t);return emboloP(MOR,SC,new THREE.Matrix4().compose(p,q,V3(1,1,1)))})();MOR.done();
/* ================= la polea, el hilo y las pesas ================= */
// POL: gira alrededor de su varilla para que la rueda quede en línea con el hilo; al cambiar de canal sube o baja con él
const POL=new THREE.Group();SC.add(POL);POL.position.set(XQ,0,ZP);const PLB=new Body(POL);ayz('pol');varilla(PLB,0,0,-.1040,YD-.0400-PO.r+GY[2]);PLB.done();const PLE=poleaP(POL);PLE.g.position.x=PO.v;
const HIM=hiloM({c:'#3a3b3e',ro:.5}),QA=Math.atan2(ZP,XQ),QD=Math.hypot(XQ,ZP),BET=g=>QA+Math.asin(RG[g]/QD); // dirección del hilo con cada canal
const HL1=hiloL(SC,HIM),HL2=hiloL(SC,HIM),HAR=new THREE.Mesh(new THREE.TorusGeometry(PO.r,.00028,6,22,Math.PI/2),HIM);PLE.g.add(HAR);
const PES=pesas(SC,9);
// el hilo enrollado en cada canal, en hélice desde el cabo de dentro: según gira el plato se acorta por el de fuera, que es por donde sale
const NVU=3.4,DEV=RG.map((r,i)=>{const S=Math.round(NVU*64),R=r+.00030,p=[];for(let k=0;k<=S;k++){const u=k/S*NVU*2*Math.PI;p.push(V3(R*Math.cos(u),YD+GY[i]-.00105+.00060*k/S*NVU,R*Math.sin(u)))}const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),S,.00028,6,false),m=new THREE.Mesh(g,HIM);ROT.add(m);return {m,S}});
/* ================= la puerta fotoeléctrica, su base y sus cables ================= */
const PTA=new THREE.Group();SC.add(PTA);PTA.position.y=YH;const LED=ledDisp(),PFB=new Body(PTA),MPF=MX(0,0,0,0,0,-Math.PI/2),PV=puertaV(PTA,PFB,LED,MPF,{k:'pf'});PV.modo(1);
ayz('pf.dc');PFB.push(MPF);clavR(PFB,pfSock(PFS.mas),M.red);clavR(PFB,pfSock(PFS.men),M.pla);PFB.pop();ayz('pf.bas');
varilla(PFB,-.077,0,-YH+.0300,-.0846);PFB.push(MX(0,-YH,0));tonelG(PFB,-.077,0,-1.2);PFB.pop();PFB.done();
const HAZ=new THREE.Mesh(new THREE.PlaneGeometry(.0300,.00042).rotateX(-Math.PI/2).translate(.0150,YD+.0016-YH,0),new THREE.MeshBasicMaterial({color:lin('#e02a1c'),toneMapped:false,depthTest:false,transparent:true}));HAZ.renderOrder=30;HAZ.visible=false;HAZ.userData.noFit=true;PTA.add(HAZ); // solo se ve en el recuadro: el radio del haz sobre la escala
// El cable de red no se queda cortado en el aire: entra en una toma del propio mueble, debajo de donde cae, como en Cuántica, Termodinámica y Electromagnetismo. RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
const RYT=-.150,RZT=TBL.z0+(SCN.edge?.069:.028),ENCM=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'});
// dónde va la toma de un cable que cae en x: debajo, salvo que se salga del mueble o pise la junta de dos puertas
const tomaX=x=>{const c=(TBL.x0+TBL.x1)/2,h=RZT-TBL.z0+.0450;x=cl(x,TBL.x0+h,TBL.x1-h);const j=c+(Math.round((x-c)/.46-.5)+.5)*.46,d=x-j;return Math.abs(d)<.046?j+(d<0?-.046:.046):x};
// caeM(k, x, par): el último tramo del cable k, que llega al canto en x; pone su toma, con la clavija, en par. La toma no da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
const TOMM=new Map(),caeM=(k,x,par=SC)=>{const z=TBL.z0,e=tomaX(x),u=t=>x+(e-x)*t;let g=TOMM.get(k);if(!g){TOMM.set(k,g=new THREE.Group());g.userData.noFit=true;par.add(g);const T=new Body(g),q=z=>MX(0,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(0,RYT,RZT-.0200)).done();T.noda=true;for(const c of T.casters)c.raycast=()=>{}}g.position.x=e;
 return [[x,.0010,z-.0020],[u(.05),-.0150,z-.0120],[u(.30),-.0470,z-.0110],[u(.70),-.0740,z+.0120],[e,-.0960,RZT-.0270],[e,RYT+.0300,RZT-.0200],[e,RYT+.0200,RZT-.0200]]};
// la alimentación: los dos hilos cortos, el conector que cuelga por detrás de la puerta y el cable negro, tendido en la mesa por fuera del plato, hasta el adaptador, que se queda en la esquina de atrás
ayz('ada.cab');const ADP=new Body(SC),MAD=MX(-.245,0,-.395,0,.38),AD=adapta(ADP,MAD),ALI=new Alim(170,cabM);ADP.g.userData.noFit=true;ayz('ada.red');SOMC.abre();cableAt(ADP,[AD.ac,AD.acd,[AD.acd[0]-.026,.0032,AD.acd[2]-.030],...caeM('ada',AD.acd[0]-.050,ADP.g)],cabM(ME_N),.0029);SOMC.cierra();ADP.done();ayz('');
// la sombra de los cables en la mesa: la del que va a la puerta se rehace al moverla (mec_som.js)
SOMC.pon([SOMC.mesa(TBL.x0+.002,-.10,TBL.z0+.001,-.30)],{paso:COARSE?.0011:.0007});const SOA=somV([SOMC.mesa(TBL.x0+.002,.44,TBL.z0+.001,TBL.z1-.001)],[ALI.c,ALI.r,ALI.k],{paso:COARSE?.0016:.0011,dl:.3});
// el cable cae del conector, rodea el plato por fuera del pie de la puerta (RCB) y entra de frente en el adaptador, con las esquinas redondeadas (tende, de mec_som.js)
const RCB=.330,PCB=(()=>{const x=AD.dcd[0]-AD.dc[0],z=AD.dcd[2]-AD.dc[2],l=Math.hypot(x,z);let k=.030;while(k<.09&&Math.hypot(AD.dcd[0]+x/l*k,AD.dcd[2]+z/l*k)>RCB)k+=.001;return [AD.dcd[0]+x/l*k,AD.dcd[2]+z/l*k]})();
function cables(A){PTA.updateMatrixWorld(true);const M0=mul(PTA.matrixWorld,MPF),o=pol(1,A),u=pol(1,A+Math.PI/2),c=[o.x*.300+u.x*.0660,.1500,o.z*.300+u.z*.0660],d=V3(u.x*.10+o.x*.06,-1,u.z*.10+o.z*.06),P=[[c[0]+d.x*.040,c[2]+d.z*.040]],g=q=>(Math.atan2(q[1],q[0])+TAU_)%TAU_,a=g(P[0]),b=g(PCB),n=Math.ceil(Math.abs(b-a)/(14*DEG));
 for(let i=1;i<n;i++){const q=pol(RCB,a+(b-a)*i/n);P.push([q.x,q.z])}
 ALI.pon(M0,c,d,tende([...P,PCB],AD.dcd,AD.dc));SOA()}
const TAU_=2*Math.PI;
/* ================= cronómetro y calibre, en la mesa ================= */
// detrás de la polea quedaba tapado: a la derecha, delante de la balanza, se ve entero y la puerta no llega
const CRO=cronoM(MX(.3400,0,-.1730,0,-.22),[[13,31],[21,39],[33,34],[40,18],[42,-6],[37,-30],[20,-45],[-8,-49],[-33,-37],[-42,-12],[-41,14],[-32,33],[-20,39],[-12,33]]);
CAL_T.applyMatrix4(mul(MX(-.0300,.0004,.0905,0,-.035),MX(0,0,0,-Math.PI/2)));
/* ================= la balanza, detrás, a la derecha, por fuera de donde llega la puerta ================= */
ayz('bal');const BAL=balL(SC);ayz('');BAL.g.position.set(.3020,0,-.3000);BAL.g.rotation.y=.09;BAL.g.userData.noFit=true;
// el lazo del hilo, de donde se descuelga el portapesas
const LZO=new THREE.Mesh(new THREE.TorusGeometry(.0023,.00028,6,22),HIM);LZO.visible=false;LZO.userData.noFit=true;SC.add(LZO);
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[PTA,ROT,PES.g,POL,...ALI.todo,DIS.p,EMB.g,CAL,...CRO.t.map(q=>q.g)])LUZ.movil(o);LUZ.pared();muebleMate();mesaLisa();revela();reflejoLigero();alcance();
