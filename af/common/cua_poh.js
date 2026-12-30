// El péndulo de Pohl: DPO(1, clase), libre; DPO(2, clase), con el freno; DPO(3, clase), con el motor. Lo usan Mecánica (mec-poh) y Física Aplicada (fai-poh); el dibujo, en af/esq/mec_poh.py
function DPO(p,sel){DIBG(sel,(s,P)=>{const E=DE(P),X=p===3?66:80,Y=80,T0=1.5,GX=200,GY=86,V=31,D=126,R=Math.PI/180;
 // la rueda, girada g grados, con el muelle, cuyo extremo de fuera está en el ángulo b
 const rueda=(g,b=0)=>{DX(E.ru,X,Y,g);const n=2.6+(b-g)/360;E.sp.setAttribute('d',DSP(X,Y,3,18,n,(20+g)*R))};
 if(p<3){const G=p===1?[0,0]:[.36,.8],TT=p===1?[4.6,4.4,6]:[5,5.4,6.2],A=p===1?[42,42,22]:[42,42,42],K=p===1?[0,0,0]:[G[0],G[0],G[1]],f=(k,t)=>A[k]*Math.exp(-K[k]*t)*Math.cos(2*Math.PI*t/T0),cu=(k,t)=>DCU(x=>GY-f(k,(x-GX)/V),GX,GX+Math.min(D,V*t),110),mx=P.l('mx');
  return {T:TT,ini:[0,.7],pinta(k,q,dt){const pr=k===0?f(2,TT[2]-.7):f(k===1&&p===1?1:1,p===1&&k===2?TT[0]+TT[1]-.7:TT[k-1]-.7);
   // en el caso 1 de la parte 1 sigue oscilando; en los demás se lleva a su ángulo y se suelta
   const sig=p===1&&k===1,t=sig?TT[0]+q-.7:q-.7,g=t<0?(dt?DMZ(pr,A[k],DSU(q/.6)):A[k]):f(k,t);rueda(g);const w=sig?9:t;E.cu.setAttribute('d',w>0?cu(k,w):'');E.cv.setAttribute('d',k===2?cu(1,9):'');DA(E.pu,{cx:GX+V*Math.max(0,t),cy:GY-g,r:t>0&&V*t<D?3.6:0});
   if(p===1){DAR(E.fu,X,Y,32,-90+g,-90+g-g*.95,8);DV(E.fu,k===0&&Math.abs(g)>9?1:0);DV(E.le,k===0?1:0);DV(E.lv,k===2?DTR(q,.7,1.1):0);const c=k===1?DTR(q,0,.4):k===2?DTR(q,.7+T0+.2,.7+T0+.6):0;DCO(E.ct,GX,30,GX+V*T0,30);DX(E.lt,GX+V*T0/2,24);DV(E.ct,c);DV(E.lt,c)}
   else{const u=t>0?-(f(k,t+.01)-f(k,t-.01))/.02:0,a=DCL(Math.abs(u)/150,0,1);DV(E.fo,k!==1?a:0);E.fu.setAttribute('d','');DFL(E.fr,X+(u>0?-16:16),Y+48,X+(u>0?-16:16)-Math.sign(u)*(8+26*a),Y+48,8);const w=k!==1&&a>.12?1:0;DV(E.fr,w);DV(E.le,k!==1?1:0);DV(E.lv,k===2?DTR(q,.7,1.1):0);DV(E.im,1);
    const e=k===1?DTR(q,1.2,1.7):0;E.ev.setAttribute('d',DCU(x=>GY-A[1]*Math.exp(-K[1]*(x-GX)/V),GX,GX+D,30));DV(E.ev,e*(mx[0].children.length>1?0:1));if(P.e('tx'))DV(E.tx,e);mx.forEach((o,i)=>{DX(o,GX+V*T0*i,GY-f(1,T0*i));DV(o,k===1&&t>T0*i&&V*T0*i<D+1?1:0)})}}}}
 // con el motor: el movimiento se calcula paso a paso, y a la derecha se apunta la amplitud de cada frecuencia
 const w0=2*Math.PI/1.15,xi=.75,F=[.62,1,1.42],B=9.5,am=r=>B*w0*w0/Math.hypot(w0*w0*(1-r*r),2*xi*r*w0),mr=P.l('mr'),x0=212,y0=132,sx=58,sy=86/am(1),qx=r=>x0+sx*r,qy=r=>y0-am(r)*sy;let g=0,v=0,h=0;
 return {T:[5.4,6,5.6],ini:[0,0],pinta(k,q,dt){if(!dt&&k===0){g=0;v=0}const W=F[k]*w0;for(let j=0;j<6;j++){const d=dt/6;h+=W*d;v+=(-w0*w0*(g-B*Math.cos(h))-2*xi*v)*d;g+=v*d}
  const b=B*Math.cos(h);rueda(g,b*1.3);E.fu.setAttribute('d','');const e=(20+360*2.6+b*1.3)*R,ex=X+18*Math.cos(e),ey=Y+18*Math.sin(e),mx=162+10*Math.sin(-h+1.6),my=Y+34+10*Math.cos(-h+1.6);E.va.setAttribute('d',`M${DF(ex)} ${DF(ey)}L${DF(mx)} ${DF(my)}`);DX(E.ma,mx,my);
  E.re.setAttribute('d',DCU(x=>qy((x-x0)/sx),x0+4,x0+118,60));DV(E.re,k===2?DTR(q,3.4,4.2):0);mr.forEach((o,i)=>{DX(o,qx(F[i]),qy(F[i]));DV(o,i<k||i===k&&q>3.2?1:0)});E.ln.setAttribute('d',`M${DF(qx(F[k]))} ${y0}V${DF(Math.min(y0-1,y0-Math.abs(g)*sy))}`)}}})}
