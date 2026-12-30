{
//@@FILE cua_dib.js
//@@FILE cua_hoo.js
// Los dibujos de la guía (af/esq/fis_hoo.py). Parte 1: se cuelga un peso del segundo muelle y dos del tercero. Parte 2: la masa se baja, se suelta y su posición se va dibujando a la derecha; después, con el doble de masa
DIBG('.hke',(s,P)=>{const E=DE(P),X=[54,152,252];return {T:[3.4,5,5.6],ini:[0,1],pinta(k,q,dt){
 // u: lo que lleva puesto cada muelle, de 0 a 1
 const v=k===0&&dt?DSU(q/.7):1,u=[0,k===0?1-v:k===1?DAS(q-.5):1,k===0?1-v:k===2?DAS(q-.5):0],a=[0,k===0?1-v:k===1?DTR(q,0,.4):1,k===0?1-v:k===2?DTR(q,0,.4):0],b=[0,k===1?DTR(q,1.3,1.8):k===2?1:1-v,k===2?DTR(q,1.3,1.8):k===0?1-v:0];
 for(let i=0;i<3;i++){const x=X[i],y=74+30*i*u[i];E['m'+i].setAttribute('d',DMU(x,24,x,y,8,15));DX(E['g'+i],x,y);if(!i)continue;[...E['g'+i].children].slice(1).forEach(e=>DV(e,a[i]));DCO(E['x'+i],x-25,74,x-25,y);DFL(E['w'+i],x+22,y+18,x+22,y+18+20*i);DFL(E['f'+i],x+22,y-1,x+22,y-1-20*i);DX(E['tw'+i],x+29,y+30+8*i);DX(E['tf'+i],x+29,y-6-8*i);for(const c of['x','tx','w','f','tw','tf'])DV(E[c+i],b[i])}}}});
DHO('.hko');
}
