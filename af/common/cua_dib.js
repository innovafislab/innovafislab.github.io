/* ================= los dibujos de la guía que se mueven ================= */
// Lo común a todos, en todos los bloques: se mueven solo mientras se ven, también en los ordenadores que llevan quitadas las animaciones de Windows, y vuelven a empezar al cambiar de idioma o de parte.
// DIBG(clase, hace): por cada figura de esa clase que haya en la guía, hace(s, P) devuelve lo suyo: T, lo que dura cada caso, en segundos; pinta(k, q, dt), que dibuja el caso k cuando lleva q segundos; e ini, [caso, tiempo] con el que se enseña quieto. En .fra, dentro de la figura, van las frases, una por caso, una encima de otra. P.caso(k) salta a un caso; P.e(c) y P.l(c), el primero o todos los trozos de la clase c.
// Un dibujo que no va por casos (T sin poner) recibe pinta(0, q, dt) sin parar, y puede leer el estado de la práctica.
const DIBV=[];
function DIBG(sel,hace){let A=[];const f=()=>{for(const P of A){cancelAnimationFrame(P.r);P.o.disconnect();DIBV.splice(DIBV.indexOf(P),1)}
 A=[...document.querySelectorAll('#side '+sel)].map(s=>{const P={s,k:0,q:0,r:0,t:0,ve:false,F:[...s.querySelectorAll('.fra>span')],e:k=>s.querySelector('.'+k),l:k=>[...s.querySelectorAll('.'+k)]};Object.assign(P,hace(s,P));const [k0,q0]=P.ini||[0,0];
  P.caso=(k,q=0)=>{P.k=k;P.q=q;if(P.T)P.F.forEach((e,i)=>e.style.visibility=i===k?'visible':'hidden');P.pinta(k,q,0)};P.caso(k0,q0);
  const va=now=>{if(!P.ve)return;P.r=requestAnimationFrame(va);const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(!dt)return;P.q+=dt;if(P.T&&P.q>=P.T[P.k])P.caso((P.k+1)%P.T.length);else P.pinta(P.k,P.q,dt)};
  P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve)return;P.ve=v;P.t=0;if(v){P.caso(k0,q0);P.r=requestAnimationFrame(va)}else cancelAnimationFrame(P.r)});P.o.observe(s);DIBV.push(P);return P})};
 const L=typeof LNGU!=='undefined'?LNGU:typeof LNG!=='undefined'?LNG:null;if(L)L.guias.push(f);f()}
