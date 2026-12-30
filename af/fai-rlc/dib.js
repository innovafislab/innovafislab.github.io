{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fai_rlc.py): tras un salto del generador, la tensión del condensador, la carga de sus placas y la corriente, que es lo que cambia la carga
DIBG('.rlc',(s,P)=>{const E=DE(P),X=196,Y=132,F=72,V=24,D=134,W=2*Math.PI/1.1,G=.5,u=(k,t)=>t<=0?0:k===2?1-Math.exp(-W*t)*(1+W*t):1-Math.exp(-G*t)*Math.cos(W*t),io=[...E.io.children],mx=P.l('mx'),A=112,B=94,LL=2*(A+B);let f=0;
 const pt=q=>{q=((q%LL)+LL)%LL;return q<B?[24,132-q]:q<B+A?[24+q-B,38]:q<2*B+A?[136,38+q-B-A]:[136-(q-2*B-A),132]},cu=(k,t)=>DCU(x=>Y-(Y-F)*u(k,(x-X)/V),X,X+Math.min(D,V*t),110);
 return {T:[6,4.4,6],ini:[0,.6],pinta(k,q,dt){const t=k===1?6+q-.6:q-.6,ant=k===0?1-DSU(q/.5):0,w=t<0?(k===2?1-DSU(q/.5):dt?ant:0):u(k===2?2:0,t),i=t>0?(u(k===2?2:0,t+.01)-u(k===2?2:0,t-.01))/.02:0;f+=dt*i*22;
  E.cu.setAttribute('d',t>0?cu(k===2?2:0,k===1?9:t):'');E.cv.setAttribute('d',k===2?cu(0,9):'');DA(E.pu,{cx:X+V*Math.max(0,t),cy:Y-(Y-F)*w,r:k!==1&&t>0&&V*t<D?3.6:0});
  io.forEach((e,j)=>{const [x,y]=pt(f+j*LL/8);DX(e,x,y);DV(e,Math.min(1,Math.abs(i)/2.2))});['mas','men'].forEach(c=>[...E[c].children].forEach((e,j)=>{const n=c==='mas'?j>>1:j;DV(e,DCL(w*2.7-[1,2,0,3][n],0,1))}));
  DV(E.lv,k===2?1:0);DV(E.tr,k===2?0:1);DV(E.tc,k===2?1:0);mx.forEach((e,j)=>{const tm=(j+.5)*2*Math.PI/W,x=X+V*tm,h=(Y-F)*(u(0,tm)-1);DCO(e.children[0],x,F,x,F-h,7);DX(e.children[1],x,F-h-5);DV(e,k===1?DTR(q,.3+.5*j,.7+.5*j):0)})}}});
}
