/* ================= el aparato: base, mordazas, cojinete y manivela ================= */
// La misma pintura martelé del motor, más gris, como la de la foto. Lo que gira con la manivela recibe la luz según hacia dónde mira en cada momento (LGI), no la que le daba parado
const copia=(m,hex,o={})=>{const u=m.userData.o;return mat(hex,m.roughness,m.metalness,Object.assign({},u,o,{frag:(u.frag||'')+(o.frag||''),head:(u.head||'')+(o.head||''),uniforms:Object.assign({},u.uniforms||{},o.uniforms||{})}))};
const LGI=(()=>{const c=Array.from({length:9},()=>V3()),A=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];for(const q of COARSE?ENVD.m:ENVD.g){const [x,y,z]=q,Y=[.282095,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)];c.forEach((v,i)=>{v.x+=q[3]*Y[i]*A[i];v.y+=q[4]*Y[i]*A[i];v.z+=q[5]*Y[i]*A[i]})}return {head:'uniform vec3 uSH[9];vec3 shE(vec3 n){return uSH[0]*.282095+.488603*(uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x)+1.092548*(uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[7]*n.x*n.z)+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[8]*.546274*(n.x*n.x-n.y*n.y);}',uniforms:{uSH:{value:c}},frag:'{vec3 nw=inverseTransformDirection(normal,viewMatrix);IR.rgb=max(shE(nw),vec3(.0))*(.45+.55*IR.a)+vec3(.50,.46,.40)*max(0.,.5-.5*nw.y);}'}})();
const MAR=copia(MP.mar,'#a3a9ae',{id:'marG'}),MARM=copia(MP.mar,'#a3a9ae',Object.assign({id:'marM'},LGI));
// Medidas (m), sacadas de la foto del laboratorio. El eje del cilindro va a lo largo de x, a la altura YC, por delante de la mesa; XS: extremo del cilindro que se enrosca en el eje; RC: radio de la parte en que roza la cinta; RBO: el de los rebordes; X0M: donde empieza la manivela
const YC=.058,RC=.0225,RBO=.025,XS=.022,ZB=RC*1.004+.0005,XB1=.0055,XB2=-.0065,HB=.0280,XV=.0145,ZV=-.1004,XM0=.0594,XM1=.1064,X0M=.1145,RCS=.0150;
// losa: pieza tumbada de contorno q (mm; x, z), entre las alturas y0 e y1 (m), con los cantos de abajo y de arriba redondeados (b0, b1). Las caras llevan una malla fina, para que las sombras de lo que tienen encima salgan bien
const losa=(q,y0,y1,b0,b1,g=.0105)=>{let A=0;q.forEach((p,i)=>{const c=q[(i+1)%q.length];A+=p[0]*c[1]-c[0]*p[1]});if(A<0)q=q.slice().reverse();
 const L=[];q.forEach((p,i)=>{const c=q[(i+1)%q.length],k=Math.max(1,Math.ceil(Math.hypot(c[0]-p[0],c[1]-p[1])/1000/g));for(let j=0;j<k;j++)L.push([mm(p[0]+(c[0]-p[0])*j/k),mm(p[1]+(c[1]-p[1])*j/k)])});
 const n=L.length,N=L.map((p,i)=>{const a=L[(i+n-1)%n],c=L[(i+1)%n],x=c[0]-a[0],z=c[1]-a[1],l=Math.hypot(x,z)||1;return [z/l,-x/l]}),R=[],P=[],I=[],ar=4;
 for(let j=0;j<=ar;j++){const t=j/ar*Math.PI/2;R.push([b0*(1-Math.sin(t)),y0+b0*(1-Math.cos(t))])}{const h=y1-b1-y0-b0,k=Math.max(1,Math.ceil(h/g));for(let j=1;j<k;j++)R.push([0,y0+b0+h*j/k])}for(let j=0;j<=ar;j++){const t=j/ar*Math.PI/2;R.push([b1*(1-Math.cos(t)),y1-b1*(1-Math.sin(t))])}
 const m=R.length;L.forEach((p,i)=>{for(const [d,y] of R)P.push(p[0]-N[i][0]*d,y,p[1]-N[i][1]*d)});for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=(i+1)%n*m+j;I.push(a,a+1,b,b,a+1,b+1)}
 for(const [k,s] of[[0,0],[m-1,1]]){let Q=L.map((_,i)=>new THREE.Vector2(P[3*(i*m+k)],P[3*(i*m+k)+2])),T=THREE.ShapeUtils.triangulateShape(Q,[]);
  // se parten los lados largos hasta que todos son cortos
  for(let v=0;v<9;v++){const H=new Map(),U=[],c=(a,b)=>{const l=Q[a].distanceTo(Q[b]);if(l<g*1.45)return -1;const e=a<b?a+'_'+b:b+'_'+a;let r=H.get(e);if(r===undefined){r=Q.length;Q.push(Q[a].clone().add(Q[b]).multiplyScalar(.5));H.set(e,r)}return r};
   for(const [a,b,d] of T){const x=c(a,b),y=c(b,d),z=c(d,a),w=(x>=0)+(y>=0)+(z>=0);if(!w){U.push([a,b,d]);continue}if(w===3){U.push([a,x,z],[x,b,y],[z,y,d],[x,y,z]);continue}
    let q=[a,b,d],e=[x,y,z];if(w===1){while(e[0]<0){q=[q[1],q[2],q[0]];e=[e[1],e[2],e[0]]}U.push([q[0],e[0],q[2]],[e[0],q[1],q[2]]);continue}while(e[2]>=0){q=[q[1],q[2],q[0]];e=[e[1],e[2],e[0]]}U.push([e[0],q[1],e[1]],[q[0],e[0],e[1]],[q[0],e[1],q[2]])}T=U;if(!H.size)break}
  const o=P.length/3,y=s?y1:y0;for(const p of Q)P.push(p.x,y,p.y);for(const [a,b,d] of T)s?I.push(o+a,o+d,o+b):I.push(o+a,o+b,o+d)}
 return crease(geo(P,new Array(P.length).fill(0),I),32)};
