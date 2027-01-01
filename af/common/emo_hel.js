/* ================= bobinas de Helmholtz ================= */
// Las de las fotos del laboratorio: dos bobinas iguales de 154 espiras y 20 cm de radio, de hilo de cobre esmaltado, en zócalos negros. Las granates van unidas por dos travesaños; las de cobre, sueltas. Las dos miran hacia fuera, así que una está girada respecto de la otra.
// Marco propio: x, el eje; y, arriba; z, delante. El centro del par, a HC.y de la mesa
const HC={R:.2000,n:154,w:.0238,t:.0187,y:.2280,e:.1000,b0:[.1600,.0680],b1:[.0940,.0440],bh:.0860,pl:.0040,yb:.0420,zb:.0095};
// una pieza que se afila hacia arriba (kx, kz: lo que mide arriba respecto de abajo) y otra que se curva siguiendo un arco de radio R (y: hacia fuera; x: a lo largo del arco)
const deforma=(g,f)=>{for(const q of[g,g.lo])if(q){const p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<p.count;i++){const [x,y,z,a,b,c]=f(p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i)),l=Math.hypot(a,b,c)||1;p.setXYZ(i,x,y,z);n.setXYZ(i,a/l,b/l,c/l)}}return g};
const afila=(g,h,kx,kz)=>{const X=(kx-1)/h,Z=(kz-1)/h;return deforma(g,(x,y,z,a,b,c)=>{const u=y+h/2,s=1+X*u,t=1+Z*u,p=a/s,q=c/t;return [x*s,y,z*t,p,b-x*X*p-z*Z*q,q]})},curva=(g,R)=>deforma(g,(x,y,z,a,b,c)=>[x,y-x*x/(2*R),z,a+b*x/R,b,c]);
// Haz de hilos esmaltados, uno al lado de otro: el devanado de emo_cob.js, con el eje perpendicular al hilo en cada punto del aro. uv.x: número de hilo a lo ancho del haz; uv.y: metros a lo largo. Donde el hilo queda de través a una luz, el haz entero se enciende, como en las fotos
// Dos esmaltes, como los del laboratorio: cobre anaranjado, y granate oscuro, con sus tonos medidos en las fotos
const HESM={cobre:{hu:'#2c150a',osc:.24,cla:.45,k:1.3},granate:{hu:'#1a0808',osc:.24,cla:.46,k:1.05,tab:[.0195,.0172,.0172,.0204,.0178,.0178,.0231,.0194,.0193,.0276,.0220,.0217,.0344,.0253,.0248,.0427,.0279,.0274,.0551,.0308,.0302,.0793,.0329,.0320,.1219,.0346,.0331,.1781,.0396,.0368,.2523,.0454,.0409,.2911,.0660,.0585,.3674,.0867,.0743,.4686,.1063,.0869,.5942,.1287,.1000,.7027,.1571,.1103,.8261,.1919,.1213,.9433,.2389,.1435,1.1689,.3162,.1787,1.5718,.4679,.2403,2.8962,.8254,.2549]}};
const hiloHz=q=>cobreS('l'+q,.95,HESM[q].hu,Object.assign({eje:`cross(normalize(cross(vec3(1.,0.,0.),vOP-vec3(0.,${HC.y.toFixed(4)},0.))),normalize(vON))`,irr:1.2,yk:.16,xk:4,sur:1.1,j:.10,jw:.3,hr:.5,b:.45,re:2.2},HESM[q]));
// el haz: anillo de sección rectangular de cantos redondos, alrededor del eje x. La costura del dibujo queda abajo, dentro del zócalo
const G_HAZ=(()=>{const f=(n,k,lo)=>{const {R,w,t}=HC,r=.0017,S=[],a=w/2-r,b=t/2-r;let s=0;const pon=(x,y,nx,ny)=>{if(S.length){const q=S[S.length-1];s+=Math.hypot(x-q[0],y-q[1])}S.push([x,y,nx,ny,s])};
 pon(0,-t/2,0,-1);const C=[[a,-b,-90],[a,b,0],[-a,b,90],[-a,-b,180]];C.forEach(([x,y,g],j)=>{for(let i=0;i<=k;i++){const u=(g+90*i/k)*DEG;pon(x+r*Math.cos(u),y+r*Math.sin(u),Math.cos(u),Math.sin(u))}if(!lo&&j<3){const [X,Y]=[C[j+1][0],C[j+1][1]],u=(g+90)*DEG;pon((x+X)/2+r*Math.cos(u),(y+Y)/2+r*Math.sin(u),Math.cos(u),Math.sin(u))}});pon(0,-t/2,0,-1);
 const P=[],N=[],U=[],I=[],m=S.length,h=Math.round(s/.0017);for(let i=0;i<=n;i++){const q=i/n*2*Math.PI,c=-Math.cos(q),d=Math.sin(q);for(const [x,y,nx,ny,l] of S){P.push(x,(R+y)*c,(R+y)*d);N.push(nx,ny*c,ny*d);U.push(l/s*h,q*R)}}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const p=i*m+j,q=p+m;I.push(p,q,p+1,p+1,q,q+1)}return geo(P,N,I,U)},g=f(132,4,false);g.lo=f(72,2,true);return g})();
