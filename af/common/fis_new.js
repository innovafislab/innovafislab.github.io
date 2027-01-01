/* ================= leyes de Newton: carril de aluminio con su carrito, disparador de cable, puerta de horquilla, polea, tope, portapesas y cronómetro de cuatro ventanas ================= */
// Del montaje del 25 de septiembre de 2024 (01_Fisica/Leyes_de_Newton); el cronómetro, de las fotos del 12 de marzo de 2025 (20_Instrumentos). Las medidas salen de ellas, con la cámara ajustada a la regla del carril en cuatro fotos. Sin marcas y con los rótulos en español. Medidas en mm
// Aluminio anodizado del carril y del carrito: satinado y casi mate, como en las fotos. Lo que brilla se lee de la tabla de fis_new_al.js (uv.x: el sitio del punto en el contorno), con la luz de este laboratorio y los rebotes en las ranuras ya contados; lo que se reparte por igual, y con ello las sombras, sale de la luz de la página.
// Encima, lo que tiene una barra extruida de verdad, sin que llegue a parecer gastada: un grano muy fino, las líneas de la matriz, que no es recta del todo y alguna mota.
// uCJ: lo que se refleja en la cara de arriba, en cajas [centro, mitad de cada lado, luz]. En el carril: el carrito, su parachoques, la puerta, el tope y el cronómetro. En el carrito, el bloque del disparador y la puerta
const cajasN=n=>({uCc:{value:Array.from({length:n},()=>new THREE.Vector3(0,-9,0))},uCh:{value:Array.from({length:n},()=>new THREE.Vector3(.01,.01,.01))},uCk:{value:Array.from({length:n},()=>new THREE.Vector3())}}),uCJ=cajasN(5),uCB=cajasN(2);
// la tabla, como la imagen que es: a lo ancho, el contorno; a lo alto de cada lámina, desde dónde se mira en la sección; de lámina en lámina (las impares, del revés), cuánto a lo largo.
// Se lee como una imagen corriente. Antes era una textura de volumen sacada de un lienzo y algún móvil leía en negro la del carril, que salía gris oscuro
const tablaN=([S,im])=>{const I=new Image(),t=new THREE.Texture(I);t.generateMipmaps=t.flipY=false;t.minFilter=t.magFilter=THREE.LinearFilter;I.onload=()=>{t.needsUpdate=true;if(typeof invalidate==='function')invalidate()};I.src='data:image/webp;base64,'+im;return {value:t}};
// d: su tabla; o.cj: lo que se refleja en él; o.A y o.dif, lo que refleja y qué parte por igual; o.tubo: un tubo a lo largo de x, con el ángulo como sitio en la tabla
const ANOD=(id,d,o={})=>{const cj=o.cj,n=cj?cj.uCc.value.length:0,r=Math.PI/180,f=v=>v.toFixed(5),A='vec3('+(o.A||ALD.A).map(f).join(',')+')',D=f(o.dif??ALD.dif);return mat('#e2e2e1',.36,.9,{uv:!o.tubo,id,uniforms:CORTO?Object.assign({tAl:tablaN(d)},cj):undefined,
 head:CORTO?`uniform highp sampler2D tAl;
vec3 lam(vec2 u,float f){float y=clamp(u.y*${ALD.P}.-.5,0.,${ALD.P-1}.);vec3 c=textureLod(tAl,vec2(u.x,(f*${ALD.P}.+.5+(mod(f,2.)>.5?${ALD.P-1}.-y:y))/${ALD.P*ALD.F}.),0.).rgb;return c*c*${f(ALD.X)};}
vec3 alu(vec3 k){float z=clamp(k.z*${ALD.F}.-.5,0.,${ALD.F-1}.),f=floor(z);vec3 L=mix(lam(k.xy,f),lam(k.xy,min(f+1.,${ALD.F-1}.)),z-f);return L.g<1e-5?vec3(.34,.35,.34):L;} // mientras no llega la tabla, su tono medio
`+(n?`uniform vec3 uCc[${n}],uCh[${n}],uCk[${n}];\n#define SX ${f(.5/ALD.at)}\n#define SZ ${f(.5/ALD.ab)}\nfloat cuA(float x){return .5+.5*x/sqrt(1.+x*x);}\n`:''):'',
 end:CORTO?`if(isOrthographic)gl_FragColor.rgb=diffuse*(.50+.45*clamp(vON.y,0.,1.));else{
float q=vOP.y+vOP.z*1.31,vF=clamp((.00075/gW-.45)/1.4,0.,1.);vec3 w=alMundo(V);
vec2 on=vec2(textureLod(tN,vec2(vOP.x*1.3+.1,q*2.1+.3),1.).g,textureLod(tN,vec2(vOP.x*1.1+.6,q*1.7+.8),1.).g)-.5;
vec3 k=vec3(${o.tubo?`(atan(vON.y,vON.z)*.15915494+.5)*${f((d[0]-1)/d[0])}+${f(.5/d[0])}`:`vUU.x+(textureLod(tN,vec2(vOP.x*3.1,.7),0.).g-.5)*${f(.6/d[0])}`},(atan(w.y,w.z)+${f(-ALD.p[0]*r)}+on.x*.045)*${f((ALD.P-1)/((ALD.p[1]-ALD.p[0])*r)/ALD.P)}+${f(.5/ALD.P)},(asin(clamp(w.x,-1.,1.))+${f(-ALD.f[0]*r)}+on.y*.030)*${f((ALD.F-1)/((ALD.f[1]-ALD.f[0])*r)/ALD.F)}+${f(.5/ALD.F)});
`+(n?`vec4 Q=vec4(0.,0.,0.,1.); // lo que mandan las cajas y lo que dejan ver
// lo que tapa una caja: el ángulo que ocupa en la sección y a lo largo, sobre el reparto del brillo (de través, el doble de ancho)
if(vON.y>.3&&vOP.y>.030){float pn=atan(vON.y,vON.z),pr=2.*pn-atan(w.y,w.z),fr=-asin(clamp(w.x,-1.,1.)),R=.47+.5*pow(1.-clamp(dot(vON,w),0.,1.),5.),N=cuA((pn+1.5708-pr)*SZ)-cuA((pn-1.5708-pr)*SZ);
for(int i=0;i<${n};i++){vec3 c=uCc[i]-vWP,h=uCh[i];if(abs(c.x)<h.x+.6){vec2 Z=vec2(c.z-h.z,c.z+h.z),Y=max(vec2(c.y-h.y,c.y+h.y),vec2(2e-4));vec4 q4=atan(Y.xyxy,Z.xxyy);float p0=min(min(q4.x,q4.y),min(q4.z,q4.w)),p1=max(max(q4.x,q4.y),max(q4.z,q4.w)),ps=clamp(pr,p0+.03*(p1-p0),p1-.03*(p1-p0));
vec2 d=vec2(cos(ps),sin(ps)),a=Z/(abs(d.x)<1e-4?1e-4:d.x),b=Y/d.y;float r0=max(max(min(a.x,a.y),b.x),1e-4),r1=max(min(max(a.x,a.y),b.y),r0),x0=c.x-h.x,x1=c.x+h.x;
float e=clamp((cuA((p1-pr)*SZ)-cuA((p0-pr)*SZ))/max(N,.05),0.,1.)*(cuA((atan(x1,x1>0.?r0:r1)-fr)*SX)-cuA((atan(x0,x0>0.?r1:r0)-fr)*SX));Q=vec4(mix(Q.rgb,uCk[i]*R*mix(1.,.3,smoothstep(-.014,.014,h.x-abs(c.x))),e),Q.a*(1.-e));}}}
`:'')+`vec3 L=alu(k)${n?'*Q.a+Q.rgb':''};
// el grano del anodizado, las líneas de la matriz y, en alguna zona, una raya fina o una mota
float g=tz(31.,.2).r-.5,vL=vF>0.?textureLod(tN,vec2(vOP.x*.21+.3,q*61.),gL+5.93).a-.5:0.,vM=textureLod(tN,vec2(vOP.x*.07+.1,q*13.),gL+3.70).a-.5,s=1.+.10*g+.020*vL*vF+.010*vM;
if(gW<.0007){float k=1.-smoothstep(.00035,.0007,gW);s+=k*.085*tz(17.,.31).b*smoothstep(.56,.70,textureLod(tN,vec2(vOP.x*2.7+.2,q*4.),0.).g);vec2 u=vec2(vOP.x,q)*46.,c=floor(u),h=fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*43758.5453);float r=length((u-c-.2-.6*h)/vec2(1.,1.31))/46.,e=.00006+.00010*fract(h.x*7.3);s-=k*.5*step(.90,fract(h.y*13.7))*(1.-smoothstep(e,e+max(gW,.00006),r));}
gl_FragColor.rgb=(L*uRoom+${A}*(${D}*.3183*uRoom)*(IR.rgb+(1.-ao)*${A}*vec3(${E0V.map(v=>f(v*.35)).join(',')})))*s;}`:''})};
MF.anc=ANOD('anc',ALD.co,{cj:uCB});MF.anr=ANOD('anr',ALD.ca,{cj:uCJ});MF.tua=ANOD('tua',ALD.tu,{A:ALD.tuA,dif:ALD.tuD,tubo:true}); // y el tubo de los parachoques
MF.tac=mat('#424a78',.52,0,{grain:.000020,gs:.020,cloud:.10,scr:.32,wear:.34,wcol:'#7580b8',dust:.045,id:'tac'});            // plástico azul violeta de las tapas
MF.hor=mat('#1b1c1e',.42,.02,{grain:.000024,gs:.016,cloud:.22,scr:.36,wear:.26,wcol:'#5c5d60',dust:.055,id:'hor'});         // plástico negro de la puerta y de la polea
MF.pib=mat('#20232d',.46,.04,{grain:.000060,gs:.012,cloud:.22,scr:.30,wear:.42,wcol:'#6c7080',dust:.07,id:'pib'});          // acero pintado de azul muy oscuro: barra de los pies y placa del soporte
MF.pom=mat('#1a1a1c',.40,0,{grain:.000018,gs:.016,cloud:.20,scr:.24,wear:.20,wcol:'#4c4c4e',dust:.05,id:'pom'});            // pomos
MF.blq=mat('#b4b1a9',.40,.80,{grain:.000010,gs:.010,cloud:.20,scr:.46,dust:.03,id:'blq'});                                     // aluminio satinado del disparador
MF.crk=mat('#a07d5c',.82,0,{dust:.015,id:'crk',frag:'{float w=clamp((.0008/gW-.4)/1.4,0.,1.);vec4 a=tz(150.,0.),b=tz(46.,.4),c=tz(17.,.2);float m=smoothstep(.61,.70,b.r*.62+a.g*.38);diffuseColor.rgb*=mix(1.,.80+.40*a.r,w)*(.86+.28*c.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.095,.048,.026),m*.80*mix(.45,1.,w));}'}); // corcho de tapón, con sus poros
MF.ton=mat('#c9c7bf',.45,0,{grain:.000018,gs:.022,cloud:.18,scr:.30,wear:.22,wcol:'#e2e0d9',dust:.04,id:'ton'});            // plástico gris claro del tope
MF.pes=mat('#201f1e',.36,.18,{grain:.000016,gs:.016,cloud:.26,scr:.34,wear:.36,wcol:'#6b6257',dust:.03,id:'pes'});           // pesas ranuradas, negras
MF.vga=mat('#d2d1cb',.30,.88,{cloud:.30,scr:.40,dust:.02,id:'vga'});                                                          // varilla de aluminio del portapesas y del carrito
MF.pnt=mat('#17181a',.64,.02,{grain:.000014,gs:.016,cloud:.12,envMapIntensity:.75,scr:.44,wear:.34,wcol:'#6a6b6e',dust:.05,id:'pnn'});                              // chapa negra de la pantalla
MF.nud=mat('#6f6f66',.46,.05,{grain:.000030,gs:.014,cloud:.24,scr:.30,wear:.42,wcol:'#a3a298',dust:.05,id:'nud'});          // nuez de fundición, gris oscuro
MF.esp=mat('#8d8467',.34,.86,{uv:true,cloud:.20,dust:.02,id:'esp',frag:'{float n=vUU.x*150.,p=max(fwidth(n),1e-4),w=clamp((.45/p-.6)/1.2,0.,1.),c=abs(fract(n)-.5)*2.;diffuseColor.rgb*=mix(.86,.52+.62*sqrt(max(0.,1.-c*c*.92)),w);}'}); // funda del cable de disparo: un muelle apretado
MF.tim=mat('#272a3b',.46,0,{grain:.000070,gs:.012,cloud:.10,scr:.26,wear:.22,wcol:'#5f6379',dust:.025,id:'tim'});             // caja azul marino del cronómetro
MF.lam=mat('#cbc8bd',.50,0,{grain:.000024,gs:.018,cloud:.20,scr:.24,dust:.06,id:'lam'});                                       // costados de lamas, gris claro
MF.tra=mat('#d9d6cc',.46,.04,{grain:.000006,gs:.02,cloud:.16,scr:.30,dust:.04,id:'trs'});                                      // chapa de detrás
MF.bto=mat('#cbc9c1',.40,0,{grain:.000010,gs:.02,cloud:.18,scr:.22,dust:.03,id:'bto'});                                        // pulsadores

