/* ================= medidas y valores del montaje ================= */
// Como en la figura de la ficha: el plato, sobre su cojín de aire; el disparador y la polea, en mordazas del canto de la mesa; la puerta fotoeléctrica, en una base que se mueve alrededor.
// Ángulos en la mesa: de x hacia z, que es hacia donde gira el plato. YD: cara de arriba del plato; RD, su radio; RH, el del haz; RB, el de la base de la puerta
const HP=COD.q('momento-angular','Y14Wpgi+jxlt5MMTO96b4rtkoD7q882RnUPEUBZm/Oasmv4YDappqh2+vwGS29Q3TBpDCes8xQbzshVwcmD1wMIJvvEikU9L5ZUdGEUV1YPENcFZLP4UNJyyg2poOaOtsk6vRs0t66UE8D9DLC7TmBH2FvdVBu4hcA=='),RG=[HP.r1,HP.r2,HP.r3];
const ZE=SCN.edge.z,TH=SCN.edge.t,YD=.1970,TD=.0032,RD=.175,RH=.195,RB=RH+.077,ZP=ZE+ZMO,RP=.198,AP=Math.PI-Math.asin(ZP/RP),A0=AP-(7.5+.55)*DEG,YH=YD+.022; // AP, A0: ángulos del pasador y del centro de la pantalla en reposo; YH: altura del centro del haz
const pol=(r,a,y=0)=>V3(r*Math.cos(a),y,r*Math.sin(a));
/* ================= el plato, con su pantalla y las tres poleas acanaladas ================= */
const ROT=new THREE.Group();SC.add(ROT);
const DM=mat('#f5f5f2',.42,0,{nocast:true,id:'plt',uniforms:uD,head:'float gMt=1.;'+GLSL_NUM,after:'radiance*=gMt;',frag:`{vec2 p=vOP.xz*1000.;float r=length(p),px=max(length(fwidth(p))*.71,1e-4),d=mod(atan(p.y,p.x)*57.29578+360.,360.),k=.01745329*max(r,1.);
 if(vON.y>.7){float a=abs(mod(d,30.)-15.),s=clamp((7.5-a)*k/px+.5,0.,1.)*clamp((143.5-r)/px+.5,0.,1.)*clamp((r-27.)/px+.5,0.,1.);
  float f1=clamp((k/px-1.6)/1.4,0.,1.),f5=clamp((5.*k/px-1.6)/1.4,0.,1.),in1=clamp((173.6-r)/px+.5,0.,1.),t=tick(d*k,k,.10,px)*clamp((r-169.6)/px+.5,0.,1.)*f1;t=max(t,tick(d*k,5.*k,.12,px)*clamp((r-167.4)/px+.5,0.,1.)*f5);t=max(t,tick(d*k,10.*k,.15,px)*clamp((r-165.6)/px+.5,0.,1.));t*=in1;
  float j=floor(d/10.+.5),n=num(vec2((10.*j-d)*k/4.6,(164.-r)/4.6),10.*mod(j,36.))*clamp((4.6/px-3.)/3.,0.,1.);float d0=d>180.?d-360.:d;float l=box(d0*k,.16,px)*step(48.,r)*clamp((160.-r)/px+.5,0.,1.);
  float w=clamp((.0010/max(px*.001,1e-7)-.7)/1.6,0.,1.);float g=texture2D(tN,vOP.xz*31.).r;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.028,.058)*(1.+(g-.5)*.22*w),s);roughnessFactor=mix(roughnessFactor,.55,s);gMt=1.-.72*s;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.016),max(max(t,n),l*.9));vec4 u1=texture2D(tN,vOP.xz*2.3),u2=texture2D(tN,vOP.xz*9.1+.3);roughnessFactor=clamp(roughnessFactor*(.86+.30*u1.g)+u2.b*.14+u1.b*.10,.08,1.);diffuseColor.rgb*=.965+.05*u1.g;}}`});
