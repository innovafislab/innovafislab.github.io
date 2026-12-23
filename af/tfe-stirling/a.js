/* ================= materiales de esta práctica ================= */
const ST={
 nav:mat('#1c2340',.38,.03,{grain:.000075,gs:.0055,cloud:.16,scr:.20,wear:.22,wcol:'#5c6276',dust:.05,id:'nav'}), // chapa esmaltada azul marino, de grano fino
 nac:mat('#1b2240',.44,.02,{grain:.000040,gs:.0080,cloud:.18,scr:.22,wear:.25,wcol:'#5d6688',dust:.05,id:'nac'}), // caja del medidor y del sensor
 pla:mat('#d9dcdd',.42,.10,{grain:.000014,gs:.016,cloud:.18,scr:.22,id:'spl'}),                                 // frente gris claro del sensor
 fre:mat('#eceff1',.44,0,{grain:.000012,gs:.016,cloud:.14,scr:.18,dust:.03,id:'pfr'}),                           // frente blanco del medidor
 tur:mat('#2f8f9c',.40,0,{cloud:.12,id:'tur'}),
 ven:mat('#120607',.12,0,{id:'pve',scr:.12}),
 osc:mat('#dadcdb',.46,0,{grain:.000026,gs:.010,cloud:.16,scr:.20,dust:.04,id:'osg'}),                            // plástico gris claro del osciloscopio
 osp:mat('#cfd2d2',.48,0,{grain:.000020,gs:.010,cloud:.14,scr:.18,dust:.03,id:'osp'}),
 osk:mat('#ecebe6',.40,0,{cloud:.12,scr:.14,id:'osk'}),osa:mat('#4a6fb2',.44,0,{cloud:.1,id:'osa'}),
 tec:mat('#a9aaa8',.48,0,{cloud:.15,scr:.12,id:'tec'}),tel:mat('#7d7f7f',.46,0,{cloud:.12,id:'tel'}),
 tam:mat('#d9cf62',.44,0,{cloud:.1,id:'tam'}),taz:mat('#4795cc',.44,0,{cloud:.1,id:'taz'}),tco:mat('#6f93dc',.42,0,{cloud:.1,id:'tco'}),
 tma:mat('#c9e6bf',.40,0,{cloud:.1,id:'tma',frag:'totalEmissiveRadiance+=vec3(.16,.26,.10);'}),
 ver:mat('#1f8a35',.40,0,{grain:.00001,gs:.02,cloud:.15,scr:.12,id:'cve'}),vco:mat('#14532c',.44,0,{cloud:.15,id:'vco'}), // termopares: cable y conector
 hil:mat('#6e6a66',.40,.75,{id:'htp'}),
 pvc:mat('#b8b298',.20,0,{grain:.000006,gs:.02,cloud:.15,id:'pvc',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(.42,1.06,smoothstep(.10,.75,c))*(1.-.26*smoothstep(.88,.99,c));}'}),
 // aluminio mecanizado: satinado, con la veta fina de la fresa
 alu:mat('#c8cbce',.36,.86,{cloud:.12,scr:.22,dust:.03,id:'alf',frag:'{vec3 n=abs(normalize(vON));vec2 u=n.y>.6?vOP.xz:n.x>.6?vOP.zy:vOP.xy;float w=clamp((.0007/max(length(fwidth(vOP)),1e-7)-.3)/1.4,0.,1.),v=texture2D(tN,vec2(u.x*3.1,u.y*150.)).a-.5,k=texture2D(tN,vec2(u.x*1.7+.4,u.y*61.)).a-.5;diffuseColor.rgb*=1.+(v*.13+k*.09)*w;roughnessFactor+=v*.10*w;}'})};
// el vidrio transparente toma poco color de lo que lo rodea. fl: luz de la llama que recogen el tubo y la chimenea
const uFL={value:1},uFC={value:V3()},NEU='o=mix(vec3(dot(o,vec3(.30,.59,.11))),o,.36)*vec3(.98,1.,1.015);r=mix(vec3(dot(r,vec3(.30,.59,.11))),r,.42);',GLV=o=>glassMat(Object.assign({frag:NEU},o)),VMZ=(o={})=>GLV(Object.assign({a:.016,e:.86,p:1.6,k:1.2},o)),VMB=(o={})=>GLV(Object.assign({a:.010,e:.62,p:1.9,k:.8,side:THREE.BackSide},o)),VID=(par,g,n,o)=>{wetMesh(par,g,VMB(o),n-1);return wetMesh(par,g,VMZ(o),n)};
const conU=(m,u,f)=>{Object.assign(m.uniforms,u);m.fragmentShader=m.fragmentShader.replace('uniform vec3 uGc;','uniform vec3 uGc;'+f);return m};
// el vidrio, cerca de la llama, lleva su luz por las paredes: un filo anaranjado en los cantos que la miran
const LLV=NEU+'{vec3 lf=uFC-vW;float d=length(lf);float g=uFL*exp(-d/.030)*(.02+1.15*q)*smoothstep(-.4,.6,dot(N,lf)/d*sign(dot(vN,N)));r+=vec3(1.,.40,.10)*g*.95;}',VLL=(o={})=>conU(VMZ(Object.assign({},o,{frag:LLV})),{uFL,uFC},'uniform float uFL;uniform vec3 uFC;');
const TZ=(x,y,z)=>mul(MX(x,y,z),AZ),TX=(x,y,z)=>mul(MX(x,y,z),AXX); // coloca un torneado con su eje hacia el visitante (z) o hacia la derecha (x)
// la luz de la llama sobre las piezas que la rodean
const LLA={head:'uniform vec3 uFC;uniform float uFL;',uniforms:{uFL,uFC},frag:'{vec3 lf=uFC-vWP,nw=inverseTransformDirection(normal,viewMatrix);float d2=dot(lf,lf);IR.rgb+=uFL*vec3(1.,.40,.11)*max(0.,dot(nw,lf)/sqrt(d2))*.0016/(d2+.00012);}'};
function copiaST(m,h,o){const q=m.userData.o,k=Object.assign({},q,o);if(q.frag&&o.frag)k.frag=q.frag+o.frag;return mat(h,m.roughness,m.metalness,k)}
ST.cro=mat('#e2e3e4',.075,.97,{cloud:.12,scr:.25,dust:.02,id:'crl',head:LLA.head,uniforms:LLA.uniforms,frag:LLA.frag,rad:'{vec3 R=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix),d=uFC-vWP;float t=max(dot(d,R),0.);vec3 e=d-R*t;e.y*=.42;radiance+=uFL*vec3(5.2,2.1,.55)*exp(-dot(e,e)/.000030);}'});
ST.nal=copiaST(ST.nav,'#1c2340',Object.assign({id:'nal'},LLA));
// lo que gira recibe la luz según hacia dónde mira en cada momento, no la que le daba parado
const LGI=(()=>{const c=Array.from({length:9},()=>V3()),A=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];for(const q of COARSE?ENVD.m:ENVD.g){const [x,y,z]=q,Y=[.282095,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)];c.forEach((v,i)=>{v.x+=q[3]*Y[i]*A[i];v.y+=q[4]*Y[i]*A[i];v.z+=q[5]*Y[i]*A[i]})}return {head:'uniform vec3 uSH[9];vec3 shE(vec3 n){return uSH[0]*.282095+.488603*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+1.092548*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[8]*.546274*(n.x*n.x-n.y*n.y);}',uniforms:{uSH:{value:c}},frag:'{vec3 nw=inverseTransformDirection(normal,viewMatrix);IR.rgb=max(shE(nw),vec3(.0))*(.45+.55*IR.a)+vec3(.34,.30,.27)*max(0.,.5-.5*nw.y);}'}})();
const BR={pla:mat('#f3f2ee',.42,0,Object.assign({grain:.000010,gs:.012,cloud:.12,scr:.16,dust:.02,id:'brp'},LGI)),neg:mat('#1b1c1e',.52,0,Object.assign({grain:.00002,gs:.012,cloud:.2,id:'brn'},LGI)),ace:mat('#c9cbcc',.24,.95,Object.assign({cloud:.3,scr:.3,id:'bra'},LGI)),alu:mat('#c4c7ca',.38,.84,Object.assign({scr:.25,cloud:.2,id:'bral'},LGI)),hil:mat('#b9bbbd',.26,.92,Object.assign({id:'brh'},LGI))};

/* ================= el movimiento: ocho instantes de lo que dura cada imagen ================= */
// A su velocidad real, el motor da más de quince vueltas por segundo: en cada imagen, las piezas aparecen movidas, como a simple vista o en una foto. Con la cámara lenta los ocho instantes coinciden y se ven nítidas.
// uPY: altura de la base del émbolo; uDX: posición del desplazador; uRA, uRB: extremos de la biela; uAl: opacidad de cada copia; uNC: copias que se dibujan
const KF=8,GIR={uPY:{value:new Float32Array(KF+1)},uDX:{value:new Float32Array(KF+1)},uRA:{value:Array.from({length:KF},()=>new THREE.Vector2())},uRB:{value:Array.from({length:KF},()=>new THREE.Vector2())},uAl:{value:1},uNC:{value:1},uDW:{value:1}};
// uGi: ángulo medio de la muñequilla y lo que gira mientras dura la imagen. gCov: qué parte de ese tiempo tapa el punto de ángulo t una marca de semiancho w; gPin: lo mismo para un agujero de radio r (mm) a R mm del eje, a a0 radianes de la muñequilla
GIR.uGi={value:new THREE.Vector2()};
const GLG=`uniform vec2 uGi;float gCov(float t,float w,float so){float L=max(uGi.y,so),d=mod(t-uGi.x+9.424778,6.283185)-3.141593,s=0.;for(int k=-1;k<=1;k++){float e=d+6.283185*float(k);s+=max(0.,min(e+w,L*.5)-max(e-w,-L*.5));}return clamp(s/L,0.,1.);}
float gPin(vec2 p,float R,float a0,float r,float px){float q=length(p),b=clamp((r-abs(q-R))/px+.5,0.,1.);if(b<=0.)return 0.;float w=acos(clamp((q*q+R*R-r*r)/(2.*q*R),-1.,1.));return b*gCov(atan(p.y,p.x)-a0,w,px/max(q,1.));}`;

