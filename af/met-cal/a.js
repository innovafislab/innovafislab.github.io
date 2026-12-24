/* ================= calor latente y calor específico: materiales ================= */
const CS={
 fie:mat('#2d3a30',.97,0,{dust:0,id:'fie',frag:'{vec4 a=tz(96.,.13),b=tz(210.,.41),e=tz(17.,.6);float q=.42*a.r+.42*b.g+.16*e.b;diffuseColor.rgb*=.22+1.56*q;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.060,.078,.060),smoothstep(.62,.90,b.b)*.40);diffuseColor.rgb*=1.-.42*smoothstep(.62,.90,a.g);normal=incl(normal,grd(190.,.2).yz*.00045+grd(84.,.3).yz*.00065);float c=1.-abs(dot(normalize(vViewPosition),normal));diffuseColor.rgb+=vec3(.026,.032,.026)*c*c;}'}), // fieltro verde oscuro
 esp:mat('#36322f',.93,0,{dust:.02,id:'esp',frag:'{vec4 a=tz(150.,.21),b=tz(37.,.63),d=tz(9.,.1);diffuseColor.rgb*=(.80+.40*a.r)*(.86+.28*b.g)*(.92+.16*d.r);diffuseColor.rgb*=1.-.40*smoothstep(.77,.86,b.r);normal=incl(normal,grd(165.,.2).yz*.00020+grd(27.,.5).yz*.00035);float c=1.-abs(dot(normalize(vViewPosition),normal));diffuseColor.rgb+=vec3(.022,.027,.036)*c*c;}'}), // espuma negra de la tapa
 cor:mat('#0e0d0d',.95,0,{id:'cor'}), // hueco de los cortes y agujeros de la espuma
 blo:mat('#26221f',.44,0,{grain:.000030,gs:.014,cloud:.25,scr:.40,wear:.40,wcol:'#6a625a',id:'blq'}), // bloque de las hembrillas
 var:mat('#a98f68',.33,.86,{cloud:.35,scr:.35,dust:.04,id:'var'}), // varillas de latón, algo oxidadas
 hil:mat('#8a8279',.42,.70,{cloud:.34,scr:.10,dust:0,id:'hil',frag:'diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.74,.64),smoothstep(.40,.75,texture2D(tN,vec2(vOP.x*40.,.3)).g)*.6);'}), // hilo de la resistencia, de nicrom, algo tostado
 bal:mat('#aeb1b8',.40,.38,{grain:.000016,gs:.006,cloud:.16,scr:.22,wear:.25,wcol:'#d3d5d8',id:'bal'}),bab:mat('#a2a5ac',.36,.38,{grain:.000010,gs:.006,cloud:.12,scr:.18,id:'bab'}),
 pla:mat('#b4b1a8',.27,.92,{cloud:.14,scr:.35,brush:2,dust:.035,id:'plt',frag:'{vec4 a=tz(6.,.3),b=tz(31.,.7);float r=length(vOP.xz-vec2(.004,-.013)),an=smoothstep(.0030,.0004,abs(r-.0330-.004*(a.r-.5)))*smoothstep(.35,.70,b.g);roughnessFactor*=.90+.30*a.g+.55*an;diffuseColor.rgb*=1.+.07*an-.05*a.r;}'}), // plato de acero, con el cerco de algún vaso
 lbd:mat('#17191b',.30,0,{scr:.2,id:'lbd'})};

