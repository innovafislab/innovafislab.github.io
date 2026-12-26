/* ================= esquema del montaje, impreso en la hoja de la mesa (emo_esq.js) ================= */
// Rojo y azul, el primario; amarillo y negro, lo que va al voltímetro; verde, el secundario cerrado con el amperímetro 2, solo en la parte II
ESQ=x=>{const q=dibE(x),T=CHO.k,p=S.part;q.titulo();
 q.cab('r',[22,54],[22,34],[32,34]);q.cab('r',[56,34],[66,34]);q.cab('r',[82,34],[104,34],[104,42]);q.cab('b',[104,86],[104,98],[22,98],[22,73]);
 if(p===1){q.cab('g',[132,38],[132,31],[184,31],[184,55]);q.cab('g',[184,71],[184,98],[132,98]);q.med(184,63,8.4,[['A','2',1]],'#2b9c57')}
 q.cab('y',[104,39],[88,39],[88,114]);q.cab('k',[104,98],[104,114]);q.cab('y',[132,42],[132,38],[148,38],[148,114]);q.cab('k',[132,86],[132,114]);q.dot(104,39);q.dot(104,98);if(p===1){q.dot(132,38);q.dot(132,98)}
 // reóstato, amperímetro y las dos bobinas, en el mismo núcleo
 q.rec(32,29.5,24,9,0,'#fdfdfb');q.fl(T,1.4,34,43.5,54,24.6,4.6);q.med(74,34,8.4,[['A','1',1]],'#e0a11a');q.fue(22,63.5,9.5,'ca');q.bov(104,42,86,7,1);q.bov(132,42,86,7,-1);for(const a of[115.8,120.2])q.ln(T,1.7,[a,39],[a,89]);
 q.le([['N','1']],82.5,68,13,'r');q.le([['N','2']],153.5,68,13);q.tt(LNG.t('reóstato','rheostat'),46,51.6);q.tt(LNG.t(['fuente de','alterna'],['a.c.','source']),35,61.5,'left');
 // conmutador y voltímetro
 q.cab('y',[156,118.5],[168,118.5],[168,108],[186,108],[186,113.4]);q.cab('k',[156,126.5],[168,126.5],[168,137],[186,137],[186,130.6]);q.rec(80,114,76,17,2,'#e4e6f3');q.tt(LNG.t('conmutador','switch'),118,125.2,'center',7.8,600);q.le([['V','1']],96,110,11,'c');q.le([['V','2']],140,110,11,'c');q.med(186,122,8.6,[['V',0,1]],'#2b6cb8');
 // qué cambia en cada parte
 q.tt(LNG.t('Parte ','Part ')+['I','II','III'][p],9,113,'left',7.8,700);if(p===0)q.tt(LNG.t('Secundario abierto.','Open secondary.'),9,122.5,'left');else if(p===1){const e=q.tt(LNG.t(['Secundario cerrado','con'],['Secondary closed','with']),9,122.5,'left');q.le([['A','2',1],['.',0,1]],e,130.8,9.4)}
 else{const e=q.tt(LNG.t(['Secundario abierto;','cambia'],['Open secondary;','changing']),9,122.5,'left');q.le([['N','2'],['.',0,1]],e,130.8,9.4)}};
LNG.cambio.push(()=>{HOJA.pinta();invalidate()});if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(f=>document.fonts.load(f,'NVA12'))).then(()=>{HOJA.pinta();invalidate()}).catch(()=>{});
