{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/mec_ste.py): a, la distancia del centro al eje. El momento de inercia, la mitad de MR² más Ma², y el periodo, con su raíz
DIBG('.ste',(s,P)=>{const E=DE(P),X=108,Y=76,R=48,XG=214,YG=78,V=21,T0=2,per=a=>T0*Math.sqrt(1+2*(a/R)**2);let g=0;return {T:[5.6,3.4,7],ini:[0,.6],pinta(k,q,dt){
 const a=k===0?(dt?30*(1-DSU(q/.6)):0):k===1?30*DSU((q-.4)/1.2):30,T=per(k===2?30:0),t=k===1?-1:q-1.1,G=u=>u<0?0:Math.cos(2*Math.PI*u/T);g=k===1?0:t<0?36*DSU((q-.6)/.45):36*G(t);if(k===1&&q<.4&&dt)g=36*Math.cos(2*Math.PI*4.5/T0)*(1-DSU(q/.4));if(k===0&&q<.6&&dt)g=36*Math.cos(2*Math.PI*5.9/per(30))*(1-DSU(q/.55));
 const r=g*Math.PI/180;E.di.setAttribute('transform',`translate(${DF(X-a*Math.cos(r))} ${DF(Y-a*Math.sin(r))}) rotate(${DF(g)})`);{let d='';const N=70,n=2.75;for(let i=0;i<=N;i++){const u=i/N,h=-(1-u)*(n*2*Math.PI-r),z=5+17*u;d+=(i?'L':'M')+DF(X+z*Math.cos(h))+' '+DF(Y+z*Math.sin(h))}E.mu.setAttribute('d',d)}
 DV(E.ca,k===1?DTR(a,20,30):k===2?1-DTR(q,.6,.9):0);
 const w=Math.max(0,t)*V,cu=(T,w)=>DCU(x=>YG-34*Math.cos(2*Math.PI*(x-XG)/V/T),XG,XG+Math.min(110,w),90);E.cu.setAttribute('d',t>0?cu(T,w):'');E.cv.setAttribute('d',k===2?cu(T0,110):'');DA(E.pu,{cx:XG+Math.min(w,110),cy:YG-34*(t>0?G(Math.min(t,110/V)):0),r:t>0&&w<110?3.6:0});
 DCO(E.ct,XG,YG+50,XG+V*T,YG+50);DX(E.tt,XG+V*T/2,YG+50);DV(E.gt,k===1?0:DTR(t,T,T+.4));DV(E.lv,k===2?DTR(q,.6,1):0)}}});
}
