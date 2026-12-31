{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_dar.py): z va de 0, despacio, a 1, deprisa. En la tubería por dentro, las líneas son capas de agua; al ir deprisa se deshacen en remolinos, que giran y avanzan
DIBG('.dar',(s,P)=>{const E=DE(P),co=P.l('co'),ni=P.l('ni'),ca=P.l('ca'),X=56,W=238,Y=130,A=42,pa=[...E.pa.children].map((e,i)=>({e,l:i%5,u:(i*.618%1)*(W+40)-20})),C=DCA([[15,98],[318,98]]),rm=P.l('rm').map((e,i)=>({e,u:i*(W+40)/7-20,v:[.3,.68,.42,.74,.28,.6,.36][i],r:[10,13,8,11,12,9,13][i],s:i%2?1:-1}));let h=0,f=0;
 return {T:[5,5.2,6.6],ini:[0,1],pinta(k,q,dt){const z=k===2?DSU((q-.4)/1.8):k===0&&dt?1-DSU(q/.9):0,a=DMZ(27,36,z),b=DMZ(40,78,z),R=(i,u)=>{const g=2*Math.PI*(u/58+h*.9)+i*2.3;return[X+u+9*z*Math.cos(g),Y+A*(i+.5)/5+(i%4?9:5)*z*Math.sin(g)]};h+=dt;
  co.forEach((e,i)=>{const y=a+(b-a)*i/5,x=76+38*i;DA(e,{y,height:92-y});ni[i].setAttribute('d',`M${x} ${DF(y)}H${x+8}`)});E.l1.setAttribute('d',`M85 ${DF(a)}H316`);E.l2.setAttribute('d',`M275 ${DF(b)}H316`);DCO(E.hf,312,a,312,b,Math.min(7,(b-a)*.36));DX(E.th,320,(a+b)/2);f+=dt*DMZ(34,86,z);DCO_(E.fu,C,f);
  ca.forEach((e,i)=>{let d='';for(let u=-20;u<=W+20;u+=z>.02?4:258){const p=R(i,u);d+=(d?'L':'M')+DF(X+u)+' '+DF(p[1])}e.setAttribute('d',d);DV(e,.6*(1-DTR(z,.2,.8)))});
  for(const o of rm){o.u+=dt*88;if(o.u>W+20)o.u-=W+40;o.e.setAttribute('d',DSP(X+o.u,Y+A*o.v,1.5,o.r,1.35*o.s,h*6*o.s));DV(o.e,DTR(z,.4,1))}
  for(const o of pa){const r=(o.l-2)/2.5;o.u+=dt*DMZ(62*(1-r*r),96*(1-.3*r*r),z);if(o.u>W+20)o.u-=W+40;DX(o.e,...R(o.l,o.u))}}}});
}
