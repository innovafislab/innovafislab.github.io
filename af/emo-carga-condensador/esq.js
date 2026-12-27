/* ================= esquema del montaje, impreso en la hoja de la mesa (emo_esq.js) ================= */
// En el mismo orden que en la mesa: a la izquierda, la fuente y el conmutador; abajo, las resistencias; a la derecha, el polímetro, y arriba, el condensador
ESQ=x=>{const q=dibE(x),T=CHO.k,p=S.part,yt=30,yb=97,xf=27,xa=50,xb=78,xc=64,xd=172;q.titulo();
 // en rojo, de la fuente al contacto a y, por las resistencias, al polímetro; en azul, del polímetro al condensador y a la fuente, y del contacto b a la fuente
 q.cab('r',[xf,60],[xf,72],[xa,72]);q.cab('r',[xc,86],[xc,yb],[96,yb]);q.cab('r',[132,yb],[xd,yb],[xd,72]);q.cab('b',[xd,54],[xd,yt],[125.5,yt]);q.cab('b',[119.5,yt],[xf,yt],[xf,41]);q.cab('b',[xb,yt],[xb,72]);q.dot(xb,yt);
 // fuente, con el polo positivo abajo, como sale de ella el cable rojo
 x.fillStyle='#fdfdfb';x.beginPath();x.arc(xf,50.5,9.5,0,7);x.fill();x.strokeStyle=T;x.lineWidth=1.5;x.stroke();q.ln(T,1.4,[xf-2.5,55],[xf+2.5,55]);q.ln(T,1.4,[xf,52.5],[xf,57.5]);q.ln(T,1.4,[xf-2.5,46],[xf+2.5,46]);q.le([['ε']],xf+13,51.5,14);q.tt(LNG.t('fuente','source'),xf+13,60,'left',6.4);
 // conmutador: a, carga; b, descarga
 q.ln(T,2.4,[xc,86],[xa+1.6,73.4]);for(const [a,b] of[[xa,72],[xb,72],[xc,86]])q.dot(a,b,T,2.3);q.tt('a',xa-4.5,81.5,'center',8,700);q.tt('b',xb+6.5,74.6,'center',8,700);
 q.tt(LNG.t(['a: carga','b: descarga'],['a: charging','b: discharging']),13,93,'left',6.4);
 // resistencias, polímetro y condensador
 q.rec(96,yb-6,36,12,0,'#fdfdfb');q.le([['R']],114,yb-9.5,13,'c');q.med(xd,63,9.5,[['A',0,1]],'#1f7f3c');q.tt(LNG.t(['polímetro','(µA)'],['multimeter','(µA)']),xd-13,62,'right',6.4);
 q.ln(T,2.1,[125.5,yt-8.5],[125.5,yt+8.5]);q.ln(T,2.1,[119.5,yt-8.5],[119.5,yt+8.5]);q.le([['C']],122.5,yt+20,13,'c');
 // la carga: la corriente disminuye
 {const a=24,b=141,W=82,H=22,R=22;q.fl(T,1,a,b,a+W+7,b,3.4);q.fl(T,1,a,b,a,b-H-6,3.4);x.strokeStyle=CHO.r;x.lineWidth=1.7;x.beginPath();for(let i=0;i<=80;i++){const u=i/80*W;x[i?'lineTo':'moveTo'](a+u,b-H*Math.exp(-u/R))}x.stroke();q.le([['I']],a-4,b-H+1,11,'r');q.le([['t']],a+W+10,b+2.5,11);q.tt(LNG.t('corriente de carga','charging current'),a+31,b-13,'left',6.4)}
 // lo que cambia en cada parte
 const V=[[['C']],[['R']],[['ε']]][p],e=q.tt(LNG.t('Parte ','Part ')+['I','II','III'][p]+LNG.t(': cambia',': changing'),131,122,'left',7.6,700);q.le(V,e+.6,122.2,11.5,0,'#b3420c');q.tt([LNG.t('4,7 µF, 32 µF y 64 µF','4.7, 32 and 64 µF'),LNG.t('1, 2, 3 y 4 MΩ','1, 2, 3 and 4 MΩ'),LNG.t('10, 8, 6 y 4 V','10, 8, 6 and 4 V')][p],131,132.5,'left',6.9)};
LNG.cambio.push(()=>{HOJA.pinta();invalidate()});if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(f=>document.fonts.load(f,'CRIAtε'))).then(()=>{HOJA.pinta();invalidate()}).catch(()=>{});
