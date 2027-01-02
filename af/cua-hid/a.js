/* ================= el soporte, con sus dos brazos aislados ================= */
const SOP=new THREE.Group();SC.add(SOP);const SOB=new Body(SOP);tripPH(SOB,XV,ZV,-Math.PI/2);SOB.add(cyl(.0050,.0180,.5200,.0009,30,{cell:.03}),M.ste,MX(XV,0,ZV));
// la pletina del brazo de arriba, aparte: al meter o sacar un tubo cede un poco (cam.js)
const PLCE=new THREE.Group();SC.add(PLCE);PLCE.position.set(.088,YU,ZT);const PLCB=new Body(PLCE);
for(const y of[YU,YL]){SOB.push(MX(0,y,ZT));brazoIN(SOB,.3360,y===YU?PLCB:null);SOB.pop();SOB.push(MX(XV,y,ZV));nuezBR(SOB,.0060,.0060,-1);SOB.pop()}
SOB.push(MX(XV,YR+mm(RG.H/2),ZV,0,Math.PI));nuezBR(SOB,mm(RG.H/2),mm(RG.T/2),-1);SOB.pop();SOB.done();PLCB.done();
/* ================= el tubo espectral ================= */
// Funda negra, con la rendija a la altura de la regla y la muesca de abajo, por la que asoma el rótulo del tubo
const FUN=new THREE.Group();SC.add(FUN);FUN.position.set(0,YT,ZT);const FNB=new Body(FUN);
{const w=Math.PI*13.5,h=120.5,o=[[-w,-h],[-5.3,-h],[-5.3,-90]];for(let i=1;i<12;i++){const t=Math.PI-Math.PI*i/12;o.push([5.3*Math.cos(t),-90+5.3*Math.sin(t)])}o.push([5.3,-90],[5.3,-h],[w,-h],[w,h],[-w,h]);FNB.add(cuCurva(cuExt(o,.0015,.0004,1,[cuRR(-2.3,-31.5,2.3,31.5,2.2,6).reverse()],.0040,36),.0120,.0135),CU.fnd);
 // dos aros de espuma, por dentro, la sujetan a las ampollas del tubo
 for(const y of[-.0800,.1070])FNB.add(ring(.0087,.0122,y,y+.0080,.0008,36),CU.neg);FNB.done()}
// k: 0, mercurio; 1, hidrógeno. Cada tubo está dos veces: en el soporte y tumbado en la mesa
// MES: dónde descansa cada uno: x, z y hacia dónde queda su extremo de abajo, el del rótulo (radianes, de +x hacia +z)
const MES=[[.168,.118,.36],[.155,.196,.36]],TUB=[0,1].map(k=>{const t=tuboES(SC,k);t.g.position.set(0,YT,ZT);return t}),TUS=[0,1].map(k=>{const t=tuboES(SC,k),[x,z,a]=MES[k],c=Math.cos(a),s=Math.sin(a);t.g.applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,1,0),V3(-c,0,-s),V3(-s,0,c)).setPosition(x,.0091,z));return t});
// lo que luce: el capilar, muy vivo; las ampollas, tenues; y el resplandor que se ve por la rendija
const LUM={cap:new THREE.MeshBasicMaterial({color:0,toneMapped:false}),amp:new THREE.MeshBasicMaterial({color:0,toneMapped:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),hal:new THREE.MeshBasicMaterial({color:0,toneMapped:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,map:canvasTex(64,256,(x,w,h)=>{const I=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i-31.5)/31.5,v=(j-127.5)/127.5,a=Math.exp(-u*u*9)*(.55+.45*Math.exp(-u*u*90))*Math.min(1,Math.max(0,(1-Math.abs(v))*7)),k=4*(j*w+i);I.data[k]=I.data[k+1]=I.data[k+2]=255*a;I.data[k+3]=255}x.putImageData(I,0,0)})}),
 // y el que deja alrededor, en el ojo y en la cámara
 ha2:new THREE.MeshBasicMaterial({color:0,toneMapped:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,map:canvasTex(128,128,(x,w,h)=>{const I=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i-63.5)/63.5,v=Math.max(0,Math.abs((j-63.5)/63.5)-.52)/.48,r=Math.min(1,Math.hypot(u,v)),a=Math.pow(1-r,2.6)/(1+18*u*u),k=4*(j*w+i);I.data[k]=I.data[k+1]=I.data[k+2]=255*a;I.data[k+3]=255}x.putImageData(I,0,0)})})};
const LUZ=new THREE.Group();SC.add(LUZ);LUZ.position.set(0,YT,ZT);{const a=(g,m,o,x=0,y=0,z=0)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.renderOrder=o;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};LUZ.add(q);return q};
 a(new THREE.CylinderGeometry(.0012,.0012,.0840,16,1,true),LUM.cap,5,0,-.0125);for(const [y,h] of[[-.0820,.0360],[.0570,.0360]])a(new THREE.CylinderGeometry(.0072,.0072,h,20,1,true),LUM.amp,108,0,y);a(new THREE.PlaneGeometry(.0150,.0720),LUM.hal,113,0,0,.0142);a(new THREE.PlaneGeometry(.0800,.1250),LUM.ha2,112,0,0,.0146)}
