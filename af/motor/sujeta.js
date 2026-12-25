/* ================= los soportes del laboratorio: nuez gris, pinza universal, mordaza de mesa y base de tonel ================= */
// Medidos en la foto del montaje de cuerdas (carpeta 08_FAI_IMec, 20 de septiembre de 2024), tomando como patrón la varilla de 10 mm. Sin marcas. Va detrás de phy.js y fino.js
MP.esm=mat('#575d5f',.27,.05,{cloud:.25,scr:.35,wear:.36,wcol:'#8f9392',dust:.045,id:'esm',frag:'{float w=clamp((.0016/gW-.7)/1.6,0.,1.);vec4 a=tz(11.,0.);float cr=tz(31.,.4).r;if(w>0.)normal=incl(normal,(grd(11.,0.).yz*.00009+grd(31.,.4).yz*.000024)*w);float d=smoothstep(.785,.81,tz(5.3,.6).r*.55+cr*.45);diffuseColor.rgb=mix(diffuseColor.rgb*(.90+.18*a.g),vec3(.30,.30,.29),d);roughnessFactor=mix(roughnessFactor,.58,d);}'}); // fundición esmaltada de gris oscuro, con saltados
MP.ngm=mat('#262b2f',.40,.05,{grain:.000040,gs:.020,cloud:.28,scr:.35,wear:.32,wcol:'#6a7072',dust:.06,id:'ngm'});       // la de la mordaza de mesa, casi negra
MP.plt=mat('#a7a69f',.50,0,{grain:.000024,gs:.020,cloud:.22,scr:.30,wear:.30,wcol:'#c9c8c2',dust:.05,id:'pltg'});       // plástico gris de los tornillos
MP.gal=mat('#c0c0bb',.36,.90,{brush:2,cloud:.35,scr:.42,dust:.05,id:'gal'});                                          // acero de las varillas cuadradas
MP.gto=mat('#8f9a9c',.44,.04,{grain:.000030,gs:.016,cloud:.25,scr:.35,wear:.35,wcol:'#c0c6c6',dust:.05,id:'gto'});     // pintura gris azulada de la base
MP.lat=mat('#a98a4c',.34,.90,{cloud:.40,scr:.35,dust:.04,id:'lat'});                                                  // latón viejo
// contorno (mm) con las esquinas redondeadas: r, el radio, o el tercer dato de cada punto
const esqR=(P,r=1.5,n=3)=>{const o=[],L=P.length;P.forEach((b,i)=>{const a=P[(i+L-1)%L],c=P[(i+1)%L],u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),k=Math.min(b[2]??r,lu*.48,lv*.48);if(k<.05){o.push([b[0],b[1]]);return}for(let j=0;j<=n;j++){const s=j/n,t=1-s,x=e=>t*t*(b[e]+u[e]/lu*k)+2*t*s*b[e]+s*s*(b[e]+v[e]/lv*k);o.push([x(0),x(1)])}});return o};
// pieza colada: el contorno, entre las alturas z0 y z1 (mm), con los cantos redondeados (b)
const colada=(P,z0,z1,b=1.4,o={})=>{const s=new THREE.Shape(esqR(P,o.r,o.n).map(q=>new THREE.Vector2(mm(q[0]),mm(q[1])))),e=mm(b),d=mm(z1-z0)-2*e;for(const h of o.h||[]){const c=new THREE.Path();c.absarc(mm(h[0]),mm(h[1]),mm(h[2]),0,2*Math.PI,true);s.holes.push(c)}return crease(new THREE.ExtrudeGeometry(s,{depth:d,steps:Math.max(1,Math.round(d/.009)),bevelEnabled:true,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:o.k||2,curveSegments:14}).translate(0,0,mm(z0)+e),o.a||46)};
/* ----- tornillo de plástico gris: rosca gorda y cabeza en forma de pala, que se afina hacia el borde. El eje y de m sale de la pieza; y = 0, la punta, que aprieta la varilla; L: de la punta a la pala; a: giro de la pala; k: tamaño de la pala ----- */
const G_PAG=(()=>{const g=colada([[-9.6,-.5],[-11.4,2.2],[-11,13.2],[11,13.2],[11.4,2.2],[9.6,-.5]],-2.7,2.7,1,{r:1.5}),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*(1-.42*cl(p.getY(i)/.0132,0,1)));return g})();
const tornG=(B,m,L,a=0,k=1,mt=MP.plt)=>{B.add(rosca(.0053,.0064,.0012,L-.0006,.0026,{n:24,q:5}),mt,m).add(cyl(.0053,0,L,.0007,20,{cell:.03}),mt,m).add(cyl(.0071,L-.0016,L+.0016,.0009,32),mt,m).add(G_PAG,mt,mul(m,MX(0,L+.0006,0,0,a),new THREE.Matrix4().makeScale(k,k,1)));return B};
/* ----- nuez de fundición, con dos mordazas en C cruzadas; en cada una, la varilla se apoya en una muesca en V y un tornillo la aprieta -----
   Origen: el eje de la varilla vertical (y). La otra es horizontal, va según x y pasa a dz por delante (z). o.q: la vertical es cuadrada, de 12 mm; su tornillo sale hacia atrás (−z); o.s: el lado cerrado de su mordaza (1, −x); o.c: el de la horizontal, por arriba (1) o por abajo (−1); o.a, o.b: giro de las palas */
