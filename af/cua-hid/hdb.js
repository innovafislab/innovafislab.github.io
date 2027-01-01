/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- el dibujo de la guía, en movimiento ----- */
// Enseña las transiciones y los niveles de energía, que en el dibujo de antes no se veían (28 dic 2026). El dibujo entero se ve siempre, y lo que se mueve señala una transición cada vez: un choque sube el electrón, el electrón baja y emite un fotón de su color, el fotón llega a la red, y la red lo desvía el ángulo con el que se ve su raya. Al acabar las tres, todo encendido, y así se queda después de dos vueltas (common/cua_dib.js). Tocar una flecha o una raya lleva a su transición.
// No depende de los mandos: el dibujo cuenta siempre lo mismo.
// Los números, en af/esq/cua_hid.py. xs, yf: la subida y el nivel fundamental; x, yb, yr: el tubo, el borde de la tira y la red. t: cuándo acaba cada paso (el electrón aparece, sube, va hasta su flecha, espera, baja; el fotón llega a la red; se dibuja su dirección) y la transición entera; tz, lo que dura el final
const G={xs:47,yf:177,x:247,yb:61,yr:146,t:[.3,1.25,1.65,2,2.7,3.7,4.4,6.8],tz:3.2,ap:.3},t=G.t;
DIBG('.hdb',(s,P)=>{const T=P.l('tr').map(e=>({e,x:+e.dataset.x,a:+e.dataset.a,b:+e.dataset.b,q:+e.dataset.q,w:+e.dataset.w,c:e.dataset.c})),N=P.l('ln'),E=DE(P),ab=T.reduce((m,o)=>Math.min(m,o.a),1e4);let kk=-1;
 E.haz.style.display='none';E.eje.setAttribute('opacity',1);E.ele.setAttribute('opacity',0);[T.map(o=>o.e),N].forEach(l=>l.forEach((e,i)=>e.addEventListener('click',n=>{n.preventDefault();P.va(i)})));
 // k: la transición, o 3, con las tres encendidas; q, el tiempo que lleva
 return {T:[t[7],t[7],t[7],G.tz],ini:[0,0],pinta(k,q,dt){const f=DF,u=(a,b)=>DCL((q-a)/(b-a),0,1),se=v=>.5-.5*Math.cos(Math.PI*v),fin=k===3,o=T[fin?0:k],op=(e,v)=>e.setAttribute('opacity',v.toFixed(2)),z=fin?u(0,.35):0,ot=k===0&&P.w?1-u(0,.35):0;
  if(k!==kk){kk=k;if(!fin){const l=22;let d='';for(let i=0;i<=44;i++){const y=-l/2+l*i/44;d+=(i?'L':'M')+(4.4*Math.sin(Math.PI*i/44)*Math.sin(2*Math.PI*y/o.w)).toFixed(2)+' '+y.toFixed(1)}E.fot.setAttribute('d',d);E.fot.setAttribute('stroke',o.c)}}
  // las que ya han pasado, encendidas; las que faltan, tenues; al volver a empezar se apagan poco a poco
  const en=(i,v,m)=>fin||i<k?1:i===k?m+(1-m)*Math.max(v,ot):m+(1-m)*ot;
  T.forEach((r,i)=>op(r.e,en(i,u(t[3],t[3]+.25),G.ap)));N.forEach((e,i)=>op(e,en(i,u(t[6]-.2,t[6]+.1),G.ap)));
  // la subida y el electrón
  const y1=fin?ab:o.a;E.exc.setAttribute('d',`M${G.xs} ${G.yf-3}V${f(y1+7)}`);DX(E.exp,G.xs,y1+1.5);
  let x=G.xs,y=G.yf;if(!fin){const a=se(u(t[0],t[1])),b=se(u(t[1],t[2])),c=u(t[3],t[4])**2;x+=(o.x-x)*b;y+=(o.a-y)*a+(o.b-o.a)*c}E.ele.setAttribute('cx',f(x));E.ele.setAttribute('cy',f(y));op(E.ele,fin?0:u(0,t[0])*(1-u(t[4]+.5,t[4]+.9)));
  // el fotón, de la lámpara a la red
  const v=u(t[4],t[5]);DX(E.fot,G.x,G.yb+14+(G.yr-G.yb-26)*v);op(E.fot,fin||q<t[4]||q>t[5]+.12?0:Math.min(1,u(t[4],t[4]+.12))*(1-u(t[5],t[5]+.12)));
  // la dirección en la que se ve su raya, el ángulo y la distancia
  const w=fin||ot?1:se(u(t[5],t[6])),h=fin?z:ot||1-u(t[7]-.3,t[7]),A=Math.atan2(o.q,G.yr-G.yb),a=A*w;E.ray.setAttribute('d',`M${G.x+4} ${G.yr-5}L${f(G.x+4+(o.q-4)*w)} ${f(G.yr-5-(G.yr-G.yb-7)*w)}`);E.ray.setAttribute('stroke',o.c);op(E.ray,w>.01?h:0);
  E.arc.setAttribute('d',`M${G.x} ${G.yr-36}A36 36 0 0 1 ${f(G.x+36*Math.sin(a))} ${f(G.yr-36*Math.cos(a))}`);op(E.arc,w>.01?h:0);op(E.alf,h*(fin||ot?1:u(t[6]-.2,t[6])));
  E.cl.firstChild.setAttribute('d',`M${G.x+5} 17L${f(G.x+o.q-5)} 17`);DX(E.clp,G.x+o.q,17);DX(E.clt,G.x+o.q/2,0);op(E.cl,h*(fin||ot?1:u(t[6],t[6]+.3)))}}});
}/*dib-fin*/