const ZIN=mat('#c4c9cd',.36,.74,{cloud:.40,scr:.55,wear:.35,wcol:'#dfe3dc',dust:.04,id:'zin',frag:'{float v=texture2D(tN,vec2(vOP.y*2.2,vOP.x*13.+vOP.z*13.)).a;roughnessFactor*=.75+.5*v;diffuseColor.rgb*=.90+.16*v;}'});
const BAS=new Body(SC);{const m=MAR,Z=1000*-.0752,xi=-40.5,xd=107,xa=59.7;
 // placa de cinco lados con un brazo hacia delante. En tres capas: la de en medio lleva el hueco de la mordaza, que se ve en la cara de delante
 const q=(...h)=>redU([[xi,Z,5],...h,[xa,Z,6],[xa,-2,0],[106.1,-2,0],[xd,Z,30],[xd,Z-182,6],[49,Z-182,9],[xi,Z-58,8]],5,5),h=[[-26.5,Z,.4],[-26.5,Z-46,.4],[-7.5,Z-46,.4],[-7.5,Z,.4]];
 BAS.add(losa(q(),.0004,.0078,.0012,0),m).add(losa(q(...h),.0078,.0166,0,0),m).add(losa(q(),.0166,HB,0,.0032),m);
 BAS.add(rbox(.0186,.0084,.0006,.0002,.01),M.blk2,MX(-.0170,.0122,mm(Z-45.6)));
 for(const [x,z] of[[-28,-88],[92,-88],[92,-244],[-20,-138]])BAS.add(cyl(.0060,.0000,.0006,.0002,20),M.gom,MX(mm(x),0,mm(z)));
 // cojinete: cabeza redonda sobre el brazo y, por delante, un pie más bajo
 {const p=[[-14.9,27.4],[-1.5,27.4],[-1.5,20.2],[14.9,20.2]];for(let i=0;i<=26;i++){const a=i/26*Math.PI;p.push([14.9*Math.cos(a),YC*1000+14.9*Math.sin(a)])}BAS.add(perfX(p,XM0,XM1,.0009),m)}
 BAS.add(losa(redU([[59.7,-2,0],[106.1,-2,0],[106.1,23.5,7],[59.7,23.5,7]],1,7),.0004,.0208,.0014,.0034),m);
 // agujero de engrase
 BAS.add(cyl(.0022,YC+.0140,YC+.01505,.0001,24),M.blk2,MX((XM0+XM1)/2-.0008,0,0)).add(ring(.0021,.0029,YC+.0143,YC+.01515,.0003,28),m,MX((XM0+XM1)/2-.0008,0,0));
 // casquillo cromado por el que entra la varilla
 BAS.add(lathe([[.0117,HB-.0010],[.0117,HB+.0005],[.0111,HB+.0013],[.0094,HB+.0013],[.0070,HB+.0002],[.0056,HB+.0002]],.0004,56),MP.cro,MX(XV,0,ZV))}