function nuezG(B,m,o={}){const dz=o.dz??.028,D=dz*1000,s=o.s??1,c=o.c??1,q=o.q,x0=q?6:2.6,h=q?2.6:4.47,ap=q?8.6:7.07,Y=D-9.2,Z=o.z||0;B.push(m);
 // la de la varilla vertical: abierta hacia un lado; la muesca, en el lomo que separa las dos varillas, y enfrente, su tornillo
 B.push(MX(0,Z,0));B.add(colada([[-16.5,-25.5],[11.5,-25.5],[11.5,-15],[-8.4,-15],[-8.4,x0],[-h,x0,.4],[0,ap,.4],[h,x0,.4],[11.5,x0],[11.5,Y],[-16.5,Y]].map(p=>[s*p[0],p[1],p[2]]),-15,15,1.5,{r:2.6}),MP.esm,MX(0,0,0,Math.PI/2));
 tornG(B,MX(0,0,-(q?.0060:.0050),-Math.PI/2),.0275,o.a??.5);B.pop();
 // la de la horizontal: abierta hacia delante, con el tornillo por arriba
 B.add(colada([[-(D-10.5),-17],[11.5,-17],[11.5,-2.6],[8.6,-2.6,.5],[7.0,-4.4,.5],[4.47,-2.6,.4],[0,-7.07,.4],[-4.47,-2.6,.4],[-8.2,-2.6],[-8.2,14],[11.5,14],[11.5,23.5],[-(D-10.5),23.5]].map(p=>[p[0],c*p[1],p[2]]),-14,14,1.5,{r:2.6}),MP.esm,MX(0,0,dz,0,-Math.PI/2));
 tornG(B,mul(MX(0,c*.0050,dz),MX(0,0,0,0,0,c>0?0:Math.PI)),.0290,o.b??.4);B.pop();return B}
/* ----- pinza universal: dos mordazas de fundición forradas de corcho, que cierra un tornillo con su travesaño, y una varilla de 10 mm unida por una articulación -----
   Origen: el eje (z) de lo que sujeta, de radio r; el cuerpo va hacia −x, con la articulación a PIG. o.a: ángulo de la varilla con la prolongación del cuerpo; o.L: hasta dónde llega, desde la articulación; o.t: latón (1) o acero (0). Devuelve dónde está la articulación y hacia dónde va la varilla */
