/* ================= pizarra pequeña con un dibujo a tiza (prácticas de Meteorología y Clima) ================= */
// Usa met_muro.js. Marco de pino, repisa con tizas y borrador. El dibujo cuenta lo mismo que la práctica, a escala de la Tierra. Se dibuja otra vez al cambiar de idioma. La tiza y el encerado los usan también Condensador (amp_piz.js), Péndulo simple y Ley de Hooke (fis_muro.js)
// letras de palo, como se escriben en la pizarra: trazos en una caja de alto 1; c: curva. El último número, lo que ocupa
const TZL={A:[[[0,0],[.34,1],[.68,0]],[[.13,.36],[.57,.37]],.72],B:[[[.06,0],[.06,1]],['c',[.06,1],[.46,1.0],[.52,.74],[.38,.55],[.08,.53]],['c',[.08,.53],[.56,.53],[.64,.26],[.46,.02],[.06,0]],.68],C:[['c',[.62,.84],[.40,1.03],[.10,.84],[.02,.46],[.14,.10],[.42,-.03],[.64,.16]],.70],D:[[[.06,0],[.06,1]],['c',[.06,1],[.44,.96],[.66,.62],[.58,.18],[.30,0],[.06,0]],.72],E:[[[.56,1],[.06,1],[.06,0],[.58,0]],[[.06,.52],[.47,.53]],.64],F:[[[.56,1],[.06,1],[.06,0]],[[.06,.52],[.45,.53]],.60],G:[['c',[.62,.84],[.40,1.03],[.10,.84],[.02,.46],[.14,.10],[.42,-.03],[.62,.12],[.64,.42]],[[.38,.43],[.68,.43]],.74],H:[[[.06,0],[.06,1]],[[.60,0],[.60,1]],[[.06,.52],[.60,.53]],.70],I:[[[.06,0],[.06,1]],.16],J:[['c',[.48,1],[.48,.30],[.40,.02],[.18,-.03],[.02,.20]],.56],L:[[[.06,1],[.06,0],[.54,0]],.58],N:[[[.06,0],[.06,1],[.60,0],[.60,1]],.70],O:[['c',[.36,1.01],[.12,.86],[.03,.50],[.12,.13],[.36,-.01],[.60,.13],[.69,.50],[.60,.86],[.34,1.01]],.76],R:[[[.06,0],[.06,1]],['c',[.06,1],[.48,1.0],[.58,.75],[.46,.51],[.08,.48]],[[.27,.48],[.62,0]],.68],S:[['c',[.56,.87],[.34,1.02],[.08,.90],[.08,.66],[.34,.52],[.58,.36],[.56,.10],[.30,-.02],[.03,.14]],.64],T:[[[.02,1],[.68,1]],[[.35,1],[.35,0]],.70],U:[['c',[.06,1],[.06,.34],[.16,.04],[.34,-.02],[.52,.05],[.61,.34],[.61,1]],.70],V:[[[.02,1],[.32,0],[.64,1]],.68],Z:[[[.05,1],[.60,1],[.04,0],[.62,0]],.68],'!':[[[.08,1],[.08,.32]],[[.08,.03],[.09,.02]],.20],'¡':[[[.08,.68],[.08,0]],[[.08,.97],[.09,.98]],.20],2:[['c',[.05,.76],[.18,.98],[.42,.98],[.52,.74],[.34,.38],[.03,0]],[[.03,0],[.58,0]],.62],' ':[.36]};
// Lienzo de la pizarra: W × H mm, k puntos por mm. Primero se apunta en una imagen aparte cuánta tiza deja cada trazo; después el grano de la pizarra decide dónde agarra: en el centro del trazo, casi siempre; en los bordes, a ratos
function tizaPz(x,W,H,k,s=99){const r=azM(s),c=document.createElement('canvas');c.width=x.canvas.width;c.height=x.canvas.height;const y=c.getContext('2d',{willReadFrequently:true});y.setTransform(k,0,0,k,0,0);y.lineCap=y.lineJoin='round';const az=(v,d)=>v+d*(2*r()-1),O={y,r,az,W,H};
 // trazo: P, puntos (mm); g, grueso; col, [r, g, b]; a, fuerza (1, apretando). La mano tiembla un poco y no aprieta igual todo el rato
 O.trazo=(P,g,col,a=1,o={})=>{const f=az(0,3),q=az(0,3),w=o.pul??.35;let L=0;const D=P.map((p,i)=>{if(i)L+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);const i0=Math.max(0,i-1),i1=Math.min(P.length-1,i+1),dx=P[i1][0]-P[i0][0],dy=P[i1][1]-P[i0][1],l=Math.hypot(dx,dy)||1,d=w*(Math.sin(L*.11+f)*.6+Math.sin(L*.27+q)*.4);return [p[0]-dy/l*d,p[1]+dx/l*d,L]});
  for(const [e,b] of[[1.35,.26],[1,.46],[.62,.62]]){for(let i=1;i<D.length;i++){const u=D[i][2],ex=Math.min(1,.72+Math.min(u,L-u)*.09),pr=(.88+.12*Math.sin(u*.09+q)+.07*Math.sin(u*.41+f))*ex;y.strokeStyle='rgba('+col+','+(b*a*pr).toFixed(3)+')';y.lineWidth=g*e*(.94+.06*Math.sin(u*.2+f));y.beginPath();y.moveTo(D[i-1][0],D[i-1][1]);y.lineTo(D[i][0],D[i][1]);y.stroke()}}return O};
 O.curva=(P,g,col,a,o)=>O.trazo(curT(P,1.6),g,col,a,o);O.recta=(x0,y0,x1,y1,g,col,a,o)=>{const n=Math.max(2,Math.ceil(Math.hypot(x1-x0,y1-y0)/2));return O.trazo(Array.from({length:n+1},(_,i)=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]),g,col,a,o)};
 O.aro=(X,Y,R,g,col,a=1,o={})=>{const n=Math.ceil(R*3.6),t0=o.t0??az(0,3),v=o.v??6.55,e=o.e??.012,P=[];for(let i=0;i<=n;i++){const t=t0+v*i/n,q=R*(1+e*Math.sin(2*t+1)+e*.7*Math.sin(3*t));P.push([X+q*Math.cos(t),Y+q*Math.sin(t)])}return O.trazo(P,g,col,a,o)};
 // relleno con la tiza de lado: pasadas anchas y flojas, recortadas por la forma que dibuja f
 O.lado=(f,x0,y0,x1,y1,col,a,o={})=>{y.save();y.beginPath();f(y);y.clip('evenodd');const g=o.g||9,an=o.an??-.5,cx=(x0+x1)/2,cy=(y0+y1)/2,R=Math.hypot(x1-x0,y1-y0)/2;for(let v=-R;v<R;v+=g*.72){const c0=Math.cos(an),s0=Math.sin(an),P=[];for(let u=-R;u<=R;u+=4)P.push([cx+u*c0-(v+az(0,.5))*s0,cy+u*s0+(v+az(0,.5))*c0]);y.strokeStyle='rgba('+col+','+(a*(.85+.3*r())).toFixed(3)+')';y.lineWidth=g;y.lineCap='butt';y.beginPath();P.forEach((p,i)=>i?y.lineTo(...p):y.moveTo(...p));y.stroke()}y.restore();y.lineCap='round';return O};
 // onda, de (x0, y0) a (x1, y1), con punta de flecha: A, amplitud; l, longitud de onda
 O.punta=(X,Y,a,L,g,col)=>{const f=s=>[X-L*Math.cos(a+s*.56),Y-L*Math.sin(a+s*.56)],[p,q]=[f(-1),f(1)];O.recta(...p,X,Y,g,col,1,{pul:.1});O.recta(X,Y,...q,g,col,1,{pul:.1})};
 O.onda=(x0,y0,x1,y1,A,l,g,col)=>{const L=Math.hypot(x1-x0,y1-y0),c0=(x1-x0)/L,s0=(y1-y0)/L,n=Math.ceil(L/1.0),P=[],Lo=L-g*4.0,m=Math.max(1,Math.round(Lo/l)),l1=Lo/m;for(let i=0;i<=n;i++){const u=L*i/n,d=u>Lo?0:A*Math.min(1,u/(l1*.35)+.25)*Math.sin(2*Math.PI*u/l1);P.push([x0+u*c0-d*s0,y0+u*s0+d*c0])}O.trazo(P,g,col,1,{pul:.10});O.punta(x1,y1,Math.atan2(s0,c0),g*4.1,g,col)};
 O.flecha=(x0,y0,x1,y1,g,col)=>{O.recta(x0,y0,x1,y1,g,col);O.punta(x1,y1,Math.atan2(y1-y0,x1-x0),g*3.9,g,col)};
 // texto en letras de palo: X, Y, el pie de la primera (mm); h, alto; o.cen, centrado; o.gi, girado
 O.ancho=(t,h)=>[...t].reduce((s,q)=>s+(TZL[q]||TZL[' ']).slice(-1)[0]*h+h*.13,0)-h*.13;
 O.texto=(t,X,Y,h,g,col,o={})=>{const w=O.ancho(t,h),gi=o.gi||0,c0=Math.cos(gi),s0=Math.sin(gi);let u=o.cen?-w/2:0;for(const q of t){const L=TZL[q]||TZL[' '],a=az(0,.030),k=h*az(1,.035),dy=az(0,h*.025);for(const T of L.slice(0,-1)){const cu=T[0]==='c',P=(cu?T.slice(1):T).map(([a_,b_])=>{const e=a_*k,f=b_*k+dy,m=e*Math.cos(a)-f*Math.sin(a),n=e*Math.sin(a)+f*Math.cos(a);return [X+(u+m)*c0+n*s0,Y+(u+m)*s0-n*c0]});cu?O.trazo(curT(P,1.0),g,col,o.a||1,{pul:.12}):O.trazo(P.flatMap((p,i)=>{if(!i)return [p];const b=P[i-1],n=Math.max(1,Math.ceil(Math.hypot(p[0]-b[0],p[1]-b[1])/1.4));return Array.from({length:n},(_,j)=>[b[0]+(p[0]-b[0])*(j+1)/n,b[1]+(p[1]-b[1])*(j+1)/n])}),g,col,o.a||1,{pul:.12})}u+=L.slice(-1)[0]*h+h*.13}return O};
 // borra un trozo (para que lo de detrás no se vea a través de lo de delante)
 O.quita=f=>{y.save();y.globalCompositeOperation='destination-out';y.fillStyle='#000';y.beginPath();f(y);y.fill('evenodd');y.restore();return O};
 // pasa lo apuntado a la pizarra
 O.fin=(o={})=>{const w=c.width,h=c.height,I=y.getImageData(0,0,w,h),D=I.data,n=256,gr=(o.grano||.34)*k,e=1/gr;
  // polvo: alrededor de los trazos queda una bruma muy tenue
  {const q=document.createElement('canvas');q.width=Math.max(2,w>>5);q.height=Math.max(2,h>>5);const z=q.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(c,0,0,q.width,q.height);x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=o.bruma??.16;x.imageSmoothingQuality='high';x.drawImage(q,0,0,w,h);x.restore()}
  for(let j=0,i=3;j<h;j++){const v=(j*e|0)%n*n,v2=((j*e*.31|0)+77)%n*n;for(let u=0;u<w;u++,i+=4){const a=D[i];if(!a)continue;const g=GTZ[v+(u*e|0)%n],m=GTZ[v2+((u*e*.31|0)+31)%n],q=a/255,s=q*1.22-(.60*g+.20*m)*.94;if(s<=0){D[i]=0;continue}const z=Math.min(1,s/.42);D[i]=255*z*z*(3-2*z)*(.66+.16*q+.16*(.5-g)*(1.25-q))}}
  y.putImageData(I,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(c,0,0);x.restore();return O};
 return O}
