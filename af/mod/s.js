/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// La cuerda, al ir y venir, zumba muy bajo, como las alas de un insecto grande (el profesor, 30 dic 2026: con un tono de 300 Hz parecía un mosquito). Se oye algo más cuanto más se abre, y más brillante con una señal que no es senoidal. A cámara lenta no se oye
const pCu=()=>V3((D.x+XP)/2,YC,0),pGe=()=>enG(0,.05,.05),pSw=()=>enG(-.009,.032,-.065),sCu=SON.vuelo(pCu);
function sonar(dt){sCu.set(S.f,AUGON?0:.0052*Math.pow(S.a/100*S.on,.7)*(.5+.65*D.mx/(D.mx+.004)),S.wv?.8:0);
 for(let i=0;i<4;i++){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('boton',{v:.26,pos:pGe})}if(cam('sw',S.on))SON.golpe('bascula',{v:.42,pos:pSw})}
