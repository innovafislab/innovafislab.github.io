{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/amp_cel.py): cuantas más líneas, más campo. Parte 1: al doble de tensión; parte 2: al doble de separación
for(const p of[1,2])DIBG('.ce'+p,(s,P)=>{const E=DE(P),B=201,Y0=30,li=P.l('li'),ne=[...E.men.children],ma=[...E.pl.children].slice(1);return {T:[5,6],ini:[0,.2],pinta(k,q,dt){
 const c=k===0?DTR(q,.6,2.2):1,z=k===1?DSU((q-.7)/1.8):k===0&&P.w?1-DSU(q/.6):0,x=p===1?97:DMZ(137,73,z),e=(k===0?(q<.6&&P.w?(p===1?1+z:1/(1+z)):c):1)*(p===1?(k===1?1+z:1):k===1?1/(1+z):1),n=p===1?4*e:8*e,on=i=>[2,5,0,7,1,3,4,6].indexOf(i);
 DX(E.pl,x,0);for(let i=0;i<8;i++){const o=DTR(n,on(i)+.2,on(i)+.9);DV(ne[i],o);DV(ma[2*i],o);DV(ma[2*i+1],o);DFL(li[i],x+5,Y0+7+i*13,B-5,Y0+7+i*13,7);DV(li[i],o)}
 const m=(x+B)/2;DX(E.te,m,0);DX(E.pi,m,0);E.ci.setAttribute('d',`M${DF(x-3)} 134V166H${DF(m-4)}M${DF(m+5)} 166H${B+3}V134`);DCO(E.dd,x,148,B,148);const b=p===2&&k===1&&z>.5;for(const h of['d1','d2'])DX(E[h],m+(p===1?26:0),p===1?144:143);DV(E.d1,b?0:1);DV(E.d2,b?1:0);const w=p===1&&k===1&&z>.5;DV(E.v1,w?0:1);DV(E.v2,w?1:0);
 const h=(p===1?47:94)*e;DA(E.ba,{y:134-h,height:h})}}});
}
