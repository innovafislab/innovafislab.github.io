/* ================= el banco, con el láser y los dos discos ================= */
// Jinetes: el láser, el disco portalentes y el disco portadiafragmas
const XLA=XB-.200,XLE=XB-.030,EXIT=XLA+.106;
const BAN=new THREE.Group();SC.add(BAN);BAN.position.x=XB;const BAB=new Body(BAN);bancoIN(BAB,.600);const YCO=jineteIN(BAB,XLA-XB);jineteIN(BAB,XLE-XB);jineteIN(BAB,XE+PDV-XB);BAB.done();
/* ----- láser de helio-neón de 1 mW: perfil de aluminio anodizado, con las dos tapas negras, sobre su vástago ----- */
// Como el del fabricante de los demás aparatos: el haz sale por el hueco de la tapa de delante; arriba, el piloto rojo; detrás, la llave de contacto y el cable de red. El origen del grupo, en el eje del haz, sobre el vástago
CU.anl=mat('#454c55',.42,.40,{grain:.000010,gs:.016,cloud:.24,scr:.30,brush:2,id:'anl'});CU.tapl=mat('#11151b',.40,.10,{grain:.000014,gs:.018,cloud:.25,scr:.30,wear:.35,wcol:'#6a6c70',id:'tapl'});
const LAS=new THREE.Group();SC.add(LAS);LAS.position.set(XLA,YAX,0);const LSB=new Body(LAS);
{const B=LSB,c=(r=4.6,k=0)=>cuRR(-23-k,-61-k,23+k,21+k,r,5);
 B.add(cuExt(c(),.1900,.0004,1,[],.018,34),CU.anl,ejeX(-.0990,0)).add(cuExt(c(5.4,.5),.0150,.0011,2,[cuCir(13.6,44).reverse()],.016,34),CU.tapl,ejeX(.0910,0)).add(cuExt(c(5.4,.5),.0075,.0009,1,[],.016,34),CU.tapl,ejeX(-.1060,0));
 // hueco de salida: tubo negro, diafragma del fondo y la ventana del tubo láser
 B.push(MX(0,0,0,0,0,-Math.PI/2));B.add(ring(.0128,.0139,.0920,.1052,.0003,44,{cell:.006}),M.blk2).add(cyl(.0136,.0910,.0932,.0002,40),CU.tapl).add(ring(.0030,.0064,.0930,.0958,.0005,32),CU.tapl).add(cyl(.0031,.0930,.0944,.0002,22),M.nik);
 // tapa de atrás: cerradura de la llave y pasacables
 B.add(ring(.0079,.0100,-.1086,-.1055,.0006,40),M.nik).add(cyl(.0080,-.1080,-.1055,.0005,36),M.nik,MX(0,0,0)).add(lathe([[.0036,-.1230],[.0050,-.1230],[.0068,-.1086],[.0084,-.1080],[.0084,-.1055],[.0036,-.1055]],.0008,28,{cl:true}),M.gom,MX(.0400,0,0));B.pop();
 // piloto de encendido: su aro
 B.add(ring(.0052,.0072,.0206,.0232,.0006,36),CU.neg,MX(0,0,0));
 for(const x of[-.084,.078])for(const z of[-.0150,.0150])B.add(cyl(.0040,-.0640,-.0606,.0006,20),M.gom,MX(x,0,z));
 for(const y of[-.0560,.0160])for(const z of[-.0180,.0180])for(const [x,s] of[[-.1059,-1],[.1059,1]])tornC(B,mul(MX(x,y,z,0,s*Math.PI/2),AZ),.0019,'cruz',M.nik,y*90+z*50);
 // vástago
 B.add(lathe([[0,-.0650],[.0090,-.0650],[.0090,-.0608],[0,-.0608]],.0007,30),M.nik).add(cyl(.0050,-.1900,-.0640,.0004,24),CU.ace);
 // rótulos, iguales en los dos costados: el aviso, en amarillo, y los datos, en blanco
 const av=(x,w,h)=>{const y='#dda654',k='#1b1c1e';x.lineJoin='round';const tri=(q,e)=>{x.beginPath();x.moveTo(w/2,3.2+q*1.7);x.lineTo(w/2+17.4-q*1.5,33.4-q*.9);x.lineTo(w/2-17.4+q*1.5,33.4-q*.9);x.closePath();if(e)x.fill();else x.stroke()};
   x.strokeStyle=y;x.lineWidth=.55;tri(0);x.fillStyle=y;tri(1.9,1);x.fillStyle=x.strokeStyle=k;const X=w/2,Y=24.4;x.lineWidth=.42;for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?3.6:5.2;x.beginPath();x.moveTo(X+1.4*Math.cos(a),Y+1.4*Math.sin(a));x.lineTo(X+r*Math.cos(a),Y+r*Math.sin(a));x.stroke()}x.beginPath();x.arc(X,Y,1.7,0,7);x.fill();x.beginPath();x.moveTo(X,Y);x.lineTo(X+9.4,Y);x.lineWidth=.5;x.stroke();
   x.strokeStyle=y;x.lineWidth=.55;x.strokeRect(.6,38,w-1.2,24);x.fillStyle=y;x.fillRect(2.4,39.8,w-4.8,20.4);x.fillStyle=k;cuT(x,'RADIACIÓN LÁSER',w/2,44.6,3.2,'center',700);cuT(x,'NO MIRAR EL HAZ',w/2,48.9,3.2,'center',700);cuT(x,'PRODUCTO LÁSER DE CLASE 2',w/2,53.4,2.45,'center',600);cuT(x,'P < 1 mW',w/2,57.8,2.9,'center',600)},
  da=(x,w,h)=>{x.fillStyle='#e6e5dc';cuT(x,'Láser de helio-neón',0,4.6,4.4,'left',700);cuT(x,'λ = 632,8 nm',0,11.6,5.6,'left',700);cuT(x,'230 V ∼  50/60 Hz  35 VA',0,17,3,'left',500)};
 for(const s of[-1,1]){const f=(a,y)=>MX(a,y,s*.02312,0,s>0?0:Math.PI);cuRot(B,.0420,.0640,10,av,'lav',f(-.0665,-.0200),.014);cuRot(B,.0640,.0190,12,da,'lda',f(.0440,-.0480),.014)}
 B.done()}
