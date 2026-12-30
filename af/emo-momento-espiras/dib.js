{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_mom.py): la espira se desvía un poco hasta que el dinamómetro la sujeta; en el último caso cambia el ángulo, el campo, las vueltas o el diámetro
for(const p of[1,2,3,4])DIBG('.mo'+p,(s,P)=>{const E=DE(P),X=112,Y=82,R0=30,ca=[...E.ca.children];return {T:[4.6,4.4,p===1?7:5.4],ini:[0,.8],pinta(k,q,dt){
 const z=k===2?DSU((q-.5)/1.2):k===0&&dt?1-DSU(q/.6):0,osc=k===0&&q>.6?Math.exp(-.5*(q-.6))*Math.sin(2.6*(q-.6))*16:0;let a=(p===1?55:90)-osc;if(p===1&&k===2)a=q<.4?55:q<3?DMZ(55,90,DSU((q-.4)/1.4)):q<6?DMZ(90,0,DSU((q-3)/2.2)):DMZ(0,55,DSU((q-6.1)/.8));
 const g=a*Math.PI/180,r=p===4?DMZ(24,42,z):p===3||p===2||p===1?34:34,f=(p===2||p===3?1+z:p===4?r/24:1)*(p===2||p===3?15:p===4?14:26),c=Math.cos(g),n=Math.sin(g),x1=X-r*n,y1=Y-r*c,x2=X+r*n,y2=Y+r*c;
 E.es.setAttribute('d',`M${DF(x1+7*n)} ${DF(y1+7*c)}L${DF(x2-7*n)} ${DF(y2-7*c)}`);DX(E.l1,x1,y1);DX(E.l2,x2,y2);DX(E.ti,x1-13*c-2,y1+14*n+4);E.es.setAttribute('stroke-width',(p===3?3+3*z:4).toFixed(1));
 E.ej.setAttribute('d',`M${X} ${Y}L${DF(X+44*c)} ${DF(Y-44*n)}`);DAR(E.an,X,Y,18,0,-a,5);DX(E.ta,X+27*Math.cos(g/2)+2,Y-27*Math.sin(g/2)+5);DV(E.ta,a>14?1:0);DFL(E.f1,x1,y1-8,x1,y1-8-f,9);DFL(E.f2,x2,y2+8,x2,y2+8+f,9);DX(E.g1,x1-7,y1-6-f*.6);DX(E.g2,x2+7,y2+14+f*.6);DX(E.tn,X+48*c+5,Y-48*n+(a>75?13:6));DV(E.tn,a>24?1:0);
 const T=n*f*r,TM={1:26*34,2:30*34,3:30*34,4:42/24*14*42}[p];DA(E.ba,{width:80*Math.abs(T)/TM});ca.forEach((e,i)=>e.setAttribute('opacity',p===2?(.5+.5*z).toFixed(2):1));
 const d=k===0?(dt?1-DSU(q/.5):0):k===1?DTR(q,.2,.6):1;DV(E.di,d);DFL(E.ff,302,56,302,56-10-26*Math.abs(T)/TM,9);DA(E.ff,{fill:'currentColor',stroke:'currentColor','stroke-width':2.4})}}});
}
