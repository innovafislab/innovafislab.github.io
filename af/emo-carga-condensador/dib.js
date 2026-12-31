{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_car.py): el conmutador pasa a a, y la corriente llena el condensador y se apaga; pasa a b, y el condensador se vacía por la misma resistencia, con la corriente al revés. En el último caso de cada parte, el doble de capacidad (el condensador, el doble de ancho), de resistencia o de tensión (el nivel, el doble de alto)
for(const p of[1,2,3])DIBG('.cc'+p,(s,P)=>{const E=DE(P),X=216,Y=92,H=p===3?28:56,V=25,T1=p===3?1:2,A1=p===2?.5:p===3?2:1,Q=.8,N0=p===2?4:2,F0=p===3?.47:.94,xc=168,y1=74,y2=110,
  // los caminos de la corriente van de una armadura a la otra por el circuito: entre ellas no pasa nada
  CA=DCA([[xc,y2],[xc,150],[20,150],[20,30],[58,30],[88,44],[xc,44],[xc,y1]]),CB=DCA([[xc,y1],[xc,44],[88,44],[58,58],[58,150],[xc,150],[xc,y2]]);let f=0;
 const T=k=>k===3?T1:1,i=(k,t)=>(k===3?A1:1)*Math.exp(-t/T(k)),cu=(k,t,g=1)=>`M${X} ${DF(Y-g*H*i(k,0))}`+DCU(x=>Y-g*H*i(k,(x-X)/V),X,X+Math.min(112,V*t),60).replace('M','L');
 return {T:[4.8,4.4,4.8,6.6],ini:[0,Q],pinta(k,q,dt){const t=k===1?4.8-Q+q:q-Q,v=k===0&&dt&&q<.4?1-DSU(q/.4):0, // v: lo que queda del último caso al volver a empezar
  c=k===2?(t>0?Math.exp(-t):1):t>0?1-Math.exp(-t/T(k)):v,w=k===3?DSU(DTR(q,.1,.5)):v,j=t>0?i(k,t):0,F=F0*(p===3?1+w:1),hw=p===1?11*(1+w):22,m=k===2?DTR(q,Q-.35,Q):k===3?1-DTR(q,Q-.35,Q):k===0&&dt?1-DTR(q,Q-.35,Q):0;
  f+=dt*j*46/(p===3?1.4:1);DCO_(E.io,k===2?CB:CA,f,j>.03?Math.min(1,j*3):0);
  E.sw.setAttribute('transform',`rotate(${DF(-50.04*DSU(m))} 88 44)`);DA(E.la,{opacity:1-.6*m});DA(E.lb,{opacity:.4+.6*m});
  // el nivel, y las cargas de las armaduras
  const yn=y2-1.4-(y2-y1-2.8)*F*c,r=DF(xc-hw),l=DF(xc+hw);DA(E.ni,{x:xc-hw,width:2*hw,y:yn,height:Math.max(0,y2-1.4-yn)});E.nl.setAttribute('d',`M${r} ${DF(yn)}H${l}`);DV(E.nl,DTR(c,.01,.05));E.ar.setAttribute('d',`M${r} ${y1}H${l}M${r} ${y2}H${l}`);
  const n=c*N0*(p===2?1:1+w);for(const h of['mas','men'])[...E[h].children].forEach((e,z)=>{const u=h==='mas'?z>>1:z;DV(e,DTR(n,[2,0,1,3][u]*1+.05,[2,0,1,3][u]+.8))});
  if(p===2)DA(E.re,{x:111-11*w,width:22*(1+w)});DV(E.d1,1-w);DV(E.d2,w);
  // la corriente a lo largo del tiempo
  const g=k===2?-1:1;E.cu.setAttribute('d',t>0?k===2?cu(0,t,-1):cu(k,t):'');E.cv.setAttribute('d',k>1?cu(1,9):'');DA(E.pu,{cx:X+V*Math.max(0,t),cy:Y-g*H*j,r:t>0&&V*t<112?3.6:0});
  DX(E.i0,X,Y-H*i(k===2?0:k,0));DX(E.i1,X,Y+H);DV(E.i1,k===2?DTR(q,Q-.1,Q+.2):0);const z=k===1?DTR(q,.2,.6):k===3?DTR(t,T1+.1,T1+.5):0,tt=T(k),yy=Y-H*i(k,tt);DV(E.ta,z);DV(E.le,k===3?DTR(q,.3,.7):0);E.lt.setAttribute('d',`M${X} ${DF(yy)}H${DF(X+V*tt)}V${Y}`);DA(E.tp,{x:X+V*tt+6,y:yy-2});DX(E.tt,X+V*tt,Y)}}});
}
