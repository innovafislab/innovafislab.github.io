/* ================= osciloscopio digital de dos canales (prácticas de Cuántica) ================= */
// El nuevo del laboratorio, el mismo que en Circuitos (cir_osc.js, de donde salen sus medidas y lo que lleva impreso) y en el Motor de Stirling, hecho con las piezas de este motor: 301 × 152 × 70 mm, el frente crema con la pantalla de 7 pulgadas a la izquierda, cinco teclas de menú y los mandos a la derecha; por detrás, la carcasa gris con la espalda hundida
// Medidas del frente en milímetros desde su esquina de abajo a la izquierda. OD.t: lo que se inclina hacia atrás. ODM: del aparato (el origen, en la mesa, debajo del centro del frente) al plano del frente; odX(x, y, z): un punto del frente
const OD={W:301,H:143,t:.1767,h0:.00865,z0:.0215,L:[13.6,35.6,171.4,122.9],P:[[204,2.3,2],[282.7,3.2,3],[291.2,24,2],[297.3,24.6,1.5],[297.3,138.8,3],[214,139.4,2],[204,129.8,2]],zp:-.0009,ch:[[135.6,15.4],[170.4,15.4]],sk:[107.9,93.7,79.5,65.3,51.2],on:[24.8,13.3],
 K:[['m',223.8,121.6],['hp',220.4,96.1],['hs',280.6,96.1],['y0',220.4,70.3],['y1',251.2,70.5],['v0',220.5,19.9],['v1',250.5,20.2],['tl',280.8,69.2]], // ruedas: nombre, x, y
 // teclas: nombre, x, y, ancho, alto, forma (0, rectangular; 1, pastilla; 2, redonda por la derecha), rótulo
 B:[['util',252,128.4,11.2,6.4,0,'Utilidad'],['auto',270.2,128.4,11.2,6.4,0,'Auto'],['run',286.6,128.2,11.6,6.4,2,'Marcha'],['med',252,115.3,11.2,6.4,0,'Medidas'],['adq',270.2,115.3,11.2,6.4,0,'Adquirir'],['cur',286.6,115.3,11.6,6.4,2,'Cursores'],['hor',249.6,96.3,12.2,6.6,1,'HOR'],['mat',234.5,56.5,12.2,6.6,1,'MAT'],['c0',219.8,42.2,13.4,7,1,'CH1'],['c1',250,42.5,13.4,7,1,'CH2'],['tme',279.2,50.8,12.2,6.6,1,'Menú'],['for',279.2,36.2,12.2,6.6,1,'Forzar'],['cop',279,21.5,12.2,6.6,1,'Copiar']]},
 ODM=mul(MX(0,OD.h0,0),MX(0,0,0,-OD.t)),ODF=mul(ODM,MX(-.1505,0,0)),odX=(x,y,z=0)=>mul(ODF,MX(x/1000,y/1000,z)),ODR=.0142; // ODR: lo que sobresale una rueda
