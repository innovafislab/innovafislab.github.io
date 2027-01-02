/* ================= medidas y valores del montaje ================= */
// Como en la foto de la ficha, con los aparatos del laboratorio de la URJC: el disco, atornillado por uno de sus agujeros al eje de un muelle espiral; el soporte del eje, en un trípode; a la izquierda, la puerta fotoeléctrica en su base.
// AX: dónde está el eje. YD: cara de arriba del disco; TD, su grosor; RD, su radio. AH: distancia de cada agujero al centro. FHZ: del borde del disco al haz. El disco sale del eje hacia −x
const HP=COD.q('steiner','Y14Wpgi+jxlt5MMTO9Ob4rtlvCDootCOgVzHTBMz+PnojMYKaKxtsB2jvx2K3MouUXlBde9+2g2Soxdycn/wzccdp/N5mi9S4JIIXUIDsYXEKcRCaO8I'),RD=HP.R,AH=(()=>{const r=COD.r('agujeros');return [0,1,2,3,4].map(i=>i?mm(30*i+(r()-.5)*.5):0)})();
const AX=.115,YD=SCN.yp,TD=.0045,YH=YD+.0110,FHZ=.0090,BX=a=>AX-RD-a-FHZ;
const pol=(r,a,y=0)=>V3(AX+r*Math.cos(a),y,-r*Math.sin(a));
/* ================= el disco ================= */
// ROT gira con el eje; DIS, dentro, se desplaza según el agujero por el que se sujeta. x, z del disco: desde su centro; los agujeros, en la línea z = 0
const ROT=new THREE.Group();SC.add(ROT);ROT.position.set(AX,0,0);const DIS=new THREE.Group();ROT.add(DIS);DIS.position.y=YD;
const XH=[-4,-3,-2,-1,0,1,2,3,4].map(i=>Math.sign(i)*AH[Math.abs(i)]),RHO=.0030;
// uPo: altura de la tuerca sobre el disco (m); el hueco oscuro que deja a su alrededor es lo que tapa un círculo a esa altura
/* La sombra de la puerta en la cara de arriba: en la sala está quieta, y el disco y la lengüeta giran por debajo; se calcula una vez, y va con la puerta (BAKE.cara, motor/luz.js). La de la tuerca, que está siempre en el eje, aparte: cuánta luz quita (CAT); se apaga según sube la tuerca (uNu), al cambiar de agujero. CAF: lo que llevan los materiales que están en esa cara */ const PTA=new THREE.Group(),CAD=BAKE.cara({x:AX,y:YD,z:0,l:.61,da:()=>CDP,con:PTA}),CAT=BAKE.cara({x:AX,y:YD,z:0,l:.17,n:COARSE?128:192,da:()=>[PMB],una:true}),uNu={value:1},CAU=Object.assign({tCt:CAT.u.tCa,uCt:CAT.u.uCa,uNu},CAD.u),CAH='uniform sampler2D tCa,tCt;uniform vec4 uCa,uCt;uniform float uNu;',CAF=`if(uCa.z>0.){vec2 q=(vWP.xz-uCt.xy)*uCt.zw,f=smoothstep(vec2(0.),vec2(.08),min(q,1.-q));IR=textureLod(tCa,(vWP.xz-uCa.xy)*uCa.zw,0.)*mix(vec4(1.),textureLod(tCt,q,0.)*vec4(${CAT.e0.map(v=>(1/v).toFixed(5))}),f.x*f.y*uNu);${MLU.r}}`;const uPo={value:.0018},DM=mat('#c6c5c0',.62,0,{nocast:true,id:'dst',uniforms:Object.assign({uPo},uD,CAU),after:'radiance*=.35;',head:'uniform float uPo;'+CAH+GLSL_NUM+TIN,frag:CAF+`{vec2 g=vWP.xz-vec2(${AX.toFixed(4)},0.);float r=dot(g,g),h=uPo*uPo,s=h+r+.000231;IR.rgb*=1.-.27*(1.-(h+r-.000231)/sqrt(max(s*s-.000924*r,1e-14)));}
{vec2 p=vOP.xz*1000.,ax=dFdx(p),ay=dFdy(p);float r=length(p),R=${(RD*1000).toFixed(3)},d=atan(p.y,p.x)*57.29578,k=.01745329*max(r,1.);vec2 er=p/max(r,1.),et=vec2(-er.y,er.x);float pr=max(length(vec2(dot(er,ax),dot(er,ay))),1e-4),pt=max(length(vec2(dot(et,ax),dot(et,ay))),1e-4),wx=max(length(vec2(ax.x,ay.x)),1e-4),wy=max(length(vec2(ax.y,ay.y)),1e-4),e1=bor(R-.8-r,pr);
 float t=rayT(d*k,5.*k,.34,pt)*bor(r-(R-10.6),pr);t=min(1.,t*(1.5-.5*t));
 float az=abs(p.y),axx=abs(p.x),m=box(az,1.05,wy)*bor(axx-(R-9.5),wx);m=max(m,box(axx,1.25,wx)*bor(az-(p.y<0.?R-47.:R-13.),wy));t=max(t,m)*e1;
 vec4 u1=texture2D(tN,vOP.xz*2.3),u2=texture2D(tN,vOP.xz*9.1+.3),u3=texture2D(tN,vOP.xz*37.);
 // cercos que deja la tuerca alrededor de los agujeros donde se atornilla
 float h=clamp(floor(p.x/30.+.5),0.,4.),c=length(p-vec2(30.*h,0.)),w=smoothstep(14.8,13.6,c)*smoothstep(7.5,13.2,c)*(.35+.9*u2.g);
 diffuseColor.rgb*=.985+.022*u1.g-.030*w;roughnessFactor=clamp(roughnessFactor*(.95+.10*u1.g)-.05*w,.08,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.017,.020)*(1.+.5*u3.r),t);roughnessFactor=mix(roughnessFactor,.45,t);}`}),DB=new Body(DIS);ayz('dsc');
{const n=170,R=RD-.0007;
 DB.add(tapaR(R,n,.010,XH.map(x=>[x,RHO+.0004])).rotateX(-Math.PI/2),DM);const pl=mat('#c1bfb9',.60,0,{cloud:.10,scr:.14,dust:.02,id:'dsc',frag:'if(vON.y<-.7){float r=length(vWP.xz-vec2('+AX.toFixed(4)+',0.));IR=mix(IR,vec4('+MLU.e0+'*vec3(.31,.33,.36)*(1.-.34*exp(-r/.030)),.5),.86);}'});
 DB.add(tapaR(R,n,.015,XH.map(x=>[x,RHO+.0004])).rotateX(Math.PI/2).translate(0,-TD,0),pl).add(lathe([[RD-.0016,-TD],[RD,-TD],[RD,-.00001],[RD-.0016,-.00001]],.0007,n,{cell:.003,fs:2}),pl);
 for(const x of XH)DB.add(lathe([[RHO+.0004,0],[RHO,-.0004],[RHO,-TD+.0004],[RHO+.0004,-TD]],.0001,32),pl,MX(x,0,0))}DB.done();