const PIG=.0920;
function pinzaG(B,m,o={}){const r=(o.r||.008)*1000,G=PIG*1000,L=o.L??.12,a=o.a||0,mt=o.t?MP.lat:M.nik,K=o.k||MP.esm;B.push(m);B.push(MX(-PIG,0,0));
 // articulación: ojo, eje con ranura, su palanquita y el casquillo de la varilla
 B.add(lathe([[0,-.0068],[.0096,-.0068],[.0096,.0068],[0,.0068]],.0014,40,{fs:2}),K,AZ);B.push(MX(0,0,.0068));tornC(B,mul(MX(0,0,.0004),AZ),.0044,'ran',mt,.7);B.pop();B.add(cyl(.0062,.0066,.0076,.0004,28),mt,AZ).add(cyl(.0062,.0066,.0076,.0004,28),mt,mul(MX(0,0,0,0,Math.PI),AZ));
 B.add(cyl(.0017,.004,.0215,.0006,14),mt,MX(-.0020,0,-.0010,0,0,-.55));
 const v=MX(0,0,0,0,0,Math.PI/2+a);B.add(lathe([[0,.0070],[.0072,.0070],[.0068,.0260],[0,.0260]],.0012,30,{fs:2}),K,v).add(cyl(.0050,.0240,L,.0009,26,{cell:.03}),M.ste,v);
 // cuerpo: del ojo a los dos ejes de las mordazas
 B.add(colada([[4,-5.4],[17,-5.6],[25,-13.2],[41,-13.2],[45,-6],[45,6],[41,13.2],[25,13.2],[17,5.6],[4,5.4]],-4.3,4.3,1.3,{r:4}),K);
 for(const s of[1,-1]){const f=P=>P.map(p=>[p[0],s*p[1],p[2]]);
  // dos quijadas abrazan el cuerpo en el eje y se juntan en el brazo; al final, dos dedos por mordaza
  for(const z of[[4.5,8.6],[-8.6,-4.5]])B.add(colada(f([[27,15.5],[27.5,4.5],[38,1.8],[50,5.5],[60,8.4],[60,17.6],[50,18.6],[38,19],[31,19]]),z[0],z[1],1.1,{r:4}),K);
  B.add(colada(f([[46,6.4],[58,8.2],[G-16,r+3.2],[G-6,r+2.4],[G+4,r+2.4],[G+5,r+6],[G-3,r+10.4],[G-18,r+11],[62,18],[47,18.4]]),-5.6,5.6,1.7,{r:3.2}),K);
  B.add(colada(f([[G-9,r+3],[G+3.4,r+3],[G+3.4,r+7.6],[G-7,r+8.6]]),-13,13,1.4,{r:2}),K);
  {const A=[],C=[],n=9,q=(R,t)=>[G+R*Math.cos(t),R*Math.sin(t)];for(let i=0;i<=n;i++)A.push(q(r+1.55,.80+1.75*i/n));for(let i=n;i>=0;i--)A.push(q(r+4.7+(i===n?-1.2:i===0?-1.2:0),.80+1.75*i/n));for(let i=0;i<=n;i++)C.push(q(r+.06,.90+1.55*i/n));for(let i=n;i>=0;i--)C.push(q(r+1.62,.90+1.55*i/n));
   for(const z of[[-13,-4.8],[4.8,13]]){B.add(colada(f(A),z[0],z[1],.8,{r:.4,n:1}),K).add(colada(f(C),z[0]+.8,z[1]-.8,.2,{r:.2,n:1,k:1}),CORCHO)}}
  // remache del eje
  for(const z of[1,-1])B.add(lathe([[0,.0084],[.0046,.0084],[.0044,.0096],[.0030,.0104],[0,.0106]],.0005,26,{fs:2}),mt,mul(MX(.0360,s*.0098,0,0,z>0?0:Math.PI),AZ))}
 // tornillo que cierra la pinza, con su travesaño
 {const q=MX(.0515,0,0,0,0,-.16);B.add(rosca(.0024,.0030,-.0255,.0330,.0015,{n:16,q:5}),mt,q).add(cyl(.0024,-.0262,.0335,.0005,18,{cell:.03}),mt,q).add(cyl(.0040,.0315,.0405,.0009,24),mt,q).add(cyl(.0016,-.0135,.0135,.0006,16,{cell:.02}),mt,mul(q,MX(0,.0360,0),MX(0,0,0,Math.PI/2+.5)))}
 B.pop();const j=V3(-PIG,0,0).applyMatrix4(m),d=V3(-Math.cos(a),-Math.sin(a),0).transformDirection(m);B.pop();return {j,d}}
