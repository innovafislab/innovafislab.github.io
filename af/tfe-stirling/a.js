/* ================= materiales de esta práctica ================= */
const ST={
 nav:mat('#23253f',.46,.0,{grain:.000095,gs:.0050,cloud:.16,scr:.16,wear:.22,wcol:'#5c6276',dust:.018,envMapIntensity:.62,id:'nav'}), // chapa esmaltada azul marino, de grano fino
 nac:mat('#23253f',.48,.0,{grain:.000050,gs:.0070,cloud:.18,scr:.18,wear:.25,wcol:'#5d6688',dust:.02,envMapIntensity:.66,id:'nac'}), // caja del medidor y del sensor
 pla:mat('#d9dcdd',.42,.10,{grain:.000014,gs:.016,cloud:.18,scr:.22,id:'spl'}),                                 // frente gris claro del sensor
 fre:mat('#eceff1',.44,0,{grain:.000012,gs:.016,cloud:.14,scr:.18,dust:.03,id:'pfr'}),                           // frente blanco del medidor
 tur:mat('#2f8f9c',.40,0,{cloud:.12,id:'tur'}),
 ven:mat('#120607',.12,0,{id:'pve',scr:.12}),
 tec:mat('#a9aaa8',.48,0,{cloud:.15,scr:.12,id:'tec'}),
 ver:mat('#1f8a35',.40,0,{grain:.00001,gs:.02,cloud:.15,scr:.12,id:'cve'}),vco:mat('#14532c',.44,0,{cloud:.15,id:'vco'}), // termopares: cable y conector
 hil:mat('#a29d95',.30,.90,{id:'htp'}),
 pvc:mat('#b8b298',.20,0,{grain:.000006,gs:.02,cloud:.15,id:'pvc',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(.42,1.06,smoothstep(.10,.75,c))*(1.-.26*smoothstep(.88,.99,c));}'}),
 // aluminio mecanizado: satinado, con la veta fina de la fresa
 // aluminio fresado: la veta fina de la fresa estira los reflejos a través de ella, así que cada cara lleva sus bandas claras y oscuras
 alu:(T=>mat('#b9bbbd',.27,.95,{cloud:.12,scr:.16,dust:.012,id:'alf',vhead:T.vhead,vert:'vAx=normalMatrix*vec3(0.,1.,0.);vRd=normalMatrix*vec3(0.,0.,1.);',head:T.head,rad:T.rad.replace('length(vOP.xz)','vOP.z'),after:T.after,frag:'{vec3 n=abs(normalize(vON));vec2 u=n.y>.6?vOP.xz:n.x>.6?vOP.zy:vOP.xy;float w=clamp((.0007/max(length(fwidth(vOP)),1e-7)-.3)/1.4,0.,1.),v=texture2D(tN,vec2(u.x*3.1,u.y*150.)).a-.5,k=texture2D(tN,vec2(u.x*1.7+.4,u.y*61.)).a-.5;diffuseColor.rgb*=(1.+(v*.16+k*.10)*w)*(.94+.12*tz(9.,.3).g);roughnessFactor+=v*.10*w;}'}))(TORN(.16,.24))};
// el vidrio transparente toma poco color de lo que lo rodea. fl: luz de la llama que recogen el tubo y la chimenea
const uFL={value:1},uFC={value:V3()},NEU='o=mix(vec3(dot(o,vec3(.30,.59,.11))),o,.16)*vec3(1.005,1.,.975);r=mix(vec3(dot(r,vec3(.30,.59,.11))),r,.22);',GLV=o=>{const m=glassMat(o),a='float t=sqrt(1.-F2);',b=m.fragmentShader;m.fragmentShader=o.solid?b.replace(/\}$/,'gl_FragColor.rgb=mix(vec3(dot(gl_FragColor.rgb,vec3(.30,.59,.11))),gl_FragColor.rgb,.25);}'):b.replace(a,(o.frag||NEU)+a);if(m.fragmentShader===b)console.warn('vidrio: glassMat ha cambiado');return m},VMZ=(o={})=>GLV(Object.assign({a:.016,e:.86,p:1.6,k:1.2},o)),VMB=(o={})=>GLV(Object.assign({a:.010,e:.62,p:1.9,k:.8,side:THREE.BackSide},o)),VID=(par,g,n,o)=>{wetMesh(par,g,VMB(o),n-1);return wetMesh(par,g,VMZ(o),n)};
const conU=(m,u,f)=>{Object.assign(m.uniforms,u);m.fragmentShader=m.fragmentShader.replace('uniform vec3 uGc;','uniform vec3 uGc;'+f);return m};
// el vidrio, cerca de la llama, lleva su luz por las paredes: un filo anaranjado en los cantos que la miran
const LLV=NEU+'{vec3 lf=uFC-vW;float d=length(lf);float g=uFL*exp(-d/.030)*(.02+1.15*q)*smoothstep(-.4,.6,dot(N,lf)/d*sign(dot(vN,N)));r+=vec3(1.,.40,.10)*g*.95;}',LLR='{vec3 lf=uFC-vW;float d=length(lf);float g=uFL*exp(-d/.030)*(.02+1.15*(1.-c)*(1.-c))*smoothstep(-.4,.6,dot(N,lf)/d);re+=vec3(1.,.40,.10)*g*.95;}',VLL=(o={})=>conU(VMZ(Object.assign({},o,{frag:LLV})),{uFL,uFC},'uniform float uFL;uniform vec3 uFC;');
const TZ=(x,y,z)=>mul(MX(x,y,z),AZ),TX=(x,y,z)=>mul(MX(x,y,z),AXX); // coloca un torneado con su eje hacia el visitante (z) o hacia la derecha (x)
// la luz de la llama sobre las piezas que la rodean
const LLA={head:'uniform vec3 uFC;uniform float uFL;',uniforms:{uFL,uFC},frag:'{vec3 lf=uFC-vWP,nw=inverseTransformDirection(normal,viewMatrix);float d2=dot(lf,lf);IR.rgb+=uFL*vec3(1.,.40,.11)*max(0.,dot(nw,lf)/sqrt(d2))*.0016/(d2+.00012);}'};
function copiaST(m,h,o){const q=m.userData.o,k=Object.assign({},q,o);if(q.frag&&o.frag)k.frag=q.frag+o.frag;return mat(h,m.roughness,m.metalness,k)}
ST.cro=mat('#e2e3e4',.075,.97,{cloud:.12,scr:.25,dust:.02,id:'crl',head:LLA.head,uniforms:LLA.uniforms,frag:LLA.frag,rad:'{vec3 R=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix),d=uFC-vWP;float t=max(dot(d,R),0.);vec3 e=d-R*t;e.y*=.42;radiance+=uFL*vec3(5.2,2.1,.55)*exp(-dot(e,e)/.000030);}'});
ST.nal=copiaST(ST.nav,'#25273f',Object.assign({id:'nal'},LLA));
//@@FILE afi.js
//@@FILE vid.js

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
const GM=new THREE.Group();SC.add(GM);const MOT=new Body(GM),HB=.0335,AX=-.0760,AY=HB+.0765,ZC=-.0180,CR=.0122,LW=.0413,LD=.0300,ZB=.0545; // CR: radio de la muñequilla; LW, LD: bielas; ZB: plano del freno
// chapa doblada: P, perfil [z, y] (m); e, grueso
const redon=(P,r,n=5)=>{const o=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la*.49,lc*.49),p=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],q=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];for(let j=0;j<=n;j++){const t=j/n,u=1-t;o.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]])}}o.push(P[P.length-1]);return o};
function chapaX(Q,x0,x1,e,nx,cell){const P=[Q[0]];for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/cell));for(let j=1;j<=n;j++)P.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}const m=P.length,N=P.map((_,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]}),V=[],W=[],I=[],U=[];
 const cara=(s,k)=>{const o=V.length/3,h=s>0?0:-e;for(let i=0;i<m;i++)for(let j=0;j<=k;j++){const x=x0+(x1-x0)*j/k;V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(0,s*N[i][1],s*N[i][0]);U.push(x,i*.01)}for(let i=0;i<m-1;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+1,c=a+k+1,d=c+1;s>0?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}};cara(1,nx);cara(-1,Math.max(2,Math.round(nx/6)));
 for(const s of[-1,1]){const o=V.length/3,x=s<0?x0:x1;for(let i=0;i<m;i++)for(const h of[0,-e]){V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(s,0,0);U.push(x,i*.01)}for(let i=0;i<m-1;i++){const a=o+2*i;s>0?I.push(a,a+2,a+1,a+1,a+2,a+3):I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 for(const i of[0,m-1]){const o=V.length/3,t=i?-1:1,T=[N[i][1]*t,-N[i][0]*t];for(const x of[x0,x1])for(const h of[0,-e]){V.push(x,P[i][1]+h*N[i][1],P[i][0]+h*N[i][0]);W.push(0,-T[0]*0-Math.abs(1),0);U.push(x,0)}i?I.push(o,o+2,o+1,o+1,o+2,o+3):I.push(o,o+1,o+2,o+1,o+3,o+2)}return geo(V,W,I,U)}
// La placa mide 290 mm por 207 mm y, con sus pies, 33,5 mm de alto (datos del fabricante y fotos del laboratorio). Tiene un hueco en U, abierto por la derecha y con el fondo más bajo: ahí se apoya el mechero. XU, RU: centro y radio de su parte redonda; YU: el fondo; ZPA, ZPB: los bordes de detrás y de delante
const XPA=-.1570,XPB=.1330,ZPA=-.1015,ZPB=.1055,XU=.0640,RU=.0368,YU=HB-.0165;
{const e=.0018,f=redon([[ZPB-.0190,.0045],[ZPB,.0045],[ZPB-.0022,HB],[ZC+RU,HB]],.0042),t=redon([[ZC-RU,HB],[ZPA+.0010,HB],[ZPA,.0045],[ZPA+.0190,.0045]],.0036),xa=XU-RU,ch=(Q,a,b,n)=>MOT.add(chapaX(Q,a,b,e,n,.0078),ST.nal);ch([...f,...t],XPA,xa,24);ch(f,xa,XPB,16);ch(t,xa,XPB,16);
 const T=Array.from({length:13},(_,j)=>j/12*Math.PI/2),V=[],N=[],I=[],U=[],pt=(x,y,z,a,b,c)=>{V.push(x,y,z);N.push(a,b,c);U.push(x,z)};
 // las dos esquinas que quedan entre la parte redonda y la placa; la última fila se mete un poco por debajo
 for(const g of[1,-1]){const o=V.length/3,m=6;for(const a of T)for(let k=0;k<=m;k++){const z0=RU*Math.sin(a),z=k<m?z0+(RU-z0)*k/5:RU+.0010;pt(XU-RU*Math.cos(a),HB-(k<m?0:.00008),ZC+g*z,0,1,0)}for(let j=0;j<12;j++)for(let k=0;k<m;k++){const a=o+j*(m+1)+k,b=a+m+1;g>0?I.push(a,a+1,b,b,a+1,b+1):I.push(a,b,a+1,b,b+1,a+1)}}
 // pared, por dentro y por fuera, y fondo
 const W=[];for(let i=0;i<=7;i++)W.push([XPB+(XU-XPB)*i/7,-RU,0,1]);for(let i=1;i<24;i++){const a=Math.PI*i/24;W.push([XU-RU*Math.sin(a),-RU*Math.cos(a),Math.sin(a),Math.cos(a)])}for(let i=0;i<=7;i++)W.push([XU+(XPB-XU)*i/7,RU,0,-1]);
 for(const g of[1,-1]){const o=V.length/3,d=g>0?0:.0014;W.forEach(([x,z,nx,nz])=>{for(let k=0;k<=4;k++)pt(x-nx*d,HB-.0010+(YU-.0014-HB+.0010)*k/4,ZC+z-nz*d,g*nx,0,g*nz)});for(let i=0;i<W.length-1;i++)for(let k=0;k<4;k++){const a=o+5*i+k,b=a+5;g>0?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}}
 {const o=V.length/3,X=[...T.map(a=>[XU-RU*Math.cos(a),RU*Math.sin(a)]),...Array.from({length:8},(_,i)=>[XU+(XPB-XU)*(i+1)/8,RU])];X.forEach(([x,b])=>{for(let k=0;k<=10;k++)pt(x,YU,ZC-b+2*b*k/10,0,1,0)});for(let i=0;i<X.length-1;i++)for(let k=0;k<10;k++){const a=o+11*i+k,b=a+11;I.push(a,a+1,b,b,a+1,b+1)}}
 MOT.add(geo(V,N,I,U),ST.nal).add(new THREE.TubeGeometry(new Path3(W.map(q=>[q[0],HB-.0009,ZC+q[1]*.99])),80,.0009,5,false),ST.nal).add(rbox(.0014,.0015,2*RU,.0003,.012),ST.nal,MX(XPB-.0007,YU-.0008,ZC))}
for(const x of[XPA+.0170,XPB-.0170])for(const z of[ZPB-.0110,ZPA+.0110])MOT.add(cyl(.0058,.0001,.0047,.0008,22),M.gom,MX(x,0,z)); // pies de goma, uno en cada esquina
rotulo(MOT,.0520,.0150,12,(x,w,h)=>{x.fillStyle='rgba(236,238,242,.92)';TXT(x,'MOTOR DE STIRLING',.5,5.2,4.6,'left',800);TXT(x,'Motor de aire caliente',.5,10.6,3.7,'left',600)},'mst',MX(XPA+.0370,HB+.0001,ZPB-.0178,-Math.PI/2));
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
 for(const x of[-1,1])for(const y of[-1,1])tornR(B,TZ(AX+x*.0170,AY+y*.0170,ZC+.0207),.0023,x*.7+y*1.9);
 // aletas del extremo frío y brida que sujeta el tubo de vidrio
 B.add(cyl(.0095,.0200,.0340,.0004,30,{cell:.006}),M.ano,TX(AX,AY,ZC));for(const x of[.0232,.0270,.0308])B.add(rbox(.0015,.0410,.0410,.0003,.008),al,MX(AX+x,AY,ZC));B.add(rbox(.0062,.0410,.0410,.0004,.008),al,MX(AX+.0361,AY,ZC)).add(rbox(.0044,.0410,.0410,.0004,.008),al,MX(AX+.0421,AY,ZC));
 B.add(cyl(.0120,.0389,.0402,.0002,30),M.gom,TX(AX,AY,ZC)).add(ring(.0162,.0190,.0441,.0456,.0004,44),M.gom,TX(AX,AY,ZC));
 for(const y of[-1,1])for(const z of[-1,1]){const Y=AY+y*.0176,Z=ZC+z*.0176;B.add(cyl(.00160,.0204,.0441,.0002,14,{cell:.006}),BR.ace,TX(AX,Y,Z)).add(ring(.0012,.0031,.0441,.0446,.0001,26),M_ARA,TX(AX,Y,Z)).add(ring(.0012,.0026,.0446,.0452,.0001,24),BR.osc,TX(AX,Y,Z));tornC(B,TX(AX+.0452,Y,Z),.00265,'cruz',BR.ace,y*1.3+z*.8)}
 // toma de presión: boquilla de latón, con sus dientes, y manguera hasta el sensor (vid.js)
 B.add(lathe([[0,HB+.0078],[.0031,HB+.0078],[.0031,HB+.0106],[.0026,HB+.0112],[.0016,HB+.0114],[.0016,HB+.0130],[.0019,HB+.0132],[.0015,HB+.0156],[.0019,HB+.0158],[.0015,HB+.0182],[.0018,HB+.0184],[.0013,HB+.0208],[0,HB+.0209]],.00016,30,{cell:.0016}),BR.lad,MX(AX-.0245,0,ZC+.0005));
 // sensor de presión, volumen y giro: caja azul con el frente gris, detrás
 const zs=ZC-.0191;B.add(rbox(.0420,.0980,.0018,.0006,.012),ST.pla,MX(AX-.0005,HB+.0571,zs-.0009)).add(rbox(.0400,.0960,.0470,.0016,.012),ST.nac,MX(AX-.0005,HB+.0571,zs-.0253));
 rotulo(B,.0100,.0340,14,(x,w,h)=>{x.fillStyle='#22262b';x.save();x.translate(w/2+1.4,h-1);x.rotate(-Math.PI/2);TXT(x,'SENSOR p-V-n',0,0,3.6,'left',700);x.restore()},'sen',MX(AX-.0160,HB+.0830,zs+.0001));
 for(const y of[.0150,.1000])tornC(B,TZ(AX-.0180,HB+y,zs+.0002),.0016,'cruz',M.nik,y*70);
 B.add(lathe([[0,0],[.0036,0],[.0036,.0014],[.0030,.0020],[.0016,.0022],[.0016,.0058],[.0012,.0062],[0,.0062]],.0002,26,{cell:.002}),BR.lad,mul(MX(AX-.0140,HB+.0380,zs,0,-.10),AZ))}
{const X=AX,Y=HB,Z=ZC,P=[[-24.5,11.3,.5],[-24.6,15,.5],[-25.2,20,.6],[-24.6,25,.6],[-22.6,29.4,0],[-20,33,-2.2],[-17.5,35.8,-6],[-15.3,37.5,-10.6],[-14.3,38,-14.4],[-14,38,-17.2]].map(q=>[X+q[0]/1000,Y+q[1]/1000,Z+q[2]/1000]);const m=tuboM(.0028,.0018,{n:1.53,ab:[18,34,125],ve:95,lu:[.93,.91,.80],L:.03,k:1.1,den:'float den(vec3 P,float r){return (smoothstep(0.,.004,.215-vS)+smoothstep(0.,.004,vS-.905))*smoothstep(.00185,.00170,r);}'}),I=new THREE.Matrix4(),v=V3();
 // Mirada desde su lado, pasa por delante del cilindro de trabajo; desde los demás, por detrás. Los tubos no guardan su distancia, así que está dos veces, para dibujarla antes o después que él, y en cada vista se usa una
 for(const s of[-1,1]){const g=tuboT(P,.0028,110,24);wetMesh(GM,g,m,s>0?7.5:6).onBeforeRender=(r,e,c)=>{v.setFromMatrixPosition(c.matrixWorld).applyMatrix4(I.copy(GM.matrixWorld).invert());g.setDrawRange(0,((X-v.x)*.906+(Z-v.z)*.423>0)===s>0?Infinity:0)}}}