// la lengüeta que corta el haz: tira de cartulina blanca pegada con cinta adhesiva en la línea de los agujeros
ayz('len');const LEN=new Body(DIS),LW=.0080,LX=.0215;{const car=mat('#f1efe6',.80,0,{grain:.00002,gs:.008,cloud:.25,scr:.15,dust:.02,id:'dcr',uniforms:CAU,head:CAH,frag:'if(vON.y>.5)'+CAF}),cin=mat('#f3eedb',.13,0,{transparent:true,opacity:.34,depthWrite:false,nocast:true,polygonOffset:true,polygonOffsetFactor:-2,id:'dcn',order:2,uniforms:CAU,head:CAH,frag:CAF+'{vec4 a=texture2D(tN,vOP.xz*21.);diffuseColor.a*=.75+.7*a.g;normal=bumpN(normal,-vViewPosition,(a.g-.5)*.00012);}'}),x1=RD-.0480,x2=RD+LX;
 LEN.add(rbox(x2-x1,.0005,LW,.0002,.008),car,MX(-(x1+x2)/2,.0003,0));LEN.add(new THREE.PlaneGeometry(.0190,.0380,6,10).rotateX(-Math.PI/2),cin,MX(-(RD-.0125),.00062,0)).add(new THREE.PlaneGeometry(.0190,.0300,6,8).rotateX(-Math.PI/2),cin,MX(-(RD-.0400),.00062,0));
 const bor=mat('#d8d5c8',.4,0,{transparent:true,opacity:.34,depthWrite:false,nocast:true,polygonOffset:true,polygonOffsetFactor:-3,id:'dcb',order:3,uniforms:CAU,head:CAH,frag:CAF});for(const [x,l] of[[RD-.0125,.0380],[RD-.0400,.0300]])for(const s of[-1,1]){LEN.add(new THREE.PlaneGeometry(.00030,l).rotateX(-Math.PI/2),bor,MX(-x+s*.0095,.00066,0)).add(new THREE.PlaneGeometry(.0190,.00030).rotateX(-Math.PI/2),bor,MX(-x,.00066,s*l/2))}}LEN.done();
