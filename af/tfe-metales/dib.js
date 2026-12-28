{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/tfe_met.py): cuánto se agitan los átomos va con la temperatura. Con el mismo calor, el cobre sube 2,3 veces más que el aluminio
DIBG('.mtl',(s,P)=>{const E=DE(P),L=[E.a0,E.a1].map(g=>[...g.children].map((e,i)=>({e,x:+e.getAttribute('cx'),y:+e.getAttribute('cy'),i}))),XT=[158+72+11,262+66+11];let h=0;return {T:[5,5,6],ini:[2,4.6],pinta(k,q,dt){h+=dt;
 const b=k===0&&dt?1-DSU(q/.6):0,u=k===0?Math.max(b,DCL((q-.9)/3.8,0,1)):1,j=k===2?DCL((q-1)/3.8,0,1):0,z=k===2?1-DSU(q/.7):0;E.te.setAttribute('d',`M110 98V${DF(92-52*u)}`);DV(E.fl,k===0||k===2&&j>0&&j<1?.55+.45*Math.sin(h*7):.3);
 const t=k===0?[.12+.18*b,.12+.68*b]:k===1?(v=>[v,v])(.12+.38*DSU((q-.3)/1.2)):[DMZ(.12,.42,j)+.38*z,DMZ(.12,.81,j)+.38*z];
 L.forEach((l,n)=>{const a=(n?1.7:1.2)*(.35+1.5*Math.sqrt(t[n]));for(const o of l)DA(o.e,{cx:o.x+a*Math.sin(h*(15+o.i%5)+o.i*2.1),cy:o.y+a*Math.cos(h*(13+o.i%4)+o.i*1.3)});DV(l[0].e.parentNode,k===0?.4:1);E['t'+n].setAttribute('d',`M${XT[n]} 104V${DF(104-72*t[n])}`);DV(E['t'+n],k===0?.4:1)});DV(E.mq,k===2?DTR(q,.4,.8):0)}}});
}