/* Medidas. x, a lo largo del carril, desde el cero de su regla; y, desde la mesa; z, desde el eje del carril, positivo hacia delante.
   H: cara de abajo del carril; yr: cara de la regla; yl: plano por el que rueda el carrito; L0, L1: extremos, con las tapas; e: grueso de las tapas; Lc: largo del carrito; yc: cara de abajo del carrito; xf: centro de la pantalla en el carrito; yf: su altura; zf: hasta dónde llega por detrás; gb: del origen de la puerta a su haz (y, z) */
const NEW={H:55,yr:98.6,yl:96,L0:-15.5,L1:1515.5,e:15.5,Lc:130,yc:100.3,xf:65,yf:121,zf:-96.2,yt:210.5,yh:143.2};

/* ----- sección del carril y del carrito: la misma extrusión. [z, y, radio] ----- */
const SEC_=(regla,hueca)=>{const d=[[52.2,0,.6],[52.2,15,.7],[46.2,15,.2],[43.2,17.6,2.2],[43.2,23.8,2.2],[46.2,26.4,.2],[52.2,26.4,.7],[52.2,39.2,.8],[41.6,39.2,.3],[41.6,44.3,.7],[30.2,44.3,1.6],[22.6,41,1.6],[-22.6,41,1.6],[-30.2,44.5,1.6]],r=regla?[[-36.1,44.5,.15],[-36.1,43.6,.1],[-47.2,43.6,.1],[-47.2,44.5,.15]]:[],t=[[-52.2,44.5,.8],[-52.2,26.4,.7],[-46.2,26.4,.2],[-43.2,23.8,2.2],[-43.2,17.6,2.2],[-46.2,15,.2],[-52.2,15,.7],[-52.2,0,.6]];return [...d,...r,...t,...(hueca?[[-38,0,.3],[-38,33,.5],[38,33,.5],[38,0,.3]]:[])]};
// la barra: los puntos de secAL() (fis_new_al.js) a lo largo de x, por las estaciones X. uv.x: su sitio en la tabla de reflejos. Los extremos no se cierran: los cubren las tapas
const barraN=(S,X)=>{const {Q,n}=secAL(S),m=Q.length,P=[],N=[],U=[],I=[];for(const x of X)for(const q of Q){P.push(mm(x),mm(q[1]),mm(q[0]));N.push(0,q[3],q[2]);U.push((q[4]+.5)/(n+1),0)}for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d)}return geo(P,N,I,U)};
/* ----- tapa de los extremos. Su grueso va de x = 0 a x = e ----- */
const G_CAPN=(()=>{const d=[[52.6,-.2,1],[52.6,14.6,1],[48.6,14.6,.6],[43,16.9,2.8],[43,24.5,2.8],[48.6,26.8,.6],[52.6,26.8,1],[52.6,45,1.2],[30.4,45,1.5],[21.5,40.6,2]],P=[...d,...d.slice().reverse().map(p=>[-p[0],p[1],p[2]])];return placaR(redon(P,.5,3),mm(NEW.e),.0009,[-36,36].map(z=>hoyo(z,21,3.9,30)),3,.0085).applyMatrix4(MX(0,0,0,0,Math.PI/2))})();
// s: 1, la cara de fuera es la de +x; −1, la de −x. sin: sin la hembrilla del centro
function tapaN(B,m,s,sin){B.push(m).add(G_CAPN,MF.tac);const xf=s>0?mm(NEW.e):0,F=(y,z)=>mul(MX(xf,mm(y),mm(z)),MX(0,0,0,0,0,-s*Math.PI/2));
 // agujero de arriba, en el que entra el pasador del disparador
 {const h=MX(xf-s*.0070,.0406,0);B.add(cyl(.0029,-.0004,.00008,.00005,26),M.blk2,h).add(ring(.0028,.0033,-.0004,.00012,.0001,30),MF.tac,h)}
 for(const z of[-36,36])B.add(cyl(.00395,-.0100,-.0030,.0001,28),M.blk2,F(21,z)),tornC(B,mul(F(21,z),MX(0,-.0030,0)),.0033,'cruz',MQ.lat,z*.03);
 if(!sin)B.add(ring(.0021,.0040,-.0004,.0008,.0003,30),M.nik,F(27,0)).add(cyl(.0022,-.0003,.0002,.0001,20),M.blk2,F(27,0));B.pop();return B}