/* ================= el calorímetro ================= */
// Dos vasos de vidrio, uno dentro de otro, con fieltro entre ellos: el de fuera, de 600 mL; el de dentro, de 400 mL. El fieltro no cierra la vuelta: por delante, a través de los dos vidrios, se ve el hielo. Origen: el centro de su base, en la mesa
const KR=.0371,KRO=.0393,KY=.0066,KF=KY+.0024,KH=.1080,YTP=.1150,GK=new THREE.Group();SC.add(GK); // KR y KRO, radios del vaso de vidrio; KF, su fondo por dentro; YTP, lo que apoya en su borde
const SPK=.26,KR2=.0462,KO2=.0486,KH2=.1085; // hacia dónde miran los picos; radios y alto del vaso de fuera
const VF=vasoV(GK,{ri:KR2,ro:KO2,h:KH2,sp:SPK,n:-2,nf:9});{const B=new Body(GK),R=KO2+.00015;
 esmalte(B,R,.0250,.0860,12,(x,w,h)=>{x.fillStyle='rgba(238,241,239,.93)';for(const [t,v] of[['500',5],['400',4],['300',3],['200',2],['100',1]]){const y=h-v*15.0;x.fillRect(2.5,y-.3,11,.6);x.fillRect(2.5,y+7.2,6.5,.5);TXT(x,t,15,y+1.9,5.2,'left',600)}TXT(x,'mL',15,8.4,4.8,'left',600)},'kv',MX(0,.0480,0,0,SPK-1.02),12);
 esmalte(B,R,.0300,.0200,16,(x,w,h)=>{x.fillStyle='rgba(236,238,235,.95)';x.beginPath();x.roundRect(.4,.4,w-.8,h-.8,1.4);x.fill()},'kr',MX(0,.0560,0,0,SPK+1.18),12);
 esmalte(B,R,.0300,.0080,14,(x,w,h)=>{x.fillStyle='rgba(238,241,239,.93)';TXT(x,'600 mL',w/2,6.2,5.6,'center',700)},'kt',MX(0,.0745,0,0,SPK+1.18),12);B.done();B.g.traverse(q=>{if(q.isMesh)q.layers.set(6)})}
const VK=vasoV(GK,{ri:KR,ro:KRO,h:KH,sp:SPK,n:1,es:{p:[25,50,100],l:[3,5,8],n:100,n0:.5,m:300,H:4.2,x0:9,xr:-.2,g:.24,ink:'.93,.95,.95',op:.80}});VK.g.position.y=KY;
// fieltro: una tira que abraza el vaso de vidrio y se dobla por arriba, por encima del borde del de fuera; sus dos esquinas asoman delante
const FIE=new Body(GK);{const nT=132,T0=SPK+.60,T1=SPK+2*Math.PI-.56,e=.0030,P=[],N=[],U=[],I=[],sec=t=>{ // sección a un ángulo t: puntos [r, y] del lado de dentro, de abajo arriba
  const u=(t-T0)/(T1-T0),w=.5+.5*Math.sin(5*t+.7),v=.5+.5*Math.sin(8.3*t+2.1),k=Math.exp(-Math.pow(Math.min(u,1-u)/.10,2)),R=.0540+.0070*w+.0150*k,Y=.1150-.0030*v*(1-k)-.0095*k,b=.0400+.0004*v;return [[b,.0074],[b,.0260],[b+.0002,.0500],[b+.0003,.0720],[b+.0004,.0880],[b+.0006,.1000],[b+.0012,.1080],[b+.0036,.1124],[b+.0084,.1147],[.0545,.1158-.0010*k],[(.0545+R)/2+.0010,(.1158+Y)/2+.0012],[R,Y]]};
 const m=sec(T0).length,cur=t=>{const c=new THREE.CatmullRomCurve3(sec(t).map(q=>V3(q[0],q[1],0)),false,'centripetal'),o=[];for(let j=0;j<=30;j++){const p=c.getPoint(j/30),d=c.getTangent(j/30);o.push([p.x,p.y,d.y,-d.x])}return o};
 // contorno cerrado de la sección: cara de dentro, canto de arriba, cara de fuera y canto de abajo
 const ring_=t=>{const c=cur(t),n=c.length,o=[];for(let j=0;j<n;j++){const [x,y,a,b]=c[j];o.push([x,y,-a,-b])}const [x1,y1,a1,b1]=c[n-1];for(let k=1;k<4;k++){const f=k/4*Math.PI,ca=Math.cos(f),sa=Math.sin(f);o.push([x1+a1*e/2*(1-ca)-b1*e/2*sa,y1+b1*e/2*(1-ca)+a1*e/2*sa,-a1*ca-b1*sa,-b1*ca+a1*sa])}for(let j=n-1;j>=0;j--){const [x,y,a,b]=c[j];o.push([x+a*e,y+b*e,a,b])}o.push([c[0][0]+e/2,c[0][1]-.0004,0,-1]);o.push(o[0]);return o};
 let K=0;for(let i=0;i<=nT;i++){const t=T0+(T1-T0)*i/nT,o=ring_(t),s=Math.sin(t),c=Math.cos(t);K=o.length;o.forEach(([r,y,a,b],j)=>{P.push(r*s,y,r*c);N.push(a*s,b,a*c);U.push(i/nT,j/(K-1))})}
 for(let i=0;i<nT;i++)for(let j=0;j<K-1;j++){const a=i*K+j,b=a+K;I.push(a,a+1,b,b,a+1,b+1)}
 // cantos verticales de los dos extremos
 for(const [i,s] of[[0,-1],[nT,1]]){const o=P.length/3,t=T0+(T1-T0)*i/nT,q=ring_(t),tx=Math.cos(t)*s,tz=-Math.sin(t)*s;q.forEach(([r,y])=>{P.push(r*Math.sin(t),y,r*Math.cos(t));N.push(tx,0,tz);U.push(0,0)});const n=31,M=q.length;for(let j=0;j<n-1;j++){const a=o+j,b=o+j+1,c=o+(2*n+2-j),d=o+(2*n+1-j);if(s<0)I.push(a,c,b,b,c,d);else I.push(a,b,c,b,d,c)}}
 const g=geo(P,N,I,U);g.computeVertexNormals();FIE.add(g,CS.fie).add(lathe([[0,.0026],[.0440,.0026],[.0448,.0034],[.0446,.0060],[.0436,.0066],[0,.0066]],.0006,64,{cell:.007}),CS.fie);FIE.done()}