BAS.done();
// el canto de la mesa se ve entero hasta la esquina, que aquí queda en primer término: solo se quita la línea de arriba de los lados que dan la espalda
BANCO.traverse(q=>{const o=q.material&&q.material.userData.o;if(o&&o.id==='canto')o.frag=o.frag.replace('e4[i]<.0035)discard','e4[i]<.0035&&vOP.y>-.0024)discard')});
/* ----- las dos mordazas que aprietan la base contra la mesa: pletina de acero cincada, doblada en C, con un tornillo por debajo del tablero ----- */
// m: el eje y pasa por el doblez de delante; la pletina va hacia −z, a la altura yt su cara de arriba; HM: alto de la C
const HMO=.0905,mordP=(B,m,yt,l=44)=>{const t=3.5,w=.00625,a=yt*1000,b=a-HMO*1000,zs=-24,g=[0,0],P=redU([[t/2,a,6.5],[-l,a,.8],[-l,a-t,.8],[-t/2,a-t,3],[-t/2,b+t,3],[-35,b+t,.8],[-35,b,.8],[t/2,b,6.5]],1,7);B.push(m);
 B.add(perfX(P,-w,w,.0006),ZIN).add(cyl(.0062,mm(b-4.2),mm(b+.2),.0006,6),M.nik,MX(0,0,mm(zs)));
 // tornillo, plato que aprieta el tablero y palanca
 const y0=mm(b)-.0290,y1=-TH-.0066;B.add(cyl(.0030,y0,y1,.0004,20,{cell:.03}),M.nik,MX(0,0,mm(zs))).add(rosca(.0030,.0037,y0+.0110,y1-.0006,.00125,{n:20,q:5}),M.nik,MX(0,0,mm(zs))).add(lathe([[0,y1-.0012],[.0046,y1-.0012],[.0082,-TH-.0030],[.0082,-TH-.0004],[0,-TH-.0004]],.0006,30),M.nik,MX(0,0,mm(zs)));
 B.add(cyl(.0050,y0-.0050,y0+.0060,.0008,24),M.nik,MX(0,0,mm(zs))).add(cyl(.0021,-.0225,.0225,.0010,14),M.nik,MX(0,y0+.0004,mm(zs),0,.7,Math.PI/2));for(const s of[-1,1])B.add(new THREE.SphereGeometry(.0031,16,12),M.nik,mul(MX(0,y0+.0004,mm(zs),0,.7,Math.PI/2),MX(0,s*.0225,0)));B.pop();return B};
{const B=new Body(SC);mordP(B,MX(-.0184,0,-.0690),.0128,44);mordP(B,MX(.0440,0,-.0680,0,-.655),HB+.0036,46);B.done()}
/* ----- lo que gira: el casquillo de plástico blanco, dos arandelas, la manivela y el cilindro ----- */
const uGI={uGi:{value:0}},GIRO='mat3 gR(float a){float c=cos(a),s=sin(a);return mat3(c,0.,s,0.,1.,0.,-s,0.,c);}\n'; // el dibujo del metal gira aunque su luz no: el eje de cada pieza torneada es y
const EJE=new Body(SC);{const po=mat('#f1f1ec',.34,0,{cloud:.12,id:'pom',uniforms:uGI,head:'uniform float uGi;'+GIRO,frag:'{vec3 p=gR(uGi)*vOP;vec4 a=tri(p*21.,normalize(gR(uGi)*vON));diffuseColor.rgb*=.94+.08*a.g-.18*a.b;}'}),ar=mat('#c8c2bd',.42,0,{cloud:.2,scr:.3,dust:.04,id:'ara'});
 const q=new THREE.Group();SC.add(q);q.rotation.z=-Math.PI/2;q.position.set(0,YC,0);EJE.g.parent.remove(EJE.g);q.add(EJE.g);const X=XS+.0003;
 EJE.add(lathe([[0,X],[RCS,X],[RCS,.0529],[0,.0529]],.0007,56,{cell:.012}),po).add(lathe([[0,.0530],[RCS+.0001,.0530],[RCS+.0001,.0591],[0,.0591]],.0006,56),ar).add(lathe([[0,.1067],[.0158,.1067],[.0158,.1130],[0,.1130]],.0006,56),ar).add(cyl(.0060,.0580,.1140,.0002,20),M.nik)}EJE.done();
