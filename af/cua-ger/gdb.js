/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- el dibujo de la guía, en movimiento ----- */
// La barra se calienta, los átomos se agitan más y cada vez más electrones saltan a la banda de conducción. Los mismos que han saltado son los que se mueven por la barra, con los huecos que dejan; como la corriente es la misma, cuantos más son, más despacio van y menos tensión hace falta. Los números, en af/esq/cua_ger.py; lo común, en common/cua_dib.js
{const G={x:36,y:62,w:112,h:42,b:204,c:24,v:102,H:32,O:[9,2,12,5,0,7,10,3]},N=G.O.length,XE='http://www.w3.org/2000/svg';
DIBG('.gdb',(s,P)=>{const col=P.e('col'),agu=P.e('agu'),at=[...P.e('ato').children].map((e,i)=>({e,x:+e.getAttribute('cx'),y:+e.getAttribute('cy'),a:i*2.4,b:i*1.7+1,w:9+(i*7%5)})),lig=[...P.e('lig').children],hva=[...P.e('hva').children];
 // en la barra, tantos electrones y huecos como caben
 const mas=c=>{const g=P.e(c);while(g.children.length<N)g.append(g.children[0].cloneNode());return [...g.children]},el=mas('ele'),hu=mas('hue'),u=G.O.map(()=>0),fa=G.O.map((_,i)=>(i*.382+.12)%1);let h=0,d=0;
 return {T:[4.4,4.8,4.6,5],ini:[0,1],pinta(k,q,dt){
  // z, de 0, en frío, a 1, en caliente; n, los electrones que han saltado
  const z=k===0?(dt?1-DSU(q/1.3):0):k===1?.62*DSU((q-.3)/3.6):k===2?.62:.62+.38*DSU((q-.2)/2.2),n=1+(N-1)*(Math.exp(2*z)-1)/(Math.exp(2)-1);h+=dt;d+=dt*.62/Math.pow(n,.8);
  col.setAttribute('d',`M8 128V${DF(120-44*z)}`);agu.style.transform=`rotate(${DF(48-88*(1-1/n)/(1-1/N))}deg)`;const A=.35+1.5*z;for(const a of at){a.e.setAttribute('cx',(a.x+A*Math.sin(a.w*h+a.a)).toFixed(2));a.e.setAttribute('cy',(a.y+A*Math.cos((a.w+2.3)*h+a.b)).toFixed(2))}
  G.O.forEach((j,i)=>{const s=n>i+.6?1:0;u[i]=dt?cl(u[i]+(s?1:-1)*dt*3.2,0,1):s;const p=DSU(u[i]),y0=G.v+9.5+13*(j/7|0),y1=G.c+G.H/2+(i%2?5:-5);lig[j].setAttribute('cy',DF(y0+(y1-y0)*p));lig[j].setAttribute('cx',DF(G.b+9+13*(j%7)+(u[i]===1?2.2*Math.sin(2.1*h+i*1.9):0)));hva[j].style.visibility=u[i]>.12?'visible':'hidden';
   // los electrones van al revés que la corriente, y los huecos, con ella
   const f=(fa[i]+d)%1,o=p*Math.min(1,f*9,(1-f)*9),ye=G.y+7+14*(i%3)+((i%3)<2?7:-7)*(i%2),yh=G.y+7+14*((i+1)%3)+(((i+1)%3)<2?7:-7)*(i%2);el[i].setAttribute('cx',DF(G.x+G.w-5-(G.w-10)*f));el[i].setAttribute('cy',DF(ye));el[i].setAttribute('opacity',o.toFixed(2));hu[i].setAttribute('cx',DF(G.x+5+(G.w-10)*((f+.37)%1)));hu[i].setAttribute('cy',DF(yh));const g=(f+.37)%1;hu[i].setAttribute('opacity',(p*Math.min(1,g*9,(1-g)*9)).toFixed(2))})}}})}
}/*dib-fin*/