/* ----- la tapa y todo lo que lleva: se levanta para echar el hielo ----- */
const GL=new THREE.Group();GK.add(GL);const TAP=new Body(GL),TAR=new Body(GL),YL1=YTP+.0180; // TAP: la tapa; TAR: lo que lleva sujeto; YL1: cara de arriba de la tapa
const BKX=-.0030,BKZ=-.0130,BKA=.14,HEX=.0095,THX=-.0185,THZ=.0125,AGX=.0165,AGZ=.0130,YHI=.0180; // bloque de las hembrillas (x, z, giro), media separación entre ellas, agujero del termómetro y del agitador, y altura del eje de la espiral
{const a=(r,y0,y1,f=.0012)=>lathe([[0,y0],[r,y0],[r,y1],[0,y1]],f,84,{cell:.006});
 TAP.add(a(.0450,YTP+.0002,YL1),CS.esp).add(a(.0348,YTP-.0120,YTP+.0006),CS.esp);
 // corte de la espuma, de cuando se metió la resistencia; agujeros del termómetro y del agitador
 TAP.add(rbox(.0007,.0181,.0232,.0002,.006),CS.cor,MX(.0333*Math.sin(2.5),YTP+.00915,.0333*Math.cos(2.5),0,2.5));for(const [x,z] of[[THX,THZ],[AGX,AGZ]])TAP.add(ring(.0040,.0054,YL1-.0012,YL1+.00025,.0006,30),CS.esp,MX(x,0,z)).add(lathe([[.0044,YL1-.0002],[0,YL1-.0002]],.0001,24),CS.cor,MX(x,0,z));
 TAR.push(MX(BKX,0,BKZ,0,BKA));TAR.add(rbox(.0480,.0128,.0165,.0010,.006,2),CS.blo,MX(0,YL1+.0065,0));for(const s of[-1,1]){const m=MX(s*HEX,YL1+.0129,0);TAR.add(ring(.0021,.0036,-.0010,.0024,.0004,26),M.bra,m).add(lathe([[.0022,.0004],[0,.0004]],.0001,14),M.blk2,m);
  // varilla y, en su extremo, la tuerca y el tornillo que aprietan una punta del hilo
  TAR.add(cyl(.0030,YHI+.0104,YL1+.0010,.0006,24,{cell:.012}),CS.var,MX(s*HEX,0,0)).add(cyl(.0031,YHI+.0082,YHI+.0104,.0004,6),M.nik,MX(s*HEX,0,0,0,.4)).add(cyl(.0016,YHI+.0060,YHI+.0086,.0003,14),M.nik,MX(s*HEX,0,0)).add(cyl(.0029,YHI+.0048,YHI+.0068,.0005,22),M.nik,MX(s*HEX,0,0));
  tornC(TAR,MX(s*HEX,YHI+.0050,0,Math.PI,s),.0022,'ran',M.nik,.4)}
 TAR.pop()}