CU.pil=mat('#a01018',.24,0,{id:'pil',frag:'totalEmissiveRadiance+=vec3(.62,.012,.020);'});const PIL=[LEDO,CU.pil].map(m=>{const b=new Body(LAS);b.add(lathe([[0,.0215],[.0050,.0215],[.0050,.0280],[.0040,.0305],[0,.0312]],.0010,30),m);return b.done()});
// llave: gira con su grupo; en marcha, un cuarto de vuelta
const LLA=new THREE.Group();LAS.add(LLA);LLA.position.set(-.1078,0,0);const LLB=new Body(LLA);LLB.add(rbox(.0110,.0070,.0020,.0003,.01),M.nik,MX(-.0045,0,0)).add(cuExt([[-34,-7],[-31,-10],[-13,-10],[-10,-6],[-10,6],[-13,10],[-31,10],[-34,7]],.0046,.0009,1,[cuCir(2.6,20,-29,0).reverse()],.02),mat('#3e4a6e',.42,0,{grain:.00001,gs:.02,cloud:.2,id:'llv'}),MX(0,0,-.0023));LLB.done();
/* ================= los dos discos ================= */
const PLE=new THREE.Group();SC.add(PLE);PLE.position.set(XLE,YAX,0);const LEB=new Body(PLE);lenIN(LEB);LEB.done();
const POR=new THREE.Group();SC.add(POR);POR.position.set(XE,YAX,0);const POB=new Body(POR);porIN(POB);POB.done();
/* ================= placas de 50 × 50 mm ================= */
// 0, cuatro dobles rendijas; 1, abertura circular; 2 y 3, redes. Las de vidrio llevan la película negra con sus rótulos; la de la abertura es una chapa de aluminio. Miran al láser (−x), con el eje z hacia la derecha de quien las mira desde allí
const PARES=[{b:.2,g:.25},{b:.1,g:.25},{b:.1,g:.5},{b:.1,g:1}],PZ=[-13.5,-4.5,4.5,13.5],HOLE=.4,REDES=[{n:4,k:.5},{n:10,k:.28}],es=(v,d)=>v.toFixed(d).replace('.',','); // rendijas: anchura b y separación g de cada par (mm) y su sitio en la placa; diámetro nominal de la abertura (mm); redes: líneas por milímetro y fracción de cada periodo que deja pasar la luz
const PLM={},plaD=(x,w,h,k)=>{x.save();x.translate(w/2,h/2);
  if(k===1){x.fillStyle='rgba(28,30,33,.92)';cuT(x,'Ø '+es(HOLE,1)+' mm',-21.5,-16.6,4.4,'left',700);x.strokeStyle='rgba(30,32,36,.55)';x.lineWidth=.16;x.beginPath();x.arc(0,0,1.35,0,7);x.stroke();x.fillStyle='rgba(30,32,36,.30)';x.beginPath();x.arc(0,0,.95,0,7);x.fill();x.fillStyle='#050506';x.beginPath();x.arc(0,0,HOLE/2+.05,0,7);x.fill();x.restore();return}
  // vidrio: cerco claro; película
  x.fillStyle='rgba(226,232,231,.30)';x.fillRect(-25,-25,50,50);const R=k>1,t=-16.9,b=17.8,q='#dfe5e6';x.fillStyle=R?'rgba(24,26,29,.97)':'#0c0d0f';x.beginPath();x.rect(-22.6,t,45.2,b-t);x.fill();
  x.fillStyle='rgba(20,22,25,.95)';cuT(x,R?REDES[k-2].n+' líneas/mm':'4 dobles rendijas',-21.8,-18.7,3.3,'left',700);
  if(R){const G=REDES[k-2],p=1/G.n;x.fillStyle='rgba(150,158,160,1)';x.fillRect(-15,-12,30,24);x.fillStyle='#0c0d0f';for(let v=-15;v<15-1e-6;v+=p)x.fillRect(v,-12,p*(1-G.k),24)}
  else{x.fillStyle=q;PARES.forEach((P,i)=>{for(const s of[-1,1])x.fillRect(PZ[i]+s*P.g/2-P.b/2,-11,P.b,16);cuT(x,es(P.b,1),PZ[i],9.6,3.1,'center',600);cuT(x,es(P.g,P.g<.3?2:1),PZ[i],14.4,3.1,'center',600)});x.font='italic 600 3.4px Georgia,serif';x.textAlign='center';x.fillText('b',-20.6,9.6);x.fillText('g',-20.6,14.4);cuT(x,'mm',20.4,12,2.4,'center',500)}
  x.restore()},
 // material del dibujo de la placa k: uno solo para todas sus copias
 plaM=k=>PLM[k]||(PLM[k]=(()=>{const q=k>1?36:26,t=canvasTex(50*q,50*q,(x,w)=>{x.clearRect(0,0,w,w);x.setTransform(q,0,0,q,0,0);plaD(x,50,50,k)});t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;return mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:k===1,side:THREE.DoubleSide,id:'pla'+k,order:3})})());