const heZoc=mat('#1d1d1e',.46,0,{grain:.000046,gs:.020,cloud:.26,scr:.30,id:'hez',after:GRIS}),heCin=mat('#aeb3b5',.46,.45,{grain:.000020,gs:.018,cloud:.22,scr:.20,id:'hec'});
// Zócalo de las bobinas granates: una tienda de plástico negro con la cumbre redonda a lo largo del aro. hx: medio ancho abajo; r: radio de la cumbre; y0, y1: alto; l0, l1: medio largo abajo y arriba; b: canto matado de las testas
const TIE=(()=>{const T={hx:.0480,r:.0215,y0:.0070,y1:.0860,l0:.0730,l1:.0520,b:.0016},yc=T.y1-T.r,th=Math.atan2(T.y0-yc,T.hx)+Math.acos(T.r/Math.hypot(T.hx,T.y0-yc));T.th=th;T.li=(T.hx-T.r*Math.cos(th))/(yc+T.r*Math.sin(th)-T.y0);return T})(); // th: donde el costado, plano, toca la cumbre; li: lo que se mete el costado por cada metro que sube
const G_TIE=(()=>{const {hx,r,y0,y1,l0,l1,b,th}=TIE,yc=y1-r,tx0=r*Math.cos(th),ty0=yc+r*Math.sin(th),l=y=>l0+(l1-l0)*(y-y0)/(y1-y0),m=(l1-l0)/(y1-y0),S=[];
 for(let i=0;i<8;i++){const u=i/8;S.push([hx+(tx0-hx)*u,y0+(ty0-y0)*u,Math.cos(th),Math.sin(th)])}for(let i=0;i<=8;i++){const a=th+(Math.PI/2-th)*i/8;S.push([r*Math.cos(a),yc+r*Math.sin(a),Math.cos(a),Math.sin(a)])}const n=S.length;for(let i=n-2;i>=0;i--)S.push([-S[i][0],S[i][1],-S[i][2],S[i][3]]);
 const P=[],N=[],I=[],Z=pasosE(-1,1,.17),M=S.length,q3=1/Math.hypot(1,m);for(const z of Z)for(const [x,y,a,c] of S){P.push(x,y,z*(l(y)-b));N.push(a,c,0)}for(let i=0;i<Z.length-1;i++)for(let j=0;j<M-1;j++){const p=i*M+j,q=p+M;I.push(p,p+1,q,q,p+1,q+1)}
 for(const s of[-1,1]){let o=P.length/3;const T=(a,b1,c)=>s>0?I.push(a,b1,c):I.push(a,c,b1);
  // canto matado entre el costado y la testa, y la testa, por filas
  for(const [x,y,a,c] of S){P.push(x,y,s*(l(y)-b));N.push(a,c,0)}for(const [x,y,a,c] of S){P.push(x-a*b,y-c*b,s*l(y));N.push(0,-m*q3,s*q3)}for(let j=0;j<M-1;j++)T(o+j,o+j+1,o+M+j),T(o+M+j,o+j+1,o+M+j+1);o=P.length/3;const K=8;for(let i=0;i<n;i++){const [x,y,a,c]=S[i],X=Math.max(0,x-a*b),Y=y-c*b;for(let k=0;k<=K;k++){P.push(-X+2*X*k/K,Y,s*l(y));N.push(0,-m*q3,s*q3)}}for(let i=0;i<n-1;i++)for(let k=0;k<K;k++){const p=o+i*(K+1)+k,q=p+K+1;T(p,p+1,q);T(q,p+1,q+1)}}
 return geo(P,N,I)})();