/* ----- parachoques: clavija de 4 mm, tubo de aluminio y corcho. +y, hacia fuera ----- */
const TBO=50;
function parachN(B,m){B.push(m).add(lathe([[0,-.0002],[.0020,-.0002],[.0020,.0012],[.0030,.0016],[.0030,.0086],[0,.0086]],.0002,28),M.nik).add(lathe([[0,.0084],[.0056,.0084],[.0056,.0314],[0,.0314]],.0005,44,{fs:3,cell:.005}),MF.tua).add(lathe([[0,.0312],[.0050,.0312],[.0044,mm(TBO)],[0,mm(TBO)]],.0007,36,{fs:3,cell:.004}),MF.crk);B.pop();return B}

/* ----- la regla del carril: rayas de milímetro por detrás, de medio centímetro por delante y las cifras, cada centímetro, en medio ----- */
MF.rgn=mat('#d6d4cd',.40,.18,{envMapIntensity:.85,grain:.000003,gs:.012,cloud:.12,scr:.30,dust:.03,id:'rgn',uniforms:uD,head:GLSL_NUM+'\n#define UREC 1.38\n',frag:`{vec2 p=vOP.xz*1000.+vec2(0.,46.9),dx=dFdx(p),dy=dFdy(p),fw=max(abs(dx)+abs(dy),vec2(1e-4));if(vON.y>.7){float e=p.y,s=step(-.3,p.x)*step(p.x,1500.3);
 #define TR(a,b) (clamp((b-e)/fw.y+.5,0.,1.)*clamp((e-(a))/fw.y+.5,0.,1.))
 float u=fw.x,le=isOrthographic?0.:smoothstep(.45,1.1,u),uf=u*(1.+.15*le),t=tick(p.x,1.,.095,u)*TR(.05,2.5);t=max(t,tick(p.x,5.,max(.115,.24*u*le),uf)*TR(.05,3.3));t=max(t,tick(p.x,10.,max(.140,.50*u*le),uf)*TR(.05,4.0));t=max(t,tick(p.x,5.,max(.110,.24*u*le),uf)*TR(8.95,10.6));t=max(t,tick(p.x,10.,max(.140,.50*u*le),uf)*TR(8.30,10.6));t*=s; // le: de lejos, algo más de tinta, repartida entre los píxeles que toca: no se queda en blanco ni parece una escalera de rayas negras

 float k=clamp(floor(p.x/10.+.5),1.,149.),g=step(mod(k,10.),.5),H=mix(k>99.5?2.55:3.0,k>99.5?3.0:4.0,g),n=0.;vec2 q=vec2(p.x-10.*k,6.15+H*.5-e)/H,ax=vec2(dx.x,-dx.y)/H,ay=vec2(dy.x,-dy.y)/H,bo=vec2(.018+.030*g,0.);
 n=max(num(q+bo,k,ax,ay),num(q-bo,k,ax,ay));float w=ver(H,fw);n=max(clamp(n*(1.+.4*le),0.,1.)*w,mix(.30,.45,le)*step(.5,k)*(1.-w)*box(abs(p.x-10.*k),k<9.5?.9:1.9,fw.x)*TR(6.15-H*.5,6.15+H*.5)); // de lejos, una manchita gris
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.030,.032),max(t,n));}if(isOrthographic){totalEmissiveRadiance=diffuseColor.rgb*UREC;diffuseColor.rgb=vec3(0.);metalnessFactor=0.;}}`}); // en el recuadro no se oscurece al pasar el carrito por encima
const G_RGN=()=>{const Z=[-46.9,-46.3,-44.8,-41.6,-38.4,-36.9,-36.3],X=pasosX(0,1500,10),P=[],N=[],U=[],I=[];for(const x of X)for(const z of Z){P.push(mm(x),mm(NEW.yr+.02),mm(z));N.push(0,1,0);U.push(0,0)}const m=Z.length;for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,b,c,b,d,c)}return geo(P,N,I,U)};

/* ----- pies del carril: por la izquierda, una barra atravesada con dos pomos para nivelarlo; por la derecha, un solo pie en el centro ----- */
const G_POMN=lathe([[0,.0030],[.0088,.0030],[.0116,.0052],[.0121,.0110],[.0116,.0170],[.0090,.0195],[0,.0195]],.0014,96,{mod:KN(30,.035),r0:.0085,fs:3,cell:.004});
const pomoN=(B,x,z)=>B.add(lathe([[0,.0001],[.0062,.0001],[.0062,.0034],[0,.0034]],.0006,28),M.gom,Mm(x,0,z)).add(G_POMN,MF.pom,Mm(x,0,z)).add(cyl(.0030,.0190,.0240,.0003,16),M.nik,Mm(x,0,z));
const PIN_X=46,PIE_X=1262;
function piesN(B){const h=NEW.H;B.add(rbox(.0230,.0330,.2400,.0016,.011,2),MF.pib,Mm(PIN_X,h-16.6,0));for(const s of[-1,1]){pomoN(B,PIN_X,s*107);tornC(B,MX(mm(PIN_X),mm(h-16.6),s*.1201,s*Math.PI/2),.0030,'cruz',M.nik,s)}
 B.add(lathe([[0,.0290],[.0066,.0290],[.0075,.0340],[.0150,.0440],[.0166,.0480],[.0166,mm(h-.05)],[0,mm(h-.05)]],.0010,48,{fs:3,cell:.006}),MF.pib,Mm(PIE_X,0,0));pomoN(B,PIE_X,0);B.add(cyl(.0052,.0235,.0300,.0004,20),MF.pib,Mm(PIE_X,0,0));return B}
function carrilN(B){const {H,L0,e}=NEW;B.add(barraN(SEC_(1),pasosX(0,1500,12)),MF.anr,Mm(0,H,0));tapaN(B,Mm(L0,H,0),-1);tapaN(B,Mm(1500,H,0),1);return piesN(B)}

/* ----- carrito: el mismo perfil con sus dos tapas, la varilla de las pesas, el parachoques, las cuatro ruedas y la pantalla. Origen: su extremo de la izquierda, a la altura de su cara de abajo ----- */
// ds: anchura de la pantalla (mm), la que da el código del montaje
function carritoN(B,ds){const {e,Lc,yc,yl,xf,yf,zf}=NEW;B.add(barraN(SEC_(0,1),pasosX(e,Lc-e,8.3)),MF.anc);tapaN(B,Mm(0,0,0),-1);tapaN(B,Mm(Lc-e,0,0),1,1);
 B.add(lathe([[0,.0330],[.00185,.0330],[.00185,mm(NEW.yt-yc)],[0,mm(NEW.yt-yc)]],.0006,24,{cell:.012}),MF.vga,Mm(xf,0,0)).add(ring(.0019,.0030,.0409,.0416,.0002,26),M.nik,Mm(xf,0,0));
 parachN(B,mul(Mm(Lc,27,0),AXX));
 // ruedas: apenas asoman, dentro del hueco de abajo
 for(const x of[28,Lc-28])for(const z of[-17,17])B.add(lathe([[0,-.0024],[.0078,-.0024],[.0078,.0024],[0,.0024]],.0006,40),MF.pom,mul(Mm(x,yl-yc+7.85,z),AZ)).add(cyl(.0015,-.0220,.0220,.0002,12),M.ste,mul(Mm(x,yl-yc+7.85,z),AZ));
 // pantalla: chapa negra con un taco y su clavija de 4 mm, que entra en el fondo de la ranura de detrás
 ayz('pan');const y=yf-yc,w=ds/2;B.add(cyl(.0019,-.0010,.0060,.0002,20),M.nik,mul(Mm(xf,y-.6,-43.2),MX(0,0,0,-Math.PI/2))).add(ring(.0019,.0031,-.0002,.0003,.0001,24),M.blk2,mul(Mm(xf,y-.6,-43.2),MX(0,0,0,-Math.PI/2))).add(rbox(.0150,.0046,.0120,.0008,.006,2),MF.pnt,Mm(xf,y-.9,-52.4));B.add(placaR(redon([[-w,44,.3],[w,44,.3],[w,-zf,3],[-w,-zf,3]],2,4),.0012,.0002,[],2,.0085),MF.pnt,MX(mm(xf),mm(y-.6),0,-Math.PI/2));
 for(const [x,l,t] of[[-w+22,36,['PANTALLA','del carrito']],[w-21,34,['Laboratorio','de Física']]])rotulo(B,mm(l),.0125,16,(q,a,b)=>{q.fillStyle='#e6e3da';q.beginPath();q.moveTo(1.5,0);q.arcTo(a,0,a,b,1.5);q.arcTo(a,b,0,b,1.5);q.arcTo(0,b,0,0,1.5);q.arcTo(0,0,a,0,1.5);q.fill();q.fillStyle='#232326';q.textAlign='center';q.textBaseline='middle';q.font='700 4.4px '+FONT;q.fillText(t[0],a/2,4.4);q.font='500 3.3px '+FONT;q.fillText(t[1],a/2,9.1)},'pan'+l,MX(mm(xf+x),mm(y+.64),mm(zf+10),-Math.PI/2));ayz('');return B}