// Lo que usan casi todos. DF: un número con un decimal; DCL: entre a y b; DSU: de 0 a 1 suave; DTR: de 0 a 1 entre dos momentos; DMZ: de a a b
const DF=v=>(+v).toFixed(1),DCL=(v,a,b)=>Math.max(a,Math.min(b,v)),DSU=v=>.5-.5*Math.cos(Math.PI*DCL(v,0,1)),DTR=(q,a,b)=>DCL((q-a)/(b-a),0,1),DMZ=(a,b,v)=>a+(b-a)*v;
// DA: pone atributos; DV: se ve o no, o a medias (0 a 1); DX: lleva un trozo a (x, y), girado g grados
const DA=(e,o)=>{for(const k in o)e.setAttribute(k,typeof o[k]==='number'?+o[k].toFixed(2):o[k])},DV=(e,v)=>{v=+v;e.style.visibility=v>.01?'visible':'hidden';e.style.opacity=v.toFixed(2)},DX=(e,x,y,g)=>e.setAttribute('transform',`translate(${(+x).toFixed(2)} ${(+y).toFixed(2)})`+(g?` rotate(${DF(g)})`:''));
// DE(P).x: el trozo de la clase x; DTE: cambia un texto; DN: un número con n decimales, con coma o con punto; DAS: cómo se asienta algo que cuelga o que se frena, de 0 a 1, con algún vaivén
const DE=P=>new Proxy({},{get:(o,k)=>o[k]||(o[k]=P.e(k))}),DTE=(e,t)=>{if(e.textContent!==t)e.textContent=t},DN=(v,n)=>v.toFixed(n).replace('.',document.documentElement.lang==='en'?'.':','),DAS=(t,a=2.6,w=8)=>t<0?0:1-Math.exp(-a*t)*Math.cos(w*t);
// una punta; una flecha y una cota (FL y CO, en esq/mov.py): línea y puntas en un solo trazo. Si no caben, no se ven
const DPU=(x,y,a,s)=>`M${DF(x)} ${DF(y)}L${DF(x-s*Math.cos(a+.42))} ${DF(y-s*Math.sin(a+.42))}L${DF(x-s*Math.cos(a-.42))} ${DF(y-s*Math.sin(a-.42))}Z`;
const DFL=(e,x1,y1,x2,y2,s=8)=>{const l=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),k=Math.min(s,l)*.8;e.setAttribute('d',l<1.5?'':`M${DF(x1)} ${DF(y1)}L${DF(x2-k*Math.cos(a))} ${DF(y2-k*Math.sin(a))}`+DPU(x2,y2,a,Math.min(s,l*1.1)))};
const DCO=(e,x1,y1,x2,y2,s=7)=>{const l=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),z=Math.min(s,l/2),k=z*.7;e.setAttribute('d',l<3?'':`M${DF(x1+k*Math.cos(a))} ${DF(y1+k*Math.sin(a))}L${DF(x2-k*Math.cos(a))} ${DF(y2-k*Math.sin(a))}`+DPU(x1,y1,a+Math.PI,z)+DPU(x2,y2,a,z))};
// un arco con punta, de centro (x, y) y radio r, del ángulo a al b, en grados (0, a la derecha; crece hacia abajo); un espiral de n vueltas, del radio a al b, desde el ángulo g, en radianes
const DAR=(e,x,y,r,a,b,s=7)=>{const p=a*Math.PI/180,q=b*Math.PI/180,k=b>a?1:-1,l=Math.abs(q-p)*r;if(l<3)return e.setAttribute('d','');const z=Math.min(s,l*.8),m=q-k*z*.7/r;e.setAttribute('d',`M${DF(x+r*Math.cos(p))} ${DF(y+r*Math.sin(p))}A${r} ${r} 0 ${Math.abs(q-p)>Math.PI?1:0} ${k>0?1:0} ${DF(x+r*Math.cos(m))} ${DF(y+r*Math.sin(m))}`+DPU(x+r*Math.cos(q),y+r*Math.sin(q),q+k*(Math.PI/2-.5*z/r),z))};
const DSP=(x,y,a,b,n,g)=>{const N=Math.ceil(Math.abs(n)*22);let d='';for(let i=0;i<=N;i++){const r=a+(b-a)*i/N,h=g+2*Math.PI*n*i/N;d+=(i?'L':'M')+DF(x+r*Math.cos(h))+' '+DF(y+r*Math.sin(h))}return d};
// un trozo de onda entre dos puntos: n, los periodos que caben; a, la amplitud; h, la fase, en vueltas, con la que sale; [i, j], el trozo que se dibuja, de 0 a 1
function DONDA(x1,y1,x2,y2,n,a,h,i=0,j=1){const l=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/l,v=(y2-y1)/l,N=Math.max(2,Math.ceil(n*(j-i)*14));let d='';for(let m=0;m<=N;m++){const w=i+(j-i)*m/N,s=w*l,z=a*Math.min(1,s/5,(l-s)/5+.001)*Math.sin(2*Math.PI*(n*w-h));d+=(m?'L':'M')+DF(x1+u*s-v*z)+' '+DF(y1+v*s+u*z)}return d}
// un muelle de (x1, y1) a (x2, y2), con n espiras de ancho h; una curva, con y=f(x) de x1 a x2 en n trozos
const DMU=(x1,y1,x2,y2,n=8,h=9)=>{const l=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/l,v=(y2-y1)/l,q=Math.min(6,l*.1),s=(l-2*q)/(2*n);let d=`M${DF(x1)} ${DF(y1)}L${DF(x1+u*q)} ${DF(y1+v*q)}`;for(let i=0;i<2*n;i++){const e=h/2*(i%2?1:-1),w=q+s*(i+.5);d+=`L${DF(x1+u*w-v*e)} ${DF(y1+v*w+u*e)}`}return d+`L${DF(x2-u*q)} ${DF(y2-v*q)}L${DF(x2)} ${DF(y2)}`};
const DCU=(f,x1,x2,n=60)=>{let d='';for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n;d+=(i?'L':'M')+DF(x)+' '+DF(f(x))}return d};
