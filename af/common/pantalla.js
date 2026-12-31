/* Botón de pantalla completa de las simulaciones, debajo de «Vista inicial». El profesor, 29 dic 2026: «un botón minimalista, como un cuadrado, el típico símbolo de toda pantalla que tiene el navegador; al darle, que se ponga el cuadro de simulación a toda pantalla, y cuando esté a toda pantalla, que aparezca con una cruz y, si le volvemos a dar, volvemos a la pantalla que teníamos».
   La caja de la simulación (la escena, con sus botones, sus mandos y sus recuadros) ocupa la pantalla entera, y al salir la cabecera, la guía y la ficha están como estaban. También se sale con Esc o con el botón de atrás del teléfono. Donde el navegador no deja (iPhone), la caja ocupa toda la página, y de «atrás» se encarga navjs, al final de la plantilla.
   A pantalla completa quedan, en la esquina de arriba a la derecha, dos símbolos del tamaño de la cruz: el de Word (la ficha) y el de la guía. El profesor, el mismo día: «por si el alumno quiere poner a toda pantalla, pero en algún momento quiere revisar la guía o la ficha, que le pueda dar al botón y se le muestre ahí en el lateral derecho, como siempre»; y nada más: «no quiero arriba títulos ni más historias […] coger la pantalla completa que tenemos ahora, que está bien hecha, y simplemente añadir esos dos símbolos […] porque si no se pierde inmersión». Se entra con el panel cerrado; al pulsar uno, el panel sale a la derecha, con el ancho de siempre, y la simulación se queda con el resto (en el móvil, encima, como la guía de siempre). El que se está viendo va en azul, y al pulsarlo otra vez se cierra. Los dos pulsan los de la cabecera, que sigue debajo: de lo que hay dentro del panel se encarga lib/ficha.js, igual que fuera.
   En el móvil tumbado no sale, porque ahí la página ya se pone sola a pantalla completa (fsjs, también al final de la plantilla).
   En pantalla grande, los mandos, si van arriba, bajan 38 px para dejarles la esquina. Lo que una práctica pone ahí les hace sitio con dos variables que solo valen algo a pantalla completa: --pdm, lo que han bajado los mandos, para lo que va debajo de ellos (top:calc(110px + var(--pdm,0px))), y --pdy, en el móvil, la altura libre debajo de los símbolos (top:max(50px,var(--pdy,0px))). El encuadre los esquiva como al de la pantalla completa: por eso su caja lleva también la clase «pcb» (el primero de la página es siempre la cruz).
   Lo que una práctica pone arriba a la izquierda (las lecturas en columna, el «Cerrar» de lo que se mide en la propia escena, el aviso de la ayuda) empieza debajo del botón: --pcy es la altura a la que queda libre. El encuadre la tiene en cuenta porque deskLayout() llama a pcSitio() antes de calcularlo.
   También pone la altura de la página en el móvil (--alto). El profesor, 31 dic 2026: «cuando yo giro el móvil y lo pongo en horizontal, muchos montajes aparecen cortados […] Es un fallo muy grave». A pantalla completa, Chrome de Android sigue contando en 100dvh la barra de direcciones, que ya no está (56 puntos de más): la página salía más alta que la pantalla y lo de abajo quedaba fuera. En un ordenador, o en un navegador de pruebas, no pasa, porque no tienen esa barra. La que vale es la menor de las que dice el navegador: 100svh, innerHeight y visualViewport.
   Es uno para todas. Cada página lo carga con una línea en su <head>, detrás de la de lib/ficha.js:  <script src="lib/pantalla.js"></script>
   Este es el original (rama taller, af/common/pantalla.js); el de la web, lib/pantalla.js, es una copia tal cual. */