const osciDG=(()=>{const X=v=>v/1000;
 // pieza puesta con una matriz que la refleja: se da la vuelta a sus triángulos
 const esp=(g,m)=>{if(m.determinant()<0){const I=g.index.array;for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}return g};
 /* ----- contornos y caras (los de cir_base.js) ----- */
 // polígono [x, y, radio de la esquina, radio del canto del lado que empieza ahí] en milímetros → puntos [x, y, nx, ny, canto] en metros, con la normal hacia fuera
 const ciC=(P,c=.012,k=5)=>{const n=P.length,Q=[],D=P.map((p,i)=>{const q=P[(i+1)%n],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y);return [x/l,y/l]}),K=i=>{const v=P[(i+n)%n][3];return v===undefined?undefined:v/1000};
  for(let i=0;i<n;i++){const p=P[i],a=D[(i+n-1)%n],b=D[i],r=Math.max(p[2]||0,.05),t=Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]),s=t<0?-1:1,l=r*Math.tan(Math.abs(t)/2),x0=p[0]-a[0]*l,y0=p[1]-a[1]*l,n0=[a[1],-a[0]],cx=x0-s*r*n0[0],cy=y0-s*r*n0[1],m=Math.max(1,Math.ceil(Math.abs(t)/(Math.PI/2)*k)),e0=K(i-1),e1=K(i);
   for(let j=0;j<=m;j++){const u=t*j/m,cc=Math.cos(u),ss=Math.sin(u),nx=n0[0]*cc-n0[1]*ss,ny=n0[0]*ss+n0[1]*cc;Q.push([(cx+s*r*nx)/1000,(cy+s*r*ny)/1000,nx,ny,e0===undefined?undefined:e0+(e1-e0)*j/m])}}
  const R=[],m=Q.length;for(let i=0;i<m;i++){const a=Q[i],b=Q[(i+1)%m],l=Math.hypot(b[0]-a[0],b[1]-a[1]),z=Math.max(1,Math.ceil(l/c));R.push(a);for(let j=1;j<z;j++){const u=j/z,nx=a[2]+(b[2]-a[2])*u,ny=a[3]+(b[3]-a[3])*u,h=Math.hypot(nx,ny)||1;R.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,nx/h,ny/h,a[4]===undefined?undefined:a[4]+(b[4]-a[4])*u])}}return R},
 ciR=(x0,y0,x1,y1,r=1,c,k)=>ciC([[x0,y0,r],[x1,y0,r],[x1,y1,r],[x0,y1,r]],c,k),ciO=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI;return [(x+r*Math.cos(a))/1000,(y+r*Math.sin(a))/1000,Math.cos(a),Math.sin(a)]}),
 ciPas=(x,y,w,h,k=7)=>ciR(x-w/2,y-h/2,x+w/2,y+h/2,h/2-.01,.02,k),ciM=(C,d)=>C.map(p=>{const e=p[4]??d;return new THREE.Vector2(p[0]-p[2]*e,p[1]-p[3]*e)}),
 // piel que sigue el contorno C: canto redondeado de radio r desde la cara z y pared hasta z1; h: es el borde de un agujero
 ciP=(C,r,z,z1,h,n=4,c=.012)=>{const q=C.length,s=h?-1:1,P=[],N=[],U=[],I=[],k=Math.max(1,Math.ceil((z-r-z1)/c)),m=(r>1e-6||C[0][4]!==undefined?n+1:1)+k;for(let i=0;i<=q;i++){const p=C[i%q],e=p[4]??r,f=(o,y,a,b)=>{P.push(p[0]+s*p[2]*o,p[1]+s*p[3]*o,y);N.push(s*p[2]*a,s*p[3]*a,b);U.push(0,0)};
   if(m>k+1)for(let j=0;j<=n;j++){const a=j/n*Math.PI/2;f(-e+e*Math.sin(a),z-e+e*Math.cos(a),Math.sin(a),Math.cos(a))}else f(0,z,1,0);for(let j=1;j<=k;j++)f(0,z-e+(z1-z+e)*j/k,1,0)}
  for(let i=0;i<q;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;h?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}return geo(P,N,I,U)},
 // triángulos parecidos entre sí (Delaunay): así la luz de una cara grande sale lisa
 ciDel=P=>{const n=P.length,ix=[...P.keys()].sort((a,b)=>P[a][0]-P[b][0]);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const [x,y] of P){a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}const d=Math.max(a1-a0,b1-b0)*20,cx=(a0+a1)/2,cy=(b0+b1)/2,Q=P.concat([[cx-d,cy-d],[cx,cy+d],[cx+d,cy-d]]),
   cir=(i,j,k)=>{const [ax,ay]=Q[i],bx=Q[j][0]-ax,by=Q[j][1]-ay,ex=Q[k][0]-ax,ey=Q[k][1]-ay,D=2*(bx*ey-by*ex),b=bx*bx+by*by,e=ex*ex+ey*ey,x=(ey*b-by*e)/D,y=(bx*e-ex*b)/D;return {i,j,k,x:ax+x,y:ay+y,r:x*x+y*y}};let A=[cir(n,n+1,n+2)];const F=[];
  for(const c of ix){const [x,y]=Q[c],E=new Map(),B=[];for(const t of A){const dx=x-t.x,dy=y-t.y;if(dx>0&&dx*dx>t.r){F.push(t);continue}if(dx*dx+dy*dy>t.r){B.push(t);continue}for(const [u,v] of[[t.i,t.j],[t.j,t.k],[t.k,t.i]]){const k=u<v?u*65536+v:v*65536+u;E.has(k)?E.set(k,null):E.set(k,[u,v])}}for(const e of E.values())if(e)B.push(cir(e[0],e[1],c));A=B}
  return F.concat(A).filter(t=>t.i<n&&t.j<n&&t.k<n&&isFinite(t.r))},
 ciEn=(x,y,L)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if(a.y>y!==b.y>y&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c},
 // cara plana en z, metida r desde el contorno, con agujeros [contorno, radio de su canto]. s: lado de los triángulos (m)
 ciF=(C,r,H=[],z=0,s=0)=>{const O=ciM(C,r),HH=H.map(([q,k])=>ciM(q,-k)),L=[O,...HH],P=[],m=1000;if(!s){const S=new THREE.Shape(O);for(const q of HH)S.holes.push(new THREE.Path(q));const g=new THREE.ShapeGeometry(S);return z?g.translate(0,0,z):g}const R=(k=>()=>(k=k*16807%2147483647)/2147483647-.5)(7);for(const q of L)q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=a.distanceTo(b),n=Math.max(1,Math.ceil(l/(s*.8)));for(let j=0;j<n;j++)P.push([(a.x+(b.x-a.x)*j/n)*m,(a.y+(b.y-a.y)*j/n)*m])});
  const nb=P.length,K=new Map(),ce=s*m,key=(x,y)=>Math.floor(x/ce)*4096+Math.floor(y/ce);for(let i=0;i<nb;i++){const k=key(...P[i]);(K.get(k)||K.set(k,[]).get(k)).push(P[i])}let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of O){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}
  for(let j=0,y=y0+s*.5;y<y1;y+=s*.87,j++)for(let x=x0+s*(j%2?.25:.75);x<x1;x+=s){if(!ciEn(x,y,O)||HH.some(q=>ciEn(x,y,q)))continue;const X=x*m,Y=y*m;let ok=true;for(let u=-1;u<2&&ok;u++)for(let v=-1;v<2&&ok;v++)for(const q of K.get(key(X+u*ce,Y+v*ce))||[])if(Math.hypot(q[0]-X,q[1]-Y)<ce*.52){ok=false;break}if(ok)P.push([X+R()*ce*.06,Y+R()*ce*.06])}
  const I=[];for(const t of ciDel(P)){const a=P[t.i],b=P[t.j],e=P[t.k],x=(a[0]+b[0]+e[0])/3/m,y=(a[1]+b[1]+e[1])/3/m,q=(b[0]-a[0])*(e[1]-a[1])-(b[1]-a[1])*(e[0]-a[0]);if(Math.abs(q)<1e-5||!ciEn(x,y,O)||HH.some(h=>ciEn(x,y,h)))continue;q>0?I.push(t.i,t.j,t.k):I.push(t.i,t.k,t.j)}
  const V=new Float32Array(P.length*3),N=new Float32Array(P.length*3);P.forEach((p,i)=>{V[3*i]=p[0]/m;V[3*i+1]=p[1]/m;V[3*i+2]=z;N[3*i+2]=1});return geo(V,N,I)},
 // chapa maciza vista por delante: cara con agujeros [{C, r, z1, mt}], cantos redondeados y costados hasta z1
 ciX=(B,mt,m,C,o)=>{const z=o.z||0,r=o.r??.0008,H=o.H||[],e=g=>m?esp(g,m):g;B.add(e(ciF(C,r,H.map(h=>[h.C,h.r??.0004]),z,o.s)),mt,m).add(e(ciP(C,r,z,o.z1,false,o.n)),mt,m);for(const h of H)B.add(ciP(h.C,h.r??.0004,z,h.z1??o.z1,true,3),h.mt||mt,m);return B},
 // embudo entre dos contornos con el mismo número de puntos: A, en za; Z, en zb. Se ve por dentro
 ciT=(A,Z,za,zb,n=2)=>{const N=A.length,P=[],I=[],m=n+1;for(let i=0;i<=N;i++){const a=A[i%N],b=Z[i%N];for(let j=0;j<=n;j++){const u=j/n;P.push(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,za+(zb-za)*u)}}for(let i=0;i<N;i++)for(let j=0;j<n;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d)}return crease(geo(P,new Float32Array(P.length),I),26)},
 ciE=(x0,y0,x1,y1,r,k=4,s=[12,7])=>{const Q=[],c=[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]];for(let i=0;i<4;i++){const [x,y,a]=c[i],[X,Y,b]=c[(i+1)%4];for(let j=0;j<=k;j++){const t=(a+90*j/k)*DEG;Q.push([(x+r*Math.cos(t))/1000,(y+r*Math.sin(t))/1000,Math.cos(t),Math.sin(t)])}const p=Q[Q.length-1],t=b*DEG,q=[(X+r*Math.cos(t))/1000,(Y+r*Math.sin(t))/1000],n=s[(i+1)%2];for(let j=1;j<n;j++)Q.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n,p[2],p[3]])}return Q},
 // trozos [x0, y0, x1, y1, z] de una lámina de W × H mm, con su origen en (ox, oy), en cuadros de s mm
 ciQ=(Q,W,H,ox,oy,s=9)=>{const P=[],N=[],U=[],I=[];for(const [a,b,c,d,z] of Q){const o=P.length/3,n=Math.max(1,Math.ceil((c-a)/s)),m=Math.max(1,Math.ceil((d-b)/s));for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const x=a+(c-a)*i/n,y=b+(d-b)*j/m;P.push(ox+x/1000,oy+y/1000,z);N.push(0,0,1);U.push(x/W,y/H)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=o+i*(m+1)+j,l=k+m+1;I.push(k,l,l+1,k,l+1,k+1)}}return geo(P,N,I,U)},
 lam=(W,H,k,f,id)=>{k*=COARSE?.72:1;const t=canvasTex(Math.round(W*k),Math.round(H*k),(x,a,b)=>{x.clearRect(0,0,a,b);x.setTransform(a/W,0,0,b/H,0,0);f(x);x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{const c=t.image,x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(c.width/W,0,0,c.height/H,0,0);f(x);x.setTransform(1,0,0,1,0,0);t.needsUpdate=true});return mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'od'+id,order:3})},
 ciTx=(x,t,X,Y,h,al='center',w=700)=>{x.font=w+' '+h+'px '+FONT;x.textAlign=al;x.fillText(t,X,Y)},ciPo=(x,P,c=true)=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));if(c)x.closePath()};
 const cu='#dbd7cc',mc=mat(cu,.45,0,{grain:.000024,gs:.026,cloud:.20,scr:.20,id:'odc'}),mp=mat('#b3aea3',.50,0,{grain:.000028,gs:.024,cloud:.18,scr:.16,id:'odp'}),mk=mat('#dfdace',.36,0,{grain:.000008,gs:.02,cloud:.16,scr:.10,id:'odk'}),ma=mat('#40568a',.42,0,{cloud:.12,id:'oda'}),mt=mat('#858380',.56,0,{grain:.000014,gs:.02,cloud:.2,scr:.12,id:'odt'}),mg=mat('#61656c',.52,.02,{grain:.000050,gs:.022,cloud:.18,scr:.28,wear:.20,wcol:'#83878e',id:'odg'}),mz=mat('#7f97c0',.40,0,{cloud:.15,id:'odz'}),ms=mat('#5d5e61',.60,0,{cloud:.2,id:'ods'}),
  luz=(c,id)=>{const m=mat(c,.34,0,{id:'odl'+id,uniforms:{uEm:{value:V3()}},head:'uniform vec3 uEm;',frag:'totalEmissiveRadiance+=uEm;'});return {m,pon(h,e){m.color.copy(lin(h));m.userData.u.uEm.value.set(...e)}}},LR=luz('#58d018','r'),LA=luz('#d2b42e','a'),LB=luz('#3a88a8','c');
 /* ----- la rueda: 14,6 mm, con doce facetas, tres arcos azules y el hueco para el dedo ----- */
 const arco=(r0,r1,a0,a1,z,n=12)=>{const P=[],N=[],U=[],I=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const r of[r0,r1]){P.push(r*Math.cos(a),r*Math.sin(a),z);N.push(0,0,1);U.push(0,0)}}for(let i=0;i<n;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}return geo(P,N,I,U)},
  RU=(()=>{const H=ODR,R=.0073,g=lathe([[R,.0002],[R*.978,H-.0002,.0008],[.0041,H-.0002,.0003],[.0036,H-.0010,.0005],[.0014,H-.0016,.0016],[0,H-.0016]],.0005,72,{mod:t=>1-.034*Math.pow(.5+.5*Math.cos(12*t),1.6),r0:.0067,cell:.016,fs:2});g.applyMatrix4(AZ);return {g,a:[0,1,2].map(i=>arco(.00452,.00618,i*2.0944+.24,i*2.0944+1.92,H-.00012))}})();
 /* ----- lo impreso en el panel de mandos: x, y, en milímetros del frente ----- */
 const imp=x=>{const Y=v=>140-v,T=(t,a,b,h,al,w)=>ciTx(x,t,a-203,Y(b)+h*.36,h,al,w),L=(P,c)=>{ciPo(x,P.map(p=>[p[0]-203,Y(p[1])]),c)},ne='#2a2a2c',gr='#6a6a6c';x.textBaseline='alphabetic';x.lineJoin='miter';
  const fl=(a,b,s=1)=>{x.fillStyle=ne;x.save();x.translate(a-203,Y(b));x.scale(s,1);x.beginPath();x.moveTo(.15,-3.2);x.quadraticCurveTo(-.55,-.9,-.35,.5);x.lineTo(-1.05,.42);x.lineTo(-.05,2.6);x.lineTo(.95,.55);x.lineTo(.25,.5);x.quadraticCurveTo(.15,-1,.45,-3.1);x.closePath();x.fill();x.restore()},
  em=(a,b)=>{x.fillStyle=ne;ciPo(x,[[-1.05,.2],[1.05,.2],[.75,-1.35],[-.75,-1.35]].map(p=>[p[0]+a-203,p[1]+Y(b)]));x.fill();x.fillRect(a-203-2,Y(b)+.15,4,.3);ciPo(x,[[-.5,-2.15],[.5,-2.15],[0,-1.45]].map(p=>[p[0]+a-203,p[1]+Y(b)]));x.fill();x.fillRect(a-203-.16,Y(b)-2.75,.32,.8)},
  tr=(a,b,v)=>{x.strokeStyle=ne;x.lineWidth=.24;for(const s of[-1,1]){ciPo(x,v?[[a-203-.85,Y(b)+s*.35],[a-203+.85,Y(b)+s*.35],[a-203,Y(b)+s*1.75]]:[[a-203+s*.35,Y(b)-.8],[a-203+s*.35,Y(b)+.8],[a-203+s*1.7,Y(b)]]);x.stroke()}},
  ar=(a,b,r0,r1,a0,a1,c)=>{x.fillStyle=c;x.beginPath();x.arc(a-203,Y(b),r1,-a0*DEG,-a1*DEG,true);x.arc(a-203,Y(b),r0,-a1*DEG,-a0*DEG,false);x.closePath();x.fill()};
  // recuadros
  x.strokeStyle=ne;x.lineWidth=.30;
  L([[207.7,108],[209.8,109.9],[230,109.9],[232.7,108],[236.9,108],[240.2,110.4],[260.4,110.4],[263.7,108],[268.1,108],[270.9,110.4],[291.5,110.4],[294.6,108],[294.6,86.1],[267.7,86.1],[264.5,89.2],[240.2,89.2],[236.5,86.1],[207.7,86.1]],true);x.stroke();
  L([[255.8,28.8],[255.8,33.8],[263.2,37.8],[263.2,88],[241.5,88],[237.7,84.4],[207.7,84.4],[207.7,37],[215.2,32.8],[215.2,28.8]]);x.stroke();L([[294.6,83],[294.6,34.9],[289.6,30.4],[272.1,30.4],[266.5,34.6],[266.5,81.5],[271.9,81.5],[274.6,84]]);x.stroke();
  for(const [a,b] of[[76.8,63.5],[49.4,36.1]]){x.lineWidth=.22;L([[235.5,a],[235.5,b]]);x.stroke()}
  x.fillStyle=gr;for(const P of[[[238.6,107.8],[240.3,110.4],[260.4,110.4],[262.8,107.8],[261.8,106.5],[240,106.5]],[[239.8,85.7],[241.5,88],[263.2,88],[263.2,83.8],[240.8,83.8]],[[274.2,82],[276.4,84.9],[294.8,84.9],[294.8,81],[275,81]],[[207.7,37],[215.2,32.8],[215.2,29.5],[207.7,33.8]],[[263.2,37.6],[255.8,33.4],[255.8,30.1],[263.2,34.2]]]){L(P,true);x.fill()}
  // arcos de las escalas
  ar(280.6,96.1,7.0,9.3,52,184,'#77777a');ar(220.5,19.9,7.0,9.5,2,178,'#dcae1e');ar(250.5,20.2,7.0,9.5,2,178,'#3f8fd4');
  x.fillStyle='#d8d6d0';T('Horizontal',250.7,108.4,2.7);T('Vertical',252.4,85.9,2.7);T('Disparo',285.4,82.9,2.7);
  x.fillStyle=ne;T('Multifunción',222.6,135.2,2.9);T('Posición',220.2,106.8,2.9);T('Escala',282.6,107.7,2.9);T('Posición',233.6,80.6,2.9);T('Escala',237.2,33.6,2.9);T('Nivel',273.6,77.6,2.5);T('CH1',220.4,31.1,2.5);T('CH2',250.4,31.4,2.5);
  T('Cerrar',210.6,126.6,1.65,'center',600);T('menú',210.6,124.8,1.65,'center',600);T('Cero',229.6,104.6,1.65,'center',600);T('Cero',244.6,78.2,1.65,'center',600);T('50 %',290.6,73.4,1.65,'center',600);
  em(210.6,129.2);em(229.6,107.2);em(244.6,80.8);em(290.6,76);tr(211.4,106.8);tr(275.2,107.7);tr(225,80.6,true);tr(230.2,33.6,true);
  fl(213.4,120.2);fl(270.6,93.6);fl(290.9,93.6,-1);T('s',270.4,89.4,2.3);T('ns',290.9,89.4,2.3);fl(210.2,16.8);fl(230.9,16.8,-1);fl(240.4,17);fl(261,17,-1);T('V',210,12.4,2.3);T('mV',231.2,12.4,2.3);T('V',240.2,12.6,2.3);T('mV',261.2,12.6,2.3);
  // salida para ajustar las sondas
  x.strokeStyle=ne;x.lineWidth=.22;L([[284.6,18.2],[287.3,18.2],[281.9,4.8],[280,7.6]],true);x.stroke();T('5 V',285,15.6,1.9,'center',600);L([[282.2,11.5],[283,11.5],[283,13],[284.2,13],[284.2,11.5],[285,11.5]]);x.stroke();L([[282.2,9.6],[282.2,8.4]]);x.stroke();L([[280.9,8.4],[283.5,8.4]]);x.stroke();for(const a of[281.3,282.3,283.3]){L([[a,8.4],[a-.45,7.6]]);x.stroke()}
  // rótulos de las teclas: van sobre ellas
  for(const [k,a,b,w,h,f,t] of OD.B){x.fillStyle=k==='run'?'#24400a':'#1b1b1d';const s=f===1?(k==='c0'||k==='c1'?2.9:2.35):2.0;T(t,a+(f===2?.1:0),b,s,'center',700)}},
 /* ----- lo impreso a la izquierda, bajo la pantalla y arriba ----- */
 im2=x=>{const Y=v=>143-v,ne='#29292b',T=(t,a,b,h,al,w)=>{ciTx(x,t,a,Y(b)+h*.36,h,al,w)},L=(P,c)=>ciPo(x,P.map(p=>[p[0],Y(p[1])]),c);x.textBaseline='alphabetic';x.lineJoin='round';
  x.fillStyle='#e9e5da';L([[13.6,141.2],[104,141.2],[98.4,134.9],[12.6,134.9]],true);x.fill();x.fillStyle='#5b5c5f';L([[77,141.2],[104,141.2],[98.4,134.9],[71.4,134.9]],true);x.fill();x.fillStyle='#d98a2b';L([[75.9,141.2],[77,141.2],[71.4,134.9],[70.3,134.9]],true);x.fill();x.fillStyle=ne;T('OSCILOSCOPIO',16.4,138.1,3.7,'left',800);T('digital',47.6,138,3.3,'left',500);x.fillStyle='#e4e2da';T('2 canales',90,139.6,2.1,'center',600);T('20 MHz · 100 MS/s',87.2,136.8,2.1,'center',600);
  // del borde de la pantalla a las teclas de menú
  x.strokeStyle='#55534e';x.lineWidth=.26;for(const y of OD.sk){L([[177.2,y],[184.6,y]]);x.stroke()}
  x.fillStyle=x.strokeStyle=ne;T('CH1',116,24.4,4.3,'center',800);T('CH2',190.3,24.4,4.3,'center',800);x.lineWidth=.35;for(const a of[116,190.3]){L([[a-5.4,21.7],[a+4.6,21.7]]);x.stroke();L([[a-4.6,20.7],[a+5.6,20.7]]);x.stroke()}
  T('1 MΩ,',109.8,13.6,2.9,'center',600);T('20 pF ≤ 300 V ef.',108.6,9.2,2.75,'center',600);T('400 V',188,15.6,2.9,'center',600);T('CAT II',190,11.6,2.9,'center',600);
  // toma coaxial con su masa
  for(const [a,b] of[[102.6,13.6],[190,6.6]]){x.lineWidth=.32;x.beginPath();x.arc(a,Y(b+.5),1.15,-.9,4.0);x.stroke();x.beginPath();x.arc(a,Y(b+.5),.42,0,7);x.fill();L([[a,b-.7],[a,b-1.9]]);x.stroke();L([[a-1.5,b-1.9],[a+1.5,b-1.9]]);x.stroke();for(const q of[-1.1,0,1.1]){L([[a+q,b-1.9],[a+q-.55,b-2.7]]);x.stroke()}}
  const avi=(a,b,s)=>{x.lineWidth=.36*s;L([[a-2*s,b-1.5*s],[a+2*s,b-1.5*s],[a,b+2*s]],true);x.stroke();x.fillRect(a-.2*s,Y(b+.75*s),.4*s,1.15*s);x.beginPath();x.arc(a,Y(b-.98*s),.24*s,0,7);x.fill()};avi(195.6,15.5,.95);avi(27.6,24.4,1.75);
  // encendido: suelto y pulsado
  x.lineWidth=.35;x.beginPath();x.arc(15,Y(26.3),1.25,0,7);x.stroke();x.fillRect(13.6,Y(24.5),2.8,1.7);x.fillRect(12.8,Y(22.8),4.4,.55);x.fillRect(20.3,Y(27.4),.55,2.1);x.fillRect(19.2,Y(23.7),2.8,.9);x.fillRect(18.4,Y(22.8),4.4,.55);
  // símbolo del conector de memoria, en relieve: casi del color de la caja
  x.strokeStyle=x.fillStyle='rgba(150,142,126,.75)';x.lineWidth=.34;L([[51,14.6],[59,14.6]]);x.stroke();x.beginPath();x.arc(51,Y(14.6),.75,0,7);x.fill();L([[59,15.3],[60.3,14.6],[59,13.9]],true);x.fill();L([[52.8,14.6],[54.4,16.2],[56,16.2]]);x.stroke();L([[54,14.6],[55.4,13],[56.6,13]]);x.stroke();x.fillRect(56.6,Y(13.5),1,1);x.beginPath();x.arc(56.4,Y(16.2),.5,0,7);x.fill()};
 /* ----- el aparato. trazo(x, w, h, estado): dibuja la pantalla ----- */
 return function(par,trazo){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B,M:ODM,k:{},t:{}},{W,H,t,h0,z0,L:LC}=OD;B.push(ODF);
  // frente: una pieza con el hueco de la pantalla, el del panel de mandos, los de los dos conectores y el de la memoria
  const EM=ciE(7.4,31,176.6,127.2,5),PL=ciC(OD.P),US=ciR(64.6,11.6,78.0,17.6,.5,.008,2);
  ciX(B,mc,undefined,ciC([[50.5,0,1,2.3],[W,0,8,2.3],[W,H,7,2.3],[0,H,7,2.3],[0,18,.4,.15],[42,18,1.6,.7]]),{r:.0023,z1:-z0,n:5,s:.0068,H:[{C:EM,r:.0007,z1:-.0007},{C:PL,r:.0004,z1:-.0012},...OD.ch.map(([x,y])=>({C:ciO(x,y,11.2,48),r:.0004,z1:-.0006})),{C:US,r:.0002,z1:-.0090,mt:M.nik}]});
  // esquina del interruptor: una faceta que se mete hacia abajo
  ciX(B,mc,new THREE.Matrix4().set(1,0,0,0,0,1,0,0,0,.2,1,-.0036,0,0,0,1),ciC([[0,0,7,2.3],[52,0,.1,0],[52,18,.1,0],[0,18,.4,2.3]]),{r:.0023,z1:-z0,n:5,s:.0060});
  for(const [a,b] of[[42.5,75],[227.5,259]])B.add(cuExt([[a,0],[b,0],[b+3.6,10],[a-3.6,10]],.0150,.0009,2,[],.016),mc,mul(MX(.1505,0,0),MX(0,0,0,t),MX(-.1505,-h0,-.0128))); // las patas plegables, abiertas: planas sobre la mesa
  // embocadura de la pantalla y rayas de sus teclas de menú
  B.add(ciT(EM,ciE(LC[0]-.2,LC[1]-.2,LC[2]+.2,LC[3]+.2,1.2),-.0006,-.0047),mc);const lc=[(LC[0]+LC[2])/2000,(LC[1]+LC[3])/2000,(LC[2]-LC[0])/1000,(LC[3]-LC[1])/1000];O.lc=lc;for(const y of OD.sk)B.add(rbox(.0062,.00026,.0001,.00002,.02,1),ms,MX(X(174.1),X(y),-.00262,0,-Math.atan2(.0041,.0050)));
  // panel de mandos, un poco hundido
  B.add(new THREE.PlaneGeometry(.0950,.1390,14,20),mp,MX(.2506,.0708,OD.zp));
  // conectores en su taza, y ranura de la memoria
  for(const [x,y] of OD.ch){B.add(lathe([[.0112,-.0004],[.0084,-.0062],[0,-.0062]],.0006,48,{cell:.004}),mc,mul(MX(X(x),X(y),0),AZ)).add(lathe([[.0111,-.0002],[.0112,.0005],[.0118,.0006],[.0121,-.0001]],.0002,52),mc,mul(MX(X(x),X(y),0),AZ));bncAt(B,MX(X(x),X(y),-.0062))}
  B.add(rbox(.0134,.0060,.0010,.0002,.01,1),M.blk2,MX(X(71.3),X(14.6),-.0086)).add(rbox(.0116,.0018,.0076,.0002,.01,1),M.pla,MX(X(71.3),X(15.7),-.0050));
  // patillas para ajustar las sondas
  for(const [y,a] of[[16.2,0],[8.6,.25]])B.add(rbox(.0030,.0062,.0010,.0003,.01,1),M.nik,MX(X(293.8),X(y),.0022,.35,0,a)).add(ring(.0010,.0021,-.0004,.0004,.0002,14),M.nik,mul(MX(X(294.6),X(y-2.6),.0036,0,.5),AZ)).add(rbox(.0036,.0070,.0004,.0001,.01,1),M.blk2,MX(X(293.6),X(y),.0001));
  // teclas: cada una en su grupo, con su rótulo encima; O.t[k].hun(i): apretada (1) o no
  const CAL=lam(95,138,14,imp,'A'),tecla=(k,c,m,C,al,o={})=>{B.add(ciF(C,-(o.ra??.0004),[],.00004),M.blk2,m);const p=new THREE.Group(),h=new THREE.Group();p.applyMatrix4(mul(ODF,m));g.add(p);p.add(h);const b=new Body(h),r=o.r??.0007,q=o.c??.0011;b.add(ciF(C,r,[],al,.02),c).add(ciP(C,r,al,-.0002-q,false,3),c);if(o.mas)o.mas(b);b.done();return O.t[k]={g:h,B:b,p,hun(i){h.position.z=-q*i}}};
  for(const [k,x,y,w,h,f] of OD.B)tecla(k,k==='run'?LR.m:k==='c0'?LA.m:k==='c1'?LB.m:k==='cop'?mz:mt,MX(X(x),X(y),OD.zp),f===1?ciPas(0,0,w,h,6):f===2?ciC([[-w/2,-h/2,.6],[w/2,-h/2,h/2-.05],[w/2,h/2,h/2-.05],[-w/2,h/2,.6]],.02,5):ciR(-w/2,-h/2,w/2,h/2,.7,.02,3),.0026,{c:.0013,mas(b){b.add(ciQ([[x-w/2-203,y-h/2-2,x+w/2-203,y+h/2-2,.00266]],95,138,X(203-x),X(2-y)),CAL)}});
  OD.sk.forEach((y,i)=>tecla('s'+i,mt,MX(X(190.4),X(y),0),ciR(-5.6,-3.4,5.6,3.4,.9,.02,3),.0019,{c:.0010,ra:.0005}));
  // el interruptor: apretado, encendido; suelto, sale
  tecla('on',mc,mul(MX(X(OD.on[0]),X(OD.on[1]),-.00094),MX(0,0,0,-.1974)),ciPas(0,0,17.2,8.8,8),.0027,{c:.0014,r:.0008,mas(b){b.add(arco(.00150,.00185,2.2,2.2+4.98,.00274,20),ms).add(rbox(.00036,.0019,.00006,.00002,.01,1),ms,MX(0,.0015,.00274))}});
  B.pop();
  // carcasa de atrás: el costado, con la espalda hundida, en dos mitades que se juntan en el centro
  B.push(ODM);{const P=[],m=(u,a,b)=>a+(b-a)*u,wb=.2840;for(let i=0;i<=14;i++){const u=i/14,e=Math.sin(Math.PI*Math.pow(u,.92));P.push([m(u,.0700,.0668)-.0130*Math.pow(Math.max(e,0),.8),.0160+.1070*u])}const E=y=>{const u=cl((y-.0160)/.1070,0,1)*14,i=Math.min(13,Math.floor(u));return P[i][0]+(P[i+1][0]-P[i][0])*(u-i)};
   {const q=(z,y,r)=>[-z*1000,y*1000,r],C=ciC([q(.0200,.0022,.3),...[[.0200,.1412,.3],[.0625,.1416,3.5],[.0670,.1330,14]].map(v=>q(...v)),...P.slice(1,14).reverse().map(([z,y])=>q(z,y,46)),q(.0700,.0140,8),q(.0660,.0040,4)],.013,5);
    for(const s of[-1,1]){const K=s>0?new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)):new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(1,0,0));ciX(B,mg,mul(MX(-s*wb/2,0,0),K),C,{r:.0017,z1:-wb/2,s:.0095,n:4})}}
   B.add(ciF(ciC([[-150.5,0,8],[150.5,0,7],[150.5,143,7],[-150.5,143,7]]),0,[],0,.03),mc,mul(MX(0,0,-z0+.0002),MX(0,0,0,0,Math.PI))).add(rbox(.2880,.1390,.0040,.0010,.03,1),M.blk2,MX(0,.0716,-z0+.0004));
   // rejillas, asa y patas plegadas
   for(const s of[-1,1])for(let i=0;i<13;i++){const y=.0330+i*.0066,z=E(y),dz=(E(y+.002)-E(y-.002))/.004;B.add(rbox(.0560,.0026,.0012,.0006,.03,1),M.blk2,MX(s*.0960,y,-z+.0002,-Math.atan(dz)))}
   {const y=.14145,f=(x,z,w,d)=>B.add(rbox(w,.0010,d,.0002,.03,1),M.blk2,MX(x,y-.0003,-z));f(0,.0262,.1546,.0007);f(-.0776,.0420,.0007,.0312);f(.0776,.0420,.0007,.0312);B.add(rbox(.1540,.0012,.0300,.0005,.02,1),mg,MX(0,y,-.0418));B.add(rbox(.0300,.0058,.0010,.0004,.02,1),M.blk2,MX(0,.1262,-.0669))}
   for(const s of[-1,1])B.add(rbox(.0210,.0250,.0060,.0016,.014,2),mg,MX(s*.0880,.0172,-.0700)).add(rbox(.0150,.0012,.0010,.0003,.02,1),M.blk2,MX(s*.0880,.0212,-.0732)).add(cyl(.0060,0,.0016,.0005,20),M.gom,MX(s*.1180,.0050,-.0616,Math.PI));
   for(const [x,y] of[[-.132,.0220],[.132,.0220],[-.132,.1200],[.132,.1200]])tornC(B,mul(MX(x,y,-E(y)+.0008),MX(0,0,0,0,Math.PI),AZ),.0026,'cruz',M.nik,x*9+y*31);
   // placa de características, pegada siguiendo la curva
   {const tx=lam(56,29,11,x=>{const w=56,h=29;x.textBaseline='alphabetic';x.fillStyle='#d3d4d2';x.beginPath();x.rect(.2,.2,w-.4,h-.4);x.fill();x.fillStyle='#24272b';ciTx(x,'Osciloscopio digital',3,7.4,3.7,'left',700);ciTx(x,'100-240 V ∼  50/60 Hz',3,14.4,2.9,'left',500);ciTx(x,'Potencia máx. 15 W',3,19.8,2.9,'left',500);ciTx(x,'2 canales · 20 MHz',3,25.2,2.9,'left',500)},'C'),P2=[],N2=[],U2=[],I2=[],n=10;for(let j=0;j<=n;j++){const y=.0650+.029*j/n,z=-E(y)-.00025,s=(E(y+.003)-E(y-.003))/.006;for(const i of[0,1]){P2.push((i?-1:1)*.028,y,z);const l=Math.hypot(1,s);N2.push(0,-s/l,-1/l);U2.push(i,j/n)}if(j){const a=2*j-2;I2.push(a,a+1,a+2,a+1,a+3,a+2)}}B.add(geo(P2,N2,I2,U2),tx)}
   // costados: agarradero; a la izquierda, la toma de red, que en este aparato va en el costado
   for(const s of[-1,1]){const m=mul(MX(s*(wb/2-.0002),0,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(s,0,0)));B.add(esp(cuExt([[24,20],[60,20],[52,62],[56,122],[24,122]],.0012,.0004,1,[],.026),m),mg,m)}
   const q=mul(MX(-wb/2-.0010,.0350,-.0440),MX(0,0,0,0,-Math.PI/2));B.add(rbox(.0290,.0235,.0022,.0008,.02,1),M.blk2,q);O.red=mul(ODM,q)}
  B.pop();
  // calcomanías: el panel y el resto del frente
  B.add(ciQ([[0,0,95,138,OD.zp+.00006]],95,138,.203,.002),CAL,ODF);{const z=.00006;B.add(ciQ([[11,134.4,106,141.8,z],[91,4,126,27.6,z],[183,3,200,27.6,z],[11.5,20.6,33,29,z],[50,11.6,61,17.6,z],...OD.sk.map(y=>[177,y-1,185,y+1,z])],200,143,0,0),lam(200,143,9,im2,'B'),ODF)}
  B.done();
  // la pantalla
  O.D=new Disp(COARSE?1200:1600,COARSE?720:960,trazo);O.P=dispMesh(g,lc[2],lc[3],dispMat(O.D.t),mul(ODF,MX(lc[0],lc[1],-.0046)));O.P.userData.noFit=true;
  // las ruedas, sin tope: O.k[k].g.rotation.z
  for(const [k,x,y] of OD.K){const p=new THREE.Group(),h=new THREE.Group();p.applyMatrix4(odX(x,y,OD.zp));g.add(p);p.add(h);const b=new Body(h);b.add(RU.g,mk);for(const a of RU.a)b.add(a,ma);b.done();O.k[k]=cuGira({g:h,B:b,h:ODR},5)}
  // luces: la tecla de marcha, verde midiendo y roja parado; las de los canales, encendidas si se ve el canal
  O.luces=(on,run,c1,c2)=>{const k=[on,run,c1,c2].join();if(k===O._lu)return;O._lu=k;LR.pon(!on?'#8d8a80':run?'#58d018':'#c8261a',!on?[0,0,0]:run?[.13,.42,.02]:[.50,.03,.02]);LA.pon('#d2b42e',on&&c1?[.10,.076,.006]:[0,0,0]);LB.pon('#3a88a8',on&&c2?[.006,.056,.080]:[0,0,0])};
  O.pon=on=>O.t.on.hun(on?1:0);O.pon(1);O.luces(1,1,1,1);O.sk=i=>odX(OD.ch[i][0],OD.ch[i][1],-.0062);return O}})();