/* ================= el eje con su muelle espiral, en su soporte y en el trípode ================= */
// YS: cara de abajo del soporte; HS, su alto; ASO: hacia dónde queda su columna (de x hacia atrás), para que se vea el muelle; el hueco del muelle va de YS + HB a YS + HS − HB. El eje, cromado, pasa por los dos brazos y acaba en un casquillo, en el que apoya el disco, y en una espiga roscada
const YS=.0760,HS=.0940,HB=.0240,YM=YS+HS/2-.0010,ASO=.62,EST=new Body(SC);tripodeP(EST,AX,0,142*DEG);ayz('sop');varilla(EST,AX,0,.0200,YS+.004);
EST.push(MX(AX,0,0,0,ASO));{const bz=(y0,y1,r,t)=>EST.add(lathe([[0,y0],[r,y0],[r,y1],[0,y1]],t,56,{cell:.010,fs:3}),MQ.nav);
 // brazos: el cubo, de sección redonda, y la viga hasta la columna
 bz(YS,YS+HB,.0172,.0030);bz(YS+HS-HB,YS+HS,.0172,.0030);const ala=placaR(redon([[-2,-15.2,0],[44,-15.2,3],[44,15.2,3],[-2,15.2,0]],.2,4),HB-.0030,.0028,[],3,.011);for(const y of[YS+.0015,YS+HS-HB+.0015])EST.add(ala,MQ.nav,MX(0,y,0,-Math.PI/2));
 // columna, con un resalte por detrás que se estrecha arriba y abajo
 EST.add(rbox(.0160,HS-.0004,.0330,.0036,.011,3),MQ.nav,MX(.0480,YS+HS/2,0)).add(rbox(.0090,HS-.0180,.0290,.0030,.011,3),MQ.nav,MX(.0575,YS+HS/2,0));
 // rodamientos: aro de acero en cada cubo
 ayz('sop.rod');for(const y of[YS+HS-.0004,YS+HB-.0004])EST.add(ring(.0050,.0092,y,y+.0010,.0003,40),M.ste).add(ring(.0040,.0052,y-.0010,y+.0003,.0002,36),M.blk2);
 // pletina que sujeta el extremo de fuera del muelle a la columna, con sus dos tornillos
 ayz('sop.anc');EST.add(rbox(.0022,.0300,.0150,.0006,.008),M.pla,MX(.0389,YM,.0010));for(const s of[-1,1])tornM(EST,mul(MX(.0379,YM+s*.0118,.0010),MX(0,0,0,0,0,Math.PI/2)),.0025,'ran',M.nik,.5+s);
 ayz('sop');EST.add(cyl(.0062,.0,.0100,.0006,28),MQ.nav,MX(-.0085,YS+HB*.5,.0100,Math.PI/2)).add(cyl(.0030,.0080,.0150,.0004,18,{cell:.001}),M.nik,MX(-.0085,YS+HB*.5,.0100,Math.PI/2))}EST.pop();EST.done();