// la superficie: verde oscuro, con la bruma que deja el borrador en pasadas de lado a lado y restos de lo que hubo escrito
function pizFon(x,W,H,k,s=5){const r=azM(s),az=(v,d)=>v+d*(2*r()-1);x.save();x.setTransform(k,0,0,k,0,0);x.fillStyle='#2b3b36';x.fillRect(0,0,W,H);x.lineCap='round';
 const q=document.createElement('canvas');q.width=Math.ceil(W*.55);q.height=Math.ceil(H*.55);const z=q.getContext('2d');z.scale(.55,.55);z.lineCap='round';for(let i=0;i<26;i++){const X=az(W/2,W*.55),Y=az(H/2,H*.52),L=az(120,70),a=az(-.12,.34),b=az(0,26);z.strokeStyle='rgba(226,232,224,'+(.020+.045*r()).toFixed(3)+')';z.lineWidth=az(34,16);z.beginPath();z.moveTo(X-L/2*Math.cos(a),Y-L/2*Math.sin(a));z.quadraticCurveTo(X,Y+b,X+L/2*Math.cos(a),Y+L/2*Math.sin(a));z.stroke()}
 // más polvo abajo y en las esquinas, donde el borrador no llega
 const g=z.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,'rgba(226,232,224,0)');g.addColorStop(1,'rgba(226,232,224,.085)');z.fillStyle=g;z.fillRect(0,0,W,H);
 x.imageSmoothingQuality='high';x.drawImage(q,0,0,W,H);
 // vetas finas del borrador
 for(let i=0;i<240;i++){const X=r()*W,Y=r()*H,a=az(-.10,.22),L=az(26,20);x.strokeStyle='rgba(230,236,228,'+(.010+.022*r()).toFixed(3)+')';x.lineWidth=.25+.5*r();x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+L*.5*Math.cos(a),Y+L*.5*Math.sin(a)+az(0,1.4),X+L*Math.cos(a),Y+L*Math.sin(a));x.stroke()}x.restore()}