// la resistencia: un hilo de nicrom enrollado en espiral, tendido entre las puntas de las dos varillas y cerca del fondo, para que el agua la cubra siempre
{const n=25,r=.0043,l=.0172,p=[],o=(s,a)=>[s*HEX+.0021*Math.cos(a),YHI+.0077,.0021*Math.sin(a)];TAR.push(MX(BKX,0,BKZ,0,BKA));for(let i=0;i<=5;i++)p.push(o(-1,2.2-i*.62));p.push([-HEX+.0016,YHI+.0066,-.0012]);for(let i=0;i<=n*14;i++){const a=i/14*2*Math.PI,u=i/(n*14);p.push([-l/2+l*u,YHI-.0009*Math.sin(Math.PI*u)+r*Math.cos(a),r*Math.sin(a)])}p.push([HEX-.0016,YHI+.0066,.0012]);for(let i=5;i>=0;i--)p.push(o(1,Math.PI+2.2-i*.62));
 TAR.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>V3(...q)),false,'centripetal'),470,.00023,6,false),CS.hil);TAR.pop()}
// clavijas azules de los dos cables
const CLT=[[-1,158],[1,146]].map(([s,a])=>clav(TAR,mul(MX(BKX,YL1+.0152,BKZ,0,BKA),MX(s*HEX,0,0,-Math.PI/2)),'b',a));TAP.done();TAR.done();
// termómetro
const TMY=.1310,TER=termoV(GL,{y0:TMY,u:1.40});TER.g.position.set(THX+.0036,.0128,THZ+.0031);TER.g.rotation.set(-.026,.10,.030);
/* ----- agitador de vidrio, con el extremo de arriba doblado ----- */
const GA=new THREE.Group();GL.add(GA);GA.position.set(AGX,YL1,AGZ);{const c=new THREE.CatmullRomCurve3([[.0012,-.1160,0],[.0010,-.0800,0],[0,-.0200,0],[-.0006,.0300,0],[-.0010,.0560,.0002],[-.0008,.0660,.0008],[.0030,.0730,.0026],[.0110,.0760,.0058],[.0210,.0765,.0092],[.0245,.0800,.0108]].map(p=>V3(...p)),false,'centripetal'),g=new THREE.TubeGeometry(c,90,.0030,20,false),m=vNeu({a:.05,e:.92,p:1.5,k:1.25,col:'#a8b2b1'},.45);wetMesh(GA,g,vNeu({a:.04,e:.62,p:1.6,k:.8,col:'#b4bdbb',side:THREE.BackSide},.45),2);wetMesh(GA,g,m,4);for(const t of[0,1]){const q=wetMesh(GA,new THREE.SphereGeometry(.0030,20,14),m,4);q.position.copy(c.getPointAt(t))}
 const z=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0085,.0800,10,1).translate(.004,.040,.002),new THREE.MeshBasicMaterial({visible:false}));z.userData={k:'agi',pick:true,noFit:true,noFis:true};GA.add(z)}