// lo que es de vidrio o metacrilato: cilindro de trabajo, conducto que lo une con el extremo frío (cada uno con su centro, para que se dibuje antes el que queda detrás; tr: por el centro se ven el aire de dentro y la manguera, cuando pasa por detrás) y tapa de la caja
wetMesh(GM,cilR(.0145,HB+.0149,AY-.0207,72),tuboM(.0145,.0127,{eje:[0,1,0],tr:[.38,.52],L:.05,k:1.25,y0:HB+.0148,uni:{uPY:GIR.uPY},den:`uniform float uPY[${KF+1}];float den(vec3 P,float r){float c=0.;for(int i=0;i<${KF};i++){float q=P.y-uPY[i],w=max(3e-4,abs(uPY[i+1]-uPY[i]));c+=clamp(q/w+.5,0.,1.)*clamp((.0300-q)/w+.5,0.,1.);}return c*${(1/8).toFixed(4)}*smoothstep(.0126,.0123,r);}`}),7).position.set(AX,0,ZC);
wetMesh(GM,cilR(.0042,HB+.0148,AY-.0206,40),tuboM(.0042,.0028,{eje:[0,1,0],tr:[.15,.27],L:.05,k:1.25,y0:HB+.0148}),7).position.set(AX+.0240,0,ZC);
wetMesh(GM,rbox(.0410,.0410,.0040,.0004,.05,1),GLV({a:.012,e:.50,p:2.0,k:.95,col:'#d5e2e6'}),8).position.set(AX,AY,ZC+.0186);edgeBox(GM,.0406,.0406,.0038,[AX,AY,ZC+.0186],GLV({a:.18,e:.95,p:.8,k:1.2,col:'#c3d3d8'}),.0009,7);

