
/* ================= las cinco esferas ================= */
// R0, radio nominal (m); LN, hilo; cada esfera lleva un ojal arriba. ESF[i]: {g: grupo con el origen en el centro, B}
const R0=.021,NE=5,ESN=['PVC','Aluminio','Acero','Latón','Plomo'],ESF=[],ESM=(()=>{
 // acabado de cada esfera. Ninguna es un espejo: torneado (surcos finos en paralelos), roces en todas direcciones, huellas y, según el metal, óxido
 const F=(t,r0,r1,o)=>'{vec3 n=normalize(vOP),q=abs(n);float lo=atan(n.z,n.x)*.15915,la=asin(clamp(n.y,-1.,1.));vec4 a=tz(19.,0.),b=tz(47.,.3),c=tz(150.,.6);vec2 h=vec2(fract(n.x*3.7+n.y*2.1),fract(n.z*3.1-n.y*1.7));float hu=smoothstep(.52,.74,a.g)*(.86+.14*sin((n.x*41.+n.y*63.+a.g*16.)*3.));float su=texture2D(tN,vec2(la*'+t+',lo*.5+.2)).a,ro=max(b.b,c.b*.7);'+
  'vec3 op=vOP*1000.;float od=.16*(sin(op.x*.31+1.7*sin(op.y*.17))+sin(op.y*.29+1.3*sin(op.z*.21)+1.)+sin(op.z*.33+1.9*sin(op.x*.13)+2.));float w=clamp((.00016/gW-.25)/.9,0.,1.);float wt=clamp((.0055/max(fwidth(la)*'+t+',1e-7)-1.2)/2.,0.,1.);roughnessFactor=clamp('+r0+'+'+r1+'*(a.g*.55+hu*.35+ro*.55+(c.r-.5)*.5),.06,1.);normal=bumpN(normal,-vViewPosition,(su-.5)*'+(o.su||'.0000040')+'*w*wt+od*'+(o.on||'.00006')+'-ro*.0000025*w);'+(o.x||'')+'}';
 return [mat('#5b6268',.5,0,{id:'e0',frag:F('9.','.36','.30',{on:'.00002',x:'diffuseColor.rgb*=.93+.16*a.g+.10*ro;'})}),
  mat('#cfd1d2',.4,.96,{id:'e1',frag:F('16.','.27','.34',{su:'.0000075',on:'.00003',x:'diffuseColor.rgb*=.86+.16*a.g-.10*hu;'})}),
  mat('#b3b4b4',.3,.98,{id:'e2',frag:F('7.','.13','.36',{on:'.00004',x:'diffuseColor.rgb*=.88+.14*b.g-.10*hu;'})}),
  mat('#c79f4e',.3,.97,{id:'e3',frag:F('13.','.20','.36',{su:'.0000050',on:'.00005',x:'float ox=smoothstep(.42,.80,a.g*.7+b.g*.35);diffuseColor.rgb*=mix(vec3(1.02,1.,.96),vec3(.66,.56,.44),ox*.75);roughnessFactor=min(1.,roughnessFactor+.16*ox);'})}),
  mat('#777b80',.6,.75,{id:'e4',frag:F('5.','.44','.34',{su:'.0000020',on:'.00030',x:'float ox=smoothstep(.35,.75,a.g*.6+b.g*.5);diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.60,.64),ox);metalnessFactor*=1.-.55*ox;roughnessFactor=min(1.,roughnessFactor+.22*ox);'})})]})();