/* ----- tope: cuña de plástico con su parachoques. Origen: el pie de su cara vertical, en el plano del carril; +x, hacia la polea ----- */
const TPN={x:1474,l:45.5,h:34.5,z:20};
const G_TPN=placaR(redon([[0,0,.4],[45.5,0,.6],[45.5,3.8,1.2],[21,34.5,1.6],[0,34.5,1.2]],.5,4),mm(TPN.z),.0007,[],3,.0085).translate(0,0,-mm(TPN.z/2));
function topeN(B){B.push(Mm(TPN.x,NEW.yl+.05,0)).add(G_TPN,MF.ton);B.add(ring(.0020,.0036,-.0002,.0004,.0002,26),M.nik,mul(Mm(0,30.2,0),MX(0,0,0,0,0,Math.PI/2)));parachN(B,mul(Mm(0,30.2,0),MX(0,0,0,0,0,Math.PI/2)));B.pop();return B}

/* ================= caja en U, la misma para la puerta y para la polea ================= */
// Contorno en milímetros: x, hondura desde la punta de los brazos; y, a lo largo. UBO.a: grueso de los brazos; g: hueco; f: fondo del hueco; d: hondura; t: grueso
const UBO={h:89,d:67,a:24.5,g:40,f:40,t:15.5},G_UBO=placaR(redon([[0,0,1.2],[67,0,1.6],[67,89,1.6],[0,89,1.2],[0,64.5,1],[40,64.5,.6],[40,24.5,.6],[0,24.5,1]],1,3),mm(UBO.t),.0008,[],3,.0085,40).translate(0,0,-mm(UBO.t/2));
/* ----- puerta de horquilla. Origen: el haz, a la altura de la mesa; el hueco se abre hacia +z y el haz es vertical ----- */
// yb: cara de abajo del brazo de abajo; zp: punta de los brazos; zh: el haz; ys: alturas de las tres hembrillas de detrás: +5 V, masa e impulsos
const PHN={yb:79.8,zp:-61.8,zh:-70.6,ys:[64.4,45.4,26.4]},zPH=PHN.zp-UBO.d;
function puertaN(B){const {yb,zp,zh,ys}=PHN,t=UBO.t/2,R=MX(0,0,0,0,Math.PI/2),O=mul(Mm(0,yb,zp),R);B.add(G_UBO,MF.hor,O);
 // el haz sale de un agujerito del brazo de abajo; en el de arriba asoma el detector
 B.add(ring(.0014,.0021,-.0001,.00025,.0001,22),MF.hor,Mm(0,yb+UBO.a,zh)).add(cyl(.0014,-.0002,.0001,.0001,18),MQ.len,Mm(0,yb+UBO.a,zh));B.add(rbox(.0052,.0016,.0060,.0004,.006),MF.hor,Mm(0,yb+UBO.a+UBO.g-.6,zh)).add(cyl(.0016,-.0018,-.0012,.0001,18),MQ.len,Mm(0,yb+UBO.a+UBO.g,zh));
 // agujero roscado de arriba
 {const m=Mm(0,yb+UBO.h,zPH+13);B.add(ring(.0026,.0036,-.0004,.0001,.0001,28),M.nik,m).add(cyl(.0027,-.0004,-.0001,.0001,20),M.blk2,m)}
 // hembrillas y sus rótulos, girados, en las dos caras
 for(const y of ys){const m=mul(Mm(0,yb+y,zPH),MX(0,0,0,-Math.PI/2));B.add(ring(.0024,.0042,-.0003,.0005,.0002,28),MF.pom,m).add(cyl(.0025,-.0004,.00008,.0001,20),M.blk2,m)}
 for(const s of[-1,1])rotulo(B,.0700,.0100,14,(x,w,h)=>{x.fillStyle=x.strokeStyle='#dedcd6';x.textAlign='center';x.textBaseline='middle';x.font='600 4.1px '+FONT;const U=y=>s>0?w/2-(y-45.4):w/2+(y-45.4);x.fillText('+5 V',U(ys[0]),h/2+.2);x.fillText('Imp.',U(ys[2]),h/2+.2);x.save();x.translate(U(ys[1]),h/2);x.rotate(s>0?Math.PI/2:-Math.PI/2);x.lineWidth=.5;x.beginPath();x.moveTo(0,-2);x.lineTo(0,.6);x.moveTo(-1.9,.6);x.lineTo(1.9,.6);for(const q of[-1.9,0,1.9]){x.moveTo(q,.6);x.lineTo(q-1,2)}x.stroke();x.restore()},'puh'+s,mul(Mm(s*(t+.06),yb+45.4,zPH+7.4),MX(0,0,0,0,s*Math.PI/2),MX(0,0,0,0,0,-s*Math.PI/2)));
 rotulo(B,.0230,.0120,14,(x,w,h)=>{x.fillStyle='#d3d1cb';x.textAlign='center';x.textBaseline='middle';x.font='600 3.0px '+FONT;x.fillText('PUERTA',w/2,3.6);x.fillText('FOTOELÉCTRICA',w/2,7.6)},'puf',mul(Mm(t+.06,yb+UBO.h-12,zp-13.5),MX(0,0,0,0,Math.PI/2)));
 // barra que la sujeta: su punta entra en la ranura de detrás del carril; por debajo, el tornillo moleteado que las une
 B.add(rbox(.0158,.0078,mm(-44.2-zPH),.0009,.010,2),MF.hor,Mm(0,yb-3.95,(-44.2+zPH)/2)).add(rbox(.0240,.0100,.0030,.0008,.008,2),MF.hor,Mm(0,yb-3.95,-47.2));
 B.add(lathe([[0,-.0032],[.0052,-.0032],[.0056,-.0026],[.0056,.0002],[0,.0002]],.0004,64,{mod:KN(28,.05),r0:.0050}),M.nik,Mm(0,yb-7.95,zPH+10));return B}
// hembrilla i de la puerta, con z hacia fuera
const encPH=i=>mul(Mm(0,PHN.yb+PHN.ys[i],zPH-.4),MX(0,0,0,0,Math.PI));

/* ----- polea: la misma caja, con el hueco hacia arriba, sujeta a la tapa del carril; el eje va de brazo a brazo ----- */
// xe, ye: el eje; r: fondo de la garganta; R: radio del borde
const PLN={xe:1524.4,ye:120.4,r:11.4,R:12.6},yUP=57;
function cajaPN(B){const {xe,ye}=PLN;B.add(G_UBO,MF.hor,new THREE.Matrix4().makeBasis(V3(0,-1,0),V3(0,0,1),V3(-1,0,0)).setPosition(mm(xe),mm(yUP+UBO.d),-mm(UBO.h/2)));
 // soportes del eje, en las caras de dentro
 for(const s of[-1,1])B.add(rbox(.0074,.0120,.0052,.0007,.006,2),MF.hor,Mm(xe,ye-1.2,s*17.6)).add(cyl(.0011,-.0004,.0026,.0002,14),M.ste,mul(Mm(xe,ye,s*15),AZ,MX(0,0,0,s>0?0:Math.PI),Mm(0,-2.4,0)));
 // los dos tornillos que la aprietan contra la tapa
 for(const s of[-1,1]){B.add(rbox(.0190,.0120,.0062,.0010,.008,2),MF.hor,Mm(xe-6.4,yUP+7,s*47.4)).add(lathe([[0,.0004],[.0060,.0004],[.0066,.0012],[.0066,.0058],[.0060,.0066],[0,.0066]],.0005,72,{mod:KN(26,.05),r0:.0058}),MF.pom,mul(Mm(xe-1.5,yUP+7,s*50.4),MX(0,0,0,s*Math.PI/2)))}return B}
// la rueda gira con el hilo: garganta, cubo, veinte radios y su eje de acero
const G_RDN=lathe([[.0096,-.0030],[.0119,-.0030],[mm(PLN.R),-.0022],[mm(PLN.r),-.0004],[mm(PLN.r),.0004],[mm(PLN.R),.0022],[.0119,.0030],[.0096,.0030]],.0002,96,{cl:true,fs:2});
function ruedaN(par){const g=new THREE.Group();par.add(g);const B=new Body(g);B.add(G_RDN,MF.pom,AZ).add(cyl(.0024,-.0034,.0034,.0004,26),MF.pom,AZ).add(cyl(.0008,-.0152,.0152,.0002,14,{cell:.01}),M.ste,AZ);for(let i=0;i<20;i++)B.add(rbox(.0080,.0009,.0030,.0002,.01,1),MF.pom,mul(MX(0,0,0,0,0,i*Math.PI/10),MX(.0060,0,0)));B.done();return {g,B}}

