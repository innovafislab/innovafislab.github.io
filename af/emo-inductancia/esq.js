/* ================= esquema del montaje, impreso en la hoja de la mesa (emo_esq.js) ================= */
// En el mismo orden que en la mesa: el osciloscopio a la izquierda y el generador a la derecha
ESQ=x=>{const q=dibE(x),T=CHO.k,p=S.part,yt=25,yb=73,m=49;q.titulo();
 // circuito que excita, en rojo; circuito que oscila, en amarillo; señal al osciloscopio, en azul
 q.cab('r',[190,m-9],[190,yt],[152,yt],[152,m-18]);q.cab('r',[190,m+9],[190,yb],[152,yb],[152,m+18]);q.cab('y',[116,m-18],[116,yt],[73,yt],[73,m-3]);q.cab('y',[116,m+18],[116,yb],[73,yb],[73,m+3]);q.cab('b',[73,yt],[28,yt],[28,m-16]);q.cab('b',[73,yb],[28,yb],[28,m+14]);q.dot(73,yt);q.dot(73,yb);
 q.fue(190,m,9.5,'cu');q.bov(152,m-18,m+18,6,-1);q.bov(116,m-18,m+18,8,1);
 for(const y of[-7,0,7])q.fl(CHO.B,1.1,142.5,m+y,125.5,m+y,3.6);q.le([['B']],134,m-11,10,'c',CHO.B);q.le([['L']],111,m+4,14,'r');
 for(const y of[-3,3])q.ln(T,2.1,[64.5,m+y],[81.5,m+y]);
 // osciloscopio
 q.rec(6,m-16,44,30,2.5,'#f4f4f0');q.rec(9.5,m-12.5,29,23,1.2,'#d6e8f6',T,.8);for(const y of[-8.5,-1,6.5])q.dot(44.4,m+y,T,1.7);
 const onda=(a,b,A,P,t,L,w)=>{x.strokeStyle=T;x.lineWidth=w;x.beginPath();x.moveTo(a-L*.07,b);for(let i=0;i<=240;i++){const u=i/240*L*.93;x.lineTo(a+u,b-A*Math.exp(-u/t)*Math.sin(2*Math.PI*u/P))}x.stroke()};onda(12.5,m-1,9,5.4,9,26,1);
 q.tt(LNG.t(['generador','500 Hz'],['generator','500 Hz']),189,81.6);q.tt(LNG.t(['bobina de','excitación'],['excitation','coil']),152,81.6);q.tt(LNG.t('solenoide','solenoid'),116,81.6);q.le([['C'],[LNG.t(' = 1,47 nF',' = 1.47 nF'),0,1]],75,82,8.6,'c');q.tt(LNG.t('osciloscopio','oscilloscope'),28,81.6);
 // lo que se ve en la pantalla: el circuito amarillo, que oscila y se amortigua
 q.rec(12,103,98,40,1.5,'#eef5fb',T,.9);onda(21,125,19,22,44,84,1.5);{const a=21+5.5+22,b=a+22,y=113.4,m=u=>125-19*Math.exp(-(u-21)/44);for(const u of[a,b])q.ln(T,.7,[u,y-2.4],[u,m(u)-1.2]);q.cota(a+.5,y,b-.5,y);q.le([['T']],(a+b)/2,y-1.8,10.5,'c')}q.tt(LNG.t('en el osciloscopio','on the oscilloscope'),106.5,139.6,'right',6)
 // el solenoide, con lo que cambia en cada parte
 {const N=[['N']],l=[['l']],r=[['r']],V=[N,l,r][p];const e=q.tt(LNG.t('Parte ','Part ')+['I','II','III'][p]+LNG.t(': cambia',': changing'),131,102.6,'left',7.6,700);q.le(V,e+.6,102.8,11.5,0,'#b3420c');
  q.rec(133,111,62,20,0,CHO.c,T,.9);x.strokeStyle='rgba(60,24,6,.50)';x.lineWidth=.55;for(let i=1;i<31;i++){x.beginPath();x.moveTo(133+2*i,111.4);x.lineTo(133+2*i,130.6);x.stroke()}for(const a of[130.4,195])q.rec(a,107,2.6,28,.6,'#c9cbca',T,.9);
  q.cota(133.4,138.4,194.6,138.4);q.le(l,164,146.8,11,'c');q.cota(201.4,111.2,201.4,121);q.ln(T,.7,[198.6,121],[204.2,121]);q.le(r,204,119,11);
  const w=q.an([['N'],[LNG.t(' vueltas',' turns'),0,1]],11)+7;q.rec(164-w/2,115.2,w,11.6,2,'#fdfdfb',T,0);q.le([['N'],[LNG.t(' vueltas',' turns'),0,1]],164,124.6,11,'c')}};
LNG.cambio.push(()=>{HOJA.pinta();invalidate()});if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(f=>document.fonts.load(f,'NLCTBlr0'))).then(()=>{HOJA.pinta();invalidate()}).catch(()=>{});
