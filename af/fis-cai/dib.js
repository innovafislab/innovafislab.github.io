{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fis_cai.py): la bola cae a cámara lenta y deja una imagen a tiempos iguales
DIBG('.cai',(s,P)=>{const E=DE(P),X=136,A=30,H=120,F=2.2,Q=1.1;return {T:[5,5,5.4],ini:[0,Q],pinta(k,q,dt){
 const t=k?1:DTR(q,Q,Q+F),v=k===0&&q<.5&&dt?DSU(q/.5):1,y=A+H*(k===0&&q<.5&&dt?1-v:t*t);DX(E.bo,X,y);DV(E.im,k===0&&q<Q?.95:.35);DTE(E.cr.querySelector('text'),DN(.404*t,3)+' s');
 for(let i=0;i<4;i++)DV(E['e'+i],k||q>Q?(t>=i/4-.001?1:0):q<.5&&dt?1-v:0);
 const a=k===1?1:0;for(let i=1;i<5;i++)DV(E['v'+i],a*DTR(q,.3+.35*i,.6+.35*i));DV(E.tv,a*DTR(q,.6,1));DV(E.tb,k===0?DTR(q,Q+.5,Q+1):0);DV(E.cu,k===2?DTR(q,.2,.7):0)}}});
}