const LM_=.092,MAN=new THREE.Group();SC.add(MAN);MAN.position.set(0,YC,0);const MAB=new Body(MAN),PUB=new Body(MAN);{const m=MARM,x0=X0M,xt=x0+.0133;
 // cubo de fundición, algo cónico, con su tornillo de pomo gris; por el otro lado sale el brazo, de sección en U, que se ensancha hacia el cubo; y el mango negro. El brazo va hacia −y
 MAB.add(lathe([[0,x0],[.0139,x0],[.0117,x0+.0301],[0,x0+.0301]],.0012,48),m,AXX).add(cyl(.0052,x0+.0290,x0+.0305,.0006,28),mat('#8d9296',.42,.80,{cloud:.3,scr:.3,id:'ejm'}),AXX);
 MAB.add(cyl(.0029,.0100,.0205,.0003,16),M.nik,MX(xt,0,0)).add(rosca(.0029,.0035,.0128,.0186,.00125,{n:20,q:5}),M.nik,MX(xt,0,0));
 {const g=mat('#7d8080',.50,0,{grain:.00003,gs:.02,cloud:.2,scr:.3,id:'mol',frag:LGI.frag,head:LGI.head,uniforms:LGI.uniforms});MAB.add(lathe([[0,.0182],[.0068,.0182],[.0068,.0215],[.0088,.0232],[.0092,.0205],[.0110,.0203],[.0112,.0290],[.0100,.0308],[0,.0308]],.0006,72,{mod:KN(40,.050),r0:.0098}),g,MX(xt,0,0))}
 // el alma del brazo y sus dos nervios
 const L=LM_*1000;MAB.add(perfX([[-11.4,-2],[-7.6,-L],[7.6,-L],[11.4,-2]],x0+.0002,x0+.0042,.0009),m);for(const s of[-1,1]){const a=Math.atan2(.0032,LM_),M0=mul(MX(0,-.0010,s*.0097),MX(0,0,0,s*a));MAB.add(sheet([[x0*1000+3.4,0],[x0*1000+23.5,-3],[x0*1000+11.2,-L+12],[x0*1000+10.6,-L+4],[x0*1000+3.4,-L+4]],.0030,.0009).translate(0,0,-.0015),m,M0)}
 MAB.add(cyl(.0091,x0+.0004,x0+.0112,.0014,36),m,mul(MX(0,-LM_,0),AXX));tornC(MAB,mul(MX(x0+.0004,-LM_,0),MX(0,0,0,0,0,Math.PI/2)),.0042,'ran',M.nik,.5);MAB.done();
 const n=mat('#141517',.22,0,Object.assign({cloud:.3,scr:.5,wear:.2,id:'pun'},LGI));
 PUB.add(lathe([[0,x0+.0114],[.0074,x0+.0114],[.0080,x0+.0126],[.0086,x0+.0480],[.0106,x0+.0850],[0,x0+.0850]],.0014,44,{cell:.012}),n,mul(MX(0,-LM_,0),AXX)).add(lathe([[0,x0+.0846],[.0108,x0+.0846],[.0108,x0+.0866],[0,x0+.0866]],.0004,44),M.nik,mul(MX(0,-LM_,0),AXX)).add(lathe([[0,x0+.0864],[.0106,x0+.0864],[.0100,x0+.0905],[.0062,x0+.0930],[0,x0+.0930]],.0016,44),n,mul(MX(0,-LM_,0),AXX));PUB.done()}
/* ================= los tres cilindros ================= */
// Eje y: 0, la cara del agujero de la sonda; L, la cara del vástago roscado. De pie en la mesa, el vástago queda arriba
const CIL=[{n:'Latón 1280 g',m:1.280,L:.093,r:.0130,c:385,h:.045},{n:'Latón 640 g',m:.640,L:.044,r:.0110,c:385,h:.030},{n:'Aluminio 390 g',m:.390,L:.093,r:.0130,c:897,h:.045}]; // L: largo; r: ancho de los rebordes; h: hondo del agujero de la sonda
const uCA={uCa:{value:0}}; // calor que se enseña con el botón naranja (0 a 1)
const METT=(id,col,ro,tono)=>{const T=TORN(.085,id==="a"?.34:.24);return mat(col,ro,.96,{id:'cil'+id,vhead:T.vhead,vert:T.vert,rad:T.rad+'radiance*=mix(.30,1.,smoothstep(0.,.0030,vWP.y))*mix(.80,1.,smoothstep(0.,.0180,vWP.y));',uniforms:Object.assign({},uGI,uCA),head:'uniform float uGi,uCa;varying vec3 vAx,vRd;'+GIRO,dust:.02,frag:`{vec3 p=gR(uGi)*vOP,n=normalize(gR(uGi)*vON);float r=length(vOP.xz),cara=step(.7,abs(n.y));
 // torneado: surcos a lo largo del eje en la pared y en círculos en las caras
 float u=mix(vOP.y,r,cara),s1=texture2D(tN,vec2(u*46.,.31)).a,s2=texture2D(tN,vec2(u*17.,.77)).a,s3=texture2D(tN,vec2(u*170.,.12)).a;float w=clamp((.00022/max(fwidth(u),1e-7)-.3)/1.2,0.,1.),w2=clamp((.0011/max(fwidth(u),1e-7)-.3)/1.2,0.,1.);
 vec4 a=tri(p*13.,n),b=tri(p*37.+.3,n);float roce=(1.-cara)*step(r,${(RC+.0006).toFixed(5)}),mk=smoothstep(.50,.72,texture2D(tN,vec2(vOP.y*27.,.55)).a)*(.55+.45*a.g);
 float ox=smoothstep(.46,.80,a.g*.75+b.g*.35);diffuseColor.rgb*=(.90+.14*s2+(s1-.5)*.16*w2+(s3-.5)*.14*w)*mix(vec3(1.),${tono},ox*mix(.60,.25,roce));diffuseColor.rgb*=1.-.10*roce*mk;
 roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.05+.03*ox+.12*b.b+(s2-.5)*.08+.03*roce*mk,.10,.8);normal=bumpN(normal,-vViewPosition,((s3-.5)*w+(s1-.5)*1.6*w2)*.0000030);
 // taladro del reborde
 if(cara<.5&&r>${(RBO-.0012).toFixed(4)}&&vOP.y<.012){vec2 q=vec2(atan(p.x,p.z)*r,vOP.y-.0055);float d=length(q);float k=1.-smoothstep(.0015-fwidth(d),.0015,d);diffuseColor.rgb*=1.-.94*k;metalnessFactor*=1.-k;}}`,
 after:'totalEmissiveRadiance+=vec3(1.,.20,.03)*uCa*step(-.05,vWP.z)*step(.03,vWP.y)*(.35+.65*(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.)));'})};