function placaP(par,k){const g=new THREE.Group();par.add(g);const B=new Body(g);if(k===1)B.add(cuExt(cuRR(-25,-25,25,25,2.6,4),.0010,.00025,1,[],.010,34),M.alu,ejeX(-.0005,0)).add(new THREE.CircleGeometry(.00045,16),M.blk2,MX(.00053,0,0,0,Math.PI/2));
 B.add(new THREE.PlaneGeometry(.0500,.0500,5,5),plaM(k),MX(k===1?-.00056:-.00090,0,0,0,-Math.PI/2));B.done();if(k!==1)vidMesh(g,rbox(.0020,.0500,.0500,.0003,.03,1),cuVid({a:.035,e:.55,p:2.6}),111);return {g,B}}
// cada placa está dos veces: en el portadiafragmas y tumbada en la mesa; se ve una de las dos. MES: su sitio en la mesa [x, z, giro]
const MES=[[-.632,.186,.50],[-.560,.192,.42],[-.488,.186,.54],[-.416,.192,.46]],LEM=[-.722,.192,.5],TUM=(x,z,a,y)=>MX(x,y,z,0,a),PLH=[],PLT_=[],SPL=[];
for(let k=0;k<4;k++){const h=placaP(POR,k),t=placaP(SC,k);t.g.applyMatrix4(mul(TUM(...MES[k],k===1?.00065:.0012),MX(0,0,0,0,0,-Math.PI/2)));if(k!==1){cuSuelto(t.B);const q=new THREE.Group();SC.add(q);q.position.set(MES[k][0],0,MES[k][1]);q.rotation.y=MES[k][2];SPL[k]=cuPonS(q,cuSombra(.058,.058,[{x0:-.0247,x1:.0247,y0:.0004,y1:.0016,z0:-.0247,z1:.0247}],.24,96),.0002)}PLH.push(h);PLT_.push(t)}
/* ================= la lente, de f = +10 ================= */
const lenteP=(par,m,an)=>{const g=new THREE.Group();par.add(g);g.applyMatrix4(m);const B=new Body(g);monIN(B,'+10','l',an);B.done();vidMesh(g,G_LEV,cuVid({a:.06,e:.75,p:2.0,k:1.3}),111).position.y=.0051;return {g,B}},LEH=lenteP(SC,MX(XLE-.0111,YAX,0,0,0,Math.PI/2),.75),LET=lenteP(SC,TUM(...LEM,.0092),-1.50),XLN=XLE-.0162; // XLN: plano de la lente, puesta
/* ================= cinta métrica ================= */
// Tendida en la mesa, junto al camino de la luz, con el cero justo debajo del plano de la placa. El gancho del extremo apoya en la mesa y la hoja, algo combada, baja enseguida hasta ella. La caja queda al final
const TAP={L:1660,W:19,z:.112},TAY=x=>.0006+.0066*Math.pow(Math.max(0,1-x/.070),2);
CU.cin=mat('#c48e45',.60,.02,{cloud:.10,scr:.18,uv:true,id:'cin',uniforms:uE,head:CUESC,frag:`{const float W=${TAP.W.toFixed(1)};vec2 p=vUU*vec2(${TAP.L.toFixed(1)},W);ePx(p);float y=p.y,z=W-y;
 float t=max(eP(p.x,1.,.075,.08)*max(eH(z,3.2),eH(y,2.2)),max(eP(p.x,5.,.085,.04)*max(eH(z,4.8),eH(y,3.2)),eP(p.x,10.,.105,.02)*eH(z,6.4)))*step(-.2,p.x);
 const float HN=4.2,HU=2.3;float k=floor(p.x/10.+.5),k5=floor(p.x/50.+.5)*5.,nk=step(2.5,k)*eN(vec2(p.x-10.*k,y-7.6),k,HN),un=step(2.5,k5)*eU(vec2(p.x-10.*k5+ADV*HU,y-4.2),HU);
 vec3 bk=vec3(.012);diffuseColor.rgb=eI(diffuseColor.rgb,bk,max(t,un));diffuseColor.rgb=eI(diffuseColor.rgb,mix(bk,vec3(.40,.030,.024),1.-step(.5,mod(k,10.))),nk);}`});