/* ----- lo que gira: disco del cigüeñal, buje y volante. Son de revolución, así que solo cambian el dibujo de sus agujeros y la marca del volante ----- */
// En este grupo el eje y es el del volante (hacia el visitante)
const GE=new THREE.Group();GM.add(GE);GE.position.set(AX,AY,ZC);GE.rotation.x=Math.PI/2;const EJE=new Body(GE),pLoc='vec2 gp=vec2(vOP.x,-vOP.z)*1000.;float gx=max(length(fwidth(gp))*.7,1e-3);';
const DISC=torneado('dis','#c9a368',.30,'vec3(.66,.55,.42)',{ani:.085,head:GLG,uniforms:{uGi:GIR.uGi},frag:`if(vON.y>.7){${pLoc}float a=gPin(gp,12.2,0.,2.7,gx),b=gPin(gp,11.1,2.83,1.9,gx),c=gPin(gp,11.1,-2.83,1.9,gx);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.51,.52),a);diffuseColor.rgb*=1.-.93*max(b,c);roughnessFactor=mix(roughnessFactor,.30,a);float s=gPin(gp,12.2,0.,3.1,gx)-a;diffuseColor.rgb*=1.-.75*clamp(s,0.,1.);}`}),
 BUJ=ACT('buj','#b1aea8',.25,.075,.56,1,{head:GLG,uniforms:{uGi:GIR.uGi},frag:`{float a=atan(-vOP.z,vOP.x),r=length(vOP.xz);if(r<.0023)diffuseColor.rgb*=mix(.30,.04,clamp((.0630-vOP.y)/.0060,0.,1.));if(abs(vON.y)<.5&&vOP.y>.041&&vOP.y<.0465){float w=fwidth(a)+1e-4,h=(vOP.y-.0438)*1000.,k=sqrt(max(0.,1.-h*h/2.1))*.22;float g=max(gCov(a-.6,k,w),gCov(a-2.69,k,w))*step(abs(h),1.45);diffuseColor.rgb*=1.-.92*g;}}`}),RBU=.00695;
EJE.add(lathe([[0,.0128],[.0168,.0128],[.0172,.0132],[.0172,.0156],[.0168,.0160],[0,.0160]],.0004,60,{cell:.004,fs:2}),DISC);
EJE.add(lathe([[0,.0208],[.0098,.0208],[.0102,.0212],[.0102,.0262],[.0097,.0266],[.0097,.0270],[.0102,.0274],[.0102,.0316],[.0098,.0320],[0,.0320]],.0003,56,{cell:.0030}),BR.alt);
EJE.add(lathe([[0,.0370],[.0098,.0370],[.0102,.0374],[.0102,.0398],[.0098,.0402],[RBU,.0402],[RBU,.0628],[RBU-.0004,.0632],[.0025,.0632],[.00215,.0629],[.00215,.0540],[0,.0540]],.00035,60,{cell:.0026,fs:2}),BUJ);EJE.done();
const RV=.0705;
//@@FILE vol.js
{const c=RV-.0020,ca=juntaG([lathe([[c,.0370],[.0060,.0370]],.0001,72,{cell:.2}),lathe([[.0060,.0320],[c,.0320]],.0001,72,{cell:.2})]),bo=lathe([[c,.0320],[RV-.0007,.0326],[RV,.0333],[RV,.0357],[RV-.0007,.0364],[c,.0370]],.0002,120,{cell:.2});
 // las caras apenas se ven; el canto, esmerilado fino, es lo que dibuja el disco
 wetMesh(GE,ca,VMB({a:.004,e:.10,p:3.2,k:.5,col:'#cfdde2'}),2);wetMesh(GE,bo,VMB({a:.34,e:.70,p:1.2,k:.20,col:'#b4b2bd'}),2);wetMesh(GE,ca,conU(GLV({a:.008,e:.18,p:3.2,k:1.0,col:'#d3e0e4',frag:VOC}),VOU,VOG),12);wetMesh(GE,bo,conU(GLV({a:.58,e:.90,p:1.15,k:.28,col:'#a3a1ac',frag:VOB}),VOU,VOG),13)}

