/* La altura de verdad de la pantalla en el móvil, para las prácticas que no llevan el botón de pantalla completa (lib/pantalla.js, que ya hace esto mismo): Momento angular, Steiner y El giróscopo, de Fundamentos de Física I (IOI), y Vibración de cuerdas, de Mecánica.
   A pantalla completa, Chrome de Android sigue contando en 100dvh la barra de direcciones, que ya no está, y con el móvil tumbado lo de abajo quedaba fuera. La que vale es la menor de las que dice el navegador: 100svh, innerHeight y visualViewport.
   Cada página lo carga con una línea en su <head>:  <script src="lib/alto.js"></script>
   Este es el original (rama taller, af/common/alto.js); el de la web, lib/alto.js, es una copia tal cual. */
(function(){
var D=document,H=D.documentElement,ALT=0,PEQ='(max-width:820px),(max-height:520px)',st=D.createElement('style');
st.textContent='@media '+PEQ+'{html body:not(#_):not(#_){height:var(--alto,100vh)}}@supports (height:100svh){@media '+PEQ+'{html body:not(#_):not(#_){height:min(100svh,var(--alto,100svh))}}}';
(D.head||H).appendChild(st);
function alto(){if(!matchMedia(PEQ).matches)return;var v=window.visualViewport,h=innerHeight,e=D.activeElement;if(e&&(e.isContentEditable||/^(textarea|select)$/i.test(e.tagName)||/^input$/i.test(e.tagName)&&!/^(range|checkbox|radio|button)$/.test(e.type)))return;
 if(v){if(v.scale>1.02)return;h=Math.min(h,v.height)}h=Math.floor(h*10)/10;if(h<120||Math.abs(h-ALT)<.5)return;var p=ALT;ALT=h;H.style.setProperty('--alto',h+'px');if(p&&D.body)dispatchEvent(new Event('resize'))}
// al girar el móvil o al entrar en pantalla completa, el navegador tarda un poco en decir el tamaño nuevo
function altos(){[0,120,350,800,1600].forEach(function(t){setTimeout(alto,t)})}
alto();addEventListener('resize',alto);['orientationchange','pageshow','load'].forEach(function(n){addEventListener(n,altos)});['fullscreenchange','webkitfullscreenchange'].forEach(function(n){D.addEventListener(n,altos)});if(window.visualViewport)visualViewport.addEventListener('resize',alto);if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',altos);
})();
