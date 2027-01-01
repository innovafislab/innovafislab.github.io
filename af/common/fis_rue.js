/* ================= rueda de Maxwell: rueda, hilo, base en A, regla con cursores y nuez en paralelo ================= */
// De las fotos del 21 de febrero de 2023 y de diciembre de 2020 (01_Fisica/Rueda_de_Maxwell); la planta de la base, medida sobre la foto con la regla de un metro como patrón. Sin marcas. La rueda es la de la versión anterior: las mismas medidas, brazos, cubo y taladro
// El esmalte, en dos capas, como el de verdad: debajo, la pintura naranja, que da un brillo ancho; encima, un barniz satinado, en el que las ventanas y las lámparas de la sala quedan como una mancha de luz ancha, sin bordes (con .115 de rugosidad parecía lacada). Dentro de la rueda, lo que refleja un brazo o la llanta es la propia rueda: rueE() lo busca en su dibujo (llanta, seis brazos y cubo).
// Desgaste, el de las fotos: el canto de la llanta, con el metal a la vista en una línea fina e irregular; roces y picaduras en la banda, por donde rueda al dejarla en la mesa
MF.nar=mat('#d8602c',.42,0,{grain:.000007,gs:.020,cloud:.14,scr:.22,dust:.015,id:'nar',
 vhead:'varying vec3 vVO;',vert:'{mat3 m=mat3(modelMatrix);vec3 d=isOrthographic?vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z):cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;vVO=vec3(dot(m[0],d),dot(m[1],d),dot(m[2],d));}',
 head:`varying vec3 vVO;
float rueE(vec3 p,vec3 d,float s){float c=dot(p.yz,p.yz)-.002601;if(c>.00005)return 0.;float a=max(dot(d.yz,d.yz),1e-5),b=dot(p.yz,d.yz),t=(-b+sqrt(max(b*b-a*c,0.)))/a,w=.0004+s*t,k=1.-smoothstep(.0152-w,.0152+w,abs(p.x+t*d.x)),u=(abs(p.x)-.0046)/max(-d.x*sign(p.x),1e-4);
if(u>0.&&u<t){vec2 q=p.yz+u*d.yz;q=vec2(-(q.x*.4794+q.y*.8776),q.x*.8776-q.y*.4794);vec3 e=abs(vec3(q.y,q.x*.8660-q.y*.5,q.x*.8660+q.y*.5));w=.0004+s*u;k=max(k,max(1.-smoothstep(.0042-w,.0042+w,min(e.x,min(e.y,e.z))),1.-smoothstep(.0140-w,.0140+w,length(q))));}return k;}
float me=0.;vec3 co;
`,
 frag:`vec3 Ro;{float ro=length(vOP.yz)*1000.,ax=abs(vOP.x)*1000.,w=clamp((.0011/gW-.6)/1.5,0.,1.);vec4 b=tz(5.3,.31),n1=tz(11.,.17),n2=tz(47.,.53);float ng=n1.g*.55+n2.g*.30+n2.r*.15,fw=max(gW*650.,.10);
 // el metal a la vista: en los dos cantos de la llanta y, por dentro, menos; en la boca del cubo; picaduras en la banda de rodadura
 float e1=length(vec2(max(66.-ro,0.),max(15.8-ax,0.))),e2=ro<56.?length(vec2(max(ro-51.,0.),max(15.8-ax,0.))):9.,e3=ro<9.?length(vec2(max(8.7-ro,0.),max(18.05-ax,0.))):9.;
 me=max(smoothstep(fw,-fw,e1-(.46+2.9*(ng-.46))),max(smoothstep(fw,-fw,e2-(.02+2.6*(ng-.50))),smoothstep(fw,-fw,e3-(-.05+2.4*(ng-.50)))));
 if(ro>65.4){vec4 n3=tz(150.,.29);float q=vOP.x*1000.-1.,z=n3.g*.55+n2.g*.45,u=.775+.0011*q*q-.10*smoothstep(.45,.72,b.g),v=textureLod(tN,vec2(atan(vOP.y,vOP.z)*.4774648,vOP.x*31.),max(gL+5.,0.)).a;me=max(me,smoothstep(0.,.035+.02/max(w,.05),z-u)*w*.9);diffuseColor.rgb*=1.+(v-.5)*.10*w;roughnessFactor+=(v-.5)*.16*w;}
 vec3 a=grd(19.,.2);if(w>0.)normal=incl(normal,a.yz*(.000020*w));diffuseColor.rgb*=.95+.09*b.g;
 // el taladro de la llanta: por dentro, oscuro
 float d=length(vec2(vOP.y,vOP.x-.0020)),k=step(vOP.z,-.0600)*(1.-smoothstep(.00150,.00190,d));diffuseColor.rgb*=1.-.90*k;IR*=1.-.75*k;me*=1.-k;
 co=diffuseColor.rgb*(IR.rgb*.55+vec3(CEO))*.3183;Ro=reflect(-normalize(vVO),normalize(vON));
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.35*smoothstep(1.1,.1,abs(e1-1.1))*(1.-me)*w),vec3(.50,.485,.465)*(.66+.55*n2.g),me);metalnessFactor=mix(metalnessFactor,.88,me);roughnessFactor=mix(roughnessFactor,.27+.2*n2.r,me);}`,
 rad:'float ke=rueE(vOP,Ro,.30);radiance=mix(radiance*mix(.62,1.,me),co,ke*.9);',
 end:`{vec3 nc=normalize(mix(geometryNormal,normal,.65));vec3 dd=max(abs(dFdx(geometryNormal)),abs(dFdy(geometryNormal)));float rc=.175+.9*max(max(dd.x,dd.y),dd.z)+.10*tz(2.1,.4).b,nk=clamp(dot(nc,V),0.,1.),F=(.034+.966*exp2((-5.55473*nk-6.98316)*nk))*(1.-me);vec3 Rk=alMundo(reflect(-V,nc)),cr=textureLod(tEC,Rk,clamp(7.43+2.*log2(rc),0.,6.)).rgb;
 // hacia abajo, el tablero
 if(Rk.y<-.004){vec2 q=(vWP.xz+Rk.xz*(max(vWP.y,.0004)/-Rk.y)-uTq.xy)*uTq.zw,e=smoothstep(vec2(0.),vec2(.05),min(q,1.-q));cr=mix(cr,vec3(TAB)*MSQ,e.x*e.y*smoothstep(0.,.06,-Rk.y));}
 cr=mix(cr*mix(1.,so,.6)*uRoom,co,rueE(vOP,Ro,.05));gl_FragColor.rgb=gl_FragColor.rgb*(1.-F)+cr*F;}`.replace('TAB',()=>E0V.map(v=>(v*.9).toFixed(3)).join(',')).replace('MSQ',()=>MESAQ())});
