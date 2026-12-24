/* ================= el sonido, desde que se abre la práctica ================= */
// El navegador no deja sonar una página hasta que se toca algo en ella, salvo si se llega desde otra de la misma web en la que ya se ha pulsado. Por eso se intenta al abrir. Si no deja, el altavoz sale tachado, que es la verdad, y el primer toque en cualquier sitio lo pone en marcha; también si ese toque es en el propio altavoz: antes lo encendía y lo apagaba a la vez, y había que pulsarlo dos veces
{let antes=false;const suena=()=>!!(SON.ctx&&SON.ctx.state==='running'),ui0=SON.ui,pon0=SON.pon;
 SON.ui=()=>{ui0();const b=$('#sndBtn');if(!b||SON.mudo||suena())return;b.classList.add('mudo');b.setAttribute('aria-pressed','false');b.title='Activar el sonido';b.setAttribute('aria-label',b.title)};
 for(const e of['pointerdown','keydown'])addEventListener(e,()=>{antes=suena()},{capture:true,passive:true}); // cómo estaba justo antes del toque
 SON.pon=m=>{if(m&&!SON.mudo&&!antes){antes=true;SON.abre();setTimeout(SON.ui,60);return}pon0(m)};
 const abre0=SON.abre;SON.abre=()=>{const n=!SON.ctx;abre0();if(n&&SON.ctx)SON.ctx.onstatechange=()=>SON.ui()};
 // si la ventana está a la vista, se intenta enseguida
 setTimeout(()=>{if(!SON.mudo&&!document.hidden)SON.abre();SON.ui()},60)}