/* ================= motor de Stirling, en su placa ================= */
// Origen: el centro de la placa base, en la mesa; x, hacia la derecha; z, hacia el visitante. HB: la cara de arriba de la placa; AX, AY: el eje del volante; ZC: el plano de los cilindros
const GM=new THREE.Group();SC.add(GM);const MOT=new Body(GM),HB=.0380,AX=-.0760,AY=HB+.0765,ZC=-.0180,CR=.0122,LW=.0413,LD=.0300,ZB=.0545; // CR: radio de la muñequilla; LW, LD: bielas; ZB: plano del freno
// chapa doblada: P, perfil [z, y] (m); e, grueso
const redon=(P,r,n=5)=>{const o=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la*.49,lc*.49),p=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],q=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];for(let j=0;j<=n;j++){const t=j/n,u=1-t;o.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]])}}o.push(P[P.length-1]);return o};
function chapaX(Q,x0,x1,e,nx,cell){const P=[Q[0]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/cell));for(let j=1;j<=n;j++)P.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}const m=P.length,N=P.map((_,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]}),V=[],W=[],I=[],U=[];
 const cara=(s,k)=>{const o=V.length/3,h=s>0?0:-e;for(let i=0;i<m;i++)for(let j=0;j<=k;j++){const x=x0+(x1-x0)*j/k;V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(0,s*N[i][1],s*N[i][0]);U.push(x,i*.01)}for(let i=0;i<m-1;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+1,c=a+k+1,d=c+1;s>0?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}};cara(1,nx);cara(-1,Math.max(2,Math.round(nx/6)));
 for(const s of[-1,1]){const o=V.length/3,x=s<0?x0:x1;for(let i=0;i<m;i++)for(const h of[0,-e]){V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(s,0,0);U.push(x,i*.01)}for(let i=0;i<m-1;i++){const a=o+2*i;s>0?I.push(a,a+2,a+1,a+1,a+2,a+3):I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 for(const i of[0,m-1]){const o=V.length/3,t=i?-1:1,T=[N[i][1]*t,-N[i][0]*t];for(const x of[x0,x1])for(const h of[0,-e]){V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(0,-T[0]*0-Math.abs(1),0);U.push(x,0)}i?I.push(o,o+2,o+1,o+1,o+2,o+3):I.push(o,o+1,o+2,o+1,o+3,o+2)}return geo(V,W,I,U)}
// La placa tiene un hueco en U, abierto por la derecha y con el fondo más bajo: ahí se apoya el mechero. XU, RU: centro y radio de su parte redonda; YU: el fondo
const XPA=-.1360,XPB=.1300,XU=.0640,RU=.0368,YU=HB-.0165;
{const e=.0018,f=redon([[.1140,.0034],[.1084,HB],[ZC+RU,HB]],.0045),t=redon([[ZC-RU,HB],[-.1090,HB],[-.1110,.0034]],.0045),xa=XU-RU,ch=(Q,a,b,n)=>MOT.add(chapaX(Q,a,b,e,n,.0078),ST.nal);ch([...f,...t],XPA,xa,24);ch(f,xa,XPB,16);ch(t,xa,XPB,16);
 const T=Array.from({length:13},(_,j)=>j/12*Math.PI/2),V=[],N=[],I=[],U=[],pt=(x,y,z,a,b,c)=>{V.push(x,y,z);N.push(a,b,c);U.push(x,z)};
 // las dos esquinas que quedan entre la parte redonda y la placa; la última fila se mete un poco por debajo
 for(const g of[1,-1]){const o=V.length/3,m=6;for(const a of T)for(let k=0;k<=m;k++){const z0=RU*Math.sin(a),z=k<m?z0+(RU-z0)*k/5:RU+.0010;pt(XU-RU*Math.cos(a),HB-(k<m?0:.00008),ZC+g*z,0,1,0)}for(let j=0;j<12;j++)for(let k=0;k<m;k++){const a=o+j*(m+1)+k,b=a+m+1;g>0?I.push(a,a+1,b,b,a+1,b+1):I.push(a,b,a+1,b,b+1,a+1)}}
 // pared, por dentro y por fuera, y fondo
 const W=[];for(let i=0;i<=7;i++)W.push([XPB+(XU-XPB)*i/7,-RU,0,1]);for(let i=1;i<24;i++){const a=Math.PI*i/24;W.push([XU-RU*Math.sin(a),-RU*Math.cos(a),Math.sin(a),Math.cos(a)])}for(let i=0;i<=7;i++)W.push([XU+(XPB-XU)*i/7,RU,0,-1]);
 for(const g of[1,-1]){const o=V.length/3,d=g>0?0:.0014;W.forEach(([x,z,nx,nz])=>{for(let k=0;k<=4;k++)pt(x-nx*d,HB-.0010+(YU-.0014-HB+.0010)*k/4,ZC+z-nz*d,g*nx,0,g*nz)});for(let i=0;i<W.length-1;i++)for(let k=0;k<4;k++){const a=o+5*i+k,b=a+5;g>0?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}}
 {const o=V.length/3,X=[...T.map(a=>[XU-RU*Math.cos(a),RU*Math.sin(a)]),...Array.from({length:8},(_,i)=>[XU+(XPB-XU)*(i+1)/8,RU])];X.forEach(([x,b])=>{for(let k=0;k<=10;k++)pt(x,YU,ZC-b+2*b*k/10,0,1,0)});for(let i=0;i<X.length-1;i++)for(let k=0;k<10;k++){const a=o+11*i+k,b=a+11;I.push(a,a+1,b,b,a+1,b+1)}}
 MOT.add(geo(V,N,I,U),ST.nal).add(new THREE.TubeGeometry(new Path3(W.map(q=>[q[0],HB-.0009,ZC+q[1]*.99])),80,.0009,5,false),ST.nal).add(rbox(.0014,.0015,2*RU,.0003,.012),ST.nal,MX(XPB-.0007,YU-.0008,ZC))}
for(const x of[XPA+.030,XPB-.030])for(const z of[.1130,-.1101])MOT.add(rbox(.0300,.0044,.0052,.0012,.02),M.gom,MX(x,.0022,z));
rotulo(MOT,.0520,.0150,12,(x,w,h)=>{x.fillStyle='rgba(236,238,242,.92)';TXT(x,'MOTOR DE STIRLING',.5,5.2,4.6,'left',800);TXT(x,'Motor de aire caliente',.5,10.6,3.7,'left',600)},'mst',MX(XPA+.0370,HB+.0001,.0962,-Math.PI/2));
/* ----- base de aluminio con el cilindro de trabajo, y la caja del cigüeñal encima ----- */
{const B=MOT,Y0=HB+.0146,Y1=AY-.0205,al=ST.alu;
 B.add(rbox(.0684,.0065,.0995,.0006,.010),al,MX(AX+.0036,HB+.00485,ZC-.02825)).add(rbox(.0577,.0065,.0410,.0006,.010),al,MX(AX+.00785,HB+.01135,ZC));
 for(const x of[-.024,.031])for(const z of[.0150,-.0710])B.add(cyl(.0046,.0001,.0017,.0004,18),M.gom,MX(AX+x,HB,ZC+z));
 for(const [x,z] of[[-.0165,.0165],[.0318,.0165],[.0318,-.0165]])tornC(B,mul(MX(AX+x,HB+.0146,ZC+z),MX(0,0,0,-Math.PI/2),AZ),.0019,'cruz',M.nik,x*90);
 B.add(ring(.0126,.0153,Y0-.0001,Y0+.0012,.0003,40),M.wht,MX(AX,0,ZC)).add(ring(.0126,.0153,Y1-.0012,Y1+.0001,.0003,40),M.wht,MX(AX,0,ZC));
 // caja: techo, suelo con su agujero, lados y fondo
 const w=.0205,d=.0350,zc=ZC-.0010,ho=new THREE.Path();ho.absarc(0,0,.0133,0,2*Math.PI,true);
 B.add(rbox(.0410,.0034,d,.0005,.008),al,MX(AX,AY+w-.0017,zc));for(const s of[-1,1])B.add(rbox(.0034,.0376,d,.0005,.008),al,MX(AX+s*(w-.0017),AY-.0002,zc));
 B.add(sheet([[-20.5,-17.5],[20.5,-17.5],[20.5,17.5],[-20.5,17.5]],.0034,.0003,[ho]),al,MX(AX,AY-w+.0034,zc,Math.PI/2)).add(rbox(.0400,.0400,.0020,.0004,.02),M.ano,MX(AX,AY,zc-d/2+.0012));
 for(const [y,z] of[[.0085,-.004],[-.0060,.006]])B.add(cyl(.0021,-.0002,.0002,.0001,18),M.blk2,MX(AX-w,AY+y,zc+z,0,0,Math.PI/2)).add(ring(.0021,.0030,-.0001,.0003,.0001,18),al,MX(AX-w,AY+y,zc+z,0,0,Math.PI/2));
 // tapa de metacrilato, con cuatro tornillos
 for(const x of[-1,1])for(const y of[-1,1])tornC(B,TZ(AX+x*.0170,AY+y*.0170,ZC+.0207),.0024,'ran',M.nik,x*.7+y*1.9);
 // aletas del extremo frío y brida que sujeta el tubo de vidrio
 B.add(cyl(.0095,.0200,.0340,.0004,30,{cell:.006}),M.ano,TX(AX,AY,ZC));for(const x of[.0232,.0270,.0308])B.add(rbox(.0015,.0410,.0410,.0003,.008),al,MX(AX+x,AY,ZC));B.add(rbox(.0062,.0410,.0410,.0004,.008),al,MX(AX+.0361,AY,ZC)).add(rbox(.0044,.0410,.0410,.0004,.008),al,MX(AX+.0421,AY,ZC));
 B.add(cyl(.0120,.0389,.0402,.0002,30),M.gom,TX(AX,AY,ZC)).add(ring(.0162,.0190,.0441,.0456,.0004,44),M.gom,TX(AX,AY,ZC));
 for(const y of[-1,1])for(const z of[-1,1])B.add(cyl(.0024,.0441,.0480,.0004,6),M.nik,TX(AX,AY+y*.0166,ZC+z*.0166)).add(cyl(.0016,.0204,.0441,.0002,10,{cell:.02}),M.nik,TX(AX,AY+y*.0178,ZC+z*.0178));
 // toma de presión: racor de latón y manguera hasta el sensor
 B.add(lathe([[0,HB+.0078],[.0030,HB+.0078],[.0030,HB+.0118],[.0022,HB+.0128],[.0022,HB+.0186],[0,HB+.0186]],.0004,22),M.bra,MX(AX-.0252,0,ZC+.0120));
 // sensor de presión, volumen y giro: caja azul con el frente gris, detrás
 const zs=ZC-.0191;B.add(rbox(.0420,.0980,.0018,.0006,.012),ST.pla,MX(AX-.0005,HB+.0571,zs-.0009)).add(rbox(.0400,.0960,.0470,.0016,.012),ST.nac,MX(AX-.0005,HB+.0571,zs-.0253));
 rotulo(B,.0100,.0340,14,(x,w,h)=>{x.fillStyle='#22262b';x.save();x.translate(w/2+1.4,h-1);x.rotate(-Math.PI/2);TXT(x,'SENSOR p-V-n',0,0,3.6,'left',700);x.restore()},'sen',MX(AX-.0160,HB+.0830,zs+.0001));
 for(const y of[.0150,.1000])tornC(B,TZ(AX-.0180,HB+y,zs+.0002),.0016,'cruz',M.nik,y*70);
 B.add(ring(.0020,.0034,0,.0032,.0004,20),M.nik,TZ(AX-.0170,HB+.0490,zs));
 cableAt(B,[[AX-.0252,HB+.0168,ZC+.0120],[AX-.0252,HB+.0300,ZC+.0118],[AX-.0236,HB+.0420,ZC+.0060],[AX-.0190,HB+.0488,ZC-.0060],[AX-.0170,HB+.0490,ZC-.0140],[AX-.0170,HB+.0490,zs+.0010]],ST.pvc,.0029,{libre:true,s:.010})}
// lo que es de vidrio o metacrilato: cilindro de trabajo, conducto que lo une con el extremo frío y tapa de la caja
VID(GM,ring(.0127,.0145,HB+.0148,AY-.0207,.0002,48,{cell:.05}).translate(AX,0,ZC),5);
VID(GM,ring(.0029,.0042,HB+.0147,AY-.0206,.0002,22,{cell:.06}).translate(AX+.0240,0,ZC),5);
wetMesh(GM,rbox(.0410,.0410,.0040,.0004,.05,1),GLV({a:.012,e:.50,p:2.0,k:.95,col:'#d5e2e6'}),8).position.set(AX,AY,ZC+.0186);edgeBox(GM,.0406,.0406,.0038,[AX,AY,ZC+.0186],GLV({a:.18,e:.95,p:.8,k:1.2,col:'#c3d3d8'}),.0009,7);

/* ----- lo que gira: disco del cigüeñal, buje y volante. Son de revolución, así que solo cambian el dibujo de sus agujeros y la marca del volante ----- */
// En este grupo el eje y es el del volante (hacia el visitante)
const GE=new THREE.Group();GM.add(GE);GE.position.set(AX,AY,ZC);GE.rotation.x=Math.PI/2;const EJE=new Body(GE),pLoc='vec2 gp=vec2(vOP.x,-vOP.z)*1000.;float gx=max(length(fwidth(gp))*.7,1e-3);';
const DISC=torneado('dis','#c9a368',.30,'vec3(.66,.55,.42)',{ani:.085,head:GLG,uniforms:{uGi:GIR.uGi},frag:`if(vON.y>.7){${pLoc}float a=gPin(gp,12.2,0.,2.7,gx),b=gPin(gp,11.1,2.83,1.9,gx),c=gPin(gp,11.1,-2.83,1.9,gx);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.51,.52),a);diffuseColor.rgb*=1.-.93*max(b,c);roughnessFactor=mix(roughnessFactor,.30,a);float s=gPin(gp,12.2,0.,3.1,gx)-a;diffuseColor.rgb*=1.-.75*clamp(s,0.,1.);}`}),
 BUJ=torneado('buj','#c4c7c9',.24,'vec3(.70,.70,.72)',{ani:.070,head:GLG,uniforms:{uGi:GIR.uGi},frag:`{float a=atan(-vOP.z,vOP.x),r=length(vOP.xz);if(vON.y>.7)diffuseColor.rgb*=mix(1.,.03,clamp((.00205-r)/max(fwidth(r),1e-6)+.5,0.,1.));if(abs(vON.y)<.5&&vOP.y>.041&&vOP.y<.0465){float w=fwidth(a)+1e-4,h=(vOP.y-.0438)*1000.,k=sqrt(max(0.,1.-h*h/2.1))*.25;float g=max(gCov(a-.6,k,w),gCov(a-2.69,k,w))*step(abs(h),1.45);diffuseColor.rgb*=1.-.92*g;}}`});
EJE.add(lathe([[0,.0128],[.0168,.0128],[.0172,.0132],[.0172,.0156],[.0168,.0160],[0,.0160]],.0004,60,{cell:.004,fs:2}),DISC);
EJE.add(cyl(.0074,.0205,.0272,.0005,36,{cell:.004}),M.aluv).add(cyl(.0067,.0271,.0288,.0003,32),M.wht).add(cyl(.0060,.0287,.0322,.0003,32),M.bra);
EJE.add(lathe([[0,.0369],[.0080,.0369],[.0084,.0374],[.0084,.0396],[.0078,.0402],[.0058,.0402],[.0058,.0618],[.0052,.0626],[.0020,.0626],[.0016,.0622],[0,.0622]],.0005,44,{cell:.004,fs:2}),BUJ);EJE.done();
const RV=.0705;{const c=RV-.0007,ca=juntaG([lathe([[c,.0370],[.0060,.0370]],.0001,72,{cell:.2}),lathe([[.0060,.0320],[c,.0320]],.0001,72,{cell:.2})]),bo=lathe([[c,.0320],[RV,.0327],[RV,.0363],[c,.0370]],.0003,108,{cell:.2});
 // las caras apenas se ven; el canto, esmerilado fino, es lo que dibuja el disco
 wetMesh(GE,ca,VMB({a:.004,e:.10,p:3.2,k:.5,col:'#cfdde2'}),2);wetMesh(GE,bo,VMB({a:.010,e:.55,p:1.5,k:.15,col:'#cfdde2'}),2);wetMesh(GE,ca,GLV({a:.008,e:.18,p:3.2,k:1.0,col:'#d3e0e4'}),12);wetMesh(GE,bo,GLV({a:.17,e:.80,p:1.3,k:.22,col:'#dfe9ec'}),13)}

/* ----- lo que va y viene: émbolo de latón, su biela y el desplazador de vidrio ----- */
const PH0=.0300,PB0=AY-CR-LW-.0080,PB1=PB0+2*CR; // alto del émbolo; altura de su base, en el punto más bajo y en el más alto
const GPI=new THREE.Group();GM.add(GPI);GPI.position.set(AX,0,ZC);const EMB=new Body(GPI),TOP_=TORN(.075),uP={uPY:GIR.uPY,uAl:GIR.uAl,uNC:GIR.uNC};
const PISM=mat('#d0a562',.27,.96,{id:'pis',transparent:true,nocast:true,uv:false,dust:0,vhead:TOP_.vhead,vert:TOP_.vert,rad:TOP_.rad,head:'varying vec3 vAx,vRd;uniform float uPY['+(KF+1)+'];',uniforms:{uPY:GIR.uPY},frag:`{float px=max(fwidth(vOP.y),1e-6),c=0.,g=0.;for(int i=0;i<${KF};i++){float q=vOP.y-uPY[i],w=max(px,abs(uPY[i+1]-uPY[i])),k=clamp(q/w+.5,0.,1.)*clamp((${PH0.toFixed(4)}-q)/w+.5,0.,1.);c+=k;g+=k*max(clamp(1.-abs(q-.0040)/max(.0006,w),0.,1.),clamp(1.-abs(q-.0070)/max(.0006,w),0.,1.))*min(1.,.0008/w);}
 c*=${(1/KF).toFixed(4)};g*=${(1/KF).toFixed(4)};if(c<.004)discard;float s=texture2D(tN,vec2(vOP.y*60.,.31)).a;diffuseColor.rgb*=(.90+.20*s)*(1.-.70*g/max(c,.05));diffuseColor.a=c;}`});
EMB.add(lathe([[.0124,PB0-.0002],[.0124,PB1+PH0+.0002]],.0001,48,{cell:.004}),PISM);
// copias de una pieza, una por instante: i en uv.x
const copias=(g,n=KF)=>juntaG(Array.from({length:n},(_,i)=>{const q=g.clone(),u=q.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,i,0);return q}));
const gCop=(c,r,m,vert,o={})=>mat(c,r,m,Object.assign({uv:true,transparent:true,nocast:true,dust:0,uniforms:uP2,vhead:`uniform float uPY[${KF+1}],uNC;uniform vec2 uRA[${KF}],uRB[${KF}];`,vert:'{int i=int(uv.x+.5);'+vert+'if(float(i)>=uNC)transformed=vec3(0.,-9.,0.);}',head:'uniform float uAl;',frag:'diffuseColor.a*=uAl;'},o)),uP2=Object.assign({uRA:GIR.uRA,uRB:GIR.uRB},uP);
{// boca del émbolo: hueco, con el bulón que coge la biela; se mueve con uPY
 const g=juntaG([lathe([[.0124,PH0-.0003],[.0121,PH0],[.0101,PH0],[.0104,PH0-.0004],[.0104,.0050],[0,.0050]],.0001,24,{fs:1,cell:.05}),cyl(.0018,-.0100,.0100,.0001,8,{cell:.05}).applyMatrix4(mul(MX(0,.0080,0),AZ))]);
 EMB.add(copias(g,4),gCop('#c79c5b',.34,.92,'transformed.y+=uPY[i*2];',{id:'pib'}));
 // biela de plástico blanco: ojos en los extremos y alma en medio; s, a lo largo, de 0 (bulón) a 1 (muñequilla)
 const L=LW,b=juntaG([rbox(.0044,L-.0086,.0034,.0006,.006,1).translate(0,L/2,0),ring(.0019,.0046,-.0022,.0022,.0002,14).applyMatrix4(AZ),ring(.0028,.0054,-.0022,.0022,.0002,14).applyMatrix4(mul(MX(0,L,0),AZ))]);
 EMB.add(copias(b,1),gCop('#eceae3',.44,0,'vec2 d=normalize(uRB[i]-uRA[i]);mat2 R=mat2(d.y,-d.x,d.x,d.y);transformed.xy=uRA[i]+R*transformed.xy;vNormal=normalize(normalMatrix*vec3(R*objectNormal.xy,objectNormal.z));',{id:'bie'}))}
