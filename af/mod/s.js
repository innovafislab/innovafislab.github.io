/* ================= los sonidos de la práctica ================= */
// El vibrador ronronea a la frecuencia del generador, y la cuerda suena con ella tanto más cuanto más ancha es su vibración: al pasar por una resonancia se oye. Con una señal que no es senoidal, la membrana zumba con todos sus armónicos. A cámara lenta, una vibración de unos hercios ya no se oye
const pVi=()=>V3(D.x,.09,0),pCu=()=>V3((D.x+XP)/2,YC,0),pGe=V3(GX,.05,GZ+.05),pSw=V3(GX-.039,.058,GZ-.06);
const armS=(n,g)=>Array.from({length:n},(_,i)=>g(i+1)),sVi=SON.motor(pVi,{n:2,R:[[110,14,1],[433,14,.165],[2310,14,.035]],lo:400,hi:3800,am:.8,s:.03}),sCu=SON.zumba(pCu,[.2,1,.25,.55,.18,.36,.12,.24,.08,.16,.06,.1],{fc:1900,s:.03}),sAi=SON.soplo(pCu,{f:260,q:.7}),sKn=SON.roce(pGe,{u:160,g:.05,f:2500}),sMv=SON.roce(pVi,{u:.25,g:.16,f:420,q:.9}),sRg=SON.roce(pCu,{u:120,g:.05,f:1700}),
 sOn=[[27,m=>m%2?Math.pow(m,-1.25):0],[36,m=>.75*Math.pow(m,-.55)],[37,m=>m%2?Math.pow(m,-.5):0]].map(([n,g])=>SON.zumba(pVi,armS(n,g),{fc:2400,s:.03}));
function sonar(dt){const l=AUGON,k=l?0:1,a=S.a/100*S.on,f=S.f,u=D.mx*f; // u: rapidez de la cuerda en los vientres (en m/s, salvo un factor)
 {const q=k*.0085*Math.pow(a,.8)*cl(.45+f/50,0,1);sVi.set(f,q,q*.8);sOn.forEach((v,i)=>v.set(f,S.wv===i+1?2.1*q:0))}sCu.set(f,k*.034*Math.min(1,u/.55));sAi.set(k*.018*Math.min(1,u/.6)**2,220+8*f);
 for(let i=0;i<4;i++){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('clic',{v:.24,pos:pGe})}if(cam('sw',S.on))SON.golpe('clic',{v:.42,r:.62,pos:pSw});
 sKn.pon(S.a,dt);sMv.pon(D.x,dt);sRg.pon((CM.dentro()?S.rx:0)+CTA.e*500,dt)}