// el muelle: una cinta de acero pavonado de 18 mm de ancho; se abre y se cierra con el giro (uFi), con su largo siempre igual
ayz('mue');const MUE=(()=>{const g=new THREE.Group();SC.add(g);g.position.set(AX,YM,0);g.rotation.y=ASO;const B=new Body(g),uFi={value:0},ri=.0074,ro=.0352,W0=6.35*2*Math.PI,H=.0180,e=.00026,N=300,mt=mat('#5b616b',.32,.55,{cloud:.05,scr:.10,dust:.02,uv:true,id:'mue',uniforms:{uFi},vhead:'uniform float uFi;',
  vert:`{float W=${W0.toFixed(4)}+uFi,s=uv.x,q=${(ro-ri).toFixed(5)}/(${(W0*(ri+ro)/2).toFixed(6)}/W-${ri.toFixed(5)})-1.,a=${(.10).toFixed(3)}-(1.-s)*W,r=${ri.toFixed(5)}+${(ro-ri).toFixed(5)}*pow(max(s,1e-5),q);vec3 n=vec3(cos(a),0.,-sin(a));transformed=n*(r+(uv.y-.5)*${(2*e).toFixed(6)})+vec3(0.,position.y,0.);if(abs(normal.y)<.5)vNormal=normalize(normalMatrix*(uv.y>.5?n:-n));}`,
  frag:'{float a=texture2D(tN,vec2(vUU.x*5.,vOP.y*63.)).a;diffuseColor.rgb*=.96+.08*a;roughnessFactor*=.94+.12*a;if(abs(vON.y)>.5){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.31,.33),.55);roughnessFactor=.34;}}'});
 const P=[],Q=[],I=[],U=[],pt=s=>{const a=.10-(1-s)*W0,r=ri+(ro-ri)*s;return [Math.cos(a),-Math.sin(a),r]};
 for(const sd of[1,0]){const o=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N),k=r+(sd-.5)*2*e;for(const y of[-H/2,0,H/2]){P.push(c*k,y,z*k);const u=sd?1:-1;Q.push(c*u,0,z*u);U.push(i/N,sd)}}for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=o+3*i+j,b=a+1,c=a+3,d=c+1;if(sd)I.push(a,b,c,b,d,c);else I.push(a,c,b,b,c,d)}}
 for(const y of[H/2,-H/2]){const o=P.length/3;for(let i=0;i<=N;i++){const [c,z,r]=pt(i/N);for(const sd of[0,1]){const k=r+(sd-.5)*2*e;P.push(c*k,y,z*k);Q.push(0,Math.sign(y),0);U.push(i/N,sd)}}for(let i=0;i<N;i++){const a=o+2*i;if(y>0)I.push(a,a+2,a+1,a+1,a+2,a+3);else I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 B.add(geo(P,Q,I,U),mt);
 // último tramo, ya fuera de la espiral, hasta la pletina. Con su propio material: el de la cinta enrolla en la espiral todo lo que lo lleva
 const [c,z,r]=pt(1),x0=c*r,z0=z*r;B.add(rbox(.0040,H,.0006,.0002,.01,1),mat('#5b616b',.32,.55,{cloud:.05,scr:.10,dust:.02,id:'mup'}),MX(x0+.0006,0,z0-.0002));B.done();sinLod(B);return {g,B,uFi}})();
