/* ================= la sala ================= */
// La mesa mate, la luz y la pared de azulejo del motor, como en Transformador y como en la foto del laboratorio (salah.js)
paredA({jx:-.62,mu:'.365,.341,.303',ti:'.34,.335,.325'});
/* ================= el montaje, junto al canto de la mesa ================= */
// Los soportes y la zona de la luz, como en la foto del laboratorio (sujeta.js y lampara.js); el hilo va del gancho de la izquierda al dinamómetro, que tira de él desde el clavijero de la derecha.
// Medidas (m): YC, altura del hilo sobre las cuñas; YE, la de sus extremos; XG, gancho; XF, final del hilo; XT, eje del clavijero + 6 mm; el cero de la escena está en la rendija. ZV: plano de las varillas de las mordazas; XVI, XM, XVD: sitio de cada mordaza
const YC=.0455,YE=.0410,XG=-.3620,XF=.3560,XT=.7540,ZV=ZF+MGZ,XVI=XG-.0280,XM=.1200,XVD=.8000,BAN=new Body(SC);
{for(const [x,a] of[[XVI,-1.1],[XVD,-1.9]]){mordG(BAN,x,ZF,TH,{q:1,a});varQ(BAN,x,ZV,-.1500,.0960)}
 // gancho: varilla con la punta doblada, cogida con una nuez
 nuezG(BAN,MX(XVI,YE,ZV,0,Math.PI/2),{q:1,a:.3,b:.9});BAN.add(cyl(.0050,.0092,.1230,.0012,26,{cell:.03}),M.ste,mul(MX(XG,YE,0),AZ))}
 // el gancho, más fino, en la punta de la varilla. CGI: su eje, del que se ata el hilo
const CGI=new Path3([[XG,YE+.0140,-.0150],[XG,YE+.0085,-.0163],[XG,YE+.0025,-.0145],[XG,YE,-.0092],[XG,YE,-.0040],[XG,YE,.0040],[XG,YE,.0110]]),RGI=.0021;BAN.add(conTapas(new THREE.TubeGeometry(CGI,60,RGI,14,false)),M.ste);
// clavijero: un clavijero de guitarra atornillado a una pletina, en la punta de otra varilla
const YR=.0350,XRD=XVD-.0280;nuezG(BAN,MX(XVD,YR,ZV,0,-Math.PI/2),{q:1,s:-1,a:.4,b:-.5});
{const X=XT-.0060,cr=MP.cro;BAN.add(cyl(.0050,.0070,.1300,.0010,26,{cell:.03}),M.ste,mul(MX(XRD,YR,0),AZ)).add(colada((()=>{const a=Math.atan2(YR-YE,.0240),L=Math.hypot(24,(YR-YE)*1000),w=8.2,p=[];for(let i=0;i<=12;i++){const t=Math.PI/2+i/12*Math.PI;p.push([-2+w*Math.cos(t),w*Math.sin(t)])}for(let i=0;i<=12;i++){const t=-Math.PI/2+i/12*Math.PI;p.push([L+w*Math.cos(t),w*Math.sin(t)])}return p.map(q=>[q[0]*Math.cos(a)-q[1]*Math.sin(a),q[0]*Math.sin(a)+q[1]*Math.cos(a)])})(),0,1.8,.4,{r:.1,n:1,k:1,h:[[0,0,3.3]]}),cr,MX(X,YE,.0052));BAN.push(MX(X+.0240,YR,.0052,0,Math.PI));tornC(BAN,mul(MX(0,0,.0002),AZ),.0034,'cruz',M.nik,.6);BAN.pop();
 // caja del engranaje, cerrada, con su tapa en relieve y sus dos tornillos
 BAN.push(MX(X-.0030,YE+.0004,.0070));BAN.add(rbox(.0172,.0192,.0096,.0030,.006,3),cr,MX(0,0,.0048)).add(rbox(.0118,.0136,.0022,.0010,.006,2),cr,MX(0,0,.0100)).add(rbox(.0066,.0084,.0018,.0008,.006,2),cr,MX(0,0,.0114));
 BAN.add(colada([[7,-4.6],[14.6,-4.2],[17.5,0],[14.6,4.2],[7,4.6]],0,1.5,.4,{r:2,k:1}),cr);BAN.push(MX(.0136,0,.0015));tornC(BAN,mul(MX(0,0,.0002),AZ),.0023,'cruz',M.nik,.3);BAN.pop();BAN.add(cyl(.0033,.0090,.0112,.0006,26),cr,MX(-.0045,0,.0048)).pop()}