EMB.done();EMB.g.traverse(q=>{q.userData.noFis=true;q.frustumCulled=false});
// desplazador: cilindro de vidrio cerrado, con su vástago de acero. X del grupo: su extremo izquierdo
let DESP=null;const XD0=AX+.0590,LDS=.0870,RDS=.0147;const GDS=new THREE.Group();GM.add(GDS);GDS.position.set(XD0,AY,ZC);
const gTapa=(n)=>[lathe([[.0016,.0016],[.0040,.0004],[RDS-.0040,0],[RDS-.0008,.0012],[RDS,.0050]],.0008,n,{cell:.05}).applyMatrix4(AXX),lathe([[RDS,LDS-.0130],[RDS-.0010,LDS-.0075],[RDS-.0040,LDS-.0030],[.0062,LDS-.0006],[0,LDS]],.0016,n,{cell:.05}).applyMatrix4(AXX)];
{const g=juntaG([...gTapa(40),lathe([[RDS,.0050],[RDS,LDS-.0130]],.0001,40,{cell:.2}).applyMatrix4(AXX)]);DESP={g:[wetMesh(GDS,g,VMB({a:.014,e:.70,p:1.5,k:.8}),2),wetMesh(GDS,g,VMZ({a:.020,e:.86,p:1.45,k:1.2}),4)]};
 const B=new Body(GDS);B.add(cyl(.0014,-.0300,.0060,.0003,14,{cell:.02}),M.ste,AXX).add(cyl(.0030,-.0012,.0034,.0004,18),M.bra,AXX);B.done();DESP.v=B}
{// a su velocidad: la pared que siempre está cubierta, quieta, y los extremos, movidos
 const w=wetMesh(GM,lathe([[RDS,.0130],[RDS,LDS-.0230]],.0001,40,{cell:.2}).applyMatrix4(AXX),VMZ({a:.014,e:.70,p:1.5,k:.9,side:THREE.DoubleSide}),3);w.position.set(XD0,AY,ZC);
 const gs=gTapa(18),n=gs.reduce((a,g)=>a+g.attributes.position.count,0),L=[],K=[];for(let i=0;i<KF;i++){L.push(...gs);for(let k=0;k<n;k++)K.push(i)}const G=juntaG(L);G.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));
 const m=conU(GLV({a:.03,e:.95,p:1.1,k:1.3,side:THREE.DoubleSide,frag:NEU+'o*=uDW;r*=uDW;a*=uDW;'}),{uDW:GIR.uDW,uDX:GIR.uDX},'uniform float uDW;');m.vertexShader=m.vertexShader.replace('void main(){','attribute float aK;uniform float uDX['+(KF+1)+'];void main(){').replace('modelMatrix*vec4(position,1.)','modelMatrix*vec4(position.x+uDX[int(aK+.5)],position.yz,1.)');
 const q=wetMesh(GM,G,m,4);q.position.set(0,AY,ZC);q.frustumCulled=false;DESP.m=[w,q];w.visible=q.visible=false}

