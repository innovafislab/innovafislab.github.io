/* ================= propuesta de lámina: el péndulo que lleva dentro un rascacielos ================= */
// El Taipei 101 (508 m) lleva colgada de la planta 92 una esfera de 660 toneladas y 5,5 m de diámetro, a la altura de la 87. La torre y el péndulo son dos osciladores acoplados: el viento mueve la torre, y su energía pasa al péndulo, que la gasta en unos amortiguadores
const PZR={w:300,h:420};
function pinTorre(x,k,en){const {w:W,h:H}=PZR,T=(a,b)=>en?b:a,b='#eef3f7',o='#e8b64c';x.setTransform(k,0,0,k,0,0);x.fillStyle='#1f3f66';x.fillRect(0,0,W,H);
 // el papel azul, con su cuadrícula
 x.strokeStyle='rgba(210,226,240,.10)';x.lineWidth=.35;x.beginPath();for(let u=15;u<W;u+=15){x.moveTo(u,0);x.lineTo(u,H)}for(let v=15;v<H;v+=15){x.moveTo(0,v);x.lineTo(W,v)}x.stroke();
 x.lineJoin='round';x.lineCap='round';x.textBaseline='alphabetic';const F=(it,h)=>(it?'italic ':'')+h+'px '+(it?'KaTeX_Math':'KaTeX_Main')+',"Latin Modern Roman","Times New Roman",serif',
 tx=(t,X,Y,h,c=b,al='center',m)=>{x.font=F(0,h);x.textAlign=al;x.fillStyle=c;const w=x.measureText(t).width;if(m&&w>m)x.font=F(0,h*m/w);x.fillText(t,X,Y)},ln=(P,g,c=b)=>{x.strokeStyle=c;x.lineWidth=g;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()};
 tx(T('Un péndulo en un rascacielos','A pendulum in a skyscraper'),W/2,44,24,b,'center',W-36);
 /* la torre, a escala: e, milímetros de lámina por metro */
 const X0=68,Y0=352,e=.545,y=m=>Y0-m*e,sim=(P,g)=>{ln(P.map(([u,m])=>[X0-u*e,y(m)]),g);ln(P.map(([u,m])=>[X0+u*e,y(m)]),g)},li=(u,m,g=.5)=>ln([[X0-u*e,y(m)],[X0+u*e,y(m)]],g);
 x.fillStyle='rgba(238,243,247,.13)';const rel=P=>{x.beginPath();P.forEach(([u,m],i)=>i?x.lineTo(X0-u*e,y(m)):x.moveTo(X0-u*e,y(m)));[...P].reverse().forEach(([u,m])=>x.lineTo(X0+u*e,y(m)));x.closePath();x.fill()};
 // el zócalo, los ocho cuerpos de ocho plantas, el remate y la aguja
 const Z=[[31,0],[23,112]],C=[];for(let i=0;i<8;i++){const a=112+i*33.8;C.push([[21,a],[25.5,a+31.5],[25.5,a+33.8]])}const R=[[17,382.4],[17,404]],R2=[[12,404],[14,436],[14,439]],R3=[[7,439],[7,449]],A=[[1.6,449],[1.2,480],[.3,508]];
 for(const P of[Z,...C,R,R2,R3,A])rel(P);sim(Z,1.0);li(31,0,1.0);li(23,112,1.0);for(let m=8;m<112;m+=8)li(31-8*m/112,m,.35);for(const P of C){sim(P,1.0);li(25.5,P[2][1],1.0);li(25.5,P[1][1],.6);for(let q=1;q<8;q++)li(21+4.5*q/8,P[0][1]+31.5*q/8,.32)}sim(R,.9);li(17,404,.9);li(17,393,.35);sim(R2,.9);li(14,439,.9);li(13,420,.35);sim(R3,.8);li(7,449,.8);sim(A,.9);
 ln([[X0-52,Y0],[X0+52,Y0]],1.3);const pb=[X0,y(383)];
 /* el detalle, dentro de un círculo: de la planta 87 a la 92 */
 const D=[204,176],r=72;x.save();x.beginPath();x.arc(...D,r,0,7);x.fillStyle='#17324f';x.fill();x.clip();const s=5.1,pl=i=>D[1]+58-(i-87)*4.2*s; // s: mm por metro
 for(let i=86;i<=93;i++){const v=pl(i),h=i===92?0:i===87?0:30;for(const q of[-1,1]){if(i>87&&i<92)ln([[D[0]+q*h,v],[D[0]+q*90,v]],1.5);for(let u=q*(h||30)+q*14;Math.abs(u)<95;u+=q*22)if(i<93)ln([[D[0]+u,v],[D[0]+u,v-4.2*s]],.4,'rgba(238,243,247,.45)')}if(i<=87||i>=92)ln([[D[0]-90,v],[D[0]+90,v]],2.0);if(i>87&&i<92)for(const q of[-1,1])ln([[D[0]+q*30,v],[D[0]+q*30,v-5.4]],.8)}
 // la esfera, un poco apartada, con sus cables, su sitio de reposo y los amortiguadores
 const B=[D[0]-9,pl(88)-6],rb=2.75*s,top=pl(92);x.setLineDash([2.4,2.2]);ln([[D[0],top],[D[0],B[1]]],.6,'rgba(238,243,247,.7)');x.strokeStyle='rgba(238,243,247,.7)';x.lineWidth=.6;x.beginPath();x.arc(D[0],B[1]+.6,rb,0,7);x.stroke();x.setLineDash([]);
 for(const q of[-1,-.42,.42,1])ln([[D[0]+q*13,top],[B[0]+q*9.5,B[1]-rb*.55]],.8);for(const q of[-1,1]){ln([[B[0]+q*7,B[1]+rb*.8],[D[0]+q*27,pl(87)]],2.2,'#9fb4c8');ln([[B[0]+q*7,B[1]+rb*.8],[D[0]+q*27,pl(87)]],.7,'#17324f')}
 {const g=x.createRadialGradient(B[0]-5,B[1]-6,1,...B,rb);g.addColorStop(0,'#f6d98c');g.addColorStop(.55,o);g.addColorStop(1,'#a97820');x.fillStyle=g;x.beginPath();x.arc(...B,rb,0,7);x.fill();x.save();x.clip();for(let v=-rb;v<rb;v+=1.35)ln([[B[0]-rb,B[1]+v],[B[0]+rb,B[1]+v]],.28,'rgba(90,58,8,.55)');x.restore()}
 // una persona, para ver el tamaño
 {const u=D[0]+44,v=pl(88)-.8,h=1.7*s;x.fillStyle=b;x.beginPath();x.arc(u,v-h+1.1,1.15,0,7);x.fill();ln([[u,v-h+2.4],[u,v-h*.44]],1.9);ln([[u,v-h*.44],[u-1,v]],1.0);ln([[u,v-h*.44],[u+1,v]],1.0);ln([[u-.2,v-h+3],[u-2.4,v-h*.52]],.7);ln([[u+.2,v-h+3],[u+2.2,v-h*.5]],.7)}
 x.restore();x.strokeStyle=b;x.lineWidth=1.5;x.beginPath();x.arc(...D,r,0,7);x.stroke();
 // de la torre al detalle
 {const a=Math.atan2(D[1]-pb[1],D[0]-pb[0]),q=Math.hypot(D[1]-pb[1],D[0]-pb[0]),g=Math.acos((r-3)/q);for(const f of[-1,1]){const t=a+Math.PI-f*g;ln([[pb[0]+3*Math.cos(t),pb[1]+3*Math.sin(t)],[D[0]+r*Math.cos(t),D[1]+r*Math.sin(t)]],.55,'rgba(238,243,247,.75)')}x.fillStyle=o;x.beginPath();x.arc(...pb,2.1,0,7);x.fill();x.strokeStyle=b;x.lineWidth=.7;x.beginPath();x.arc(...pb,3.2,0,7);x.stroke()}
 tx(T('planta 92','floor 92'),D[0],pl(92)-4,8.6,b);tx(T('planta 87','floor 87'),D[0],pl(87)+9,8.6,b);
 tx(T('660 toneladas','660 tonnes'),D[0],284,25,o);tx(T('la torre lo mueve,','the tower moves it,'),D[0],311,15.5);tx(T('y él se lleva la energía','and it takes the energy away'),D[0],330,15.5,b,'center',156);
 tx('Taipei 101',X0,379,17,b);tx('508 m',X0,398,14,'#b9cbdc')}
