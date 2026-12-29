/* ================= aparatos del Laboratorio de Física ================= */
// Hechos con las fotos del laboratorio delante (carpeta 01_Fisica; las de Arquímedes, del 19 de septiembre de 2025), sin marcas y con los rótulos en español. Medidas en metros, sacadas de las fotos tomando como patrón la varilla de 10 mm y los tubos
// el azul de las bases es más oscuro y menos violeta que el del módulo común
MP.azu=mat('#24334e',.25,.04,Object.assign({},MP.azu.userData.o,{id:'azf',wear:.62,wcol:'#5d6370',dust:.045}));
const MF={
 niq:mat('#d2ccc2',.21,.94,{cloud:.40,scr:.42,dust:.03}),               // latón niquelado de las pesas: algo cálido
 nyl:mat('#eceae3',.42,0,{grain:.000010,gs:.02,cloud:.2}),              // nailon blanco de los tapones
 lam:mat('#b3262a',.36,0,{grain:.000006,gs:.02,cloud:.15,id:'lam'}),    // lámina roja del dinamómetro
 ind:mat('#c93321',.38,0,{grain:.000008,gs:.02,cloud:.1}),              // indicador
 ala:mat('#a9a8a4',.30,.92,{cloud:.25,scr:.2}),                         // varilla del dinamómetro
 mue:mat('#9ea1a4',.24,.95,{cloud:.2,id:'mue2'}),                       // alambre del muelle
 cue:mat('#43474b',.92,0,{grain:.00006,gs:.004,cloud:.2,dust:.02})};    // cordón fino trenzado, gris oscuro
/* ----- piezas curvas que no son un torneado entero ----- */
// teja: trozo de tubo entre los ángulos a0 y a1 (0, hacia +z), con su grueso: cara de fuera, de dentro y cantos
function teja(r0,r1,y0,y1,a0,a1,n=30,m=6){const P=[],N=[],I=[],U=[],cara=(r,s)=>{const o=P.length/3;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,c=Math.sin(a),d=Math.cos(a);for(let j=0;j<=m;j++){P.push(r*c,y0+(y1-y0)*j/m,r*d);N.push(s*c,0,s*d);U.push(s>0?i/n:1-i/n,j/m)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=o+i*(m+1)+j,b=a+1,c=a+m+1,d=c+1;if(s>0)I.push(a,c,b,b,c,d);else I.push(a,b,c,b,d,c)}},
 quad=(p,q)=>{const o=P.length/3;for(const v of p){P.push(...v);N.push(...q);U.push(0,0)}I.push(o,o+1,o+2,o,o+2,o+3)};cara(r1,1);cara(r0,-1);
 for(const [a,s] of[[a0,-1],[a1,1]]){const c=Math.sin(a),d=Math.cos(a),q=[s*d,0,-s*c],e=[[r0*c,y0,r0*d],[r1*c,y0,r1*d],[r1*c,y1,r1*d],[r0*c,y1,r0*d]];quad(s>0?[e[1],e[0],e[3],e[2]]:e,q)}
 for(const [y,s] of[[y0,-1],[y1,1]])for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,A=[r0*Math.sin(a),y,r0*Math.cos(a)],B=[r1*Math.sin(a),y,r1*Math.cos(a)],C=[r1*Math.sin(b),y,r1*Math.cos(b)],D=[r0*Math.sin(b),y,r0*Math.cos(b)];quad(s>0?[A,B,C,D]:[D,C,B,A],[0,s,0])}
 return geo(P,N,I,U)}
// texto o dibujo pegado a un cilindro de eje y: ángulo central a (0, hacia +z), ancho w sobre la superficie y alto h
const rotuloC=(B,R,y,a,w,h,k,f,id,op=1)=>{const W=Math.round(w*1000*k),H=Math.round(h*1000*k),t=canvasTex(W,H,(x,A,C)=>{x.clearRect(0,0,A,C);x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000);x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;const an=w/R;return B.add(new THREE.CylinderGeometry(R,R,h,24,1,true,a-an/2,an),mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,opacity:op,id:'rc'+id,order:3}),MX(0,y,0))};
/* ----- cordón fino trenzado: uv en metros, para que se vea el trenzado ----- */
const CORD=cordMat('cf','#6a6e73',{r:.00045,paso:.0021,cabos:4,L:.2,ro:.88,man:.8,man2:.85});
const cordon=(p,r=.00045,n=90,k=8,cerr=false)=>{const c=p[0].isVector3?p:p.map(q=>V3(...q)),cu=new THREE.CatmullRomCurve3(c,cerr,'centripetal'),g=new THREE.TubeGeometry(cu,n,r,k,cerr),u=g.attributes.uv,L=cu.getLength();for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L);return g};
// nudo: un lazo apretado de tres vueltas; s, tamaño
const nudoG=(s=.0011,r=.00042)=>{const p=[];for(let i=0;i<40;i++){const t=i/40*2*Math.PI;p.push(V3(s*(Math.sin(t)+2*Math.sin(2*t))*.36,s*(Math.cos(t)-2*Math.cos(2*t))*.36,-s*Math.sin(3*t)*.42))}return cordon(p,r,90,7,true)};
/* ----- dinamómetro de tubo, el de 2 N del laboratorio -----
   Gancho de alambre de 4 mm con su rosca y tuerca moleteada (la del cero); tubo de plástico transparente de pared gruesa con un tapón blanco a cada lado, cada uno con su tornillo; por dentro, delante, una lámina de color con el alcance; el muelle cuelga del extremo de la rosca y arrastra una varilla con un disco rojo de canto vivo, y la varilla sale por abajo y acaba en gancho.
   Origen: el punto del que cuelga. DT.z: de ahí al cero; DT.g: de ahí al fondo del gancho (donde se apoya lo que se cuelga), sin carga; DT.s: recorrido de la escala entera. o: n, alcance (N); m, p, l, k, dec: la escala, como en escala(); ga: hacia dónde mira el plano del gancho de arriba; cero: si se puede ajustar el cero. Entonces el gancho de arriba, con su rosca y con el lazo del que cuelga el muelle, y la tuerca van aparte, y cero(z, f) los mueve: z, lo que se ha enroscado el gancho (m), que es lo que baja el disco; f, de 0 a 1, lo floja que está la tuerca */
