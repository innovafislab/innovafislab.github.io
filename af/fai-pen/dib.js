{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fai_pen.py). El movimiento es el de verdad, con el seno del ángulo: 12 y 60 grados. Con 60, el periodo es un 7 % mayor, y a la sexta vuelta ya se nota
DIBG('.pgr',(s,P)=>{const E=DE(P),Y=14,L=96,W=38,R=Math.PI/180,X=[66,230],A0=[12*R,60*R],T0=1.15,w2=(2*Math.PI/T0)**2;let a=[...A0].map(v=>-v),v=[0,0],n=[0,0],M=[[],[]],t0=0;
 const paso=dt=>{for(let j=0;j<8;j++)for(const i of[0,1]){const u=v[i];v[i]-=w2*Math.sin(a[i])*dt/8;a[i]+=v[i]*dt/8;t0+=i?0:dt/8;if(u<0&&v[i]>=0)M[i].push(t0)}};
 return {T:[4.8,4.6,9.4],ini:[0,.4],pinta(k,q,dt){
  // casos 1 y 2: se llevan a su ángulo y, en el 2, se sueltan a la vez
  if(k===0){if(!dt){a=A0.map(v=>-v);v=[0,0]}else paso(dt)}
  else if(k===1){if(!dt||!q)n=[...a];const z=DSU(q/.8);a=n.map((x,i)=>DMZ(x,-A0[i],z));v=[0,0]}
  else{if(!dt||!q){a=A0.map(v=>-v);v=[0,0];t0=0;M=[[],[]]}else if(q>.6)paso(dt)}
  const f=k<2?1:0;['a','b'].forEach((h,i)=>{const x=X[i]+L*Math.sin(a[i]),y=Y+L*Math.cos(a[i]),c=-W*Math.sin(a[i]),g=(e,m)=>DFL(e,x,y,x+m*Math.cos(a[i]),y-m*Math.sin(a[i]));E[h+'h'].setAttribute('d',`M${X[i]} ${Y}L${DF(x)} ${DF(y)}`);DX(E[h+'e'],x,y);DFL(E[h+'p'],x,y,x,y+W);g(E[h+'c'],c);DV(E[h+'p'],f);DV(E[h+'c'],f&&Math.abs(c)>2?1:0);
   if(i){g(E.bq,-W*a[i]);DV(E.bq,k===1?DTR(q,1.2,1.7):0)}});
  DV(E.tp,f);DV(E.tc,k===0?1:0);DV(E.tq,k===1?DTR(q,1.2,1.7):0);const b=k===1?DTR(q,.8,1.1):0;DAR(E.an,X[1],Y,40,90,150,6);DV(E.an,b);DV(E.ta,b);
  DV(E.li,k===2?1:0);const p=(z,s)=>z.filter(x=>x*37<300).map(x=>`M${DF(20+37*x)} ${s>0?186:177}v${s>0?9:9}`).join('');E.m1.setAttribute('d',p(M[0],-1));E.m2.setAttribute('d',p(M[1],1))}}});
}