const TPG=new THREE.Group();SC.add(TPG);TPG.position.set(XE,0,TAP.z);const TPB=new Body(TPG);
{const B=TPB,P=[],N=[],I=[],U=[],X=[],m=7,L=mm(TAP.L);for(let i=0;i<=14;i++)X.push(i*.005);for(let i=1;i<=56;i++)X.push(.070+(L-.070)*i/56);X.forEach(x=>{const dy=x<.070?-2*.0066*(1-x/.070)/.070:0;for(let j=0;j<m;j++){const v=j/(m-1),q=2*v-1,c=.0013*q*q,dc=-.0013*4*q/mm(TAP.W);const l=Math.hypot(dy,1,dc);P.push(x,TAY(x)+c,mm(TAP.W)*(.5-v));N.push(-dy/l,1/l,-dc/l);U.push(x/L,v)}});for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d)}B.add(geo(P,N,I,U),CU.cin);
 // gancho, con sus dos remaches
 B.add(cuExt([[-8,.2],[8,.2],[9,5.5],[9,8.6],[-9,8.6],[-9,5.5]],.0011,.0002,1,[],.02),CU.tap,ejeX(-.0011,0)).add(cuExt([[-9,0],[9,0],[7.4,12],[4.4,17],[-4.4,17],[-7.4,12]],.0008,.0002,1,[],.02),CU.tap,mul(MX(-.0008,TAY(0)+.0014,0,0,0,-.172),new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0))));for(const z of[-.0042,.0042])B.add(cyl(.0020,0,.0009,.0004,18),M.nik,mul(MX(-.0008,TAY(0)+.0014,0,0,0,-.172),MX(.0088,.0007,z)));
 // caja: cuerpo amarillo entre dos tapas de goma negra, freno y pinza
 const o=[[0,0],[72,0],[74,3],[74,44],[68,58],[56,65],[22,65],[8,58],[0,42]],x0=L-.0060,ye=mat('#b78743',.36,0,{grain:.00001,gs:.02,cloud:.2,scr:.2,id:'cye'}),q=d=>o.map(([x,y])=>[x<37?x+d:x-d,y<30?y+d:y-d]);
 B.add(cuExt(cuMata(o,5),.0240,.0010,1,[],.016,34),ye,MX(x0,.0004,-.0120));for(const s of[-1,1])B.add(cuExt(cuMata(q(-.8),5),.0070,.0022,2,[],.016,34),CU.neg,MX(x0,.0012,s*.0148-.0035)).add(lathe([[0,0],[.0205,0],[.0205,.0010],[0,.0010]],.0004,48),ye,mul(MX(x0+.0370,.0330,s*.0180),MX(0,0,0,s*Math.PI/2)));
 rotulo(B,.0300,.0200,14,(x,w,h)=>{x.fillStyle='#17181a';cuT(x,'5 m',w/2,h/2+3,9,'center',700)},'cin',MX(x0+.0370,.0330,.01906));B.add(rbox(.0170,.0060,.0140,.0014,.01),CU.roj,MX(x0+.0080,.0560,0,0,0,.72));B.done()}
