{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_vib.py): el modo fundamental desde el principio; luego, con menos longitud y, con la de antes, con más tensión. Se queda quieto con el hilo arriba
DIBG('.vib',(s,P)=>{const E=DE(P),Y=48,A=40;let h=0;return {T:[4.4,5.2,5.2],ini:[0,0],pinta(k,q,dt){
 const a=k===1?DSU((q-.5)/1.1):k===2?1-DSU((q-.1)/.9):0,b=k===2?DSU((q-1.3)/1.1):k===0&&dt?1-DSU(q/.6):0,l=222-78*a,t=1+1.25*b,fr=222/l*Math.sqrt(t),B=A+l,n=Math.PI/l,z=k===2&&q>4.4?DSU((q-4.4)/.5):0;h+=dt*fr*.72*(1-z);
 // al pararse, el hilo llega arriba, para que la viñeta final enseñe los dos extremos de la vibración
 let c=Math.cos(2*Math.PI*h);c=c+(1-c)*z;
 E.h2.setAttribute('d',`M${DF(B)} ${Y}H300`);DX(E.q2,B,Y);DCO(E.cl,A,Y+52,B,Y+52);DX(E.tl,(A+B)/2,Y+52);DFL(E.te,300,Y,318+13*(t-1),Y,9);DX(E.tt,309+6.5*(t-1),Y-10);DA(E.ba,{width:DCL(50*fr,0,118)});
 E.su.setAttribute('d',DCU(x=>Y-24*c*Math.sin(n*(x-A)),A,B,50));E.su2.setAttribute('d',DCU(x=>Y+24*Math.sin(n*(x-A)),A,B,50)+DCU(x=>Y-24*Math.sin(n*(x-A)),A,B,50));E.su2.setAttribute('opacity',.45)}}});
}
