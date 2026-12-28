/* ================= los dibujos de la guía que se mueven ================= */
// Lo común a todos: se mueven solo mientras se ven, también en los ordenadores que llevan quitadas las animaciones de Windows, y vuelven a empezar al cambiar de idioma o de parte.
// DIBG(clase, hace): por cada figura de esa clase que haya en la guía, hace(s, P) devuelve lo suyo: T, lo que dura cada caso, en segundos; pinta(k, q, dt), que dibuja el caso k cuando lleva q segundos; e ini, [caso, tiempo] con el que se enseña quieto. En .fra, dentro de la figura, van las frases, una por caso, una encima de otra. P.caso(k) salta a un caso.
// Un dibujo que no va por casos (T sin poner) recibe pinta(0, q, dt) sin parar, y puede leer el estado de la práctica.
const DIBV=[];
function DIBG(sel,hace){let A=[];LNGU.guias.push(()=>{for(const P of A){cancelAnimationFrame(P.r);P.o.disconnect();DIBV.splice(DIBV.indexOf(P),1)}
 A=[...document.querySelectorAll('#side '+sel)].map(s=>{const P={s,k:0,q:0,r:0,t:0,ve:false,F:[...s.querySelectorAll('.fra>span')],e:k=>s.querySelector('.'+k),l:k=>[...s.querySelectorAll('.'+k)]};Object.assign(P,hace(s,P));const [k0,q0]=P.ini||[0,0];
  P.caso=(k,q=0)=>{P.k=k;P.q=q;if(P.T)P.F.forEach((e,i)=>e.style.visibility=i===k?'visible':'hidden');P.pinta(k,q,0)};P.caso(k0,q0);
  const va=now=>{if(!P.ve)return;P.r=requestAnimationFrame(va);const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(!dt)return;P.q+=dt;if(P.T&&P.q>=P.T[P.k])P.caso((P.k+1)%P.T.length);else P.pinta(P.k,P.q,dt)};
  P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve)return;P.ve=v;P.t=0;if(v){P.caso(k0,q0);P.r=requestAnimationFrame(va)}else cancelAnimationFrame(P.r)});P.o.observe(s);DIBV.push(P);return P})})}
// lo que usan casi todos: f, un número con un decimal; su, de 0 a 1 suave; tr, de 0 a 1 entre dos momentos; onda, un trozo de onda entre dos puntos: n, los periodos que caben; a, la amplitud; h, la fase, en vueltas, con la que sale; [i, j], el trozo que se dibuja, de 0 a 1
const DF=v=>v.toFixed(1),DSU=v=>.5-.5*Math.cos(Math.PI*cl(v,0,1)),DTR=(q,a,b)=>cl((q-a)/(b-a),0,1);
function DONDA(x1,y1,x2,y2,n,a,h,i=0,j=1){const l=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/l,v=(y2-y1)/l,N=Math.max(2,Math.ceil(n*(j-i)*14));let d='';for(let m=0;m<=N;m++){const w=i+(j-i)*m/N,s=w*l,z=a*Math.min(1,s/5,(l-s)/5+.001)*Math.sin(2*Math.PI*(n*w-h));d+=(m?'L':'M')+DF(x1+u*s-v*z)+' '+DF(y1+v*s+u*z)}return d}
