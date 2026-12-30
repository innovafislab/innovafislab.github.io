/* ================= pizarra grande en la pared, con dibujos a tiza (Péndulo simple y Ley de Hooke) ================= */
// Lo pidió el profesor el 27 dic 2026: con la pared de baldosa vacía, las dos quedaban sosas; «una pizarra así grande […] algo para estar entretenido». La tiza, el encerado, la sombra en la pared y el sitio en el que se cuelga son de met_muro.js y met_pizarra.js (Meteorología), que van delante. Aquí, las letras que faltaban, la pizarra del tamaño que se quiera y los dos dibujos, que se hacen otra vez al cambiar de idioma
Object.assign(TZL,(()=>{const O=[[.30,1.01],[.10,.84],[.04,.50],[.10,.15],[.30,-.01],[.50,.15],[.56,.50],[.50,.85],[.28,1.01]],ac=(L,x)=>[...TZL[L].slice(0,-1),[[x,1.14],[x+.14,1.32]],TZL[L].slice(-1)[0]];return {
 K:[[[.06,0],[.06,1]],[[.58,1],[.08,.42]],[[.24,.58],[.62,0]],.66],M:[[[.06,0],[.08,1],[.40,.36],[.72,1],[.76,0]],.84],P:[[[.06,0],[.06,1]],['c',[.06,1],[.48,1.0],[.58,.74],[.46,.48],[.08,.46]],.64],Q:[...TZL.O.slice(0,-1),[[.46,.22],[.74,-.08]],.80],W:[[[.02,1],[.22,0],[.44,.72],[.66,0],[.86,1]],.90],X:[[[.04,1],[.60,0]],[[.60,1],[.02,0]],.66],Y:[[[.02,1],[.32,.50]],[[.62,1],[.32,.50],[.31,0]],.66],
 'Ñ':[...TZL.N.slice(0,-1),['c',[.12,1.18],[.24,1.27],[.40,1.17],[.54,1.26]],.70],'Á':ac('A',.32),'É':ac('E',.28),'Í':ac('I',.04),'Ó':ac('O',.34),'Ú':ac('U',.32),
 '?':[['c',[.06,.78],[.18,.99],[.42,.99],[.54,.76],[.42,.54],[.30,.42],[.29,.28]],[[.29,.03],[.30,.02]],.60],'¿':[['c',[.52,-.06],[.40,-.27],[.16,-.27],[.04,-.04],[.16,.18],[.28,.30],[.29,.44]],[[.29,.69],[.28,.70]],.60],
 0:[['c',...O],.62],1:[[[.06,.78],[.26,1],[.26,0]],.42],3:[['c',[.06,.86],[.26,1.01],[.50,.90],[.50,.66],[.24,.53],[.52,.42],[.54,.14],[.28,-.02],[.03,.12]],.62],4:[[[.44,0],[.44,1],[.02,.30],[.60,.30]],.66],5:[[[.52,1],[.12,1],[.09,.56]],['c',[.09,.56],[.36,.63],[.55,.42],[.50,.12],[.26,-.02],[.04,.10]],.62],6:[['c',[.50,.96],[.20,.80],[.05,.38],[.14,.04],[.36,-.01],[.54,.16],[.50,.42],[.28,.54],[.07,.34]],.62],7:[[[.04,1],[.56,1],[.22,0]],.60],8:[['c',[.30,.54],[.08,.70],[.12,.96],[.32,1.01],[.50,.92],[.50,.68],[.30,.54],[.06,.34],[.08,.06],[.30,-.01],[.54,.08],[.54,.36],[.30,.54]],.62],9:[['c',[.52,.66],[.34,.48],[.10,.56],[.08,.84],[.28,1.01],[.50,.88],[.52,.60],[.44,.18],[.28,0]],.62],
 ',':[[[.10,.06],[.04,-.14]],.22],'.':[[[.08,.02],[.09,.01]],.22],':':[[[.08,.62],[.09,.61]],[[.08,.10],[.09,.09]],.22],'=':[[[.06,.62],[.52,.62]],[[.06,.34],[.52,.34]],.60],'≈':[['c',[.04,.58],[.18,.70],[.36,.56],[.54,.68]],['c',[.04,.30],[.18,.42],[.36,.28],[.54,.40]],.62],
 'π':[['c',[.02,.60],[.12,.71],[.40,.69],[.68,.74]],['c',[.24,.70],[.22,.34],[.12,0]],['c',[.48,.71],[.45,.30],[.50,.02],[.64,.08]],.72],'²':[['c',[.04,1.06],[.12,1.18],[.26,1.16],[.28,1.02],[.18,.84],[.02,.70]],[[.02,.70],[.32,.70]],.38],g:[['c',[.50,.58],[.30,.70],[.08,.56],[.08,.24],[.28,.08],[.49,.22]],['c',[.52,.68],[.51,.10],[.44,-.22],[.22,-.30],[.04,-.16]],.60]}})());
