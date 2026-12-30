/* ================= la pizarra de la pared: dos columpios atados ================= */
// La pidió el profesor el 30 dic 2026: con la pared vacía, la práctica quedaba muy sosa. Entre cinco propuestas (pared/LEEME.md) eligió esta, y no la de los relojes de Huygens que estaba puesta, porque aquí no hay sincronización. La tiza, el encerado, el marco y el sitio en el que se cuelga son de met_muro.js, met_pizarra.js y fis_muro.js, que van delante. El dibujo se hace otra vez al cambiar de idioma
// Es la práctica, con niños en vez de pesas: dos columpios de una cuerda en la misma rama, atados por otra de la que cuelga un cubo. Solo empujaron al 1, y al rato el 1 está quieto y el 2 se columpia
const PZC={w:640,h:470};
function dibColumpios(x,k,en){const {w:W,h:H}=PZC,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k,61);const O=tizaPz(x,W,H,k,73),{az}=O,po=(P,g,c,a=1,o={pul:.14})=>{for(let i=1;i<P.length;i++)O.recta(...P[i-1],...P[i],g,c,a,o)};
 O.texto(T('¿QUIÉN EMPUJA A QUIÉN?','WHO IS PUSHING WHOM?'),W/2,60,T(34,36),4.7,C.a,{cen:true});
 const F=416;
 /* el árbol: tronco, rama y hojas */
 const tr=y=>{y.moveTo(18,F+2);y.quadraticCurveTo(40,F-10,42,F-60);y.lineTo(38,170);y.quadraticCurveTo(36,120,64,108);y.quadraticCurveTo(200,92,340,102);y.quadraticCurveTo(480,112,616,96);y.lineTo(614,105);y.quadraticCurveTo(480,126,340,119);y.quadraticCurveTo(200,112,104,130);y.quadraticCurveTo(84,138,84,176);y.lineTo(86,F-60);y.quadraticCurveTo(88,F-10,112,F+2);y.closePath()};
 O.lado(tr,14,94,618,F+4,C.r,.36,{g:7,an:1.45});
 O.curva([[18,F+1],[36,F-16],[42,F-62],[40,250],[38,170],[44,126],[66,108],[200,97],[340,102],[480,108],[616,96]],3.1,C.r);O.curva([[614,105],[480,121],[340,119],[200,114],[106,130],[87,150],[84,180],[85,280],[87,F-62],[92,F-18],[112,F+1]],3.1,C.r);
 for(const [a,b,c,d] of[[58,200,56,262],[70,240,71,322],[55,320,57,376],[68,160,66,196]])O.curva([[a,b],[(a+c)/2+az(0,2),(b+d)/2],[c,d]],1.7,C.r,.6);
 const hoja=(X,Y,a,b)=>{const n=9,P=[];O.quita(y=>y.ellipse(X,Y,a*.94,b*.94,0,0,7));for(let i=0;i<n;i++){const t0=i/n*2*Math.PI,t1=(i+1)/n*2*Math.PI,p=[X+a*Math.cos(t0),Y+b*Math.sin(t0)],q=[X+a*Math.cos(t1),Y+b*Math.sin(t1)],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],e=1.22;P.push([p,[X+(m[0]-X)*e,Y+(m[1]-Y)*e],q])}O.lado(y=>{y.ellipse(X,Y,a*1.04,b*1.04,0,0,7);y.closePath()},X-a-5,Y-b-5,X+a+5,Y+b+5,C.v,.55,{g:8,an:-.5});for(const q of P)O.curva(q,2.8,C.v)};
 hoja(52,114,40,28);hoja(102,93,40,20);hoja(596,97,30,20);
 /* el suelo, con hierba */
 O.recta(8,F+2,W-8,F+2,3.2,C.v);for(let u=130;u<W-14;u+=34){const v=u+az(0,7);for(const d of[-4,0,4])O.recta(v+d*.4,F+1,v+d*1.5,F-9-az(0,2),1.9,C.v,.8)}
 /* los columpios: una cuerda, un disco de madera y un niño cada uno. En los ejes de la cuerda: u, hacia la derecha; v, hacia arriba */
 const L=212,Q=[[226,112,0],[424,118,.46]],pa=(i,l)=>{const [X,Y,a]=Q[i];return [X+l*Math.sin(a),Y+l*Math.cos(a)]};
 // por dónde va y viene el que se mueve
 aRayas(O,Array.from({length:70},(_,j)=>{const t=-.27+.73*j/69;return [Q[1][0]+(L+6)*Math.sin(t),Q[1][1]+(L+6)*Math.cos(t)]}),9,8,2.4,C.z);
 // la cuerda que los une, con un cubo en medio
 {const A=pa(0,104),B=pa(1,104),M=[338,276];O.curva([A,[(A[0]+M[0])/2,(A[1]+M[1])/2+2],M],2.8,C.a);O.curva([M,[(B[0]+M[0])/2,(B[1]+M[1])/2+2],B],2.8,C.a);O.aro(...A,3.4,2.6,C.a);O.aro(...B,3.4,2.6,C.a);O.aro(...M,2.6,2.6,C.a);
  O.recta(M[0],M[1],M[0],M[1]+13,2.4,C.a);const y=M[1]+26,w=16;O.curva([[M[0]-w,y],[M[0]-w*.6,y-11],[M[0],y-14],[M[0]+w*.6,y-11],[M[0]+w,y]],2.2,C.b);const cu=q=>{q.moveTo(M[0]-w,y);q.lineTo(M[0]+w,y);q.lineTo(M[0]+w*.72,y+27);q.lineTo(M[0]-w*.72,y+27);q.closePath()};O.quita(cu);O.lado(cu,M[0]-w,y,M[0]+w,y+28,C.z,.62,{g:5,an:.3});po([[M[0]-w-1,y],[M[0]+w+1,y],[M[0]+w*.72,y+27],[M[0]-w*.72,y+27],[M[0]-w-1,y]],2.7,C.z)}
 const nino=(i,c,pelo)=>{const [X,Y,a]=Q[i],s=Math.sin(a),e=Math.cos(a),S=pa(i,L),q=(u,v)=>[S[0]+u*e-v*s,S[1]-u*s-v*e],tz=(P,g,col,al=1)=>O.curva(P.map(p=>q(...p)),g,col,al,{pul:.12}),fo=(P)=>y=>{P.forEach((p,j)=>j?y.lineTo(...q(...p)):y.moveTo(...q(...p)));y.closePath()},ll=(P,col,al,o)=>{const R=P.map(p=>q(...p)),xs=R.map(p=>p[0]),ys=R.map(p=>p[1]);O.lado(fo(P),Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),col,al,o)};
  // la cuerda, y el nudo de la rama
  O.recta(...pa(i,-2),...S,3.0,C.b);O.aro(X,Y-6,6.5,2.6,C.b);
  // lo de atrás: el brazo y la pierna de más allá
  tz([[-10,38],[-4,30],[1,36]],3.6,C.b,.8);
  // el cuerpo, detrás de la cuerda
  const cu=[[-25,2],[-22,30],[-19,42],[-5,42],[-3,28],[-4,2]];O.quita(fo(cu));ll(cu,c,.72,{g:4.5,an:.9});tz([[-25,2],[-24,20],[-19,42]],2.8,c);tz([[-19,42],[-12,44],[-5,42]],2.8,c);tz([[-5,42],[-3,24],[-4,2]],2.8,c);
  // las piernas, a los lados de la cuerda, y el disco
  tz([[-20,3],[-4,6],[13,3],[17,-6],[17,-27]],5.0,C.z);tz([[15,-28],[20,-30],[27,-29]],5.0,C.b);
  {const d=[[-27,-1],[25,-1],[25,-7],[-27,-7]];O.quita(fo(d));ll(d,C.a,.8,{g:4,an:.1});tz([[-27,-1],[25,-1]],2.7,C.a);tz([[-27,-7],[25,-7]],2.7,C.a);tz([[-27,-1],[-28,-4],[-27,-7]],2.7,C.a);tz([[25,-1],[26,-4],[25,-7]],2.7,C.a)}tz([[17,-6],[17,-27]],5.0,C.z);O.recta(...q(0,-7),...q(0,-15),3.0,C.b);O.aro(...q(0,-17),2.6,2.4,C.b);
  // la cabeza
  const h=[-13,60],r=15.5;O.quita(y=>y.arc(...q(...h),r,0,7));O.lado(y=>{y.arc(...q(...h),r,0,7);y.closePath()},q(...h)[0]-r,q(...h)[1]-r,q(...h)[0]+r,q(...h)[1]+r,C.b,.26,{g:4,an:.5});O.aro(...q(...h),r,2.7,C.b);
  O.recta(...q(h[0]+4,h[1]+2),...q(h[0]+4.4,h[1]+3.4),3.4,C.b);O.recta(...q(h[0]+10.5,h[1]+2),...q(h[0]+10.9,h[1]+3.4),3.4,C.b);O.lado(y=>{y.arc(...q(h[0]+3,h[1]-5),3.4,0,7);y.closePath()},q(h[0],h[1])[0]-8,q(h[0],h[1])[1]-8,q(h[0],h[1])[0]+16,q(h[0],h[1])[1]+16,C.r,.6,{g:3,an:.6});pelo(tz,ll,h,r,q);
  // el brazo de este lado, agarrado a la cuerda
  tz([[-14,37],[-9,27],[1,30]],4.0,C.b);O.aro(...q(1.5,30),3.0,2.8,C.b)};
 // la del 1, con dos coletas, quieta y sin entender nada
 nino(0,C.r,(tz,ll,h,r,q)=>{ll([[h[0]-16,h[1]+1],[h[0]-14,h[1]+13],[h[0]-3,h[1]+18],[h[0]+9,h[1]+15],[h[0]+14,h[1]+8],[h[0]+4,h[1]+10],[h[0]-6,h[1]+4]],C.a,.9,{g:4,an:.3});tz([[h[0]-16,h[1]],[h[0]-13,h[1]+13],[h[0]-2,h[1]+18],[h[0]+10,h[1]+15],[h[0]+15,h[1]+7]],2.8,C.a);tz([[h[0]+15,h[1]+7],[h[0]+3,h[1]+10],[h[0]-7,h[1]+3],[h[0]-15,h[1]-1]],2.6,C.a);O.lado(y=>{y.ellipse(...q(h[0]-22,h[1]-8),5.4,11,.25,0,7);y.closePath()},q(h[0]-28,0)[0],q(0,h[1]+6)[1],q(h[0]-15,0)[0],q(0,h[1]-22)[1],C.a,.9,{g:4,an:.4});tz([[h[0]-16,h[1]+1],[h[0]-26,h[1]-2],[h[0]-28,h[1]-14],[h[0]-21,h[1]-20],[h[0]-17,h[1]-9],[h[0]-16,h[1]]],2.5,C.a);O.curva([[h[0]+4,h[1]-9],[h[0]+7.5,h[1]-7.6],[h[0]+11,h[1]-9]].map(p=>q(...p)),2.4,C.b)});
 // el del 2, con el pelo de punta, encantado
 nino(1,C.v,(tz,ll,h,r,q)=>{const P=[[h[0]+13,h[1]+8],[h[0]+9,h[1]+22],[h[0]+3,h[1]+16],[h[0]-3,h[1]+26],[h[0]-8,h[1]+16],[h[0]-18,h[1]+22],[h[0]-15,h[1]+11],[h[0]-25,h[1]+11],[h[0]-16,h[1]+2]];ll([...P,[h[0]-6,h[1]+7]],C.a,.9,{g:4,an:.7});for(let i=1;i<P.length;i++)O.recta(...q(...P[i-1]),...q(...P[i]),2.6,C.a);O.lado(y=>{const a=q(h[0]+7.5,h[1]-7);y.arc(a[0],a[1],4.4,0,7);y.closePath()},q(...h)[0]-6,q(...h)[1]-6,q(...h)[0]+20,q(...h)[1]+20,C.r,.95,{g:3,an:.2});tz([[h[0]+3,h[1]-4],[h[0]+7,h[1]-11],[h[0]+12.5,h[1]-5]],2.2,C.b);tz([[h[0]+3,h[1]-4],[h[0]+12.5,h[1]-5]],2.0,C.b)});
 O.texto('?',182,252,34,4.6,C.a);O.texto(T('¡YUJU!','WHEE!'),572,244,23,3.4,C.a,{cen:true,gi:-.09});
 // los números, como en la mesa, y lo que pasó
 O.texto('1',Q[0][0],398,29,4.2,C.b,{cen:true});O.texto('2',Q[1][0],398,29,4.2,C.b,{cen:true});O.texto(T('SOLO EMPUJARON AL 1','THEY ONLY PUSHED 1'),W/2,H-13,20,3.0,C.b,{cen:true});
 O.fin()}