MF.nar.userData.o.frag=MF.nar.userData.o.frag.replace('CEO',()=>E0V.map(v=>(v*.20).toFixed(3)).join(','));
MF.top=mat('#b3191f',.13,0,{envMapIntensity:1,grain:.000004,gs:.03,cloud:.12,scr:.34,dust:.02,id:'top'});       // plástico rojo brillante de los topes
MF.bnv=mat('#2b2a37',.47,.03,{grain:.000095,gs:.0120,cloud:.22,scr:.26,wear:.36,wcol:'#6c6e7d',dust:.055,id:'bnv'}); // esmalte azul marino, de grano fino, de la base en A
MF.goc=mat('#7d7a75',.62,0,{grain:.000020,gs:.018,cloud:.26,scr:.22,dust:.07,id:'goc'});       // goma clara de los pies
MF.plc=mat('#8f8c86',.46,0,{grain:.000016,gs:.020,cloud:.22,scr:.30,wear:.25,wcol:'#d8d5cd',dust:.05,id:'plc'});    // plástico gris claro de las palomillas
MF.cur=mat('#c4502f',.34,0,{envMapIntensity:1,grain:.000008,gs:.022,cloud:.14,scr:.30,dust:.02,id:'cur'});       // plástico rojo anaranjado de los cursores
MF.caj=mat('#c9c8c3',.42,.05,{grain:.000009,gs:.020,cloud:.20,scr:.36,wear:.40,wcol:'#8f9092',dust:.04,id:'caj'});       // caja de aluminio lacada en gris muy claro del sujetador
MF.cte=mat('#c3c7ca',.45,0,{brush:2,cloud:.25,scr:.3,id:'cte',frag:'IR=vec4(2.35,2.40,2.46,1.);'}); // cara del corte del eje
MF.hir=mat('#77716a',.70,0,{cloud:.12,scr:.2,dust:0,id:'hir'}); // los nudos y lazos de ese hilo
MF.zic=mat('#b9bab6',.30,.86,{cloud:.35,scr:.40,dust:.04,id:'zic'});                            // tornillería cincada