// rayas cortas a lo largo de una línea
const aRayas=(O,P,l,h,g,col,a)=>{let s=0;for(let i=1,T=[P[0]];i<P.length;i++){s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const on=s%(l+h)<l;if(on)T.push(P[i]);if((!on||i===P.length-1)&&T.length>1)O.trazo(T,g,col,a,{pul:.1});if(!on)T=[P[i]]}};
const arcoT=(X,Y,rx,ry,a,b,n=40)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [X+rx*Math.cos(t),Y+ry*Math.sin(t)]});
/* ----- el péndulo ----- */
// Galileo, que cuenta con el pulso lo que tarda la lámpara de la catedral de Pisa; el péndulo de Foucault, y un astronauta con otro en la Luna. Arriba, «π² ≈ g, ¿CASUALIDAD?» se queda así, sin explicar y sin unidades: al profesor le gusta que sea enigmático, para que el alumno tenga curiosidad y lo busque (27 dic 2026). No lo es del todo: con un péndulo que tardara justo un segundo en cada ida mediría un metro, si el metro se hubiera definido con él, como se propuso, y entonces g sería π²
const PZF={w:820,h:430};
function dibPendulo(x,k,en){const {w:W,h:H}=PZF,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k,8);const O=tizaPz(x,W,H,k,31),{az}=O;
 O.texto('π² ≈ g',42,80,50,5.4,C.a);O.texto(T('¿CASUALIDAD?','COINCIDENCE?'),292,76,29,3.9,C.b);
 /* Pisa */
 {const X=160,Y=218,R=106,F=388;for(const s of[-1,1]){const a=X+s*R;O.recta(a,F,a,Y+4,3.6,C.b);O.recta(a+s*13,F,a+s*13,Y+4,3.2,C.b,.8);O.recta(a-s*5,Y,a+s*18,Y,3.6,C.b);O.recta(a-s*5,F,a+s*18,F,3.6,C.b)}
  O.trazo(arcoT(X,Y,R,R,Math.PI,2*Math.PI,60),3.6,C.b);O.trazo(arcoT(X,Y,R+13,R+13,Math.PI*1.015,Math.PI*1.985,60),3.0,C.b,.75);O.recta(28,F+5,292,F+5,3.0,C.b,.7);
  // la lámpara, a un lado, y el arco que recorre
  const L=158,A=.36,y0=Y-R+3,P=a=>[X+L*Math.sin(a),y0+L*Math.cos(a)];aRayas(O,Array.from({length:60},(_,i)=>P(-A+2*A*i/59)),9,8,2.6,C.z);
  const lam=(a,q)=>{const [u,v]=P(a),c=Math.cos(a),s=Math.sin(a),M=(p,h)=>[u+p*c+h*s,v-p*s+h*c],tr=(L_,g,col,f=1)=>O.trazo(L_.map(p=>M(...p)),g,col,f*q,{pul:.12});O.trazo([[X,y0],M(0,-20)],2.6,C.b,q);tr([[0,-20],[-27,0]],2.0,C.b);tr([[0,-20],[27,0]],2.0,C.b);tr(arcoT(0,0,28,7,0,6.4,40),3.0,C.a);for(const p of[-24,-9,9,24]){tr([[p,-2],[p,-11]],2.8,C.b);if(q>.5)tr([[p,-14],[p-1.6,-18],[p,-24],[p+1.6,-18],[p,-14]],2.2,C.a)}};lam(-A,.30);lam(A,1);
  // Galileo, con la mano en la muñeca
  const g=108,f=F+3;O.lado(y=>{y.moveTo(g-15,f-78);y.lineTo(g+15,f-78);y.quadraticCurveTo(g+22,f-40,g+28,f);y.lineTo(g-27,f);y.quadraticCurveTo(g-22,f-40,g-15,f-78);y.closePath()},g-30,f-80,g+30,f,C.r,.62,{g:7,an:1.2});
  O.curva([[g-14,f-79],[g-22,f-40],[g-28,f]],3.0,C.r);O.curva([[g+14,f-79],[g+22,f-40],[g+28,f]],3.0,C.r);O.recta(g-28,f,g+28,f,3.0,C.r);
  O.quita(y=>y.arc(g,f-95,14,0,7));O.aro(g,f-95,14,2.8,C.b);O.curva([[g-11,f-88],[g-9,f-72],[g+1,f-64],[g+10,f-73],[g+12,f-88]],2.6,C.b);for(let i=0;i<5;i++)O.recta(g-7+i*3.6,f-84,g-5+i*2.9,f-71,1.8,C.b,.8);
  O.lado(y=>{y.moveTo(g-17,f-101);y.quadraticCurveTo(g-14,f-118,g+3,f-117);y.quadraticCurveTo(g+18,f-114,g+16,f-101);y.closePath()},g-18,f-119,g+18,f-100,C.z,.75,{g:5,an:.2});O.recta(g-18,f-101,g+17,f-101,2.8,C.z);O.recta(g+4,f-97,g+4.4,f-96.6,2.6,C.b);O.recta(g+10,f-97,g+10.3,f-96.6,2.4,C.b);
  O.quita(y=>y.ellipse(g+3,f-47,26,9,0,0,7));O.curva([[g-15,f-74],[g-25,f-56],[g-12,f-46],[g+8,f-46]],3.6,C.b);O.curva([[g+15,f-74],[g+27,f-58],[g+17,f-49],[g+3,f-50]],3.6,C.b);O.aro(g+4,f-48,4.6,2.6,C.b);
  O.texto('1, 2, 3...',g+30,f-88,13,2.3,C.a);O.texto('GALILEO, 1583',X,H-12,14,2.4,C.b,{cen:true})}
 /* Foucault */
 {const X=422,Y=248,R=94,P=[],n=11;for(let i=0;i<=900;i++){const t=Math.PI*i/900,r=R*Math.cos(n*t);P.push([X+r*Math.cos(t+.2),Y+r*Math.sin(t+.2)])}O.trazo(P,2.5,C.r,.95,{pul:.25});
  // el plomo, al final de una de las pasadas, y los palitos que va tirando
  O.quita(y=>y.arc(X+R*Math.cos(.2),Y+R*Math.sin(.2),9,0,7));O.lado(y=>{y.arc(X+R*Math.cos(.2),Y+R*Math.sin(.2),8,0,7);y.closePath()},X+R-14,Y+4,X+R+12,Y+34,C.a,.9,{g:3.4});O.aro(X+R*Math.cos(.2),Y+R*Math.sin(.2),8,2.6,C.a);
  for(let i=0;i<30;i++){const a=.2+i/30*2*Math.PI,q=i>0&&i<12,r=R+15,c=Math.cos(a),s=Math.sin(a);if(!i)continue;if(q){const b=a+1.2+az(0,.3);O.recta(X+r*c-5*Math.cos(b),Y+r*s-5*Math.sin(b),X+r*c+5*Math.cos(b),Y+r*s+5*Math.sin(b),2.3,C.b,.8)}else O.recta(X+(r-4)*c,Y+(r-4)*s,X+(r+4)*c,Y+(r+4)*s,2.5,C.b)}
  O.texto('FOUCAULT, 1851',X,H-34,14,2.4,C.b,{cen:true});O.texto(T('¡LA TIERRA GIRA!','THE EARTH TURNS!'),X,H-12,13,2.3,C.z,{cen:true})}
 /* la Luna */
 {const E=[752,64],R=30;O.lado(y=>{y.arc(E[0],E[1],R,0,7);y.closePath()},E[0]-R,E[1]-R,E[0]+R,E[1]+R,C.z,.62,{g:6,an:-.5});O.quita(y=>{y.moveTo(E[0]-19,E[1]-15);y.quadraticCurveTo(E[0]+2,E[1]-24,E[0]+5,E[1]-7);y.quadraticCurveTo(E[0]-7,E[1]+2,E[0]-14,E[1]+2);y.closePath();y.moveTo(E[0]+2,E[1]+6);y.quadraticCurveTo(E[0]+22,E[1]+1,E[0]+15,E[1]+19);y.quadraticCurveTo(E[0]+4,E[1]+23,E[0]+2,E[1]+6);y.closePath()});
  O.lado(y=>{y.moveTo(E[0]-19,E[1]-15);y.quadraticCurveTo(E[0]+2,E[1]-24,E[0]+5,E[1]-7);y.quadraticCurveTo(E[0]-7,E[1]+2,E[0]-14,E[1]+2);y.closePath();y.moveTo(E[0]+2,E[1]+6);y.quadraticCurveTo(E[0]+22,E[1]+1,E[0]+15,E[1]+19);y.quadraticCurveTo(E[0]+4,E[1]+23,E[0]+2,E[1]+6);y.closePath()},E[0]-22,E[1]-24,E[0]+24,E[1]+24,C.v,.80,{g:4});O.aro(...E,R,2.8,C.z);
  for(const [a,b,c] of[[602,58,4],[650,36,3],[690,92,3],[800,120,4],[572,128,3],[788,168,3]]){O.recta(a-c,b,a+c,b,1.9,C.b,.8);O.recta(a,b-c,a,b+c,1.9,C.b,.8)}
  // suelo y cráteres
  const S=u=>378-20*Math.exp(-(((u-675)/90)**2));O.lado(y=>{y.moveTo(556,S(556));for(let u=556;u<=806;u+=6)y.lineTo(u,S(u));y.lineTo(806,404);y.quadraticCurveTo(680,412,556,404);y.closePath()},556,350,806,412,C.b,.20,{g:9,an:-.1});O.trazo(Array.from({length:64},(_,i)=>[554+i*4,S(554+i*4)+az(0,.3)]),3.2,C.b);
  for(const [a,b,c,d] of[[596,391,22,5],[752,388,26,6],[688,377,12,3.2]]){O.trazo(arcoT(a,b,c,d,.1,6.5,36),2.3,C.b,.85)}
  // el astronauta
  const X=640,F=S(640)+1,col=C.b;const F1=y=>{y.arc(X,F-96,20,0,7);y.rect(X-22,F-78,44,50);y.rect(X-20,F-30,16,30);y.rect(X+4,F-30,16,30);y.rect(X-37,F-74,16,36)};O.quita(y=>{y.arc(X,F-96,21,0,7)});O.quita(y=>{y.rect(X-37,F-74,75,72)});
  O.lado(y=>{y.rect(X-22,F-76,44,46);y.rect(X-21,F-30,17,24);y.rect(X+4,F-30,17,24)},X-24,F-78,X+24,F-4,col,.26,{g:7,an:1.1});
  O.trazo([[X-22,F-70],[X-36,F-70],[X-37,F-38],[X-22,F-36]],2.7,col);O.curva([[X-17,F-78],[X-24,F-66],[X-23,F-30]],3.1,col);O.curva([[X+17,F-78],[X+24,F-66],[X+23,F-30]],3.1,col);O.recta(X-23,F-30,X+23,F-30,2.6,col);O.trazo([[X-22,F-30],[X-22,F-6],[X-28,F-5],[X-28,F],[X-4,F],[X-4,F-28]],2.9,col);O.trazo([[X+4,F-28],[X+4,F],[X+28,F],[X+28,F-5],[X+22,F-6],[X+22,F-30]],2.9,col);
  O.aro(X,F-96,20,3.1,col);O.lado(y=>{y.ellipse(X+5,F-95,12.5,10,0,0,7)},X-9,F-106,X+19,F-84,C.a,.72,{g:4,an:-.6});O.trazo(arcoT(X+5,F-95,12.5,10,0,6.5,30),2.3,C.a);O.trazo([[X-12,F-62],[X+2,F-62],[X+2,F-50],[X-12,F-50],[X-12,F-62]],2.0,C.r);
  O.curva([[X-22,F-66],[X-32,F-50],[X-28,F-34]],3.0,col);O.curva([[X+20,F-72],[X+42,F-80],[X+62,F-92]],3.4,col);O.curva([[X+22,F-60],[X+44,F-68],[X+62,F-80]],3.0,col);O.aro(X+66,F-88,6.5,2.8,col);
  // su péndulo
  const a0=.42,l=70,u=X+68,v=F-84,Z=a=>[u+l*Math.sin(a),v+l*Math.cos(a)];aRayas(O,Array.from({length:40},(_,i)=>Z(-.42+.84*i/39)),7,7,2.2,C.z);O.recta(u,v,...Z(a0),2.2,C.b);{const [p,q]=Z(a0);O.quita(y=>y.arc(p,q,8,0,7));O.lado(y=>{y.arc(p,q,7.4,0,7);y.closePath()},p-8,q-8,p+8,q+8,C.r,.95,{g:3});O.aro(p,q,7.4,2.4,C.r)}
  O.texto(T('¿Y EN LA LUNA?','AND ON THE MOON?'),684,214,17,2.8,C.a,{cen:true});O.texto('T = ?',772,300,15,2.6,C.b,{cen:true})}
 O.fin()}