const DB=new Body(ROT);DB.add(lathe([[0,YD-TD],[RD,YD-TD],[RD,YD-.00002],[0,YD-.00002]],.0007,150,{cell:.0125,fs:2}),mat('#eceae4',.42,0,{cloud:.25,scr:.35,dust:.02,id:'plc'}));DB.add(new THREE.RingGeometry(.030,RD-.0007,150,18).rotateX(-Math.PI/2).translate(0,YD,0),DM);DB.done();
// eje con tres canales: de abajo arriba, el grande, el mediano y el pequeño. GY: altura del centro de cada canal sobre el plato; HU: las cuatro piezas en que se corta, para ver el canal que se mide
const GY=[.0120,.0074,.0028],HU=[];{const Y=YD+.0001,cor=(r,a,b)=>[[0,a],[r,a],[r,b],[0,b]],L=[[[.0485,0,.0010],[RG[2],.0010,.0046]],[[.0485,.0046,.0056],[RG[1],.0056,.0092]],[[.0335,.0092,.0102],[RG[0],.0102,.0138]]];
 for(const q of L){const B=new Body(ROT);for(const [r,a,b] of q)B.add(lathe(cor(r,Y+a,Y+b),b-a<.002?.00022:.00010,120,{cell:.010}),b-a<.002?MQ.tof:MQ.tor);HU.push(B.done())}
 const B=new Body(ROT);B.add(lathe([[0,Y+.0138],[.0185,Y+.0138],[.0185,Y+.0176],[.0172,Y+.0188],[.0050,Y+.0190],[.0044,Y+.0182],[0,Y+.0180]],.0004,110,{cell:.008}),MQ.tor);HU.push(B.done())}
// pantalla: chapa de plástico de 15° que sobresale del borde y corta el haz; una lengüeta con la raya del centro queda encima del plato, en el cero de la escala
const MSK=new Body(ROT);{const pl=mat('#d5d2c2',.44,0,{grain:.000016,gs:.020,cloud:.22,scr:.35,dust:.02,id:'psk'}),se=(r0,r1,a,n=9)=>{const p=[];for(let i=0;i<=n;i++){const t=(-a+2*a*i/n)*DEG;p.push([r1*Math.cos(t),r1*Math.sin(t)])}for(let i=n;i>=0;i--){const t=(-a+2*a*i/n)*DEG;p.push([r0*Math.cos(t),r0*Math.sin(t)])}return p},pl0=(q,y,t)=>MSK.add(placaR(q,t,.0003,[],2,.010),pl,MX(0,y,0,-Math.PI/2));
 pl0(se(176.0,213,7.5),YD-.0022,.0014);pl0(redon([[158.5,-8.6,4],[182,-8.6,1],[182,8.6,1],[158.5,8.6,4]],1,4),YD+.0001,.0010);pl0(redon([[176.1,-9.4,.5],[182,-9.4,1],[182,9.4,1],[176.1,9.4,.5]],.5,2),YD-.0009,.0013);
 for(const s of[-1,1]){pl0(redon([[164,s*12-5,2],[177.6,s*12-5,.5],[177.6,s*12+5,.5],[164,s*12+5,2]],1,3),YD-TD-.0013,.0012);pl0(redon([[176.1,s*12-5,.5],[178.4,s*12-5,.5],[178.4,s*12+5,.5],[176.1,s*12+5,.5]],.4,2),YD-TD-.0013,TD+.0004)}
 rotulo(MSK,.0315,.0440,12,(x,w,h)=>{x.fillStyle='#17191c';x.fillRect(0,h/2-.45,w,.9);x.save();x.translate(w-4.2,h/2-9.5);x.rotate(-Math.PI/2);x.textAlign='center';x.font='600 2.6px '+FONT;x.fillText('PANTALLA',0,0);x.restore();x.save();x.translate(w-4.2,h/2+9.5);x.rotate(-Math.PI/2);x.textAlign='center';x.font='600 2.6px '+FONT;x.fillText('0,262 rad',0,0);x.restore()},'psk',MX(.18215+.01575,YD-.00076,0,-Math.PI/2));
 rotulo(MSK,.0232,.0160,14,(x,w,h)=>{x.fillStyle='#17191c';x.fillRect(0,h/2-.4,w,.8);for(const s of[-1,1])for(let i=1;i<4;i++)x.fillRect(1.6,h/2+s*i*2.15-.13,i===3?6.8:5,.26)},'psl',MX(.15880+.0116,YD+.00113,0,-Math.PI/2))}MSK.done();