/* ----- tubo de vidrio con el extremo caliente redondeado, y sus dos bocas para los termopares ----- */
const XBO=[AX+.0520,AX+.1395],YBO=AY+.0330; // bocas: posición; altura de la que sale el hilo
{const F=[[.0170,.0444],[.0170,.1440],[.0166,.1500],[.0150,.1560],[.0118,.1606],[.0070,.1634],[0,.1642]],D=[[.0154,.0444],[.0154,.1440],[.0150,.1492],[.0134,.1546],[.0104,.1588],[.0060,.1615],[0,.1624]],cu=x=>lathe([[.0056,.0156],[.0046,.0180],[.0038,.0205],[.0037,.0262],[.0045,.0276]],.0012,24,{cell:.05}).applyMatrix4(MX(x-AX,0,0));
 const fu=lathe(F,.0030,56,{cell:.2,fs:2}).applyMatrix4(AXX),de=lathe(D,.0028,48,{cell:.2,fs:2}).applyMatrix4(AXX),S=juntaG([fu,...XBO.map(cu)]),pon=q=>q.position.set(AX,AY,ZC);
 pon(wetMesh(GM,S,VMB({a:.008,e:.60,p:1.9}),1));pon(wetMesh(GM,de,GLV({a:.006,e:.50,p:2.6,k:.6}),5));pon(wetMesh(GM,S,VLL({a:.014,e:.84,p:1.7,k:1.25}),9));
 XBO.forEach(x=>MOT.add(cyl(.0021,AY+.0190,AY+.0282,.0004,16,{cell:.0010}),M.bra,MX(x,0,ZC)).add(ring(.0010,.0042,AY+.0272,AY+.0284,.0003,20),M.wht,MX(x,0,ZC)).add(lathe([[0,AY+.0282],[.0044,AY+.0282],[.0048,AY+.0288],[.0048,AY+.0318],[.0043,AY+.0326],[.0011,AY+.0326],[.0011,YBO],[0,YBO]],.0004,34,{mod:KN(18,.05),r0:.0046}),M.bra,MX(x,0,ZC)))}

/* ================= mechero de alcohol, dentro de su chimenea ================= */
const XBQ=AX+.1440,YBQ=HB+.0092,YME=YBQ+.0290; // centro; altura en la que se apoya; altura de la que sale la llama
{const B=MOT,m=MX(XBQ,0,ZC);B.push(m);
 B.add(lathe([[0,YU+.0001],[.0286,YU+.0001],[.0290,YU+.0006],[.0290,HB+.0084],[.0310,HB+.0086],[.0322,HB+.0092],[.0322,HB+.0104],[.0312,HB+.0109],[.0268,HB+.0109],[.0262,HB+.0092],[0,HB+.0092]],.0005,48,{cell:.012,fs:1}),ST.cro).add(ring(.0291,.0327,HB+.0083,HB+.0090,.0003,56),M.gom);
 B.push(MX(0,YBQ,0));B.add(lathe([[0,.0002],[.0156,.0002],[.0162,.0008],[.0156,.0018],[.0136,.0024],[.0124,.0034],[.0126,.0052],[.0131,.0078],[.0131,.0096],[.0120,.0106],[.0120,.0124],[.0131,.0134],[.0132,.0168],[.0128,.0186],[.0112,.0197],[0,.0197]],.0009,40,{cell:.007,fs:2}),ST.cro);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.35;B.add(new THREE.CylinderGeometry(.0058,.0058,.0040,9,1,true,a,1.28),ST.cro,MX(0,.0216,0)).add(new THREE.CylinderGeometry(.0052,.0052,.0040,9,1,true,a,1.28),M.ste,MX(0,.0216,0))}
 // mecha: hebras de algodón, negras de hollín
 const H=[],me=mat('#17130f',.96,0,Object.assign({id:'mec',dust:0},LLA));H.push(lathe([[0,.0190],[.0046,.0190],[.0048,.0230],[.0060,.0252],[.0056,.0272],[0,.0280]],.0012,18,{mod:a=>1+.12*Math.sin(a*5)}));for(let i=0;i<92;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/92),r=.0056*q,l=.0026+.0040*rnd(),t=.25+1.25*q*(.35+.65*rnd()),b=a+(rnd()-.5)*1.5,g=.00042+.00040*rnd();H.push(new THREE.CylinderGeometry(g*.35,g,l,3,1,true).translate(0,l/2,0).applyMatrix4(mul(MX(r*Math.cos(a),.0252-.0012*q,r*Math.sin(a)),new THREE.Matrix4().makeRotationY(-b),MX(0,0,0,0,rnd()*3,-t))))}for(const g of H)if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);B.add(juntaG(H),me);
 // ruedecilla que sube y baja la mecha
 B.add(cyl(.0011,.0110,.0400,.0003,12,{cell:.01}),M.ste,mul(MX(0,.0118,0),AXX)).add(lathe([[0,.0392],[.0074,.0392],[.0079,.0397],[.0079,.0406],[.0074,.0411],[0,.0411]],.0003,48,{mod:KN(30,.03),r0:.0078}),M.nik,mul(MX(0,.0118,0),AXX));
 B.pop();B.pop();}
{// chimenea: tubo de vidrio cortado en bisel, con una muesca para el eje de la ruedecilla y otra para que entre el aire
 const R=.0242,y0=HB+.0093,yT=b=>HB+.0570+.0310*(Math.cos(b)*.5+.5),mu=[[0,.115,.0170],[1.95,.165,.0150]],X=[];for(let i=0;i<=80;i++)X.push(i/80*2*Math.PI-1);for(const [c,w] of mu)X.push(c-w,c-w+1e-4,c+w-1e-4,c+w);X.sort((a,b)=>a-b);
 const hay=b=>{for(const [c,w,h] of mu)if(Math.abs(b-c)<w-5e-5)return h;return 0},P=[],N=[],I=[],U=[];X.forEach((b,i)=>{const c=Math.cos(b),s=Math.sin(b);for(const y of[y0+hay(b),yT(b)]){P.push(R*c,y,R*s);N.push(c,0,s);U.push(b,y)}if(i){const a=2*i-2;I.push(a,a+1,a+2,a+1,a+3,a+2)}});
 const g=geo(P,N,I,U),pon=q=>{q.position.set(XBQ,0,ZC);return q};pon(wetMesh(GM,g,VMB({a:.010,e:.62,p:1.8}),0));pon(wetMesh(GM,g,VLL({a:.018,e:.86,p:1.6,k:1.2}),14));
 // cantos pulidos: arriba, abajo y en las muescas
 const L=[],br=(p,n,cl)=>L.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>V3(...q)),!!cl),n,.00075,5,!!cl));{const p=[];for(let i=0;i<72;i++){const b=i/72*2*Math.PI;p.push([R*Math.cos(b),yT(b),R*Math.sin(b)])}br(p,96,1)}
 for(const [a,b] of[[.13,1.77],[2.13,2*Math.PI-.13]]){const p=[];for(let i=0;i<=30;i++){const t=a+(b-a)*i/30;p.push([R*Math.cos(t),y0+.0007,R*Math.sin(t)])}br(p,40)}for(const [c,w,h] of mu){const e=b=>[R*Math.cos(b),0,R*Math.sin(b)],q=(b,y)=>{const v=e(b);v[1]=y;return v};br([q(c-w,y0+.0005),q(c-w,y0+h*.6),q(c-w,y0+h),q(c,y0+h+.0002),q(c+w,y0+h),q(c+w,y0+h*.6),q(c+w,y0+.0005)],22)}
 pon(wetMesh(GM,juntaG(L),GLV({a:.30,e:.95,p:.9,k:1.5,col:'#cfdcd9'}),15))}
/* ----- hollín de otras veces: sobre el extremo caliente del tubo, por fuera, y motas en la chimenea. uHO: 1; con el aire a la vista se aclara, para que se vea dentro ----- */
const uHO={value:1};{const hol=(f,side)=>conU(wetMat({side,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:WVS,uniforms:{uGc:{value:V3()},tN:{value:NOISE},uHO},
  fragmentShader:'varying vec3 vW,vL,vN;uniform vec3 uGc;uniform sampler2D tN;uniform float uHO;void main(){float a=0.;vec3 k=vec3(0.);'+f+'if(a<.004)discard;a*=uHO;vec3 N=normalize(vN);vec3 lf=uFC-vW;float d=length(lf);k*=.80+.55*max(N.y,0.);k+=vec3(.50,.20,.06)*uFL*exp(-d/.022)*(.35+.65*max(dot(N,lf)/d,0.));gl_FragColor=vec4(k*a,a);}'}),{uFL,uFC},'uniform float uFL;uniform vec3 uFC;');
 // en el tubo: x, a lo largo; t, alrededor (0, arriba)
 const ft='float x=vL.x*1000.,t=atan(vL.z,vL.y),b=.5-.5*cos(t);vec2 q=vec2(x/92.,t*.15915);float n=texture2D(tN,q).g,m=texture2D(tN,q*3.+.37).g,r=texture2D(tN,q*vec2(2.,2.)+.11).r;float g=smoothstep(106.,133.,x+(n-.5)*22.+(m-.5)*7.+b*6.)*(1.-smoothstep(145.,160.,x+(n-.5)*20.+(m-.5)*6.-b*2.));'+
  // lo que ha saltado o se ha llevado un paño, y lo que quema la llama justo encima de ella
  'float w=smoothstep(.59,.625,m*.75+n*.25+(r-.5)*.16)*smoothstep(.30,.70,b),y=length(vec2((x-144.)/10.,(3.1416-abs(t))*17./8.5));g*=1.-.86*w;g*=1.-.55*(1.-smoothstep(.45,1.25,y+.8*(m-.5)));a=min(pow(g,.78)*(.93+.35*(m-.5)+.10*(r-.5)),.95);k=mix(vec3(.36,.22,.11),vec3(.060,.048,.043),smoothstep(.12,.60,a));';
 const F=[[.0170,.1040],[.0170,.1440],[.0166,.1500],[.0150,.1560],[.0118,.1606],[.0070,.1634],[.0030,.1641]],x=XBO[1]-AX,G=juntaG([lathe(F.map(q=>[q[0]+.00006,q[1]+.00004]),.0030,48,{cell:.2,fs:2}).applyMatrix4(AXX)]),C=lathe([[.0057,.0156],[.0047,.0180],[.0039,.0205],[.0038,.0262]],.0012,24,{cell:.05}).applyMatrix4(MX(x,0,0)),fc='float h=(vL.y-.0156)/.0106,n=texture2D(tN,vec2(atan(vL.z,vL.x-'+x.toFixed(4)+')*.15915,h*.12)).g;a=clamp((1.-.80*h)*(.70+.7*n),0.,.93);k=mix(vec3(.36,.22,.11),vec3(.060,.048,.043),smoothstep(.12,.60,a));';
 const pon=(g,f,x0,o1,o2)=>[[THREE.BackSide,o1],[THREE.FrontSide,o2]].forEach(([l,o])=>{wetMesh(GM,g,hol(f,l),o).position.set(x0,AY,ZC)});pon(G,ft,AX,.6,8.6);pon(C,fc,AX,.6,8.6);
 // en la chimenea: motas en la parte alta y una banda a media altura
 const R=.0243,V=[],N=[],I=[],yT=b=>HB+.0565+.0310*(Math.cos(b)*.5+.5);for(let i=0;i<=64;i++){const b=i/32*Math.PI,c=Math.cos(b),s=Math.sin(b);V.push(R*c,HB+.0300-AY,R*s,R*c,yT(b)-AY,R*s);N.push(c,0,s,c,0,s);if(i){const a=2*i-2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 pon(geo(V,N,I),'float t=atan(vL.z,vL.x),y=(vL.y+'+(AY-HB).toFixed(4)+')*1000.,c=.5+.5*cos(t),T=57.+31.*c;vec2 q=vec2(t*.15915,y/152.);float s=texture2D(tN,q*2.).r*.62+texture2D(tN,q*3.+.4).r*.38,u=texture2D(tN,q*2.+.2).g,z=pow(c,2.)*smoothstep(46.,74.,y)*(.6+.4*smoothstep(T-24.,T-4.,y)),v=(1.-smoothstep(.5,4.,abs(y-45.-6.*(u-.5))))*.80*(1.-.75*c);float e=max(z,v),h=.80-.24*e*(.75+.5*u);a=smoothstep(h,h+.05,s)*step(.04,e)*.88;k=vec3(.085,.068,.058);',XBQ,.2,14.5)}
/* ----- la llama: sale de la mecha, se abre bajo el tubo y lo lame. uT: su tiempo; uA: cuánto arde ----- */
const LLM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcColorFactor,uniforms:{uT:{value:0},uA:{value:1},tN:{value:NOISE}},vertexShader:'varying vec2 vP;void main(){vP=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.),u=modelViewMatrix*vec4(0.,1.,0.,0.);vec3 y=normalize(u.xyz),x=normalize(cross(y,vec3(0.,0.,1.)));c.xyz+=x*position.x+y*position.y;gl_Position=projectionMatrix*c;}',
 fragmentShader:`varying vec2 vP;uniform float uT,uA;uniform sampler2D tN;float ns(vec2 p){return texture2D(tN,p).r*.6+texture2D(tN,p*2.03+.37).r*.4;}
void main(){if(uA<.002)discard;vec2 p=vec2((vP.x-.5)*36.,vP.y*31.-2.5);float H=22.5*mix(.30,1.,uA),h=p.y/H,t=uT,hh=clamp(h,0.,1.2);
 // vaivén: despacio abajo, más arriba
 float s=(ns(vec2(h*.045-t*.36,.13))-.5)*9.*smoothstep(0.,1.,h)+(ns(vec2(h*.09-t*.80,.61))-.5)*3.6*hh,x=p.x-s,w=mix(6.4,5.6,smoothstep(0.,.30,h))+6.2*smoothstep(.35,1.02,h);
 float f=ns(vec2(p.x*.0075+.3,h*.060-t*.50)),e=1.-abs(x)/(w*(.90+.24*f)),b=smoothstep(0.,.42,e)*smoothstep(-.12,.06,h)*(1.-smoothstep(.95,1.06,h+.05*(1.-f)));
 // envoltura azulada, abajo y en los bordes; lengua anaranjada, que se mueve de un lado a otro
 float bor=smoothstep(.62,.06,e),az=b*(.34+.50*bor)*(1.-.62*smoothstep(.15,.90,h));
 float cx=3.0*sin(t*1.7+1.)+5.5*(ns(vec2(t*.21,.8))-.5),q=(x-cx*smoothstep(.05,.8,h))/(2.6+4.6*hh),l=exp(-q*q)*smoothstep(.04,.50,h+.22*(f-.5))*b*(.70+.55*f);
 vec3 c=vec3(.24,.27,.62)*az*.80+vec3(1.,.40,.06)*l*1.10+vec3(.98,.66,.26)*l*l*1.10+vec3(.42,.38,.26)*l*l*l*l;
 // donde toca el vidrio se aplasta contra él
 float k=smoothstep(.78,.96,h)*(1.-smoothstep(1.0,1.08,h))*smoothstep(13.5,4.,abs(p.x-s*.5));c+=vec3(1.,.44,.09)*k*.50*(.55+.7*f)*b;
 gl_FragColor=vec4(min(c*uA*1.10,vec3(1.)),1.);}`});
