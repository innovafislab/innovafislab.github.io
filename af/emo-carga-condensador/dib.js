{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_car.py): se cierra el interruptor, la corriente carga el condensador y se apaga. En el último caso de cada parte, el doble de capacidad, de resistencia o de tensión
for(const p of[1,2,3])DIBG('.cc'+p,(s,P)=>{const E=DE(P),C=DCA([[24,79],[24,34],[150,34],[150,132],[24,132],[24,79]]),X=204,Y=126,H=p===3?38:74,V=25,T0=1.15,T1=p===3?T0:2*T0,A1=p===2?.5:p===3?2:1,Q=.8;let f=0;const i=(k,t)=>(k===2?A1:1)*Math.exp(-t/(k===2?T1:T0)),cu=(k,t)=>`M${X} ${DF(Y-H*i(k,0))}`+DCU(x=>Y-H*i(k,(x-X)/V),X,X+Math.min(118,V*t),60).replace('M','L');
 return {T:[4.8,4.4,6.4],ini:[0,Q],pinta(k,q,dt){const t=k===1?4.8-Q+q:q-Q,j=t>0?i(k,t):0,c=t>0?1-Math.exp(-t/(k===2?T1:T0)):q<.4&&dt?1-DSU(q/.4):0,n=c*(k===2&&p!==2?4:2);f+=dt*j*46/(p===3?1.4:1);DCO_(E.io,C,f,j>.03?Math.min(1,j*3):0);
  E.sw.setAttribute('transform',`rotate(${DF(k===1?0:q<Q-.25?-28*DSU(dt?q/.25:1):-28*(1-DTR(q,Q-.25,Q)))} 38 34)`);['mas','men'].forEach(h=>[...E[h].children].forEach((e,z)=>DV(e,DTR(n,[1,2,0,3][h==='mas'?z>>1:z]*1+.05,[1,2,0,3][h==='mas'?z>>1:z]+.8))));
  E.cu.setAttribute('d',t>0?cu(k,t):'');E.cv.setAttribute('d',k===2?cu(1,9):'');DA(E.pu,{cx:X+V*Math.max(0,t),cy:Y-H*j,r:t>0&&V*t<118?3.6:0});
  DX(E.i0,X,Y-H*i(k,0));const w=k===1?DTR(q,.2,.6):k===2?DTR(t,T1+.1,T1+.5):0,tt=k===2?T1:T0,yy=Y-H*i(k,tt);DV(E.ta,w);DV(E.le,k===2?DTR(q,.3,.7):0);E.lt.setAttribute('d',`M${X} ${DF(yy)}H${DF(X+V*tt)}V${Y}`);DA(E.tp,{x:X+V*tt+6,y:yy-2});DX(E.tt,X+V*tt,Y)}}});
}