/* ----- la rueda ----- */
// Eje según x; origen, su centro. Con la rueda sin girar, el taladro de la llanta mira hacia atrás (−z), a 2 mm del plano medio. Medidas en mm
const RUE={R:66,ri:51,w:15.8,tx:69.5,tl:11.8,tr:9.6,hx:2,hr:1.8,hp:3.2};
const G_LLA=(()=>{const {R,ri,w,hx,hr,hp}=RUE,h=.29,st=Array.from({length:19},(_,i)=>hx+(i-9)*h),
  S=[[R-1.1,-w],[R-.56,-w+.13],[R-.16,-w+.49],[R,-w+1.08],[R,-7],...st.map(a=>[R,a]),[R,9],[R,w-1.08],[R-.16,w-.49],[R-.56,w-.13],[R-1.1,w],[58.6,w],[ri+1.65,w],[ri+.85,w-.15],[ri+.28,w-.65],[ri,w-1.55],[ri,5],[ri,-5],[ri,-w+1.55],[ri+.28,-w+.65],[ri+.85,-w+.15],[ri+1.65,-w],[58.6,-w]],m=S.length;
  // normales del perfil, con más peso para el lado más largo: las caras planas quedan planas
  const NS=S.map((p,j)=>{let a=0,b=0;for(const [u,v] of[[S[(j+m-1)%m],p],[p,S[(j+1)%m]]]){const dr=v[0]-u[0],dx=v[1]-u[1];a+=dx*Math.hypot(dr,dx)**.5;b-=dr*Math.hypot(dr,dx)**.5}const l=Math.hypot(a,b);return [a/l,b/l]});
  // las filas finas de alrededor del taladro (5 a 23), solo en las columnas que lo cruzan; donde se juntan unas y otras, un abanico
  const A=Array.from({length:120},(_,i)=>i/120*2*Math.PI);for(let i=-9;i<=9;i++)A.push(Math.PI+i*h/R);A.sort((a,b)=>a-b);const an=A.filter((a,i)=>!i||a-A[i-1]>1e-5),n=an.length,P=[],N=[],I=[],U=[],K=an.map(a=>Math.abs(a-Math.PI)<9.5*h/R),F=[0,1].map(q=>S.map((_,j)=>j).filter(j=>q||j<5||j>23)),O=[];let np=0;for(const q of K){O.push(np);np+=F[+q].length}
  for(let i=0;i<n;i++)for(const j of F[+K[i]]){const a=an[i];let [rr,x]=S[j],[nr,nx]=NS[j],nt=0;if(rr===R){let u=R*(a-Math.PI),v=x-hx,d=Math.hypot(u,v),f=cl((d-hr+.31)/.48,0,1),b=f*f*(3-2*f);rr-=hp*(1-b);if(d>0&&f>0&&f<1){const s=hp*6*f*(1-f)/(.48*d);nt=-s*u;nx=-s*v;nr=1}}
   const l=Math.hypot(nr,nx,nt)||1,s=Math.sin(a),c=Math.cos(a);P.push(mm(x),mm(rr*s),mm(rr*c));N.push(nx/l,(nr*s+nt*c)/l,(nr*c-nt*s)/l);U.push(0,0)}
  const en=(i,j)=>O[i]+(K[i]||j<5?j:j-19);for(let i=0;i<n;i++){const u=(i+1)%n,L=F[K[i]&&K[u]?1:0];L.forEach((j,k)=>{const s=L[(k+1)%L.length];if(j===4&&K[i]!==K[u]){for(let e=4;e<24;e++){const p=e<14?4:24;if(K[u])I.push(en(i,p),en(u,e+1),en(u,e));else I.push(en(i,e),en(i,e+1),en(u,p))}if(K[u])I.push(en(i,4),en(i,24),en(u,14));else I.push(en(i,14),en(u,24),en(u,4));return}const a=en(i,j),b=en(i,s),c=en(u,j),d=en(u,s);I.push(a,b,c,b,d,c)})}
  return geo(P,N,I,U)})(),
 // seis brazos: el disco con seis ventanas; cada lado es tangente al brazo, al cubo y a la cara interior de la llanta
 G_BRA=(()=>{const W=new THREE.Shape(),hs=Math.PI/6,ha=3.65,r0=13.5,r1=51.8,f0=3.2,f1=2.7;W.absarc(0,0,53,0,Math.PI*2,false);const fil=(R,f)=>{const o=ha+f;return {R,b:hs-Math.asin(o/R),l:Math.sqrt(R*R-o*o)}},a=fil(r0+f0,f0),e=fil(r1-f1,f1),po=(R,t)=>[R*Math.cos(t),R*Math.sin(t)];
  for(let k=0;k<6;k++){const b=(k+.5)*Math.PI/3,H=new THREE.Path(),tg=(j,s)=>{const d=b+s*hs,n=d-s*Math.PI/2;return [j.l*Math.cos(d)+ha*Math.cos(n),j.l*Math.sin(d)+ha*Math.sin(n)]},ar=(j,s,f,u,v)=>H.absarc(...po(j.R,b+s*j.b),f,b+u,b+v,true);H.moveTo(...po(r0,b+a.b));ar(a,1,f0,a.b+Math.PI,hs+Math.PI/2);H.lineTo(...tg(e,1));ar(e,1,f1,hs+Math.PI/2,e.b);H.absarc(0,0,r1,b+e.b,b-e.b,true);ar(e,-1,f1,-e.b,-hs-Math.PI/2);H.lineTo(...tg(a,-1));ar(a,-1,f0,-hs-Math.PI/2,-a.b-Math.PI);H.absarc(0,0,r0,b-a.b,b+a.b,false);H.closePath();W.holes.push(H)}
  const q=new THREE.Path();q.absarc(0,0,6,0,-Math.PI*2,true);W.holes.push(q);const g=new THREE.ExtrudeGeometry(W,{depth:7.6,bevelEnabled:true,bevelThickness:.8,bevelSize:.7,bevelSegments:3,curveSegments:10}).translate(0,0,-3.8).scale(.001,.001,.001);
  // la llanta tapa el borde de fuera y el cubo, el de dentro
  return junta(parte(crease(g,38),.013)).applyMatrix4(MX(0,0,0,0,Math.PI/2))})(),
 // cubo de fundición, con el paso suave a los brazos; o: radio de su taladro (mm)
 G_CUB=o=>{const f=[[15.4,3.7],[14.4,4.0],[13.1,4.55],[12.05,5.55],[11.45,6.85],[11.25,8.3],[11.25,9.1],[11.05,9.85],[10.4,10.4],[9.45,10.8],[8.95,11.28],[8.7,12.0],[8.7,16.7],[8.55,17.4],[8.05,17.9],[7.35,18.05]],L=[[o,-17.6],...f.slice().reverse().map(([r,a])=>[r,-a]),...f,[o,17.6],[o,-17.6]],g=new THREE.LatheGeometry(L.map(([r,a])=>new THREE.Vector2(mm(r),mm(a))),64);g.applyMatrix4(MX(0,0,0,0,0,-Math.PI/2));return junta(crease(g,34))};
