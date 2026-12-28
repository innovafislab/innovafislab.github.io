{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/tfe_mec.py): con la manivela quieta, el dinamómetro sostiene todo el peso; al girar, casi todo lo sostiene el rozamiento. El trabajo y el calor acaban iguales
DIBG('.mch',(s,P)=>{const E=DE(P),xs=96.5,G=36;let w=0;return {T:[5.4,5.4,5.6],ini:[0,.6],pinta(k,q,dt){
 const m=k===0?DSU((q-1.5)/1):1,R=27*m,D=G-R;w-=dt*4.6*m;DX(E.gi,66,86,(w*180/Math.PI)%360);{const a=w-.764;DX(E.tr,66+15*Math.cos(a)+9*Math.sin(a),86+15*Math.sin(a)-9*Math.cos(a))}DV(E.gn,m);
 DFL(E.fd,xs+19,46,xs+19,46-D,8);DFL(E.fr,xs+19,102,xs+19,102-R,8);DX(E.td,0,-Math.max(0,D-14)*.5);E.dm.setAttribute('d',DMU(xs,10,xs,14+D*.55,6,8));E.dd.setAttribute('d',`M${xs-6} ${DF(14+D*.55)}H${xs+6}`);
 const b=k===0&&dt?1-DSU(q/.6):0,W=k===0?b:k===1?DCL((q-.4)/4.2,0,1):1,Q=k===0?b:k===2?DCL((q-.4)/3.6,0,1):0;DA(E.bw,{y:128-92*W,height:92*W});DA(E.bq,{y:128-92*Q,height:92*Q});
 E.ci.setAttribute('fill',`rgb(${[[201,196],[154,98],[60,90]].map(l=>Math.round(DMZ(l[0],l[1],Q))).join()})`);E.ci.setAttribute('fill-opacity',(.28+.42*Q).toFixed(2))}}});
}