/* ================= cojín de aire, trípode y manguera ================= */
const TX=-.0050,TZ=-.0145,YB=YD-TD-.0006,EST=new Body(SC);
EST.add(lathe([[0,YB-.0350],[.0262,YB-.0350],[.0270,YB-.0340],[.0270,YB-.0268],[.0300,YB-.0246],[.0446,YB-.0096],[.0470,YB-.0080],[.0470,YB],[0,YB]],.0009,96,{cell:.010}),MQ.tor);
tripodeP(EST,TX,TZ,88*DEG,MQ.tri=mat('#20262d',.36,.05,{grain:.000075,gs:.016,cloud:.30,scr:.34,wear:.60,wcol:'#6d747b',dust:.07,id:'mqi'}));varilla(EST,TX,TZ,.0200,YB-.0340);
// tubo acodado negro, manguito gris y manguera, que pasa por encima del canto y baja hasta el soplador
const HOS=[[.0045,YB-.0330,.0085],[.0045,YB-.0480,.0088],[.0072,YB-.0690,.0150],[.0155,YB-.0850,.0325],[.0250,YB-.0960,.0530]];
EST.add(tube(HOS,.0182,60,30),MQ.pvc).add(lathe([[.0180,YB-.0420],[.0199,YB-.0420],[.0199,YB-.0345],[.0180,YB-.0345]],.0006,56,{cl:true}),MQ.pvc,MX(.0045,0,.0085));
{const a=V3(...HOS[3]),b=V3(...HOS[4]),d=b.clone().sub(a).normalize(),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d),m=new THREE.Matrix4().compose(a.clone().addScaledVector(d,.0030),q,V3(1,1,1));EST.add(lathe([[.0176,0],[.0206,0],[.0208,.0300],[.0202,.0440],[.0170,.0440]],.0010,56,{cl:true}),MQ.man0,m);EST.HB=a.clone().addScaledVector(d,.0400);EST.HD=d}
EST.done();
const HOA=[EST.HB,[.0452,.0640,.1050],[.0560,.0375,.1430],[.0592,.0060,.1770],[.0588,-.0400,.1905],[.0575,-.1200,.1915],[.0560,-.2150,.1890]].map(q=>Array.isArray(q)?V3(...q):q),HOC=new THREE.CatmullRomCurve3(HOA,false,'centripetal'),HOU=new Body(SC);HOU.add(manguera(null,.0164,.0014,.0086,24,HOC),MQ.man);HOU.done();
// lo que queda por debajo de la vista: el final de la manguera y el soplador, en el suelo. No da sombra ni cuenta para el encuadre
const SOP=new Body(SC);SOP.g.userData.noFit=true;{const N=(c,r,m,id,o)=>mat(c,r,m,Object.assign({nocast:true,id:'s'+id},o)),ne=N('#1d1f22',.55,.1,'ne'),gr=N('#b9bdbf',.40,.5,'gr'),pu=N('#0c0d0e',.7,0,'pu'),pn=N('#27292c',.45,.1,'pn'),hs=mat('#8b9395',.30,0,{nocast:true,uv:true,id:'shs',frag:'diffuseColor.rgb*=mix(.80,1.16,smoothstep(0.,.9,vUU.y));'}),X=.250,Y=-.6552,Z=.330;
 const e=HOC.getPointAt(1),t=HOC.getTangentAt(1),c=new THREE.CatmullRomCurve3([e,e.clone().addScaledVector(t,.05),V3(.0560,-.40,.1960),V3(.0600,-.52,.2150),V3(.0840,-.5880,.2620),V3(.1220,-.5820,.3100),V3(X-.1010,-.5720,Z)],false,'centripetal');SOP.add(manguera(null,.0164,.0014,.0086,16,c),hs);
 {const q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t),m=new THREE.Matrix4().compose(e,q,V3(1,1,1));SOP.add(lathe([[.0160,-.018],[.0196,-.018],[.0196,.018],[.0160,.018]],.0010,40,{cl:true}),hs,m)}
 SOP.push(MX(X,Y,Z));SOP.add(rbox(.200,.165,.260,.004,.05),ne,MX(0,.0900,0)).add(rbox(.186,.150,.0020,.0008,.05),pn,MX(0,.0900,.1305)).add(lathe([[0,0],[.0160,0],[.0160,.0160],[.0140,.0180],[0,.0180]],.0010,40,{mod:KN(22,.06),r0:.015}),pu,MX(-.010,.0960,.1315,Math.PI/2)).add(rbox(.0140,.0220,.0060,.001,.01),N('#8e2320',.4,0,'ro'),MX(.0420,.0520,.1330)).add(ring(.0160,.0230,-.0060,.0300,.0010,40),pu,MX(-.1000,.0830,0,0,0,Math.PI/2));
 for(const s of[-1,1])SOP.add(cyl(.0060,.1720,.2000,.0006,16),gr,MX(s*.050,0,0));SOP.add(rbox(.118,.0100,.0200,.0040,.02),gr,MX(0,.2030,0));for(const s of[-1,1])for(const q of[-1,1])SOP.add(cyl(.0120,.0002,.0090,.001,18),pu,MX(s*.080,0,q*.105));for(let i=0;i<9;i++)SOP.add(rbox(.0008,.0050,.120,.0002,.05),pu,MX(.1003,.050+i*.011,0));SOP.pop()}SOP.done();
