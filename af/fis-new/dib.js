{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fis_new.py): el carrito sale del reposo y llega a la puerta tres veces: con las fuerzas, con la velocidad a tiempos iguales y con el cronómetro. h, lo recorrido, de 0 a 1; las pesas bajan lo mismo
for(const p of[1,2])DIBG('.nw'+p,(s,P)=>{const E=DE(P),Y=99,S=60,XP=236,YP=103,XG=23,Q=1,F=2.6,X=200,Z=Y+83;return {T:[5.2,5,5.4],ini:[0,.6],pinta(k,q,dt){
 const r=q<.7&&dt?1-DSU(q/.7):0,t=DTR(q,Q,Q+F),h=r||t*t,x=S*h;
 DX(E.ca,16+x,0);E.hi.setAttribute('d',`M${DF(72+x)} ${Y-20}H${XP}`);DX(E.po,XP,Y-11,x/9*180/Math.PI);E.hp.setAttribute('d',`M${XP+9} ${Y-11}V${DF(YP+x)}`);DX(E.pe,XP+9,YP+x);DV(E.gh,.3*DTR(h,.12,.3));DV(E.gc,.3*DTR(h,.93,1));
 const xd=x<14?0:x;DCO(E.dh,XG,18,XG+xd,18);DCO(E.dv,XP+33,YP,XP+33,YP+xd);const l=DTR(h,.55,.85);DV(E.lh,l);DX(E.lh,(x-S)/2,0);DV(E.lv,l);DX(E.lv,0,(x-S)/2);
 DFL(E.fa,73+x,Y-20,98+x,Y-20,9);DV(E.fa,k===0?DTR(q,.3,.7):0);DX(E.tf,102+x,Y-25);DV(E.tf,k===0?DTR(q,.3,.7):0);DV(E.tq,DTR(h,.97,1)*(r?0:1));DV(E.ha,t>=1?0:1);
 // las flechas de la velocidad se quedan puestas en el último caso
 for(let i=1;i<5;i++)DV(E['v'+i],k===2?1:k===1?DTR(t,i/4-.02,i/4+.02):0);DV(E.tv,k===2?1:k===1?DTR(q,Q+.5,Q+.9):0);
 DV(E.cr,k===2?DTR(q,0,.4):0);const c=t*300*Math.PI/180,a=18*Math.sin(c),b=18*Math.cos(c);DA(E.se,{d:`M${X} ${Z}V${Z-18}A18 18 0 ${c>Math.PI?1:0} 1 ${DF(X+a)} ${DF(Z-b)}Z`,opacity:.4});E.ag.setAttribute('d',`M${X} ${Z}L${DF(X+a)} ${DF(Z-b)}`)}}});
}
