/* ================= el altavoz, al primer toque ================= */
// Lo de met_voz.js, para las prácticas con el sonido de mec_son.js. El navegador no deja sonar una página hasta que se toca algo en ella. Hasta entonces el altavoz sale tachado, que es la verdad, y el primer toque en cualquier sitio lo pone en marcha; también si es en el propio altavoz: antes lo encendía y lo apagaba a la vez, y había que pulsarlo dos veces. Va detrás de SNM.ini()
{let antes=false,t0=0;const b=$('#sndBtn'),vivo=()=>{const t=SNM.t,v=t>0;t0=t;return v},
 ui=()=>{if(!b)return;const m=SNM.mudo||!vivo();b.classList.toggle('mudo',m);b.setAttribute('aria-pressed',!m);b.title=m?'Activar el sonido':'Quitar el sonido';b.setAttribute('aria-label',b.title)};
 for(const e of['pointerdown','keydown'])addEventListener(e,()=>{antes=vivo();setTimeout(ui,150)},{capture:true,passive:true});
 if(b)b.onclick=()=>{if(!SNM.mudo&&!antes){antes=true;SNM.abre()}else SNM.calla(!SNM.mudo);setTimeout(ui,120)};
 setTimeout(()=>{if(!SNM.mudo&&!document.hidden)SNM.abre();setTimeout(ui,200)},60);ui()}
