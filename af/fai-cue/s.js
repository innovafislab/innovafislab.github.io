/* ================= los sonidos de la práctica ================= */
// Lo único que se oye en el laboratorio: el vibrador, que ronronea a la frecuencia del generador, más cuanto mayor es la amplitud, y el clic de las teclas. La cuerda, tan fina, no hace ruido. A cámara lenta, una vibración de unos hercios no se oye
const pVi=()=>V3(D.x,.09,0),pGe=()=>GVI()[0],sVi=SON.motor(pVi,{n:2,R:[[110,14,1],[433,14,.165],[2310,14,.035]],lo:400,hi:3800,am:.8,s:.03});
function sonar(){const q=AUGON?0:.0095*Math.pow(S.a/100,.8)*cl(.45+S.f/50,0,1);sVi.set(S.f,q,q*.8);
 for(const i of[0,1,2]){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('clic',{v:.24,pos:pGe})}}
