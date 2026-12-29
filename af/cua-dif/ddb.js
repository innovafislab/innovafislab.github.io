/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- el dibujo de la guía, en movimiento ----- */
// Los electrones salen del filamento, se aceleran y siguen como ondas hasta el grafito. Cada familia de planos da dos puntos en la pantalla, perpendiculares a los planos; al girar el cristal, los puntos giran con él y pintan el anillo. Los números, en af/esq/cua_dif.py; lo común, en common/cua_dib.js
{const G={y:66,g:122,s:206,c:288,R:[36,20.8],x:92,l:147},xs=h=>G.s+16*Math.sqrt(1-(h/48)**2),ver=(e,v)=>{e.style.visibility=v>.01?'visible':'hidden';e.style.opacity=v.toFixed(2)};
DIBG('.ddb',(s,P)=>{const E={};for(const k of['sbe','ond','red','f1','f2','t1','t2','t3','c1','c2','a1','a2','pz1','pz2','D1','D2'])E[k]=P.e(k);const el=[...P.e('ele').children];let h=0,w=0;
 // el anillo i (0, el de fuera), pintado hasta el giro g, en grados, con el radio en la proporción e
 const anillo=(i,g,e)=>{const r=G.R[i]*e,a=(i?0:-90)*Math.PI/180,b=g*Math.PI/180,q=t=>DF(G.c+r*Math.cos(t))+' '+DF(G.y+r*Math.sin(t)),k=i+1;E['a'+k].setAttribute('d',g<1?'':[a,a+Math.PI].map(z=>`M${q(z)}A${DF(r)} ${DF(r)} 0 0 1 ${q(z+b)}`).join(''));
  [0,1].forEach(j=>E['pz'+k].children[j].setAttribute('transform',`translate(${q(a+b+j*Math.PI)})`));E['c'+k].setAttribute('d',`M${G.g+4} ${G.y}L${DF(xs(r))} ${DF(G.y-r)}M${G.g+4} ${G.y}L${DF(xs(r))} ${DF(G.y+r)}`);
  const c=E['D'+k].children,y=i?155:127;c[0].setAttribute('d',`M${DF(G.c-r)} ${G.y+3}V${y+4}`);c[1].setAttribute('d',`M${DF(G.c+r)} ${G.y+3}V${y+4}`);c[2].setAttribute('d',`M${DF(G.c-r+5)} ${y}H${DF(G.c+r-5)}`);c[3].setAttribute('transform',`translate(${DF(G.R[i]-r)} 0)`);c[4].setAttribute('transform',`translate(${DF(r-G.R[i])} 0)`)};
 return {T:[4.6,5.4,5.4,5.2],ini:[0,1],pinta(k,q,dt){const v=k===3?DSU((q-.4)/1.8):k===0?1-DSU(q/.6):0,e=1-.24*v,u=1+.3*v;h+=dt*1.6*u;w+=dt*.75*u;
  const g=180*DSU((q-.4)/2.9),n=k===0?1-DTR(q,0,.6):1;
  // electrones: del filamento al ánodo, cada vez más deprisa
  el.forEach((c,i)=>{const t=(w+i/3)%1;c.setAttribute('cx',DF(38+38*t*t));c.setAttribute('opacity',DF(Math.min(1,t*6,(1-t)*8)))});E.ond.setAttribute('d',DONDA(77,G.y,117,G.y,5/e,4,h));ver(E.sbe,k===3?DTR(q,.2,.6):0);
  E.red.setAttribute('transform',`translate(${G.x} ${G.l}) rotate(${DF(k===1||k===2?g:0)})`);
  const a=k===1?1:0,b=k===2?1:0,z=DTR(q,0,.35),y=DTR(q,3.3,3.7);
  // al final, cada familia de planos con el anillo que da: es la imagen que se queda
  const F=.85*(k===3?DTR(q,2.6,3.1):k===0&&dt?1-DTR(q,0,.4):0);ver(E.f1,a?z:k===2?1-z:F);ver(E.f2,b?z:k===3?Math.max(1-z,F):F);ver(E.t1,a?z:0);ver(E.t2,b?z:0);ver(E.t3,F/.85);
  anillo(0,k===1?g:180,k===0?1:e);anillo(1,k===2?g:180,k===0?1:e);
  // lo que ya está pintado se queda; al volver a empezar se apaga poco a poco
  const A=k===1?1:n,B=k<1?n:k===1?0:1;ver(E.a1,A);ver(E.a2,B);ver(E.pz1,a&&g<180?z:0);ver(E.pz2,b&&g<180?z:0);ver(E.c1,(k===1?z:n)*(k===2?1-.65*z:k===3?.35+.65*z:1));ver(E.c2,k===2?z:B);ver(E.D1,k===1?y:n*(k===2?1-.6*z:k===3?.4+.6*z:1));ver(E.D2,k===2?y:B)}}})}
}/*dib-fin*/
