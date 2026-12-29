/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- los dibujos de la guía, en movimiento ----- */
// Parte 1: el filamento por dentro. En frío los átomos vibran poco; con una corriente grande el filamento se calienta, vibran más y los electrones pasan peor. Parte 2: la temperatura sube al doble, y la radiación y la tensión de la termopila, dieciséis veces. Los números, en af/esq/cua_ste.py; lo común, en common/cua_dib.js
{const col=(z,A=[166,58,36],B=[255,150,30])=>'rgb('+A.map((a,i)=>Math.round(a+(B[i]-a)*z)).join()+')';
DIBG('.sdp1',(s,P)=>{const fil=P.e('fil'),hal=P.e('hal'),rot=P.e('rot').children,at=[...P.e('ato').children].map((e,i)=>({e,x:+e.getAttribute('cx'),y:+e.getAttribute('cy'),a:i*2.4,b:i*1.7+1,w:10+(i*7%5)})),el=[...P.e('ele').children].map((e,i)=>({e,j:[0,3,2,1,0,2,3][i],f:[.05,.3,.5,.75,.55,0,.8][i]}));let h=0,z=0;
 return {T:[4.8,5.2,5],ini:[0,1],pinta(k,q,dt){z=k===1?DSU((q-.4)/1.8):k===2?1-DSU((q-.2)/1.6):0;h+=dt;const A=.5+3.1*z;for(const a of at){a.e.setAttribute('cx',(a.x+A*Math.sin(a.w*h+a.a)).toFixed(2));a.e.setAttribute('cy',(a.y+A*Math.cos((a.w+2.3)*h+a.b)).toFixed(2))}
  // los electrones van de lado a lado entre las filas de átomos; en caliente, más despacio y dando tumbos
  el.forEach((o,i)=>{o.f=(o.f+dt*(.42-.29*z))%1;const f=o.f;o.e.setAttribute('cx',(272-56+112*f+z*3.5*Math.sin(7*h+i*2)).toFixed(2));o.e.setAttribute('cy',(83-33+22*o.j+z*4.5*Math.sin(5.3*h+i*1.3)).toFixed(2))});
  fil.setAttribute('stroke',col(z,[110,118,128]));hal.setAttribute('opacity',(.5*z).toFixed(2));rot[0].style.visibility=z<.5?'visible':'hidden';rot[1].style.visibility=z<.5?'hidden':'visible'}}});
DIBG('.sdp2',(s,P)=>{const E={};for(const k of['fil','hal','col','vte','x1','x2'])E[k]=P.e(k);const rad=[...P.e('rad').children],Y=[52,74,96];let h=0;
 return {T:[5,5.4],ini:[0,1.4],pinta(k,q,dt){const z=k?DSU((q-.5)/2.2):1-DSU(q/1.3),t=!dt&&!k?.5:.5+.5*z,p=t**4;h+=dt*1.5;E.col.setAttribute('d',`M11 124V${DF(124-90*t)}`);E.vte.setAttribute('d',`M290 124V${DF(124-92*p)}`);E.fil.setAttribute('stroke',col(2*t-1));E.hal.setAttribute('opacity',(.08+.5*p).toFixed(2));
  rad.forEach((e,i)=>e.setAttribute('d',DONDA(116,Y[i],190,Y[i],3.2,1.7*Math.sqrt(16*p),h+i*.13)));const v=k?DTR(q,2.7,3.1):1-DTR(q,0,.35);for(const e of[E.x1,E.x2]){e.style.opacity=(!dt&&!k?0:v).toFixed(2)}}}})}
}/*dib-fin*/