// W: el cuerpo que gira. r: radio del eje (m); g0: giro de los brazos respecto al taladro
function ruedaM(par,r){const B=new Body(par),X=MX(0,0,0,0,0,-Math.PI/2);B.add(G_LLA,MF.nar);ayz('');B.add(G_BRA,MF.nar,MX(0,0,0,-.5)).add(G_CUB(r*1000+.02),MF.nar);
 ayz('eje');B.add(cyl(r,-.0660,.0660,.0004,30,{cell:.006}),MP.cro,X);
 B.add(lathe([[0,.0570],[r-.00004,.0570],[r-.00004,.0585],[0,.0585]],.00004,40),MF.cte,X); // la cara del corte con el que se mide el eje: queda dentro de él y fuera de esa ventana no se ve
 ayz('top');for(const s of[-1,1])B.add(lathe([[0,-mm(RUE.tl/2)],[mm(RUE.tr),-mm(RUE.tl/2)],[mm(RUE.tr),mm(RUE.tl/2)],[0,mm(RUE.tl/2)]],.0006,48,{fs:3,cell:.006}),MF.top,mul(Mm(s*RUE.tx,0,0),X));ayz('');
 return B.done()}

// la rueda con la que se da sombra (sombraL, fis_flu.js): la misma forma con lo justo, unas 2 000 caras en vez de 22 000, y siempre por dentro de la que se ve
function somRueda(B,r){const X=MX(0,0,0,0,0,-Math.PI/2),Y=mul(MX(0,0,0,-.5),MX(0,0,0,0,Math.PI/2)),la=(n,L)=>new THREE.LatheGeometry(L.map(([a,b])=>new THREE.Vector2(mm(a),mm(b))),n),{w,tx,tl,tr}=RUE,R=RUE.R-.15,o=r*1000-.05,h=[[7.5,17.8],[8.5,16.6],[8.5,11.8],[11,9],[11.2,6.8],[14.2,4],[15.2,3.6]],ci=(a,b,c)=>[[0,a],[c,a],[c,b],[0,b]];
 return sombraL(B,[la(72,[[51.2,-14.2],[52.6,-w+.2],[R-1,-w+.2],[R,-w+1.2],[R,w-1.2],[R-1,w-.2],[52.6,w-.2],[51.2,14.2],[51.2,-14.2]]),X],
  ...[0,1,2,3,4,5].map(k=>[new THREE.BoxGeometry(mm(41),mm(8),mm(8.6)).translate(mm(31.5),0,0).rotateZ(k*Math.PI/3),Y]),
  [la(24,[[o,-17.8],...h.map(([a,b])=>[a,-b]),...h.slice().reverse(),[o,17.8]]),X],[la(12,ci(-66,66,o)),X],...[-1,1].map(s=>[la(20,ci(s*tx-tl/2+.2,s*tx+tl/2-.2,tr-.12)),X]))}
// puntos de la rueda en los que se calcula la luz (menosLuz, fis_flu.js): en lo que es de revolución, unos cuantos de cada anillo, a 7 mm uno de otro como poco; lo que queda metido dentro de otra parte de la rueda no cuenta
function luzRueda(B){const pun=(me,oc)=>{const P=me.geometry.attributes.position.array,N=me.geometry.attributes.normal.array,n=P.length/3,R=new Map(),S=[],Q=new Uint32Array(4*n),uno=i=>{Q.fill(S.length,4*i,4*i+4);S.push(i)};
  for(let i=0;i<n;i++){const [x,y,z]=P.subarray(3*i,3*i+3),[a,b,c]=N.subarray(3*i,3*i+3),o=Math.hypot(y,z);if(oc(Math.abs(x)*1e3,o*1e3))continue;const u=(b*y+c*z)/(o||1),v=(c*y-b*z)/(o||1);if(o<1e-4||Math.abs(v)>.05){uno(i);continue}const k=[x*1e5,o*1e5,a*40,u*40].map(Math.round).join();(R.get(k)||R.set(k,[]).get(k)).push([Math.atan2(z,y),i])}
  for(const L of R.values()){if(L.length<30){for(const q of L)uno(q[1]);continue}L.sort((a,b)=>a[0]-b[0]);const o=Math.hypot(P[3*L[0][1]+1],P[3*L[0][1]+2]),k=Math.max(14,Math.min(40,Math.floor(2*Math.PI*o/.007))),E=[],s=S.length;for(let i=0,j=0;i<k;i++){const t=L[0][0]+i*2*Math.PI/k;while(j+1<L.length&&Math.abs(L[j+1][0]-t)<=Math.abs(L[j][0]-t))j++;if(E[E.length-1]!==j){E.push(j);S.push(L[j][1])}}
   let q=0;L.forEach(([t,i],j)=>{while(q+1<E.length&&E[q+1]<=j)q++;const a=L[E[q]][0],b=q+1<E.length?L[E[q+1]][0]:L[E[0]][0]+2*Math.PI,w=Math.round(4*(t-a)/(b-a));for(let e=0;e<4;e++)Q[4*i+e]=s+(e<4-w?q:(q+1)%E.length)})}
  return {S,Q}},C=B.casters;luz4(MF.nar);luz4(MF.top);return menosLuz(B,pun(C[0],(x,o)=>o<2.95&&x<17.4||o>51.4&&o<62.6&&x<15.2||o<11.2&&x<4.7),0,0,pun(C[3],()=>false))}

