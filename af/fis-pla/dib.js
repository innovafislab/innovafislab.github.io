{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/fis_pla.py). Los puntos, en los ejes del plano: u, cuesta arriba; v, hacia fuera
{const ca=Math.cos(Math.PI/6),sa=.5,Q=(u,v)=>[16+u*ca-v*sa,176-u*sa-v*ca],W=36,fle=(e,a,b)=>DFL(e,...Q(...a),...Q(...b));
// parte 1: la componente paralela del peso, la fuerza que la equilibra y, después, el doble de masa
DIBG('.pl1',(s,P)=>{const E=DE(P),U=118;return {T:[4.8,4.8,5.4],ini:[0,1],pinta(k,q,dt){const m=k===2?1+DSU((q-.5)/1.2):k===0&&dt?2-DSU(q/.6):1,w=W*m,o=[U,19],a=k===0?DTR(q,.3,.8):1,b=k===0?DTR(q,1,1.6):1,c=k===0?0:k===1?DTR(q,.5,1.1):1,F=w*sa;
 DV(E.do,k===2?DTR(q,.2,.5):k===0&&dt?1-DTR(q,0,.4):0);DV(E.di,1);const g=116-F*(k===0?.35:k===1?DMZ(.35,1,c):1)*1.5;E.mu.setAttribute('d',DMU(135,-19,g,-19,9,7));E.ag.setAttribute('d',`M${DF(g)} -25V-13`);E.hi.setAttribute('d',`M46 -19H${DF(g)}`);
 const [x,y]=Q(...o);DFL(E.pe,x,y,x,y+w);DV(E.pe,a);DX(E.tp,x+7,Math.min(y+w+1,170));DV(E.tp,a);fle(E.cc,o,[U-F*b,19]);DV(E.cc,b>.05?1:0);{const [lx,ly]=Q(U-Math.max(F,26)-11,20);DX(E.t1,lx,ly+5);DV(E.t1,b)}DV(E.ma,c);const [cx,cy]=Q(U-F,19);E.cx.setAttribute('d',`M${DF(cx)} ${DF(cy)}L${DF(x)} ${DF(y+w)}`);DV(E.cx,b);
 fle(E.fu,[U+34,44],[U+34+F*Math.max(c,.01)*1,44]);const [fx,fy]=Q(U+34+F/2,58);DX(E.tf,fx,fy+4);DV(E.fu,c);DV(E.tf,c)}}});
// parte 2: el dinamómetro tira cada vez más, el plano aprieta menos y, al final, el carro se despega un poco
DIBG('.pl2',(s,P)=>{const E=DE(P),U=118;return {T:[4.8,4.8,5],ini:[0,1],pinta(k,q,dt){const a=k===0?DTR(q,.3,.8):1,b=k===0?DTR(q,1,1.6):1,c=k===0?DTR(q,1.8,2.4):1,N=W*ca,z=k===0?(dt?1-DSU(q/.5):0):k===1?DSU((q-.4)/3.2):1,h=k===2?3*DSU((q-.3)/.8):k===0&&dt?3*(1-DSU(q/.4)):0,o=[U,19+h];
 DV(E.do,0);E.ca.setAttribute('transform',`translate(0 ${DF(-h)})`);const g=-108+30+30*z*.95+0;E.mu.setAttribute('d',DMU(0,-111,0,g-16,9,7));E.ag.setAttribute('d',`M-6 ${DF(g-16)}H6`);E.hi.setAttribute('d',`M0 ${DF(g-16)}V-44`);
 const [x,y]=Q(...o);DFL(E.pe,x,y,x,y+W);DV(E.pe,a);DX(E.tp,x+8,y+W+18);DV(E.tp,a);fle(E.cc,o,[U,19+h-N*b]);DV(E.cc,b>.05?1:0);{const [lx,ly]=Q(U,19+h-N-10);DX(E.t1,lx+2,ly+4);DV(E.t1,b)}const [cx,cy]=Q(U,19+h-N);E.cx.setAttribute('d',`M${DF(cx)} ${DF(cy)}L${DF(x)} ${DF(y+W)}`);DV(E.cx,b);
 // la fuerza del plano, verde, va pasando al dinamómetro, violeta
 const p=N*(1-z);fle(E.fu,[U+40,0],[U+40,Math.max(p,.5)]);const [fx,fy]=Q(U+52,Math.max(14,p*.7));DX(E.tf,fx,fy+4);DV(E.fu,c*(p>3?1:0));DV(E.tf,k===0?c:0);DX(E.tu,...Q(U+41,p+16));DV(E.tu,k===1?DTR(q,.2,.6)*DCL((p-3)/6,0,1):0);fle(E.fd,[U-17,46],[U-17,46+Math.max(N*z,.5)]);DV(E.fd,N*z>3?1:0);DV(E.ma,k===2?DTR(q,.6,1.1):0)}}});}
}
