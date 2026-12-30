{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/amp_esp.py): el haz sale del cañón, abajo, hacia la izquierda. El radio es proporcional a la velocidad e inverso al campo; la fuerza, al producto de los dos. En el primer caso, las flechas van con la punta del haz; después, en el punto de la izquierda
DIBG('.esp',(s,P)=>{const E=DE(P),X=150,YB=146,el=[...E.el.children],BB=[1,1,1.5,1],VV=[1,1,1,1.4];let h=0;return {T:[5.2,4.8,4.8,5.4],ini:[0,.2],pinta(k,q,dt){
 const j=(k+3)%4,z=dt||k?DSU((q-.3)/1.2):1,b=DMZ(BB[j],BB[k],z),v=DMZ(VV[j],VV[k],z),r=40*v/b,cy=YB-r;h+=dt*(k===0?.55:1.5)*v*40/r;
 // w: ángulo recorrido desde el cañón; en el primer caso el haz se va haciendo
 const w=k===0?DCL((q-.2)*1.35,0,2*Math.PI):2*Math.PI,pt=a=>[X-r*Math.sin(a),cy+r*Math.cos(a)],[mx,my]=pt(w),fin=w>6.28;E.ha.setAttribute('d',fin?`M${X} ${YB}A${DF(r)} ${DF(r)} 0 1 1 ${X+.1} ${YB}`:w>.02?`M${X} ${YB}A${DF(r)} ${DF(r)} 0 ${w>Math.PI?1:0} 1 ${DF(mx)} ${DF(my)}`:'');
 el.forEach((e,i)=>{const a=(h+i*2*Math.PI/9)%(2*Math.PI);DX(e,...pt(a));DV(e,k&&a<w?1:0)});
 const a=k?Math.PI/2:Math.min(w,2*Math.PI),[ax,ay]=pt(a),c=Math.cos(a),n=Math.sin(a),lv=26*v,lf=20*v*b,o=k===0?DTR(q,.3,.6)*(w<6?1:0):DTR(q,0,.4)||(k>1?1:0);DFL(E.ve,ax,ay,ax-lv*c,ay-lv*n);DFL(E.fu,ax,ay,ax+lf*n,ay-lf*c);DX(E.tv,ax-(lv+3)*c-(k?10:12*n),ay-(lv+3)*n+(k?7:5+10*c));DX(E.tf,k?ax+lf*.55:ax+(lf+10)*n,k?ay+17:ay-(lf+12)*c+5);for(const e of[E.ve,E.fu,E.tv,E.tf])DV(e,o);
 const u=k?DTR(q,.2,.6)||(k>1?1:0):0;DFL(E.ra,X,cy,X+r*.72,cy-r*.7,7);DX(E.tr,X+r*.36+9,cy-r*.35+9);DV(E.ra,u);DV(E.tr,u);DX(E.th,X,cy-r-7);DV(E.th,k?1:DTR(q,4.4,4.9));DA(E.ca,{opacity:.55*b});DA(E.bb,{y:120-48*b,height:48*b});DA(E.bv,{y:120-48*v,height:48*v})}}});
}
