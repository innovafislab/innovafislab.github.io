/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// El vibrador ronronea a la frecuencia del generador; la cuerda, tan fina, no se oye. Con una señal que no es senoidal, la membrana zumba con todos sus armónicos. A cámara lenta, una vibración de unos hercios ya no se oye
const pVi=()=>V3(D.x,.09,0),pGe=()=>enG(0,.05,.05),pSw=()=>enG(-.009,.032,-.065);
const armS=(n,g)=>Array.from({length:n},(_,i)=>g(i+1)),sVi=SON.motor(pVi,{n:2,R:[[110,14,1],[433,14,.165],[2310,14,.035]],lo:400,hi:3800,am:.8,s:.03}),
 sOn=[[27,m=>m%2?Math.pow(m,-1.25):0],[36,m=>.75*Math.pow(m,-.55)],[37,m=>m%2?Math.pow(m,-.5):0]].map(([n,g])=>SON.zumba(pVi,armS(n,g),{fc:2400,s:.03}));
function sonar(dt){const l=AUGON,k=l?0:1,a=S.a/100*S.on,f=S.f;
 {const q=k*.0085*Math.pow(a,.8)*cl(.45+f/50,0,1);sVi.set(f,q,q*.8);sOn.forEach((v,i)=>v.set(f,S.wv===i+1?2.1*q:0))}
 for(let i=0;i<4;i++){const b=!!(D['b'+i]&&performance.now()-D['b'+i]<120);if(cam('b'+i,b)&&b)SON.golpe('boton',{v:.26,pos:pGe})}if(cam('sw',S.on))SON.golpe('bascula',{v:.42,pos:pSw})}