/* ----- lo que gira con el disco: el eje, el casquillo y la espiga ----- */
ayz('eje');const EJE=new Body(ROT);EJE.add(cyl(.0040,YS+.0100,YD-TD-.0085,.0003,30,{cell:.012}),MP.cro).add(lathe([[0,YM-.0095],[.0072,YM-.0095],[.0072,YM+.0095],[0,YM+.0095]],.0006,30),M.nik).add(lathe([[0,YD-TD-.0100],[.0070,YD-TD-.0100],[.0088,YD-TD-.0086],[.0088,YD-TD-.00005],[0,YD-TD-.00005]],.0006,40,{cell:.006}),MP.cro).add(cyl(.0026,YD-TD-.001,YD+.0065,.0004,20),M.nik);
EJE.add(cyl(.0018,.0080,.0096,.0003,16),M.nik,MX(0,YD-TD-.0050,0,Math.PI/2)).add(rbox(.0024,.0005,.0010,.0001,.01,1),M.blk2,MX(0,YD-TD-.0050,.0096));EJE.done();
/* ----- la tuerca de sujeción: dos platillos moleteados y un cuello, niquelados ----- */
const POM=new THREE.Group();ROT.add(POM);POM.position.y=YD;const PMB=new Body(POM);ayz('tue');{const ni=MQ.niq=mat('#d8d3c7',.17,.95,Object.assign({cloud:.30,scr:.40,dust:.05,id:'niq',frag:SURCO(60,1)},TORNA(.16)));
 PMB.add(lathe([[.0030,.0001],[.0136,.0001],[.0142,.0008],[.0142,.0026],[.0136,.0032],[.0050,.0034],[.0046,.0038],[.0046,.0128],[.0052,.0133],[.0086,.0134],[.0092,.0140],[.0092,.0172],[.0086,.0178],[.0040,.0180],[.0034,.0174],[.0030,.0150],[0,.0150]],.0003,132,{cell:.006,mod:t=>1-.022*Math.pow(Math.abs(Math.sin(t*33)),.6),r0:.0088}),ni);PMB.add(cyl(.0029,.0080,.0151,.0002,18),M.blk2)}PMB.done();
/* ================= la puerta fotoeléctrica, su base y sus cables ================= */
SC.add(PTA);PTA.position.set(BX(0),YH,0);const LED=ledDisp(),PFB=new Body(PTA),MPF=MX(0,0,0,0,0,-Math.PI/2),PV=puertaV(PTA,PFB,LED,MPF,{k:'pf',per:true});PV.modo(3);
ayz('pf.dc');PFB.push(MPF);clavR(PFB,pfSock(PFS.mas),M.red);clavR(PFB,pfSock(PFS.men),M.pla);PFB.pop();ayz('pf.bas');
varilla(PFB,-.077,0,-YH+.0300,-.0846);PFB.push(MX(0,-YH,0));tonelG(PFB,-.077,0,-.9);PFB.pop();PFB.done();
// El cable de red no se queda cortado en el aire: entra en una toma del propio mueble, debajo de donde cae, como en Cuántica, Termodinámica y Electromagnetismo. RYT: altura del centro de las tomas; RZT: la cara de atrás del mueble
const RYT=-.150,RZT=TBL.z0+(SCN.edge?.069:.028),ENCM=mat('#f1f0ea',.38,0,{grain:.00001,gs:.02,cloud:.15,id:'enc'});
// dónde va la toma de un cable que cae en x: debajo, salvo que se salga del mueble o pise la junta de dos puertas
const tomaX=x=>{const c=(TBL.x0+TBL.x1)/2,h=RZT-TBL.z0+.0450;x=cl(x,TBL.x0+h,TBL.x1-h);const j=c+(Math.round((x-c)/.46-.5)+.5)*.46,d=x-j;return Math.abs(d)<.046?j+(d<0?-.046:.046):x};
// caeM(k, x, par): el último tramo del cable k, que llega al canto en x; pone su toma, con la clavija, en par. La toma no da sombra en el cálculo de la luz, porque el mueble tiene muy pocos puntos y le saldría una mancha, ni cuenta para el encuadre
const TOMM=new Map(),caeM=(k,x,par=SC)=>{const z=TBL.z0,e=tomaX(x),u=t=>x+(e-x)*t;let g=TOMM.get(k);if(!g){TOMM.set(k,g=new THREE.Group());g.userData.noFit=true;par.add(g);const T=new Body(g),q=z=>MX(0,RYT,RZT-z,0,Math.PI);T.add(rbox(.0700,.0800,.0090,.0030,.01,3),ENCM,q(.0045)).add(ring(.0195,.0228,0,.0030,.0006,40),ENCM,mul(q(.0088),AZ)).add(lathe([[0,0],[.0188,0],[.0188,.0060],[.0170,.0150],[.0150,.0260],[0,.0270]],.0020,40),M.pla,mul(q(.0094),AZ)).add(lathe([[0,.0100],[.0062,.0100],[.0062,.0210],[.0046,.0330],[0,.0330]],.0010,20),M.pla,MX(0,RYT,RZT-.0200)).done();T.noda=true;for(const c of T.casters)c.raycast=()=>{}}g.position.x=e;
 return [[x,.0010,z-.0020],[u(.05),-.0150,z-.0120],[u(.30),-.0470,z-.0110],[u(.70),-.0740,z+.0120],[e,-.0960,RZT-.0270],[e,RYT+.0300,RZT-.0200],[e,RYT+.0200,RZT-.0200]]};