/* ----- el hilo: cordón fino retorcido, de 0,58 mm ----- */
// Como hiloM (de lejos nunca mide menos de un píxel), con los cabos retorcidos a la vista de cerca. uLg: metros que mide el tramo; vuelta: el que va enrollado, más oscuro entre vuelta y vuelta
const HRR=.00029,HPS=.00060,UMA=.11; // radio del hilo y distancia entre dos vueltas del eje
function hiloT(o={}){const r=HRR,u={uPxH:{value:.001},uLg:{value:1}},m=new THREE.MeshStandardMaterial({color:lin(o.c||'#7b756c'),roughness:.68,metalness:.04,envMapIntensity:.92,transparent:!o.vuelta});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader='uniform float uPxH,uLg;varying float vAl;varying vec2 vTw;\n'+s.vertexShader.replace('#include <project_vertex>','vTw=vec2(uv.x,uv.y*uLg);vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);vAl=1.;'+(o.vuelta?'':'{float R='+r.toFixed(6)+',q=projectionMatrix[3][3]>.5?R:max(R,uPxH*-mvPosition.z);vAl=min(1.,R/q*1.15);mvPosition.xyz+=normalize(normalMatrix*normal)*(q-R);}')+'gl_Position=projectionMatrix*mvPosition;');
  s.fragmentShader='varying float vAl;varying vec2 vTw;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>','{float px=max(fwidth(vTw.y),1e-7),w=clamp((.00042/px-.8)/1.4,0.,1.),q=fract(vTw.x*3.-vTw.y/.00200)*2.-1.,h=sqrt(max(0.,1.-q*q*.94));diffuseColor.rgb*=mix(1.,.40+.82*h,w);'+(o.vuelta?'float a=.5+.5*cos(6.28318*vTw.x);diffuseColor.rgb*=.26+.74*a*a;':'')+'}').replace('#include <dithering_fragment>','gl_FragColor.a*=vAl;')};m.userData.u=u;m.onBeforeRender=()=>{};HILOS.push(u);return m}
// las vueltas del eje: una hélice de verdad que empieza donde va atado el hilo, cerca de la punta del eje, y crece hacia la rueda. lado: −1 o 1; x0: dónde está atado (m); n: vueltas que caben. pon(v, s): vueltas que hay enrolladas y hacia qué lado (1 o −1). Origen de los ángulos: hacia +z
function vueltasM(par,r,lado,x0,n,mt){const q=18,k=5,m=Math.ceil(n*q)+1,R=r+HRR,P=new Float32Array(3*m*(k+1)),N=new Float32Array(3*m*(k+1)),U=new Float32Array(2*m*(k+1)),I=[],J=[],K=[],t=-HPS/(2*Math.PI),l=Math.hypot(t,R);
 for(let i=0;i<m;i++){const a=i/q*2*Math.PI,s=Math.sin(a),c=Math.cos(a),x=lado*(x0+t*a),T=[lado*t/l,R*c/l,-R*s/l],n0=[0,s,c],b=[T[1]*n0[2]-T[2]*n0[1],T[2]*n0[0]-T[0]*n0[2],T[0]*n0[1]-T[1]*n0[0]];for(let j=0;j<=k;j++){const f=j/k*2*Math.PI,C=Math.cos(f),D=Math.sin(f),o=i*(k+1)+j;for(let e=0;e<3;e++){const w=C*n0[e]+D*b[e];N[3*o+e]=w;P[3*o+e]=[x,R*s,R*c][e]+HRR*w}U[2*o]=j/k;U[2*o+1]=a*l}}
 for(let i=0;i<m-1;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+1,c=a+k+1,d=c+1;I.push(a,b,c,b,d,c)}
 // de lejos: la mitad de anillos y tres lados; de muy lejos, un manguito liso, por el lado de fuera del hilo, con el color medio de las vueltas (uv.x = UMA). Sus caras miran hacia fuera a los dos lados de la rueda: hasta el 27 dic 2026 las de un lado miraban hacia dentro, y el hilo enrollado desaparecía al alejarse
 for(let i=0;i+2<m;i+=2)for(const [j0,j1] of[[0,1],[1,k-1],[k-1,k]]){const a=i*(k+1)+j0,b=i*(k+1)+j1,c=(i+2)*(k+1)+j0,d=(i+2)*(k+1)+j1;J.push(a,b,c,b,d,c)}
 const M0=m*(k+1),W=A=>{const z=A.length/M0,o=new Float32Array(A.length+z*m);o.set(A);for(let i=0;i<m;i++)for(let e=0;e<z;e++)o[A.length+z*i+e]=A[z*i*(k+1)+e];return o},P2=W(P),N2=W(N),U2=W(U);for(let i=0;i<m;i++)U2[2*(M0+i)]=UMA;
 for(let i=0;i+q+1<m;i++){const a=M0+i,b=a+1,c=a+q,d=c+1;if(lado<0)K.push(a,c,b,b,c,d);else K.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P2,3));g.setAttribute('normal',new THREE.BufferAttribute(N2,3));g.setAttribute('uv',new THREE.BufferAttribute(U2,2));g.setIndex(new THREE.BufferAttribute(new Uint32Array([...I,...J,...K]),1));g.computeBoundingSphere();
 const L=[[0,I.length,6*k*q],[I.length,J.length,9*q],[I.length+J.length,K.length,6*q]],me=new THREE.Mesh(g,mt),w=V3();let v=n;par.add(me);
 // cuántas vueltas se dibujan y con cuánto detalle, según lo que mide un píxel en cada vista
 me.onBeforeRender=(R_,s,cam)=>{let p=LODV.o;if(!cam.isOrthographicCamera)p=w.setFromMatrixPosition(me.matrixWorld).distanceTo(cam.position)*LODV.a;const e=L[p<.00022?0:p<.00042?1:2];let c=Math.round(v*e[2]/3)*3;if(e===L[2])c=Math.round((v-1)*e[2]/6)*6;g.setDrawRange(e[0],Math.max(0,Math.min(e[1],c)))};
 return {m:me,pon(x,s=1){v=Math.max(0,x);me.visible=v>.02;me.scale.y=s}}}

