{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/fis_hoo.py). Parte 1: se cuelga un peso del segundo muelle y dos del tercero. Parte 2: la masa se baja, se suelta y su posición se va dibujando a la derecha; después, con el doble de masa
DIBG('.hke',(s,P)=>{const E=DE(P),X=[54,152,262];return {T:[3.4,5,5.6],ini:[0,1],pinta(k,q,dt){
 // u: lo que lleva puesto cada muelle, de 0 a 1
 const v=k===0&&dt?DSU(q/.7):1,u=[0,k===0?1-v:k===1?DAS(q-.5):1,k===0?1-v:k===2?DAS(q-.5):0],a=[0,k===0?1-v:k===1?DTR(q,0,.4):1,k===0?1-v:k===2?DTR(q,0,.4):0],b=[0,k===1?DTR(q,1.3,1.8):k===2?1:1-v,k===2?DTR(q,1.3,1.8):k===0?1-v:0];
 for(let i=0;i<3;i++){const x=X[i],y=66+30*i*u[i];E['m'+i].setAttribute('d',DMU(x,16,x,y,8,15));DX(E['g'+i],x,y);if(!i)continue;[...E['g'+i].children].slice(1).forEach(e=>DV(e,a[i]));DCO(E['x'+i],x-25,66,x-25,y);DFL(E['w'+i],x+22,y+18,x+22,y+18+20*i);DFL(E['f'+i],x+22,y-1,x+22,y-1-20*i);DX(E['tw'+i],x+29,y+30+8*i);DX(E['tf'+i],x+29,y-6-8*i);for(const c of['x','tx','w','f','tw','tf'])DV(E[c+i],b[i])}}}});
DIBG('.hko',(s,P)=>{const E=DE(P),X=62,Y=98,A=28,V=42,T0=1.45,T1=T0*Math.SQRT2,G=150,D=172,
 // la posición: se baja la masa en 0,6 s, se suelta y oscila
 y=(k,q)=>k===2?(q<.7?DMZ(y(1,4.4),A,DSU(q/.7)):A*Math.cos(2*Math.PI*(q-.7)/T1)):k===1?A*Math.cos(2*Math.PI*(q+5.2-.7)/T0):q<.7?DMZ(y(2,6.8),A,DSU(q/.7)):A*Math.cos(2*Math.PI*(q-.7)/T0),cu=(T,t)=>DCU(x=>Y+A*Math.cos(2*Math.PI*(x-G)/V/T),G,G+Math.min(D,V*t),80);
 return {T:[5.2,4.4,6.8],ini:[0,.7],pinta(k,q,dt){const h=y(k,q),z=k===2?DSU(q/.6):k===0?1-DSU(q/.6):0,M=1+.3*z,T=k===2?T1:T0,t=k===1?9:q-.7;E.mu.setAttribute('d',DMU(X,16,X,Y+h-12*M,8,15));DX(E.ma,X,Y+h);DA(E.cj,{x:-14*M,y:-12*M,width:28*M,height:24*M});DV(E.m1,k===2?0:1);DV(E.m2,k===2?1:0);
 DFL(E.fu,X+28,Y+h,X+28,Y+h-h*.95);DX(E.tf,X+35,Y+h*.5+4);DV(E.tf,k===0&&Math.abs(h)>12?1:0);DV(E.fu,k<2?1:0);
 E.cu.setAttribute('d',t>0?cu(T,t):'');E.cu.style.opacity=1;E.cv.setAttribute('d',k===2?cu(T0,9):'');DA(E.pu,{cx:G+V*Math.max(0,t),cy:Y+h,r:t>0&&V*t<D?3.6:0});
 const c=k===1?DTR(q,0,.4):k===2?DTR(q,.7+T1+.2,.7+T1+.6):0;DCO(E.ct,G+V*T*0,48,G+V*T,48);DX(E.lt,G+V*T/2,42);DV(E.ct,c);DV(E.lt,c)}}});
}