const MLT=METT('l','#dcc286',.17,'vec3(.88,.80,.66)'),MAU=METT('a','#c6ccd4',.20,'vec3(.88,.90,.92)'),PASTA=mat('#d9d8d2',.62,0,{grain:.00012,gs:.012,cloud:.3,id:'pas'});
CIL.forEach((c,i)=>{const g=c.g=new THREE.Group();SC.add(g);const B=c.B=new Body(g),mt=i===2?MAU:MLT,L=c.L,LR=c.r,rh=.0030;
 B.add(lathe([[0,c.h],[rh,c.h],[rh,.0012],[rh+.0011,0],[RBO,0],[RBO,LR],[RC,LR],[RC,L-LR],[RBO,L-LR],[RBO,L],[0,L]],.0005,84,{cell:.009}),mt).add(cyl(.0039,L-.001,L+.0092,.0005,24),mt).add(rosca(.0038,.0044,L+.0010,L+.0088,.00125,{n:26,q:6}),mt);
 // pasta térmica en la boca del agujero
 B.add(new THREE.TorusGeometry(rh+.0004,.0007,8,30).rotateX(Math.PI/2).scale(1.05,1,.94),PASTA,MX(0,.0005,0));B.done()});
// El mismo cilindro cortado por donde roza la cinta, para la ventana del calibre: las patas se ven sobre el diámetro que se mide, sin el reborde de delante. Solo se dibuja en esa ventana (capa 2: recibe luz, pero ni se ve ni da sombra)
const MLO=METT('m','#94804e',.26,'vec3(.88,.80,.66)'),MAO=METT('b','#878d95',.28,'vec3(.88,.90,.92)'); // el reborde del fondo, más oscuro
CIL.forEach((c,i)=>{const g=c.k=new THREE.Group(),B=new Body(g),a=c.L/2-.0100,b=c.L-c.r-a;SC.add(g);B.add(lathe([[.0030,.0020],[.0030,0,.0002],[RC,0,.0002],[RC,b+.0010]],.0005,84,{cell:.009}),i===2?MAU:MLT).add(cyl(.0031,.0012,.0030,.0001,30),M.blk2).add(lathe([[RC-.0010,b],[RBO,b],[RBO,c.L-a]],.0005,84,{cell:.009}),i===2?MAO:MLO);B.done();c.kq=B.casters;for(const q of B.casters){q.layers.set(11);q.userData.noFit=q.userData.noFis=true}g.position.set(-.40+.07*i,.33,-.20);g.rotation.x=-Math.PI/2});
/* ================= la varilla curvada, con el dinamómetro, la cinta y la pesa ================= */
const YH=.4260,GYH=-.42; // altura del agujero de la varilla; hacia dónde miran las escalas
const VAR=new THREE.Group();SC.add(VAR);VAR.position.set(XV,HB,ZV);const VAB=new Body(VAR);{const dx=XB1-XV,dz=ZB-ZV,l=Math.hypot(dx,dz),R=l/2,yc=YH+.026-HB,m=mat('#c0c4c8',.34,.84,{cloud:.3,scr:.45,id:'var',frag:'{float v=texture2D(tN,vec2(vOP.y*1.6,vOP.x*22.+vOP.z*17.)).a;roughnessFactor*=.75+.5*v;diffuseColor.rgb*=.90+.18*v;}'}),P=[];for(let i=0;i<=12;i++)P.push(V3(0,-.012+(yc+.012)*i/12,0));for(let i=1;i<=26;i++){const a=Math.PI*(1-i/26);P.push(V3(dx*(.5+.5*Math.cos(a)),yc+R*Math.sin(a),dz*(.5+.5*Math.cos(a))))}P.push(V3(dx,yc-.006,dz));
 const C=new THREE.CatmullRomCurve3(P,false,'centripetal');VAB.add(new THREE.TubeGeometry(C,120,.0060,18,false),m);
 // el extremo, aplastado y taladrado
 const h=new THREE.Path();h.absellipse(0,mm(-20),.0052,.0036,0,2*Math.PI,true);VAB.add(sheet([[-5.6,0],[-6.6,-7],[-7,-20],[-5,-26],[0,-28],[5,-26],[7,-20],[6.6,-7],[5.6,0]],.0042,.0010,[h]).translate(0,0,-.0021),m,mul(MX(dx,yc-.006,dz),MX(0,0,0,0,GYH)))}VAB.done();