// donde va atado: el hilo cruza el eje por un agujero y asoma por el otro lado, con un nudo que no lo deja salir. par: lo que gira con las vueltas
function ataM(par,r,lado,x0){const a=new THREE.Mesh(new THREE.CylinderGeometry(.00052,.00052,.0008,14).rotateX(Math.PI/2),ataM.a??=new THREE.MeshBasicMaterial({color:lin('#15110d')})),n=new THREE.Mesh(nudoG(.00050,.00026),ataM.n??=new THREE.MeshStandardMaterial({color:lin('#756f66'),roughness:.7,envMapIntensity:.9}));
 a.position.set(lado*x0,0,r-.00037);n.position.set(lado*(x0+.0002),0,-r-.00036);par.add(a,n)}

/* ----- base en A con seis agujeros, tres pies de goma y sus palomillas ----- */
// Medida en la foto. Origen: el punto medio entre las dos varillas de delante, en la mesa; z, hacia delante. BA: distancia entre las dos varillas de delante, de ahí a la de atrás, los agujeros intermedios (uno en cada pata y otro en el travesaño) y la altura de la cara de arriba
const BA={l:.1390,f:.2450,mx:.0760,mz:.1140,tz:.0530,h:.0500};
const G_BA=(()=>{const L=139,F=245,u=[L/Math.hypot(L,F),F/Math.hypot(L,F)],w=17,R=19.3,Q=[],at=(cx,cz,r,a)=>[cx+r*Math.cos(a),cz+r*Math.sin(a)],a0=Math.atan2(u[0],-u[1]);
 // mitad derecha, de delante hacia fuera y hacia atrás: el travesaño, la pata por dentro, la punta redonda, la pata por fuera y el vértice
 for(const p of[[0,-35.6],[10.5,-36.7],[21,-39.8],[31.5,-44.2],[42,-49.6],[52,-55.6],[61,-60.6],[69,-63.6],[76.5,-64.5],[83.5,-62.6],[89.5,-58.0],[94.5,-51]])Q.push(p);
 const dn=(t,s)=>[t*L+s*w*-u[1],-F+t*F+s*w*u[0]];for(const t of[.86,.93])Q.push(dn(t,1));
 for(let i=0;i<=14;i++){const f=i/14,a=a0-Math.PI*f,r=w+(R-w)*Math.min(1,5*Math.min(f,1-f));Q.push(at(L,0,r,a))}for(const t of[.90,.75,.55,.35,.15])Q.push(dn(t,-1));
 for(let i=0;i<=6;i++){const a=a0-Math.PI-(i/6)*(a0-Math.PI+Math.PI/2);Q.push(at(0,-F,w+1,a))}
 const T=Q.concat(Q.slice(1,-1).reverse().map(p=>[-p[0],p[1]])),V=[[0,-70.5],[9,-71.1],[18,-73.2],[27,-77.6],[34.5,-83.6],[41,-91.8],[45.6,-101.5],[48.2,-112],[48.4,-121],[46.2,-129.6],[41,-139.4],[32,-155],[22,-172.4],[17,-181],[12.4,-187.2],[6.4,-190.8],[0,-191.8]],H=V.concat(V.slice(1,-1).reverse().map(p=>[-p[0],p[1]]));
 // los agujeros, de cinco lados, con el pico del lado contrario a su tornillo: ahí se encaja la varilla. (x, z): por dónde va su eje; (a, b): hacia dónde está el tornillo
 const pen=(x,z,a,b)=>hueco(redon([[-7.6,-6.4],[7.6,-6.4],[7.6,1.9],[0,7.9],[-7.6,1.9]],1.1,2).map(([p,q])=>[x-b*p-a*q,-(z+a*p-b*q)]).reverse());
 return placaR(T.map(p=>[p[0],-p[1]]).reverse(),.0248,.0021,[hueco(H.map(p=>[p[0],-p[1]])),...AG_BA.map(q=>pen(...q))],3,.014,30).applyMatrix4(MX(0,BA.h-.0248,0,-Math.PI/2))});
// agujeros: x, z (mm) y hacia dónde queda su tornillo
const AG_BA=[[-139,0,-1,0],[139,0,1,0],[0,-245,0,-1],[-76,-114,-.8697,-.4934],[76,-114,.8697,-.4934],[0,-53,0,1]],
 G_PIA=lathe([[0,.0003],[.0170,.0003],[.0190,.0020],[.0212,.0066],[.0215,.0090],[.0211,.0112],[.0203,.0121],[.0207,.0131],[.0196,.0190],[.0184,.0252],[0,.0252]],.0009,56,{cell:.007}),
 G_PLA=placaR(redon([[-11,0],[11,0],[9.2,19.5],[-9.2,19.5]],2.0,4),.0058,.0011,[],3,.010).translate(0,0,-.0029);
