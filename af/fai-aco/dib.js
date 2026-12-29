{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fai_aco.py): cada péndulo es la suma de los dos modos, de frecuencias f1 y f2, y a la derecha se dibuja lo que hace
DIBG('.aco',(s,P)=>{const E=DE(P),Y=14,X=[44,104],L=98,F1=.95,F2=1.2,R=Math.PI/180,TT=[5,5,9.4],V=[34,34,17.5];
 const an=(k,t)=>{const c=Math.cos(2*Math.PI*F1*t),d=Math.cos(2*Math.PI*F2*t);return k===0?[-15*c,-15*c]:k===1?[-9*d,9*d]:[-8*(c+d),-8*(c-d)]};
 return {T:TT,ini:[0,.7],pinta(k,q,dt){const t=q-.7,p=an((k+2)%3,TT[(k+2)%3]-.7),z=DSU(q/.6),r=t<0&&dt?an(k,0).map((v,i)=>DMZ(p[i],v,z)):an(k,Math.max(0,t)),Q=[];
  r.forEach((g,i)=>{const a=g*R,x=X[i]+L*Math.sin(a),y=Y+L*Math.cos(a);E['h'+(i+1)].setAttribute('d',`M${X[i]} ${Y}L${DF(x)} ${DF(y)}`);DX(E['e'+(i+1)],x,y);Q.push([X[i]+L*.42*Math.sin(a),Y+L*.42*Math.cos(a)])});
  // el hilo que los une, siempre con la misma longitud (dos brazos de 43): baja más cuando se acercan, y ni en oposición llega a quedar recto (el profesor, 29 dic 2026: «que los brazos de M se estiren totalmente […] el movimiento no es natural»)
  const D=Math.hypot(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1]),mx=(Q[0][0]+Q[1][0])/2,my=(Q[0][1]+Q[1][1])/2+Math.sqrt(43*43-D*D/4);E.hm.setAttribute('d',`M${DF(Q[0][0])} ${DF(Q[0][1])}L${DF(mx)} ${DF(my)}L${DF(Q[1][0])} ${DF(Q[1][1])}`);DX(E.ms,mx,my);
  const w=Math.min(148,V[k]*Math.max(0,t));[46,100].forEach((y,i)=>{E['g'+(i+1)].setAttribute('d',w<1?'':DCU(x=>y+an(k,(x-186)/V[k])[i]*(k===1?2.1:1.35),186,186+w,Math.ceil(w*1.6)))});
  [E.w1,E.w2,E.w3].forEach((e,i)=>DV(e,i===k?1:0));const b=V[2]/(F2-F1);DCO(E.cb,186,18,186+b,18);DX(E.lb,186+b/2,12);DV(E.tb,k===2?DTR(t,1/(F2-F1)+.2,1/(F2-F1)+.7):0)}}});
}