const TOP=new THREE.Group();SC.add(TOP);TOP.position.set(XB1,YC,ZB); // de la varilla al cilindro: mosquetón, dinamómetro, anilla y cinta; gira un poco sobre el punto en que la cinta toca el cilindro
const YTP=YH-YC;{const B=new Body(TOP),c=[[0,0],[3.4,-.6],[6.4,-3.4],[7.6,-8],[8.8,-22],[9.6,-34],[8.4,-41.5],[4.6,-45.6],[0,-46.8],[-4.6,-45.6],[-8.4,-41.5],[-9.4,-34],[-8.0,-22],[-7.0,-8],[-5.8,-3.2],[-3.2,-.6]],p=c.map(q=>V3(mm(q[0]),mm(q[1]),0)),K=new THREE.CatmullRomCurve3(p,true,'centripetal');
 const mq=mul(MX(0,YTP-.0010,0,0,GYH+.62),MX(0,-.0004,0));B.add(new THREE.TubeGeometry(K,120,.0021,12,true),MP.cro,mq).add(ring(.0021,.0032,-.0230,-.0195,.0005,20),MP.cro,mul(mq,MX(.0089,-.0010,0,0,0,-.07))).add(cyl(.0026,-.0420,-.0385,.0006,16),M.nik,mul(mq,MX(.0089,0,0,0,0,.05)));B.done();TOP.m=B}