/* ================= la regla de un metro y sus dos cursores ================= */
// La regla se corre unos milímetros de un montaje a otro: lo que cae detrás del tubo es LAB.xt
const RGL=new THREE.Group();SC.add(RGL);RGL.position.set(-.330,YR,ZS);const RGB_=new Body(RGL);reglaIN(RGB_);RGB_.done();
const CMN=[[70,280],[380,578]],CUR=[-1,1].map((s,i)=>{const c=cuMov(SC,(B,mt)=>cursorIN(B,-s,mt(CU.cur)));for(const q of[c.casa,c.otro,c.g])q.position.set(0,YR,ZS);c.casa.position.x=mm(CMN[i][0]-330);c.otro.position.x=mm(CMN[i][1]-330);return c}); // CMN: por dónde corre cada uno (mm de la regla). El canto recto queda hacia fuera
/* ================= la red de difracción, en su portadiafragmas ================= */
// La red va en la cara de atrás de su placa, pegada al canto del disco que mira al tubo: los dos quedan a la distancia d de la regla
const RED=new THREE.Group();SC.add(RED);RED.position.set(0,0,ZS+.500-PDX);const REB=new Body(RED);REB.push(MX(0,YT,0,0,-Math.PI/2));porIN(REB);
REB.add(cuExt(cuRR(-25,-25,25,25,1.6,4),.0020,.0004,1,[cuRR(-18,-12,18,12,.6,2).reverse()],.010,34),CU.neg,ejeX(-.0009,0));cuRot(REB,.0400,.0080,22,(x,w,h)=>{x.fillStyle='#d9dbd8';cuT(x,'Red de difracción',w/2,5.4,4.2,'center',600)},'red',mul(MX(-.00095,-.0185,0,0,-Math.PI/2)));REB.pop();
REB.push(MX(0,0,PDV));tuboIN(REB,MX(0,0,0),.0470,.2060,1.1);tonelIN(REB,MX(0,0,0),.35);REB.pop();REB.done();
{const q=vidMesh(RED,new THREE.PlaneGeometry(.0358,.0238),cuVid({a:.03,e:.10,p:3,side:THREE.DoubleSide,k:.8,col:'#d9d6e6'}),111);q.position.set(0,YT,PDX-.0003)}
/* ================= la regla de madera, de la regla del tubo a la red ================= */
const RMX=-.0530,MAD=new THREE.Group();SC.add(MAD);MAD.position.set(RMX,0,ZS);const MAB=new Body(MAD);MAB.add(rbox(mm(RM.W),mm(RM.T),.6000,.0008,.024),mat('#bb9866',.55,0,{cloud:.2,scr:.25,id:'mal'}),MX(0,mm(RM.T/2)+.0002,.3000)).add(caraRG(.6000,mm(RM.W),.0005,.0006),CU.mad(600),mul(MX(0,mm(RM.T)+.0003,.3000),new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0))));MAB.done();
/* ================= la fuente de alta tensión y sus cables ================= */
const FAT=altaIN(SC);FAT.g.position.set(.520,0,-.030);FAT.g.rotation.y=-.20;FAT.g.updateMatrixWorld(true);
const CBV={},CBL=new Body(SC);{const F=FAT.g.matrixWorld.clone(),H=[],B=new Body(FAT.g),s=[0,2].map(i=>enMar(F,clavHV(B,FAT.sk(i))));B.done();
 const a=clavA(CBL,MX(.1436,YU+.0082,ZT,-Math.PI/2),'r'),b=clavA(CBL,MX(.1436,YL-.0082,ZT,Math.PI/2),'r'),r={r:.0022};
 CBV.b=cuTub(CBL,cuCab(b,s[1],[[.190,.040,ZT+.040],[.236,ZT+.100],[.330,.010],[.452,.128],[.560,.150],[.606,.060,.105]],r,H),M.red);
 CBV.a=cuTub(CBL,cuCab(a,s[0],[[.200,YU+.058,ZT+.012],[.268,YU+.066,ZT+.028],[.336,YU+.030,ZT+.044],[.372,YU-.070,ZT+.054],[.384,.240,ZT+.062],[.388,.110,ZT+.078],[.394,.024,ZT+.106],[.424,-.030],[.500,.088],[.580,.105],[.612,.075,.085]],r,H),M.red);
 {const m=mul(F,atM,MX(RIG[0],RIG[1],-AT.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cuCabRed(CBL,m,[[p.x+.01,-.420],[p.x+.02,-.490]])}CBL.done();sinTocar(CBL)}