/* ----- Hooke ----- */
// Su ley, como la anunció él, en clave, y la solución, del revés; tres muelles iguales con una, dos y tres pesas; un muelle que baja solo la escalera, y Hooke sin cara, porque no queda ningún retrato seguro suyo
function dibHooke(x,k,en){const {w:W,h:H}=PZF,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k,15);const O=tizaPz(x,W,H,k,57),{az}=O;
 O.texto(T('ASÍ ANUNCIÓ HOOKE SU LEY, EN 1676:','THIS IS HOW HOOKE ANNOUNCED HIS LAW, IN 1676:'),W/2,46,T(18,15.5),2.9,C.b,{cen:true});O.texto('CEIIINOSSSTTUV',W/2,116,49,5.4,C.a,{cen:true});
 /* tres muelles */
 {const y0=160,X=[78,176,274],l0=58,d=46;O.recta(34,y0,318,y0,4.2,C.b);for(let u=44;u<318;u+=17)O.recta(u,y0-2,u+9,y0-13,2.4,C.b,.8);
  X.forEach((q,i)=>{const n=i+1,l=l0+d*n,P=[[q,y0],[q,y0+9]],N=11;for(let j=0;j<=N*14;j++){const u=j/(N*14),t=u*N*2*Math.PI;P.push([q+13.5*Math.sin(t),y0+11+(l-22)*u+4.2*Math.cos(t)-4.2])}P.push([q,y0+l-9],[q,y0+l+4]);O.trazo(P,2.6,C.z,1,{pul:.08});
   for(let j=0;j<n;j++){const y1=y0+l+4+j*17;O.lado(y=>{y.rect(q-19,y1,38,14)},q-19,y1,q+19,y1+14,C.r,.78,{g:5,an:.15});O.trazo([[q-19,y1],[q+19,y1],[q+19,y1+14],[q-19,y1+14],[q-19,y1]],2.6,C.r)}});
  // las puntas, en línea recta
  aRayas(O,Array.from({length:80},(_,i)=>{const u=i/79,p=46+u*276;return [p,y0+l0+4+d*(1+(p-X[0])/(X[1]-X[0]))]}),9,8,2.4,C.a)}
 /* el retrato */
 {const X=404,Y=256,a=50,b=68;O.trazo(arcoT(X,Y,a,b,0,6.45,70),3.2,C.b);O.trazo(arcoT(X,Y,a+9,b+9,.3,6.7,70),2.4,C.b,.75);
  // peluca de rizos, sin nadie dentro
  O.lado(y=>{y.moveTo(X-21,Y-4);y.quadraticCurveTo(X-34,Y-44,X,Y-46);y.quadraticCurveTo(X+34,Y-44,X+21,Y-4);y.quadraticCurveTo(X+34,Y+20,X+24,Y+36);y.quadraticCurveTo(X+16,Y+30,X+16,Y-2);y.quadraticCurveTo(X+16,Y-30,X,Y-30);y.quadraticCurveTo(X-16,Y-30,X-16,Y-2);y.quadraticCurveTo(X-16,Y+30,X-24,Y+36);y.quadraticCurveTo(X-34,Y+20,X-21,Y-4);y.closePath()},X-36,Y-48,X+36,Y+38,C.r,.42,{g:6,an:.8});
  for(const s of[-1,1])for(let i=0;i<6;i++){const u=X+s*(22+3*Math.sin(i*1.9)),v=Y-36+i*13;O.aro(u,v,7.4,2.2,C.r,.95,{v:5.2,t0:s>0?-1.6:4.6})}O.curva([[X-20,Y-38],[X-8,Y-48],[X,Y-42],[X+8,Y-48],[X+20,Y-38]],2.6,C.r);
  O.texto('?',X-11,Y+14,37,4.4,C.a);O.curva([[X-38,Y+44],[X-20,Y+34],[X-8,Y+40],[X,Y+50],[X+8,Y+40],[X+20,Y+34],[X+38,Y+44]],2.8,C.b);O.trazo([[X-6,Y+40],[X-10,Y+58],[X,Y+52],[X+10,Y+58],[X+6,Y+40]],2.2,C.b);
  O.texto('R. HOOKE',X,Y+b+30,14,2.4,C.b,{cen:true})}
 /* el muelle que baja la escalera */
 {const S=[[512,206],[592,206],[592,256],[672,256],[672,306],[752,306],[752,356],[800,356]];O.lado(y=>{S.forEach((p,i)=>i?y.lineTo(...p):y.moveTo(...p));y.lineTo(800,378);y.lineTo(512,378);y.closePath()},512,200,800,380,C.v,.17,{g:10,an:-.6});for(let i=1;i<S.length;i++)O.recta(...S[i-1],...S[i],3.6,C.v);
  // de un escalón al siguiente: anillos a lo largo de un arco
  const A=[634,250],B=[712,300],n=34,ap=(u)=>{const t=Math.PI*(1-u),cx=(A[0]+B[0])/2,rx=(B[0]-A[0])/2,cy=A[1]+(B[1]-A[1])*u;return [cx+rx*Math.cos(t),cy-74*Math.sin(t),t]};
  O.quita(y=>{for(let i=0;i<=40;i++){const [p,q]=ap(i/40);y.moveTo(p+17,q);y.arc(p,q,17,0,7)}});
  const an=(p,q,g,a=1)=>O.trazo(Array.from({length:25},(_,i)=>{const t=i/24*6.4,e=17.5*Math.cos(t),f=5.2*Math.sin(t);return [p+e*Math.cos(g)-f*Math.sin(g),q+e*Math.sin(g)+f*Math.cos(g)]}),2.1,C.z,a,{pul:.06});
  for(let i=0;i<6;i++)an(A[0],A[1]-i*2.7,0,.9);for(let i=0;i<9;i++)an(B[0],B[1]-i*2.7,0,.9);for(let i=1;i<n;i++){const [p,q]=ap(i/n),[p1,q1]=ap(Math.min(1,i/n+.02)),[p0,q0]=ap(Math.max(0,i/n-.02));an(p,q-8,Math.atan2(q1-q0,p1-p0)+Math.PI/2,.95)}
  for(const [r,g] of[[62,0],[74,.10]])O.trazo(arcoT(690,232,r*.95,r*1.05,-.95+g,-.35+g,16),2.2,C.b,.8);
  O.flecha(556,176,590,176,2.4,C.b)}
 // la solución, cabeza abajo
 O.texto(T('SOLUCIÓN: UT TENSIO, SIC VIS','ANSWER: UT TENSIO, SIC VIS'),792,398,12.5,2.1,C.z,{gi:Math.PI});
 O.fin()}
