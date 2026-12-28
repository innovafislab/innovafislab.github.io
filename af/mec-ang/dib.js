{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/mec_ang.py): la masa baja lo que se desenrolla del canal, de radio 28. Se suelta el plato, que gira con aceleración constante, y la pantalla llega a la puerta en 3 s. Con el doble de masa, el doble de aceleración
for(const p of[1,2,3])DIBG('.an'+p,(s,P)=>{const E=DE(P),X=112,Y=64,D=Math.PI/180,F=96,ra=[...E.ra.children],mr=[...E.mr.children],pt=(g,k=1)=>[X+88*k*Math.cos(g*D),Y+37*k*Math.sin(g*D)],yh=Y-3-28*37/88;return {T:[5.6,5.6,6.2],ini:[0,.8],pinta(k,q,dt){
 const m=k===2&&p===3?DSU((q-.1)/.5):k===0&&p===3&&dt?1-DSU(q/.5):0,T0=k===2&&p===3?3/Math.SQRT2:3,t=dt||k||q?DCL(q-1,0,9):0,v=2*F/T0,g=q<.8&&dt?F+v*.32:0,a=q<.8?g*(1-DSU(q/.8)):t<T0?F*(t/T0)**2:F+v/3*(1-Math.exp(-3*(t-T0))),y=70+a*D*28,te=Math.min(t,T0)/T0;
 ra.forEach((e,i)=>{const [x,w]=pt(45*i+a,.93);DA(e,{cx:x,cy:w})});DX(E.ma,256,y);E.hi.setAttribute('d',`M256 ${DF(yh+10)}V${DF(y)}`);DV(E.m2,m);E.pe.setAttribute('transform',`translate(0 ${DF(22*m)})`);DV(E.pe,k===0?1:0);DFL(E.fh,X,yh,X+30+20*m,yh,9);
 const h=[pt(66+a),pt(84+a),pt(84+a,1.16),pt(66+a,1.16)];E.pn.setAttribute('d','M'+h.map(o=>DF(o[0])+' '+DF(o[1])).join('L')+'Z');DV(E.tn,1-DTR(a,4,14));const co=84+a>=180&&66+a<=184;DV(E.hz,co?.25:1);
 const n=p===3?.5+.5*m:te;DA(E.b1,{width:120*n});DA(E.b2,{width:120*(p===1?te*te:n)});
 mr.forEach((e,i)=>DV(e,k===2&&p===1&&q>1&&t>=T0*i/4-.01?1:0));if(p<3)DV(E.tk,k===2&&q>1&&t>=T0/2?1:0)}}});
}
