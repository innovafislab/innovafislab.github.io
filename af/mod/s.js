/* ================= los sonidos de la práctica ================= */
// El vibrador ronronea a la frecuencia del generador, y la cuerda suena con ella tanto más cuanto más ancha es su vibración: al pasar por una resonancia se oye. A cámara lenta, una vibración de unos hercios ya no se oye
const pVi=()=>V3(D.x,.09,0),pCu=()=>V3((D.x+XP)/2,YC,0),pGe=V3(GX,.05,GZ+.05);
const sVi=SON.motor(pVi,{n:2,R:[[110,14,1],[433,14,.165],[2310,14,.035]],lo:400,hi:3800,am:.8,s:.03}),sCu=SON.zumba(pCu,[.2,1,.25,.55,.18,.36,.12,.24,.08,.16,.06,.1],{fc:1900,s:.03}),sAi=SON.soplo(pCu,{f:260,q:.7}),sKn=SON.roce(pGe,{u:160,g:.05,f:2500}),sMv=SON.roce(pVi,{u:.25,g:.16,f:420,q:.9}),sRg=SON.roce(pCu,{u:120,g:.05,f:1700});
function sonar(dt){const l=AUGON&&!WIN,k=l?0:1,a=S.a/100,f=S.f,u=D.mx*f; // u: rapidez de la cuerda en los vientres (en m/s, salvo un factor)
 {const q=k*.0085*Math.pow(a,.8)*cl(.45+f/50,0,1);sVi.set(f,q,q*.8)}sCu.set(f,k*.034*Math.min(1,u/.55));sAi.set(k*.018*Math.min(1,u/.6)**2,220+8*f);
 for(const i of[0,1,2]){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('clic',{v:.24,pos:pGe})}
 sKn.pon(S.a,dt);sMv.pon(D.x,dt);sRg.pon(MED.on?S.rx:0,dt)}