const LLG=new THREE.Mesh(new THREE.PlaneGeometry(.036,.031).translate(0,.0130,0),LLM);LLG.layers.set(6);LLG.renderOrder=7;LLG.frustumCulled=false;LLG.userData.noFit=LLG.userData.noFis=true;GM.add(LLG);LLG.position.set(XBQ,YME-.0015,ZC);

/* ================= medidor de par: la escala, en su pie, y el freno Prony ================= */
// Escala: arco de chapa blanca alrededor del volante. El freno se inclina hasta que el par de su pesa iguala al del rozamiento: M = 25·10⁻³ sen φ. Origen del grupo: el eje del volante, en la cara de delante de la escala
const GES=new THREE.Group(),BES=new Body(GES);GM.add(GES);const ZES=ZB-.0060;GES.position.set(AX,AY,ZC+ZES);
const ESM=mat('#eff2f4',.40,0,{cloud:.10,scr:.12,dust:.02,id:'epa',uniforms:uD,head:GLSL_NUM,frag:`if(vON.z>.7){vec2 p=vOP.xy*1000.;float r=length(p),th=atan(p.x,p.y),px=max(max(fwidth(p.x),fwidth(p.y)),1e-4),M=25.*sin(clamp(th,-.2,1.5708)),k=floor(M+.5),d=abs(th-asin(clamp(k/25.,0.,1.)))*r,g=1.-step(.5,abs(mod(k+2.5,5.)-2.5)),on=step(-.03,th)*step(k,25.5)*step(-.5,k);
 float t=clamp((mix(.17,.30,g)-d)/px+.5,0.,1.)*clamp((r-79.)/px+.5,0.,1.)*clamp((mix(88.6,92.8,g)-r)/px+.5,0.,1.)*on*clamp((3.1/px-1.6)/1.4,g,1.),n=0.;
 if(r>93.6&&r<102.6&&th>-.06){float j=floor(clamp(M/5.,0.,5.)+.5);for(int i=-1;i<=1;i++){float q=clamp(j+float(i),0.,5.),a=asin(q/5.);vec2 c=97.8*vec2(sin(a),cos(a));n=max(n,num(vec2((p.x-c.x)/4.6,(p.y-c.y)/4.6+.5),q*5.));}n*=clamp((4.6/px-3.)/3.,0.,1.);}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.017,.020),max(t,n));}`});
{const q=[],R1=103,R0=75.5;q.push(...redon([[-20,R0],[-37,R0],[-37,R1],[-20,R1]],3.5,4));for(let i=0;i<=44;i++){const a=i/44*Math.PI/2;q.push([R1*Math.sin(a),R1*Math.cos(a)])}q.push([R1,-15.5],[R0,-15.5]);for(let i=44;i>=0;i--){const a=i/44*Math.PI/2;q.push([R0*Math.sin(a),R0*Math.cos(a)])}
 const B=BES;B.add(sheet(q.reverse(),.0016,.0003),ESM,MX(0,0,-.0016));
 rotulo(B,.0320,.0200,13,(x,w,h)=>{x.fillStyle='#15171a';TXT(x,'MEDIDOR',w/2,8.6,4.7,'center',800);TXT(x,'DE PAR',w/2,14.6,4.7,'center',800)},'mpa',MX(-.0195,.0895,.0001));
 rotulo(B,.0240,.0070,16,(x,w,h)=>{x.fillStyle='#15171a';x.textAlign='left';const y=4.9;x.font='600 3.7px '+FONT;x.fillText('×10',3.1,y);const a=x.measureText('×10').width;x.font='600 2.5px '+FONT;x.fillText('−3',3.3+a,y-1.6);const b=x.measureText('−3').width;x.font='600 3.7px '+FONT;x.fillText('N·m',4.3+a+b,y)},'nme',MX(.0892,-.0072,.0001));B.done();
 // pie de chapa azul: frente, dos alas y la base, con dos pomos
 const P=MOT,x=AX+.0892,z=ZC+ZES;P.add(rbox(.0276,.0650,.0018,.0005,.008),ST.nav,MX(x,HB+.0343,z+.0010));for(const s of[-1,1])P.add(rbox(.0016,.0560,.0090,.0004,.008),ST.nav,MX(x+s*.0130,HB+.0298,z-.0043));P.add(rbox(.0880,.0018,.0220,.0006,.010),ST.nav,MX(x,HB+.0011,z+.0010));
 for(const s of[-1,1]){P.add(lathe([[0,.0020],[.0030,.0020],[.0030,.0038],[.0046,.0044],[.0048,.0096],[.0042,.0104],[0,.0104]],.0005,34,{mod:KN(18,.05),r0:.0046}),M.pla,MX(x+s*.0305,HB,z+.0010));tornC(P,TZ(x+s*.0088,HB+.0615,z+.0019),.0019,'cruz',M.nik,s+.4)}}
MOT.done();
/* ----- freno: pinza blanca de una pieza, abierta hasta el agujero de abajo; un tornillo la cierra sobre el buje. Origen: el eje, a media pinza; y, hacia la aguja ----- */
const GFR=new THREE.Group();GM.add(GFR);const FRE=new Body(GFR),YTO=.0156;
{const B=FRE,arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*DEG;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]}),q=[...redon([[-1.3,14],[-1.3,20.8],[-8.8,20.8],[-9.4,-12],[-4.1,-30.8],[4.1,-30.8],[9.4,-12],[8.8,20.8],[1.3,20.8],[1.3,14]],1.6,3),[1.3,5.80],...arc(0,0,5.94,77.3,-77.3,18),...arc(0,-23.3,3.9,70.5,-250.5,18),...arc(0,0,5.94,-102.7,-257.3,18)];
 B.add(sheet(q,.0100,.0007).translate(0,0,-.0050),BR.pla);
 // tornillo de lado a lado, con su cabeza y el manguito negro
 B.add(cyl(.0017,-.0402,.0345,.0003,14,{cell:.01}),BR.ace,mul(MX(0,YTO,0),AXX)).add(lathe([[0,.0325],[.0052,.0325],[.0056,.0330],[.0056,.0346],[.0052,.0351],[0,.0351]],.0003,36,{mod:KN(22,.04),r0:.0055}),BR.ace,mul(MX(0,YTO,0),AXX)).add(cyl(.0038,-.0292,-.0090,.0008,24),BR.neg,mul(MX(0,YTO,0),AXX));
 // pesa de aluminio con su ranura, y la varilla que la lleva
 {const s=[],R=14.5,g=1.25,a0=Math.asin(g/R)/DEG;s.push(...arc(0,0,R,-90+a0,270-a0,52),[-g,-9],...arc(0,-0,0.001,0,0,0).slice(1),[-g,5],[g,5]);B.add(crease(sheet(s,.0138,.0006),40),BR.alu,mul(MX(0,-.0564,0,Math.PI/2),MX(0,0,-.0138)))}
 B.add(cyl(.0017,-.0590,-.0300,.0003,14,{cell:.01}),BR.ace).add(cyl(.0034,-.0422,-.0392,.0004,6),BR.ace).add(cyl(.0034,-.0594,-.0566,.0004,6),BR.ace);
 // aguja: horquilla de alambre de acero
 const h=[[.0046,.0190,0],[.0046,.0250,0],[.0041,.0440,-.0012],[.0029,.0700,-.0038],[.0019,.0900,-.0045],[.0010,.0975,-.0045]];B.add(tube([...h.map(p=>[-p[0],p[1],p[2]]),[0,.0988,-.0045],...h.slice().reverse()],.00050,72,7),BR.hil);B.done()}
const GTU=new THREE.Group();GFR.add(GTU);GTU.position.set(-.0322,YTO,0);const TUE=new Body(GTU);TUE.add(lathe([[0,-.0014],[.0054,-.0014],[.0058,-.0009],[.0058,.0009],[.0054,.0014],[.0036,.0014],[.0036,.0030],[0,.0030]],.0003,40,{mod:KN(22,.05),r0:.0057}),BR.ace,AXX);TUE.done();
// el freno, en sus dos sitios: 0, tendido en la placa; 1, en el buje, inclinado φ
const TUM=(()=>{const t=Math.asin(.128),a=.16,Y=V3(-Math.cos(a)*Math.cos(t),-Math.sin(t),Math.sin(a)*Math.cos(t)),Z=V3(0,-1,0).addScaledVector(Y,Y.y).normalize(),X=Y.clone().cross(Z);return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z))})(),PTU=V3(-.0420,HB+.0151-.0495*.128+.0004,.0700);
function ponFreno(k,phi=0){if(k){GFR.position.set(AX,AY,ZC+ZB);GFR.quaternion.identity();GFR.rotation.z=-phi}else{GFR.position.copy(PTU);GFR.quaternion.copy(TUM)}}