const DG=[{n:100,c:'#14663a'},{n:10,c:'#14663a'}].map(o=>dinV(SC,Object.assign({gh:Math.PI/2-GYH},o)));
const YO=YTP-.0010-.0468+.0021+.0021; // origen del dinamómetro colgado, sobre el alambre de abajo del mosquetón
const CIN=mat('#e9e5d8',.36,0,{cloud:.15,scr:.25,id:'cin',frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.rgb*=mix(1.06,.90,c);}'}),COS=mat('#a49d8b',.7,0,{id:'cos'}),WC=.0055,TC=.0005;
const RAN=.0115,ANS=new THREE.Group(),ANI_=new Body(ANS);TOP.add(ANS);{const R=RAN,r=.0011;// anilla de arriba, de llavero: su centro, en el origen; la cinta sale de abajo
 ANI_.add(anilla(R,r),MP.cro);const y=-R;ANI_.add(rbox(WC,.0135,TC*2.2,.0004,.01),CIN,MX(0,y-.0070,0)).add(new THREE.CylinderGeometry(r+.0008,r+.0008,WC,18).rotateZ(Math.PI/2),CIN,MX(0,y,0)).add(rbox(WC*.80,.0004,TC*2.2+.0003,.0001,.01),COS,MX(0,y-.0045,0)).add(rbox(WC*.80,.0004,TC*2.2+.0003,.0001,.01),COS,MX(0,y-.0100,0));ANI_.done()}
const tira=()=>{const g=new THREE.Group(),B=new Body(g),n=12,P=[],N=[];for(let i=0;i<=n;i++){P.push(V3(0,-i/n,-TC));N.push(V3(0,0,1))}B.add(fleje(P,N,WC,TC),CIN);B.done();return g};
const TIR1=tira();TOP.add(TIR1);
{const B=new Body(SC),P=[],N=[],n=150;for(let i=0;i<=n;i++){const a=i/n*4*Math.PI,t=i/n;P.push(V3(XB1+(XB2-XB1)*(t-Math.sin(2*Math.PI*t)/(2*Math.PI)),YC-RC*1.004*Math.sin(a),RC*1.004*Math.cos(a)));N.push(V3(0,-Math.sin(a),Math.cos(a)))}B.add(fleje(P,N,WC,TC),CIN);B.done()}
// de la cinta para abajo: la segunda tira, su anilla, el cordón y la pesa; todo se balancea sobre el cilindro
const LOW=new THREE.Group();SC.add(LOW);LOW.position.set(XB2,YC,ZB);const TIR2=tira();LOW.add(TIR2);
const BAJ=new THREE.Group();LOW.add(BAJ);{const R=.0072,r=.0010,B=new Body(BAJ);B.add(anilla(R,r),MP.cro).add(rbox(WC,.0135,TC*2.2,.0004,.01),CIN,MX(0,R+.0070,0)).add(new THREE.CylinderGeometry(r+.0008,r+.0008,WC,18).rotateZ(Math.PI/2),CIN,MX(0,R,0)).add(rbox(WC*.80,.0004,TC*2.2+.0003,.0001,.01),COS,MX(0,R+.0045,0)).add(rbox(WC*.80,.0004,TC*2.2+.0003,.0001,.01),COS,MX(0,R+.0100,0));B.done()} // el origen, en el centro de la anilla
const HP=.0420; // de la anilla a lo alto del pomo de la pesa
const PES=[pesaF(SC,.046,.098,.0215,'5 kg'),pesaF(SC,.027,.054,.0145,'1 kg')];
// cordón de algodón: pasa por la anilla, baja por los dos lados del pomo y se ata al cuello
const cdM=cordMat('pes','#d9d0b8',{r:.0011,paso:.0030,cabos:3,man:.8});
const COR=PES.map((p,k)=>{const g=new THREE.Group();BAJ.add(g);const B=new Body(g),y1=-HP,yr=y1-(p.y1-p.yr),yn=y1-(p.y1-p.yn),rr=p.rp+.0014,rn=p.rn+.0018,a=.35,X=(r,y,s)=>[s*r*Math.cos(a),y,s*r*Math.sin(a)];
 const L=[];const top=-.0072-.0010-.0012;L.push([0,top+.0022,.0014]);B.add(cordon([X(rn,yn,-1),X(rr*.98,yr-.006*(k?.6:1),-1),X(rr,yr,-1),X(rr*.86,yr+.007,-1),X(.0030,top-.0065,-1),[-.0010,top-.0010,0],[0,top+.0022,0],[.0010,top-.0010,0],X(.0030,top-.0065,1),X(rr*.86,yr+.007,1),X(rr,yr,1),X(rr*.98,yr-.006*(k?.6:1),1),X(rn,yn,1)],.0011,110),cdM);
 // vueltas al cuello, nudo y cabos sueltos
 for(const d of[.0005,.0027])B.add((()=>{const t=[];for(let i=0;i<=24;i++){const q=i/24*2*Math.PI;t.push([rn*Math.cos(q),yn+d+.0003*Math.sin(3*q),rn*Math.sin(q)])}return cordon(t,.0011,60)})(),cdM);
 B.add(new THREE.SphereGeometry(.0021,14,10).scale(1.15,1.2,1),cdM,MX(0,top-.0045,0));const zf=rn*1.0;B.add(new THREE.SphereGeometry(.0020,14,10),cdM,MX(.002,yn,zf+.0008));const cb=k?[[[.002,yn,zf+.0010],[.0055,yn+.0004,zf+.0036],[.0100,yn-.0008,zf+.0062],[.0140,yn-.0024,zf+.0078]],[[.002,yn,zf+.0010],[-.0020,yn+.0003,zf+.0045],[-.0062,yn-.0010,zf+.0070],[-.0104,yn-.0025,zf+.0086]]]:[[[.002,yn,zf+.0010],[.0055,yn+.0002,zf+.0040],[.0095,yn-.0022,zf+.0070],[.0140,yn-.0044,zf+.0104]],[[.002,yn,zf+.0010],[-.0020,yn+.0002,zf+.0045],[-.0064,yn-.0022,zf+.0078],[-.0112,yn-.0044,zf+.0106]]];for(const q of cb)B.add(cordon(q,.0010,24),cdM);
 B.done();return g});
/* ================= la sonda de temperatura, su pinza y la mordaza ================= */
const XP=-.135,XQ=-.171,ZQ=ZF+.0174,ACQ=mat('#aeb4ba',.42,.72,{cloud:.3,scr:.45,wear:.4,wcol:'#dfe3e6',id:'acq',frag:'{float v=texture2D(tN,vec2(vOP.y*1.4,vOP.x*31.+vOP.z*27.)).a;roughnessFactor*=.80+.4*v;diffuseColor.rgb*=.92+.14*v;}'});
{const B=new Body(SC);tableClamp(B,XQ,ZF,TH,{y0:.0001});rodQ(B,XQ,ZF+.016+.0014,-.062,.205,ACQ);
 // nuez doble negra que une la varilla cuadrada con el vástago de la pinza, los dos verticales
 const y=.176;jaw(B,mul(MX(XQ,y,ZQ),MX(0,0,0,-Math.PI/2,0,Math.PI,'XYZ')));jaw(B,mul(MX(XP,y,ZQ),MX(0,0,0,-Math.PI/2,0,0,'XYZ')));B.add(rbox(.0060,.0220,.0260,.0010,.01),MP.pas,MX((XP+XQ)/2,y,ZQ));B.done()}
{const B=new Body(SC),D=.080,cb=ZQ/D,sb=Math.sqrt(1-cb*cb),yJ=YC+D*sb,vd=mat('#5f6b69',.40,.25,{grain:.00004,gs:.022,cloud:.3,scr:.3,wear:.6,wcol:'#a3aaa8',id:'pzu'});
 const m=new THREE.Matrix4().makeBasis(V3(0,sb,cb),V3(-1,0,0),V3(0,-cb,sb)).setPosition(XP,YC,0);pinzaC(B,m,.0020,.0660,.0044,true);
 // articulación con su palomilla y vástago
 B.add(cyl(.0105,-.0085,.0085,.0012,34),vd,mul(MX(XP,yJ,ZQ),AXX)).add(rbox(.0110,.0180,.0100,.0016,.006),vd,mul(m,MX(.0690,0,0))).add(cyl(.0060,-.0104,-.0084,.0005,24),M.nik,mul(MX(XP,yJ,ZQ),AXX));wingAt(B,mul(MX(XP+.0085,yJ,ZQ),MX(0,0,0,0,0,-Math.PI/2)),M.nik,.006);
 B.add(lathe([[0,.0060],[.0072,.0060],[.0072,.0300],[.0050,.0325],[.0050,.1500],[0,.1500]],.0008,28,{cell:.02}),vd,MX(XP,yJ,ZQ));B.done()}
const SDA=new THREE.Group();SC.add(SDA);SDA.rotation.z=Math.PI/2;const SOB=sondaPt(SDA,.160);// el eje de la sonda, hacia −x; la punta, en el origen
/* ================= la mesa: termómetro, cronómetro y lo que no se usa ================= */
// sitio de cada cosa: apaisado y vertical. pes: la pesa que no cuelga; pe5: la de 5 kg, si va en otro sitio
// en vertical, el otro dinamómetro y el calibre quedan más a la izquierda, fuera de la vista de partida, para que el montaje se vea más grande
const LAY={S:{ter:[-.412,-.190,-.55],chr:[-.228,-.127,-.42],cil:[[-.172,-.243],[-.112,-.224]],pes:[-.250,-.252],din:[-.286,-.180,-.02],cal:[-.552,-.152,-.03]},T:{ter:[-.318,-.200,-.45],chr:[-.204,-.160,-.42],cil:[[-.150,-.243],[-.093,-.217]],pes:[-.198,-.272],pe5:[-.150,-.345],din:[-.700,-.250,.05],cal:[-.700,-.160,-.03]}};
const TER=termoMano(MX()),TGR=new THREE.Group();SC.add(TGR);TGR.add(TER.B.g,TER.d);
const CGR=new THREE.Group();SC.add(CGR);const MV=movs(2),CRO=cronoA(CGR,null,MV,0);
// su cordón: en apaisado, recogido a un lado, para que no se salga de la mesa; en vertical, hacia delante
const CTS=['S','T'].map(k=>{const B=new Body(CGR);correa(B,k==='S'?[[-7,31],[-7.8,38.5],[-18,41.5],[-31,37],[-42,27],[-46.5,14],[-46,3],[-52,-1],[-58,5],[-59,15],[-55,28],[-44,40.5],[-28,47.5],[-12,48],[1,45],[7,38.5],[6.5,31]]:CORD);B.done();return {k,B}});
const CBS=[]; // cable de la sonda: uno por cada sitio de la sonda y disposición
// del conector del termómetro, por arriba y a un lado, hasta la mesa; se asoma por el canto y va al mango de la sonda
for(const k of['S','T'])for(const l of[0,1]){const L=LAY[k],B=new Body(SC),q=mul(MX(L.ter[0],0,L.ter[1],0,L.ter[2]),TER.cz),c=V3(0,0,0).applyMatrix4(q),d=V3(0,1,0).transformDirection(q),e=XS-CIL[l].L+CIL[l].h-.160-.0915,r=.0019,a=t=>{const v=c.clone().addScaledVector(d,t);return [v.x,v.y,v.z]};
 cableAt(B,[a(-.003),a(.010),[c.x+.008,c.y+.023,c.z-.012],[c.x+.032,c.y+.009,c.z-.001],[c.x+.044,c.y-.043,c.z+.020],[c.x+.040,.036,c.z+.046],[c.x+.024,r+.0006,c.z+.076],[c.x+.009,r+.0002,c.z+.112],[(c.x+.004+e-.050)/2,r+.0002,c.z+.146],[e-.054,r+.0010,ZF-.012],[e-.052,.0140,ZF+.022],[e-.045,.0390,-.022],[e-.028,.0550,-.003],[e-.008,YC,0],[e+.004,YC,0]],M.cab,r);B.done();B.g.visible=false;CBS.push({k,l,B})}
