{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/cir_imp.py): la corriente va y viene; un cursor recorre las dos ondas a la vez. Con R = ωL, el desfase es de 45°; con el doble de frecuencia, de 63°
DIBG('.imp',(s,P)=>{const E=DE(P),X=198,Y=90,W=125,C=DCA([[24,78],[24,40],[124,40],[124,140],[24,140],[24,78]]);let u=0;return {T:[5.2,5.4,6],ini:[0,1],pinta(k,q,dt){
 const z=k===2?DSU((q-.4)/1):k===0&&dt?1-DSU(q/.7):0,w=1+z,T=92/w,p=Math.atan(w),a=26*Math.cos(p)/Math.cos(Math.PI/4),g=x=>Y-42*Math.sin(2*Math.PI*(x-X)/T),r=x=>Y-a*Math.sin(2*Math.PI*(x-X)/T-p);u=(u+dt/3.6)%1;const x=X+W*u;
 E.vg.setAttribute('d',DCU(g,X,X+W,110));E.vr.setAttribute('d',DCU(r,X,X+W,110));E.v1.setAttribute('d','');E.cr.setAttribute('d',`M${DF(x)} 42V138`);DA(E.pg,{cx:x,cy:g(x)});DA(E.pr,{cx:x,cy:r(x)});
 const f=-a*.62*Math.cos(2*Math.PI*(x-X)/T-p)/w;[...E.io.children].forEach((e,i)=>DX(e,...C(f+i*C.l/9)));
 const n=k===2?2:1,x1=X+T*n,x2=x1+T*p/2/Math.PI,o=k===0?0:k===1?DTR(q,.4,.8):DTR(q,1.6,2);DV(E.dt,o);E.l1.setAttribute('d',`M${DF(x1)} ${Y}V138`);E.l2.setAttribute('d',`M${DF(x2)} ${Y}V138`);DFL(E.a1,x1-14,134,x1,134,7);DFL(E.a2,x2+14,134,x2,134,7);DX(E.tx,(x1+x2)/2,155)}}});
}
