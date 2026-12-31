{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_inc.py), en el orden de la mesa; debajo, la pantalla del osciloscopio. v, la tensión de los condensadores, que es lo que se ve en ella, y con ella, su campo eléctrico; el campo del solenoide va un cuarto de periodo por detrás. En el último caso, el solenoide cambia: más vueltas, más largo o más ancho
for(const p of[1,2,3])DIBG('.ic'+p,(s,P)=>{const E=DE(P),X=14,YS=160,V=34,D=190,A=23,Y=62,XC=103,Y1=49,Y2=75,T0=1.15,T1=T0*(p===1?1.6:p===2?.75:1.45),G=.3,Q=.7,vu=P.l('vu'),fl=[...E.ce.children];let f=0;
 const v=(T,t)=>t<=0?0:Math.exp(-G*t)*Math.sin(2*Math.PI*t/T),b=(T,t)=>t<=0?0:Math.exp(-G*t)*Math.cos(2*Math.PI*t/T),cu=(T,t)=>DCU(x=>YS-A*v(T,(x-X)/V),X,X+Math.min(D,V*t),180);
 return {T:[6,5,7],ini:[0,Q],pinta(k,q,dt){const T=k===2?T1:T0,t=k===1?6-Q+q:q-Q,fi=k===2?DTR(q,6,6.6):0,z=k===2?DSU(q/.6):k===0&&dt?1-DSU(q/.6):0,vv=v(T,t)*(1-fi),bb=b(T,t)*(1-fi)+fi;
  E.cu.setAttribute('d',t>0?cu(T,k===1?9:t):'');E.cv.setAttribute('d',k===2?cu(T0,9):'');DA(E.pu,{cx:X+V*Math.max(0,t),cy:YS-A*vv,r:t>0&&V*t<D?3.4:0});
  // el impulso: la bobina de excitación, encendida, y su campo, que llega al solenoide
  const im=k!==1&&t>-.15&&t<.65?1-DTR(t,.35,.65):0;DV(E.im,im);for(const e of E.b2.children)e.setAttribute('stroke',im>.3?'#c4722a':'currentColor');
  // el solenoide, siempre pegado a la bobina de excitación; los cables amarillos llegan hasta su extremo
  const R=p===3?13+7*z:13,w=p===2?DMZ(38,72,z):72,x0=226-w,m=x0+w/2,xb=DF(x0-2);DA(E.mr,{x:x0,y:Y-R,width:w,height:2*R});vu.forEach((e,i)=>{const x=x0+3+i*(w-9)/14;e.setAttribute('d',`M${DF(x)} ${DF(Y+R-1)}L${DF(x+2.6)} ${DF(Y-R+1)}`);DV(e,p===1&&i%2?z:1)});E.br.setAttribute('d',`M${xb} 40V84`);E.ca.setAttribute('d',`M${XC} 25H${xb}V40M${XC} 99H${xb}V84`);DX(E.ts,Math.max(m,x0+31)-190,0);
  const o=im>.05?1-im:1,l=Math.min(24,w/2-5);DFL(E.fb,m-l*bb,Y,m+l*bb,Y,9);DV(E.fb,Math.abs(bb)>.12?o:0);DX(E.lb,m,Y+R+16);DV(E.lb,o);DV(E.le,k===2?DTR(q,.3,.7):0);
  // la corriente, de una armadura a la otra por el solenoide: ni por dentro de él ni entre las armaduras se ve
  const C=DCA([[XC,Y2],[XC,99],[x0-2,99],[x0-2,84],[x0-2,40],[x0-2,25],[XC,25],[XC,Y1]]);f+=dt*bb*40;[...E.io.children].forEach((e,i)=>{const [x,y]=C(f+i*C.l/6);DX(e,x,y);DV(e,x>x0-3&&y>40&&y<84?0:Math.min(1,Math.abs(bb)*2.4))});
  // la carga de las armaduras y el campo entre ellas, del lado positivo al negativo
  const mas=(e,s)=>{const a=Math.min(1,Math.abs(vv)*1.8);e.style.opacity=t>0?a:0;const w=vv*s>0;e.dataset.s!==String(w)&&(e.dataset.s=w,e.innerHTML=[XC-10,XC+10].map(x=>{const y=s>0?Y1-7:Y2+7;return `<path d="M${x-2.8} ${y}H${x+2.8}${w?`M${x} ${y-2.8}V${y+2.8}`:''}" stroke="${w?'#c4625a':'#64707d'}" stroke-width="1.7" fill="none"/>`}).join(''))};mas(E.qa,1);mas(E.qb,-1);
  const h=9.5*Math.min(1,Math.abs(vv)*1.15)*Math.sign(vv);fl.forEach((e,i)=>DFL(e,XC+10*(i-1),Y-h,XC+10*(i-1),Y+h,6));DV(E.ce,Math.abs(vv)>.1?1:0);DV(E.be,Math.min(1,Math.abs(vv)*2.2));
  const c=k===0?DTR(t,T0+.3,T0+.7):k===1?1:DTR(t,T1*1.25+.2,T1*1.25+.6);DCO(E.ct,X+V*T*.25,132,X+V*T*1.25,132);DX(E.lt,X+V*T*1.25+5,137);DV(E.gt,c)}}});
}