// la alimentación sigue a la puerta: los dos hilos cortos, el conector que cuelga por detrás y el cable negro hasta el adaptador
ayz('ada.cab');const ADP=new Body(SC),MAD=MX(-.378,0,-.215,0,.86),AD=adapta(ADP,MAD),ALI=new Alim(130);ADP.g.userData.noFit=true;ayz('ada.red');cableAt(ADP,[AD.ac,AD.acd,[AD.acd[0]-.010,.0032,AD.acd[2]-.032],[AD.acd[0]-.004,.0030,(AD.acd[2]+SCN.tbl.z0)/2-.014],...caeM('ada',AD.acd[0]+.004,ADP.g)],ME_N,.0029);ADP.done();
// ADX: en el móvil en vertical el adaptador se arrima a la puerta, para que se vea entero
let ADX=0;const adx=p=>[p[0]+ADX,p[1],p[2]];
function cables(x){PTA.updateMatrixWorld(true);const M0=mul(PTA.matrixWorld,MPF),d=adx(AD.dcd);ALI.pon(M0,[x-.085,.1560,-.0810],V3(-.30,-1,-.12),[[x-.128,.0200,-.106],[x-.156,.0021,-.116],[x*.40+d[0]*.60-.066,.0021,-.140],d,adx(AD.dc)])}
/* ================= la regla, en la mesa ================= */
ayz('reg');const RGG=new THREE.Group();SC.add(RGG);const RGB=reglaP(RGG,200,25,.0010,{H:5.0,col:'#c3c6c8',ro:.30,me:.86}),MRG=mul(MX(-.1260,.0002,.1090,0,.045),MX(0,0,0,-Math.PI/2));RGG.applyMatrix4(MRG);ayz('');
/* ================= lo que se mueve: su sombra va con ello ================= */
// El disco, el eje y la tuerca giran sobre su eje y dan siempre la misma sombra (eje), salvo el disco cuando va sujeto por otro agujero, que entonces cambia de sitio; su luz se rehace un fotograma sí y otro no (turno). Con todo quieto se deja preparada la luz del conjunto (grupo): al soltarlo no hay que esperar (common/fis_luz.py)
DB.eje=EJE.eje=PMB.eje=true;DB.turno=0;EJE.turno=PMB.turno=1;BAKE.grupo=new Set([DB,LEN,EJE,PMB]);
const CDP=BODIES.filter(b=>{for(let o=b.g;o;o=o.parent)if(o===PTA||ALI.todo.some(q=>(q.g||q)===o))return true;return false}); // la puerta y sus cables
for(const o of[DIS,PTA,...ALI.todo,RGG,POM,EJE])LUZ.movil(o);LUZ.pared();mesaLisa();revela();reflejoLigero();alcance();
