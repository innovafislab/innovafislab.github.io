/* ================= el dibujo de la pizarra del condensador ================= */
// Con met_muro.js y met_pizarra.js (la pizarra y la tiza, de Meteorología). Cuenta por qué una plancha entre las placas aumenta la capacidad: el campo E, de la placa positiva a la negativa, orienta sus moléculas, y todas vuelven el lado positivo hacia la placa negativa. Aquí es una carga positiva, de sargento, quien se lo manda
// cuelga, de met_piezas.js, que aquí no hace falta entero: desde detrás de la pared no se ve lo que cuelga de ella
function cuelga(G,z=TBL.z0-.11){const f=SC.onBeforeRender;SC.onBeforeRender=function(r,s,c,t){G.visible=!c.isPerspectiveCamera||c.position.z>z;f.call(this,r,s,c,t)}}
Object.assign(TZL,{Y:[[[.02,1],[.33,.50],[.64,1]],[[.33,.50],[.33,0]],.66],'ε':[['c',[.52,.56],[.30,.68],[.09,.55],[.26,.36],[.34,.36]],['c',[.34,.36],[.22,.36],[.03,.19],[.22,.0],[.54,.10]],.58],d:[['c',[.50,.46],[.28,.62],[.05,.36],[.18,.02],[.40,.04],[.50,.18]],[[.51,1],[.50,0]],.58],'=':[[[.04,.60],[.60,.61]],[[.04,.32],[.60,.33]],.66]});
function dibCond(x,k,en=false){const {w:W,h:H}=PIZ,C=CTZ;pizFon(x,W,H,k,23);const O=tizaPz(x,W,H,k,31),{az}=O,
 mas=(X,Y,s,g,c)=>{O.recta(X-s,Y,X+s,Y+az(0,.4),g,c,1,{pul:.1});O.recta(X,Y-s,X+az(0,.4),Y+s,g,c,1,{pul:.1})},menos=(X,Y,s,g,c)=>O.recta(X-s,Y,X+s,Y+az(0,.4),g,c,1,{pul:.1}),
 xa=104,xb=330,y0=52,y1=170,ya=60,yb=152; // las placas, de arriba abajo, y la plancha
 /* la plancha, entre las dos placas */
 const pl=y=>{y.moveTo(xa+25,ya);y.lineTo(xb-24,ya-1);y.lineTo(xb-24,yb);y.lineTo(xa+25,yb+1);y.closePath()};O.lado(pl,xa+25,ya,xb-24,yb,C.b,.13,{g:10,an:-.62});O.trazo([[xa+25,ya],[(xa+xb)/2,ya-.6],[xb-24,ya-1],[xb-24,(ya+yb)/2],[xb-24,yb],[(xa+xb)/2,yb+.4],[xa+25,yb+1],[xa+25,(ya+yb)/2],[xa+25,ya]].flatMap((p,i,L)=>{if(!i)return [p];const b=L[i-1],n=Math.ceil(Math.hypot(p[0]-b[0],p[1]-b[1])/3);return Array.from({length:n},(_,j)=>[b[0]+(p[0]-b[0])*(j+1)/n,b[1]+(p[1]-b[1])*(j+1)/n])}),1.9,C.b,.85);
 /* las placas, con sus cargas */
 for(const q of[xa,xb])for(const d of[-1.3,1.3])O.recta(q+d,y0,q+d,y1,4.0,C.b,1,{pul:.15});for(let i=0;i<4;i++){const y=69+24.5*i;mas(xa+13,y,4.6,2.7,C.r);menos(xb-12.5,y,4.6,2.7,C.z)}
 /* las moléculas: el lado negativo, azul; el positivo, rojo; y los ojos, hacia la derecha */
 const mol=(X,Y,a,o={})=>{const L=19,R=10.2,c=Math.cos(a),e=Math.sin(a),P=(u,v)=>[X+u*c-v*e,Y+u*e+v*c],con=y=>{y.moveTo(...P(-L+R,-R));y.lineTo(...P(L-R,-R));y.arc(...P(L-R,0),R,a-Math.PI/2,a+Math.PI/2);y.lineTo(...P(-L+R,R));y.arc(...P(-L+R,0),R,a+Math.PI/2,a+Math.PI*1.5);y.closePath()};O.quita(con);
  const med=s=>y=>{y.moveTo(...P(s*5.2,-R));y.lineTo(...P(s*(L-R),-R));y.arc(...P(s*(L-R),0),R,a-Math.PI/2,a+Math.PI/2,s<0);y.lineTo(...P(s*5.2,R));y.closePath()};O.lado(med(-1),X-L-2,Y-L-2,X+L+2,Y+L+2,C.z,.62,{g:4.2,an:-.7});O.lado(med(1),X-L-2,Y-L-2,X+L+2,Y+L+2,C.r,.66,{g:4.2,an:-.7});
  const B=[];for(let i=0;i<=16;i++){const t=-Math.PI/2+Math.PI*i/16;B.push(P(L-R+R*Math.cos(t),R*Math.sin(t)))}for(let i=0;i<=16;i++){const t=Math.PI/2+Math.PI*i/16;B.push(P(-L+R+R*Math.cos(t),R*Math.sin(t)))}B.push(B[0].map(v=>v+.6));O.trazo(B.flatMap((p,i)=>{if(!i)return [p];const b=B[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-b[0],p[1]-b[1])/2));return Array.from({length:n},(_,j)=>[b[0]+(p[0]-b[0])*(j+1)/n,b[1]+(p[1]-b[1])*(j+1)/n])}),1.8,C.b,1,{pul:.2});
  O.recta(...P(-15.6,0),...P(-10.4,0),2.1,C.b,1,{pul:.05});O.recta(...P(10.4,0),...P(15.6,0),2.1,C.b,1,{pul:.05});O.recta(...P(13,-2.6),...P(13,2.6),2.1,C.b,1,{pul:.05});
  if(o.duerme){for(const s of[-1,1])O.curva([P(s*3.4-1.9,-2.6),P(s*3.4,-1.2),P(s*3.4+1.9,-2.6)],1.2,C.b,1,{pul:.05});O.aro(...P(.2,4.0),1.5,1.1,C.b,1,{e:0})}
  else{for(const s of[-1,1]){O.aro(...P(s*3.5,-2.6),2.6,1.1,C.b,1,{e:0});O.recta(...P(s*3.5+1.2,-2.6),...P(s*3.5+1.3,-2.5),1.9,C.b,1,{pul:0})}O.recta(...P(-1.6,4.4),...P(3.0,4.2+az(0,.5)),1.3,C.b,1,{pul:.1})}};
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){const X=152+42.6*i,Y=76+30*j;if(j===0&&i===2)mol(X+.5,Y+2.0,-.62,{duerme:1});else mol(X,Y,az(0,.045))}
 O.texto('Z',253,55.5,6.4,1.6,C.b,{gi:-.16});O.texto('Z',261.5,50.5,8.4,1.8,C.b,{gi:-.10});
 /* el campo, de una placa a la otra, por debajo de la plancha; y la distancia entre ellas */
 O.flecha(xa+7,161,xb-7,161,3.0,C.a);O.texto('E',288,182.5,11.5,2.5,C.a);O.recta(286.5,167.6,296,167.4,1.5,C.a,1,{pul:.05});O.punta(296.5,167.4,0,4.6,1.5,C.a);
 {const y=191;for(const [q,s] of[[xa,-1],[xb,1]]){O.recta(q,y1+7,q,y+6,1.7,C.b,.9);O.punta(q-s*2,y,s<0?Math.PI:0,8.5,2.2,C.b)}O.recta(xa+3,y,206,y,2.2,C.b);O.recta(228,y,xb-3,y,2.2,C.b);O.texto('d',217,y+6.4,15.5,2.6,C.b,{cen:1})}
 /* la capacidad */
 O.texto('C',352,118,19,3.0,C.b);O.texto('=',372,117,15,2.6,C.b);{const w=O.ancho('εS',19);O.texto('εS',412,104.5,19,3.0,C.b,{cen:1});O.recta(412-w/2-3,111,412+w/2+3,110.4,2.5,C.b);O.texto('d',412,135,19,3.0,C.b,{cen:1})}
 /* el sargento: una carga positiva con gorra de plato */
 {const X=44,Y=122,R=25,c=C.r;
  // piernas y botas
  for(const [s,q] of[[-1,-9],[1,8]]){O.recta(X+q,Y+R-2,X+q+s*1.5,Y+R+19,2.8,C.b);const bx=X+q+s*1.5,by=Y+R+19;O.lado(y=>{y.moveTo(bx-4.5,by-6);y.lineTo(bx+4.0,by-6);y.lineTo(bx+4.4,by+.5);y.quadraticCurveTo(bx+13,by+1,bx+13,by+8);y.lineTo(bx-4.8,by+8);y.closePath()},bx-6,by-7,bx+14,by+9,C.b,.7,{g:4,an:-.5});O.trazo(curT([[bx-4.5,by-6],[bx-4.8,by+8],[bx+4,by+8.2],[bx+13,by+8],[bx+10.6,by+2],[bx+4.4,by+.5],[bx+4,by-6]],1.4),1.8,C.b)}
  // brazo en jarras y brazo que señala
  O.trazo([...curT([[X-R+4,Y+4],[X-R-10,Y+9],[X-R-5,Y+19],[X-R+8,Y+17]],1.4)],2.8,C.b);O.curva([[X+R-3,Y+8],[X+R+8,Y+11],[X+R+19,Y+6]],2.8,C.b);O.recta(X+R+18,Y+6.4,X+R+28,Y+3.8,2.6,C.b);O.curva([[X+R+18,Y+6],[X+R+23,Y+9.6],[X+R+19,Y+12],[X+R+15,Y+9]],2.0,C.b);
  O.quita(y=>y.arc(X,Y,R,0,7));O.lado(y=>{y.arc(X,Y,R,0,7);y.closePath()},X-R,Y-R,X+R,Y+R,c,.60,{g:6,an:-.72});O.aro(X,Y,R,2.8,c);
  // gorra: plato, cinta y visera
  const gy=Y-R+7;O.quita(y=>{y.moveTo(X-20,gy+3);y.lineTo(X-25,gy-14);y.quadraticCurveTo(X+4,gy-27,X+31,gy-15);y.lineTo(X+22,gy+2);y.quadraticCurveTo(X+34,gy+3,X+37,gy+9);y.quadraticCurveTo(X+18,gy+7,X-20,gy+3);y.closePath()});
  O.lado(y=>{y.moveTo(X-25,gy-14);y.quadraticCurveTo(X+4,gy-27,X+31,gy-15);y.lineTo(X+24,gy-6);y.quadraticCurveTo(X+2,gy-10,X-22,gy-5);y.closePath()},X-26,gy-26,X+32,gy-4,C.v,.62,{g:5,an:-.3});O.lado(y=>{y.moveTo(X+2,gy+2);y.quadraticCurveTo(X+30,gy+0,X+37,gy+9);y.quadraticCurveTo(X+20,gy+6,X+2,gy+7);y.closePath()},X,gy-2,X+38,gy+10,C.b,.75,{g:3.4,an:.2});
  O.curva([[X-22,gy-5],[X-25,gy-14],[X-12,gy-19.6],[X+4,gy-21.4],[X+20,gy-19.4],[X+31,gy-15],[X+24,gy-6]],2.3,C.v);O.curva([[X-22,gy-5],[X-6,gy-8.6],[X+10,gy-8.6],[X+24,gy-6]],2.0,C.v);O.recta(X-22,gy-5,X-20,gy+3.4,2.0,C.v);O.recta(X+24,gy-6,X+22,gy+1.4,2.0,C.v);O.curva([[X-20,gy+3.4],[X,gy+.6],[X+22,gy+1.4],[X+33,gy+4.4],[X+37,gy+9],[X+24,gy+6.8],[X+6,gy+6.6]],2.1,C.b);
  mas(X+4,gy-14.6,3.7,2.3,C.a);
  // ceño, ojos, bigote y boca, a voces
  O.recta(X+1,Y-9.5,X+8.5,Y-6.6,2.3,C.b);O.recta(X+21,Y-9.8,X+14.4,Y-6.6,2.3,C.b);for(const q of[6.2,16.6])O.recta(X+q,Y-3.4,X+q+.2,Y-2.4,2.7,C.b,1,{pul:0});
  O.quita(y=>y.ellipse(X+12.6,Y+11.4,6.4,7.2,.1,0,7));O.aro(X+12.6,Y+11.4,6.6,2.0,C.b,1,{e:.05});O.lado(y=>{y.ellipse(X+12.6,Y+15.0,4.2,2.6,.1,0,7);y.closePath()},X+7,Y+11,X+18,Y+18,C.r,.9,{g:3,an:0});
  O.curva([[X+11.6,Y+2.2],[X+6,Y+1.2],[X+.6,Y+5.4],[X-3.4,Y+3.2]],2.9,C.b);O.curva([[X+11.6,Y+2.2],[X+17,Y+1.0],[X+21.6,Y+4.4],[X+25.4,Y+1.6]],2.9,C.b)}
 /* la orden */
 {const t=en?'EYES RIGHT!':'¡VISTA A LA DERECHA!',h=en?16.5:14.6,w=O.ancho(t,h),X=92,Y=31;O.texto(t,X,Y,h,2.7,C.b);const a=X-12,b=X+w+12,c=Y-h-7,d=Y+8.5,P=curT([[a+30,d+.4],[a+(b-a)*.5,d+1.2],[b-42,d+1.0],[b-18,d+.2],[b-6.5,d-4.0],[b-.6,d-12],[b-.6,c+12],[b-6.5,c+4.2],[b-18,c+.2],[b-42,c-.6],[a+(b-a)*.5,c-1.0],[a+42,c-.6],[a+18,c+.2],[a+6.5,c+4.2],[a+.6,c+12],[a+.6,d-12],[a+4.6,d-5.4],[a+13,d]],1.6);O.trazo(P,2.0,C.b,.95);O.trazo([...curT([[a+13,d],[a+9,d+15],[a-4,d+30]],1.6),...curT([[a-4,d+30],[a+18,d+17],[a+30,d+.4]],1.6)],2.0,C.b,.95)}
 O.fin()}