/* ----- lo que va y viene: émbolo de latón, su biela y el desplazador de vidrio ----- */
const PH0=.0300,PB0=AY-CR-LW-.0080,PB1=PB0+2*CR; // alto del émbolo; altura de su base, en el punto más bajo y en el más alto
const GPI=new THREE.Group();GM.add(GPI);GPI.position.set(AX,0,ZC);const EMB=new Body(GPI),TOP_=TORN(.075),uP={uPY:GIR.uPY,uAl:GIR.uAl,uNC:GIR.uNC};
const PISM=mat('#d0a562',.27,.96,{id:'pis',transparent:true,nocast:true,uv:false,dust:0,vhead:TOP_.vhead,vert:TOP_.vert,rad:TOP_.rad,after:TOP_.after,head:TOP_.head+'uniform float uPY['+(KF+1)+'];',uniforms:{uPY:GIR.uPY},frag:`{float px=max(fwidth(vOP.y),1e-6),c=0.,g=0.;for(int i=0;i<${KF};i++){float q=vOP.y-uPY[i],w=max(px,abs(uPY[i+1]-uPY[i])),k=clamp(q/w+.5,0.,1.)*clamp((${PH0.toFixed(4)}-q)/w+.5,0.,1.);c+=k;g+=k*max(clamp(1.-abs(q-.0040)/max(.0006,w),0.,1.),clamp(1.-abs(q-.0070)/max(.0006,w),0.,1.))*min(1.,.0008/w);}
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
EMB.done();EMB.g.traverse(q=>{q.userData.noFis=true;q.frustumCulled=false;const k=q.isMesh&&q.material.userData.o?q.material.userData.o.id:'';if(k==='pib')q.userData.cjt=()=>{const y=GIR.uPY.value;let a=1e9,b=-1e9;for(let i=0;i<KF;i++){a=Math.min(a,y[i]);b=Math.max(b,y[i])}return [-.0125,a+.0045,-.0125,.0125,b+.0305,.0125]};if(k==='bie')q.userData.cjt=()=>{const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9];c[2]=-.0023;c[5]=.0023;for(let i=0;i<KF;i++){const A=GIR.uRA.value[i],B=GIR.uRB.value[i],l=Math.hypot(B.x-A.x,B.y-A.y)||1;for(const s of[-.0055,.0476]){const x=A.x+(B.x-A.x)/l*s,y=A.y+(B.y-A.y)/l*s;c[0]=Math.min(c[0],x-.0056);c[1]=Math.min(c[1],y-.0056);c[3]=Math.max(c[3],x+.0056);c[4]=Math.max(c[4],y+.0056)}}return c}});
// desplazador: cilindro de vidrio cerrado, con su vástago de acero. X del grupo: su extremo izquierdo
let DESP=null;const XD0=AX+.0590,LDS=.0870,RDS=.0147;const GDS=new THREE.Group();GM.add(GDS);GDS.position.set(XD0,AY,ZC);
const gTapa=(n)=>[lathe([[.0016,.0016],[.0040,.0004],[RDS-.0040,0],[RDS-.0008,.0012],[RDS,.0050]],.0008,n,{cell:.05}).applyMatrix4(AXX),lathe([[RDS,LDS-.0130],[RDS-.0010,LDS-.0075],[RDS-.0040,LDS-.0030],[.0062,LDS-.0006],[0,LDS]],.0016,n,{cell:.05}).applyMatrix4(AXX)];
{const g=juntaG([...gTapa(40),lathe([[RDS,.0050],[RDS,LDS-.0130]],.0001,40,{cell:.2}).applyMatrix4(AXX)]);DESP={g:[wetMesh(GDS,g,VMB({a:.014,e:.70,p:1.5,k:.8}),2),wetMesh(GDS,g,VMZ({a:.020,e:.86,p:1.45,k:1.2}),4)]};
 const B=new Body(GDS);B.add(cyl(.0014,-.0300,.0060,.0003,14,{cell:.02}),M.ste,AXX).add(cyl(.0030,-.0012,.0034,.0004,18),M.bra,AXX);B.done();DESP.v=B}
{// a su velocidad: un casco que ocupa todo su recorrido. En cada punto se ve tanto como el rato que ha estado allí el desplazador mientras dura la imagen (como el émbolo), y las dos tapas dejan un velo por donde pasan
 const m=conU(GLV({a:.014,e:.72,p:1.5,k:.95,side:THREE.DoubleSide,frag:NEU+`{float c=0.,d=0.;for(int i=0;i<${KF};i++){float x=vL.x-uDX[i]-(uDX[i+1]-uDX[i])*.5,w=max(6e-4,abs(uDX[i+1]-uDX[i])),y=x-${LDS.toFixed(4)};c+=clamp(x/w+.5,0.,1.)*clamp(.5-y/w,0.,1.);d+=(clamp((w*.5-abs(x))/4e-4+.5,0.,1.)+clamp((w*.5-abs(y))/4e-4+.5,0.,1.))/w;}c*=${(1/KF).toFixed(4)};d*=${(1/KF*.00034).toFixed(7)};o*=c;r*=c;a*=c;d=min(d,.30);o=o*(1.-d)+vec3(.80,.80,.785)*d;a=1.-(1.-a)*(1.-d);}`}),{uDX:GIR.uDX},'uniform float uDX['+(KF+1)+'];'),x0=AX+.0468,x1=AX+.0720+LDS, // el extremo derecho, redondeado como el del desplazador
 q=wetMesh(GM,lathe([[RDS,x0],[RDS,x1-.0130],[RDS-.0010,x1-.0075],[RDS-.0040,x1-.0030],[.0062,x1-.0006],[0,x1]],.0016,48,{cell:.2,fs:2}).applyMatrix4(AXX),m,4);q.position.set(0,AY,ZC);q.frustumCulled=false;DESP.m=[q];q.visible=false}

/* ----- tubo de vidrio con el extremo caliente redondeado, y sus dos bocas para los termopares ----- */
const XBO=[AX+.0520,AX+.1395],YBO=AY+.0264; // bocas: posición; altura de la que sale el hilo
{const F=[[.0170,.0444],[.0170,.1440],[.0166,.1500],[.0150,.1560],[.0118,.1606],[.0070,.1634],[0,.1642]],D=[[.0154,.0444],[.0154,.1440],[.0150,.1492],[.0134,.1546],[.0104,.1588],[.0060,.1615],[0,.1624]],cu=x=>lathe([[.0064,.0157],[.0050,.0174],[.0035,.0194],[.0030,.0211],[.0031,.0225],[.0037,.0233]],.0013,28,{cell:.05,fs:2}).applyMatrix4(MX(x-AX,0,0));
 const fu=lathe(F,.0030,56,{cell:.2,fs:2}).applyMatrix4(AXX),fp=lathe(F.slice(1),.0030,56,{cell:.2,fs:2}).applyMatrix4(AXX),de=lathe(D.slice(1),.0028,48,{cell:.2,fs:2}).applyMatrix4(AXX),S=juntaG([fu,...XBO.map(cu)]),S1=juntaG([fp,...XBO.map(cu)]),pon=q=>q.position.set(AX,AY,ZC);
 pon(wetMesh(GM,S,VMB({a:.008,e:.60,p:1.9}),1));pon(wetMesh(GM,de,GLV({a:.006,e:.50,p:2.6,k:.6}),5));pon(wetMesh(GM,S1,VLL({a:.014,e:.84,p:1.7,k:1.25}),9));pon(wetMesh(GM,cilR(.0170,.0444,.1440,72).applyMatrix4(AXX),tuboM(.0170,.0154,{eje:[1,0,0],tr:1,L:.07,k:1.25,uni:{uFL,uFC},den:'uniform float uFL;uniform vec3 uFC;',luz:LLR}),9));
 // tapones de latón mate, con su vástago dentro de la boca; el del extremo caliente está tostado
 XBO.forEach((x,i)=>{const q=i?BR.laq:BR.lat;MOT.add(cyl(.0013,AY+.0192,AY+.0236,.0003,16,{cell:.0014}),q,MX(x,0,ZC)).add(lathe([[0,AY+.0234],[.0034,AY+.0234],[.0038,AY+.0237],[.0038,AY+.0243],[.0036,AY+.0245],[.0038,AY+.0247],[.0038,AY+.0258],[.0034,AY+.0262],[.0010,AY+.0262],[.0008,YBO],[0,YBO]],.0002,44,{cell:.0016}),q,MX(x,0,ZC))})}

/* ================= mechero de alcohol, dentro de su chimenea ================= */
// Va en su propio grupo, porque se pesa y se enciende fuera del motor. Origen: el eje del mechero, a la altura de la mesa cuando está en su hueco de la placa. XBQ: dónde queda ese eje, en la placa; YBQ, YME: altura en la que se apoya y de la que sale la llama; YPB: lo que hay que restar a la altura de una superficie para posarlo en ella
const XBQ=AX+.1440,YBQ=HB+.0092,YME=YBQ+.0290,YPB=YU+.0001,GBQ=new THREE.Group(),GCH=new THREE.Group(),MEC=new Body(GBQ);SC.add(GBQ);GBQ.add(GCH); // GCH: la chimenea, que se levanta para encenderlo
acaMec();{const B=MEC,m=MX(0,0,0);B.push(m);
 B.add(lathe([[0,YU+.0001],[.0286,YU+.0001],[.0290,YU+.0006],[.0290,HB+.0084],[.0310,HB+.0086],[.0322,HB+.0092],[.0322,HB+.0104],[.0312,HB+.0109],[.0268,HB+.0109],[.0262,HB+.0092],[0,HB+.0092]],.0005,48,{cell:.006,fs:1}),BR.ple).add(ring(.0291,.0327,HB+.0083,HB+.0090,.0003,56),M.gom);
 B.push(MX(0,YBQ,0));B.add(lathe([[0,.0002],[.0156,.0002],[.0162,.0008],[.0156,.0018],[.0136,.0024],[.0124,.0034],[.0126,.0052],[.0131,.0078],[.0131,.0096],[.0120,.0106],[.0120,.0124],[.0131,.0134],[.0132,.0168],[.0128,.0186],[.0112,.0197],[0,.0197]],.0009,48,{cell:.0024,fs:2}),BR.crq);
 // capuchón de latón tostado, con la mecha plana entre dos láminas
 B.add(lathe([[.0116,.0177],[.0126,.0179],[.0129,.0184],[.0129,.0193],[.0126,.0196],[.0126,.0217],[.0121,.0229],[.0108,.0235],[.0060,.0237],[0,.0238]],.0006,60,{cell:.0014,fs:3}),BR.tos);
 for(const z of[-1,1])B.add(rbox(.0124,.0046,.0005,.0002,.0014),BR.lam,MX(0,.0246,z*.00235));for(const x of[-1,1])B.add(rbox(.0005,.0036,.0047,.0002,.0014),BR.lam,MX(x*.00600,.0241,0));
 // la mecha: cinta de algodón trenzado, carbonizada y deshilachada por arriba
 {const P=[],N=[],U=[],I=[],nx=44,L=[],hh=(x,z)=>.0283+.0007*Math.sin(x*900+z*400)+.0005*Math.sin(x*2300+1.7)-.0009*Math.pow(Math.abs(x)/.0055,4)-.0005*Math.pow(Math.abs(z)/.0016,2);
  // sección de la cinta, de un lado al otro por encima: [z, altura, o 0 si es la parte de arriba]
  const S=[[-1,.0232],[-1,.0245],[-1,.0258],[-1,0],[-.80,0],[-.50,0],[-.18,0],[.18,0],[.50,0],[.80,0],[1,0],[1,.0258],[1,.0245],[1,.0232]];
  for(let i=0;i<=nx;i++){const x=-.0055+.0110*i/nx,e=Math.min(1,Math.min(i,nx-i)/2.2),tr=1+.10*Math.sin(i*2.9);for(const [a,b] of S){const z=a*.0016*tr*(.55+.45*e),t=b?b:hh(x,z)-(a*a>.99?.0009:0)-(1-e)*.0012+(rnd()-.5)*.00060;P.push(x+(rnd()-.5)*.00022,t,z+(rnd()-.5)*.00022);U.push(i/nx,a)}}
  strip(nx,S.length,I);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();L.push(geo(P,[...g.attributes.normal.array],I,U));
  for(let i=0;i<34;i++){const x=(rnd()-.5)*.0104,z=(rnd()-.5)*.0028,l=.0005+.0007*rnd(),g=.00018+.00020*rnd(),k=new THREE.CylinderGeometry(g*.3,g,l,4,1,true).translate(0,l/2,0).applyMatrix4(MX(x,hh(x,z)-.0005,z,(rnd()-.5)*1.5,0,(rnd()-.5)*1.7));L.push(k)}B.add(juntaG(L),BR.mec)}
 // ruedecilla que sube y baja la mecha
 B.add(cyl(.0011,.0110,.0400,.0003,12,{cell:.01}),BR.lat,mul(MX(0,.0118,0),AXX)).add(lathe([[0,.0385],[.0066,.0385],[.0070,.0388],[.0074,.0388],[.0080,.0392],[.0080,.0407],[.0074,.0411],[.0070,.0411],[.0066,.0408],[0,.0408]],.0002,176,{mod:KN(44,.055),r0:.0078,cell:.0024}),BR.tue,mul(MX(0,.0118,0),AXX));
 B.pop();B.pop();B.done()}
const CHI=[]; // las mallas de la chimenea
{// chimenea: tubo de vidrio cortado en bisel, con una muesca para el eje de la ruedecilla y otra para que entre el aire
 const R=.0242,y0=HB+.0093,yT=b=>HB+.0570+.0310*(Math.cos(b)*.5+.5),mu=[[0,.115,.0170],[1.95,.165,.0150]],X=[];for(let i=0;i<=80;i++)X.push(i/80*2*Math.PI-1);for(const [c,w] of mu)X.push(c-w,c-w+1e-4,c+w-1e-4,c+w);X.sort((a,b)=>a-b);
 const hay=b=>{for(const [c,w,h] of mu)if(Math.abs(b-c)<w-5e-5)return h;return 0},P=[],N=[],I=[],U=[];X.forEach((b,i)=>{const c=Math.cos(b),s=Math.sin(b);for(const y of[y0+hay(b),yT(b)]){P.push(R*c,y,R*s);N.push(c,0,s);U.push(b,y)}if(i){const a=2*i-2;I.push(a,a+1,a+2,a+1,a+3,a+2)}});
 const g=geo(P,N,I,U),pon=q=>{CHI.push(q);return q};pon(wetMesh(GCH,g,VMB({a:.010,e:.62,p:1.8}),0));pon(wetMesh(GCH,g,tuboM(R,.0225,{eje:[0,1,0],tr:1,L:.06,k:1.25,uni:{uFL,uFC},den:'uniform float uFL;uniform vec3 uFC;',luz:LLR}),14));
 // cantos pulidos: arriba, abajo y en las muescas
 const L=[],br=(p,n,cl)=>L.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>V3(...q)),!!cl),n*2,.00058,8,!!cl));{const p=[];for(let i=0;i<72;i++){const b=i/72*2*Math.PI;p.push([R*Math.cos(b),yT(b),R*Math.sin(b)])}br(p,96,1)}
 for(const [a,b] of[[.13,1.77],[2.13,2*Math.PI-.13]]){const p=[];for(let i=0;i<=30;i++){const t=a+(b-a)*i/30;p.push([R*Math.cos(t),y0+.0007,R*Math.sin(t)])}br(p,40)}for(const [c,w,h] of mu){const e=b=>[R*Math.cos(b),0,R*Math.sin(b)],q=(b,y)=>{const v=e(b);v[1]=y;return v};br([q(c-w,y0+.0005),q(c-w,y0+h*.6),q(c-w,y0+h),q(c,y0+h+.0002),q(c+w,y0+h),q(c+w,y0+h*.6),q(c+w,y0+.0005)],22)}
 pon(wetMesh(GCH,juntaG(L),GLV({a:.16,e:.92,p:1.0,k:1.7,col:'#d8d6cc'}),15))}
/* ----- hollín de otras veces: sobre el extremo caliente del tubo, por fuera, y motas en la chimenea. uHO: 1; con el aire a la vista se aclara, para que se vea dentro ----- */
const uHO={value:1};{const hol=(f,side)=>conU(wetMat({side,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:WVS,uniforms:{uGc:{value:V3()},tN:{value:NOISE},uHO},
  fragmentShader:'varying vec3 vW,vL,vN;uniform vec3 uGc;uniform sampler2D tN;uniform float uHO;void main(){float a=0.;vec3 k=vec3(0.);'+f+'if(a<.004)discard;a*=uHO;vec3 N=normalize(vN);vec3 lf=uFC-vW;float d=length(lf);k*=.80+.55*max(N.y,0.);k+=vec3(.50,.20,.06)*uFL*exp(-d/.022)*(.35+.65*max(dot(N,lf)/d,0.));gl_FragColor=vec4(k*a,a);}'}),{uFL,uFC},'uniform float uFL;uniform vec3 uFC;');
 // en el tubo: x, a lo largo; t, alrededor (0, arriba)
 const ft='float x=vL.x*1000.,t=atan(vL.z,vL.y),b=.5-.5*cos(t);vec2 q=vec2(x/92.,t*.15915);float n=texture2D(tN,q).g,m=texture2D(tN,q*3.+.37).g,r=texture2D(tN,q*vec2(2.,2.)+.11).r;float g=smoothstep(106.,133.,x+(n-.5)*22.+(m-.5)*7.+b*6.)*(1.-smoothstep(145.,160.,x+(n-.5)*20.+(m-.5)*6.-b*2.));'+
  // lo que ha saltado o se ha llevado un paño, y lo que quema la llama justo encima de ella
  'float w=smoothstep(.59,.625,m*.75+n*.25+(r-.5)*.16)*smoothstep(.30,.70,b),y=length(vec2((x-144.)/10.,(3.1416-abs(t))*17./8.5));g*=1.-.95*w;g*=1.-.55*(1.-smoothstep(.45,1.25,y+.8*(m-.5)));a=min(pow(g,.80)*(.97+.35*(m-.5)+.10*(r-.5)),.97);k=mix(vec3(.30,.17,.075),vec3(.040,.032,.028),smoothstep(.20,.80,a));';
 const F=[[.0170,.1040],[.0170,.1440],[.0166,.1500],[.0150,.1560],[.0118,.1606],[.0070,.1634],[.0030,.1641]],x=XBO[1]-AX,G=juntaG([lathe(F.map(q=>[q[0]+.00006,q[1]+.00004]),.0030,48,{cell:.2,fs:2}).applyMatrix4(AXX)]),C=lathe([[.0065,.0157],[.0051,.0174],[.0036,.0194],[.0031,.0211],[.0032,.0225]],.0013,28,{cell:.05,fs:2}).applyMatrix4(MX(x,0,0)),fc='float h=(vL.y-.0156)/.0074,n=texture2D(tN,vec2(atan(vL.z,vL.x-'+x.toFixed(4)+')*.15915,h*.12)).g;a=clamp((1.-.80*h)*(.70+.7*n),0.,.93);k=mix(vec3(.36,.22,.11),vec3(.060,.048,.043),smoothstep(.12,.60,a));';
 const pon=(g,f,x0,o1,o2,p=GM,z=ZC)=>[[THREE.BackSide,o1],[THREE.FrontSide,o2]].forEach(([l,o])=>{wetMesh(p,g,hol(f,l),o).position.set(x0,AY,z)});pon(G,ft,AX,.6,9.4);pon(C,fc,AX,.6,9.4);
 // en la chimenea: motas en la parte alta y una banda a media altura
 const R=.0243,V=[],N=[],I=[],yT=b=>HB+.0565+.0310*(Math.cos(b)*.5+.5);for(let i=0;i<=64;i++){const b=i/32*Math.PI,c=Math.cos(b),s=Math.sin(b);V.push(R*c,HB+.0300-AY,R*s,R*c,yT(b)-AY,R*s);N.push(c,0,s,c,0,s);if(i){const a=2*i-2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
 pon(geo(V,N,I),'float t=atan(vL.z,vL.x),y=(vL.y+'+(AY-HB).toFixed(4)+')*1000.,c=.5+.5*cos(t),T=57.+31.*c;vec2 q=vec2(t*.15915,y/152.);float s=texture2D(tN,q*vec2(4.,5.6)).r*.60+texture2D(tN,q*vec2(7.,10.)+.4).r*.40,u=texture2D(tN,q*2.+.2).g,z=pow(c,1.4)*smoothstep(36.,66.,y+9.*(u-.5))*(.55+.45*smoothstep(T-26.,T-4.,y)),v=(1.-smoothstep(.3,3.8,abs(y-45.-6.*(u-.5))))*smoothstep(.40,.58,u)*1.05*(1.-.75*c);float e=max(z,v),h=.80-.285*e*(.72+.56*u),mo=smoothstep(h,h+.055,s)*step(.04,e);a=max(mo*(.62+.40*u),.17*z*(.35+1.3*u));k=mix(vec3(.24,.17,.11),vec3(.078,.060,.050),mo);',0,.2,14.5,GCH,0)}
/* ----- la llama: sale de la mecha, se abre bajo el tubo y lo lame. uT: su tiempo; uA: cuánto arde; uS: 1, bajo el tubo; 0, al aire, donde acaba en punta; uB: el soplo que la apaga, de 0 a 1, que viene de la izquierda y de delante, por donde el vidrio es más bajo: la tumba y la hace temblar ----- */
const LLM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{uT:{value:0},uA:{value:1},uS:{value:1},uB:{value:0},uZ:{value:1},tN:{value:NOISE}},vertexShader:'varying vec2 vP;uniform float uZ,uB,uT;void main(){vP=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 y=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),x=normalize(cross(y,vec3(0.,0.,1.)));c.xyz+=(x*position.x+y*position.y)*uZ;float h=clamp(position.y/.0225,0.,1.25);c.xyz+=(viewMatrix*vec4(.0150,-.0062,-.0080,0.)).xyz*pow(h,1.5)*uB*(.86+.20*sin(uT*47.-h*3.)+.13*sin(uT*83.+1.-h*5.));gl_Position=projectionMatrix*c;}',
 fragmentShader:`varying vec2 vP;uniform float uT,uA,uS,uB;uniform sampler2D tN;float ns(vec2 p){return texture2D(tN,p).r*.6+texture2D(tN,p*2.03+.37).r*.4;}
void main(){if(uA<.002)discard;vec2 p=vec2((vP.x-.5)*36.,vP.y*31.-2.5);float H=22.5*mix(.30,1.,uA),h=p.y/H,t=uT,hh=clamp(h,0.,1.2);
 // vaivén: despacio abajo, más arriba
 float s=(ns(vec2(h*.045-t*.36,.13))-.5)*7.*smoothstep(0.,1.,h)+(ns(vec2(h*.09-t*.80,.61))-.5)*3.2*hh+(ns(vec2(h*.16-t*2.6,.37))-.5)*9.*hh*uB,x=p.x-s,u=smoothstep(.50,1.02,h),w=mix(5.9*sqrt(max(0.,1.-.93*hh*hh))*(1.-.18*hh),mix(5.9,4.9,smoothstep(0.,.35,h))+8.2*u*u,uS);
 float f=ns(vec2(p.x*.0075+.3,h*.060-t*.50)),e=1.-abs(x)/(w*(.92+.24*f)),b=smoothstep(0.,.80,e)*smoothstep(-.14,.08,h)*(1.-smoothstep(.96,1.07,h+.05*(1.-f)));
 // abajo, violeta y casi transparente; hacia arriba, una lengua melocotón, sin borde, que se mueve de un lado a otro
 float vi=b*(.62-.44*smoothstep(.10,.80,h))+.30*smoothstep(0.,.22,e)*(1.-smoothstep(.22,.60,e))*smoothstep(-.12,.06,h)*(1.-smoothstep(.25,.85,h));
 float cx=2.4*sin(t*1.7+1.)+4.4*(ns(vec2(t*.21,.8))-.5),q=(x-cx*smoothstep(.05,.8,h))/(2.3+5.4*hh*hh),l=exp(-q*q)*smoothstep(.12,.74,h+.22*(f-.5))*b*(.78+.50*f);
 vec3 c=vec3(.30,.25,.68)*vi*.66+vec3(1.,.42,.19)*l*.84+vec3(1.,.66,.34)*l*l*.42;
 // donde toca el vidrio se aplasta contra él
 float k=smoothstep(.76,.97,h)*(1.-smoothstep(1.0,1.08,h))*smoothstep(14.,3.5,abs(p.x-s*.5));c+=vec3(1.,.44,.20)*k*.26*(.55+.7*f)*b*uS;
 // tapa en parte lo que tiene detrás: si solo sumara luz, delante de algo blanco no se vería
 c=min(c*uA*1.05,vec3(1.));gl_FragColor=vec4(c,.62*max(c.r,max(c.g,c.b)));}`});
const LLG=new THREE.Mesh(new THREE.PlaneGeometry(.036,.031,1,10).translate(0,.0130,0),LLM);LLG.layers.set(6);LLG.renderOrder=7;LLG.frustumCulled=false;LLG.userData.noFit=LLG.userData.noFis=true;LLG.userData.cjt=()=>{const z=LLM.uniforms.uZ.value,b=LLM.uniforms.uB.value*.024;return [-.019*z-b,-.003*z-b,-.019*z-b,.019*z+b,.029*z+b,.019*z+b]};GBQ.add(LLG);LLG.position.set(0,YME-.0015,0);

MOT.done();

//@@FILE par.js

/* ================= medidor de presión, volumen, giro y temperatura ================= */
// Origen: el borde de abajo del frente, en el centro, sobre la mesa. pX(u), pY(v): de la posición en el frente (0 a 1, desde arriba a la izquierda) a metros
const GV=new THREE.Group();SC.add(GV);const PV={W:.2250,H:.2360,D:.1700,y0:.0060,w:.2090,h:.2180},pX=u=>(u-.5)*PV.w,pY=v=>PV.y0+(PV.H-PV.h)/2+PV.h*(1-v),FIL_=[.180,.380,.5725];
const rojo7=(punto)=>new Disp(560,190,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d0708');g.addColorStop(1,'#120405');x.fillStyle=g;x.fillRect(0,0,w,h);const k=2.32,W=seg7W(s)*k,X=w-W-26,Y=(h-52*k)/2;seg7Text(x,X,Y,s,k,'rgba(255,60,24,0)','rgba(255,56,30,.075)');x.shadowColor='#ff2a10';x.shadowBlur=13;seg7Text(x,X,Y,s,k,'#ff5a26','rgba(0,0,0,0)');x.shadowBlur=0}),DN=rojo7(),DT1=rojo7(),DT2=rojo7();
const PVN={B:new Body(GV),d:[]},BOT=[],PUL=[[.082,.782],[.448,.782],[.572,.782]]; // BOT: pulsadores (pantalla y los dos de calibrar): su grupo, lo que les queda hundidos y lo hundidos que están
{const B=PVN.B,{W,H,D,y0,w,h}=PV,P=(u,v,z=-.0022)=>MX(pX(u),pY(v),z);
 B.add(rbox(W-.0010,H-.0010,D-.0110,.0050,.018,2),ST.nac,MX(0,y0+H/2,-(D+.0110)/2));
 {const o=redon([[-W/2,-H/2+.02],[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2],[-W/2,-H/2+.02]].map(q=>q.map(v=>v*1000)),6,4),a=new THREE.Path();a.moveTo(-w/2,-h/2);a.lineTo(-w/2,h/2);a.lineTo(w/2,h/2);a.lineTo(w/2,-h/2);a.closePath();B.add(sheet(o,.0110,.0010,[a]),ST.nac,MX(0,y0+H/2,-.0110))}
 B.add(rbox(w+.002,h+.002,.0024,.0004,.012),ST.fre,MX(0,y0+H/2,-.0034));
 for(const s of[-1,1])for(const z of[-.022,-D+.024])B.add(cyl(.0090,-y0+.0001,.0010,.0010,24),M.gom,MX(s*(W/2-.022),y0,z));
 FIL_.forEach((v,i)=>{B.add(rbox(.0980,.0382,.0014,.0005,.010),ST.tur,P(.375,v,-.0018)).add(rbox(.0930,.0332,.0012,.0003,.012),ST.ven,P(.375,v,-.0014))});
 for(const [u,v] of PUL){B.add(lathe([[.0078,0],[.0078,.0012],[.0068,.0014]],.0004,26,{fs:2}),M.gry,mul(P(u,v),AZ));const g=new THREE.Group();g.applyMatrix4(P(u,v));GV.add(g);const b=new Body(g,{mov:true});b.add(lathe([[.0066,.0002],[.0066,.0058],[.0058,.0066],[0,.0062]],.0009,26,{fs:3}),ST.tec,AZ);b.done();BOT.push({g:b.g,B:b,t:0,z:0})}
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
// El del laboratorio, el mismo que en Circuitos (cir_osc.js), con la memoria USB puesta. OS.F0: la esquina de abajo a la izquierda de su frente
const OS=osciDig({k:'osc',trazo:(x,w,h,s)=>xyPinta(x,w,h,s),mas(B,O){B.push(O.F0);usbO(B);B.pop();for(const [x,y] of DO.ch)bncPlug(B,mul(O.F0,MX(x/1000,y/1000,-.0062)))}});

/* ================= dos disposiciones y sus cables ================= */
// S: apaisado; T: vertical, para el móvil. e, motor; v, medidor; o, osciloscopio: [x, z, giro]. Cada aparato, en su sitio, sin que ninguno tape a otro: el medidor, a la izquierda; el motor, en medio y delante; el osciloscopio, a la derecha
// b, la balanza; c, el cronómetro; l, el encendedor (dónde está su base y cuánto se gira); q, el sitio donde se enciende el mechero [x, z], y h, donde se deja la chimenea mientras tanto: todo, fuera de por donde pasa el brazo que pone el medidor de par (mano.js)
const LAY={S:{e:[.0300,.1650,0],v:[-.3120,-.0550,.36],o:[.3190,-.0560,-.36],b:[.3300,.2350,-.12],c:[-.1860,.1130,.10],l:[.3960,.0830,-1.536],q:[.2160,.1470],h:[.2960,.0420]},T:{e:[.0150,.2600,0],v:[-.1830,-.1500,.32],o:[.1390,-.1390,-.24],b:[.2060,.3600,-.08],c:[-.2050,.2500,.08],l:[.2700,.0720,-1.396],q:[.2010,.2420],h:[.1600,.0150]}},CAB={};
const MLA=q=>MX(q[0],0,q[1],0,q[2]);
for(const k of['S','T']){const L=LAY[k],B=new Body(SC),S=k==='S',mE=MLA(L.e),mV=MLA(L.v),mO=MLA(L.o),E=(x,y,z)=>V3(x,y,z).applyMatrix4(mE),A3=p=>[p.x,p.y,p.z],r=.0024,rt=.0021,
  sal=(M_,m,l=0)=>{const q=mul(M_,m);return {p:V3(0,0,l).applyMatrix4(q),d:V3(0,0,1).transformDirection(q)}},VV=(u,l)=>sal(mV,MX(pX(u),pY(.9225),-.0022),l),OO=i=>sal(mO,mul(OS.F0,MX(DO.ch[i][0]/1000,DO.ch[i][1]/1000,-.0062)),.0390);
 // termopares: el cable verde llega en el aire hasta el mango de latón, y de él sale el hilo fino que entra en el tubo
 const mango=(P,d)=>{const D=V3(...d).normalize(),m=new THREE.Matrix4().compose(P,new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),D),V3(1,1,1));
   B.add(lathe([[0,0],[.0006,0],[.0008,.0004],[.0008,.0032],[.0011,.0037],[.0014,.0041],[.0014,.0052],[.0012,.0054],[.0012,.0058],[.0014,.0060],[.0014,.0098],[0,.0098]],.0002,22,{cell:.0012}),BR.lad,m).add(cyl(.0013,.0096,.0175,.0003,18,{cell:.002}),M.pla,m).add(lathe([[.0014,.0168],[.0018,.0166],[.0020,.0172],[.0021,.0200],[.0024,.0225],[.0025,.0345],[.0023,.0352],[.0019,.0353]],.0005,22,{cell:.0022}),BR.fun,m);return {p:P.clone().addScaledVector(D,.0340),d:D}},
  // el hilo sale recto del tapón, se arquea y entra en el casquillo. k: por dónde pasa, desde el tapón (m, ejes de la escena)
  hilo=(x,P,d,k)=>{const a=E(x,YBO-.0004,ZC),D=V3(...d).normalize(),h=P.clone().addScaledVector(D,-.0060);B.add(tube([A3(a),[a.x,a.y+.0050,a.z],...k.map(q=>[a.x+q[0],a.y+q[1],a.z+q[2]]),A3(h),A3(P.clone().addScaledVector(D,.0012))],.00030,72,6),ST.hil)};
 // T1, del extremo caliente; T2, del frío: los dos bajan por detrás del motor
 const c1=XBO[1],c2=XBO[0],d1=[.26,.06,-.96],d2=[.10,.34,-.93],P1=E(c1+.0095,YBO+.0300,ZC-.0330),P2=E(c2-.0040,YBO+.0405,ZC-.0300);hilo(c1,P1,d1,[[.0006,.0130,.0004],[.0022,.0235,-.0022],[.0046,.0300,-.0100],[.0070,.0312,-.0200]]);hilo(c2,P2,d2,[[-.0004,.0140,-.0008],[.0008,.0245,.0006],[-.0010,.0335,-.0030],[-.0028,.0390,-.0120]]);const h1=mango(P1,d1),h2=mango(P2,d2),zt=L.e[1];
 // en la mesa, cada cable va por su carril, sin cruzarse: delante, los verdes; detrás, los coaxiales. El del sensor pasa por encima de los verdes al subir
 cabo(B,VV(.205,.0262),h1,S?[[-.3430,.0290],[-.2800,.0400],[-.2050,.0470],[-.1150,.0450],[.0750,.0415],[.1200,.0090,.0250],[.1360,.0800,.0340],[.1365,.1580,.0710]]:[[-.2220,-.0760],[-.2040,.0200],[-.1450,.1100],[-.0600,.1360],[.0600,.1365],[.1050,.0090,.1200],[.1210,.0800,.1290],[.1215,.1580,.1660]],{mt:ST.ver,r:rt,k:.010,k2:.012,s:.016});
 cabo(B,VV(.325,.0262),h2,S?[[-.3180,.0160],[-.2700,.0290],[-.2050,.0370],[-.1150,.0365],[.0050,.0335],[.0450,.0090,.0215],[.0600,.0800,.0300],[.0580,.1580,.0690]]:[[-.2000,-.0840],[-.1800,.0060],[-.1250,.0960],[-.0600,.1270],[-.0100,.1285],[.0300,.0090,.1165],[.0450,.0800,.1250],[.0430,.1580,.1640]],{mt:ST.ver,r:rt,k:.010,k2:.012,s:.016});
 // sensor: sale de su espalda y llega a la toma p-V-n
 {const m=MX(AX-.0005,HB+.0300,ZC-.0191-.0490,0,Math.PI);B.add(lathe([[0,0],[.0052,0],[.0052,.0040],[.0036,.0110],[0,.0110]],.0005,20),M.pla,mul(mE,m,AZ));cabo(B,sal(mE,m,.0100),VV(.565,.0366),S?[[-.0510,.0400,.0520],[-.0660,.0200,.0360],[-.0930,.0060,.0280],[-.1300,.0260],[-.2000,.0200],[-.2640,.0040,.0060]]:[[-.0660,.0400,.1470],[-.0750,.0210,.1250],[-.0900,.0060,.0980],[-.1200,.0400],[-.1450,.0040,-.0700]],{mt:M.cab,r:r+.0002,k:.008,k2:.012,s:.016})}
 // coaxiales: p, al canal 2; V, al canal 1
 [[.800,1],[.915,0]].forEach(([u,i],j)=>cabo(B,VV(u,.0390),OO(i),S?(j?[[-.2060,.0060,-.0310],[-.1400,-.0060],[.0000,.0010],[.1500,.0000],[.2100,-.0060],[.2620,-.0040]]:[[-.2260,.0050,-.0180],[-.2000,-.0110],[-.1400,.0040],[.0000,.0100],[.1500,.0090],[.2150,.0080],[.2700,.0160],[.3010,.0040]]):(j?[[-.0760,-.1010],[-.0100,-.0830],[.0650,-.0790],[.1000,-.0890]]:[[-.0960,-.0860],[-.0200,-.0660],[.0900,-.0610],[.1360,-.0760]]),{mt:M.cab,r,k:.010,k2:.012,s:.016}));
 // cables de red, hasta las tomas del mueble
 redM(B,mul(mV,MX(-.0600,PV.y0+.0520,-PV.D-.0004,0,Math.PI)),S?[[-.3900,-.2850],[-.2900,-.3300]]:[[-.2300,-.3340]]);{const q=OS.red;OS.sit(...L.o);const a=q(),z=SCN.tbl.z0;cabo(B,a,{p:V3(ENCH[0]+.0360,-.0900,z-.0060),d:V3(0,1,0)},[[L.o[0]-.1700,-.2350],[S?.0300:.0100,z+.0260],[ENCH[0]+.0420,.0020,z+.0060],[ENCH[0]+.0370,-.0300,z-.0110]],{mt:M.cab,r:.0030,s:.020});cableAt(B,[[ENCH[0]+.0360,-.0860,z-.0060],[ENCH[0]+.0360,ENCH[1]+.0500,z+.0020],[ENCH[0]+.0360,ENCH[1]+.0300,z+.0080],[ENCH[0]+.0360,ENCH[1]+.0200,z+.0080]],M.cab,.0030)}
 B.done();CAB[k]={B}}
enchufeM(2);
//@@FILE pes.js
//@@FILE piz.js
//@@FILE mano.js
