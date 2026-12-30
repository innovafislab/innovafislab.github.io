/* ================= la pizarra de la pared: los dos relojes de Huygens ================= */
// La pidió el profesor el 30 dic 2026: con la pared vacía, la práctica quedaba muy sosa. La tiza, el encerado, el marco y el sitio en el que se cuelga son de met_muro.js, met_pizarra.js y fis_muro.js, que van delante. Aquí, solo el dibujo, que se hace otra vez al cambiar de idioma
// Huygens, enfermo en la cama en 1665, se dio cuenta de que dos relojes de péndulo colgados de la misma viga, apoyada en dos sillas, acababan siempre oscilando en oposición; si los sacaba de ahí, a la media hora volvían. Lo llamó «una extraña simpatía»: la viga los acopla, como aquí el hilo
const PZH={w:640,h:470};
function dibHuygens(x,k,en){const {w:W,h:H}=PZH,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k,23);const O=tizaPz(x,W,H,k,41),{az}=O,po=(P,g,c,a=1,o={pul:.14})=>{for(let i=1;i<P.length;i++)O.recta(...P[i-1],...P[i],g,c,a,o)};
 O.texto(T('UNA EXTRAÑA SIMPATÍA','AN ODD KIND OF SYMPATHY'),W/2,64,T(37,32),4.9,C.a,{cen:true});
 const F=424,V=[112,128],X=[222,418]; // el suelo; la viga, por arriba y por abajo; los relojes
 /* las dos sillas, de espaldas una a la otra, con la viga encima de los respaldos */
 for(const s of[-1,1]){const q=u=>W/2+s*u,p=236;O.lado(y=>{y.rect(Math.min(q(p-1),q(p+70)),300,71,11)},Math.min(q(p-1),q(p+70)),298,Math.max(q(p-1),q(p+70)),313,C.r,.40,{g:5,an:.05});
  po([[q(p-5),V[1]+2],[q(p-5),F]],3.0,C.r);po([[q(p+5),V[1]+2],[q(p+5),300]],3.0,C.r);po([[q(p+5),311],[q(p+5),F]],3.0,C.r);po([[q(p+5),300],[q(p+70),300],[q(p+70),311],[q(p+5),311]],3.0,C.r);
  po([[q(p+66),311],[q(p+64),F]],3.0,C.r);po([[q(p+57),311],[q(p+56),F]],3.0,C.r);po([[q(p+5),364],[q(p+56),364]],2.6,C.r);po([[q(p+5),371],[q(p+56),371]],2.6,C.r)}
 O.recta(12,F,W-12,F,3.4,C.b);for(let u=22;u<W-20;u+=27)if(Math.abs(u-W/2)>150)O.recta(u+az(0,3),F+9,u-9,F+18,2.0,C.b,.45);
 /* la viga */
 O.quita(y=>y.rect(56,V[0],W-112,V[1]-V[0]));O.lado(y=>{y.rect(56,V[0],W-112,V[1]-V[0])},56,V[0]-2,W-56,V[1]+2,C.a,.20,{g:6,an:.02});po([[56,V[0]],[W-56,V[0]],[W-56,V[1]],[56,V[1]],[56,V[0]]],3.3,C.b);
 for(const [a,b,c] of[[70,150,4],[178,300,9],[322,420,5],[446,560,10],[120,210,12]])O.curva([[a,V[0]+c],[(a+b)/2,V[0]+c+az(0,1.6)],[b,V[0]+c+az(0,.8)]],1.5,C.b,.5);
 // lo que va y viene por ella, de un reloj al otro
 for(const s of[-1,1])for(let i=0;i<3;i++){const u=W/2+s*(13+i*12),h=7+i*2.6;O.curva([[u-s*3,V[1]+18-h],[u+s*2.4,V[1]+18],[u-s*3,V[1]+18+h]],2.7,C.r,.95)}
 /* los relojes */
 X.forEach((X0,i)=>{const s=i?1:-1,y0=146,y1=250,a=50,D=[X0,197],R=35,P=[X0,218],L=101,A=.42;
  // de dónde cuelga
  O.recta(X0,V[1],X0,y0-10,3.0,C.b);O.aro(X0,y0-7,4.4,2.2,C.b);
  // el arco que recorre el péndulo, y dónde estaría medio periodo después
  const Z=(t,l=L)=>[P[0]+l*Math.sin(t),P[1]+l*Math.cos(t)];aRayas(O,Array.from({length:60},(_,j)=>Z(-A+2*A*j/59)),8,7,2.4,C.z);
  // la caja
  O.quita(y=>{y.rect(X0-a,y0,2*a,y1-y0)});O.lado(y=>{y.rect(X0-a,y0+9,2*a,y1-y0-9);y.moveTo(D[0]+R,D[1]);y.arc(...D,R,0,7)},X0-a,y0,X0+a,y1,C.a,.34,{g:8,an:1.3});
  po([[X0-a-7,y0+9],[X0-a-3,y0],[X0+a+3,y0],[X0+a+7,y0+9],[X0-a-7,y0+9]],3.0,C.b);po([[X0-a,y0+9],[X0-a,y1]],3.0,C.b);po([[X0+a,y0+9],[X0+a,y1]],3.0,C.b);po([[X0-a-5,y1],[X0-14,y1]],3.2,C.b);po([[X0+14,y1],[X0+a+5,y1]],3.2,C.b);O.recta(X0-a+6,y1-9,X0-18,y1-9,1.7,C.b,.6);O.recta(X0+18,y1-9,X0+a-6,y1-9,1.7,C.b,.6);
  // la esfera: las doce horas y las agujas, a la misma hora en los dos
  O.quita(y=>y.arc(...D,R,0,7));O.lado(y=>{y.arc(...D,R-1,0,7);y.closePath()},D[0]-R,D[1]-R,D[0]+R,D[1]+R,C.b,.16,{g:7,an:.4});O.aro(...D,R,3.0,C.b);
  for(let h=0;h<12;h++){const t=h*Math.PI/6,q=h%3?R-7:R-11;O.recta(D[0]+(R-4)*Math.sin(t),D[1]-(R-4)*Math.cos(t),D[0]+q*Math.sin(t),D[1]-q*Math.cos(t),h%3?1.7:2.8,C.b)}
  {const ag=(t,l,g)=>O.recta(D[0]-5*Math.sin(t),D[1]+5*Math.cos(t),D[0]+l*Math.sin(t),D[1]-l*Math.cos(t),g,C.a);ag(2*Math.PI*(10+9/60)/12,17,3.8);ag(2*Math.PI*9/60,26,2.8);O.aro(...D,2.0,2.8,C.a)}
  // el péndulo, por debajo de la caja
  const pe=(t,q)=>{const e=(y1-P[1])/Math.cos(t),b=Z(t);O.recta(...Z(t,e+2),...Z(t,L-13),2.9,C.b,q);if(q>.6){O.quita(y=>y.arc(...b,14.5,0,7));O.lado(y=>{y.arc(...b,14,0,7);y.closePath()},b[0]-15,b[1]-15,b[0]+15,b[1]+15,C.a,.92,{g:4,an:.7})}O.aro(...b,14,q>.6?3.0:2.4,q>.6?C.a:C.b,q)};pe(-s*A,.34);pe(s*A,1);
  // hacia dónde va
  {const b=Z(s*A);O.flecha(b[0]+s*22,b[1]+1,b[0]+s*46,b[1]-9,2.8,C.a)}});
 /* Huygens, en la cama */
 {const a=228,b=438,m=398;
  O.quita(y=>{y.moveTo(a-6,m-44);y.lineTo(b+6,m-22);y.lineTo(b+6,F-2);y.lineTo(a-6,F-2);y.closePath()});
  // la cama: cabecero, piecero, larguero y patas
  po([[a-7,m-46],[a-7,F],[a,F],[a,m-46],[a-7,m-46]],2.8,C.b);O.aro(a-3.5,m-50,3.8,2.4,C.b);po([[b,m-18],[b,F],[b+7,F],[b+7,m-18],[b,m-18]],2.8,C.b);O.aro(b+3.5,m-22,3.8,2.4,C.b);po([[a,m+12],[b,m+12]],2.8,C.b);po([[a,m+4],[b,m+4]],2.2,C.b,.7);
  // la almohada
  O.lado(y=>{y.moveTo(a+3,m-3);y.quadraticCurveTo(a,m-31,a+24,m-29);y.quadraticCurveTo(a+60,m-28,a+58,m+2);y.lineTo(a+4,m+2);y.closePath()},a,m-32,a+62,m+4,C.b,.40,{g:5,an:.3});O.curva([[a+3,m+3],[a+2,m-16],[a+14,m-29],[a+34,m-29]],2.4,C.b);
  // la manta, con las rodillas y los pies
  const mt=y=>{y.moveTo(a+54,m+4);y.quadraticCurveTo(a+58,m-22,a+86,m-23);y.quadraticCurveTo(a+120,m-24,a+138,m-33);y.quadraticCurveTo(a+158,m-40,a+169,m-22);y.quadraticCurveTo(a+180,m-13,a+188,m-29);y.quadraticCurveTo(a+199,m-39,a+206,m-20);y.lineTo(a+208,m+4);y.closePath()};
  O.quita(mt);O.lado(mt,a+48,m-42,b,m+6,C.z,.46,{g:7,an:-.35});O.curva([[a+54,m+4],[a+60,m-17],[a+86,m-23],[a+118,m-25],[a+138,m-33],[a+156,m-37],[a+170,m-21],[a+180,m-20],[a+190,m-34],[a+201,m-34],[a+206,m-17],[a+208,m+4]],3.0,C.z);O.curva([[a+98,m-13],[a+118,m-9],[a+140,m-12]],1.9,C.z,.7);O.curva([[a+148,m-22],[a+141,m-8],[a+130,m]],1.9,C.z,.7);
  // la cabeza, apoyada en la almohada: gorro de dormir, melena y los ojos puestos en los relojes
  const h=[a+41,m-33],r=19.5,go=y=>{y.moveTo(h[0]-21,h[1]-3);y.quadraticCurveTo(h[0]-8,h[1]-12,h[0]+13,h[1]-16);y.quadraticCurveTo(h[0]+2,h[1]-41,h[0]-22,h[1]-36);y.quadraticCurveTo(h[0]-40,h[1]-31,h[0]-47,h[1]-12);y.quadraticCurveTo(h[0]-35,h[1]-19,h[0]-21,h[1]-3);y.closePath()};
  for(const [u,v,q] of[[-20,2,0],[-14,5,.5],[-8,10,1]])O.curva(Array.from({length:15},(_,i)=>[h[0]+u+3.2*Math.sin(i*.92+q)-i*.35,h[1]+v+i*1.75]),2.3,C.a);
  O.quita(y=>y.arc(h[0]+2,h[1],r-1,0,7));O.lado(y=>{y.arc(h[0]+2,h[1],r-1,0,7);y.closePath()},h[0]-r,h[1]-r,h[0]+r+3,h[1]+r,C.b,.24,{g:4,an:.5});O.lado(y=>{y.arc(h[0]+13,h[1]+6,5.4,0,7);y.closePath()},h[0]+7,h[1],h[0]+19,h[1]+12,C.r,.50,{g:3,an:.6});O.trazo(arcoT(h[0]+2,h[1],r,r,.10,2.45,30),2.9,C.b);O.trazo(arcoT(h[0]+2,h[1],r,r,-.98,-.36,14),2.9,C.b);
  O.quita(go);O.lado(go,h[0]-49,h[1]-42,h[0]+15,h[1],C.v,.62,{g:5,an:.9});O.curva([[h[0]+13,h[1]-18],[h[0]+1,h[1]-34],[h[0]-20,h[1]-37],[h[0]-38,h[1]-29],[h[0]-47,h[1]-12]],2.7,C.v);O.curva([[h[0]-23,h[1]-8],[h[0]-34,h[1]-17],[h[0]-45,h[1]-11]],2.5,C.v);O.curva([[h[0]-22,h[1]-2],[h[0]-6,h[1]-11],[h[0]+15,h[1]-15]],4.6,C.b);O.aro(h[0]-48,h[1]-7,5.2,3.8,C.b);
  O.recta(h[0]+5,h[1]-4,h[0]+5.8,h[1]-5.4,3.9,C.b);O.recta(h[0]+14,h[1]-6,h[0]+14.8,h[1]-7.2,3.9,C.b);O.curva([[h[0]+20,h[1]-7],[h[0]+29,h[1]-4],[h[0]+21.5,h[1]+2.4]],2.7,C.b);O.curva([[h[0]+8,h[1]+10],[h[0]+13,h[1]+12.4],[h[0]+18,h[1]+9.6]],2.5,C.b);
  // las manos, agarradas a la manta
  for(const u of[72,95])O.curva([[a+u-7,m-20],[a+u-4,m-29],[a+u+4,m-29],[a+u+7,m-21]],2.6,C.b);
  O.texto('?',h[0]+37,h[1]-13,25,3.8,C.a)}
 O.texto('HUYGENS, 1665',W/2,H-11,24,3.4,C.b,{cen:true});
 O.fin()}