/* ----- el dibujo ----- */
// El dibujo: la luz del Sol atraviesa la atmósfera y calienta el suelo; el suelo emite infrarrojo; una molécula de CO₂ lo absorbe y lo vuelve a emitir, una parte hacia el espacio y otra de vuelta al suelo. Los mismos colores que «Visualizar radiación»: amarillo, la luz; rojo, el infrarrojo
const PIZ={w:440,h:215},CTZ={b:'238,236,226',a:'240,216,122',r:'233,142,126',z:'158,194,218',v:'160,200,150'};
function dibTierra(x,k,en=false){const {w:W,h:H}=PIZ,C=CTZ,T=(a,b)=>en?b:a;pizFon(x,W,H,k);
 const O=tizaPz(x,W,H,k,12),{az}=O,yS=u=>197-30*Math.cos((u-214)/214*1.12)+0,yA=u=>yS(u)-92; // suelo y límite de la atmósfera
 // cielo: una bruma azul, con la tiza de lado, más densa cerca del suelo
 O.lado(y=>{y.moveTo(0,yA(0)+30);for(let u=0;u<=W;u+=8)y.lineTo(u,yA(u)+26);for(let u=W;u>=0;u-=8)y.lineTo(u,yS(u));y.closePath()},0,60,W,H,C.z,.085,{g:12,an:-.07});
 O.lado(y=>{y.moveTo(0,yA(0));for(let u=0;u<=W;u+=8)y.lineTo(u,yA(u));for(let u=W;u>=0;u-=8)y.lineTo(u,yS(u)-28);y.closePath()},0,60,W,H,C.z,.055,{g:12,an:-.10});
 // tierra a la izquierda y mar a la derecha
 const xm=322;O.lado(y=>{y.moveTo(0,yS(0));for(let u=0;u<=xm;u+=6)y.lineTo(u,yS(u));y.lineTo(xm-10,H);y.lineTo(0,H);y.closePath()},0,150,xm,H,C.v,.30,{g:8,an:-.32});
 O.lado(y=>{y.moveTo(xm,yS(xm)+5);for(let u=xm;u<=W;u+=6)y.lineTo(u,yS(u)+5);y.lineTo(W,H);y.lineTo(xm-10,H);y.closePath()},xm-10,150,W,H,C.z,.31,{g:8,an:.10});
 O.trazo(Array.from({length:82},(_,i)=>[i*4,yS(i*4)+az(0,.25)]),3.1,C.v);O.trazo([[xm,yS(xm)],[xm+3,yS(xm)+4],[xm-3,H-14],[xm-10,H-2]],2.6,C.v);
 // olas
 {const P=[];for(let u=xm+4;u<=W;u+=1.4)P.push([u,yS(u)+5+1.6*Math.abs(Math.sin((u-xm)/8.2))]);O.trazo(P,2.6,C.z)}
 for(const [a,b,c] of[[338,18,26],[380,26,22],[404,16,24]]){const P=[];for(let u=0;u<=c;u+=1.4)P.push([a+u,yS(a+u)+5+b*.55+1.3*Math.sin(u/3.6)]);O.trazo(P,1.8,C.b,.7)}
 // límite de la atmósfera, a trazos
 for(let u=6;u<W;u+=19){if(u>84&&u<96)continue;O.trazo([0,1,2,3].map(i=>[u+i*3.3,yA(u+i*3.3)]),1.9,C.z,.85)}
 /* el Sol, con gafas de sol */
 {const X=50,Y=46,R=26,len=(y,s)=>{const a=X+s*11.6;y.moveTo(a-9.4,Y-8.6);y.lineTo(a+9.4,Y-8.6);y.quadraticCurveTo(a+9.6,Y+4.4,a+1.4*s,Y+4.4);y.quadraticCurveTo(a-9.4,Y+4.2,a-9.4,Y-8.6);y.closePath()};
  O.quita(y=>{y.arc(X,Y,R+2,0,7)});O.lado(y=>{y.arc(X,Y,R,0,7);y.closePath();len(y,-1);len(y,1)},X-R,Y-R,X+R,Y+R,C.a,.60,{g:6,an:-.75});O.aro(X,Y,R,2.9,C.a);
  for(let i=0;i<14;i++){const a=i/14*6.2832+.05;if(a>.35&&a<1.15)continue;const l=i%2?9:14.5,c=Math.cos(a),s=Math.sin(a);O.recta(X+c*(R+6.5),Y+s*(R+6.5),X+c*(R+6.5+l),Y+s*(R+6.5+l),2.9,C.a)}
  for(const s of[-1,1]){const a=X+s*11.6;O.trazo(curT([[a-9.4,Y-8.6],[a+9.4,Y-8.6]],1.2),2.3,C.b);O.curva([[a+9.4,Y-8.6],[a+8.0,Y+1.8],[a,Y+4.8],[a-8.0,Y+1.8],[a-9.4,Y-8.6]],2.0,C.b);O.recta(a-5.4,Y-1.0,a-1.8,Y-5.2,1.5,C.b,.8)}
  O.recta(X-3,Y-7.4,X+3,Y-7.4,2.2,C.b);O.curva([[X-11,Y+11.6],[X-4,Y+16.6],[X+4.6,Y+16.4],[X+11.6,Y+10.4]],2.5,C.b)}
 /* la luz del Sol, hasta el suelo */
 {const d=[.66,.75],q=(x0,y0)=>{let l=20;while(y0+d[1]*l<yS(x0+d[0]*l)-4)l+=1;O.flecha(x0,y0,x0+d[0]*l,y0+d[1]*l,3.3,C.a)};q(72,79);q(92,63)}O.texto(T('LUZ DEL SOL','SUNLIGHT'),108,38,15.5,2.7,C.a);
 /* una molécula de CO₂: dos oxígenos y un carbono, en línea */
 const mol=(X,Y,a,s=1,f=1)=>{const c=Math.cos(a),e=Math.sin(a);for(const q of[-1,1]){const g=q*15.4*s;for(const d of[-1.9,1.9])O.recta(X+c*q*6.6*s-e*d*s,Y+e*q*6.6*s+c*d*s,X+c*q*8.4*s-e*d*s,Y+e*q*8.4*s+c*d*s,1.5*s,C.b,f);O.quita(y=>y.arc(X+c*g,Y+e*g,6.6*s,0,7));O.aro(X+c*g,Y+e*g,6.7*s,2.0*s,C.r,f);O.texto('O',X+c*g,Y+e*g+3.3*s,6.6*s,1.5*s,C.r,{cen:1,a:f})}O.quita(y=>y.arc(X,Y,6.0*s,0,7));O.aro(X,Y,6.1*s,2.0*s,C.b,f);O.texto('C',X,Y+3.3*s,6.6*s,1.5*s,C.b,{cen:1,a:f})};
 const M=[268,103];mol(M[0],M[1],-.20,1.18);mol(156,99,.32,.80,.75);mol(346,126,-.14,.80,.75);mol(66,128,.10,.80,.75);
 /* el infrarrojo: del suelo a la molécula, y de la molécula al espacio y otra vez al suelo */
 O.onda(228,yS(228)-4,254,M[1]+13,3.9,11.6,2.9,C.r);O.onda(M[0]+6,M[1]-13,304,30,3.9,11.6,2.9,C.r);O.onda(M[0]+12,M[1]+13,306,yS(306)-5,3.9,11.6,2.9,C.r);
 O.texto(T('INFRARROJO','INFRARED'),316,62,15.5,2.7,C.r);
 {const w=O.ancho('CO',11.5);O.texto('CO',294,99,11.5,2.2,C.b);O.texto('2',294+w+2,102.4,7.2,1.8,C.b)}
 /* un pingüino con sombrilla, en lo que queda de hielo */
 {const X=394,Y=yS(394)+1;O.quita(y=>{y.moveTo(X-23,Y-1);y.lineTo(X+22,Y-3);y.lineTo(X+18,Y+8);y.lineTo(X-18,Y+8);y.closePath()});O.lado(y=>{y.moveTo(X-23,Y-1);y.lineTo(X+22,Y-3);y.lineTo(X+18,Y+8);y.lineTo(X-18,Y+8);y.closePath()},X-24,Y-6,X+24,Y+10,C.b,.62,{g:5,an:.1});O.trazo([[X-23,Y-1],[X-8,Y-3.4],[X+8,Y-1.8],[X+22,Y-3],[X+18,Y+8],[X-18,Y+8],[X-23,Y-1]],2.0,C.b);
  const y0=Y-2.6;O.quita(y=>y.ellipse(X-2,y0-14.5,9,14.5,0,0,7));O.curva([[X-7,y0-.6],[X-11.6,y0-11],[X-9.6,y0-23],[X-2,y0-30],[X+5.4,y0-23.4],[X+7.6,y0-11],[X+3.2,y0-.6]],2.2,C.b);O.lado(y=>{y.moveTo(X-6,y0-1);y.quadraticCurveTo(X-9,y0-14,X-3.4,y0-20);y.quadraticCurveTo(X+4.4,y0-16,X+3.4,y0-1);y.closePath()},X-10,y0-22,X+6,y0,C.b,.72,{g:4,an:1.1});
  O.recta(X-7.4,y0-.4,X-3.0,y0-.4,2.6,C.a);O.recta(X+.4,y0-.4,X+4.6,y0-.4,2.6,C.a);O.trazo(curT([[X-6.6,y0-23.8],[X-12.4,y0-22.2],[X-6.8,y0-20.8]],1),1.9,C.a);O.recta(X-4.6,y0-25,X-4.4,y0-25,1.9,C.b);
  // ala que agarra la sombrilla
  O.recta(X+5.6,y0-15,X+12.4,y0-19.4,2.2,C.b);O.recta(X+12.6,y0-8,X+9.0,y0-46,1.9,C.b);
  const sx=X+8.8,sy=y0-46;O.quita(y=>{y.moveTo(sx-24,sy+7);y.quadraticCurveTo(sx-16,sy-13,sx,sy-13);y.quadraticCurveTo(sx+18,sy-13,sx+24,sy+4);y.closePath()});O.lado(y=>{for(const [a,b] of[[-24,-9.6],[4.6,15]]){y.moveTo(sx+a,sy+7-(a+24)/48*3);y.quadraticCurveTo(sx+a*.62,sy-12,sx-.6,sy-13);y.quadraticCurveTo(sx+b*.62,sy-12,sx+b,sy+7-(b+24)/48*3);y.closePath()}},sx-24,sy-14,sx+24,sy+8,C.r,.72,{g:4,an:.9});
  O.curva([[sx-24,sy+7],[sx-15,sy-8.4],[sx,sy-13],[sx+16,sy-9.4],[sx+24,sy+4]],2.1,C.r);for(let i=0;i<4;i++){const a=-24+12*i,b=a+12,q=v=>sy+7-(v+24)/48*3;O.curva([[sx+a,q(a)],[sx+a+6,q(a+6)-2.8],[sx+b,q(b)]],1.9,C.r)}}
 /* y el aviso de siempre */
 {const X=333,Y=27,t=T('¡NO BORRAR!','DO NOT ERASE!'),h=10.5,w=O.ancho(t,h);O.texto(t,W-14-w,Y-1,h,2.0,C.b,{gi:-.035});const a=W-14-w-8,b=W-8,c=Y-h-5.5,d=Y+4.5;O.trazo(curT([[a,c+2.4],[a+(b-a)*.5,c+.4],[b,c-2.4],[b+.6,(c+d)/2],[b-.6,d-3.4],[a+(b-a)*.45,d-.2],[a-.6,d+1.6],[a-.2,(c+d)/2],[a+.4,c+1.6]],1.6),1.6,C.b,.8)}
 O.fin()}
