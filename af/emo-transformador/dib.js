{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_tra.py): el flujo oscila; a la derecha, lo que se mide en cada bobina. En la parte 3, el secundario pasa a tener la mitad de espiras
for(const p of[1,2,3])DIBG('.tr'+p,(s,P)=>{const E=DE(P),es=P.l('es'),m1=DBU(3.4),m2=DBU(3.4);let h=0,t=0;return {T:[4.6,5.2,5.6],ini:[0,1],pinta(k,q,dt){if(!t)for(;t<3.4;t+=.04){h+=.02;m1.p(t,-Math.cos(2*Math.PI*h));m2.p(t,0)}h+=dt*.5;t+=dt;
 const b=Math.sin(2*Math.PI*h),v=-Math.cos(2*Math.PI*h),z=p===3?(k===2?DSU((q-.4)/1):k===0&&dt?1-DSU(q/.6):0):0,o=k===0?(dt?1-DTR(q,0,.4):0):k===1?DTR(q,0,.4):1;if(dt){m1.p(t,v);m2.p(t,v*o*(1-.5*z)*.94)}
 DFL(E.fa,122-24*b,32,122+24*b,32,8);DFL(E.fb,122+24*b,118,122-24*b,118,8);DV(E.fa,Math.abs(b)>.15?1:0);DV(E.fb,Math.abs(b)>.15?1:0);E.g1.setAttribute('d',m1.d(246,334,58,19));E.g2.setAttribute('d',m2.d(246,334,120,19));es.forEach((e,i)=>DV(e,p===3&&(i<2||i>5)?1-z:1))}}});
}