(function(){
var D=document,H=D.documentElement,B,C,V,b,on=false,P=null,T=0,an=0,al=0,TUM='(orientation:landscape) and (max-height:520px)',PEQ='(max-width:820px),(max-height:520px)';
var cd,bf,bg,A,MOV='(max-width:820px) and (min-height:521px),(max-width:820px) and (orientation:portrait)',ESC='(min-width:821px) and (min-height:521px)'; // la ficha y la guía: su caja, sus dos símbolos y cómo estaba el panel al entrar; el móvil (sin contar el tumbado) y la pantalla grande
var st=D.createElement('style');st.textContent=
 // la altura de verdad de la pantalla: con html body:not(#_):not(#_) gana a la de la plantilla (100dvh), de pie y tumbado
 '@media '+PEQ+'{html body:not(#_):not(#_){height:var(--alto,100vh)}}@supports (height:100svh){@media '+PEQ+'{html body:not(#_):not(#_){height:min(100svh,var(--alto,100svh))}}}'
+'@media '+PEQ+'{html body.pcom:not(#_) main>.left{bottom:auto;height:var(--alto,100%)}}'
// los mandos, con el móvil tumbado, cuando no caben todos en su columna (--mk, en cabe())
+'@media '+TUM+'{html body:not(#_):not(#_) .mctl.mk-enc{width:var(--mw)!important;height:var(--mh)!important;min-width:0!important;max-width:none!important;max-height:none!important;transform:translate(var(--mx,0px),var(--my,0px)) scale(var(--mk));transform-origin:0 0}}'
+'html body .pcb.pcb.fbtn{position:absolute;left:0;top:calc(100% + 6px);width:30px;height:30px;min-width:0;min-height:0;margin:0;padding:0;display:flex;align-items:center;justify-content:center;border-radius:8px;pointer-events:auto}'
+'.pcb.fbtn svg{width:17px;height:17px;display:block;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
// en el móvil, algo más de sitio para el dedo, sin quitárselo a los botones de encima
+'@media (pointer:coarse){.pcb.fbtn::after{content:"";position:absolute;inset:-3px -9px -9px -8px}}'
+'@media '+TUM+'{html body .pcb.pcb.fbtn{display:none}}'
+'@media not all and '+TUM+'{.left>.card{--pcy:84px}'
+'html body:not(#_) .left>.card .pin.lect:is(.col,.vsi,.vis){top:var(--pcy)}'
+'html body .left>.card .calov.esc{top:calc(var(--pcy) - 2px)}'
+'html body .left>.card .ayi{left:46px;top:calc(var(--pcy) - 41px);max-width:calc(100% - 56px)}'
// a pantalla completa, la caja se pone encima de toda la página. La cabecera, la guía y la ficha no se ven, pero siguen en su sitio, con su tamaño y por donde iban: así, al salir, todo está igual
+'body.pcom>header{visibility:hidden!important}body.pcom main>.side{grid-column:2}body.pcom main>.left{position:fixed;inset:0;z-index:10;background:var(--paper)}body.pcom .left>.card{border:0!important}body.pcom .left>.card,body.pcom .left>.card>.sim3,body.pcom .left>.card>.sim3>canvas{border-radius:0!important;box-shadow:none!important}}'
+'@media (max-width:820px) and (orientation:portrait){.left>.card{--pcy:78px}body.pcom .left>.mctl{padding-left:10px!important;padding-right:10px!important;padding-bottom:8px!important}}'
// los símbolos de la ficha y de la guía, arriba a la derecha, como la cruz; en azul, el de lo que se está viendo
+'.pcd{display:none}'
+'@media not all and '+TUM+'{body.pcom .pcd{display:flex;gap:6px;position:absolute;top:0;right:2px;z-index:3;pointer-events:none}'
+'html body .pcd.pcd>.fbtn{position:relative;width:30px;height:30px;min-width:0;min-height:0;margin:0;padding:0!important;display:flex;align-items:center;justify-content:center;border-radius:8px;pointer-events:auto}.pcd svg{width:18px;height:18px;flex:none;display:block}.pcg svg{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round}'
+'html body:not(#_):not(#_) .pcd>.fbtn[aria-pressed=true]{background:#1d5fa8!important;border-color:#1d5fa8!important;color:#fff!important}.pcd [aria-pressed=true] .fr{fill:#fff}.pcd [aria-pressed=true] .fw{fill:#1d5fa8}'
+'html.dk body:not(#_):not(#_) .pcd>.fbtn[aria-pressed=true]{background:#6ea6e8!important;border-color:#6ea6e8!important;color:#0b1622!important}html.dk .pcd .fr{fill:#3f74bf}html.dk .pcd [aria-pressed=true] .fr{fill:#0b1622}html.dk .pcd [aria-pressed=true] .fw{fill:#6ea6e8}'
// con una ventana de medida abierta (la clase «meas»), que esconde los demás botones, estos dos siguen: su título y su «Cerrar» les dejan sitio
+'body.pcom .left>.card.meas>.ctls{z-index:31}body.pcom .card.meas .pcd{visibility:visible}}'
// en pantalla grande: con el panel cerrado, lo que va en esa esquina empieza debajo de ellos; con el panel abierto, la simulación le deja su ancho, y los símbolos siguen en su sitio, encima del panel: en la barra de la ficha, o en una franja sobre la guía
+'@media '+ESC+'{body.pcom{--pcw:clamp(340px,30vw,560px)}body.pcom:not(.pcl) .side{visibility:hidden!important}'
+'body.pcom:not(.pcl) .left{--pdm:38px}body.pcom:not(.pcl) .left>.mctl{margin-top:38px}html body.pcom:not(.pcl) .left>.card .pin.lect.vds{top:46px}'
+'html body.pcom:not(.pcl):not(#_) .zmw .ch{padding-right:max(var(--zrp,0px),78px)}'
+'html body.pcom.pcl main>.left{right:var(--pcw)}html body.pcom.pcl .pcd{position:fixed;top:8px;right:10px}html body.pcom.pcl:not(.verficha) .pcd::before{content:"";position:fixed;z-index:-1;top:0;right:0;width:var(--pcw);height:46px;box-sizing:border-box;background:var(--bg,#fff);border-left:1px solid var(--line,#e2e6eb)}'
+'html body.pcom.pcl:not(#_) main>.side{position:fixed;z-index:9;top:46px;right:0;bottom:0;width:var(--pcw);height:auto;max-height:none;margin:0;box-sizing:border-box;border:0;border-left:1px solid var(--line,#e2e6eb);border-radius:0;box-shadow:none}'
+'html body.pcom.pcl:not(#_) main>.fipan{top:0}html body.pcom.pcl .fibar{min-height:46px;padding-right:86px}}'
// en el móvil, a la derecha de la cruz; la guía y la ficha se abren encima, como fuera, debajo de los botones, que se quedan donde están, sobre el color del panel
+'@media '+MOV+'{body.pcom .pcd{top:calc(100% + 6px);right:0}.pcd>.fbtn::after{content:"";position:absolute;inset:-3px -3px -9px}'
+'html body.pcom .left>.card .ayi{max-width:calc(100% - 130px)}body.pcom .left>.card{--pdy:var(--pcy)}html body.pcom:not(#_) .left>.card .pin.lect:is(.vsd,.vcs,.vds){top:var(--pcy)}'
+'html body.pcom:not(#_) .zmw .ch{min-height:calc(var(--pcy) - 12px);align-items:flex-start;align-content:flex-start}html body.pcom:not(#_) .zmw .ch h3{padding-top:6px}'
+'body.pcom.guide .left>.card>.ctls{z-index:60}body.pcom.guide .left>.card>.ctls::before{content:"";position:fixed;z-index:-1;left:0;top:0;right:0;height:var(--pch,80px);background:var(--bg,#fff);pointer-events:auto}html body.pcom.guide:not(#_) .side{top:var(--pch,80px)}}';
D.head.appendChild(st);
// La altura visible, la menor de las que da el navegador. Al girar el móvil o al entrar y salir de la pantalla completa llega en varios pasos: se vuelve a mirar un rato. Con el teclado abierto o la página ampliada con los dedos, lo que se ve es solo un trozo: no se toca. Si cambia, se avisa con un «resize», para que la escena se encuadre en la suya
var ALT=0,ALV=[];
function alto(){if(!matchMedia(PEQ).matches)return;var v=window.visualViewport,h=innerHeight,e=D.activeElement;if(e&&(e.isContentEditable||/^(textarea|select)$/i.test(e.tagName)||/^input$/i.test(e.tagName)&&!/^(range|checkbox|radio|button)$/.test(e.type)))return;
 if(v){if(v.scale>1.02)return;h=Math.min(h,v.height)}h=Math.floor(h*10)/10;if(h<120||Math.abs(h-ALT)<.5)return;var p=ALT;ALT=h;H.style.setProperty('--alto',h+'px');if(p&&D.body)dispatchEvent(new Event('resize'))}
function altos(){alto();ALV.forEach(clearTimeout);ALV=[60,200,450,900,1600].map(function(t){return setTimeout(alto,t)})}
alto();addEventListener('resize',alto);['orientationchange','pageshow','load'].forEach(function(n){addEventListener(n,altos)});['fullscreenchange','webkitfullscreenchange'].forEach(function(n){D.addEventListener(n,altos)});if(window.visualViewport)visualViewport.addEventListener('resize',alto);if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',altos);
// Con el móvil tumbado, los mandos van en una columna estrecha, y en una pantalla muy baja (con las barras del navegador a la vista, o un iPhone) los últimos quedaban fuera. Si no caben, se encogen lo justo para que se vean todos. Se vuelve a mirar cuando cambia de tamaño la columna o una de sus filas (al cambiar de parte, por ejemplo)
var MK=0,MKR=null,MKN=0;
function cabe(){var m=q('.left>.mctl');if(!m)return;var s=m.style,R,W,h,k=function(n,v){v==null?s.removeProperty(n):s.setProperty(n,v)},cab=function(){return m.scrollHeight<=m.clientHeight+1},
 pon=function(c){var e=c<1,r;m.classList.toggle('mk-enc',e);k('--mk',e?c:null);k('--mw',e?W/c+'px':null);k('--mh',e?h/c+'px':null);k('--mx');k('--my');if(e){r=m.getBoundingClientRect();k('--mx',R.left-r.left+'px');k('--my',R.top-r.top+'px')}};
 if(!matchMedia(TUM).matches){if(MK){pon(1);MK=0}return}
 pon(1);if(m.clientHeight<60||cab()){MK=0;return}R=m.getBoundingClientRect();W=R.width;h=R.height;
 var a=.62,b=1,i,c;for(i=0;i<6;i++){c=Math.round((a+b)*500)/1000;pon(c);if(cab())a=c;else b=c}pon(a);MK=a}
function mandos(){var m=q('.left>.mctl');if(!m||MKR||!window.ResizeObserver)return;var ob=function(){MKR.disconnect();MKR.observe(m);[].forEach.call(m.children,function(e){MKR.observe(e)})};MKR=new ResizeObserver(function(){cancelAnimationFrame(MKN);MKN=requestAnimationFrame(cabe)});ob();new MutationObserver(ob).observe(m,{childList:true});var u=0;addEventListener('resize',function(){clearTimeout(u);u=setTimeout(cabe,250)})}
var fs=function(){return D.fullscreenElement||D.webkitFullscreenElement},en=function(){return H.lang==='en'},q=function(s){return D.querySelector(s)},movil=function(){return matchMedia('(max-width:820px),(max-height:520px)').matches};
function pinta(){
 var t=on?en()?'Exit full screen (Esc)':'Salir de la pantalla completa (Esc)':en()?'Full screen':'Pantalla completa';
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(on?'M6 6l12 12M18 6L6 18':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')+'"/></svg>';b.title=t;b.setAttribute('aria-label',t);rotula()}
// la altura libre debajo del botón, con los botones de arriba en una fila o en varias; y, en el móvil, dónde empieza la guía a pantalla completa
function sitio(){if(!b||!b.offsetWidth)return;var y=Math.round(b.getBoundingClientRect().bottom-C.getBoundingClientRect().top-C.clientTop+(matchMedia('(max-width:820px)').matches?8:10))+'px';if(C.style.getPropertyValue('--pcy')!==y)C.style.setProperty('--pcy',y);if(!on)return;B.style.setProperty('--pch',Math.round(b.getBoundingClientRect().bottom+7)+'px')}
window.pcSitio=sitio;

/* ---------- la ficha y la guía, a pantalla completa ---------- */
var F=function(){return q('#fibt')},G=function(){return q('#gbtn')},ficha=function(){return B.classList.contains('verficha')},oculta=function(){return B.classList.contains('noside')},
 abierto=function(){return B.classList.contains(movil()?'guide':'pcl')};
// el de la ficha lleva el símbolo que tiene en la cabecera: el de Word o el de un PDF
var GUI='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><path d="M12 11.2v5.6M12 7.4v.1"/></svg>';
function rotula(){if(!cd)return;var f=F(),v=on&&abierto(),x=function(e,h,t,a){if(e._h!==h){e._h=h;e.innerHTML=h}if(e.title!==t){e.title=t;e.setAttribute('aria-label',t)}a=a?'true':'false';if(e.getAttribute('aria-pressed')!==a)e.setAttribute('aria-pressed',a)},g=f&&f.querySelector('svg');
 bf.style.display=g?'':'none';if(g)x(bf,g.outerHTML,f.textContent.trim(),v&&ficha());
 x(bg,GUI,en()?'Quick guide':'Guía rápida',v&&!ficha())}
function lado(v){B.classList.toggle('pcl',v);rotula();sitio();dispatchEvent(new Event('resize'))}
function ver(f){ // f: la ficha; si no, la guía. Si es lo que se está viendo, se cierra
 var a=abierto(),x=ficha();
 if(movil()){if(f)F().click();else{if(x)F().click();G().click()}rotula();return}
 if(a&&x===f){lado(false);return}
 if(f){if(!x)F().click()}else{if(x)G().click();if(oculta())G().click()}
 lado(true)}
// al salir, con el panel cerrado queda lo que había al entrar; con el panel abierto, lo que se estaba viendo. En el móvil se vuelve siempre al experimento
function vuelve(){
 if(movil()){if(abierto())(ficha()?F():G()).click()}
 else if(A&&!B.classList.contains('pcl')){if(F()&&ficha()!==A.f)F().click();if(oculta()!==A.n)G().click()}
 A=null;B.classList.remove('pcl')}

// s: sin la pantalla completa del navegador; la clase «pcs» avisa a navjs de que «atrás» tiene que volver a la página
function pon(v,s){if(v&&s&&!fs())B.classList.add('pcs');if(on===v)return;on=v;an=innerWidth;al=innerHeight;if(!v)B.classList.remove('pcs');if(v)A={f:ficha(),n:oculta()};else vuelve();B.classList.toggle('pcom',v);pinta();sitio();dispatchEvent(new Event('resize'))}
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
 b=D.createElement('button');b.type='button';b.className='fbtn pcb';b.onclick=cambia;
 if(G()){cd=D.createElement('div');cd.className='pcb pcd';[bf,bg]=[true,false].map(function(f){var e=D.createElement('button');e.type='button';e.className='fbtn '+(f?'pcf':'pcg');e.onclick=function(){ver(f)};cd.appendChild(e);return e})}
 pinta();c.insertBefore(b,c.lastElementChild);if(cd)c.insertBefore(cd,c.lastElementChild);sitio();
 D.addEventListener('fullscreenchange',hecho);D.addEventListener('webkitfullscreenchange',hecho);D.addEventListener('webkitfullscreenerror',function(){if(P)sola()});
 D.addEventListener('keydown',function(e){if(e.key==='Escape'&&on&&!fs()&&!e.defaultPrevented)pon(false)});
 new MutationObserver(pinta).observe(H,{attributes:true,attributeFilter:['lang']});new MutationObserver(rotula).observe(B,{attributes:true,attributeFilter:['class']});if(F())new MutationObserver(rotula).observe(F(),{childList:true,characterData:true,subtree:true});
 if(window.ResizeObserver)new ResizeObserver(sitio).observe(c);addEventListener('resize',function(){if(P!==null){ya();return}if(on){an=Math.max(an,innerWidth);al=Math.max(al,innerHeight)}sitio()})}
var va=function(){listo();mandos()};if(D.readyState!=='loading')va();else D.addEventListener('DOMContentLoaded',va)
})();
