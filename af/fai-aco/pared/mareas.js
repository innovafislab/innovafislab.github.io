/* ================= propuesta para la pizarra: las mareas vivas y muertas, que son un batido ================= */
// La marea de la Luna va cada 12 h 25 min y la del Sol, cada 12 h. Con la Luna llena o nueva van a la vez, y la marea es viva; en los cuartos, a la contra, y es muerta. De una viva a otra pasan casi 15 días. La curva está calculada con esos dos periodos (12,42 y 12,00 h) y con la del Sol 0,46 veces la de la Luna
const PZT={w:640,h:470};
function dibMareas(x,k,en){const {w:W,h:H}=PZT,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k,88);const O=tizaPz(x,W,H,k,97),{az}=O;
 O.texto(T('LAS MAREAS HACEN BATIDOS','THE TIDES BEAT, TOO'),W/2,58,T(30,37),4.6,C.a,{cen:true});
 const x0=44,x1=596,Y=258,A=58,D=14.765,h=t=>Math.cos(2*Math.PI*t*24/12.4206)+.46*Math.cos(2*Math.PI*t*24/12),X=t=>x0+(x1-x0)*t/D,ev=t=>Math.hypot(1+.46*Math.cos(2*Math.PI*t/D),.46*Math.sin(2*Math.PI*t/D));
 /* la Luna, de llena a nueva */
 for(let i=0;i<5;i++){const p=i/4,u=X(D*p),v=112,r=23,c=Math.cos(Math.PI*p);O.quita(y=>y.arc(u,v,r,0,7));
  // iluminada, de la izquierda hacia dentro: media elipse que se va estrechando
  if(i<4)O.lado(y=>{y.moveTo(u,v-r);y.arc(u,v,r,-Math.PI/2,Math.PI/2,true);y.ellipse(u,v,Math.abs(c)*r+.01,r,0,Math.PI/2,-Math.PI/2,c>0);y.closePath()},u-r,v-r,u+r,v+r,C.b,.80,{g:5,an:-.6});
  O.aro(u,v,r,i<4?2.6:2.4,C.b,i<4?1:.8);if(i<3)for(const [a,b,q] of[[-8,-6,4.6],[-12,7,3],[-3,10,3.6]])if(i<2||a<-4)O.aro(u+a,v+b,q,1.5,C.b,.55)}
 /* la marea */
 {const n=2200;O.trazo(Array.from({length:n+1},(_,i)=>[X(D*i/n),Y-A*h(D*i/n)]),2.7,C.z,1,{pul:.05})}
 // por dónde sube y baja: la envolvente
 for(const s of[-1,1])aRayas(O,Array.from({length:300},(_,i)=>{const t=D*i/299;return [X(t),Y-s*(A*ev(t)+7)]}),11,9,2.5,C.r);
 /* un barco, en la marea muerta */
 {const u=X(D/2)-1,v=Y-A*.54-11;O.quita(y=>{y.moveTo(u-31,v-9);y.lineTo(u+31,v-9);y.lineTo(u+20,v+9);y.lineTo(u-20,v+9);y.closePath();y.rect(u-26,v-62,54,53)});const ca=y=>{y.moveTo(u-31,v-9);y.lineTo(u+31,v-9);y.lineTo(u+20,v+8);y.lineTo(u-20,v+8);y.closePath()};O.lado(ca,u-32,v-10,u+32,v+9,C.r,.75,{g:5,an:.1});O.trazo([[u-31,v-9],[u+31,v-9],[u+20,v+8],[u-20,v+8],[u-31,v-9]],2.8,C.r);O.recta(u-2,v-9,u-2,v-60,2.8,C.b);
  for(const P of[[[u+3,v-57],[u+27,v-16],[u+3,v-16]],[[u-7,v-50],[u-25,v-16],[u-7,v-16]]]){O.lado(y=>{P.forEach((p,i)=>i?y.lineTo(...p):y.moveTo(...p));y.closePath()},u-27,v-58,u+28,v-14,C.b,.55,{g:5,an:.9});O.trazo([...P,P[0]],2.5,C.b)}O.trazo([[u-2,v-60],[u+9,v-64],[u-2,v-68],[u-2,v-60]],2.2,C.a)}
 /* los nombres, y lo que tarda */
 const yb=Y+A*1.46+36;O.texto(T('VIVA','SPRING'),x0-14,yb,21,3.1,C.b);O.texto(T('MUERTA','NEAP'),X(D/2),yb,21,3.1,C.b,{cen:true});{const t=T('VIVA','SPRING');O.texto(t,x1+14-O.ancho(t,21),yb,21,3.1,C.b)}
 {const y=yb+30,t=T('15 DÍAS','15 DAYS'),w=O.ancho(t,20)/2+12;O.flecha(W/2-w,y-7,x0,y-7,2.7,C.a);O.flecha(W/2+w,y-7,x1,y-7,2.7,C.a);O.texto(t,W/2,y+3,20,3.0,C.a,{cen:true})}
 {const a=T('LUNA: CADA 12 H 25 MIN','MOON: EVERY 12 H 25 MIN'),b=T('SOL: CADA 12 H','SUN: EVERY 12 H'),q=T(17,16);O.texto(a,x0-14,H-13,q,2.7,C.b);O.texto(b,x1+14-O.ancho(b,q),H-13,q,2.7,C.a)}
 O.fin()}