/* ================= la luz que llega a la pantalla ================= */
// Difracción de Fraunhofer de la placa puesta en el haz, calculada en cada punto del papel. Las posiciones se miden en milímetros desde el centro del papel; uC es el punto donde da el haz sin desviar
const LAMB=632.8e-6,W0=.33,ZRL=Math.PI*W0*W0/LAMB,haz=z=>W0*Math.sqrt(1+(z/ZRL)**2),ZEL=(XE-EXIT)*1000,WE=haz(ZEL),ZF=(XE-XLN)*1000-10,WL=haz((XLN-EXIT)*1000)*ZF/10; // haz gaussiano: radio en la boca del láser, a z milímetros de ella y al llegar a la placa; con la lente, distancia de su foco a la placa y radio del haz, ya ensanchado, en ella
const SCW=300,uP={uA:{value:1000},uMd:{value:0},uB:{value:.1},uG:{value:.25},uR:{value:.2},uDr:{value:.25},uK:{value:.5},uWs:{value:1},uE:{value:1},uC:{value:new THREE.Vector2()},uSd:{value:0},uV:{value:3.2},uH:{value:new THREE.Vector2(2.5,40)}}; // uV: cuánto se nota la luz; uH: desde qué intensidad y hasta cuál se va blanqueando el centro
CU.chp=mat('#11151c',.50,.05,{cloud:.07,scr:.24,id:'chp',cu:'D=mix(D,vec3(.80,.79,.76),max(step(.1497,abs(oP.z)),isOrthographic?0.:step(.5,oN.y)*smoothstep(.55,.90,distance(vWP,cameraPosition))));'}); // los cantos de los lados, blancos como el frente; el de arriba, negro: con él se lee la cinta. De lejos, cuando ya no llega a ocupar un punto de la pantalla del ordenador, también blanco: si no, salía una línea de puntos
// el papel mira a la ventana: con su blanco de verdad, la luz se comería la cuadrícula
CU.pap=mat('#cbc5bb',.62,0,{cloud:.05,uv:true,id:'pap',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-6,uniforms:Object.assign({},uE,uP),head:CUESC+`
uniform float uA,uMd,uB,uG,uR,uDr,uK,uWs,uE,uSd,uV;uniform vec2 uC,uH;float pInk=0.;const float LAM=${LAMB.toExponential(6)};
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float gra(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),f.x),mix(hsh(i+vec2(0.,1.)),hsh(i+vec2(1.,1.)),f.x),f.y);}
float snc(float x){return abs(x)<1e-4?1.:sin(x)/x;}
float jnc(float x){x=abs(x);if(x<3.){float t=x/3.,u=t*t;return 2.*(.5+u*(-.56249985+u*(.21093573+u*(-.03954289+u*(.00443319+u*(-.00031761+u*.00001109))))));}
 float t=3./x,f=.79788456+t*(.00000156+t*(.01659667+t*(.00017105+t*(-.00249511+t*(.00113653-t*.00020033))))),th=x-2.35619449+t*(.12499612+t*(.0000565+t*(-.00637879+t*(.00074348+t*(.00079824-t*.00029166)))));return 2.*f*cos(th)/(x*sqrt(x));}
float luzP(vec2 d){float I=0.;if(abs(d.y)<(uMd>.5&&uMd<1.5?70.:3.6*uWs)){
 if(uMd<.5){float s=d.x/sqrt(d.x*d.x+uA*uA),e=snc(3.14159265*uB*s/LAM),c=cos(3.14159265*uG*s/LAM);I=e*e*c*c*exp(-2.*d.y*d.y/(uWs*uWs));}
 else if(uMd<1.5){float r=length(d),j=jnc(6.2831853*uR*r/sqrt(r*r+uA*uA)/LAM);I=j*j;}
 else{float s=d.x/sqrt(d.x*d.x+uA*uA),m0=floor(s*uDr/LAM+.5),A=0.;for(int n=-1;n<=1;n++){float m=m0+float(n),q=m*LAM/uDr,x=d.x-uA*q/sqrt(1.-q*q);A+=snc(3.14159265*uK*m)*exp(-x*x/(uWs*uWs));}I=A*A*exp(-2.*d.y*d.y/(uWs*uWs));}}return I*uE;}
`,frag:`{const float S=${SCW}.,HN=2.6,YN=${(SCW/2-6.6).toFixed(1)};vec2 p=vUU*S;ePx(p);
 float I=max(eQ(p.x,1.,.050,eF.x,0.),eQ(p.y,1.,.050,eF.y,0.))*.46;I=max(I,max(eQ(p.x,5.,.070,eF.x,0.),eQ(p.y,5.,.070,eF.y,0.))*.64);I=max(I,max(eQ(p.x,10.,.105,eF.x,0.),eQ(p.y,10.,.105,eF.y,0.))*.88);
 float k=floor(p.x/10.+.5),qy=(p.y-YN)/HN,hay=step(.5,k)*step(k,S/10.-.5),z5=floor(p.x/50.+.5)*50.,h5=step(1.,z5)*step(z5,S-1.);I*=1.-hay*max(1.-smoothstep(.68,.90,abs(p.x-10.*k)/HN),h5*(1.-smoothstep(.70,.84,abs(p.x-z5-3.9)/HN)))*(1.-smoothstep(.66,.82,abs(qy-.5)));I=max(I,1.-pow(1.-min(1.,hay*eN(vec2(p.x-10.*k,p.y-YN),k,HN)+h5*eU(vec2(p.x-z5-2.3,p.y-YN),HN))*.95,2.2));I*=.55+.45*smoothstep(.2,.9,uRoom);pInk=I;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.020,.062,.150),I);
 // el papel deja a la vista un milímetro de la chapa, todo alrededor: con ese borde la pantalla no se confunde con la pared blanca
 vec2 bo=clamp((max(vec2(1.1),eF*1.2)-min(p,S-p))/max(eF,vec2(1e-4))+.5,0.,1.);diffuseColor.rgb*=1.-.74*max(bo.x,bo.y);}`,
 // la luz del láser se suma a la que ya tiene el papel; donde hay tinta vuelve menos
 end:`{vec2 q=vUU*${SCW}.;float I=luzP(q-${SCW/2}.-uC);if(I>1e-5){I*=.82+.36*gra(q*7.3+uSd);float v=1.-exp(-uV*pow(I,.7));vec3 R=vec3(1.9,.026,.012)*mix(vec3(1.),vec3(.22,.55,.8),pInk)+vec3(.6,.62,.45)*smoothstep(uH.x,uH.y,I);gl_FragColor.rgb=mix(gl_FragColor.rgb,R,v);}}`});