/* ----- portapesas con sus dos pesas ranuradas de 10 g. Origen: la cara de abajo; el gancho queda arriba. HPN: altura a la que se ata el hilo ----- */
const HPN=104.5,G_PSN=(()=>{const c=[],n=60,w=1.9,R=14,a0=Math.asin(w/R);for(let i=0;i<=n;i++){const a=a0+(2*Math.PI-2*a0)*i/n;c.push([R*Math.cos(a),R*Math.sin(a)])}const q=[];for(let i=0;i<=10;i++){const a=-Math.PI/2-i/10*Math.PI;q.push([w*Math.cos(a),w*Math.sin(a)])}return placaR([...c,...q],.0027,.00035,[],2,.006,40).applyMatrix4(MX(0,0,0,-Math.PI/2))})();
function portaN(B){B.add(G_PSN,MF.pes,MX(0,.0002,0,0,.5)).add(G_PSN,MF.pes,MX(0,.0030,0,0,2.3)).add(lathe([[0,0],[.0017,0],[.0017,.0052],[.0030,.0056],[.0030,.0066],[.0016,.0070],[.0016,.0760],[0,.0760]],.0003,22,{cell:.012}),MF.vga);
 for(const [k,a] of[[.00576,.5],[.00576,3.6]])rotulo(B,.0110,.0050,30,(x,w,h)=>{x.fillStyle='#4d4a46';x.textAlign='center';x.textBaseline='middle';x.font='700 4.0px '+FONT;x.fillText('10 g',w/2,h/2+.2)},'pn'+a,mul(MX(0,k,0,0,a+1.2),MX(0,0,.0078,-Math.PI/2)));
 // parte de arriba, más gruesa, y el gancho, doblado hacia un lado
 const p=[[0,.0740,0],[0,.0900,0],[.0006,.0925,0],[.0042,.0962,0],[.0052,.0988,0],[.0044,.1018,0],[.0018,.1036,0],[-.0014,.1034,0],[-.0040,.1012,0],[-.0050,.0994,0]];B.add(tube(p,.0016,60,14),MF.vga).add(lathe([[0,.0735],[.0021,.0735],[.0021,.0905],[0,.0905]],.0003,22),MF.vga);return B}

/* ================= soporte del disparador: placa, varilla gruesa y nuez para dos varillas en paralelo ================= */
// La placa queda bajo el extremo del carril, entre los dos pomos. X, Z: la varilla; h: hasta dónde llega; s: de qué lado de la placa sube (1, el derecho; −1, el izquierdo)
function soporteN(B,X,Z,h,s=1,cz=Z+50){const w=105,d=80,c=7,P=[[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]],cx=X-88*s;B.add(placaR(redon(P,2,3),.0095,.0010,[],2,.012).applyMatrix4(MX(0,0,0,-Math.PI/2)),MF.pib,Mm(cx,2.1,cz));for(const x of[-88,88])for(const z of[-64,64])B.add(cyl(.0080,.0001,.0024,.0005,24),M.gom,Mm(cx+x,0,cz+z));
 B.add(ring(.0062,.0105,.0114,.0190,.0008,40),MF.pib,Mm(X,0,Z)).add(lathe([[0,.0100],[.0060,.0100],[.0060,mm(h)],[0,mm(h)]],.0010,36,{cell:.020}),MP.cro,Mm(X,0,Z));return B}
// nuez de fundición: una placa con dos ventanas por las que pasan las varillas, un cajón debajo de la primera, con un tornillo de lado, y una pata al final de la segunda, con otro a lo largo. a: varilla fina; b: la gruesa (x, z, en metros); y: altura de los tornillos
const G_NUD={};
function nuezN(B,a,b,y,g1=.5,g2=1.1){const dx=b[0]-a[0],dz=b[1]-a[1],S=Math.hypot(dx,dz)*1000,th=Math.atan2(-dz,dx),u=MX(0,0,0,-Math.PI/2),V=(x0,x1,z0,z1)=>hueco(redon([[x0,-z1],[x0,-z0],[x1,-z0],[x1,-z1]],1,2)),Mt=MF.nud;B.push(MX(a[0],y,a[1],0,th));
 B.add(placaR(redon([[-17,-16,3],[S+24,-13,3],[S+24,13,3],[-17,16,3]],3,4),.0055,.0009,[V(-9,11,-7.2,7.2),V(S-9.5,S+13,-7.4,7.4)],2,.009),Mt,mul(Mm(0,9.5,0),u));
 // cajón: dos paredes largas, la de fuera y la que separa las dos varillas, en la que se apoya la gruesa
 for(const s of[-1,1])B.add(placaR(redon([[-16,-15,2.5],[S-13,-15,6],[S-9.6,-4,2],[S-9.6,10.4,.3],[-16,10.4,.3]],1,4),.0052,.0009,[],2,.009),Mt,Mm(0,0,s*11-2.6));
 B.add(rbox(.0050,.0252,.0190,.0008,.009,1),Mt,Mm(-13.4,-2.3,0)).add(rbox(.0056,.0240,.0190,.0008,.009,1),Mt,Mm(S-12.6,-2,0));
 // pata del tornillo largo
 B.add(rbox(.0072,.0330,.0200,.0014,.009,2),Mt,Mm(S+19.8,-5.8,0));
 // tornillos: rosca, y cabeza con su pala
 const T=(m,l,g)=>{B.add(rosca(.0034,.0041,0,mm(l),.0013,{n:22,q:5}),M.nik,m).add(cyl(.0034,-.0002,mm(l),.0004,18,{cell:.006}),M.nik,m).add(ring(.0040,.0072,.0002,.0010,.0002,26),M.nik,mul(m,Mm(0,l*.42,0)));palaG(B,mul(m,Mm(0,l+.6,0)),g)};
 T(mul(Mm(0,-3,5.1),MX(0,0,0,Math.PI/2)),18.6,g1);T(mul(Mm(S+6.1,-6,0),MX(0,0,0,0,0,-Math.PI/2)),27,g2);B.pop();return B}

/* ----- disparador: bloque de aluminio con una hembrilla en cada extremo; por debajo asoma el pasador y por arriba entran la varilla y el cable de disparo. Origen: su centro; +x, hacia la hembrilla azul ----- */
// xv: la varilla; xc: el cable; pin: lo que asoma el pasador por debajo
const BLN={w:62,h:41,d:22,xv:-10.4,xc:6.4,pin:32.5};
function bloqueN(par){const g=new THREE.Group(),p=new THREE.Group();par.add(g);g.add(p);const B=new Body(g),P=new Body(p),{w,h,d,xv,xc,pin}=BLN;B.add(rbox(mm(w),mm(h),mm(d),.0006,.0095,2),MF.blq);
 for(const s of[-1,1]){const m=Mm(s*w/2,2,0,0,s*Math.PI/2);B.add(ring(.0024,.0058,-.0004,.0016,.0005,36),M.red,mul(m,AZ)).add(ring(.0021,.0034,-.0004,.0022,.0003,28),M.red,mul(m,AZ)).add(cyl(.0022,-.0002,.0004,.0001,20),M.blk2,mul(m,AZ))}
 for(const s of[-1,1])for(const x of[-25,25])tornC(B,mul(Mm(x,-14.5,s*(d/2-.1),0,s>0?0:Math.PI),AZ),.0018,'cruz',M.nik,x*.1);
 // por debajo: cuello, tuerca moleteada y casquillo del pasador
 B.add(lathe([[0,-mm(h/2)-.0066],[.0032,-mm(h/2)-.0066],[.0036,-mm(h/2)-.0058],[.0036,-mm(h/2)-.0050],[0,-mm(h/2)-.0050]].reverse(),.0002,28),M.nik).add(lathe([[0,-mm(h/2)-.0098],[.0052,-mm(h/2)-.0098],[.0064,-mm(h/2)-.0090],[.0064,-mm(h/2)-.0036],[.0045,-mm(h/2)-.0030],[.0045,-mm(h/2)+.0004],[0,-mm(h/2)+.0004]],.0004,80,{mod:KN(30,.045),r0:.0058}),M.nik);
 // por arriba: tuerca del cable de disparo y prisionero de la varilla
 B.add(lathe([[0,mm(h/2)-.0004],[.0034,mm(h/2)-.0004],[.0034,mm(h/2)+.0028],[.0024,mm(h/2)+.0036],[.0024,mm(h/2)+.0074],[.0033,mm(h/2)+.0088],[.0033,mm(h/2)+.0170],[.0026,mm(h/2)+.0190],[0,mm(h/2)+.0190]],.0003,34),M.nik,Mm(xc,0,0)).add(cyl(.0017,-.0004,.0002,.0001,6),M.blk2,mul(Mm(xv,10,d/2),AZ)).add(ring(.0051,.0064,mm(h/2)-.0004,mm(h/2)+.0002,.0001,34),M.blk2,Mm(xv,0,0));B.done();
 P.add(lathe([[0,-mm(h/2+pin)],[.0014,-mm(h/2+pin)],[.0025,-mm(h/2+pin)+.0022],[.0025,-mm(h/2)-.0050],[0,-mm(h/2)-.0050]],.0003,26),M.ste);P.done();
 return {g,p,B,P,enc:s=>mul(Mm(s*w/2,2,0,0,s*Math.PI/2),Mm(0,0,1.6)),cab:Mm(xc,h/2+18.4,0),var:[xv,h/2]}}