// desde detrás no se ve, como la propia pared (la de met_piezas.js)
function cuelga(G,z=TBL.z0-.11){const f=SC.onBeforeRender;SC.onBeforeRender=function(r,s,c,t){G.visible=!c.isPerspectiveCamera||c.position.z>z;f.call(this,r,s,c,t)}}
/* ----- la pizarra ----- */
// Como pizarraM (met_pizarra.js), de {w, h} mm y con el marco algo más ancho
function pizarraG(par,dib,{w:w0,h:h0}=PZF){const G=new THREE.Group();par.add(G);const W=w0/1000,H=h0/1000,a=26,e=.0170,k=COARSE?1.9:2.6,B=new Body(G),O={g:G,B},en=()=>typeof LNG!=='undefined'&&LNG.en(),
 pinta=x=>{dib(x,k,en());x.save();x.setTransform(k,0,0,k,0,0);for(const [X0,Y0,X1,Y1,c] of[[0,0,0,12,.42],[0,0,9,0,.36],[w0,0,w0-5,0,.20],[0,h0,0,h0-5,.20]]){const g=x.createLinearGradient(X0,Y0,X1,Y1);g.addColorStop(0,'rgba(8,14,12,'+c+')');g.addColorStop(.35,'rgba(8,14,12,'+c*.42+')');g.addColorStop(1,'rgba(8,14,12,0)');x.fillStyle=g;x.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),X0===X1?w0:Math.abs(X1-X0),Y0===Y1?h0:Math.abs(Y1-Y0))}x.restore()},
 t=canvasTex(Math.round(w0*k),Math.round(h0*k),pinta);t.minFilter=THREE.LinearMipMapLinearFilter;if(typeof LNG!=='undefined')LNG.cambio.push(()=>{pinta(t.image.getContext('2d'));t.needsUpdate=true;invalidate()});
 const lis=(c,q)=>mat(c,.95,0,Object.assign({nocast:true,id:'pzl'},q)),ma=mat('#ab8a60',.54,0,{wood:{ax:'x',s:1.3,k:.9},nocast:true,id:'pzm'});
 B.add(new THREE.PlaneGeometry(W+.002,H+.002,30,16),mat('#ffffff',.86,0,{map:t,nocast:true,id:'pze'}),MX(0,0,e-.0062));
 const Bv=new THREE.Group();G.add(Bv);Bv.rotation.z=Math.PI/2;const C=new Body(Bv),li=(u,v)=>[[-u/2-a,v/2+a],[-u/2,v/2],[u/2,v/2],[u/2+a,v/2+a]];for(const s of[1,-1]){B.add(extM(li(w0,h0).map(q=>[q[0],q[1]*s]),e,.0015),ma);C.add(extM(li(h0,w0).map(q=>[q[0],q[1]*s]),e,.0015),ma)}
 for(const s of[-1,1])for(const q of[-1,1])tornC(B,mul(MX(s*(W/2+a/2000),q*H*.40,e),AZ),.0028,'ran',M.nik,s*31+q*17);
 B.add(new THREE.PlaneGeometry(W+.040,H+.040,4,3),lis('#8a6f4d'),MX(0,0,.0012,0,Math.PI));
 const yr=-H/2-a/1000-.0034,zr=.0520,yt=yr+.0038;B.add(rbox(W+.0400,.0076,zr,.0016,.03,2),ma,MX(0,yr,zr/2)).add(rbox(W+.0400,.0140,.0060,.0016,.03,2),ma,MX(0,yr+.0030,zr+.0006));
 const tiza=(x,z,l,g,c,r=.0052)=>B.add(lathe([[0,0],[r*.72,0],[r,.0016],[r,l-.0006],[0,l]],.0007,18,{cell:.02}),lis(c),mul(MX(x,yt+r,z),MX(0,0,0,0,g),MX(-l/2,0,0,0,0,-Math.PI/2)));
 tiza(-.250,.0320,.0720,.06,'#eceae0');tiza(-.166,.0370,.0480,-.12,'#e3cf86');tiza(-.110,.0310,.0340,.16,'#d9958a');tiza(-.052,.0350,.0580,.09,'#e9e7dc');tiza(.006,.0300,.0260,-.22,'#a3c0d4');
 {const m=mul(MX(.240,yt,.0330),MX(0,0,0,0,.03));B.add(rbox(.1150,.0150,.0290,.0024,.02,2),lis('#5d6064'),mul(m,MX(0,.0076,0))).add(rbox(.1180,.0180,.0310,.0044,.02,3),ma,mul(m,MX(0,.0236,0)))}
 B.done();C.done();O.C=C;noCu(G);const X=W/2+a/1000,Y=H/2+a/1000;O.caja=[-X,X,yr-.0040,Y,.055];
 O.S=sombraMu(G,[-X-.06,X+.11,yr-.12,Y+.04],[{s:1,z:e,d:(x,y)=>Math.abs(x)<X&&y<Y&&y>-Y?e:0},{s:1,z:zr,n:7,d:(x,y)=>Math.abs(x)<W/2+.020&&Math.abs(y-yr)<.0052?zr:0}],{c:.007});
 O.cen=()=>V3(0,-.004,e).applyMatrix4(G.matrixWorld);
 // de cerca, entera y en lo que dejan libre los recuadros, los botones y el panel
 O.cerca=()=>{const b=box.getBoundingClientRect(),q=G.scale.x,U=[...document.querySelectorAll('.ctls .ctl>*'),mcBox].filter(e=>e&&e.offsetParent).map(e=>e.getBoundingClientRect()).filter(r=>r.top>=b.top-2&&r.top<b.top+60&&r.left<b.right-2);let l=10,r=10;const a=Math.max(10,...U.map(e=>e.bottom-b.top+10));
  for(const e of PINS.flatMap(p=>[...p.el.querySelectorAll('figure')]).filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect()))if(e.left+e.right<2*b.left+b.width)l=Math.max(l,e.right-b.left+12);else r=Math.max(r,b.right-e.left+12);
  // m: metros de pizarra por cada punto de la pantalla
  const m=Math.max((W+.09)*q/(b.width-l-r),(H+.12)*q/(b.height-a-10)),c=O.cen();c.x-=(l-r)/2*m;c.y+=(a-10)/2*m;return [c,m*b.height/2/Math.tan(CAM.fov*Math.PI/360),0,.05]};return O}