// fotocélula: su mordaza, con una varilla redonda; una nuez y la pinza, que baja en diagonal hasta coger el cilindro
// El brazo de la pinza va bajo, casi tumbado, para no cruzarse con el hilo al mirarlo de frente
const ZFO=.0215,ZPF=.0495,TPF=3*DEG,YPF=YC+PIG*Math.sin(TPF);mordG(BAN,XM,ZF,TH,{a:-.55});BAN.add(cyl(.0050,-.0620,.0720,.0010,26,{cell:.03}),M.ste,MX(XM,0,ZV));BAN.done();
const FOT=new Body(SC),EFO=fotocelA(FOT,MX(0,YC,ZFO));pinzaG(FOT,MX(0,YC,ZPF,0,0,TPF+Math.PI),{r:FCL.r,a:-TPF,L:.0620,t:1});nuezG(FOT,MX(XM,YPF,ZV,0,Math.PI),{a:.9,b:.25});FOT.done();
// lámpara: el distribuidor, cogido por su vástago; la caja, enchufada delante; la bombilla queda a 2 cm del hilo
const ZX=-.0200-LMP.R-LMP.b-DIA.f-.0004,ZPL=ZX-.0211,ZB=ZPL-.0280,TPL=160*DEG,XL=-.1380,YPL=YC+PIG*Math.sin(TPL),LAM=new Body(SC),LUG=new THREE.Group();SC.add(LUG);
const DIS=distribA(LUG,LAM,MX(0,YC,ZX),.0460),BOM_=lamparaC(LUG,LAM,mul(DIS.del,MX(0,0,.0004,Math.PI/2)));
pinzaG(LAM,MX(0,YC,ZPL,0,0,TPL+Math.PI),{r:.0050,a:Math.PI-TPL,L:.1120});nuezG(LAM,MX(XL,YPL,ZB),{q:1,a:-.7,b:.7});varQ(LAM,XL,ZB,.0445,.1220);tonelG(LAM,XL,ZB,0,0);
const ELA=[1,-1].map(s=>clav(LAM,DIS.arr(s),s>0?'r':'b',s>0?4:42));LAM.done();
// mancha de luz sobre la rendija, con la sombra del hilo
const MAN=new THREE.Mesh(new THREE.CircleGeometry(.0098,44),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:{value:0}},vertexShader:'varying vec2 vP;void main(){vP=position.xy*1000.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vP;uniform float uA;void main(){float r=length(vP),a=.74*(1.-smoothstep(5.0,9.8,r)),s=1.-clamp((.75+uA-abs(vP.y))/.5,0.,1.)*mix(.85,.30,clamp(uA/2.,0.,1.));gl_FragColor=vec4(vec3(1.,.93,.70)*s,a);}'}));MAN.rotation.y=Math.PI;MAN.position.set(0,YC,ZFO-.0004);MAN.userData.noFit=true;SC.add(MAN);
/* ================= la regla de un metro ================= */
// Como la de la foto: un listón negro con la cara de arriba blanca. Está apoyada en la mesa, justo delante de las cuñas
const RG0=-.350,RGH=.0085,RGZ=.0112,RGW=.0250,RGG=new THREE.Group();SC.add(RGG);const RGL=regla(RGG,1000,25,{H:6.0,big:1.1,col:'#ecece9'});RGG.rotation.x=-Math.PI/2;RGG.position.set(RG0,RGH-.0005,RGZ);
const LIS=new Body(SC);LIS.add(rbox(1.0120,RGH-.0011,RGW+.0004,.0008,.03,1),mat('#1b1b1c',.50,0,{grain:.000030,gs:.03,cloud:.3,scr:.35,wear:.55,wcol:'#7c7a76',id:'lis'}),MX(RG0+.5,(RGH-.0011)/2+.00008,RGZ+RGW/2));LIS.done();
/* ================= las dos cuñas ================= */
// Pie de letrero de plástico gris, triangular: el hilo se apoya en la arista de arriba, que marca el extremo de la parte que vibra
const G_CUN=sheet([[-45,.2],[45,.2],[45,2.6],[1.8,44.5],[1.0,45.0],[-1.0,45.0],[-1.8,44.5],[-45,2.6]],.0200,.0005,[-1,1].map(q=>{const c=new THREE.Path();c.absarc(q*.0340,.0062,.0023,0,2*Math.PI,true);return c})).translate(0,0,-.0100),CUNM=mat('#7f8a8a',.52,0,{grain:.000040,gs:.026,cloud:.25,scr:.30,wear:.45,wcol:'#c3caca',id:'cun'});
const CUN=[0,1].map(()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);B.add(G_CUN,CUNM);B.done();return {g,B}});
/* ================= el dinamómetro de 100 N, tumbado ================= */
// El de tubo del laboratorio (fis_apa.js). DYT gira con la inclinación; la varilla con el gancho, con el gancho en horizontal
const DYT=new THREE.Group();SC.add(DYT);DYT.rotation.x=-.40;const DYN=dinaT(DYT,{n:100,m:100,dv:'1',ga:Math.PI/2-.40*0,gt:.4,lam:mat('#d9791f',.36,0,{grain:.000006,gs:.02,cloud:.15,id:'lam100'}),e:{p:[1,5,10],l:[1.9,2.7,3.6],n:10,n0:-.5,x0:3.9,xr:-.25,H:3.4,an:1.5}});DYN.g.rotation.z=-Math.PI/2;DYN.sl.rotation.y=Math.PI/2+.40;
// el rótulo, como las cifras, se lee con el dinamómetro tumbado
DYN.g.traverse(q=>{if(q.isMesh&&q.material.map&&q.material.userData.o&&/^rcdt/.test(q.material.userData.o.id||''))q.visible=false});{const B=new Body(DYN.g),R=DT.ri-.00012,h=.0340,a=.0130/R,g=new THREE.CylinderGeometry(R,R,h,24,1,true,-a/2,a),u=g.attributes.uv;for(let i=0;i<u.count;i++){const x=u.getX(i),y=u.getY(i);u.setXY(i,y,1-x)}const t=canvasTex(816,312,(x,w,H)=>{x.clearRect(0,0,w,H);x.fillStyle='#15171a';x.textBaseline='middle';x.textAlign='left';x.font='700 168px '+FONT;x.fillText('100 N',90,H*.50);x.font='600 62px '+FONT;x.fillText('1 N',636,H*.50+36)});t.minFilter=THREE.LinearMipMapLinearFilter;B.add(g,mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rcdy',order:3}),MX(0,-DT.T0-.0475,0));B.done()}
// las cifras de la escala, derechas con el dinamómetro tumbado
for(const q of DYN.E.children){const f=q.material.fragmentShader,g=f.replace(/num\(vec2\(\((?:s-)?.*?\)\/H,-\(y-10\.0000\*k\)\/H\+\.5\),/,'num(vec2(-(y-10.*k)/H,-(s+2.15)/H+.5),');if(g===f)throw Error('escala');q.material.fragmentShader=g;q.material.needsUpdate=true}
// De lejos, el hilo mide menos de un punto de la pantalla y se perdería: se dibuja con un grueso mínimo de punto y medio, también mientras vibra. De cerca, y en los recuadros, con el suyo; en ellos, además, más transparente, para que se vea la mancha de luz. Cuando casi no se abre tiene el color del hilo, y al abrirse se aclara, porque brilla en todas las posiciones por las que pasa. uFi: lo que mide ese mínimo a un metro
const uFi={value:0},finoE=(m,r,c)=>{m.uniforms.uFi=uFi;m.uniforms.uC0={value:new THREE.Color(c)};m.vertexShader='uniform float uFi;'+m.vertexShader.replace('vec4 q=modelViewMatrix*vec4(position,1.);','vec4 q=modelViewMatrix*vec4(position,1.);if(!isOrthographic)q=modelViewMatrix*vec4(position+vec3(0.,c,s)*max(0.,-q.z*uFi-'+r.toFixed(5)+'),1.);');m.fragmentShader=('uniform vec3 uC0;'+m.fragmentShader).replace('smoothstep(.0002,.0022,vA.x-uR)','smoothstep(.0002,.0011,vA.x-uR)').replace('vec4(uC*','vec4(mix(uC0,uC,smoothstep(.0006,.0045,vA.x-uR))*').replace(/,a\);\}$/,',a*(isOrthographic?1.-.55*smoothstep(.002,.006,vA.x):1.));}')},fino=(m,r)=>{const f=m.onBeforeCompile;m.onBeforeCompile=(q,g)=>{f&&f.call(m,q,g);q.uniforms.uFi=uFi;q.vertexShader='uniform float uFi;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nif(!isOrthographic)transformed+=normalize(objectNormal)*max(0.,-(modelViewMatrix*vec4(position,1.)).z*uFi-'+r.toFixed(5)+');')};m.customProgramCacheKey=()=>'fino'+r;return m};
/* ================= el hilo ================= */
// Vibra de arriba abajo: la luz va en horizontal, así que su sombra sube y baja sobre la rendija. De cada hilo: el trozo que vibra (HI), los dos tramos rectos de fuera de las cuñas y, en cada gancho, sus vueltas apretadas, con el cabo retorcido sobre el propio hilo
const RHI=.00042,CHI=['#b3ac9e','#d98452'],INC=0,HI=[0,1].map(i=>{const c=cuerda(SC,{n:160,r:RHI,col:CHI[i],env:['#f3ecdc','#f0a06a'][i],me:.92,ro:.22,op:7,vel:.34,li:.35});fino(c.T.material,RHI);finoE(c.E.material,RHI,CHI[i]);for(const q of[c.T,c.E]){const f=q.onBeforeRender;q.onBeforeRender=()=>{f.call(q);uFi.value=1.5*Math.tan(CAM.fov*Math.PI/360)/box.clientHeight}}return c});
const cerca=(c,p)=>{let b=0,m=9;for(let i=0;i<=400;i++){const d=c.getPointAt(i/400).distanceTo(p);if(d<m){m=d;b=i/400}}return b};
// eje del gancho de abajo y del de arriba del dinamómetro, en sus grupos
const CGD=new Path3([[0,-31.6],[0,-33.2],[-.9,-36.2],[-3.4,-39.6],[-4.7,-43],[-3.7,-46.6],[0,-48.6],[3.4,-47.5],[5.7,-44.8],[6.9,-42.2]].map(q=>[mm(q[0]),-DT.yb+mm(q[1]),0])),CGA=new Path3([[0,-37,0],[0,-30,0],[.3,-26.5,0],[2.2,-22.5,0],[4.2,-18,0],[4.6,-13,0],[4.6,-5,0],[4.1,-1.3,0],[2.4,1.45,0],[0,2.4,0],[-2.4,1.45,0],[-4.1,-1.3,0],[-4.6,-5,0],[-4.6,-15.5,0]].map(q=>q.map(mm)));
const tubo=(P,r,k=8)=>conTapas(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P,false,'centripetal'),Math.round(P.length*2.2),r,k,false)),recto=(r,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,9,1,true).translate(0,.5,0),m);q.userData.noFit=true;q.frustumCulled=false;const a=V3(0,1,0),d=V3();q.va=(A,B)=>{d.copy(B).sub(A);const l=d.length();q.position.copy(A);q.scale.y=l;q.quaternion.setFromUnitVectors(a,d.divideScalar(l))};SC.add(q);return q};
// NUD: el nudo del dinamómetro, que gira alrededor de su gancho cuando el hilo y él no llevan la misma inclinación
const NUD=new THREE.Group(),PGD=V3(0,-DT.yb-.0486,0);DYN.sl.add(NUD);NUD.position.copy(PGD);
const PIZ=(()=>{const P=atado(new THREE.CatmullRomCurve3(CGI.points,false,'centripetal'),cerca(CGI,V3(XG,YE,0)),RGI,RHI,V3(1,0,0),{n:6,t:5});return {P,A:P[0].clone()}})(),PDE=(()=>{const P=atado(CGD,cerca(CGD,PGD),.00105,RHI,V3(0,-1,0),{n:5,t:5}).map(p=>p.sub(PGD));return {P,A:P[0].clone()}})();
const HS=CHI.map((c,i)=>{const m=mat(c,.22,.92,{cloud:.2,id:'hil'+i}),q=[SC,NUD].map(p=>{const g=new THREE.Group();p.add(g);return g});[PIZ.P,PDE.P].forEach((P,j)=>{const b=new Body(q[j]);b.add(tubo(P,RHI),m);b.done()});const s=fino(new THREE.MeshStandardMaterial({color:lin(c),roughness:.22,metalness:.92,envMapIntensity:1}),RHI);return {n:q,r:[recto(RHI,s),recto(RHI,s)]}});
/* ================= el clavijero: eje con el sedal enrollado y su botón ================= */
const EJE=new THREE.Group(),PAL=new THREE.Group();SC.add(EJE,PAL);EJE.position.set(XT-.0060,YE,0);PAL.position.set(XT-.0135,YE,.0118);const EJB=new Body(EJE),PAB=new Body(PAL),SEDM=mat('#dfe4e4',.28,0,{id:'sed',cloud:.1});
EJB.add(lathe([[0,-.0096],[.0024,-.0096],[.0030,-.0088],[.0030,.0056],[0,.0056]],.0005,30,{cell:.004}),MP.cro,AZ).add(cyl(.0010,-.0031,.0031,.0002,14),M.blk2,MX(0,0,-.0068)).add(rosca(.0031,.0037,-.0036,.0036,.0009,{n:30,q:6}),SEDM,AZ).add(cyl(.0032,-.0036,.0036,.0003,28,{cell:.002}),SEDM,AZ);EJB.done();
PAB.add(cyl(.0017,.0080,.0205,.0004,20),MP.cro).add(lathe([[0,.0112],[.0031,.0112],[.0031,.0130],[.0024,.0142],[0,.0142]],.0004,28),MP.cro).add(lathe([[0,.0178],[.0030,.0178],[.0036,.0200],[.0036,.0215],[0,.0215]],.0005,28),MP.cro);
// el botón, de una pieza, con las caras casi planas y el canto redondo
{const g=new THREE.SphereGeometry(1,44,26),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=Math.hypot(x,y),t=Math.atan2(y,x),k=e>1e-6?Math.pow(e,.62)/e:0;p.setXYZ(i,.0106*x*k*(1+.09*Math.cos(2*t)),.0074*y*k*(1-.10*Math.cos(2*t)),.0031*Math.sign(z)*Math.pow(Math.abs(z),.60))}g.computeVertexNormals();PAB.add(crease(g,80),MP.cro,MX(0,.0278,0))}PAB.done();
// el sedal, del gancho del dinamómetro al eje, con su nudo
const SDS=fino(new THREE.MeshStandardMaterial({color:lin('#d3dadb'),roughness:.30,envMapIntensity:.95}),.00042),SED=recto(.00042,SDS),PAR=(()=>{const P=atado(CGA,cerca(CGA,V3(0,.0024,0)),.0019,.00042,V3(0,1,0),{n:2,t:6,l:.016});const B=new Body(DYN.g);B.add(tubo(P,.00042),SEDM);B.done();return P[0].clone()})();
/* ================= los carretes de hilo ================= */
// Cada uno: alas de plástico moldeado con su muesca, tubo hueco, el hilo enrollado espira a espira (la última capa, a medio gastar), el cabo que sale por la muesca y la etiqueta de papel pegada en el ala
// deLejos: de lejos, las espiras de una en una ya no caben en un píxel y el carrete parecía un cilindro liso. En uno de verdad se siguen viendo rayas: grupos de espiras algo más juntas o más separadas. Aquí se dibujan esos grupos, de 2 a 11 espiras, y a cada distancia salen los que miden de tres a siete píxeles
const deLejos=h=>{const o=h.userData.o;o.frag+=`
float hLj=1.;for(int i=0;i<4;i++){float L=i==0?1.6:i==1?3.05:i==2?5.7:10.7,n=L/max(hp,1e-4),w=smoothstep(1.9,3.,n)*(1.-smoothstep(4.6,8.4,n)),v=vUU.x/L+(texture2D(tN,vec2(vUU.y*1.9+float(i)*.31,.17+float(i)*.23)).g-.5)*.5,c=floor(v),t=abs(fract(v)-.5)*2.,q=fract(sin(c*(17.13+float(i)))*9173.7);hLj*=1.-w*(.46*smoothstep(.40,1.,t)*(.55+.45*q)-.12*(q-.3));}
diffuseColor.rgb*=hLj;IR.rgb*=.5+.5*hLj;`;o.after=(o.after||'')+'radiance*=hLj;';return h};
const CAR=new Body(SC);{const pl=mat('#e6e3da',.42,0,{grain:.000030,gs:.018,cloud:.3,scr:.35,wear:.3,wcol:'#f6f4ee',dust:.10,id:'crt'});
 const carrete=(x,z,gi,o)=>{const Ra=.0190,Rh=.0166,y0=.0026,y1=.0352,p=o.p,m=MX(x,CNLT.h,z,0,gi),yc=y0+(y1-y0)*o.q,a0=.55,mu=t=>{const d=Math.abs(((t-a0+3*Math.PI)%(2*Math.PI))-Math.PI);return 1-.105*Math.max(0,1-d/.085)},R2=Rh-p*.87;
  for(const [a,b,c] of[[.0001,.0026,1],[.0352,.0378,0]])CAR.add(lathe(c?[[.0058,a],[Ra,a],[Ra,b],[.0058,b]]:[[.0058,a],[Ra,a],[Ra,b],[Ra-.0011,b],[Ra-.0014,b-.0004],[.0078,b-.0004],[.0074,b+.0003],[.0058,b+.0003]],.0003,96,{cl:true,mod:mu,r0:.0172,cell:.0045}),pl,m);
  CAR.add(lathe([[.0058,y0-.0004],[.0058,y1+.0004]],.0001,40,{cell:.004,cl:false}).scale(1,1,1),o.den,m).add(cyl(.0100,y0-.0002,y1+.0002,.0002,36),pl,m);
  const h=deLejos(hiloMat(o.id,o.c,o.ro+.06,.58,{irr:o.irr})),r=p*.5;CAR.add(devanado(R2,y0,y1,p,{sg:-1,n:80,k:12}),h,m).add(devanado(Rh,y0,yc,p,{sg:1,esc:true,bar:.00010,n:80,k:10}),h,m);
  // el cabo: deja la última espira, cruza la capa de abajo, sube, dobla en la muesca y queda suelto, con el recuerdo de la curva del carrete
  const P=[],q=(a,R,y)=>P.push([R*Math.cos(a),y,R*Math.sin(a)]);for(let i=0;i<=10;i++){const t=i/10;q(a0-2.1+2.0*t,Rh-r*.5+(t>.85?(t-.85)*.004:0),yc-p*.4+(y1-.0006-yc)*Math.pow(t,1.5))}q(a0-.02,Rh+.0012,y1+.0006);q(a0+.02,Rh+.0019,y1+.0026);q(a0+.10,Rh+.0040,y1+.0052);for(let i=1;i<=6;i++){const t=i/6;q(a0+.10+o.lb*t,Rh+.0040+.0060*t+o.la*t*t,y1+.0052+o.lh*Math.sin(t*2.4))}
  CAR.add(hebra(P,r,110,9),h,m);
  rotulo(CAR,.0350,.0350,20,(X,w)=>{const c=w/2;X.save();X.translate(c,c);X.beginPath();X.arc(0,0,16.4,0,2*Math.PI);X.moveTo(8.2,0);X.arc(0,0,8.2,0,2*Math.PI,true);X.clip('evenodd');X.fillStyle='#f3ecd6';X.fillRect(-20,-20,40,40);X.fillStyle=o.et;X.beginPath();X.arc(0,0,16.4,Math.PI*1.02,Math.PI*1.98);X.arc(0,0,12.0,Math.PI*1.98,Math.PI*1.02,true);X.closePath();X.fill();
    for(let i=0;i<260;i++){X.fillStyle='rgba(120,95,50,'+(.02+.05*rnd())+')';X.fillRect(-17+34*rnd(),-17+34*rnd(),.1+.7*rnd(),.08)}X.restore();X.save();X.translate(c,c);X.textBaseline='middle';X.fillStyle='#fff';X.textAlign='center';X.font='700 2.5px '+FONT;{const t=o.t[0],n=t.length;let L=0;const W=[...t].map(u=>X.measureText(u).width+.22);const T=W.reduce((a,b)=>a+b,0);[...t].forEach((u,i)=>{const a=-Math.PI/2+(L+W[i]/2-T/2)/14.1;X.save();X.rotate(a+Math.PI/2);X.translate(0,-14.2);X.fillText(u,0,0);X.restore();L+=W[i]})}
    X.fillStyle='#26282b';X.font='700 2.7px '+FONT;X.fillText(o.t[1],0,10.2);X.font='500 1.75px '+FONT;X.fillText(o.t[2],0,13.1);X.strokeStyle='rgba(60,50,30,.45)';X.lineWidth=.12;X.beginPath();X.arc(0,0,16.3,0,2*Math.PI);X.stroke();X.beginPath();X.arc(0,0,8.3,0,2*Math.PI);X.stroke();X.restore()},'car'+o.id,mul(m,MX(0,.0378-.0003,0,-Math.PI/2,0,o.gr)))};
 const den=mat('#cfccc2',.6,0,{side:THREE.DoubleSide,id:'crd'});
 carrete(.640,-.247,.35,{id:'k',c:'#c3bcae',ro:.24,p:.00040,q:.72,irr:.6,den,et:'#5b6470',gr:.2,lb:.85,la:.0040,lh:.0045,t:['HILO DE CONSTANTÁN','Ø 0,40 mm','100 m · 3,9 Ω/m']});
 carrete(.698,-.261,-.5,{id:'u',c:'#e08a58',ro:.17,p:.00050,q:.58,irr:.8,den,et:'#a8441f',gr:-.75,lb:1.05,la:.0060,lh:.0030,t:['HILO DE COBRE','Ø 0,50 mm','50 m · 0,09 Ω/m']})}CAR.done();