/* ----- mordaza de mesa: cuerpo de fundición con un canal por delante, donde entra la varilla; una pala la aprieta y un husillo con argolla aprieta la mesa. x: posición; zf: canto; th: grosor del tablero. La varilla pasa por zf + MGZ (redonda) ----- */
const MGZ=.0160;
function mordG(B,x,zf,th,o={}){const K=MP.ngm,T=th*1000,q=o.q?6:5;B.push(MX(x,0,zf));
 // lomo y quijada de arriba, en una pieza (contorno visto de lado: X, hacia fuera de la mesa; Y, hacia arriba)
 const X=mul(MX(0,0,0,0,-Math.PI/2)),y0=(o.y0||0)*1000,w=17.5;
 B.add(colada([[-25,y0+.1],[-25,11.5],[-20,14.5],[6,14.5],[9.6,11],[9.6,-74],[9.6,-90],[-31,-90],[-31,-78.5],[-26,-75.5],[2.6,-75.5],[2.6,y0+.1,.6]],-w,w,1.6,{r:2.4}),K,X);
 // las dos mejillas del canal y el puente por el que pasa la pala
 for(const s of[-1,1])B.add(colada([[7,14.5],[31,14.5],[35,10],[35,-52],[24,-80],[7,-84]],Math.min(s*7.6,s*w),Math.max(s*7.6,s*w),1.5,{r:3}),K,X);
 B.add(colada([[24.4,-16],[35,-16],[35,-46],[24.4,-46]],-10,10,1.2,{r:1.5}),K,X);
 {const m=mul(MX(0,-.0310,MGZ+mm(q)),MX(0,0,0,Math.PI/2));B.add(rosca(.0053,.0064,.0010,.0215,.0026,{n:24,q:5}),MP.plt,m).add(cyl(.0053,0,.0220,.0007,24,{cell:.02}),MP.plt,m).add(lathe([[0,.0196],[.0098,.0196],[.0104,.0206],[.0098,.0262],[0,.0268]],.0010,44,{fs:2}),MP.plt,m).add(G_PAG,MP.plt,mul(m,MX(0,.0246,0,0,o.a??-1.1),new THREE.Matrix4().makeScale(1.55,1.05,1.15)))}
 // husillo de abajo, con su plato y su argolla de alambre
 {const z=-.0165,p=-th;B.add(rosca(.0034,.0041,-.1180,p-.0030,.0020,{n:18,q:5}),M.nik,MX(0,0,z)).add(cyl(.0034,-.1190,p-.0020,.0006,20,{cell:.03}),M.nik,MX(0,0,z)).add(cyl(.0098,p-.0042,p-.0003,.0010,32),M.nik,MX(0,0,z)).add(lathe([[0,-.0975],[.0075,-.0975],[.0075,-.0905],[0,-.0905]],.0008,6),M.nik,MX(0,0,z));B.add(tube([[0,-.1165,.0036],[0,-.1165,.0085],[0,-.1230,.0125],[0,-.1310,.0110],[0,-.1350,0],[0,-.1310,-.0110],[0,-.1230,-.0125],[0,-.1165,-.0085],[0,-.1165,-.0036]],.00125,54,10),M.nik,MX(0,0,z,0,.8))}
 B.pop();return B}
// varilla cuadrada de 12 mm
const varQ=(B,x,z,y0,y1,mt=MP.gal)=>B.add(rbox(.0120,y1-y0,.0120,.0008,.022),mt,MX(x,(y0+y1)/2,z));
/* ----- base de tonel: cilindro pintado de gris azulado, con un cuello, el surco de abajo para el carril y una pala que aprieta la varilla. ang: hacia dónde sale la pala; sur: hacia dónde va el surco ----- */
const TOG={r:.0340,h:.0545};
function tonelG(B,x,z,ang,sur=ang+Math.PI/2){const {r,h}=TOG,K=MP.gto;B.push(MX(x,0,z,0,ang));B.add(lathe([[0,.0003],[r,.0003],[r,.0380],[r-.0024,.0410],[.0236,.0428],[.0228,.0445],[.0228,h-.0015],[.0214,h],[.0090,h],[.0090,h-.0100]],.0011,72,{fs:2}),K).add(cyl(.0090,h-.0104,h-.0100,.0001,30),M.blk2);
 B.add(ring(.0066,.0086,.0205,.0262,.0006,30),K,MX(0,.0494,0,0,0,-Math.PI/2));{const m=mul(MX(.0061,.0494,0),MX(0,0,0,0,0,-Math.PI/2));B.add(cyl(.0048,0,.0245,.0005,22,{cell:.02}),MP.ngm,m).add(cyl(.0068,.0230,.0262,.0008,30),MP.ngm,m).add(G_PAG,MP.ngm,mul(m,MX(0,.0248,0,0,.35),new THREE.Matrix4().makeScale(1.15,1.05,1.05)))}
 B.pop();B.push(MX(x,0,z,0,sur));{const t=2*Math.asin(.0068/r);for(const s of[0,1])B.add(new THREE.CylinderGeometry(r+.0002,r+.0003,.0078,10,1,true,s*Math.PI-t/2,t).translate(0,.0042,0),M.blk2)}B.pop();return B}