/* ----- canaleta de enchufes de la mesa: sobre ella está el cronómetro, como en la foto del 25 de septiembre de 2024 ----- */
// Caja de PVC casi blanco, más claro que el aluminio del carril (el profesor, 30 dic 2026), con su tapa a presión, a lo largo de toda la mesa. Origen: el centro de su planta, en la mesa; x, a lo largo; +z, hacia quien mira. CANA: altura y distancia a la cara de delante
const CANA={h:112,z:78};
MF.can=mat('#c6c7c4',.42,0,{grain:.000012,gs:.016,cloud:.05,scr:.06,dust:.02,id:'can',frag:'{float w=max(fwidth(vWP.x),1e-5),d=min(abs(vWP.x-.610),abs(vWP.x+.985)),k=clamp((.00035-d)/w+.5,0.,1.)*min(1.,.0009/w+.2)*step(.0850,vWP.y);diffuseColor.rgb*=1.-.55*k;}'}); // con la junta entre dos tramos de tapa
MF.enl=mat('#dedddb',.34,0,{grain:.000008,gs:.02,cloud:.05,scr:.08,dust:.02,id:'enl'});
function canalN(B,m,x0,x1){const d=[[78,0,.6],[78,83,.8],[75.5,84,.3],[75.5,86,.3],[80.5,87,1],[80.5,101,8],[71,112,8],[42,112,.4],[41.6,111.4,.1],[40.4,111.4,.1],[40,112,.4]],S=[...d,...d.slice().reverse().map(p=>[-p[0],p[1],p[2]])];B.push(m).add(perfilX(S,pasosX(x0,x1,40),{cell:.012,fs:4}),MF.can);
 for(const [x,s] of[[x0,-1],[x1,1]])B.add(placaR(redon([[-81.5,0,1],[81.5,0,1],[81.5,101,9],[71.5,113,9],[-71.5,113,9],[-81.5,101,9]],1,5),.0026,.0008,[],2,.02),MF.can,MX(mm(x)+(s<0?-.0026:0),0,0,0,Math.PI/2));B.pop();return B}
// doble enchufe. Origen: el centro de su marco, en la cara de la canaleta; +z, hacia fuera. ENX: del centro a cada toma; ENZ: la cara de la placa
const ENX=.0235,ENZ=.0125;
function enchufeN(B,m){B.push(m).add(placaR(redon([[-67.5,-40],[67.5,-40],[67.5,40],[-67.5,40]],4,4),.0085,.0012,[hoyo(-23.5,0,20.6,40),hoyo(23.5,0,20.6,40)],3,.02),MF.can).add(placaR(redon([[-48.5,-24],[48.5,-24],[48.5,24],[-48.5,24]],7,5),ENZ,.0010,[hoyo(-23.5,0,20,56),hoyo(23.5,0,20,56)],3,.012),MF.enl);
 for(const s of[-1,1]){const X=(x,y,z)=>mul(MX(s*ENX+x,y,z),AZ);B.add(lathe([[.0201,ENZ-.0006],[.0197,.0006],[0,.0006]],.0006,56,{cell:.005}),MF.enl,X(0,0,0));for(const u of[-1,1])B.add(cyl(.0026,.0005,.0009,.0001,22),M.blk2,X(u*.0095,0,0)).add(rbox(.0046,.0015,.0098,.0005,.006,2),M.nik,MX(s*ENX,u*.0192,.0056));tornC(B,X(0,0,.0007),.0027,'cruz',M.nik,s*.5)}B.pop();return B}
// clavija de red acodada, metida en una toma. Origen: el centro de la toma, en la cara de la placa; el cable sale hacia +y. CLR_: por dónde
const CLR_=[0,.0400,.0118];
function clavRedN(B,m){B.push(m).add(lathe([[0,-.0110],[.0186,-.0110],[.0186,.0006],[.0197,.0024],[.0197,.0130],[.0150,.0200],[0,.0200]],.0022,56,{fs:4,cell:.006}),M.pla,AZ).add(lathe([[0,.0080],[.0082,.0080],[.0076,.0200],[.0050,.0225],[.0046,mm(CLR_[1]*1000)],[0,mm(CLR_[1]*1000)]],.0010,32,{fs:3,cell:.004}),M.pla,MX(0,0,CLR_[2]));B.pop();return B}