const DT={T0:.0425,L:.2310,R:.0088,ri:.0062,z:.1465,s:.100,g:.32385,yb:.2763},G_MUEL=(N,R,r,sg=18,k=6)=>{const n=N*sg,P=new Float32Array((n+1)*(k+1)*3),Q=new Float32Array(P.length),U=[],I=[];strip(n,k+1,I);for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){const a=i/sg*2*Math.PI,b=j/k*2*Math.PI,o=3*(i*(k+1)+j),c=Math.cos(b);Q[o]=c*Math.cos(a);Q[o+1]=Math.sin(b);Q[o+2]=c*Math.sin(a);U.push(i/n,j/k)}
  const pon=(A,y0,y1)=>{for(let i=0;i<=n;i++){const a=i/sg*2*Math.PI,y=y0+(y1-y0)*i/n,ca=Math.cos(a),sa=Math.sin(a);for(let j=0;j<=k;j++){const o=3*(i*(k+1)+j);A[o]=R*ca+r*Q[o];A[o+1]=y+r*Q[o+1];A[o+2]=R*sa+r*Q[o+2]}}return A};return {g(y0,y1){const g=geo(pon(P,y0,y1),Q,I,U);g.userData.rj=[[0,n+1,k+1,1]];return g},pon}};
function dinaT(par,o){const g=new THREE.Group(),sl=new THREE.Group(),gz=o.cero&&new THREE.Group(),gn=gz&&new THREE.Group();par.add(g);g.add(sl);if(gz)g.add(gz,gn);const B=new Body(g),S=new Body(sl),BZ=gz?new Body(gz):B,BN=gz?new Body(gn):B,T=DT.T0,E=T+DT.L,R=DT.R,ri=DT.ri,z0=-DT.z,yb=-DT.yb;
 // gancho de arriba: sube desde la rosca, se aparta del eje, pasa por encima del brazo y baja por el otro lado
 {const p=[[0,-37,0],[0,-30,0],[.3,-26.5,0],[2.2,-22.5,0],[4.2,-18,0],[4.6,-13,0],[4.6,-5,0],[4.1,-1.3,0],[2.4,1.45,0],[0,2.4,0],[-2.4,1.45,0],[-4.1,-1.3,0],[-4.6,-5,0],[-4.6,-15.5,0]].map(q=>q.map(mm)),m=MX(0,0,0,0,o.ga||0);BZ.add(tube(p,.0019,110,16),MP.cro,m).add(new THREE.SphereGeometry(.0019,16,10),MP.cro,mul(m,MX(-.0046,-.0155,0)))}
 BZ.add(rosca(.0016,.0020,-T-.0004,-.0350,.0007,{n:26,q:5}),M.nik).add(cyl(.0015,-T-.0236,-.0350,.0004,18,{cell:.03}),MF.ala); // rosca y, dentro del tubo, su extremo, del que cuelga el muelle
 BN.add(lathe([[.0021,-T+.0007],[.0060,-T+.0007],[.0063,-T+.0013],[.0063,-T+.0046],[.0058,-T+.0052],[.0021,-T+.0052]],.0003,96,{cl:true,mod:KN(38,.045),r0:.0056}),M.nik); // tuerca moleteada del cero
 // tapones y sus tornillos, que atraviesan la pared del tubo
 B.add(lathe([[0,-T-.0112],[ri-.0001,-T-.0112],[ri-.0001,-T+.0003],[0,-T+.0003]],.0005,48,{fs:2}),MF.nyl).add(lathe([[.0013,yb],[R-.0012,yb],[R-.0003,-E-.0006],[R-.0003,-E-.0001],[ri-.0001,-E-.0001],[ri-.0001,-E+.0104],[.0013,-E+.0104]],.0010,48,{cl:true,fs:3}),MF.nyl);
 for(const [y,a] of[[-T-.0058,o.gt??.62],[-E+.0056,o.gt??.62]])B.push(MX(0,y,0,0,a)).add(cyl(.0013,.0050,R-.0021,.0002,16),M.nik,AZ).add(ring(.0013,.0020,.0058,.00632,.0001,24),M.blk2,AZ),tornC(B,mul(MX(0,0,.0064),AZ),.00155,'ran',MF.ala,a+y*40),B.pop();
 // lámina de color, por dentro y por delante, con el alcance; el muelle queda detrás
 B.add(teja(ri-.00042,ri-.00018,-T-.0830,-T-.01125,-1.75,1.75,34,10),o.lam||MF.lam);rotuloC(B,ri-.00012,-T-.0475,0,.0105,.0340,24,(x,w,h)=>{x.fillStyle='#15171a';x.textAlign='center';x.textBaseline='alphabetic';x.font='700 6.2px '+FONT;x.fillText(o.n+' N',w/2,9.5);x.font='600 2.15px '+FONT;x.fillText((o.dv||'0,02')+' N',w/2,14.6)},'dt'+o.n);
 B.done();
 // tubo: pared gruesa, con los dos cantos pulidos
 const vt=Object.assign({a:.030,e:.78,p:3.0,k:1,col:'#8fa09d',ce:.75,cc:'#a9b7b4'},o.vt);glassCyl(g,ri,R,-E,-T,{n:48,edge:false,m:{a:vt.a,e:vt.e,p:vt.p,k:vt.k,col:vt.col}});for(const y of[-E,-T])wetMesh(g,ring(ri,R,y-.0003,y+.0003,.0002,48),glassMat({a:.34,e:vt.ce,p:1.6,col:vt.cc,side:THREE.DoubleSide}),4);
 // varilla con el disco indicador (se lee en su canto), lazo del muelle y gancho
 S.add(lathe([[0,z0-.0018],[.0017,z0-.0016],[.0047,z0-.00018],[.0047,z0+.00018],[.0017,z0+.0016],[0,z0+.0018]],.00012,44),MF.ind).add(cyl(.00105,yb-.0322,z0+.0106,.0003,18,{cell:.03}),MF.ala).add(new THREE.TorusGeometry(.0010,.00055,8,18),MF.ala,MX(0,z0+.0112,0));
 // lazos de los dos extremos del muelle: la última espira se mete hacia el eje y se dobla en un aro
 {const L=(B,yc,s)=>B.add(new THREE.TorusGeometry(.0034,.00036,6,30),MF.mue,MX(0,yc,0)).add(tube([[.0041,yc-s*.0034,0],[.0038,yc-s*.0034,.0015],[.0024,yc-s*.0034,.0024],[.0009,yc-s*.0034,.0014],[0,yc-s*.0034,0]],.00036,20,6),MF.mue);L(S,z0+.0112+.0034,-1);const q=gz?BZ:new Body(g);L(q,-T-.0218-.0034,1);q.done()}if(gz)BN.done();
 {const p=[[0,-31.6],[0,-33.2],[-.9,-36.2],[-3.4,-39.6],[-4.7,-43],[-3.7,-46.6],[0,-48.6],[3.4,-47.5],[5.7,-44.8],[6.9,-42.2]].map(q=>[mm(q[0]),yb+mm(q[1]),0]);S.add(tube(p,.00105,80,12),MF.ala).add(new THREE.SphereGeometry(.00105,12,8),MF.ala,MX(...p[p.length-1]))}S.done();
 const Z=escala(Object.assign({R:R+.00012,y0:z0,dn:true,u:DT.s*1000/o.m,m:o.m,x0:-.01,xn:-5.0,w:0,g:.095,H:3.0,an:1.4,op:.97,ink:'.04,.05,.06'},o.e));g.add(Z);
 // muelle: sus espiras se separan al estirarse, con el alambre siempre redondo
 const y0=-T-.0286,mg=G_MUEL(34,.0041,.00036),q=new Body(g);q.add(mg.g(y0,z0+.0180),MF.mue);q.done();const ms=q.casters[0];ms.frustumCulled=false;let ux=0,uz=0;const mue=()=>{const a=ms.geometry.attributes.position;mg.pon(a.array,y0-uz,z0+.0180-ux);a.needsUpdate=true;q.deforma(ms)};
 const O={g,sl,B,S,MB:q,E:Z,set(x){sl.position.y=-x;if(Math.abs(x-ux)>2e-6){ux=x;mue()}}};if(gz){O.Z=BZ;O.N=BN;O.cero=(z,f)=>{gz.position.y=-z;gz.rotation.y=-z/.0007*2*Math.PI;gn.position.y=.0011*f;gn.rotation.y=.0011*f/.0007*2*Math.PI;if(Math.abs(z-uz)>2e-6){uz=z;mue()}}}return O}