// esfera con triángulos parecidos en toda la superficie
const bola=(r,n=72)=>{const p=[];for(let i=0;i<=n/2;i++){const a=-Math.PI/2+i/(n/2)*Math.PI;p.push([Math.max(0,r*Math.cos(a)),r*Math.sin(a)])}const g=new THREE.SphereGeometry(r,n,n/2);return g};
for(let i=0;i<NE;i++){const g=new THREE.Group();SC.add(g);const B=new Body(g);B.add(bola(R0),ESM[i]).add(cyl(.0030,R0-.0006,R0+.0014,.0004,18),M.nik).add(new THREE.TorusGeometry(.0030,.0007,10,26),M.nik,MX(0,R0+.0042,0));B.done();ESF.push({g,B})}
const YOJ=R0+.0065; // lo alto del ojal
/* ================= la base de las esferas ================= */
const BX=.262,BZ=-.040,BH=.024,DXE=.0500,WH=[];for(let i=0;i<NE;i++)WH.push(V3(BX+(i-2)*DXE,BH+.0139,BZ));
const BAS=new Body(SC);{const w=mat('#c99a63',.52,0,{grain:.00002,gs:.05,scr:.25,wood:{ax:'x',k:1},id:'mad'});// tabla con cinco taladros de fondo plano, en cuyo borde asientan las esferas
 const bv=.0008,X=.131-bv,Z=.029-bv,q=.0022,s=new THREE.Shape();s.moveTo(-X+q,-Z);s.lineTo(X-q,-Z);s.absarc(X-q,-Z+q,q,-Math.PI/2,0);s.lineTo(X,Z-q);s.absarc(X-q,Z-q,q,0,Math.PI/2);s.lineTo(-X+q,Z);s.absarc(-X+q,Z-q,q,Math.PI/2,Math.PI);s.lineTo(-X,-Z+q);s.absarc(-X+q,-Z+q,q,Math.PI,1.5*Math.PI);
 for(let i=0;i<NE;i++){const h=new THREE.Path();h.setFromPoints(Array.from({length:44},(_,k)=>new THREE.Vector2((i-2)*DXE+.0158*Math.cos(k/44*2*Math.PI),-.0158*Math.sin(k/44*2*Math.PI))));s.holes.push(h)}
 const H=BH-.0004,g=new THREE.ExtrudeGeometry(s,{depth:H-2*bv,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:2,curveSegments:20}).translate(0,0,-(H-2*bv)/2).rotateX(-Math.PI/2);BAS.add(crease(g,18),w,MX(BX,.0004+H/2,BZ));for(const p of WH)BAS.add(cyl(.0151,BH-.0140,BH-.0100,.0002,40),w,MX(p.x,0,p.z));
 for(let i=0;i<NE;i++)BAS.add(new THREE.PlaneGeometry(.046,.0115),mat('#ffffff',.6,0,{map:canvasTex(460,115,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#2a1a0c';x.textAlign='center';x.textBaseline='middle';x.font='600 74px '+FONT;x.fillText(ESN[i],w/2,h/2+3)}),transparent:true,depthWrite:false,nocast:true,id:'dec'+i,order:3}),MX(WH[i].x,BH*.52,BZ+.0292))}BAS.done();

/* ================= los tres dinamómetros ================= */
// Los del laboratorio: cada alcance, con su color. LT0: del punto del que cuelga al cero de la escala; LGA: del cero a la punta del gancho, sin carga
const DIN=[{n:1,k:1,c:'#e2ac12'},{n:2,k:2,c:'#d42a26'},{n:5,k:5,c:'#2a5cb8'}],LT0=DR.z,LGA=DR.g-DR.z,LHI=.0180;
for(const d of DIN)Object.assign(d,dinamo(SC,{n:d.n,c:d.c,m:10,gt:-Math.PI/2,ga:Math.atan2(-.0620,.1150)+Math.PI/2,e:{p:[.1,.5,1],n:1,n0:-.5,k:d.k,dec:true}}));
// lazo de hilo de nailon: abraza el alambre del gancho y el del ojal de la esfera, con su nudo. Origen: el punto del que cuelga el dinamómetro, sin carga
const HIL=(()=>{const a=-(LT0+LGA+.0020),b=-(LT0+LGA+LHI+YOJ)+R0+.0072,p=[];for(let i=0;i<=8;i++){const t=i/8*Math.PI;p.push(V3(0,a+.00125*Math.sin(t),.00125*Math.cos(t)))}for(let i=1;i<4;i++)p.push(V3(0,a+(b-a)*i/4,-.00125+.00005*i));for(let i=0;i<=8;i++){const t=i/8*Math.PI;p.push(V3(0,b-.00105*Math.sin(t),-.00105*Math.cos(t)))}for(let i=1;i<4;i++)p.push(V3(0,b+(a-b)*i/4,.00105+.00005*i));
 const m=new THREE.MeshStandardMaterial({color:lin('#c9d0d2'),roughness:.35,envMapIntensity:.9}),h=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,true,'centripetal'),140,.00026,8,true),m),n=new THREE.Mesh(new THREE.SphereGeometry(.00062,12,10).scale(1,1.4,1).translate(0,a+(b-a)*.36,-.0012),m);n.userData.noFit=true;h.add(n);return h})();SC.add(HIL);HIL.userData.noFit=true;
/* ================= el soporte ================= */
// Trípode azul de fundición, varilla cromada y nuez con gancho: de su V cuelga el dinamómetro
const RX=-.1150,RZ=-.0620,YRT=.600,AB=Math.atan2(RZ,-RX),SOP=new Body(SC);tripode(SOP,RX,RZ,AB+Math.PI);rodV(SOP,RX,RZ,.0100,YRT,.0050,MP.cro);SOP.done();
const ARM=new THREE.Group();SC.add(ARM);const AR=new Body(ARM);{const L=Math.hypot(RX,RZ);AR.push(MX(RX,0,RZ,0,AB));nuezC(AR,MX(0,.0110,0));
 AR.add(tube([[.0300,.0110,0],[L-.0300,.0110,0],[L-.0210,.0104,0],[L-.0120,.0062,0],[L-.0040,.0004,0],[L,-.0025,0]],.0019,70,16),MP.cro).add(tube([[L,-.0025,0],[L+.0045,.0023,0],[L+.0085,.0066,0]],.0019,10,16),MP.cro).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L,-.0025,0)).add(new THREE.SphereGeometry(.0019,18,12),MP.cro,MX(L+.0085,.0066,0));AR.pop()}AR.done();
