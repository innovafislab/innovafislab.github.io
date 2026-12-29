/* ================= esquemas del montaje, impresos en la hoja de la mesa: símbolos y letras ================= */
// En milímetros de una hoja de 210 × 148,5 (hoja(), emo_hoj.js), con la y hacia abajo. CHO: los colores de los cables, los mismos que en la mesa. ESQ(x), en el esq.js de cada práctica, dibuja el suyo
const CHO={r:'#b8282d',b:'#1d5fa6',y:'#c09100',g:'#1f7f3c',k:'#1b1e21',c:'#c1713c',B:'#3558c4'};
const dibE=x=>{const T=CHO.k,fo=(h,it)=>(it?'italic ':'')+h+'px KaTeX_'+(it?'Math':'Main')+',"Times New Roman",serif';x.textBaseline='alphabetic';x.lineCap='butt';x.lineJoin='miter';const q={
 // línea quebrada de color c y grueso w; punto de unión
 ln(c,w,...P){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(...P[0]);for(const p of P.slice(1))x.lineTo(...p);x.stroke()},
 cab(c,...P){q.ln(CHO[c],1.8,...P)},dot(a,b,c=T,r=1.8){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()},
 // letras de magnitudes: L, trozos [texto, subíndice, redonda, exponente]; an, lo que ocupan; le, las escribe desde a (al: 'c', centradas; 'r', hasta a)
 an:(L,h)=>L.reduce((s,[t,u,r,e])=>{x.font=fo(h,!r);s+=x.measureText(t).width;if(u||e){x.font=fo(h*.7,1);s+=x.measureText(u||e).width}return s},0),
 le(L,a,b,h=11,al,c=T){x.fillStyle=c;x.textAlign='left';a-=al?q.an(L,h)*(al==='c'?.5:1):0;for(const [t,u,r,e] of L){x.font=fo(h,!r);x.fillText(t,a,b);a+=x.measureText(t).width;if(u||e){x.font=fo(h*.7,1);x.fillText(u||e,a,b+h*(u?.20:-.38));a+=x.measureText(u||e).width}}return a},
 // letrero corriente, en una o varias líneas
 tt(t,a,b,al='center',h=6.9,w=500){x.fillStyle=T;[].concat(t).forEach((s,i)=>tx(x,s,a,b+i*h*1.18,h,al,w));const m=[].concat(t).pop();x.font=w+' '+h+'px '+FONT;return a+(al==='left'?x.measureText(m+' ').width:0)}, // devuelve dónde acaba la última línea
 // flecha de a a b
 fl(c,w,a,b,d,e,h=4.2){const l=Math.hypot(d-a,e-b),u=(d-a)/l,v=(e-b)/l;q.ln(c,w,[a,b],[d-u*h*.8,e-v*h*.8]);x.fillStyle=c;x.beginPath();x.moveTo(d,e);x.lineTo(d-u*h-v*h*.40,e-v*h+u*h*.40);x.lineTo(d-u*h+v*h*.40,e-v*h-u*h*.40);x.fill()},
 // cota entre dos puntos, con dos puntas
 cota(a,b,d,e){q.fl(T,.8,(a+d)/2,(b+e)/2,a,b,3.4);q.fl(T,.8,(a+d)/2,(b+e)/2,d,e,3.4)},
 // aparato redondo: letras L y aro del color del aparato
 med(a,b,r,L,c){x.fillStyle='#fdfdfb';x.beginPath();x.arc(a,b,r,0,7);x.fill();x.strokeStyle=c||T;x.lineWidth=2;x.stroke();q.le(L,a,b+3.6,11,'c')},
 // fuente: 'cc', continua, con el polo positivo arriba; 'ca', alterna; 'cu', onda cuadrada
 fue(a,b,r,k){x.fillStyle='#fdfdfb';x.beginPath();x.arc(a,b,r,0,7);x.fill();x.strokeStyle=T;x.lineWidth=1.5;x.stroke();if(k==='cc'){q.ln(T,1.4,[a-2.5,b-3.6],[a+2.5,b-3.6]);q.ln(T,1.4,[a,b-6.1],[a,b-1.1]);q.ln(T,1.4,[a-2.5,b+4.2],[a+2.5,b+4.2]);return}
  if(k==='cu')q.ln(T,1.5,[a-6,b+3],[a-6,b-3],[a-1,b-3],[a-1,b+3],[a+4,b+3],[a+4,b-3],[a+6,b-3]);else{x.beginPath();for(let i=0;i<=40;i++){const u=i/40;x[i?'lineTo':'moveTo'](a-5.6+11.2*u,b-3.6*Math.sin(2*Math.PI*u))}x.stroke()}},
 // bobina de n vueltas: de pie, entre y0 e y1, o tumbada, entre x0 y x1; s: hacia dónde abomba
 bov(a,y0,y1,n,s=1){x.strokeStyle=T;x.lineWidth=1.6;const r=(y1-y0)/n/2;x.beginPath();x.moveTo(a,y0);for(let i=0;i<n;i++)x.arc(a,y0+r*(2*i+1),r,-Math.PI/2,Math.PI/2,s<0);x.stroke()},
 boh(x0,x1,b,n,s=-1){x.strokeStyle=T;x.lineWidth=1.6;const r=(x1-x0)/n/2;x.beginPath();x.moveTo(x0,b);for(let i=0;i<n;i++)x.arc(x0+r*(2*i+1),b,r,Math.PI,0,s>0);x.stroke()},
 // rectángulo de esquinas r, relleno de f
 rec(a,b,w,h,r=0,f,c=T,l=1.5){x.beginPath();r&&x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);if(f){x.fillStyle=f;x.fill()}if(l){x.strokeStyle=c;x.lineWidth=l;x.stroke()}},
 // campo que entra en el papel
 aspa(a,b,r=2.7){x.strokeStyle=CHO.B;x.lineWidth=.9;x.beginPath();x.arc(a,b,r,0,7);x.stroke();const e=r*.70;q.ln(CHO.B,.9,[a-e,b-e],[a+e,b+e]);q.ln(CHO.B,.9,[a-e,b+e],[a+e,b-e])},
 titulo(){q.tt(LNG.d('Esquema del montaje'),105,14.5,'center',10,700)}};return q};
