{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_rot.py): c, lo que baja el centro, que va con el cuadrado de la velocidad; r, lo lejos que está la gota del eje
DIBG('.rot',(s,P)=>{const E=DE(P),X=112,A=62,Y=84,x=214,y=82,H=40;let h=0;return {T:[4.8,6,6.2],ini:[0,.7],pinta(k,q,dt){
 const c=k===0?(dt?q<.6?27*(1-DSU(q/.6)):15*DSU((q-.9)/1.8):15):k===1?15:DMZ(15,27,DSU((q-.6)/2)),r=k===0?34:k===1?(q<4.4?DMZ(34,0,DSU(q/1.1))+34*DSU((q-1.6)/2.6):34):34,S=u=>Y+c-3*c/A/A*u*u;h+=dt*Math.sqrt(c/27)*1.15;
 const d=DCU(u=>S(u-X),X-A,X+A,40);E.su.setAttribute('d',d);E.agu.setAttribute('d',d+`V148H${X-A}Z`);DCO(E.cc,X,Y,X,Y+(c<8?0:c));DX(E.tc,X,Y+c/2);DV(E.tc,DTR(c,7,10));DA(E.gi,{cx:X+22*Math.cos(2*Math.PI*h),cy:24+6*Math.sin(2*Math.PI*h)});DA(E.go,{cx:X+r,cy:S(r),r:k===0?0:4.6});
 const w=H*6*c/A/A*r,a=Math.atan2(w,H),u=Math.cos(a),v=-Math.sin(a);DV(E.zo,k===0?(dt?1-DTR(q,0,.4):0):k===1?DTR(q,.1,.5):1);{const p=[x-38*u,y-38*v],r2=[x+40*u,y+40*v],w=(a,m)=>`${DF(a[0]-m*v)} ${DF(a[1]+m*u)}`;E.ta.setAttribute('d',`M${DF(p[0])} ${DF(p[1])}L${DF(r2[0])} ${DF(r2[1])}`);E.tw.setAttribute('d',`M${DF(p[0])} ${DF(p[1])}L${DF(r2[0])} ${DF(r2[1])}L${w(r2,13)}L${w(p,13)}Z`);DX(E.tu,r2[0],r2[1])}E.g1.setAttribute('d',`M${x} ${y+H}H${DF(x+w)}V${y}`);DFL(E.fc,x,y,x+w,y,8);DFL(E.fs,x,y,x+w,y+H,9);DX(E.tf,x+Math.max(w,6)+7,y);DV(E.tf,w>5?1:0);DX(E.ts,x+Math.max(w,8),y+H+17)}}});
}