/* ================= la pantalla ================= */
// Chapa de 30 × 30 cm, blanca por delante y negra por detrás, con el papel milimetrado pegado. Su vástago, corto, entra en un tubo con abrazadera, y este en la base de tonel. La cara del papel pasa por el origen del grupo. Se mueve a lo largo de la cinta: su sombra va con ella
const PNV=.0074,PAN=cuMov(SC,(B,mt)=>{const W={add(g,m,x){B.add(g,mt(m),x);return W},push(m){B.push(m);return W},pop(){B.pop();return W}}; // las piezas comunes, con los materiales de lo que se mueve
 B.add(new THREE.PlaneGeometry(mm(SCW),mm(SCW),12,12),mt(CU.pap),MX(-.00015,YAX,0,0,-Math.PI/2)).add(rbox(.0010,mm(SCW),mm(SCW),.0002,.024),mt(CU.chp),MX(.0005,YAX,0));
 // escuadra remachada y vástago
 B.add(cuExt(cuRR(-13,-150,13,-118,2,2),.0016,.0004,1,[],.014),mt(CU.dis),ejeX(.0011,YAX)).add(rbox(.0110,.0200,.0130,.0014,.012),mt(CU.dis),MX(.0074,YAX-.1380,0));for(const z of[-.0090,.0090])B.add(cyl(.0024,.0024,.0038,.0006,16),mt(M.nik),mul(MX(0,YAX-.1240,z),MX(0,0,0,0,0,-Math.PI/2)));
 B.add(cyl(.0050,YAX-.1900,YAX-.1320,.0004,24),mt(CU.ace),MX(PNV,0,0));tuboIN(W,MX(PNV,0,0),.0470,YAX-.1580,2.55);tonelIN(W,MX(PNV,0,0),1.2)});