// palomilla: el eje y de m sale de la pieza; origen, en su cara; L: cuánto asoma el tornillo
const palaA=(B,m,a=0,L=.0085)=>B.add(cyl(.0032,-.0030,L+.0010,.0004,18,{cell:.006}),MF.zic,m).add(lathe([[0,L],[.0056,L],[.0056,L+.0052],[.0046,L+.0080],[0,L+.0080]],.0008,26),MF.plc,m).add(G_PLA,MF.plc,mul(m,MX(0,L+.0046,0,0,a)));
let G_BA_=null;
function baseA(B,m,gi=[.35,1.25,.1,.9,-.7,.12]){B.push(m);B.add(G_BA_||(G_BA_=G_BA()),MF.bnv);AG_BA.forEach(([x,z,a,b],i)=>{const ry=Math.atan2(a,b),h=BA.h-.0118;
  // el tornillo: en las puntas y en el vértice sale del canto; en los agujeros de en medio, el canto está más cerca
  const d=i<3?.0193:i<5?.0170:.0177,X=mul(MX(mm(x)+a*d,i===5?.0335:h,mm(z)+b*d,0,ry),AZ);palaA(B,X,gi[i],i<3?.0085:.0070);
  if(i<3)B.add(G_PIA,MF.goc,Mm(x,0,z)).add(cyl(.0062,.0240,.0256,.0003,20),MF.zic,Mm(x,0,z));else B.add(cyl(.0118,.0125,.0252,.0010,30,{cell:.008}),MF.bnv,Mm(x,0,z)); // debajo de los de en medio, el tubo en el que entra la varilla
  B.add(cyl(.0100,.0254,.0260,.0002,24),M.blk2,Mm(x,0,z))});B.pop();return B}

/* ----- regla blanca de 1 m, de 30 mm de ancho, con la graduación en el canto de la derecha y las cifras tumbadas ----- */
// Origen: el cero, en el centro de la cara de delante, que mira a +z; y, hacia arriba. Milímetros, medios centímetros, decenas (10…90) y centenas
const RGA={w:30,t:8};
// va en un cuerpo suyo, porque la graduación se dibuja según dónde está cada punto en él
function reglaA(par,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);const B=new Body(g);B.add(rbox(mm(RGA.w),1.0005,mm(RGA.t),.0006,.013,2),mat('#e6e3dc',.36,0,{cloud:.14,scr:.34,dust:.02,id:'rga',uniforms:uD,head:GLSL_NUM,frag:`{vec2 p=vec2(15.-vOP.x*1000.,vOP.y*1000.),dx=dFdx(p),dy=dFdy(p),fw=max(abs(dx)+abs(dy),vec2(1e-4));if(vON.z>.7){float e=p.x,s=p.y,u=fw.y,le=isOrthographic?0.:smoothstep(.45,1.1,u),uf=u*(1.+.35*le),t=tick(s,1.,.16,u)*step(e,5.3);t=max(t,tick(s,5.,max(.19,.16*u*le),uf)*step(e,7.6));t=max(t,tick(s,10.,max(.26,.36*u*le),uf)*step(e,12.0));t=max(t,tick(s,100.,max(.30,.50*u*le),uf)*step(e,19.6)); // le: de lejos, algo más de tinta, repartida entre los píxeles que toca: la regla no se queda en blanco ni parece una escalera de rayas negras
 t*=step(.15,e)*step(-.2,s)*step(s,1000.2);
 float k=floor(s/10.+.5),c=mod(k,10.),K=floor(s/100.+.5),n=0.;const float HA=3.5,HB=5.0;float a=ver(HA,fw),b=ver(HB,fw); // las cifras van giradas: a lo largo de la regla
 if(c>.5&&k>.5)n=max(num(vec2((s-10.*k)/HA,(e-13.6)/HA),c*10.,dx.yx/HA,dy.yx/HA)*a*(1.+.2*le),mix(.34,.38,le)*(1.-a)*box(abs(s-10.*k),2.2,fw.y)*box(abs(e-13.6-HA*.5),HA*.5,fw.x));
 if(K>.5&&K<9.5)n=max(n,max(num(vec2((s-100.*K)/HB,(e-21.4)/HB),K*100.,dx.yx/HB,dy.yx/HB)*b*(1.+.2*le),mix(.38,.44,le)*(1.-b)*box(abs(s-100.*K),4.9,fw.y)*box(abs(e-21.4-HB*.5),HB*.5,fw.x))); // de lejos las cifras no se leen, pero se ven como manchitas grises
 float I=clamp(max(t,n),0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.031,.034),I);}
 // el canto de la izquierda, pintado de oscuro, sin las aristas; visto tan de perfil que no llega a un píxel, no se pinta: saldría a trozos
 else if(vON.x<-.93){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.024,.022),clamp(dot(normalize(vViewPosition),normalize(normalMatrix*vec3(-1.,0.,0.)))*10.-1.,0.,1.));}}`}),MX(0,.5000,-mm(RGA.t/2)));return B.done()}