/* ================= cronómetro de cuatro ventanas ================= */
// Origen: el centro de su planta, en la mesa; +z, hacia el frente. PA: panel de 190 × 106; u, desde su izquierda; v, desde arriba (mm). VTN: las cuatro ventanas; las dos de la derecha son las que miden: el tiempo hasta el corte del haz y lo que dura
const TMN={W:206,H:130,D:165,y0:8,zp:79.6,VTN:[6.3,47.4,105.8,146.9],vv:12.3,wv:37.2,hv:13.8};
const enPN=(u,v,z=0)=>Mm(u-95,123.5-v,TMN.zp+z);
// hembrillas: [u, v, color]. I: inicio; 1…4: canales; a, señal; r, alimentación; b, masa
const HTN={Ia:[18.4,74,'yel'],Ib:[18.9,92,'wht'],'1a':[52.4,74,'yel'],'1r':[38.4,92,'red'],'1b':[53.2,92,'wht'],'2a':[86.4,74,'yel'],'2r':[72.4,92,'red'],'2b':[87.0,92,'wht'],'3a':[120.4,74,'yel'],'3r':[106.2,92,'red'],'3b':[121.0,92,'wht'],'4a':[154.6,74,'yel'],'4r':[140.3,92,'red'],'4b':[154.9,92,'wht']};
// cuatro cifras rojas de siete segmentos; las que no se encienden casi no se ven
const led4=()=>new Disp(560,208,(x,w,h,s)=>{x.fillStyle='#190306';x.fillRect(0,0,w,h);const k=2.52,c=[];for(const q of s){if(q==='.')c[c.length-1][1]=1;else c.push([q,0])}while(c.length<4)c.unshift([' ',0]);const pinta=(on,off,p)=>c.forEach((q,i)=>{x.save();x.translate(38+i*133,(h-52*k)/2);x.scale(k,k);seg7(x,0,0,q[0],on,off);if(p&&q[1]){x.fillStyle=on;x.beginPath();x.arc(31.6,51.4,3.5,0,7);x.fill()}x.restore()});pinta('rgba(0,0,0,0)','rgba(255,60,70,.07)');x.shadowColor='rgba(255,30,60,.60)';x.shadowBlur=15;pinta('#ff2c44','rgba(0,0,0,0)',1);x.shadowBlur=0;x.globalAlpha=.5;pinta('#ff7a86','rgba(0,0,0,0)',1);x.globalAlpha=1});
// serigrafía del panel, en milímetros
function serigN(x){const N='#1a1b1e',T=(t,u,v,f,o={})=>{x.save();x.translate(u,v);if(o.k)x.scale(o.k,1);x.fillStyle=N;x.textAlign=o.a||'center';x.textBaseline='middle';x.font=(o.w||600)+' '+f+'px '+FONT;x.fillText(t,0,0);x.restore()},
 L=(P,w=.42)=>{x.lineWidth=w;x.strokeStyle=N;x.lineJoin='miter';x.lineCap='butt';x.beginPath();for(const q of P)q.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.stroke()},
 imp=(u,v,w=2,h=2.7)=>L([[[u-1.4,v],[u,v],[u,v-h],[u+w,v-h],[u+w,v],[u+w+1.4,v]]]),sub=(u,v,h=3)=>L([[[u-1.1,v],[u,v],[u,v-h],[u+1.3,v-h]]]),fle=(u,v,d)=>{x.fillStyle=N;x.beginPath();x.moveTo(u,v);x.lineTo(u-d*2.2,v-.95);x.lineTo(u-d*2.2,v+.95);x.fill()};
 x.fillStyle='#dcd9d1';x.fillRect(0,0,190,106);T('Cronómetro digital de 4 canales',3.6,6.0,4.7,{a:'left',w:600});
 for(const [i,t] of['ms','s','imp.'].entries())T(t,94,15+i*4.9,3.7,{a:'left',w:500});T('Puesta a cero',17.4,39.2,3.4);T('Modo',44.4,39.2,3.9);
 // los ocho modos
 for(const [i,u] of[63.6,69.2,74.7,80.3].entries())imp(u-1,42.4,1.9,2.6),T(i+1,u,45.8,2.7,{w:500});for(const [u,q] of[[96.6,96.7],[105.0,105.2]])sub(u,42.6),T('1',q,45.6,2.7,{w:500});
 imp(133,41.6,2.2,2.2);imp(140.8,41.6,2.2,2.2);L([[[127,45],[127,43.3],[140.1,43.3],[140.1,45]],[[127,44.1],[132.4,44.1],[132.4,45]]]);for(const [t,u] of[['I',127],['1',132.4],['3',140.1]])T(t,u,46.9,2.5,{w:500});
 T('8888,8888',162,40.8,3.6,{a:'left',w:700,k:.98});T('I',163.2,45.2,2.7,{w:500});T('1',176.2,45.2,2.7,{w:500});
 L([[[62.2,57.4],[62.2,53.5],[80.2,53.5],[80.2,57.4]],[[62.2,54.3],[76.4,54.3],[76.4,57.4]],[[62.2,55.1],[72.5,55.1],[72.5,57.4]],[[62.2,55.9],[68.6,55.9],[68.6,57.4]]]);for(const [t,u] of[['I',62.2],[1,68.6],[2,72.5],[3,76.4],[4,80.2]])T(t,u,59.6,2.7,{w:500});
 sub(96.8,57,3);sub(102.2,57,2.4);sub(107.6,57,3);for(const u of[97,107.8])T('1',u,59.6,2.7,{w:500});for(const [a,b,v] of[[135,127,53.8],[137,145,53.8],[127,135,56.3],[145,137,56.3]])L([[[a,v],[b+(a>b?1.4:-1.4),v]]]),fle(b,v,a>b?-1:1);T('1',131,59.6,2.7,{w:500});T('3',141.2,59.6,2.7,{w:500});
 T('Cuenta',162,55.0,3.9,{a:'left'});T('1',163.2,59.4,2.7,{w:500});
 // flancos de los dos conmutadores
 for(const u of[18,45]){L([[[u-10.2,65.6],[u-8.6,65.6],[u-8.6,61.6],[u-7.2,61.6]],[[u+7.2,61.6],[u+8.4,61.6],[u+8.4,65.6],[u+10,65.6]]]);x.fillStyle=N;x.beginPath();x.moveTo(u-8.6,62.8);x.lineTo(u-9.4,64.4);x.lineTo(u-7.8,64.4);x.moveTo(u+8.4,64.4);x.lineTo(u+7.6,62.8);x.lineTo(u+9.2,62.8);x.fill()}
 T('Inicio',9.2,82.7,3.3);for(const [t,u] of[['1',45.2],['2',79.3],['3',113.2],['4',147.4]])T(t,u,82.7,3.7);T('USB',174.2,82.6,3.4);
 for(const u of[18.9,53.2,87,121,154.9])L([[[u,99],[u,100.6]],[[u-2.1,100.6],[u+2.1,100.6]],[[u-2.1,100.6],[u-3,102.2]],[[u,100.6],[u-.9,102.2]],[[u+2.1,100.6],[u+1.2,102.2]]],.42);
 x.fillStyle='#0c0a0c';for(const u of TMN.VTN)x.fillRect(u-.25,TMN.vv-.25,TMN.wv+.5,TMN.hv+.5)}