PAN.casa.position.x=XE+mm(AMN);PAN.otro.position.x=XE+mm(AMX);
// su sombra en la mesa: la de la chapa, ancha y suave, y la de la base, junto a ella. No se pinta fuera del tablero
for(const [w,d,n,L] of[[.88,.62,88,[{x0:0,x1:.0012,y0:YAX-.150,y1:YAX+.150,z0:-.150,z1:.150},{r:.0100,y0:.056,y1:.130,x:PNV}]],[.17,.17,64,[{r:.0320,y0:0,y1:.052,x:PNV,z:.0080}]]]){const q=cuPonS(PAN.g,cuSombra(w,d,L,1,n)),m=q.material;m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQw;').replace('#include <project_vertex>','#include <project_vertex>\nvQw=(modelMatrix*vec4(transformed,1.)).xz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQw;').replace('void main() {','void main() {\nif(vQw.x<'+TBL.x0.toFixed(4)+'||vQw.x>'+TBL.x1.toFixed(4)+'||vQw.y<'+TBL.z0.toFixed(4)+'||vQw.y>'+TBL.z1.toFixed(4)+')discard;')};m.customProgramCacheKey=()=>'cuSmb'}
/* ================= la luz roja sobre las piezas ================= */
// Donde el haz da en una pieza se ve una mancha roja: el centro, muy vivo, y un cerco tenue. uW: radio del haz (mm); uQ: cuánta luz
const mancha=(par,R,m,w,q)=>{const u={uW:{value:w},uQ:{value:q}},a=new THREE.Mesh(new THREE.PlaneGeometry(2*R,2*R),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:Object.assign(u,{uL:{value:1}}),vertexShader:'varying vec2 p;void main(){p=(uv*2.-1.)*'+(R*1000).toFixed(2)+';gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uW,uQ,uL;varying vec2 p;void main(){float r=length(p),f=smoothstep('+(R*1000).toFixed(2)+','+(R*700).toFixed(2)+',r),I=(exp(-2.*r*r/(uW*uW))+.035*exp(-r/(1.6*uW+.5)))*uQ,v=(1.-exp(-3.*I))*f*uL;gl_FragColor=vec4(vec3(1.,.13,.07)+vec3(0.,.55,.42)*smoothstep(1.2,4.,I),v);}'}));a.applyMatrix4(m);a.renderOrder=112;a.userData.noFit=true;a.raycast=()=>{};par.add(a);a.u=u;return a};
const cara=(x,y=0,z=0)=>MX(x,y,z,0,-Math.PI/2),MCH={p:mancha(POR,.0060,cara(-.00115),WE,3.2),a:mancha(POR,.0240,cara(-.00070),WL,.34),l:mancha(SC,.0040,cara(XLE-.0184,YAX),haz((XLN-EXIT)*1000),3.6),s:mancha(LAS,.0042,MX(.0962,0,0,0,Math.PI/2),.9,3)};
/* ================= el cable del láser ================= */
{const B=new Body(SC),r=.0032,c=cuCae(XLA-.0400,r);cuTuboR(B,{p:V3(XLA-.1220,YAX-.0400,0),d:V3(-1,0,0)},[[XLA-.1500,YAX-.0460,-.0040],[XLA-.1690,.1820,-.0260],[XLA-.1730,.1080,-.0640],[XLA-.1670,.0480,-.1080],[XLA-.1520,.0130,-.1520],[XLA-.1290,r+.0003,-.1920],[XLA-.0990,r+.0002,-.2340],...c.p],c.Z,M.cgr,r);B.add(new THREE.PlaneGeometry(0,0),M.cgr,MX(XLA+.0072,-.3000,TBL.z0-.0182));cuToma(B,c.e,M.cgr);B.done()}