/* ================= mordazas, disparador y su cable ================= */
const XPN=RP*Math.cos(AP),XDS=XPN-mm(DS.x),YDS=YD+.0050-mm(DS.pin)-mm(DS.h)/2,XQ=.2760,MOR=new Body(SC);mordazaP(MOR,XDS+mm(DS.v),ZE,TH);mordazaP(MOR,XQ,ZE,TH);varilla(MOR,XDS+mm(DS.v),ZP,-.1040,YDS-.0200);
const DIS=disparador(SC);DIS.g.position.set(XDS,YDS,ZP);
const x0=XPN,y0=YDS-mm(DS.h)/2-.0150,CDI=new THREE.CatmullRomCurve3([V3(x0,y0+.004,ZP),V3(x0,y0-.010,ZP),V3(x0-.0035,.080,ZP+.0060),V3(x0-.0135,.030,ZP+.0220),V3(x0-.0225,-.025,ZP+.0290),V3(x0-.0250,-.080,ZP+.0230)],false,'centripetal');MOR.add(new THREE.TubeGeometry(CDI,90,.0019,10,false),M.cab);
const EMB=(()=>{const p=CDI.getPointAt(1),t=CDI.getTangentAt(1),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),t);return emboloP(MOR,SC,new THREE.Matrix4().compose(p,q,V3(1,1,1)))})();MOR.done();
/* ================= la polea, el hilo y las pesas ================= */
// POL: gira alrededor de su varilla para que la rueda quede en línea con el hilo; al cambiar de canal sube o baja con él
const POL=new THREE.Group();SC.add(POL);POL.position.set(XQ,0,ZP);const PLB=new Body(POL);varilla(PLB,0,0,-.1040,YD-.0400-PO.r+GY[2]);PLB.done();const PLE=poleaP(POL);PLE.g.position.x=PO.v;
const HIM=hiloM({c:'#3a3b3e',ro:.5}),QA=Math.atan2(ZP,XQ),QD=Math.hypot(XQ,ZP),BET=g=>QA+Math.asin(RG[g]/QD); // dirección del hilo con cada canal
const HL1=hiloL(SC,HIM),HL2=hiloL(SC,HIM),HAR=new THREE.Mesh(new THREE.TorusGeometry(PO.r,.00028,6,22,Math.PI/2),HIM);PLE.g.add(HAR);
const PES=pesas(SC,9);
// el hilo enrollado en cada canal, en hélice desde el cabo de dentro: según gira el plato se acorta por el de fuera, que es por donde sale
const NVU=3.4,DEV=RG.map((r,i)=>{const S=Math.round(NVU*64),R=r+.00030,p=[];for(let k=0;k<=S;k++){const u=k/S*NVU*2*Math.PI;p.push(V3(R*Math.cos(u),YD+GY[i]-.00105+.00060*k/S*NVU,R*Math.sin(u)))}const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),S,.00028,6,false),m=new THREE.Mesh(g,HIM);ROT.add(m);return {m,S}});
/* ================= la puerta fotoeléctrica, su base y sus cables ================= */
const PTA=new THREE.Group();SC.add(PTA);PTA.position.y=YH;const LED=ledDisp(),PFB=new Body(PTA),MPF=MX(0,0,0,0,0,-Math.PI/2);
PFB.push(MPF);puertaF(PFB,LED,{k:'pf',modo:1});clavA(PFB,pfSock(PFS.ini,-50*DEG),M.blu);clavA(PFB,pfSock(PFS.par,-115*DEG),M.red);clavA(PFB,pfSock(PFS.mas,-45*DEG),M.pla);clavA(PFB,pfSock(PFS.men,-62*DEG),M.pla);PFB.pop();
varilla(PFB,-.077,0,-YH+.0300,-.0846);PFB.push(MX(0,-YH,0));tonelG(PFB,-.077,0,2.4);PFB.pop();PFB.done();
const HAZ=new THREE.Mesh(new THREE.PlaneGeometry(.0300,.00042).rotateX(-Math.PI/2).translate(.0150,YD+.0016-YH,0),new THREE.MeshBasicMaterial({color:lin('#e02a1c'),toneMapped:false,depthTest:false,transparent:true}));HAZ.renderOrder=30;HAZ.visible=false;HAZ.userData.noFit=true;PTA.add(HAZ); // solo se ve en el recuadro: el radio del haz sobre la escala
const CAR=new CabV(M.red,.0018,150),CAZ=new CabV(M.blu,.0018,150),CA1=new CabV(M.gom,.0012,130,6),CA2=new CabV(M.gom,.0012,130,6);
clavA(MOR.x2=new Body(SC),mul(MX(XDS,YDS,ZP),Mm(-DS.w/2,-4,0,0,-Math.PI/2)),M.blu);clavA(MOR.x2,mul(MX(XDS,YDS,ZP),Mm(DS.w/2,-4,0,0,Math.PI/2)),M.red);MOR.x2.done();
// los cables siguen a la puerta: del disparador a la puerta, tumbados en la mesa por debajo del plato; los de la alimentación, por fuera, hasta el canto de atrás
function cables(A){PTA.updateMatrixWorld(true);const M0=mul(PTA.matrixWorld,MPF),ex=(s,g)=>{const m=mul(M0,pfSock(s,g));return [enM(m,CLE),enM(m,[0,-.0240,.0275])]},P=q=>[q.x,q.y,q.z],md=(s,q)=>enM(mul(MX(XDS,YDS,ZP),Mm(s*DS.w/2,-4,0,0,s*Math.PI/2)),q);
 for(const [c,s,g,sd,r,dz] of[[CAZ,PFS.ini,-50*DEG,-1,.2060,0],[CAR,PFS.par,-115*DEG,1,.1930,.004]]){const [a,b]=ex(s,g),p=[md(sd,CLE),md(sd,[0,-.0260,.0290])];if(sd<0)p.push([-.1745,.0880,.1600],[-.1830,.0450,.1360],[-.1895,.0150,.1100],[-.1945,.0030,.0860]);else p.push([-.0390,.0600,.1600],[-.0410,.0140,.1240],[-.0560,.0022,.0900],[-.0900,.0020,.0790],[-.1270,.0020,.0850]);
  const a0=(sd<0?164:153)*DEG,a1=A-(sd<0?2:4)*DEG;for(let i=0,n=Math.max(1,Math.ceil((a1-a0)/(16*DEG)));i<=n;i++){const t=a0+(a1-a0)*i/n;if(a1>a0||i===n)p.push(P(pol(r,Math.max(t,a1>a0?0:a1),.0020)))}
  p.push(P(pol(r+.013,A+7*DEG,.0024)),P(pol(RB-.014+dz,A+(sd<0?11.8:15.6)*DEG,.0120)),P(pol(RB-.002+dz,A+(sd<0?11.0:13.8)*DEG,.0700)),b,a);c.pon(p,{s:.013})}
 // los de la alimentación, negros, van pegados uno a otro desde que salen de las clavijas
 const x=cl(1.22*RB*Math.cos(A),-.352,.352),z0=SCN.tbl.z0,o=pol(1,A),u=pol(1,A+Math.PI/2),q=(r,h,y)=>[o.x*r+u.x*h,y,o.z*r+u.z*h],R=.324,D=q(R,.058,.0750),dx=x-D[0],dz=z0-D[2],L=Math.hypot(dx,dz),t=(k,y)=>[D[0]+dx/L*k*Math.min(1,L/.20),y,D[2]+dz/L*k*Math.min(1,L/.20)],
  F=[q(R-.020,.050,.150),D,t(.012,.0340),t(.032,.0110),t(.062,.0018),[D[0]+dx*.62+(A>300*DEG?.016:-.010*Math.cos(A)),.0014,D[2]+dz*.62],[D[0]+dx*.87,.0014,D[2]+dz*.84],[x,.0014,z0+.020],[x,.0004,z0-.0020],[x,-.0150,z0-.0115],[x,-.0700,z0-.0130],[x,-.3000,z0-.0135]];
 [[CA1,PFS.mas,-45*DEG,F],[CA2,PFS.men,-62*DEG,paralelo(F,-.0027)]].forEach(([c,s,g,f])=>c.pon([...ex(s,g),...f],{s:.013}))}
/* ================= cronómetro y calibre, en la mesa ================= */
const CRO=stopwatch(MX(.1590,0,.0800,0,-.16),[[4,36],[2,42],[-10,46.5],[-28,48],[-42,43],[-46,33],[-39,27],[-29,31],[-16,38],[-4,36]]);
CAL_T.applyMatrix4(mul(MX(.3692,.0004,.1150,0,1.409),MX(0,0,0,-Math.PI/2)));
/* ================= lo que se mueve: su sombra va con ello ================= */
for(const o of[PTA,MSK,PES.g,POL,CAR.B,CAZ.B,CA1.B,CA2.B,DB,...HU,DIS.p,EMB.g])LUZ.movil(o);