// sitio de las mordazas de los costados cuando llevan travesaños: detrás, algo por debajo del centro; delante, más abajo (ángulo desde el punto más bajo del aro)
const HCS=[-1.22,.84],heNav=mat('#1d1f2b',.46,0,{grain:.000040,gs:.020,cloud:.2,scr:.30,id:'hen',after:GRIS});
const heGrc=mat('#c4c1b8',.44,.06,{grain:.000024,gs:.018,cloud:.22,scr:.28,id:'heg'});
// o.gra: las granates, con sus tres mordazas cúbicas, el travesaño gris delante y el negro detrás. Si no, las de cobre, en sus placas grises; o.sep: con travesaños; o.esm: el esmalte, si no es el suyo
// o.cl: clavijas puestas: {'i1': [color, salida], …}; i, d: bobina de la izquierda y de la derecha; 1, 2: el número del borne
function helmholtz(k,o={}){const O=apa(k),B=new Cuerpo(O.g),{R,w,t,y,e,b0,b1,bh,pl,yb,zb}=HC,hb=bh-pl,gra=!!o.gra,hilo=hiloHz(o.esm||(gra?'granate':'cobre')),{hx,y0:ty,li}=TIE;O.cl={};
 const zoc=gra?null:afila(rbox(b0[0],hb,b0[1],.0062,.014,3),hb,b1[0]/b0[0],b1[1]/b0[1]),prof=gra?v=>hx-(v-ty)*li+.00005:v=>(b0[1]+(b1[1]-b0[1])*(v-pl)/hb)/2,inc=gra?Math.atan(li):Math.atan((b0[1]-b1[1])/2/hb);
 const mor=(l,h,a=.0460)=>curva(rbox(l,h,a,.0036,.012,3),R*1.15),ML=gra?rbox(.0540,.0440,.0440,.0034,.011,3):mor(.0540,.0360),MA=gra?mor(.0620,.0430,.0440):mor(.0640,.0380);
 for(const s of[-1,1]){const x=s*e,q=s<0?'i':'d';B.add(G_HAZ,hilo,MX(x,y,0));
  if(gra){B.add(G_TIE,heZoc,MX(x,0,0)).add(rbox(.1120,.0060,.1620,.0011,.013,2),heZoc,MX(x,.0036,0));for(const u of[-1,1])B.add(rbox(.0030,.0034,.1620,.0008,.02,1),heZoc,MX(x+u*.0545,.0078,0)).add(rbox(.1070,.0034,.0030,.0008,.02,1),heZoc,MX(x,.0078,u*.0795));
   // taco de la cara de dentro, para otro travesaño que aquí no se pone, con su pomo
   const v=.0560,X=x-s*(prof(v)+.0040);B.add(rbox(.0220,.0150,.0250,.0016,.01,2),heZoc,MX(X,v,-.0240)).add(lathe([[0,0],[.0072,0],[.0072,.0070],[.0062,.0080],[0,.0080]],.0006,40,{mod:KN(22,.045),r0:.0070}),heGrc,mul(MX(X-s*.0030,v,-.0116),AZ))}
  else B.add(zoc,heZoc,mul(MX(x,pl+hb/2,0),MX(0,0,0,0,Math.PI/2))).add(rbox(.0745,pl,.1690,.0008,.03),heCin,MX(x,pl/2+.0001,0));
  // mordazas: arriba y a los lados; el eje y de cada una va hacia fuera del aro
  for(const [a,G] of gra||!o.sep?[[Math.PI,MA],[Math.PI/2,ML],[-Math.PI/2,ML]]:[[Math.PI,MA],[HCS[1],ML],[HCS[0],ML]]){const c=Math.cos(a),d=Math.sin(a),m=new THREE.Matrix4().makeBasis(V3(0,d,c),V3(0,-c,d),V3(1,0,0));m.setPosition(x,y-R*c,R*d);B.add(G,heZoc,m)}
  // cara de fuera: hembrillas con su número y las características
  const F=v=>mul(MX(x+s*prof(v),v,0,0,s*Math.PI/2),MX(0,0,0,-inc));for(const n of[1,2]){const m=mul(F(yb),MX((n===1?-1:1)*zb,0,.0001));hemb(B,m,'k');const c=(o.cl||{})[q+n];if(c)O.cl[q+n]=clav(B,mul(m,MX(0,0,.0017)),c[0],c[1])}
  if(gra){for(const n of[1,2])rotulo(B,.0090,.0090,16,(c,W,H)=>{c.fillStyle='#e4e2da';c.beginPath();c.rect(0,0,W,H);c.fill();c.fillStyle='#23262a';tx(c,String(n),W/2,H/2+2.5,6.8,'center',700)},'heb'+n,mul(F(yb),MX((n===1?-1:1)*(zb+.0125),0,.00025)))}
  else rotulo(B,.0900,.0240,12,(x,W,H)=>{x.fillStyle='#e6e7e4';tx(x,'1',W/2-zb*1000-13,H/2+3.4,8.6,'center',600);tx(x,'2',W/2+zb*1000+13,H/2+3.4,8.6,'center',600)},'hel1',mul(F(yb),MX(0,0,.00025)));
  rotulo(B,.0800,.0060,14,(x,W,H)=>{x.fillStyle='#c9cbc9';tx(x,'154 espiras  ·  R = 20 cm  ·  máx. 5 A',W/2,4.3,3.5,'center',500)},'hel2',mul(F(gra?.0205:.0150),MX(0,0,.00025)))}
 // travesaños, entre las mordazas de los lados: el gris delante, con sus dos pomos, y el negro detrás
 if(gra){const l=2*(e-.0215),g=new THREE.Shape();[[0,0],[.0230,0],[.0215,-.0030],[.0010,-.0250],[0,-.0250]].forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath();const CAR=plancha(g,.0100,.0010,.012);for(const s of[-1,1]){const z=s*R,mt=s>0?heGrc:heZoc;B.add(rbox(l,.0190,.0150,.0016,.013,2),mt,MX(0,y,z));for(const q of[-1,1]){B.add(lathe([[0,0],[.0082,0],[.0082,.0058],[.0070,.0070],[0,.0070]],.0007,44,{mod:KN(26,.04),r0:.0078}),mt,mul(MX(q*(l/2-.0125),y,z+s*.0073),s>0?AZ:mul(MX(0,0,0,0,Math.PI),AZ)));
    // cartela en la que se apoya el travesaño
    B.add(CAR,heZoc,mul(MX(q*(e-.0222),y-.0098,z),new THREE.Matrix4().makeScale(-q,1,1),MX(0,0,-.0050)))}
   for(const u of[-1,1])B.add(cyl(.0021,-.0002,.0003,.0001,14),M.blk2,MX(u*.0110,y+.0094,z))}}
 // las de cobre: dos travesaños negros, uno detrás y otro delante, más abajo, con las pinzas de muelle que llevan en el centro
 if(!gra&&o.sep)for(const a of HCS){const c=Math.cos(a),d=Math.sin(a),l=2*(e-.0232),m=MX(0,y-R*c,R*d);B.push(m);B.add(rbox(l,.0230,.0150,.0014,.014,2),heNav);for(const q of[-1,1])B.add(rbox(.0210,.0290,.0200,.0018,.011,2),heZoc,MX(q*(l/2-.0096),-.0012,0));
  B.add(rbox(.0480,.0014,.0130,.0004,.012,1),M.nik,MX(0,.0121,0));for(const q of[-1,1]){tornC(B,MX(q*.0080,.0128,0),.0022,'cruz',M.nik,q);const P=[[.0236,.0002],[.0270,.0016],[.0262,.0100],[.0196,.0220],[.0186,.0300],[.0216,.0370],[.0262,.0410]].map(p=>V3(p[0]*q,p[1],0)),k=new THREE.CatmullRomCurve3(P,false,'centripetal'),S=[],n=26;for(let i=0;i<=n;i++){const p=k.getPointAt(i/n);S.push([p.x,p.y])}const W=[],N=[],I=[],U=[];for(const f of[1,-1]){const b=W.length/3;for(let i=0;i<=n;i++){const t=k.getTangentAt(i/n),nx=t.y*f,ny=-t.x*f;for(const z of[-.0045,.0045]){W.push(S[i][0]+nx*.0003,S[i][1]+ny*.0003,z);N.push(nx,ny,0);U.push(0,0)}}for(let i=0;i<n;i++){const u=b+2*i;f<0?I.push(u,u+1,u+2,u+1,u+3,u+2):I.push(u,u+2,u+1,u+1,u+2,u+3)}}B.add(geo(W,N,I,U),M.nik,MX(0,.0126,0))}B.pop()}
 B.done();O.B=B;
 // salida de la clavija de un borne, en la escena
 O.j=n=>O.sal(O.cl[n]);O.cen=()=>hacia(O.W,0,y,0);return O}
