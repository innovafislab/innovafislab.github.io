{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/cir_osc.py): el punto dibuja la señal, siempre desde el mismo punto; luego, lo que se mide, primero en horizontal y después en vertical
DIBG('.osw',(s,P)=>{const E=DE(P),X=74,Y=68,K=20,A=40,T=5*K,W=10*K,y=x=>Y-A*Math.sin(2*Math.PI*(x-X-K)/T),todo=DCU(y,X,X+W,120);return {T:[5.6,5,5],ini:[0,0],pinta(k,q,dt){
 const v=2.6,n=Math.floor(q/v),u=k?1:Math.min(1,(q/v)%1),r=k===0&&q<v*2;E.cu.setAttribute('d',r?DCU(y,X,X+Math.max(1,W*u),90):todo);E.cv.setAttribute('d',r&&(n||P.w)?todo:'');E.cv.setAttribute('opacity',.35);
 DA(E.pu,{cx:X+W*u,cy:y(X+W*u),r:r?4.2:0});DV(E.dt,k===1?DTR(q,.3,.8):k===2?1:P.w?1-DTR(q,0,.3):0);DV(E.dv,k===2?DTR(q,.3,.8):k===0&&P.w?1-DTR(q,0,.3):0)}}});
}