// k(): de qué depende lo impreso (la parte en marcha); si cambia, la hoja se levanta un momento y se deja la nueva
// Dónde va: L, sitios libres: en la mesa, [x, z, giro, tamaño]; en la pared de azulejo, [x, y, giro, tamaño, 'p'] (sin el revés, que desde detrás, donde la pared no se dibuja, se vería flotando). Se queda en el primero en que, en la vista de partida, sale entera y sin botones, panel ni recuadros encima (si no cabe en ninguno, en el primero). hojaA(L): al colocar los aparatos; hojaFit(()=>L): después de ventanitas(), se mira cada vez que se encuadra
let HOL=null,HOI=0;const hojaA=(L,i=L===HOL?HOI:0)=>{const [x,z,a,e,p]=L[i];HOL=L;HOI=i;HOJA.tam(e);HOJA.g.rotation.x=p?Math.PI/2:0;HOJA.g.traverse(q=>{if(q.isMesh&&q.material.userData.o.id==='hojr')q.visible=!p});p?HOJA.sit(x,ROOM.a[2]+.0004,a,z):HOJA.sit(x,z,a)},
 hojaCabe=([x,z,a,e,pa],r)=>{const W=box.clientWidth,H=box.clientHeight,K=1/Math.tan(CAM.fov*Math.PI/360),kx=K*H/W,ce=Math.cos(r.el),se=Math.sin(r.el),sa=Math.sin(r.az),ca=Math.cos(r.az),R=(x,y,z)=>[x*ca-z*sa,-x*se*sa+y*ce-z*se*ca,x*ce*sa+y*se+z*ce*ca],[u,w,g]=R(r.tg.x,r.tg.y,r.tg.z),X=[],Y=[];
  for(const s of[-.5,.5])for(const t of[-.5,.5]){const p=s*HOJA.w*e,q=t*HOJA.h*e,X1=x+p*Math.cos(a)+q*Math.sin(a),Z1=-p*Math.sin(a)+q*Math.cos(a),[m,n,k]=pa?R(X1,z-Z1,ROOM.a[2]):R(X1,0,z+Z1),f=g+r.dist-k;if(f<.05)return false;X.push(((m-u)*kx/f+1)/2*W);Y.push((1-(n-w)*K/f)/2*H)}
  const x0=Math.min(...X)-3,x1=Math.max(...X)+3,y0=Math.min(...Y)-3,y1=Math.max(...Y)+3,b=box.getBoundingClientRect();if(x0<0||y0<0||x1>W||y1>H)return false;
  return ![...document.querySelectorAll('.ctls .ctl>*,.pcb')].concat(PM()?[]:[mcBox],PINS.filter(p=>p.el!==HUE.el&&p.zone!==false).flatMap(p=>[...p.el.querySelectorAll('figure')])).some(q=>{if(!q.offsetParent)return false;const c=q.getBoundingClientRect();return c.width>0&&x1>c.left-b.left&&x0<c.right-b.left&&y1>c.top-b.top&&y0<c.bottom-b.top})},
 hojaFit=L=>{const f=fitV0;fitV0=()=>{const r=f(),l=L(),i=Math.max(0,l.findIndex(p=>hojaCabe(p,r)));if(l!==HOL||i!==HOI){hojaA(l,i);SC.updateMatrixWorld(true);BAKE.request();BAKE.nuevo=false;invalidate()}return r}};
let ESK=null;const esquema=(k,ya)=>{if(ESK===k)return;const an=ESK!==null&&!ya;ESK=k;if(an){HOJA.cambia();invalidate()}else HOJA.pinta()};
