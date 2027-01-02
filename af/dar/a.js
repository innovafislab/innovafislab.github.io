
/* ================= el laboratorio, detrás ================= */
salaH({az:-45});mate();
/* ================= el depósito ================= */
// Medidas (m): TX, eje; RI y RO, radios; YF, fondo; YA, eje de la tubería, que es el origen de alturas; YT, borde
const TX=-.300,RI=.035,RO=.0385,YA=.062,YF=YA-.024,YT=YA+.462;
const DEP=new Body(SC);DEP.add(lathe([[0,.0004],[.0550,.0004],[.0566,.0022],[.0566,.0170],[.0545,.0190],[.0455,.0190],[.0455,YF],[.0400,YF],[.0345,YF],[.0200,YF],[0,YF]],.0010,72),M.wht,MX(TX,0,0));DEP.done();
const LG=new THREE.Group();LG.position.x=TX;SC.add(LG);glassCyl(LG,RI,RO,YF+.0001,YT,{n:60});
const ESC=escala({agua:1,R:RO+.0003,y0:YA,u:10,p:[.1,.5,1],l:[3.0,4.4,6.0],n:1,m:45,w:8,x0:8,xn:-3.4,H:5.2,an:1.2,b1:4});LG.add(ESC);
/* ================= la tubería y los seis tubos ================= */
// Metacrilato: 7 mm por dentro y 11 por fuera; X1 y X6, el primer tubo y el último; LTB, longitud total hasta la salida; XE, la salida
const X1=-.195,DX=.080,X6=X1+5*DX,X0=TX+RI,XE=X6+.022,HS=.030,TUB=new THREE.Group();SC.add(TUB);
const BW=.520,BZ=-.0140,BX=(X1+X6)/2,PLA={pl:[BZ,BX-BW/2,BX+BW/2,0],py:[.0275,YA+.444]};
const LIQ=aguaCil(LG,RI,YF,YT-.002,{mat:{col:'#c9dfe4',per:.10,tx:.15,sc:[.49,.615,.665,.50],tab:PLA,esc:ESC.tras,dif:true,pz:piezas([[[[TX+RO-.001,YA,0],[1,0,0],.0170,.0117,.0056,'#1d2022']]]),apo:[TX,0,YF,.0455],cf:[.8,.8,.78]}});
const gT=glassMat({a:.03,e:.80,k:1,col:'#c6d6d6',p:2.0}),gB=glassMat({a:.015,e:.5,k:.8,col:'#c6d6d6',p:2.2,side:THREE.BackSide}),cap=(r,l)=>new THREE.CylinderGeometry(r,r,l,24,1,true);
{const L=XE-X0;wetMesh(TUB,cap(.0055,L).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),gT,3);wetMesh(TUB,cap(.0055,L).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),gB,0);aguaTubo(TUB,new THREE.CylinderGeometry(.0052,.0052,L,28,1,true).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),.0052,{eje:[1,0,0],...PLA})}
// los tubos finos son de vidrio: en los bordes, donde se mira a lo largo de la pared, se ve una línea oscura
const gF=glassMat({a:.030,e:.88,k:1.15,col:'#8ea3a6',p:2.5}),gR=glassMat({a:.012,e:.55,k:.8,col:'#9fb2b4',p:2.6,side:THREE.BackSide});
// Menisco: el agua sube por la pared (MEA) y su superficie es cóncava. Se pinta sobre lo que hay detrás: cuánta agua cruza cada rayo a cada altura y, donde el rayo roza la superficie, una línea oscura en forma de U. La lectura es la del punto más bajo, el origen
const MEA=.0014,MENM=wetMat({side:THREE.FrontSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.DstColorFactor,blendDst:THREE.ZeroFactor,uniforms:{uTi:{value:new THREE.Color('#b2d2dd')}},vertexShader:'varying vec3 vW;varying vec2 vN;varying float vY;void main(){vN=normalize(position.xz);vY=position.y;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:WETG+`varying vec3 vW;varying vec2 vN;varying float vY;uniform vec3 uTi;void main(){vec2 V=normalize((uOr>.5?-uVd:uCm-vW).xz),n=normalize(vN);float q=abs(n.x*V.y-n.y*V.x),y=clamp(vY/${MEA.toFixed(5)},0.,1.),ra=sqrt(y),l=sqrt(max(1.-q*q,0.))-sqrt(max(ra*ra-q*q,0.)),w=max(fwidth(q)*1.2,.05),wy=max(fwidth(vY)*.9,.00012);
 vec3 t=pow(uTi,vec3(l*1.0));float k=.62*exp(-pow((q-ra)/w,2.))*step(.02,y)+.55*exp(-pow(vY/wy,2.));gl_FragColor=vec4(t*(1.-min(k,.72)*(1.-.55*y)),1.);}`}),G_MEN=new THREE.CylinderGeometry(.00372,.00372,MEA,26,6,true).translate(0,MEA/2,0);
const COL=[],HC=.425;for(let i=0;i<6;i++){const x=X1+i*DX;wetMesh(TUB,cap(.0040,HC).translate(x,YA+.0055+HC/2,0),gF,3);wetMesh(TUB,cap(.0040,HC).translate(x,YA+.0055+HC/2,0),gR,0);const c=aguaTubo(TUB,new THREE.CylinderGeometry(.0037,.0037,1,24,1).translate(0,.5,0),.0037,PLA);c.position.set(x,YA+.0040,0);
 const m=wetMesh(TUB,G_MEN,MENM,2.5);m.position.set(x,YA,0);COL.push({c,m,x})}
// racor de compresión, de nailon negro: valona contra la pared, tuerca hexagonal, rosca y capuchón con estrías que aprieta la junta
const PIE=new Body(SC);{const m=mul(MX(TX+RO,YA,0),AXX),hx=t=>{const a=((t%(Math.PI/3))+Math.PI/3)%(Math.PI/3)-Math.PI/6;return Math.cos(Math.PI/6)/Math.cos(a)};PIE.add(lathe([[.0056,-.0012],[.0128,-.0012],[.0128,.0012],[.0056,.0012]],.0005,44,{cl:true}),M.pla,m).add(lathe([[.0056,.0012],[.0120,.0012],[.0120,.0064],[.0056,.0064]],.0004,48,{cl:true,mod:hx,r0:.0090}),M.pla,m).add(rosca(.0088,.0096,.0060,.0092,.0014,{n:30,q:5}),M.pla,m).add(ring(.0056,.0089,.0056,.0100,.0002,30),M.pla,m).add(lathe([[.0056,.0086],[.0108,.0086],[.0110,.0140],[.0092,.0182],[.0068,.0196],[.0056,.0196]],.0010,72,{cl:true,fs:2,mod:KN(14,.05),r0:.0090}),M.pla,m).add(new THREE.TorusGeometry(.0060,.0007,8,28).rotateX(Math.PI/2),M.gom,mul(m,MX(0,.0197,0)))}PIE.done();
// en cada unión, un casquillo torneado de metacrilato, pegado sobre la tubería, y una junta tórica negra, por la que entra el tubo de vidrio
const CASH=.0165;{const f=glassMat({a:.075,e:.92,k:1.35,p:1.5,col:'#b9cdcf'}),b=glassMat({a:.04,e:.55,k:.7,p:1.7,col:'#b9cdcf',side:THREE.BackSide}),g=lathe([[.0076,.0022],[.0076,CASH-.0010],[.0066,CASH],[.0043,CASH]],.0004,36,{cell:.01});for(const q of COL){wetMesh(TUB,g.clone().translate(q.x,YA,0),b,1);wetMesh(TUB,g.clone().translate(q.x,YA,0),f,4)}}
{const JUN=new Body(SC);for(const q of COL)JUN.add(new THREE.TorusGeometry(.0051,.0010,10,34).rotateX(Math.PI/2),M.gom,MX(q.x,YA+CASH+.0007,0));JUN.done();}
// salida en cuello de cisne: la tubería sube y vuelve a bajar, de modo que siempre va llena; HS, altura de la boca sobre el eje
const XC=XE+.056,YC=YA+HS,CUR=new THREE.CatmullRomCurve3([V3(XE-.0005,YA,0),V3(XE+.0100,YA+.0002,0),V3(XE+.0195,YA+.0062,0),V3(XE+.0235,YA+.0200,0),V3(XE+.0270,YA+.0380,0),V3(XE+.0385,YA+.0490,0),V3(XE+.0510,YA+.0440,0),V3(XE+.0558,YA+.0350,0),V3(XC,YC,0)],false,'centripetal');
// el agua del cuello: NEC.pon(vc, y) la corta cuando entra aire por la boca (vc, de 0, lleno, a 1); entonces solo queda en la rama que sube, hasta la altura y del agua del depósito
const NEC={h:[],c:0,m:-1,r:new THREE.Mesh(new THREE.TorusGeometry(.0046,.0004,6,28),new THREE.MeshBasicMaterial({color:lin('#2f6078'),toneMapped:false})),pon(vc,y){let k=0;while(k<this.c&&this.h[k]<y)k++;const m=Math.round(72+(k-72)*vc);if(m===this.m)return;this.m=m;this.w.geometry.setDrawRange(0,m*24*6);this.r.visible=m<72;if(m<72){this.r.position.copy(CUR.getPointAt(m/72));this.r.quaternion.setFromUnitVectors(V3(0,0,1),CUR.getTangentAt(m/72))}}};for(let i=0;i<=72;i++){NEC.h.push(CUR.getPointAt(i/72).y-YA);if(NEC.h[i]>NEC.h[NEC.c])NEC.c=i}TUB.add(NEC.r);
{const g=new THREE.TubeGeometry(CUR,72,.0055,24,false);wetMesh(TUB,g,gT,3);wetMesh(TUB,g,gB,0);{const n=72,w=new THREE.TubeGeometry(CUR,n,.0050,24,false),a=[];for(let i=0;i<=n;i++){const t=CUR.getTangentAt(i/n);for(let j=0;j<=24;j++)a.push(t.x,t.y,t.z)}w.setAttribute('aT',new THREE.Float32BufferAttribute(a,3));NEC.w=aguaTubo(TUB,w,.0050,PLA)}wetMesh(TUB,new THREE.RingGeometry(.0035,.0055,28).rotateX(Math.PI/2).translate(XC,YC,0),glassMat({solid:true,side:THREE.DoubleSide,col:'#d3dcda'}),3)}

/* ================= el tablero con las escalas ================= */
// Un tablero blanco de PVC. Lleva serigrafiadas una raya cada centímetro y el número de cada tubo; las dos escalas en milímetros, junto al primer tubo y al último, son reglas de aluminio lacado, atornilladas. El cero, en el eje de la tubería
// Los tubos y la tubería dejan en el tablero una sombra suave, corrida hacia el lado contrario a las ventanas: SOTX guarda cuánta luz de la sala tapa cada uno a cada distancia (r, los verticales; g, la tubería). Un tubo con agua, que desvía la luz como una lente, tapa más que uno vacío
const BH=.4785,uNV={value:new Float32Array(6)},SOTX=(()=>{const n=128,d=new Uint8Array(n*4),L=ENVD.g.filter(q=>q[2]>.05).map(q=>({u:q[0]/q[2],v:q[1]/q[2],w:(.2126*q[3]+.7152*q[4]+.0722*q[5])*q[2],e:.20/q[2]})),W=L.reduce((a,q)=>a+q.w,0),h=-BZ*1000,f=(D,R,k)=>L.reduce((a,q)=>{const c=D+h*q[k],b=1.2+h*q.e;return a+q.w*(sst(-b,b,c+R)-sst(-b,b,c-R))},0)/W;for(let i=0;i<n;i++){d[4*i]=Math.round(255*Math.min(1,2*f(-50+110*i/(n-1),4,'u')));d[4*i+1]=Math.round(255*Math.min(1,1.6*f(-70+110*i/(n-1),5.5,'v')));d[4*i+3]=255}const t=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})(),
 r4=n=>'('+n.toFixed(4)+')',SOMH=GLSL_NUM+`uniform sampler2D tSo;uniform float uNv[6];
vec3 somT(vec2 p){float s=0.,t=0.;for(int i=0;i<6;i++){float x=p.x-${r4(X1*1000)}-float(i)*${r4(DX*1000)};if(x>-50.&&x<60.){float a=texture2D(tSo,vec2((x+50.)/110.,.5)).r*.5,f=smoothstep(8.,-8.,p.y-uNv[i]+6.)*smoothstep(-22.,-6.,p.y);s+=a*mix(.55,1.55,f)*smoothstep(-22.,-6.,p.y);t+=a*f*1.4;}}
 float b=texture2D(tSo,vec2((p.y+70.)/110.,.5)).g*.625*step(-70.,p.y)*step(p.y,40.);s+=b*1.15;t+=b;return mix(vec3(1.),vec3(.80,.94,1.),min(t*.9,1.))*(1.-min(s,.75));}`,uSO=Object.assign({tSo:{value:SOTX},uNv:uNV},uD);
const TBA=new Body(SC);{const pv=mat('#f8f7f3',.38,0,{grain:.000010,gs:.022,cloud:.22,scr:.16,dust:.03,id:'tbd',uniforms:uSO,head:SOMH,frag:`{vec2 p=vOP.xy*1000.;if(vON.z>.7){vec2 fw=max(fwidth(p),vec2(1e-4));float px=fw.y,I=0.,iy=step(-.3,p.y)*step(p.y,430.3);
 float g=tick(p.y,10.,.11,px)*.26;g=max(g,tick(p.y,50.,.17,px)*.50);I=g*iy*step(${r4(X1*1000)}-1.5,p.x)*step(p.x,${r4(X6*1000)}+1.5);
 float kc=floor((p.x-${r4(X1*1000)})/${r4(DX*1000)}+.5);I=max(I,step(-.5,kc)*step(kc,5.5)*num(vec2((p.x-${r4(X1*1000)}-kc*${r4(DX*1000)})/8.4,(p.y+27.6)/8.4),kc+1.,dFdx(p)/8.4,dFdy(p)/8.4));
 // el uso: cercos y chorreones de agua ya seca, sobre todo por abajo, y los bordes algo sucios
 float c1=texture2D(tN,vec2(vOP.x*34.,vOP.y*1.1+.3)).r,c2=texture2D(tN,vOP.xy*vec2(5.1,3.7)+.2).b,c3=tz(9.,.2).g,b0=smoothstep(.16,-.02,vOP.y);float e=min(min(p.x-${r4((BX-BW/2)*1000)},${r4((BX+BW/2)*1000)}-p.x),min(p.y+34.5,${r4((BH-.0345)*1000)}-p.y));
 diffuseColor.rgb*=1.-(.10*smoothstep(.58,.80,c1)*(.25+.75*b0)+.045*smoothstep(.45,.75,c2)*b0)*vec3(.80,.90,1.10);diffuseColor.rgb*=1.-.10*exp(-max(e,0.)*.55)*(.5+c3);roughnessFactor=clamp(roughnessFactor+(c3-.5)*.20+.16*smoothstep(.55,.8,c1)*b0,.2,.8);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.035,.045),I);diffuseColor.rgb*=somT(p);}}`}),
  re=mat('#fbfaf6',.30,.10,{grain:.000006,gs:.018,cloud:.16,scr:.28,id:'esb',uniforms:uSO,head:SOMH,frag:`if(vON.z>.7){vec2 p=vOP.xy*1000.,fw=max(fwidth(p),vec2(1e-4));float px=fw.y,I=0.,iy=step(-.3,p.y)*step(p.y,430.3),x=p.x<${r4(BX*1000)}?${r4(X1*1000)}-5.0-p.x:p.x-${r4(X6*1000)}-5.0,e=p.x<${r4(BX*1000)}?-1.:1.,t=0.;t=max(t,tick(p.y,1.,.085,px)*step(x,3.6));t=max(t,tick(p.y,5.,.10,px)*step(x,5.2));t=max(t,tick(p.y,10.,.13,px)*step(x,7.2));I=t*step(0.,x)*iy;
  float k=floor(p.y/10.+.5);const float H=5.4;float n=step(-.5,k)*step(k,43.5)*num(vec2((x-13.4)*e/H,(p.y-10.*k)/H+.5),k,dFdx(p)/H,dFdy(p)/H)*ver(H,fw);I=max(I,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.024,.030),I);metalnessFactor*=1.-I;roughnessFactor=mix(roughnessFactor,.55,I);diffuseColor.rgb*=somT(p);}`});
 TBA.g.position.set(0,YA,BZ);TBA.add(rbox(BW,BH,.0050,.0008,.012,2),pv,MX(BX,BH/2-.0345,-.0025));
 for(const e of[-1,1]){const x=e<0?X1-.0050-.0112:X6+.0050+.0112;TBA.add(rbox(.0224,.4600,.0012,.0005,.012,2),re,MX(x,.2150,.0006));for(const y of[-.0110,.4405])tornC(TBA,mul(MX(x,y,.0012),AZ),.0023,'cruz',M.nik,e+y*7)}
 const PAL_=mat('#c6c9cb',.33,.90,{cloud:.25,scr:.35,wear:.3,wcol:'#e8eaea',dust:.04,id:'pal',frag:'{vec2 u=abs(vON.z)>.7?vec2(vOP.x*9.,vOP.y*120.):vec2(vOP.z*2.6,(vOP.x+vOP.y)*170.);float b=texture2D(tN,u).a,b2=texture2D(tN,u*vec2(2.3,2.9)+.4).a;roughnessFactor*=.70+.55*b;diffuseColor.rgb*=.88+.14*b+.08*b2;}'});
 // dos pies macizos de aluminio, con una ranura en la que encaja el tablero, sobre almohadillas de goma
 for(const x of[BX-BW*.30,BX+BW*.26]){TBA.add(rbox(.0300,.0370,.1500,.0010,.012),PAL_,MX(x,-YA+.0215,-.0025));for(const z of[-1,1])TBA.add(cyl(.0095,0,.0032,.0006,28),M.gom,MX(x,-YA+.0002,-.0025+z*.0580));for(const z of[-1,1])TBA.add(rbox(.0296,.0128,.0006,.0002,.01,1),M.blk2,MX(x,-YA+.0338,-.0025+z*.0029))}
 // abrazaderas de presión, de nailon, que sujetan la tubería y, por arriba, los seis tubos; cada una, con sus dos tornillos (las de los extremos, encima de la regla)
 const ab=(R,g,b,s,h,w)=>{const o=[[h,-b],[h,b],[h-1.8,b],[h-1.8,s],[R+g*.62,s]],A=(r,a,z,n)=>{for(let i=0;i<=n;i++){const t=(a+(z-a)*i/n)*DEG;o.push([r*Math.cos(t),r*Math.sin(t)])}},a0=Math.asin(s/(R+g))/DEG+2;A(R+g,a0,132,12);A(R,132,-132,26);A(R+g,-132,-a0,12);o.push([R+g*.62,-s],[h-1.8,-s],[h-1.8,-b]);return sheet(o,w,.0004).translate(0,0,-w/2)},ny=mat('#dcdcd6',.44,0,{grain:.000010,gs:.02,cloud:.25,scr:.2,id:'nyc'}),
  AB=new Body(TBA.g),gp=ab(5.6,2.0,9,3.5,13.95,.0090),gt=ab(4.05,1.55,7.4,2.4,13.95,.0100),g1=ab(4.05,1.55,7.4,2.4,12.75,.0100),bv=new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(1,0,0),V3(0,-1,0));for(const x of[X1-.0360,X1+2.5*DX,X6-.0170]){AB.add(gp,ny,MX(x,0,-BZ,0,Math.PI/2));for(const y of[-.0066,.0066])tornC(AB,mul(MX(x,y,.0018),AZ),.0014,'cruz',M.nik,x*40)}
 for(const [i,q] of COL.entries()){const e=i%5?0:.0012;AB.add(e?g1:gt,ny,mul(MX(q.x,.4180,-BZ),bv));for(const x of[-.0056,.0056])tornC(AB,mul(MX(q.x+x,.4180,.0018+e),AZ),.0012,'cruz',M.nik,q.x*30+x*90)}AB.done();RF.hide.push(AB.g); // sin la tubería, que es de vidrio, su reflejo en la mesa parecería una mancha
 for(const e of[-1,1])for(const y of[-.0220,BH-.0480])tornC(TBA,mul(MX(BX+e*(BW/2-.0100),y,-.0001),AZ),.0036,'cruz',M.nik,e*2+y*9)}TBA.done();TBA.g.traverse(q=>{const k=q.isMesh&&q.material.userData.o?q.material.userData.o.id:'';if(k==='tbd'||k==='esb'){const an=new Float32Array(6);q.userData.dond=()=>Array.from(an,(b,i)=>{const a=uNV.value[i],x=X1+i*DX;an[i]=a;return [x-.050,(Math.min(a,b||a)-15)/1000,0,x+.060,(Math.max(a,b||a)+3)/1000,.0015]})}});

/* ================= grifo, manguera y fregadero ================= */
const FRG=fregadero(SX0,SX1,SZ0,SZ1,SD,.33,-.33),GX=-.418,GZ=-.150,GR=grifoLab(GX,GZ,.20);
const HY=YT-.040,[HX,,HZ]=mangueraBorde(GR.b,TX,RI,RO,YT,HY);
/* ================= vaso de precipitados, en el fondo del fregadero ================= */
const YS=-SD+.0010;
const VAS=new THREE.Group();SC.add(VAS);const VA=vaso(VAS,{ri:.0500,ro:.0523,h:.145,mar:.0012,vol:900,es:{p:[20,100,200],l:[7,12,16],n:100,n0:.5,H:7,x0:-3,xn:-13.5,g:.22},agua:{mat:{col:'#c9dfe4',per:.10,sc:[.49,.615,.665,.50],dif:true,cfv:[.20,.20,.195]}}});
const VZ0=.078,VZ1=0;
{const c=new THREE.Mesh(new THREE.CylinderGeometry(.050,.050,.145,20,1).translate(0,.0725,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'vas',noFit:true};VAS.add(c)}
const CAU=caustica({x:TX,z:0,ri:RI,ro:RO,h:YT-YF,y0:YF,n:140});CAU.upd(YA+.30,true);
const STW=cronoM(MX(.060,0,.120,0,-.10),[[-8,30],[-17,40],[-19,54],[-4,63],[14,58],[17,43],[8,30]]);CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.04;CAL_T.position.set(-.215,.0004,.115);
/* ================= el agua que cae ================= */
const JO=jet(SC,{r:.0045,n:90,ond:.6,col:'#b2d2dd'}),VAP=boca(SC,V3(XC-.0606,YS+.0006+.1466,0),{n:40,ond:.5}),JI=jet(SC,{r:.0040,n:60,ord:1,ond:.8});
/* ================= la regla ================= */
// De plástico blanco, de 50 cm. Descansa de canto, apoyada en los pies del tablero (RRE); para medir la distancia entre los tubos se acerca a ellos
const RGG=new THREE.Group(),RGL=regla(RGG,500,26,{H:5.2,big:1.15,col:'#f4f3ee'}),RRE=MX(-.343,.0263,.0592,-.10);SC.add(RGG);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(GR.M,VAS,CAL,RGG);
// la mesa, sin manchas de sombra; en su reflejo, solo lo que se nota (mec_m2.js)
mesaLisa();limpiaF();reflejoLigero();alcance();