/* ================= medidor de presión, volumen, giro y temperatura ================= */
// Origen: el borde de abajo del frente, en el centro, sobre la mesa. pX(u), pY(v): de la posición en el frente (0 a 1, desde arriba a la izquierda) a metros
const GV=new THREE.Group();SC.add(GV);const PV={W:.2250,H:.2360,D:.1700,y0:.0060,w:.2090,h:.2180},pX=u=>(u-.5)*PV.w,pY=v=>PV.y0+(PV.H-PV.h)/2+PV.h*(1-v),FIL_=[.180,.380,.5725];
const rojo7=(punto)=>new Disp(560,190,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d0708');g.addColorStop(1,'#120405');x.fillStyle=g;x.fillRect(0,0,w,h);const k=2.32,W=seg7W(s)*k,X=w-W-26,Y=(h-52*k)/2;seg7Text(x,X,Y,s,k,'rgba(255,60,24,0)','rgba(255,56,30,.075)');x.shadowColor='#ff2a10';x.shadowBlur=13;seg7Text(x,X,Y,s,k,'#ff5a26','rgba(0,0,0,0)');x.shadowBlur=0}),DN=rojo7(),DT1=rojo7(),DT2=rojo7();
const PVN={B:new Body(GV),d:[]};
{const B=PVN.B,{W,H,D,y0,w,h}=PV,P=(u,v,z=-.0022)=>MX(pX(u),pY(v),z);
 B.add(rbox(W-.0010,H-.0010,D-.0110,.0050,.018,2),ST.nac,MX(0,y0+H/2,-(D+.0110)/2));
 {const o=redon([[-W/2,-H/2+.02],[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2],[-W/2,-H/2+.02]].map(q=>q.map(v=>v*1000)),6,4),a=new THREE.Path();a.moveTo(-w/2,-h/2);a.lineTo(-w/2,h/2);a.lineTo(w/2,h/2);a.lineTo(w/2,-h/2);a.closePath();B.add(sheet(o,.0110,.0010,[a]),ST.nac,MX(0,y0+H/2,-.0110))}
 B.add(rbox(w+.002,h+.002,.0024,.0004,.012),ST.fre,MX(0,y0+H/2,-.0034));
 for(const s of[-1,1])for(const z of[-.022,-D+.024])B.add(cyl(.0090,-y0+.0001,.0010,.0010,24),M.gom,MX(s*(W/2-.022),y0,z));
 FIL_.forEach((v,i)=>{B.add(rbox(.0980,.0382,.0014,.0005,.010),ST.tur,P(.375,v,-.0018)).add(rbox(.0930,.0332,.0012,.0003,.012),ST.ven,P(.375,v,-.0014))});
 for(const [u,v] of[[.082,.782],[.448,.782],[.572,.782]])B.add(lathe([[.0078,0],[.0078,.0012],[.0068,.0014]],.0004,26,{fs:2}),M.gry,mul(P(u,v),AZ)).add(lathe([[.0066,0],[.0066,.0058],[.0058,.0066],[0,.0062]],.0009,26,{fs:3}),ST.tec,mul(P(u,v),AZ));
 ledAt(B,P(.122,.352,-.0020),LEDO,.0017);ledAt(B,P(.122,.428,-.0020),LEDO,.0017);
 // hembrillas de los termopares, toma del sensor y salidas al osciloscopio
 for(const u of[.205,.325])B.add(rbox(.0140,.0185,.0016,.0006,.008),M.pla,P(u,.9225,-.0016));
 B.add(ring(.0062,.0092,0,.0024,.0005,32),M.nik,mul(P(.565,.920),AZ)).add(cyl(.0062,0,.0006,.0001,28),M.pla,mul(P(.565,.920),AZ));for(const u of[.800,.915])bncAt(B,P(u,.920));
 rotulo(B,w-.004,.1330,8,(x,a,b)=>{const X=u=>a/2+pX(u)*1000,Y=v=>v*218-2;x.fillStyle='#20242a';TXT(x,'MEDIDOR  p-V-n-T',X(.055),Y(.062),6.0,'left',700);TXT(x,'n',X(.085),Y(.190),6.6,'center',600);
  const T=(t,s,u,v)=>{x.font='600 6.4px '+FONT;x.textAlign='left';const k=x.measureText(t).width;x.fillText(t,X(u),Y(v));x.font='600 3.9px '+FONT;x.fillText(s,X(u)+k-.2,Y(v)+1.3)};T('T','1',.058,.366);x.font='600 6.4px '+FONT;x.textAlign='left';x.fillText('ΔT',X(.040),Y(.442));T('T','2',.066,.586);
  x.font='600 17px '+FONT;x.textAlign='left';x.fillText('min',X(.632),Y(.208));const k=x.measureText('min').width;x.font='600 8.6px '+FONT;x.fillText('−1',X(.632)+k+.6,Y(.158));x.font='600 17px '+FONT;x.fillText('°C',X(.632),Y(.408));x.fillText('°C',X(.632),Y(.600))},'pv1',MX(0,y0+H/2+h/2-.0020-.0665,-.00205));
 rotulo(B,w-.004,.0720,9,(x,a,b)=>{const X=u=>a/2+pX(u)*1000,Y=v=>(v-.672)*218;x.fillStyle='#8fccd0';for(const [u,e,v,g] of[[.140,.390,.850,.985],[.735,.980,.850,.985]]){x.beginPath();x.roundRect(X(u),Y(v),X(e)-X(u),Y(g)-Y(v),1.4);x.fill()}
  x.fillStyle=x.strokeStyle='#20242a';TXT(x,'Pantalla',X(.082),Y(.735),3.7,'center',600);TXT(x,'Calibrado',X(.510),Y(.722),3.7,'center',600);const S=(t,s,X0,Y0,f)=>{x.font='600 '+f+'px '+FONT;x.textAlign='left';const k=x.measureText(t).width;x.fillText(t,X0,Y0);x.font='600 '+f*.62+'px '+FONT;x.fillText(s,X0+k-.1,Y0+f*.2)};
  x.lineWidth=.34;const pul=(X0,Y0,d)=>{x.beginPath();x.moveTo(X0,Y0);x.lineTo(X0+1,Y0);x.lineTo(X0+1,Y0-d);x.lineTo(X0+3.1,Y0-d);x.lineTo(X0+3.1,Y0);x.lineTo(X0+4.1,Y0);x.stroke()};pul(X(.132),Y(.778),2.7);S('T','1',X(.160),Y(.778),3.6);pul(X(.132),Y(.803),1.4);S('ΔT','',X(.160),Y(.803),3.6);
  TXT(x,'ΔT',X(.448),Y(.830),3.5,'center',600);TXT(x,'V',X(.572),Y(.830),3.5,'center',600);S('T','1',X(.192),Y(.874),3.6);S('T','2',X(.312),Y(.874),3.6);TXT(x,'p-V-n',X(.565),Y(.868),3.8,'center',600);TXT(x,'Osciloscopio',X(.8575),Y(.842),3.5,'center',600);TXT(x,'p',X(.800),Y(.876),3.9,'center',700);TXT(x,'V',X(.915),Y(.876),3.9,'center',700)},'pv2',MX(0,pY(.672)-.0360,-.00205));
 // tapa: rejillas y asa
 const yt=y0+H;for(const z of[-.042,-.136])ranurasAt(B,.1500,.0260,6,(x,a,b)=>ranuras(x,a,b,1,1,19,1,2.3,18),'pvt',MX(0,yt-.00050+.00018,z,-Math.PI/2));
 B.add(rbox(.1420,.0010,.0300,.0004,.02),M.blk2,MX(0,yt-.0003,-.0890)).add(rbox(.1240,.0052,.0170,.0020,.010,3),ST.nac,MX(0,yt+.0026,-.0890));for(const s of[-1,1])B.add(rbox(.0170,.0040,.0260,.0014,.010),ST.nac,MX(s*.0630,yt+.0014,-.0890));
 B.push(MX(0,y0,0));for(const s of[-1,1])lateralPH(B,s,W-.0010,H,D);B.pop();
 // clavijas puestas: termopares, sensor y coaxiales
 for(const u of[.205,.325])B.add(rbox(.0100,.0148,.0210,.0012,.006,2),ST.vco,P(u,.9225,.0100)).add(rbox(.0104,.0152,.0016,.0004,.008),M.bra,P(u,.9225,.0022)).add(cyl(.0024,.0205,.0262,.0004,14),ST.vco,mul(P(u,.9225,0),AZ));
 B.add(lathe([[0,.0020],[.0076,.0020],[.0080,.0030],[.0080,.0230],[.0070,.0246],[.0052,.0262],[.0040,.0370],[0,.0370]],.0007,28),M.pla,mul(P(.565,.920),AZ));for(let i=0;i<3;i++)B.add(ring(.0078,.0084,.0080+i*.0044,.0104+i*.0044,.0004,28),M.pla,mul(P(.565,.920),AZ));for(const u of[.800,.915])bncPlug(B,P(u,.920));
 B.push(MX(0,y0,0));espaldaPH(B,W-.001,H-.001,D,.0600,.0520,['Medidor p-V-n-T','230 V ~  50/60 Hz','Fusible  T 0,5 A','20 VA'],'pvb');B.pop();B.done();
 [DN,DT1,DT2].forEach((d,i)=>{const q=dispMesh(GV,.0922,.0326,dispMat(d.t),P(.375,FIL_[i],-.00065));q.userData.noFit=true;PVN.d.push(q)})}
// pilotos de lo que enseña la pantalla de en medio
const PIL=[0,1].map(i=>{const q=new THREE.Mesh(new THREE.CircleGeometry(.0015,16),new THREE.MeshBasicMaterial({color:'#ff7a34',toneMapped:false}));q.position.set(pX(.122),pY(i?.428:.352),-.00055);q.userData.noFit=true;GV.add(q);return q});

/* ================= osciloscopio digital de dos canales ================= */
// Medidas tomadas de la foto: X, Y, en mm desde la esquina de arriba a la izquierda del frente. Origen del grupo: el borde de abajo del frente, en el centro, sobre la mesa; se apoya en sus patas de delante, echado hacia atrás
const GO=new THREE.Group();SC.add(GO);const OD={W:.3010,H:.1410,D:.0700,t:.20,y0:.0070+.0700*Math.sin(.20)},MOS=mul(MX(0,OD.y0,0),MX(0,0,0,-OD.t)),oP=(X,Y,z=0)=>MX((X-150.5)/1000,(141-Y)/1000,z),OSI_={B:new Body(GO)};
const OMA=[[222.5,17.3,7.4],[218.9,45.2,7.2],[283.5,45.2,8.4],[218.9,71.7,7.2],[250.9,71.7,7.2],[283.5,73.1,8.0],[218.8,123.9,8.0],[249.9,123.9,8.0]],OTE=[['Utility',249.8,12,'r'],['Autoset',269.2,12,'r'],['Run/Stop',286.9,12,'v'],['Measure',249.8,25.5,'r'],['Acquire',269.2,25.5,'r'],['Cursor',286.7,25.5,'r'],['HOR',247.6,45.2,'o'],['Math',231.6,86.2,'o'],['CH1',216,100.3,'a'],['CH2',246.7,100.3,'z'],['Menu',277.9,92.2,'o'],['Force',277.4,107.4,'o'],['Copy',277.2,122.5,'c']],OCO=[277.2,122.5],OBC=[[133.7,125.8],[167.6,125.8]],OUS=[71.3,126.2];
{const B=OSI_.B,{W,H,D}=OD,g=ST.osc,ext=(pts,t,b,ho,m)=>B.add(sheet(pts,t,b,ho),m,MX(0,0,-t)),R=(x0,y0,x1,y1,r)=>redon([[(x0+x1)/2,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0],[(x0+x1)/2,y0]],r,4),ag=(x0,y0,x1,y1,r)=>{const p=new THREE.Path(),q=R(x0,y0,x1,y1,r).slice(0,-1).reverse();q.forEach((v,i)=>i?p.lineTo(mm(v[0]),mm(v[1])):p.moveTo(mm(v[0]),mm(v[1])));p.closePath();return p},c=(X,Y)=>[X-150.5,141-Y];
 B.push(MOS);
 // marco del frente, con el hueco de la pantalla; caja detrás
 const [ax,ay]=c(9.5,109.5),[bx,by]=c(172,15.5);ext(R(-150.5,0,150.5,141,11).slice(0,-1),.0220,.0030,[ag(ax,ay,bx,by,4)],g);B.add(rbox(W-.0060,H-.0060,D-.0240,.0080,.020,3),g,MX(0,H/2,-(D+.0200)/2));
 // embocadura inclinada hasta el cristal
 {const a=[ax,bx,ay,by].map(mm),b=[c(12.6,0)[0],c(169,0)[0],c(0,106.6)[1],c(0,18.6)[1]].map(mm),za=-.0006,zb=-.0052,V=[],N=[],I=[],U=[],q=(p1,p2,p3,p4)=>{const o=V.length/3,n=V3(...p2).sub(V3(...p1)).cross(V3(...p4).sub(V3(...p1))).normalize();for(const p of[p1,p2,p3,p4]){V.push(...p);N.push(n.x,n.y,n.z);U.push(0,0)}I.push(o,o+1,o+2,o,o+2,o+3)},A=(i,j,k)=>k?[a[i],a[2+j],za]:[b[i],b[2+j],zb];q(A(0,0,1),A(1,0,1),A(1,0,0),A(0,0,0));q(A(1,0,1),A(1,1,1),A(1,1,0),A(1,0,0));q(A(1,1,1),A(0,1,1),A(0,1,0),A(1,1,0));q(A(0,1,1),A(0,0,1),A(0,0,0),A(0,1,0));B.add(geo(V,N,I,U),g)}
 B.add(rbox(.1590,.0905,.0020,.0004,.02),ST.ven,mul(oP(90.8,62.6,-.0062)));
 // panel de mandos, algo más alto que el marco
 {const p=[[199.9,4],[205,1.6],[290,1.6],[296,7],[296,112],[293,120],[285,123],[279,139.4],[202,139.4],[199.9,137],[199.9,4]].map(q=>c(...q)).reverse();B.add(sheet(redon(p,1.6,3).slice(0,-1),.0016,.0005),ST.osp,MX(0,0,-.0004))}
 const z=.0012,Q=(X,Y,h=0)=>oP(X,Y,z+h);
 for(const [X,Y,r] of OMA){const k=r/1000,m=mul(Q(X,Y),AZ);B.add(lathe([[0,0],[k+.0006,0],[k+.0004,.0030],[k-.0002,.0040],[k-.0010,.0122],[k-.0018,.0132],[k*.50,.0132],[k*.42,.0124],[0,.0118]],.0008,26,{mod:KN(13,.022),r0:k,fs:1}),ST.osk,m);for(let i=0;i<3;i++)B.add(new THREE.RingGeometry(k*.56,k*.80,7,1,i*2.0944+.35,1.40),ST.osa,Q(X,Y,.01328))}
 const TM={r:[.0118,.0064,ST.tec],v:[.0118,.0064,ST.tma],o:[.0126,.0066,ST.tec],a:[.0126,.0066,ST.tam],z:[.0126,.0066,ST.taz],c:[.0126,.0066,ST.tco]};for(const [,X,Y,k] of OTE){const [w,h,mt]=TM[k];B.add(rbox(w,h,.0040,k==='r'||k==='v'?.0012:.0030,.020,2),mt,Q(X,Y,.0008))}
 for(const y of[33.7,47.9,62.2,76.8,90.8])B.add(rbox(.0104,.0062,.0044,.0010,.020,1),ST.tel,oP(188.6,y,.0006));
 // abajo: encendido, puerto USB con la memoria puesta y entradas
 B.add(rbox(.0168,.0086,.0036,.0034,.006,3),ST.osk,oP(26.3,128.4,.0010)).add(rbox(.0146,.0066,.0022,.0004,.01),M.nik,oP(...OUS,-.0002)).add(rbox(.0120,.0045,.0016,.0002,.01),M.blk2,oP(...OUS,.0004));
 B.add(rbox(.0120,.0044,.0120,.0004,.01),M.nik,oP(...OUS,.0062)).add(rbox(.0166,.0078,.0300,.0022,.008,3),M.pla,oP(...OUS,.0262)).add(rbox(.0168,.0020,.0030,.0006,.01),M.red,oP(...OUS,.0400));
 for(const [X,Y] of OBC){B.add(ring(.0082,.0112,-.0010,.0014,.0008,40),g,mul(oP(X,Y),AZ)).add(cyl(.0083,-.001,.0002,.0001,32),M.blk2,mul(oP(X,Y),AZ));bncAt(B,oP(X,Y,.0001));bncPlug(B,oP(X,Y,.0001))}
 for(const s of[-1,1])B.add(tube([[292.2+s*1.4,133.4],[292.2+s*1.4,131]].map(q=>[(q[0]-150.5)/1000,(141-q[1])/1000,.0004]).concat([[(292.2+s*1.4-150.5)/1000,(141-131)/1000,.0052],[(292.2+s*1.4-150.5)/1000,(141-134.4)/1000,.0052]]),.0006,14,6),M.nik);
 // lo impreso: en el panel y, a la altura de su cara, en las teclas
 rotulo(B,.0980,.1380,9,(x,w,h)=>{const X=v=>v-198.5,Y=v=>v-1.5,T=(t,a,b,f=2.9,al='center',g=700)=>TXT(x,t,X(a),Y(b),f,al,g),li=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.stroke()},ro=(p)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath();x.fill()};
  x.strokeStyle='#4a5260';x.lineWidth=.26;x.fillStyle='#5a6579';
  li([[228.5,32.9],[225.8,31],[204,31],[203.4,31.6],[203.4,55.2],[232.6,55.2],[236.4,52.3],[261.3,52.3],[264.6,55.7],[293.5,55.7],[293.5,30.4],[268.8,30.4],[266,32.9]]);ro([[234.8,33.2],[236.8,30.6],[258.4,30.6],[260.2,33.2],[258.4,35],[236.8,35]]);
  li([[236,55],[233.4,57],[203.2,57],[202.8,107.8],[210.2,113.4],[210.2,115.6]]);li([[259.8,58],[258.9,107.8],[251.6,113.4],[251.6,115.6]]);ro([[235.6,55.9],[238,53.8],[260.2,53.8],[260.2,58],[238,58]]);ro([[202.8,105],[210.2,109.6],[210.2,113.2],[202.8,108.4]]);ro([[258.9,105],[251.6,109.6],[251.6,113.2],[258.9,108.4]]);
  li([[271,60.4],[268.6,60.4],[263.5,60.4],[262.6,108.4],[266.8,113],[289,113],[293,108.4],[293.5,60]]);ro([[271.6,59.2],[274.2,57],[293.5,57],[293.5,61.2],[274.2,61.2]]);
  x.fillStyle='#e9ebee';T('Horizontal',247.5,33.9,2.7);T('Vertical',249.4,57,2.7);T('Trigger',283.6,60.2,2.7);x.fillStyle='#22262c';T('Multipurpose',220.4,6.0,3.2);T('Position',216.4,35.6,3.0);T('Scale',280.8,34.2,3.0);T('Position',229.8,62.2,3.0);T('Scale',231.6,109.6,3.0);T('CH1',215.4,112.2,2.8);T('CH2',246.2,112.4,2.8);T('S',268.2,53.3,2.6);T('nS',289.6,53.3,2.6);for(const a of[205.4,235.8])T('V',a,130.2,2.6);for(const a of[230.4,261.4])T('mV',a,130.2,2.4);T('5V',282.6,130.4,2.3);x.lineWidth=.3;li([[231.6,66],[231.6,79]]);li([[231.6,92.6],[231.6,106]]);li([[279.6,134.6],[280.8,134.6],[280.8,132.4],[282.6,132.4],[282.6,134.6],[283.8,134.6]]);
  x.lineWidth=2.2;for(const [a,b,co] of[[218.8,123.9,'#d9b81f'],[249.9,123.9,'#3f93e0'],[283.5,45.2,'#5a6579']]){x.strokeStyle=co;x.beginPath();x.arc(X(a),Y(b),10.2,Math.PI*.98,Math.PI*1.86);x.stroke()}},'osp',oP(247.5,70.5,z+.00012));
 rotulo(B,.0980,.1300,10,(x,w,h)=>{const X=v=>v-198.5,Y=v=>v-5;x.fillStyle='#1b1e22';for(const [t,a,b] of OTE)TXT(x,t,X(a),Y(b)+.95,t.length>6?2.35:t.length>4?2.6:3.0,'center',700)},'ost',oP(247.5,70,z+.0029));
 rotulo(B,.1960,.0290,8,(x,w,h)=>{const X=v=>v-3,Y=v=>v-111;x.fillStyle=x.strokeStyle='#22262c';x.lineWidth=.32;TXT(x,'OSCILOSCOPIO DIGITAL',X(13.6),Y(116.6),3.0,'left',700);TXT(x,'2 canales  25 MHz',X(56),Y(116.6),2.7,'left',600);TXT(x,'CH1',X(116.4),Y(119.4),3.5,'center',700);TXT(x,'CH2',X(184.6),Y(119.4),3.5,'center',700);TXT(x,'1 MΩ, 20 pF',X(112.6),Y(127.6),2.7,'center',600);TXT(x,'≤ 300 Vrms',X(112.6),Y(132),2.7,'center',600);TXT(x,'400 V',X(187),Y(126.6),2.6,'center',600);TXT(x,'CAT II',X(187),Y(130.4),2.6,'center',600);x.beginPath();x.moveTo(X(113),Y(120.6));x.lineTo(X(120),Y(120.6));x.moveTo(X(181),Y(120.6));x.lineTo(X(188),Y(120.6));x.stroke();
  // símbolo del USB
  const u=X(52),v=Y(126.6);x.beginPath();x.moveTo(u,v);x.lineTo(u+7,v);x.moveTo(u+1.8,v);x.lineTo(u+3.2,v-1.5);x.lineTo(u+4.6,v-1.5);x.moveTo(u+2.6,v);x.lineTo(u+4,v+1.5);x.lineTo(u+5,v+1.5);x.stroke();x.beginPath();x.arc(u,v,.7,0,7);x.fill()},'osb',oP(101,125.5,.00016));
 rotulo(B,.0120,.0070,14,(x,w,h)=>{x.strokeStyle='#5b6168';x.lineWidth=.42;x.beginPath();x.arc(w/2,h/2+.2,2,-Math.PI/2+.6,Math.PI*1.5-.6);x.moveTo(w/2,h/2-2.4);x.lineTo(w/2,h/2);x.stroke()},'oso',oP(26.3,128.4,.0030));
 // líneas de las teclas laterales a la pantalla
 rotulo(B,.0110,.0640,8,(x,w,h)=>{x.strokeStyle='#8b8f94';x.lineWidth=.3;for(const y of[33.7,47.9,62.2,76.8,90.8]){x.beginPath();x.moveTo(0,y-30);x.lineTo(w,y-30);x.stroke()}},'osl',oP(177.8,62,.00016));
 for(const s of[-1,1])ranurasAt(B,.1100,.0300,6,(x,a,b)=>ranuras(x,a,b,1,1,20,1,2,21),'osv',mul(MX(s*.072,H-.0030+.00016,-.0420),MX(0,0,0,-Math.PI/2)));
 // patas: las de delante, desplegadas; detrás, tacos de goma
 for(const s of[-1,1]){B.add(cyl(.0060,-.0040,.0034,.0008,20),M.gom,MX(s*.118,.0030,-D+.0075))}
 B.push(MX(0,0,-D+.0010,0,Math.PI));B.add(rbox(W-.030,H-.030,.0016,.0008,.02),g,MX(0,H/2,.0004));placaC(B,.0620,.0360,['Osciloscopio digital','100-240 V ~  50/60 Hz','2 canales · 25 MHz','15 VA'],'osz',MX(.060,H*.60,.0014));ranurasAt(B,.0900,.0500,6,(x,a,b)=>ranuras(x,a,b,1,2,15,1,2.2,17),'osw',MX(-.055,H*.62,.00138));B.pop();B.pop();
 for(const s of[-1,1]){const a=V3(s*.112,.0060,-.0125).applyMatrix4(MOS),L=a.y-.0002;B.add(rbox(.0330,L,.0070,.0018,.01,2),g,MX(a.x,L/2+.0002,a.z)).add(rbox(.0320,.0016,.0076,.0006,.01),M.gom,MX(a.x,.0009,a.z))}
 B.done()}