/* ================= el hielo picado ================= */
// Trozos irregulares: cada uno tiene su sitio en el vaso de la balanza (A) y en el calorímetro (B), y su tamaño según lo que le queda por fundir. Se dibujan como un solo cuerpo cuya forma se rehace
const NH=92,HIE={n:NH,r:[],q:[],A:[],B:[],f:[]};
const HGE=(()=>{ // la forma: un icosaedro partido y deformado, distinto en cada trozo, con las caras casi planas
 const ic=new THREE.IcosahedronGeometry(1,1),p=ic.attributes.position,key=new Map(),V=[],F=[];for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join();if(!key.has(k)){key.set(k,V.length);V.push(V3(p.getX(i),p.getY(i),p.getZ(i)).normalize())}F.push(key.get(k))}
 const rn=(s=>()=>{s=(s*48271)%2147483647;return s/2147483647})(77123),nv=V.length,S=[];for(let i=0;i<NH;i++){const pl=[];for(let j=0;j<7;j++)pl.push([V3(rn()-.5,rn()-.5,rn()-.5).normalize(),.62+.34*rn()]);const sx=.82+.4*rn(),sy=.74+.3*rn(),o=[];for(const v of V){let d=1.12;for(const [n,h] of pl){const c=v.dot(n);if(c>.05)d=Math.min(d,h/c)}o.push(V3(v.x*d*sx,v.y*d*sy,v.z*d))}S.push(o)}
 return {nv,F,S}})();
{const rn=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(20261223);
 for(let i=0;i<NH;i++){HIE.r.push(.0046+.0036*Math.pow(rn(),.8));HIE.q.push(new THREE.Quaternion().setFromEuler(new THREE.Euler(rn()*6.28,rn()*6.28,rn()*6.28)));HIE.f.push(.55+.45*rn())}
 // volumen: 100 g de hielo ocupan 109 cm³ de sólido
 const V=HIE.r.reduce((s,r)=>s+4/3*Math.PI*r*r*r,0),k=Math.cbrt(109e-6*.80/V);HIE.r=HIE.r.map(r=>r*k);
 // lo que ocupa de verdad cada trozo, ya girado: hacia los lados, hacia abajo y hacia arriba
 const X=HIE.r.map((r,i)=>{let a=0,b=0,c=0;for(const v of HGE.S[i]){const p=v.clone().applyQuaternion(HIE.q[i]).multiplyScalar(r*1.10*1.03);a=Math.max(a,Math.hypot(p.x,p.z));b=Math.max(b,-p.y);c=Math.max(c,p.y)}return [a,b,c]});HIE.X=X;
 // se dejan caer uno a uno: cada trozo se queda en el sitio más bajo de los que prueba. R(y): radio libre a esa altura; obs: lo que cuelga dentro, [x, z, radio, altura a la que empieza]
 const pila=(R,y0,ord,obs)=>{const L=[];for(const i of ord){const r=HIE.r[i]*.86,[ea,eb,ec]=X[i];let b=null;for(let t=0;t<160;t++){const a=rn()*6.2832,h=Math.sqrt(rn())*(R(y0)-ea),x=h*Math.cos(a),z=h*Math.sin(a);let y=y0+eb;for(const p of L){const d2=(p[0]-x)**2+(p[2]-z)**2,s=(p[3]+r)*.93;if(d2<s*s)y=Math.max(y,p[1]+Math.sqrt(s*s-d2))}
   if(obs.some(o=>y+ec>o[3]&&Math.hypot(x-o[0],z-o[1])<o[2]+ea*.92))continue;if(!b||y<b[1])b=[x,y,z,r]}L.push(b||[0,-1,0,r]);L[i+'_']=L[L.length-1]}return HIE.r.map((_,i)=>L[i+'_']).map(p=>V3(p[0],p[1],p[2]))};
 const o1=[...Array(NH).keys()],o2=o1.slice().sort((a,b)=>HIE.f[a]-HIE.f[b]);HIE.A=pila(y=>.0313,.0032,o1,[]);HIE.B=pila(y=>KR-.0012,KF+.0006,o2,[...[-1,0,1].map(k=>[BKX+k*.0065*Math.cos(BKA),BKZ-k*.0065*Math.sin(BKA),.0046,YHI-.0050]),...[-1,1].map(k=>[BKX+k*HEX*Math.cos(BKA),BKZ-k*HEX*Math.sin(BKA),.0032,YHI+.0046]),[THX+.0030,THZ+.0026,.0045,.0110],[AGX,AGZ,.0055,.0150]])}
