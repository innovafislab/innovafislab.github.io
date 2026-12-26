/* ================= esquema del montaje, impreso en la hoja de la mesa (emo_esq.js) ================= */
// La hoja de cinc, vista desde el lado en que está soldada: la corriente la recorre hacia la derecha y el campo entra en el papel
ESQ=x=>{const q=dibE(x),T=CHO.k;q.titulo();
 // corriente de la placa: rojo a la ida, azul a la vuelta
 q.cab('r',[20,67],[20,60],[34,60]);q.cab('r',[50,60],[66,60]);q.cab('b',[126,60],[136,60],[136,98.5],[20,98.5],[20,85]);
 // de los bordes de la hoja al amplificador, y de él al polímetro
 q.cab('r',[96,46],[96,32],[151,32],[151,45]);q.cab('b',[96,93],[151,93],[151,80]);q.cab('r',[172,51],[194,51],[194,54]);q.cab('b',[172,74],[194,74],[194,71]);
 // la hoja, con sus contactos: uno arriba y dos abajo, con el potenciómetro entre ellos
 q.rec(66,46,60,28,0,'#dfe3e6',T,1.2);for(const a of[78,96,114])for(const b of[52.6,68.2])q.aspa(a,b);q.fl('#b3420c',1.6,73,60.4,92,60.4,5);q.le([['I']],98,63.8,11.5,'c','#b3420c');q.le([['B']],113.5,64,11.5,'c',CHO.B);
 q.ln(T,1.4,[90,74],[90,82.6],[92,82.6]);q.ln(T,1.4,[102,74],[102,82.6],[100,82.6]);q.rec(91,80,10,5.2,0,'#fdfdfb');q.fl(CHO.b,1.8,96,93,96,85.4,4.6);for(const [a,b] of[[96,46],[90,74],[102,74],[66,60],[126,60]])q.dot(a,b,T,1.6);
 q.fue(20,76,9,'cc');q.med(42,60,8,[['A',0,1]],'#d9622b');q.tt(LNG.t(['fuente','de la placa'],['source of','the plate']),32,75,'left');q.tt(LNG.t('hoja de cinc','zinc sheet'),99,43.2,'left',6.4);q.tt(LNG.t('compensación','compensation'),85.5,92.6,'right');
 // teslámetro, con su sonda junto a la hoja
 q.ln(T,1.5,[59,32],[74,32],[74,44]);q.rec(72.4,43.4,3.2,10,.8,'#33363b',T,.4);q.rec(10,25.5,49,13,2,'#f4f4f0');q.tt(LNG.t('teslámetro','teslameter'),34.5,34.8);
 q.rec(143,45,29,35,2,'#f4f4f0');q.le([['× 10',0,1,'5']],157.5,66,11,'c');q.tt(LNG.t('amplificador','amplifier'),155,41.6,'left');q.med(194,62.5,8.6,[['V',0,1]],'#2b6cb8');q.le([['U']],179,66.4,11.5,'c');
 // el electroimán: dos bobinas en serie
 q.cab('y',[20,116],[20,110.5],[58,110.5]);q.cab('y',[82,110.5],[96,110.5]);q.cab('k',[120,110.5],[128,110.5],[128,141],[20,141],[20,134]);q.boh(58,82,110.5,4,1);q.boh(96,120,110.5,4,1);for(const y of[117,119.6])q.ln(T,1.2,[54,y],[124,y]);q.fue(20,125,9,'cc');
 q.tt(LNG.t('fuente de las bobinas','source of the coils'),34,132,'left');{const e=q.tt(LNG.t(['las dos bobinas del','electroimán, en serie,','crean el campo'],['the electromagnet:','two coils in series','that create the field']),135,115,'left');q.le([['B']],e,131.4,10,0,CHO.B)}};
LNG.cambio.push(()=>{HOJA.pinta();invalidate()});if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(f=>document.fonts.load(f,'IBUAV×105'))).then(()=>{HOJA.pinta();invalidate()}).catch(()=>{});
