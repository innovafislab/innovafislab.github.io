/*dib-ini*/{
//@@FILE cua_dib.js
// El dibujo de la guía, en movimiento (af/esq/cua_zee.py). El profesor, 29 dic 2026, 00:57: «no sé si la quieres animar […] como imagen estática la que hay está bien». Primero, lo de sin campo, con lo demás apagado; el campo crece desde cero hasta el que hay en la práctica, y los niveles, los rayos y los anillos se separan con él (zeeDib); luego se sigue cada energía hasta su anillo, y al final queda el dibujo entero, que responde al imán como antes
DIBG('.zef',(s,P)=>{const I=P.l('zi'),R=P.l('zd'),A=[...s.querySelectorAll('[data-h]')].map(e=>({e,h:+e.dataset.h})),TI=2.1;
 return {T:[3,4.8,3*TI+.3,2.4],ini:[0,0],pinta(k,q,dt){const f=k===0?(dt?1-DSU(q/.7):0):k===1?DSU((q-.7)/2.9):1,d=k===0?.13+.87*(dt?1-DTR(q,0,.6):0):k===1?.13+.87*DTR(q,.1,.7):1,i=k===2?DTR(q,TI*.02,.3):0;
  for(const e of R)e.style.opacity=d.toFixed(2);for(const e of I)e.style.opacity=(k===2?1-.75*i:k===3?.25+.75*DTR(q,0,.4):1).toFixed(2);
  // lo que no es de la energía que toca, tenue
  const w=h=>{if(k!==2)return k===3?Math.max(h===2?1:.16,DTR(q,0,.4)):1;const a=h*TI,b=a+TI,v=h?DTR(q,a-.15,a+.15):1,z=h<2?1-DTR(q,b-.15,b+.15):1;return Math.max(1-i,.16+.84*Math.min(v,z))};
  for(const o of A){const v=(k===0||k===1)&&o.e.closest('.zd')===null&&o.h!==1?Math.min(1,f*3):1,x=(w(o.h)*v).toFixed(2);o.e.style.strokeOpacity=o.e.style.fillOpacity=x}
  if(ZEF!==f||k===3){ZEF=f;zeeDib()}}}});
}/*dib-fin*/