/* ================= vaso de plástico con agua (polipropileno, como los del laboratorio: la pared es lechosa y el agua no tiene color propio) ================= */
const VRI=.0445,VAE=.0022,VH=.125,VA0=.0820,VAC=Math.PI*VRI*VRI,VA=vaso(SC,{ri:VRI,ro:.0464,h:VH,vol:600,m:{a:.34,ab:.17,e:.42,k:.6,rg:4,col:'#eef1f1',vl:[.82,.845,.85]},es:{p:[50,100,100],l:[8,14,14],n:100,n0:.5,H:6.4,x0:16,xn:27,g:.26,an:1.1,op:.55,ink:'.10,.22,.42'},agua:Object.assign({mat:{per:.12,col:'#dbe7e6',sc:[.68,.72,.73,1.9],dif:true}},obEsf(.0036,.0085))});
{const c=new THREE.Mesh(new THREE.CylinderGeometry(VRI,VRI,VH,20,1).translate(0,VH/2,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={k:'vas',noFit:true};SC.add(c)}
const CAU=caustica({x:0,z:0,ri:VRI,ro:.0464,h:VH});CAU.upd(VA0,true); // sombra del vaso, con la luz que concentra el agua
CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.05;CAL_T.position.set(-.150,.0004,.120);
/* ================= dónde descansa cada dinamómetro en la mesa ================= */
const QT=new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),-.0087).multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0)))).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),.62)),Q1=new THREE.Quaternion(),DT=[0,1,2].map(i=>V3(.410,.0080,.030+i*.0300));
// lo que se mueve: su sombra se calcula en cada fotograma
movil(ARM,CAL,...ESF.map(e=>e.g),...DIN.map(d=>d.g));
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las prácticas de Mecánica (mec_m2.js)
mesaLisa();revela({g:[1.030,1.020,1.004]});reflejoLigero();alcance();