// su sujeción: una mordaza de acero, con un tornillo moleteado, cuyo vástago entra en un agujero de la base. yb: la cara de arriba de la base, respecto al cero de la regla; dx, dz: del centro de la regla al agujero
function pieRegla(B,m,yb,dx,dz){B.push(m);const w=mm(RGA.w),t=mm(RGA.t),z0=-t/2;B.add(rbox(.0330,.0150,.0024,.0005,.012,2),MF.zic,MX(0,.0055,.0014)).add(rbox(.0330,.0150,.0040,.0005,.012,2),MF.zic,MX(0,.0055,-t-.0021)).add(rbox(.0330,.0040,t+.0064,.0005,.012,2),MF.zic,MX(0,-.0022,-t/2-.0004));
 // tornillo moleteado, por delante, y el pequeño de latón
 B.add(cyl(.0026,.0012,.0070,.0003,16),MF.zic,mul(MX(.0040,.0040,.0010),AZ)).add(lathe([[0,.0046],[.0092,.0046],[.0098,.0052],[.0098,.0092],[.0092,.0100],[0,.0100]],.0004,84,{mod:KN(44,.035),r0:.0090}),MF.zic,mul(MX(.0040,.0040,.0010),AZ));
 // el vástago
 B.add(cyl(.0058,yb-.0225,-.0036,.0006,26,{cell:.012}),MF.zic,MX(dx,0,dz)).add(rbox(Math.abs(dx)+.0180,.0036,Math.abs(dz+t/2)+.0140,.0008,.012,2),MF.zic,MX(dx/2,-.0052,(dz-t/2)/2));B.pop();return B}

/* ----- cursor de la regla: la aguja, con su ventana, y la funda que abraza la regla ----- */
// Origen: el centro de la cara de delante de la regla, a la altura que señala, que es su borde recto; la punta queda en −x. inv: puesto al revés, con la aguja por debajo
const CUR={x:-103,h:50},G_CUR=(()=>{const g=placaR(redon([[-103,0,.35],[17.2,0,1.2],[17.2,50,1.2],[-20.5,50,2.5]],1,3),.0014,.0003,[hoyo(-35,21.5,7.7,40)],2,.012);return g})();
function cursorA(B,m,inv){B.push(inv?mul(m,MX(0,0,-mm(RGA.t),Math.PI)):m);const t=mm(RGA.t),h=mm(CUR.h);B.add(G_CUR,MF.cur,MX(0,0,.0003));
 for(const x of[-.0164,.0164])B.add(rbox(.0014,h,t+.0020,.0004,.012,2),MF.cur,MX(x,h/2,-t/2+.0002));B.add(rbox(.0342,h,.0013,.0004,.012,2),MF.cur,MX(0,h/2,-t-.0010));B.pop();return B}

/* ----- tensor del hilo: varilla roscada que cruza la barra de lado a lado, con una mariposa encima y un ojo abajo; sirve para nivelar el eje de la rueda ----- */
// Origen: el centro de la barra. TNS: de ahí a donde se ata el hilo
const TNS=.0245;
function tensorM(B,m){B.push(m);B.add(rosca(.0016,.0020,-.0190,.0225,.0007,{n:22,q:5}),MF.zic).add(cyl(.0016,-.0200,.0230,.0004,16,{cell:.02}),MF.zic);
 B.add(lathe([[.0021,.0062],[.0052,.0062],[.0052,.0074],[.0044,.0110],[.0021,.0110]],.0005,30,{cl:true}),MF.zin);for(const s of[0,Math.PI])B.add(G_ALA,MF.zin,mul(MX(0,.0062,0,0,s+.35),new THREE.Matrix4().makeScale(.74,.74,.74)));
 const p=[];for(let i=0;i<=26;i++){const a=(-.10+1.20*i/26)*2*Math.PI;p.push([.0017*Math.sin(a),-.0222+.0019*Math.cos(a),0])}B.add(tube(p,.00055,40,8),MF.zic,MX(0,0,0,0,.6)).add(nudoG(.00072,.00027),MF.hir,MX(0,-TNS-.0004,0));B.pop();return B}
/* ----- atado del hilo a la barra: dos vueltas y el nudo por debajo. Origen: el centro de la barra (radio rb), que es x ----- */
function lazoM(B,m,rb,mt){B.push(m);const p=[],R=rb+.00030;for(let i=0;i<=64;i++){const a=-Math.PI/2+i/64*4*Math.PI;p.push([-.0004+.0010*i/64,R*Math.sin(a),R*Math.cos(a)])}B.add(tube(p,.00030,150,6),mt).add(nudoG(.00075,.00028),mt,MX(0,-R-.0006,0));B.pop();return B}

/* ----- nuez gris con las dos varillas en paralelo ----- */
// La misma pieza de nuezL, con la mordaza de atrás girada un cuarto de vuelta: su lomo queda a un lado de la varilla y no delante. a, b: por dónde pasan las dos varillas (x, z), a NLP una de la otra; y: altura; o: giro de las palancas, como en nuezL
const NLP=Math.hypot(NLZ,.0050),G_NLQ=G_NL.map((g,i)=>i>3?g.clone().applyMatrix4(mul(Mm(0,-5,0),MX(0,0,0,0,0,Math.PI/2),Mm(0,5,0))):g);
function nuezLP(B,a,b,y,o={}){const f=Math.atan2(b[0]-a[0],b[1]-a[1])-Math.atan2(-.0050,NLZ);B.push(mul(MX(a[0],y,a[1],0,f),MX(-.0050,0,0),MX(0,0,0,0,0,Math.PI/2)));for(const g of G_NLQ)B.add(g,MF.nug);tornL(B,mul(Mm(0,-5.05,NLZ*1000),MX(0,0,0,Math.PI)),.0402,o.a??.5,o.b??.35);tornL(B,mul(Mm(0,-5,-6.05),MX(0,0,0,-Math.PI/2)),.0370,o.c??.3,o.d??-1.0);B.pop();return B}
