/* ----- el dibujo de la guía, en movimiento ----- */
// El profesor, 28 dic 2026, 22:45, de la guía de antes: «en la imagen no se ve ni transiciones, ni niveles de energía». El dibujo entero se ve siempre, y lo que se mueve señala una transición cada vez: un choque sube el electrón, el electrón baja y emite un fotón de su color, el fotón llega a la red, y la red lo desvía el ángulo con el que se ve su raya. Al acabar las tres, todo encendido un momento. Tocar una flecha o una raya lleva a su transición.
// Se mueve siempre que se ve, también en los ordenadores que llevan quitadas las animaciones de Windows. No depende de los mandos: el dibujo cuenta siempre lo mismo.
// Los números, en af/esq/cua_hid.py. xs, yf: la subida y el nivel fundamental; x, yb, yr: el tubo, el borde de la tira y la red. t: cuándo acaba cada paso (el electrón aparece, sube, va hasta su flecha, espera, baja; el fotón llega a la red; se dibuja su dirección) y la transición entera; tz, lo que dura el final
const HDD={xs:47,yf:177,x:247,yb:61,yr:146,t:[.3,1.25,1.65,2,2.7,3.7,4.4,6.8],tz:3.2,ap:.3};
let HDV=[];
function hdbLee(){for(const P of HDV){cancelAnimationFrame(P.r);P.o.disconnect()}
 HDV=[...document.querySelectorAll('#side .hdb')].map(s=>{const q=k=>s.querySelector('.'+k),P={s,T:[...s.querySelectorAll('.tr')].map(e=>({e,x:+e.dataset.x,a:+e.dataset.a,b:+e.dataset.b,q:+e.dataset.q,w:+e.dataset.w,c:e.dataset.c})),L:[...s.querySelectorAll('.ln')],F:[...q('fra').children],k:3,q:0,r:0,t:0,ve:false};
  for(const k of['exc','exp','ele','haz','eje','fot','ray','arc','alf','cl','clp','clt'])P[k]=q(k);P.ab=P.T.reduce((m,o)=>Math.min(m,o.a),1e4);P.ln=P.cl.firstChild;
  P.haz.style.display='none';P.eje.setAttribute('opacity',1);P.ele.setAttribute('opacity',0);[P.T.map(o=>o.e),P.L].forEach(l=>l.forEach((e,i)=>e.addEventListener('click',()=>hdbCaso(P,i))));hdbCaso(P,3,.4);
  P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve)return;P.ve=v;P.t=0;if(v){hdbCaso(P,3,.4);P.r=requestAnimationFrame(P.go)}else cancelAnimationFrame(P.r)});
  P.go=now=>{if(!P.ve)return;P.r=requestAnimationFrame(P.go);const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(!dt)return;P.q+=dt;if(P.q>=(P.k<3?HDD.t[7]:HDD.tz))hdbCaso(P,(P.k+1)%4);else hdbPinta(P)};P.o.observe(s);return P})}
// k: la transición, o 3, con las tres encendidas; q, el tiempo que lleva
function hdbCaso(P,k,q=0){P.k=k;P.q=q;P.F.forEach((e,i)=>e.style.visibility=i===k?'visible':'hidden');if(k<3){const c=P.T[k].c,l=22,w=P.T[k].w;let d='';for(let i=0;i<=44;i++){const y=-l/2+l*i/44;d+=(i?'L':'M')+(4.4*Math.sin(Math.PI*i/44)*Math.sin(2*Math.PI*y/w)).toFixed(2)+' '+y.toFixed(1)}P.fot.setAttribute('d',d);P.fot.setAttribute('stroke',c)}hdbPinta(P)}
function hdbPinta(P){const G=HDD,t=G.t,k=P.k,q=P.q,f=v=>v.toFixed(1),u=(a,b)=>cl((q-a)/(b-a),0,1),s=v=>.5-.5*Math.cos(Math.PI*v),fin=k===3,o=P.T[fin?0:k],op=(e,v)=>e.setAttribute('opacity',v.toFixed(2)),z=fin?u(0,.35)*(1-u(G.tz-.35,G.tz)):0;
 // las que ya han pasado, encendidas; las que faltan, tenues
 const en=(i,v,m)=>fin?1-(1-m)*u(G.tz-.35,G.tz):i<k?1:i===k?m+(1-m)*v:m;
 P.T.forEach((r,i)=>op(r.e,en(i,u(t[3],t[3]+.25),G.ap)));P.L.forEach((e,i)=>op(e,en(i,u(t[6]-.2,t[6]+.1),G.ap)));
 // la subida y el electrón
 const y1=fin?P.ab:o.a;P.exc.setAttribute('d',`M${G.xs} ${G.yf-3}V${f(y1+7)}`);P.exp.setAttribute('transform',`translate(${G.xs} ${f(y1+1.5)})`);
 let x=G.xs,y=G.yf;if(!fin){const a=s(u(t[0],t[1])),b=s(u(t[1],t[2])),c=u(t[3],t[4])**2;x+=(o.x-x)*b;y+=(o.a-y)*a+(o.b-o.a)*c}P.ele.setAttribute('cx',f(x));P.ele.setAttribute('cy',f(y));op(P.ele,fin?0:u(0,t[0])*(1-u(t[4]+.5,t[4]+.9)));
 // el fotón, de la lámpara a la red
 const v=u(t[4],t[5]);P.fot.setAttribute('transform',`translate(${G.x} ${f(G.yb+14+(G.yr-G.yb-26)*v)})`);op(P.fot,fin||q<t[4]||q>t[5]+.12?0:Math.min(1,u(t[4],t[4]+.12))*(1-u(t[5],t[5]+.12)));
 // la dirección en la que se ve su raya, el ángulo y la distancia
 const w=fin?1:s(u(t[5],t[6])),h=fin?z:1-u(t[7]-.3,t[7]),A=Math.atan2(o.q,G.yr-G.yb),a=A*w;P.ray.setAttribute('d',`M${G.x+4} ${G.yr-5}L${f(G.x+4+(o.q-4)*w)} ${f(G.yr-5-(G.yr-G.yb-7)*w)}`);P.ray.setAttribute('stroke',o.c);op(P.ray,w>.01?h:0);
 P.arc.setAttribute('d',`M${G.x} ${G.yr-36}A36 36 0 0 1 ${f(G.x+36*Math.sin(a))} ${f(G.yr-36*Math.cos(a))}`);op(P.arc,w>.01?h:0);op(P.alf,h*(fin?1:u(t[6]-.2,t[6])));
 P.ln.setAttribute('d',`M${G.x+5} 17L${f(G.x+o.q-5)} 17`);P.clp.setAttribute('transform',`translate(${f(G.x+o.q)} 17)`);P.clt.setAttribute('transform',`translate(${f(G.x+o.q/2)} 0)`);op(P.cl,h*(fin?1:u(t[6],t[6]+.3)))}
LNGU.guias.push(hdbLee);