/* ----- la pizarra ----- */
// Origen: el centro del encerado, en la pared. dib(x, k, en): lo que hay dibujado; PIZ: lo que mide el encerado (mm)
function pizarraM(par,dib){const G=new THREE.Group();par.add(G);const {w:w0,h:h0}=PIZ,W=w0/1000,H=h0/1000,a=20,e=.0150,k=COARSE?2.5:3.3,B=new Body(G),O={g:G,B},en=()=>typeof LNG!=='undefined'&&LNG.en(),
 pinta=x=>{dib(x,k,en());
  // el marco da un poco de sombra en el encerado, sobre todo arriba y a la izquierda
  x.save();x.setTransform(k,0,0,k,0,0);for(const [X0,Y0,X1,Y1,c] of[[0,0,0,9,.42],[0,0,7,0,.36],[w0,0,w0-3.5,0,.20],[0,h0,0,h0-3.5,.20]]){const g=x.createLinearGradient(X0,Y0,X1,Y1);g.addColorStop(0,'rgba(8,14,12,'+c+')');g.addColorStop(.35,'rgba(8,14,12,'+c*.42+')');g.addColorStop(1,'rgba(8,14,12,0)');x.fillStyle=g;x.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),X0===X1?w0:Math.abs(X1-X0),Y0===Y1?h0:Math.abs(Y1-Y0))}x.restore()},
 t=canvasTex(Math.round(w0*k),Math.round(h0*k),pinta);t.minFilter=THREE.LinearMipMapLinearFilter;if(typeof LNG!=='undefined')LNG.cambio.push(()=>{pinta(t.image.getContext('2d'));t.needsUpdate=true;invalidate()});
 const lis=(c,q)=>mat(c,.95,0,Object.assign({nocast:true,id:'pzl'},q)),ma=mat('#ab8a60',.54,0,{wood:{ax:'x',s:1.3,k:.9},nocast:true,id:'pzm'});
 B.add(new THREE.PlaneGeometry(W+.002,H+.002,22,12),mat('#ffffff',.86,0,{map:t,nocast:true,id:'pze'}),MX(0,0,e-.0062));
 // marco: cuatro listones a inglete; los de pie, en un cuerpo girado, para que la veta vaya a lo largo
 const Bv=new THREE.Group();G.add(Bv);Bv.rotation.z=Math.PI/2;const C=new Body(Bv),li=(u,v)=>[[-u/2-a,v/2+a],[-u/2,v/2],[u/2,v/2],[u/2+a,v/2+a]];for(const s of[1,-1]){B.add(extM(li(w0,h0).map(q=>[q[0],q[1]*s]),e,.0013),ma);C.add(extM(li(h0,w0).map(q=>[q[0],q[1]*s]),e,.0013),ma)}
 for(const s of[-1,1])for(const q of[-1,1])tornC(B,mul(MX(s*(W/2+.0100),q*H*.36,e),AZ),.0024,'ran',M.nik,s*31+q*17);
 // por detrás, un tablero
 B.add(new THREE.PlaneGeometry(W+.030,H+.030,4,3),lis('#8a6f4d'),MX(0,0,.0012,0,Math.PI));
 // repisa, con su borde, las tizas y el borrador
 const yr=-H/2-a/1000-.0030,zr=.0430,yt=yr+.0034;B.add(rbox(W+.0300,.0068,zr,.0014,.03,2),ma,MX(0,yr,zr/2)).add(rbox(W+.0300,.0120,.0052,.0014,.03,2),ma,MX(0,yr+.0026,zr+.0006));
 const tiza=(x,z,l,g,c,r=.0049)=>B.add(lathe([[0,0],[r*.72,0],[r,.0016],[r,l-.0006],[0,l]],.0007,18,{cell:.02}),lis(c),mul(MX(x,yt+r,z),MX(0,0,0,0,g),MX(-l/2,0,0,0,0,-Math.PI/2)));
 tiza(-.150,.0270,.0640,.06,'#eceae0');tiza(-.086,.0310,.0420,-.12,'#e3cf86');tiza(-.040,.0265,.0300,.16,'#d9958a');tiza(.004,.0300,.0500,.09,'#e9e7dc');tiza(.050,.0255,.0230,-.22,'#a3c0d4');
 {const m=mul(MX(.150,yt,.0288),MX(0,0,0,0,.03));B.add(rbox(.0820,.0120,.0215,.0020,.02,2),lis('#5d6064'),mul(m,MX(0,.0061,0))).add(rbox(.0840,.0140,.0232,.0036,.02,3),ma,mul(m,MX(0,.0188,0)))}
 B.done();C.done();O.C=C;noCu(G);
 const X=W/2+a/1000,Y=H/2+a/1000;O.caja=[-X,X,yr-.0040,Y,.046];
 O.S=sombraMu(G,[-X-.05,X+.09,yr-.10,Y+.03],[{s:1,z:e,d:(x,y)=>Math.abs(x)<X&&y<Y&&y>-Y?e:0},{s:1,z:zr,n:7,d:(x,y)=>Math.abs(x)<W/2+.015&&Math.abs(y-yr)<.0048?zr:0}]);
 O.cen=()=>V3(0,-.004,e).applyMatrix4(G.matrixWorld);return O}
