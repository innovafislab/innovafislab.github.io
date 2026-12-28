{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_sol.py): g, el ángulo entre los rayos y el panel; d, la distancia del cuadrado a la fuente
DIBG('.sol',(s,P)=>{const E=DE(P),X=100,Y=80,l=44,ra=P.l('ra'),x=190,y=75,cua=(u,h)=>{const k=h*.42;return[[u-k,y-h/2+k*.62],[u+k,y-h/2-k*.62],[u+k,y+h/2-k*.62],[u-k,y+h/2+k*.62]]},cam=q=>'M'+q.map(p=>DF(p[0])+' '+DF(p[1])).join('L')+'Z';return {T:[3.8,6.4,6.2],ini:[1,2.8],pinta(k,q,dt){
 const g=k===1?(q<4.4?DMZ(90,24,DSU((q-.5)/2)):DMZ(24,90,DSU((q-4.6)/1.4))):90,a=g*Math.PI/180,c=Math.cos(a),n=Math.sin(a),d=k===2?DMZ(56,112,DSU((q-.6)/2.4)):k===0&&dt?DMZ(112,56,DSU(q/.7)):56,z=(d-56)/56;
 E.pa.setAttribute('d',`M${DF(X-l*c)} ${DF(Y+l*n)}L${DF(X+l*c)} ${DF(Y-l*n)}`);ra.forEach((e,i)=>{const w=13*(i-3),t=Math.abs(w)<l*n-1,x1=t?X-w/Math.tan(a)-3:X+62;DFL(e,12,Y+w,k===0&&dt?DMZ(12,x1,DCL(q/.9,.02,1)):x1,Y+w,7);DV(e,t?1:.3)});
 DAR(E.an,X,Y,27,0,-g,7);DX(E.ta,X+41*Math.cos(a/2)+2,Y-41*Math.sin(a/2)+5);
 const A=cua(x+56,30),B=cua(x+d,30*d/56);E.q1.setAttribute('d',cam(A));E.q2.setAttribute('d',z>.02?cam(B):'');E.co.setAttribute('d',B.map(p=>`M${x} ${y}L${DF(p[0])} ${DF(p[1])}`).join(''));{const h=30*d/56,m=h*.42,u=x+d;E.qm.setAttribute('d',z>.99?`M${DF(u-m)} ${DF(y+m*.62)}L${DF(u+m)} ${DF(y-m*.62)}M${u} ${DF(y-h/2)}V${DF(y+h/2)}`:'')}
 const v=DTR(z,.9,1);DV(E.d2,v);DV(E.t2,v);DA(E.ba,{width:114*n*(56/d)**2})}}});
}