// la pantalla se dibuja en c.js; aquí, su sitio
const OSW_=.1560,OSH_=.0874,MPA=mul(MOS,oP(90.8,62.6,-.0050));

/* ================= cables ================= */
// S: apaisado; T: vertical, para el móvil. e, motor; v, medidor; o, osciloscopio: [x, z]
const LAY={S:{e:[-.0120,.0850],v:[-.1640,-.0950],o:[.1170,-.1000]},T:{e:[0,.1350],v:[0,-.1850],o:[0,-.0450]}},CAB={};
for(const k of['S','T']){const L=LAY[k],B=new Body(SC),E=(x,y,z)=>[L.e[0]+x,y,L.e[1]+z],VV=(u,v,z)=>[L.v[0]+pX(u),pY(v),L.v[1]+z],OO=(i,z)=>{const p=V3(0,0,z).applyMatrix4(mul(MOS,oP(...OBC[i])));return [L.o[0]+p.x,p.y,L.o[1]+p.z]},r=.0024,rt=.0021,S=k==='S';
 // termopares: el cable verde llega en el aire hasta el mango de latón, y de él sale el hilo fino que entra en el tubo
 const mango=(P,d)=>{const D=V3(...d).normalize(),m=new THREE.Matrix4().compose(V3(...P),new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),D),V3(1,1,1));B.add(lathe([[0,0],[.0007,0],[.0012,.0030],[.0021,.0044],[.0023,.0060],[.0021,.0072],[.0024,.0082],[.0027,.0300],[.0030,.0310],[.0030,.0345],[.0022,.0352],[0,.0352]],.0003,20,{cell:.005}),M.bra,m);for(let i=0;i<4;i++)B.add(ring(.0018,.0025,.0046+i*.0010,.0051+i*.0010,.0001,18),M.bra,m);const q=V3(...P).addScaledVector(D,.0345),n=V3(...P).addScaledVector(D,.0560);return [[q.x,q.y,q.z],[n.x,n.y,n.z]]},
  hilo=(x,P,d)=>{const a=E(x,YBO,ZC),D=V3(...d).normalize(),h=V3(...P).addScaledVector(D,-.0120);B.add(tube([a,[a[0],a[1]+.0060,a[2]],[a[0]+(P[0]-a[0])*.20,a[1]+.0165,a[2]+(P[2]-a[2])*.20],[a[0]+(P[0]-a[0])*.55,(a[1]+P[1])/2+.0125,a[2]+(P[2]-a[2])*.60],[h.x,h.y,h.z],P],.00028,46,5),ST.hil)};
 const c1=XBO[1],c2=XBO[0],d1=[.84,.52,-.12],d2=S?[-.42,.62,-.66]:[-.80,.58,-.16],P1=E(c1+.0330,YBO+.0170,ZC-.0030),P2=S?E(c2-.0130,YBO+.0190,ZC-.0190):E(c2-.0480,YBO+.0300,ZC-.0120);
 hilo(c1,P1,d1);hilo(c2,P2,d2);const h1=mango(P1,d1),h2=mango(P2,d2),t1=VV(.205,.9225,.0258),t2=VV(.325,.9225,.0258);
 if(S){cableAt(B,[t1,[t1[0],t1[1]-.0030,t1[2]+.0140],[t1[0]+.006,.0100,t1[2]+.0290],[t1[0]+.022,rt,L.e[1]-.1185],[t1[0]+.060,rt,L.e[1]-.1182],[-.060,rt,L.e[1]-.1180],[.060,rt,L.e[1]-.1180],[.118,rt,L.e[1]-.1176],[.1580,.0040,L.e[1]-.1140],[.1640,.0420,L.e[1]-.0940],[.1610,.0980,L.e[1]-.0660],[.1430,.1530,L.e[1]-.0400],[h1[1][0]+.010,h1[1][1]+.0040,h1[1][2]-.0020],h1[1],h1[0]],ST.ver,rt,{s:.016});
  cableAt(B,[t2,[t2[0],t2[1]-.0040,t2[2]+.0130],[t2[0]+.004,.0110,t2[2]+.0260],[t2[0]+.020,rt,L.e[1]-.1236],[t2[0]+.052,rt,L.e[1]-.1230],[-.098,rt,L.e[1]-.1226],[-.0755,.0060,L.e[1]-.1205],[-.0692,.0300,L.e[1]-.1190],[-.0664,.0600,L.e[1]-.1130],[-.0650,.1050,L.e[1]-.0980],[-.0640,.1500,L.e[1]-.0800],[h2[1][0]-.0050,h2[1][1]+.0060,h2[1][2]-.0080],h2[1],h2[0]],ST.ver,rt,{s:.014})}
 else{cableAt(B,[t1,[t1[0]-.001,t1[1]-.0070,t1[2]+.0110],[t1[0]-.014,rt+.004,-.1420],[-.100,rt,-.1405],[-.150,rt,-.1370],[-.1690,rt,-.1180],[-.1690,rt,-.0700],[-.1690,rt,-.0200],[-.1600,rt,.0060],[-.1300,rt,.0170],[-.080,rt,.0186],[.040,rt,.0186],[.116,rt,.0188],[.1520,.0050,.0180],[.1680,.0440,.0290],[.1670,.1000,.0560],[.1510,.1580,.0850],[h1[1][0]+.010,h1[1][1]+.0040,h1[1][2]-.0020],h1[1],h1[0]],ST.ver,rt,{s:.014});
  cableAt(B,[t2,[t2[0],t2[1]-.0070,t2[2]+.0120],[t2[0]-.012,rt+.004,-.1365],[-.090,rt,-.1345],[-.146,rt,-.1310],[-.1630,rt,-.1130],[-.1630,rt,-.0650],[-.1632,.0060,-.0320],[-.1642,.0300,-.0020],[-.1650,.1000,.0380],[-.1480,.1680,.0740],[h2[1][0]-.0100,h2[1][1]+.0040,h2[1][2]-.0030],h2[1],h2[0]],ST.ver,rt,{s:.014})}
 // sensor: sale de su espalda y llega a la toma p-V-n
 {const z0=ZC-.0191-.0490,a=E(AX-.0005,HB+.0300,z0),b=VV(.565,.920,.0350);B.add(lathe([[0,0],[.0052,0],[.0052,.0040],[.0036,.0110],[0,.0110]],.0005,20),M.pla,mul(MX(a[0],a[1],a[2]+.0004,0,Math.PI),AZ));
  cableAt(B,S?[[a[0],a[1],a[2]-.0095],[a[0]-.001,a[1]-.0060,a[2]-.0220],[a[0]-.005,.0400,L.e[1]-.1170],[a[0]-.014,.0170,L.e[1]-.1260],[a[0]-.030,r+.0010,L.e[1]-.1345],[b[0]+.014,r+.0050,L.e[1]-.1310],[b[0]+.001,.0200,b[2]+.0170],b]:[[a[0],a[1],a[2]-.0095],[a[0]-.0010,a[1]-.0040,a[2]-.0190],[a[0]-.0050,.0480,.0190],[a[0]-.0130,.0250,.0120],[a[0]-.0300,.0080,.0070],[-.1300,r+.0006,.0020],[-.1530,r+.0002,-.0200],[-.1570,r+.0002,-.0700],[-.1540,r+.0002,-.1080],[-.1200,r+.0002,-.1265],[-.0400,r+.0002,-.1275],[b[0]-.008,r+.0050,-.1290],[b[0],.0180,b[2]+.0110],b],M.cab,r+.0002,{s:.014})}
 // coaxiales: p, al canal 2; V, al canal 1
 [[.800,1],[.915,0]].forEach(([u,i],j)=>{const a=VV(u,.920,.0378),b=OO(i,.0380),zl=S?L.e[1]-(j?.1358:.1282):0;
  cableAt(B,S?[a,[a[0],a[1]-.0050,a[2]+.0110],[a[0]+.006,r+.0060,zl-.004],[a[0]+.026,r,zl],[(a[0]+b[0])/2,r,zl+.001],[b[0]-.030,r,zl],[b[0]-.008,r+.0050,zl-.0010],[b[0],b[1]-.0060,b[2]+.0110],b]:[a,[a[0]+.001,a[1]-.0070,a[2]+.0090],[a[0]+.012,r+.0040,j?-.1350:-.1290],[.120,r,j?-.1335:-.1275],[j?.1620:.1555,r,j?-.1130:-.1080],[j?.1632:.1570,r,-.0600],[j?.1620:.1555,r,j?-.0100:-.0140],[j?.1450:.1360,r,j?.0085:.0040],[j?.080:.080,r,j?.0125:.0068],[b[0]+.016,r+.0005,j?.0125:.0068],[b[0]+.002,r+.0070,j?.0090:.0055],[b[0],b[1]-.0070,b[2]+.0090],b],M.cab,r,{s:.012})});
 // cables de red, hasta las tomas del mueble
 redM(B,MX(L.v[0]-.0600,PV.y0+.0520,L.v[1]-PV.D-.0004,0,Math.PI),S?[[-.2180,-.3350],[-.1950,-.3850]]:[]);redM(B,mul(MX(L.o[0],0,L.o[1]),MOS,MX(.1180,.0420,-OD.D-.0002,0,Math.PI)),S?[[.2250,-.2500],[.1500,-.3400],[.0200,-.3800],[-.0750,-.3880]]:[[.1380,-.1900,.0060],[.1500,-.2600],[.1350,-.3500],[.0300,-.3840],[-.0750,-.3900]],.0030,1);
 B.done();CAB[k]={B}}
enchufeM(2);
