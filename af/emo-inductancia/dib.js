{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_inc.py): V, la tensión del condensador; el campo del solenoide va un cuarto de periodo por detrás. En el último caso, el solenoide cambia: más vueltas, más largo o más ancho
for(const p of[1,2,3])DIBG('.ic'+p,(s,P)=>{const E=DE(P),X=196,Y=92,YS=70,V=22,D=130,T0=1.15,T1=T0*(p===1?1.6:p===2?.75:1.45),G=.35,Q=.7,vu=P.l('vu'),C=DCA([[82,90],[82,132],[158,132],[158,90],[82,90]]);let f=0;
 const v=(T,t)=>t<=0?0:Math.exp(-G*t)*Math.sin(2*Math.PI*t/T),b=(T,t)=>t<=0?0:Math.exp(-G*t)*Math.cos(2*Math.PI*t/T),cu=(T,t)=>DCU(x=>Y-42*v(T,(x-X)/V),X,X+Math.min(D,V*t),130);
 return {T:[5.4,5,7],ini:[0,Q],pinta(k,q,dt){const T=k===2?T1:T0,t=k===1?5.4-Q+q:q-Q,z=k===2?DSU(q/.6):k===0&&dt?1-DSU(q/.6):0,vv=v(T,t),bb=b(T,t);
  E.cu.setAttribute('d',t>0?cu(T,k===1?9:t):'');E.cv.setAttribute('d',k===2?cu(T0,9):'');DA(E.pu,{cx:X+V*Math.max(0,t),cy:Y-42*vv,r:t>0&&V*t<D?3.6:0});DV(E.b2,k!==1&&t>0&&t<.35?.35:1);
  DFL(E.fb,120-24*bb,YS,120+24*bb,YS,9);DV(E.fb,Math.abs(bb)>.12?1:0);f-=dt*bb*46;[...E.io.children].forEach((e,i)=>{const [x,y]=C(f+i*C.l/5);DX(e,x,y<100&&x>84&&x<156?-99:y);DV(e,y<100&&x>84&&x<156?0:Math.min(1,Math.abs(bb)*2.4))});
  const mas=(e,s)=>{const a=Math.min(1,Math.abs(vv)*1.8);e.style.opacity=t>0?a:0;const w=vv*s>0;e.dataset.s!==String(w)&&(e.dataset.s=w,e.innerHTML=[0,1,2].map(i=>{const x=s>0?110:129.5,y=YS+54+8*i;return `<path d="M${x-2.6} ${y}H${x+2.6}${w?`M${x} ${y-2.6}V${y+2.6}`:''}" stroke="${w?'#c4625a':'#5583c4'}" stroke-width="1.6" fill="none"/>`}).join(''))};mas(E.qa,1);mas(E.qb,-1);
  // el solenoide
  const R=p===3?13+7*z:13,W=p===2?84:84,x0=p===2?DMZ(98,78,z):78,w=p===2?DMZ(44,84,z):84;DA(E.mr,{x:x0,y:YS-R,width:w,height:2*R});vu.forEach((e,i)=>{const x=x0+4+i*(w-10)/14;e.setAttribute('d',`M${DF(x)} ${DF(YS+R-1)}L${DF(x+3)} ${DF(YS-R+1)}`);DV(e,p===1&&i%2?z:1)});
  const c=k===0?DTR(t,T0+.3,T0+.7):k===1?1:DTR(t,T1*1+.4,T1+.8);DCO(E.ct,X+V*T*.25,41,X+V*T*1.25,41);DX(E.lt,X+V*T*.75,34);DV(E.gt,c)}}});
}
