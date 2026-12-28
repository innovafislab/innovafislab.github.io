{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/amp_esp.py): el haz sale del cañón, abajo, hacia la izquierda; el radio es proporcional a la raíz de la tensión e inverso al campo
DIBG('.esp',(s,P)=>{const E=DE(P),X=150,YB=146,el=[...E.el.children],BB=[1,1,1.5,1],VV=[1,1,1,1.7];let h=0;return {T:[5.2,4.8,4.8,5],ini:[0,.2],pinta(k,q,dt){
 const j=(k+3)%4,z=dt||k?DSU((q-.3)/1.2):1,b=DMZ(BB[j],BB[k],z),v=DMZ(VV[j],VV[k],z),r=40*Math.sqrt(v)/b,cy=YB-r;h+=dt*(k===0?.55:1.5)*Math.sqrt(v)*40/r;
 // a: ángulo recorrido desde el cañón; en el primer caso el haz se va haciendo
 const w=k===0?DCL((q-.2)*1.35,0,2*Math.PI):2*Math.PI,pt=a=>[X-r*Math.sin(a),cy+r*Math.cos(a)],[mx,my]=pt(w),fin=w>6.28;E.ha.setAttribute('d',fin?`M${X} ${YB}A${DF(r)} ${DF(r)} 0 1 1 ${X+.1} ${YB}`:w>.02?`M${X} ${YB}A${DF(r)} ${DF(r)} 0 ${w>Math.PI?1:0} 1 ${DF(mx)} ${DF(my)}`:'');
 el.forEach((e,i)=>{const a=(h+i*2*Math.PI/9)%(2*Math.PI);DX(e,...pt(a));DV(e,k&&a<w?1:0)});
 const o=k===0?DTR(q,.3,.6):0,c=Math.cos(w),n=Math.sin(w);DFL(E.ve,mx,my,mx-28*c,my-28*n);DFL(E.fu,mx,my,mx+26*n,my-26*c);DX(E.tv,mx-62*c,my-40*n+4);DX(E.tf,mx+50*n,my-38*c+4);for(const e of[E.ve,E.fu,E.tv,E.tf])DV(e,o*(w<6?1:0));
 const u=k?DTR(q,.2,.6):0;DFL(E.ra,X,cy,X+r*.72,cy-r*.7,7);DX(E.tr,X+r*.36-9,cy-r*.35-5);DV(E.ra,u);DV(E.tr,u);DA(E.ca,{opacity:.55*b});DA(E.bb,{y:126-48*b,height:48*b});DA(E.bv,{y:126-48*v,height:48*v})}}});
}
