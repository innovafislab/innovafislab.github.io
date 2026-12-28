{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/cir_rc.py): una carga despacio, la constante de tiempo y, al final, la onda cuadrada entera
DIBG('.rcc',(s,P)=>{const E=DE(P),X=206,Y=136,H=86,D=118,C=DCA([[24,74],[24,36],[124,36],[124,136],[24,136],[24,74]]);let f=0;return {T:[5.4,4.6,7.4],ini:[0,.7],pinta(k,q,dt){
 // en los dos primeros casos, tau son 30 puntos y 1,1 s; en el último, medio periodo del generador son 30 puntos, seis veces tau
 const m=k===2,ta=m?5:30,V=m?17:27,t=k===1?9:q-.7,x=V*Math.max(0,t),HP=30,v=x=>{if(!m)return 1-Math.exp(-x/ta);const n=Math.floor(x/HP),r=x-n*HP;return n%2?Math.exp(-r/ta):1-Math.exp(-r/ta)},xx=Math.min(D,x),w=t>0?v(xx):q<.5&&dt?(1-DSU(q/.5)):0,i=t>0&&k!==1&&x<D?(v(x+.2)-v(x))/.2*ta:0;
 f+=dt*(m?16:40)*i;DCO_(E.io,C,f,Math.abs(i)>.03?Math.min(1,Math.abs(i)*3):0);E.fu.setAttribute('d',m?`M${X} ${Y}`+[0,1,2,3].map(n=>`${n%2?'':`V${Y-H}`}H${X+HP*(n+1)-(n===3?2:0)}${n%2?'':`V${Y}`}`).join(''):`M${X} ${Y-H}H${X+D+4}`);
 E.cu.setAttribute('d',t>0?DCU(x=>Y-H*v(x-X),X,X+xx,m?160:70):'');DA(E.pu,{cx:X+xx,cy:Y-H*w,r:t>0&&k!==1&&x<D?3.6:0});const c=k===1?1:w;['mas','men'].forEach(h=>[...E[h].children].forEach((e,z)=>{const n=[1,0,2,3][h==='mas'?z>>1:z];DV(e,DTR(c*4,n+.1,n+.9))}));DV(E.ta,k===1?DTR(q,.3,.7):0)}}});
}
