{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/cir_osc.py): sin disparo, cada barrido empieza donde le toca; con disparo, siempre en el mismo punto de la señal
DIBG('.osw',(s,P)=>{const E=DE(P),X=74,Y=68,K=20,A=40,T=5*K,W=10*K,y=(x,f)=>Y-A*Math.sin(2*Math.PI*((x-X-K)/T+f)),F=[0,.31,.62,.18,.79,.45,.93];return {T:[6.4,5.4,5.2],ini:[0,.2],pinta(k,q,dt){
 const v=k===0?1.05:.9,n=Math.floor(q/v),u=(q/v)%1,fa=i=>k===0?F[i%7]:0;E.cu.setAttribute('d',k===2?DCU(x=>y(x,0),X,X+W,120):DCU(x=>y(x,fa(n)),X,X+Math.max(1,W*u),90));
 E.cv.setAttribute('d',k===0?[1,2].filter(i=>n-i>=0).map(i=>DCU(x=>y(x,fa(n-i)),X+(i===2?W*u:0),X+W,90)).join(''):k===1&&n?DCU(x=>y(x,0),X,X+W,120):k===1&&dt?DCU(x=>y(x,F[6]),X+W*u,X+W,90):'');E.cv.setAttribute('opacity',k===1&&n?.6:.32);
 DA(E.pu,{cx:X+W*u,cy:y(X+W*u,fa(n)),r:k<2?4.2:0});DV(E.dt,k===2?DTR(q,.4,.9):0);DV(E.dv,k===2?DTR(q,1.6,2.1):0)}}});
}