function cronoN(par){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,H,D,y0,zp,VTN,vv,wv,hv}=TMN,zf=D/2,hw=W/2,zc=y=>(y0+y)/2;
 // marco del frente
 B.add(placaR(redon([[-hw,y0],[hw,y0],[hw,H],[-hw,H]].map(p=>[p[0],p[1],7]),7,5),.0240,.0016,[hueco(redon([[-95.4,17.1],[-95.4,123.9],[95.4,123.9],[95.4,17.1]],1.6,3))],3,.0105),MF.tim,Mm(0,0,zf-24));
 // cuerpo: tapa de arriba, fondo, alma y, a los lados, las lamas
 const z0=-zf,z1=zf-23.6,L=z1-z0,cz=(z0+z1)/2;B.add(rbox(mm(W-1.2),.0360,mm(L),.0050,.012,3),MF.tim,Mm(0,H-18.4,cz)).add(rbox(mm(W-1.2),.0330,mm(L),.0050,.012,3),MF.tim,Mm(0,y0+16.8,cz)).add(rbox(mm(W-18),.0700,mm(L-2),.0010,.012,1),MF.tim,Mm(0,68,cz));
 {const S=[];const n=8,a=40.6,b=94.6,p=(b-a)/n;S.push([92,b],[92,a],[101.2,a,.4]);for(let i=0;i<n;i++){S.push([102.2,a+i*p+.3,.3],[100.4,a+(i+1)*p-.5,.3]);if(i<n-1)S.push([100.2,a+(i+1)*p,.1])}S.push([99.6,b,.3]);const G=perfilX(S,pasosX(z0+3,z1-.4,13),{cell:.010,fs:1});for(const s of[-1,1])B.add(G,MF.lam,s>0?new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)).premultiply(new THREE.Matrix4().makeRotationY(Math.PI)).premultiply(new THREE.Matrix4().makeScale(1,1,1)):new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)))}
 // rejillas de arriba y de abajo, patas
 for(let i=0;i<13;i++)B.add(rbox(.0028,.0005,.0260,.0002,.02,1),M.blk2,Mm((i-6)*7.4,H-.32,z0+24)).add(rbox(.0028,.0110,.0006,.0002,.02,1),M.blk2,Mm((i-6)*7.4,H-9,z0-.05)).add(rbox(.0028,.0110,.0006,.0002,.02,1),M.blk2,Mm((i-6)*7.4,y0+9,z0-.05));
 for(const x of[-84,84])for(const z of[-62,64])B.add(lathe([[0,.0001],[.0072,.0001],[.0084,.0020],[.0090,mm(y0+.6)],[0,mm(y0+.6)]],.0008,30),M.gom,Mm(x,0,z));
 // asa: dos rodajas a los lados, los brazos hacia arriba y el travesaño, por encima de la tapa
 const ha=[-8,70],hb=[-22,146.5],an=Math.atan2(ha[0]-hb[0],hb[1]-ha[1]),lo=Math.hypot(hb[0]-ha[0],hb[1]-ha[1]);for(const s of[-1,1]){const m=mul(Mm(s*(hw-1.4),ha[1],ha[0]),MX(0,0,0,0,0,-s*Math.PI/2));B.add(lathe([[0,0],[.0225,0],[.0230,.0012],[.0230,.0062],[.0215,.0076],[0,.0080]],.0010,64,{fs:3,cell:.008}),MF.tim,m).add(ring(.0088,.0104,.0074,.0082,.0002,40),MF.pom,m);
  B.add(rbox(.0062,mm(lo+5),.0150,.0016,.012,2),MF.tim,mul(Mm(s*(hw+3.6),(ha[1]+hb[1])/2,(ha[0]+hb[0])/2),MX(0,0,0,-an)))}B.add(rbox(mm(W+13.6),.0085,.0154,.0030,.013,3),MF.tim,mul(Mm(0,hb[1],hb[0]),MX(0,0,0,-an)));
 // panel, con su serigrafía
 {const k=COARSE?7:11,t=canvasTex(190*k,106*k,(x)=>{x.setTransform(k,0,0,k,0,0);serigN(x)});t.minFilter=THREE.LinearMipMapLinearFilter;B.add(new THREE.PlaneGeometry(.1908,.1068,20,12),mat('#ffffff',.44,0,{map:t,grain:.000004,gs:.012,cloud:.10,scr:.20,dust:.03,id:'sen'}),enPN(95,53))}
 // ventanas: filtro rojo muy oscuro y, detrás, las cifras
 const DD=[led4(),led4(),led4(),led4()];DD[0].set('----');DD[1].set('0.000');const VM=VTN.map((u,i)=>{const q=dispMesh(g,mm(wv),mm(hv),dispMat(DD[i].t),enPN(u+wv/2,vv+hv/2,.12));q.userData.noFis=true;return q});
 // pulsadores: de puesta a cero y de modo. T: lo que se puede pulsar o mover (con mec_viv.js)
 const T={};for(const [k,u] of[['cer',17.5],['mod',44.3]]){const q=mul(enPN(u,50.5),AZ);B.add(cyl(.0074,-.0004,.00006,.0001,40),M.blk2,q);const o=T[k]=TEC.nueva(g,V3(0,0,-1),.0030);o.B.add(lathe([[0,-.0006],[.0067,-.0006],[.0067,.0078],[.0060,.0086],[0,.0088]],.0008,48,{fs:3,cell:.004}),MF.bto,q).done()}
 // conmutadores de flanco: pon(v), 0 a la izquierda, 1 a la derecha
 for(const [k,u,d] of[['fli',18,0],['flp',45,1]]){B.add(rbox(.0094,.0042,.0004,.0001,.01,1),M.blk2,enPN(u,63.5,.05));const G=new THREE.Group(),b=new Body(G);g.add(G);b.add(rbox(.0052,.0036,.0024,.0003,.01,1),MF.pom,enPN(u-1.6,63.5,1.0));for(let i=-2;i<3;i++)b.add(rbox(.0004,.0036,.0005,.0001,.01,1),MF.pom,enPN(u-1.6+i*.95,63.5,2.3));b.done();T[k]={g:G,B:b,v0:d,pon(v){G.position.x=.0032*v}};T[k].pon(d)}
 // pilotos: verdes, los de la unidad; rojos, los del modo
 const G_PL=lathe([[.0017,-.0002],[.0017,.0004],[.0012,.0012],[0,.0016]],.0004,20,{fs:3}),luz=(u,v,mt)=>{const q=new THREE.Mesh(G_PL,mt);q.applyMatrix4(mul(enPN(u,v,.12),AZ));q.userData.noFis=true;g.add(q);return q},off=(u,v,mt)=>B.add(G_PL,mt,mul(enPN(u,v),AZ));
 for(const v of[14.9,19.8,24.7])off(89.7,v,MF.lva);const LU=luz(89.7,19.8,MF.lve),LM=luz(123.1,43,MF.lre),PMO=[43,56.9].flatMap(v=>[57.8,90.5,123.1,155.7].map(u=>[u,v]));for(const [u,v] of PMO)off(u,v,MF.lra);off(174.2,74,MF.lva);
 // luces(on, m): si está encendido y en qué modo (0 a 7, por filas; 2, el de la práctica)
 const luces=(on,m)=>{const k=on+'|'+m;if(luces.k===k)return;luces.k=k;LU.visible=LM.visible=!!on;LM.position.setFromMatrixPosition(enPN(...PMO[m],.12));};
 // hembrillas de seguridad y conector USB
 const G_H1=ring(.0043,.0060,-.0002,.0015,.0005,40),G_H2=ring(.0021,.0034,-.0002,.0008,.0003,28);for(const k in HTN){const [u,v,c]=HTN[k],q=mul(enPN(u,v),AZ);B.add(G_H1,MF.hc[c],q).add(cyl(.0044,-.0002,.00008,.0001,30),M.blk2,q).add(G_H2,MF.hc[c],q).add(cyl(.0021,-.0002,.0002,.0001,18),M.blk2,mul(q,MX(0,.00001,0)))}
 B.add(rbox(.0116,.0106,.0006,.0003,.01,1),M.blk2,enPN(174.2,91.5,.05)).add(rbox(.0060,.0040,.0010,.0004,.01,1),MF.bto,enPN(174.2,89.2,.5));
 // trasera: chapa clara, enchufe e interruptor, y su placa
 const R=(x,y,z=0)=>mul(Mm(x,y,z0-z),MX(0,0,0,0,Math.PI));B.add(rbox(.1720,.0640,.0016,.0004,.012,1),MF.tra,R(0,69,.2));for(const x of[-80,80])for(const y of[43,95])tornC(B,mul(R(x,y,1.0),AZ),.0026,'cruz',M.nik,x+y);
 B.add(rbox(.0310,.0270,.0040,.0012,.01,2),MF.pom,R(-62,58,2.2)).add(rbox(.0250,.0190,.0010,.0010,.01,1),M.blk2,R(-62,58,4.1)).add(rbox(.0220,.0150,.0040,.0008,.01,2),MF.pom,R(-62,84,1.8));
 // interruptor de la red: pon(v)
 {const G=new THREE.Group(),b=new Body(G);G.applyMatrix4(R(-62,84,4.0));g.add(G);b.add(rbox(.0170,.0110,.0030,.0008,.01,2),M.pla).done();T.red={g:G,B:b,q:G.quaternion.clone(),pon(v){G.quaternion.copy(this.q).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1,0,0),v?.16:-.16))}};T.red.pon(1)}
 rotulo(B,.0720,.0300,COARSE?7:11,(x,w,h)=>{x.fillStyle='#b9b7b0';x.fillRect(0,0,w,h);x.strokeStyle='#6d6b66';x.lineWidth=.3;x.strokeRect(.8,.8,w-1.6,h-1.6);x.fillStyle='#1b1b1d';x.textBaseline='middle';x.textAlign='left';x.font='700 4.2px '+FONT;x.fillText('CRONÓMETRO DIGITAL',4,6);x.font='500 3.1px '+FONT;['4 canales, de 0,001 s a 9999 s','Red: 230 V ~  50 Hz  10 VA','Fusible: T 200 mA'].forEach((t,i)=>x.fillText(t,4,12.4+5*i))},'tmr',R(22,80,1.12));
 B.done();return {g,B,DD,VM,T,luces,z:zf,red:R(-62,58,4.0)}}
MF.lve=new THREE.MeshBasicMaterial({color:lin('#7dff4a'),toneMapped:false});MF.lre=new THREE.MeshBasicMaterial({color:lin('#ff4136'),toneMapped:false});MF.lva=mat('#12391f',.22,0,{id:'lva'});MF.lra=mat('#4a1013',.22,0,{id:'lra'});
MF.hc={yel:mat('#d79a1c',.34,0,{grain:.000006,gs:.02,cloud:.12,scr:.18,dust:.02,id:'hcy'}),red:mat('#a01e22',.34,0,{grain:.000006,gs:.02,cloud:.12,scr:.18,dust:.02,id:'hcr'}),wht:mat('#dcdad3',.36,0,{grain:.000006,gs:.02,cloud:.12,scr:.18,dust:.02,id:'hcw'})};

/* ================= el hilo: dos cabos retorcidos, uno negro y otro crudo; dan una vuelta cada 0,9 mm, medido en la foto ================= */
// Como hiloM (de lejos nunca mide menos de un píxel). HRN: su radio
const HRN=.00028;
function hiloN(){const r=HRN,u={uPxH:{value:.001}},m=new THREE.MeshStandardMaterial({color:lin('#ffffff'),roughness:.72,metalness:0,envMapIntensity:.9,transparent:true});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader='uniform float uPxH;varying float vAl;varying vec3 vHb;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);{vec4 hw=modelMatrix*vec4(transformed,1.);vHb=vec3(uv,hw.x+hw.y+hw.z*.7);float R='+r.toFixed(6)+',q=projectionMatrix[3][3]>.5?R:max(R,uPxH*-mvPosition.z);vAl=min(1.,R/q*1.5);mvPosition.xyz+=normalize(normalMatrix*normal)*(q-R);}gl_Position=projectionMatrix*mvPosition;');
  s.fragmentShader='varying float vAl;varying vec3 vHb;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>','{float q=vHb.z/.00092,p=max(fwidth(q),1e-6),w=clamp((.40-p)/.20,0.,1.),a=fract(q+vHb.x),h=sin(3.14159*fract(2.*a));diffuseColor.rgb=mix(vec3(.105,.102,.092),(a<.5?vec3(.27,.258,.22):vec3(.036))*(.45+.70*h),w);}').replace('#include <dithering_fragment>','gl_FragColor.a*=vAl;')};m.onBeforeRender=()=>{};HILOS.push(u);return m}
// atado a la varilla del carrito: dos vueltas y un nudo. Origen: el eje de la varilla (y), de radio rb
function lazoN(B,m,rb){const mt=mat('#4a4946',.72,0,{id:'lzn',frag:'{float a=fract((vOP.x+vOP.y+vOP.z)/.0016);diffuseColor.rgb*=mix(.35,2.6,smoothstep(.35,.65,a));}'}),p=[],R=rb+HRN;for(let i=0;i<=44;i++){const a=i/44*4*Math.PI;p.push([R*Math.cos(a),-.0005+.0011*i/44,R*Math.sin(a)])}B.push(m).add(tube(p,HRN,110,6),mt).add(nudoG(.00080,.00028),mt,MX(R+.0004,0,0)).add(tube([[-R,0,0],[-R-.0030,-.0004,.0012],[-R-.0100,-.0017,.0036],[-R-.0190,-.0018,.0022],[-R-.0280,-.0018,-.0014],[-R-.0360,-.0017,-.0008],[-R-.0420,-.0018,.0020]],HRN*.95,60,6),mt);B.pop();return B}