const HIM=(()=>{const n=NH*HGE.F.length,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aO',new THREE.BufferAttribute(new Float32Array(n),1));g.setAttribute('aL',new THREE.BufferAttribute(new Float32Array(n*3),3));
 // hielo: por cada cara se ve la sala doblada por la refracción y, dentro, zonas blancas de burbujas; la superficie mojada refleja la ventana
 const m=wetMat({transparent:false,depthWrite:true,side:THREE.FrontSide,uniforms:{tN:{value:NOISE},uMo:{value:1},uE0:{value:V3(...(BAKE.E0||[.9,.95,1]))}},vertexShader:'attribute float aO;attribute vec3 aL;varying vec3 vW,vN,vL;varying float vO;void main(){vL=aL;vO=aO;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:WETG+`varying vec3 vW,vN,vL;varying float vO;uniform sampler2D tN;uniform float uMo;uniform vec3 uE0;void main(){vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN);vec4 a=texture2D(tN,vL.xy*23.+vL.z*11.),b=texture2D(tN,vL.zy*7.+vL.x*5.);N=normalize(N+(vec3(a.r,a.g,b.r)-.5)*.17);float c=clamp(dot(N,V),0.,1.),F=fres(c,.022);
  vec3 g=refract(-V,N,.763),h=normalize(g-N*.30+(vec3(b.g,a.b,a.r)-.5)*.30),R=reflect(-V,N);
  // s: lo que devuelve su interior, lleno de burbujas y grietas; t: la sala, a través de lo que está limpio
  vec3 s=uE0*(.215+.085*N.y-.050*N.x+.020*N.z)*vec3(.845,.885,.905),t=salaE(vW,h,2.4)*vec3(.94,.99,1.);
  float w=clamp(.22+.78*smoothstep(.34,.68,b.r*.7+a.b*.3)+.30*(1.-c),0.,1.);t=mix(t,s,.30);vec3 q=mix(t*.96,s,w)*(.90+.20*a.g);q=q*(1.-F)*vO+sua(salaE(vW,R,1.4))*F*3.2*uMo*mix(.40,1.,vO);gl_FragColor=vec4(enc(tm(q)),1.);}`});
 const q=new THREE.Mesh(g,m);q.frustumCulled=false;q.userData.noFis=true;q.userData.noFit=true;SC.add(q);return q})();
// P(i): sitio del trozo i; z(i): su tamaño (0…1); ao(i, y): lo tapado que está; G(i): giro; pil: están amontonados, y cada uno tapa a los que tiene al lado
const HV=V3(),HQ_=new THREE.Quaternion();function hieloG(P,z,ao,G,pil){const g=HIM.geometry,CC=[],A=g.attributes.position.array,B=g.attributes.normal.array,O=g.attributes.aO.array,L=g.attributes.aL.array,{F,S,nv}=HGE,W=new Array(nv);let k=0;if(pil)for(let i=0;i<NH;i++){const c=z(i),p=P(i);CC.push(c<.02||!p?null:[p.x,p.y,p.z,HIE.r[i]*c])}const OV=new Float32Array(nv);for(let i=0;i<NH;i++){const c=z(i),r=HIE.r[i]*c*1.10,p=P(i),q=HIE.q[i];if(c<.02||!p){for(let j=0;j<F.length;j++){A[3*k]=A[3*k+2]=0;A[3*k+1]=-9;k++}continue}HQ_.copy(q);const e=G&&G(i);if(e)HQ_.premultiply(e);for(let j=0;j<nv;j++)W[j]=HV.copy(S[i][j]).multiplyScalar(r).applyQuaternion(HQ_).add(p).clone();
  OV.fill(1);if(pil){const N=[];for(let j=0;j<NH;j++)if(j!==i&&CC[j]&&Math.hypot(CC[j][0]-p.x,CC[j][1]-p.y,CC[j][2]-p.z)<r+CC[j][3]*1.7)N.push(CC[j]);for(let j=0;j<nv;j++){const v=W[j];let o=1;for(const n of N){const d=Math.hypot(n[0]-v.x,n[1]-v.y,n[2]-v.z)/n[3],e=cl((1.62-d)/.80,0,1);o*=1-.38*e*e*(n[1]>v.y?1.15:.70)}OV[j]=o}}
  for(let j=0;j<F.length;j+=3){const a=W[F[j]],b=W[F[j+1]],d=W[F[j+2]],ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z,vx=d.x-a.x,vy=d.y-a.y,vz=d.z-a.z;let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;[a,b,d].forEach((v,t)=>{const ex=(v.x-p.x)/r,ey=(v.y-p.y)/r,ez=(v.z-p.z)/r;let mx=nx*.62+ex*.38,my=ny*.62+ey*.38,mz=nz*.62+ez*.38;const m=Math.hypot(mx,my,mz)||1;A[3*k]=v.x;A[3*k+1]=v.y;A[3*k+2]=v.z;B[3*k]=mx/m;B[3*k+1]=my/m;B[3*k+2]=mz/m;O[k]=ao(i,v.y)*OV[F[j+t]]*(.78+.22*(my/m*.5+.5));const s=S[i][F[j+t]];L[3*k]=s.x*HIE.r[i]+i*.013;L[3*k+1]=s.y*HIE.r[i];L[3*k+2]=s.z*HIE.r[i]-i*.007;k++})}}
 for(const n of['position','normal','aO','aL'])g.attributes[n].needsUpdate=true}

/* ================= la balanza y el vaso del hielo ================= */
// Balanza de bolsillo, 127 × 106 × 19 mm, con el plato de acero. Origen: el centro, en la mesa; +z, hacia las teclas. Lo que enseña: «cifras|unidad»; vacío, apagada
const BAD=new Disp(560,200,(x,w,h,t)=>{const [s,U]=t.split('|'),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a9572');g.addColorStop(1,'#97a27d');x.fillStyle=g;x.fillRect(0,0,w,h);const k=2.35;if(!U)return;seg7Text(x,452-seg7W(s)*k,38,s,k,lcdInk,lcdOff);x.fillStyle=lcdInk;x.textBaseline='alphabetic';x.textAlign='left';x.font='700 '+(U==='g'?62:46)+'px '+FONT;x.fillText(U,U==='g'?474:462,160)});
const GB=new THREE.Group(),BLT=[];SC.add(GB);const BLZ=new Body(GB),YPL=.0206,ZPL=-.0110;{const cj=(w,d,r)=>redon([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]],r,6),F=MX(0,0,0,-Math.PI/2);
 for(const x of[-1,1])for(const z of[-1,1])BLZ.add(cyl(.0050,.0001,.0022,.0006,18),M.gom,MX(x*.043,0,z*.053));
 BLZ.add(extR(cj(106,127,9),.0150,.0030,4),CS.bal,mul(MX(0,.0018,0),F)).add(rbox(.0920,.0040,.0920,.0010,.012),M.pla,MX(0,.0180,ZPL)).add(extR(cj(100,100,6.5),.0016,.0006,3),CS.pla,mul(MX(0,YPL-.0016,ZPL),F));
 // hueco de la pantalla y teclas
 BLZ.add(extR(cj(37,14.6,2.2),.0008,.0003,2),CS.lbd,mul(MX(0,.0164,.0527),F));for(const [x,z,t] of[[-.0415,.0525,0],[-.0285,.0520,1],[.0285,.0520,2],[.0415,.0525,3]]){BLZ.add(ring(.0043,.0051,.0160,.01695,.0002,34),CS.lbd,MX(x,0,z));const g=new THREE.Group();GB.add(g);const b=new Body(g);b.add(lathe([[0,.0160],[.0044,.0160],[.0044,.0174],[.0038,.0179],[0,.0179]],.0005,34),CS.bab,MX(x,0,z));
  rotulo(b,.0080,.0080,30,(c,w,h)=>{c.strokeStyle=c.fillStyle='rgba(70,72,80,.85)';c.lineWidth=.5;if(t===0){c.beginPath();c.arc(4,4.2,1.7,-.95,4.09);c.stroke();c.beginPath();c.moveTo(4,1.8);c.lineTo(4,4);c.stroke()}else TXT(c,['','M','PCS','T'][t],4,t===2?4.9:5.3,t===2?2.5:3.7,'center',600)},'blt'+t,MX(x,.01796,z,-Math.PI/2));b.done();const zo=new THREE.Mesh(new THREE.CylinderGeometry(.0062,.0062,.006,16).translate(x,.0200,z),new THREE.MeshBasicMaterial({visible:false}));zo.userData={pick:true,k:'blt'+t,noFit:true,noFis:true};GB.add(zo);BLT.push({g,B:b})}
 BLZ.done()}
const BAP=dispMesh(GB,.0318,.01136,dispMat(BAD.t),MX(0,.01735,.0527,-Math.PI/2));BAP.userData.noFit=true;
// vaso de vidrio de 250 mL con el hielo; origen: el centro de su base
const GC=new THREE.Group();SC.add(GC);const MVA=94.3,CRI=.0322,CRO_=.0343,CHV=.0900,CSP=-1.9,CUB=vasoV(GC,{ri:CRI,ro:CRO_,h:CHV,sp:CSP,n:1,es:{p:[25,50,50],l:[4,7.5,7.5],n:50,n0:.5,m:200,H:4.4,x0:3,xr:-5.7,g:.26,ink:'.94,.96,.96',op:.92}}),CUZ=zonaV(GC,'cub',CRO_+.002,0,CHV+.002); // MVA: lo que pesa vacío (g)
// el hielo se dibuja aparte y no da sombra: la da esta pieza, que no se ve
const HSO=new Body(GC);HSO.add(lathe([[0,.0060],[.0240,.0060],[.0262,.0120],[.0262,.0380],[.0190,.0500],[0,.0520]],.0020,24),M.wht);HSO.done();HSO.g.traverse(q=>{if(q.isMesh){q.layers.set(1);q.raycast=()=>{};q.userData.noFit=q.userData.noFis=true}});

/* ================= fuente, polímetros y cronómetro ================= */
const SRC=fuenteDC({k:'src',cl:{p:[['r',-84]],n:[['b',-97],['b',-64]]}});
const PA=polimetro({k:'pa',col:'na',pos:'DCA10',cl:{'10A':['r',-128],COM:['b',-56]}}),PV=polimetro({k:'pv',col:'na',pos:'DCV20',cl:{COM:['b',-70],V:['r',-52]}});
const GR=new THREE.Group();SC.add(GR);const CRO=cronoA(GR,MX(0,0,0));
// clavija suelta: la que cierra el circuito, en el borne + de la fuente
const GP=new THREE.Group();SC.add(GP);const CVS=new Body(GP),CVE=clav(CVS,MX(0,0,0),'r',-112);CVS.add(cyl(.0019,-.0190,.0006,.0006,18,{cell:.004}),M.nik,AZ).add(lathe([[.0019,-.0165],[.0023,-.0120],[.0023,-.0070],[.0019,-.0025]],.0004,18),M.bra,AZ);CVS.done();
/* ================= cables ================= */
// Rojos, del + de la fuente al amperímetro y al voltímetro; azules, del amperímetro a la resistencia, de ella al − de la fuente y del voltímetro al −
const HZ=haz(SC,{V1:['r',110],V2:['b',110]}),HM=haz(SC,{R:['r',110],B1:['b',120],B2:['b',130]},{mov:true}),HR=haz(SC,{N:['n',90]},{r:.0032});
const RT={pa:mesaT(0,0,0,'CORRIENTE','I, en amperios',.100),pv:mesaT(0,0,0,'TENSIÓN','V, en voltios',.100)};
/* ================= lo que se mueve ================= */
movil(...CRO.bt.map(b=>b.g),...BLT.map(b=>b.g));mueven();const MOV=[TAP,TAR,TER.B,CVS,HM.B]; // MOV: lo que cambia de sitio en las animaciones
