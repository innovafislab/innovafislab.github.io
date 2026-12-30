/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// La cuerda, al ir y venir, mueve aire y zumba, grave y pesada, como un ventilador: más aguda cuanto más deprisa va, y más fuerte cuanto más deprisa se mueve su vientre (U, m/s), así que se nota la resonancia. Con una señal que no es senoidal, algo más brillante. A cámara lenta no se oye
const pCu=()=>V3((D.x+XP)/2,YC,0),pGe=()=>enG(0,.05,.05),pSw=()=>enG(-.009,.032,-.065),sCu=SON.cuerda(pCu);
function sonar(dt){const U=2*Math.PI*S.f*D.mx;sCu.set(S.f,AUGON?0:.0092*Math.pow(S.a/100*S.on,.7)*(.25+1.2*U/(U+3))*Math.pow(Math.min(1,26/S.f),.25),S.wv?.6:0,U);
 for(let i=0;i<4;i++){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('boton',{v:.26,pos:pGe})}if(cam('sw',S.on))SON.golpe('bascula',{v:.42,pos:pSw})}
