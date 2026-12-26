/* ================= esquema del montaje, impreso en la hoja de la mesa ================= */
// En milímetros de una hoja de 210 × 148,5. Cada línea lleva el color del cable que la hace en la mesa: rojo, el extremo izquierdo; azul, el derecho; amarillo, el del cursor. S.part: qué se mide
ESQ=x=>{
 const p=S.part,T='#1b1e21',R='#b8282d',A='#1d5fa6',Y='#bf8f00',yg=31,yb=63,yh=97,xa=24,xb=186,xm=105,xc=84,m1=62,m2=148;x.textBaseline='alphabetic';x.lineCap='butt';x.lineJoin='miter';
 const ln=(c,w,...P)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(...P[0]);for(const q of P.slice(1))x.lineTo(...q);x.stroke()},dot=(c,a,b)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,1.9,0,7);x.fill()},
  // magnitudes: [letra, subíndice, en redonda]; an, lo que ocupan; le, las escribe desde a
  fo=(h,it)=>(it?'italic ':'')+h+'px KaTeX_'+(it?'Math':'Main')+',"Times New Roman",serif',an=(L,h)=>L.reduce((s,[t,u,r])=>{x.font=fo(h,!r);s+=x.measureText(t).width;if(u){x.font=fo(h*.7,1);s+=x.measureText(u).width}return s},0),
  le=(L,a,b,h,al)=>{x.fillStyle=T;x.textAlign='left';if(al==='c')a-=an(L,h)/2;for(const [t,u,r] of L){x.font=fo(h,!r);x.fillText(t,a,b);a+=x.measureText(t).width;if(u){x.font=fo(h*.7,1);x.fillText(u,a,b+h*.20);a+=x.measureText(u).width}}},
  q='RCL'[p],D_=p===1?'conocido':'conocida',V=['1 kΩ','1 nF','15 mH'][p];
 x.fillStyle=T;tx(x,LNG.d('Esquema del montaje'),xm,15.5,10,'center',700);
 // los dos cables del generador, que siguen hasta los extremos del hilo
 ln(R,1.9,[xm-9.5,yg],[xa,yg],[xa,yh]);ln(A,1.9,[xm+9.5,yg],[xb,yg],[xb,yh]);
 x.strokeStyle=T;x.lineWidth=1.5;x.beginPath();x.arc(xm,yg,9.5,0,7);x.stroke();x.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=xm-5.6+11.2*u,b=yg-3.6*Math.sin(2*Math.PI*u);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();tx(x,LNG.t('generador, 2 kHz','generator, 2 kHz'),xm+14,yg-4.4,8.4,'left',500);
 // la desconocida y la conocida, en serie
 const h=p===1?2.4:15;ln(T,1.5,[xa,yb],[m1-h,yb]);ln(T,1.5,[m1+h,yb],[m2-h,yb]);ln(T,1.5,[m2+h,yb],[xb,yb]);
 for(const a of[m1,m2]){x.strokeStyle=T;if(p===0){x.lineWidth=1.5;x.strokeRect(a-15,yb-5.4,30,10.8)}else if(p===1){ln(T,2.1,[a-2.4,yb-8.5],[a-2.4,yb+8.5]);ln(T,2.1,[a+2.4,yb-8.5],[a+2.4,yb+8.5])}else{x.lineWidth=1.5;x.beginPath();x.moveTo(a-15,yb);for(let i=0;i<4;i++)x.arc(a-11.25+7.5*i,yb,3.75,Math.PI,2*Math.PI);x.stroke()}}
 le([[q,'x']],m1,yb-(p?12:9.6),14,'c');le([[q],[' = '+V,0,1]],m2,yb-(p?12:9.6),14,'c');tx(x,LNG.t('des'+D_,'unknown'),m1,yb+(p===1?17.5:15),8.4,'center',500);tx(x,LNG.t(D_,'known'),m2,yb+(p===1?17.5:15),8.4,'center',500);
 // los auriculares, del punto en que se juntan al cursor
 ln(T,1.5,[xm,yb],[xm,yb+8.6]);ln(Y,1.9,[xm,yb+21.5],[xm,yb+25.6],[xc,yb+25.6],[xc,yh-4.4]);x.fillStyle=Y;x.beginPath();x.moveTo(xc,yh-.9);x.lineTo(xc-2.7,yh-6);x.lineTo(xc+2.7,yh-6);x.fill();
 {const c=yb+16;x.strokeStyle=x.fillStyle=T;x.lineWidth=1.7;x.beginPath();x.arc(xm,c,7.4,Math.PI,2*Math.PI);x.stroke();for(const s of[-1,1]){x.beginPath();x.roundRect?x.roundRect(xm+s*7.4-2.3,c-1,4.6,8.2,1.7):x.rect(xm+s*7.4-2.3,c-1,4.6,8.2);x.fill()}}
 tx(x,LNG.t('cursor','slider'),xc-5,yh-4.2,8.4,'right',500);
 // el hilo, con los dos tramos
 ln('#8a6a36',2.6,[xa,yh],[xb,yh]);dot(R,xa,yh);dot(A,xb,yh);dot(T,xa,yb);dot(T,xb,yb);dot(T,xm,yb);
 for(const [a,b] of[[xa,xc],[xc,xb]]){const y=yh+8.2;ln(T,.8,[a+1,y],[b-1,y]);for(const [e,s] of[[a+.6,1],[b-.6,-1]]){x.fillStyle=T;x.beginPath();x.moveTo(e,y);x.lineTo(e+s*3.6,y-1.4);x.lineTo(e+s*3.6,y+1.4);x.fill()}}
 for(const a of[xa,xc,xb])ln(T,.6,[a,yh+4],[a,yh+10.4]);le([['x']],(xa+xc)/2,yh+19,13,'c');le([['l'],[' − ',0,1],['x']],(xc+xb)/2,yh+19,13,'c');{const l=[['l'],[' = 100 cm',0,1]],a=xb-4-an(l,10);le(l,a,yh-4.4,10);tx(x,LNG.t('hilo,','wire,'),a-2.6,yh-4.4,8.2,'right',500)}
 // lo que se cumple en el equilibrio
 {const y=134,F=p===1?[[['l'],[' − ',0,1],['x']],[['x']]]:[[['x']],[['l'],[' − ',0,1],['x']]],fr=(N,E,a)=>{const w=Math.max(an(N,14),an(E,14))+2.4;le(N,a+w/2,y-3.6,14,'c');le(E,a+w/2,y+11.2,14,'c');ln(T,.9,[a,y],[a+w,y]);return a+w};tx(x,p===2?LNG.t('Cuando el tono es mínimo:','When the tone is lowest:'):LNG.t('Cuando no se oye nada:','When nothing is heard:'),xa-11,y+3,8.8,'left',600);let a=fr([[q,'x']],[[q]],p===2?130:120);le([['=',0,1]],a+4,y+4.2,14);fr(...F,a+4+an([['=',0,1]],14)+4)}};
let ESK=-1;function esquema(ya){if(ESK===S.part)return;const an=ESK>=0&&!ya;ESK=S.part;if(an){HOJA.cambia();invalidate()}else HOJA.pinta()}
LNG.cambio.push(()=>{HOJA.pinta();invalidate()});
if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(f=>document.fonts.load(f,'xlRCL0'))).then(()=>{HOJA.pinta();invalidate()}).catch(()=>{});