/* ================= la canaleta de enchufes, detrás, con los tres aparatos encima ================= */
// Como en Modos normales (canal.js): el hilo queda delante de todo, y los aparatos, atrás y en alto. Es ancha porque el osciloscopio tiene mucho fondo. ZCN: su centro; ZHC: de él a su cara de delante; YA: su altura; XEN: los dos enchufes, en la cara de detrás
const ZHC=.1900,ZCN=-.3810,YA=CNLT.h,XEN=[.035,.365],CNB=new Body(SC);canaleta(CNB,MX(0,0,ZCN),TBL.x0+.012,TBL.x1-.012,ZHC,[-.28,.74,.011]);for(const x of XEN)enchufe(CNB,MX(x,.0425,ZCN-ZHC,0,Math.PI));CNB.done();CNB.g.userData.noFit=true;
// los cables no entran en ella: se apoyan en su tapa, doblan en su canto redondo o bajan pegados a su cara
SCN.fuera=(p,r)=>{const R=.0100,e=r+.0002,hz=ZHC+.0025,s=p.z<ZCN?-1:1,qy=p.y-(YA-R),qz=Math.abs(p.z-ZCN)-(hz-R);if(p.y<-.02||qy>=R+e||qz>=R+e)return;if(qy>0&&qz>0){const d=Math.hypot(qy,qz);if(d<R+e){p.y=YA-R+qy/d*(R+e);p.z=ZCN+s*(hz-R+qz/d*(R+e))}}else if(qy>=qz)p.y=YA+e;else p.z=ZCN+s*(hz+e)};
// Los de la foto del laboratorio (mec_acu.js): caja azul marino y frente blanco. AMP.F, CON.F: marco de su frente. La señal sale del amplificador dos veces: por el conector coaxial, al osciloscopio, y por las dos hembrillas, al contador; de los 5 V del contador sale la corriente de la lámpara
const AMX=.173,COX=.425,AMZ=-.277,AMP=ampliV({k:'amp',bnc:1,cl:{y:['y','r',-90],k:['k1','b',-90]}}).sit(AMX,AMZ,0,YA),CON=contadorV({k:'con',cl:{p:['p','r',-90],n:['n','b',-90],a:['v1','r',-90],b:['v2','b',-90]}}).sit(COX,AMZ,0,YA),DSC=CON.D,DCM=CON.P;

