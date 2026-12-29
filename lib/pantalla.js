/* Botón de pantalla completa de las simulaciones, debajo de «Vista inicial». El profesor, 29 dic 2026: «un botón minimalista, como un cuadrado, el típico símbolo de toda pantalla que tiene el navegador; al darle, que se ponga el cuadro de simulación a toda pantalla, y cuando esté a toda pantalla, que aparezca con una cruz y, si le volvemos a dar, volvemos a la pantalla que teníamos».
   La caja de la simulación (la escena, con sus botones, sus mandos y sus recuadros) ocupa la pantalla entera, y al salir la cabecera, la guía y la ficha están como estaban. También se sale con Esc o con el botón de atrás del teléfono. Donde el navegador no deja (iPhone), la caja ocupa toda la página, y de «atrás» se encarga navjs, al final de la plantilla.
   En el móvil tumbado no sale, porque ahí la página ya se pone sola a pantalla completa (fsjs, también al final de la plantilla).
   Lo que una práctica pone arriba a la izquierda (las lecturas en columna, el «Cerrar» de lo que se mide en la propia escena, el aviso de la ayuda) empieza debajo del botón: --pcy es la altura a la que queda libre. El encuadre la tiene en cuenta porque deskLayout() llama a pcSitio() antes de calcularlo.
   Es uno para todas. Cada página lo carga con una línea en su <head>, detrás de la de lib/ficha.js:  <script src="lib/pantalla.js"></script>
   Este es el original (rama taller, af/common/pantalla.js); el de la web, lib/pantalla.js, es una copia tal cual. */
(function(){
var D=document,H=D.documentElement,B,C,V,b,on=false,P=null,T=0,an=0,al=0,TUM='(orientation:landscape) and (max-height:520px)';
var st=D.createElement('style');st.textContent=
 'html body .pcb.pcb.fbtn{position:absolute;left:0;top:calc(100% + 6px);width:30px;height:30px;min-width:0;min-height:0;margin:0;padding:0;display:flex;align-items:center;justify-content:center;border-radius:8px;pointer-events:auto}'
+'.pcb svg{width:17px;height:17px;display:block;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
// en el móvil, algo más de sitio para el dedo, sin quitárselo a los botones de encima
+'@media (pointer:coarse){.pcb::after{content:"";position:absolute;inset:-3px -9px -9px -8px}}'
+'@media '+TUM+'{html body .pcb.pcb.fbtn{display:none}}'
+'@media not all and '+TUM+'{.left>.card{--pcy:84px}'
+'html body:not(#_) .left>.card .pin.lect:is(.col,.vsi,.vis){top:var(--pcy)}'
+'html body .left>.card .calov.esc{top:calc(var(--pcy) - 2px)}'
+'html body .left>.card .ayi{left:46px;top:calc(var(--pcy) - 41px);max-width:calc(100% - 56px)}'
// a pantalla completa, la caja se pone encima de toda la página. La cabecera, la guía y la ficha no se ven, pero siguen en su sitio, con su tamaño y por donde iban: así, al salir, todo está igual
+'body.pcom>header,body.pcom .side{visibility:hidden!important}body.pcom main>.side{grid-column:2}body.pcom main>.left{position:fixed;inset:0;z-index:10;background:var(--paper)}body.pcom .left>.card{border:0!important}body.pcom .left>.card,body.pcom .left>.card>.sim3{border-radius:0!important;box-shadow:none!important}}'
+'@media (max-width:820px) and (orientation:portrait){.left>.card{--pcy:78px}body.pcom .left>.mctl{padding-left:10px!important;padding-right:10px!important;padding-bottom:8px!important}}';
D.head.appendChild(st);
var fs=function(){return D.fullscreenElement||D.webkitFullscreenElement},en=function(){return H.lang==='en'};
function pinta(){
 var t=on?en()?'Exit full screen (Esc)':'Salir de la pantalla completa (Esc)':en()?'Full screen':'Pantalla completa';
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(on?'M6 6l12 12M18 6L6 18':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')+'"/></svg>';b.title=t;b.setAttribute('aria-label',t)}
// la altura libre debajo del botón, con los botones de arriba en una fila o en varias
function sitio(){if(!b||!b.offsetWidth)return;var y=Math.round(b.getBoundingClientRect().bottom-C.getBoundingClientRect().top-C.clientTop+(matchMedia('(max-width:820px)').matches?8:10))+'px';if(C.style.getPropertyValue('--pcy')!==y)C.style.setProperty('--pcy',y)}
window.pcSitio=sitio;
// s: sin la pantalla completa del navegador; la clase «pcs» avisa a navjs de que «atrás» tiene que volver a la página
function pon(v,s){if(v&&s&&!fs())B.classList.add('pcs');if(on===v)return;on=v;an=innerWidth;al=innerHeight;if(!v)B.classList.remove('pcs');B.classList.toggle('pcom',v);pinta();sitio();dispatchEvent(new Event('resize'))}
// la página cambia de forma en cuanto el navegador cambia la ventana (o le da la pantalla, lo que llegue antes), para que la escena no salte dos veces; si no la da, enseguida
function ya(){if(P===null)return;var v=P;P=null;clearTimeout(T);pon(v)}
function sola(){if(P!==null){var v=P;P=null;clearTimeout(T);pon(v,1)}else if(on)pon(true,1)}
function cambia(){
 var v=P===null?!on:!P,r=v?H.requestFullscreen||H.webkitRequestFullscreen:D.exitFullscreen||D.webkitExitFullscreen,p;P=v;clearTimeout(T);
 if(!r||v===!!fs()||v&&D.fullscreenEnabled===false){sola();return}
 T=setTimeout(sola,v?2500:700);try{p=v?r.call(H,{navigationUI:'hide'}):r.call(D);if(p&&p.catch)p.catch(v?sola:ya)}catch(e){v?sola():ya()}}
// al salir, espera a que la ventana tenga otra vez su tamaño (an × al: el de la pantalla completa), para que el montaje no se encuadre antes en una que no es la suya
function hecho(){
 if(fs()){if(P!==null)ya();B.classList.remove('pcs');return}
 if(!on){P=null;clearTimeout(T);return}
 P=false;clearTimeout(T);if(innerWidth!==an||innerHeight!==al)ya();else T=setTimeout(ya,300)}
function listo(){
 if(b)return;B=D.body;V=D.getElementById('vwBtn');C=V&&V.closest('.left>.card');var c=V&&V.closest('.ctls');if(!C||!c)return;
 b=D.createElement('button');b.type='button';b.className='fbtn pcb';b.onclick=cambia;pinta();c.insertBefore(b,c.lastElementChild);sitio();
 D.addEventListener('fullscreenchange',hecho);D.addEventListener('webkitfullscreenchange',hecho);D.addEventListener('webkitfullscreenerror',function(){if(P)sola()});
 D.addEventListener('keydown',function(e){if(e.key==='Escape'&&on&&!fs()&&!e.defaultPrevented)pon(false)});
 new MutationObserver(pinta).observe(H,{attributes:true,attributeFilter:['lang']});
 if(window.ResizeObserver)new ResizeObserver(sitio).observe(c);addEventListener('resize',function(){if(P!==null){ya();return}if(on){an=Math.max(an,innerWidth);al=Math.max(al,innerHeight)}sitio()})}
if(D.readyState!=='loading')listo();else D.addEventListener('DOMContentLoaded',listo)
})();