/* ================= el osciloscopio ================= */
// Analógico, como el de la foto de la ficha de Mecánica Clásica; aquí, con todos sus mandos vivos (mec_osc.js). Enseña la señal amplificada de la fotocélula
const OXX=-.117,OXZ=-.275,OSC=osciloscopioV(OXX,OXZ,trazaV,YA);
/* ================= cables ================= */
{const CAB=new Body(SC),w=(m,p)=>{const v=V3(...p).applyMatrix4(m);return [v.x,v.y,v.z]},R=.0024,rec=(e,l)=>{const v=e.p.clone().addScaledVector(e.d,l);return [v.x,v.y,v.z]},YR1=YA+CABR+.0002; // YR1: el eje de un cable apoyado en la canaleta
 // en la entrada del amplificador, un adaptador de coaxial a dos hembrillas, con las dos clavijas del cable de la fotocélula. Sus dos hilos caen por delante de la canaleta y se juntan en un manguito termorretráctil
 {const m=AMP.bin.m.clone().premultiply(AMP.W),H=adapIN(CAB,m),E=[['r',-1],['b',1]].map(([c,s])=>clav(CAB,H(s),c,-90)),X=V3(0,0,0).applyMatrix4(m).x,ZT=ZCN+ZHC+.0025+.0032,j=[X+.0010,.0860,ZT],gr=CLC.s[1];
  E.forEach((e,i)=>{const s=i?1:-1,q=rec(e,.012);cableAt(CAB,[rec(e,-.004),rec(e,0),q,[X+s*.0068,q[1]-.0240,(q[2]+ZT)/2+.0006],[j[0]+s*.0016,j[1]+.0220,ZT+.0002],[j[0]+s*.0010,j[1]-.0040,ZT]],CLC[e.c][1],.00135)});
  CAB.add(tube([[j[0],j[1]+.0060,ZT],[j[0],j[1]-.0060,ZT],[j[0]+.0002,j[1]-.0160,ZT-.0002],[j[0]+.0006,j[1]-.0260,ZT-.0006]],.0030,30,14),M.gom);
  // el cable gris: de la fotocélula a la mesa, por encima de la regla y por debajo del hilo y de la lámpara, derecho hasta el pie de la canaleta
  cableAt(CAB,[rec(EFO,-.003),rec(EFO,.004),[.0004,.0190,ZFO+.0100],[.0008,.0130,ZFO+.0040],[.0010,RGH+.0031,.0190],[.0012,RGH+.0038,.0126],[.0012,.0108,.0068],[.0011,.0052,.0004],[.0002,.0022,-.0090],[.0060,.0021,-.0420],[.0260,.0021,-.0780],[.0500,.0021,-.1080],[.0660,.0021,-.1310],[j[0]+.0010,.0036,ZT+.0250],[j[0]+.0014,.0120,ZT+.0085],[j[0]+.0010,.0300,ZT-.0002],[j[0]+.0008,.0500,ZT-.0012],[j[0]+.0006,j[1]-.0240,ZT-.0006],[j[0]+.0002,j[1]-.0140,ZT-.0002]],gr,.0019)}
 // de su salida, al contador, echados en la canaleta entre los dos
 cabo(CAB,AMP.sal(AMP.cl.y),CON.sal(CON.cl.p),[[AMX+.050,YR1,-.2210],[AMX+.110,YR1,-.2130],[COX-.086,YR1,-.2190]]);cabo(CAB,AMP.sal(AMP.cl.k),CON.sal(CON.cl.n),[[AMX+.046,YR1,-.2310],[AMX+.108,YR1,-.2210],[COX-.088,YR1,-.2290]]);
 // y por el coaxial, al osciloscopio, por detrás de los cables que caen de la entrada y por debajo del asa
 {const e=AMP.sal(AMP.bnc),K=(x,y,v)=>w(OSC.M,[x,y,v]),[bx,by]=OBN[0],zb=BNCL-.0030,y=YA+R+.0002;cableAt(CAB,[rec(e,-.002),rec(e,.008),[AMX+.0440,YA+.0480,-.2170],[AMX+.0330,YA+.0120,-.2180],[AMX+.0060,y,-.2270],[AMX-.0400,y,-.2350],[AMX-.0900,y,-.2380],[AMX-.1500,y,-.2380],[OXX+.0900,y,-.2370],[OXX+.0520,YA+.0110,-.2290],K(bx+.0120,by-.0200,zb+.0300),K(bx+.0010,by-.0020,zb+.0180),K(bx,by,zb+.0070),K(bx,by,zb)],M.cab,R)}
 // de los 5 V del contador a la lámpara: bajan a la mesa, van echados en ella hasta el pie de la canaleta, suben pegados a su cara y siguen por encima
 cabo(CAB,ELA[0],CON.sal(CON.cl.a),[[.0560,.0860,ZX-.0080],[.1000,.0360,ZX-.0240],[.1480,.0040,ZX-.0420],[.2000,.0026,ZX-.0600],[.2600,.0030,ZX-.0860],[.3000,.0180,ZX-.1180],[.3240,.0700,-.1880],[COX-.0720,YR1,-.2090],[COX-.0150,YR1,-.2070],[COX+.0460,YR1,-.2090]]);
 cabo(CAB,ELA[1],CON.sal(CON.cl.b),[[.0300,.0960,ZX-.0220],[.0800,.0480,ZX-.0380],[.1320,.0050,ZX-.0560],[.1880,.0026,ZX-.0720],[.2460,.0030,ZX-.0970],[.2860,.0180,ZX-.1220],[.3100,.0700,-.1880],[COX-.0840,YR1,-.2180],[COX-.0150,YR1,-.2150],[COX+.0460,YR1,-.2180]]);
 // los tres aparatos, enchufados detrás
 {const c=V3(0,0,ZCN),toma=A=>mul(A.W,A.F,MX(.0600,RYE,-ACD-.0006,0,Math.PI));[[mul(OSC.M,MX(.0600,.0480,-OSD,0,Math.PI)),0,{s:-1}],[toma(AMP),1,{s:-1,ya:1}],[toma(CON),1,{s:1,ya:1}]].forEach(([m,i,o])=>enchufado(CAB,m,c,XEN[i],Object.assign({z:ZHC},o)))}
CAB.done()}
// lo que se mueve: su sombra se calcula en cada fotograma
movil(...CUN.map(c=>c.g),DYT,EJE,PAL);
/* ================= el dedo que pulsa el hilo ================= */
// Solo se ve mientras lo pulsa. Es la izquierda: llega por el lado libre, el que no ocupa la pinza de la fotocélula. SDE: su sombra en el tablero, muy suave
const DEDO=mano(SC),SDE=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float uA;void main(){float q=exp(-dot(u,u)*3.2)-.04;if(q<=0.)discard;gl_FragColor=vec4(.02,.04,.08,q*uA);}'}),g=new THREE.PlaneGeometry(.050,.110).rotateX(-Math.PI/2).rotateY(.62),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>ZF)p.setZ(i,ZF);const q=new THREE.Mesh(g,m);q.renderOrder=1;q.userData.noFit=true;q.visible=false;SC.add(q);return q})();
DEDO.H.scale.x*=-1;DEDO.mt.color=lin('#c8967c');
// la mesa, sin manchas de sombra; en su reflejo, solo lo que se nota (mec_m2.js)
// Los blancos, cada uno con el suyo: la canaleta y el osciloscopio, algo tostados; la regla, blanca
for(const m of MATS){const c={cna:'#b0aea9',osb:'#cbc6b8',osp:'#c3beaf'}[(m.userData.o||{}).id];if(c)m.color.copy(lin(c))}
mesaLisa();limpiaF();reflejoLigero();alcance();
