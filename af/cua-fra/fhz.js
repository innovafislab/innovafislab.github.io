/*dib-ini*/var DPARO,DIBYO;{
//@@FILE cua_dib.js
DPARO=DPAR;DIBYO=DIBY}
/* ----- el dibujo de la guía, en movimiento ----- */
// El dibujo de la guía, animado para que la explicación se entienda mejor (encargo del 28 dic 2026). Lo usan cua-fra, cua-frd y cua-fne.
// Un solo electrón cada vez, y cuatro casos seguidos, cada uno con su tensión fija, a la que baja una raya: el primer máximo de la curva, el primer mínimo, el segundo máximo y el segundo mínimo. El electrón sale del filamento, su energía se dibuja debajo de él según avanza, y si llega a la de excitación la cede a un átomo, que se queda encendido. Al acabar, se queda quieto un momento para poder mirarlo. Tocar un número de la curva lleva a ese caso.
// Recorre los cuatro casos dos veces y se queda quieto al final del último. Se para donde se quiera y lleva la línea del tiempo, como los demás (DPAR, en common/cua_dib.js): te, el tiempo que lleva en el caso; C, cuándo empieza cada uno, contado antes de empezar, porque lo que dura depende de por dónde vaya el electrón. También en los ordenadores que llevan quitadas las animaciones de Windows. No depende de los mandos: el dibujo cuenta siempre lo mismo. n: 1, en la última vuelta; FHF: 1, ya se ha parado (se conserva al cambiar de idioma).
// Los números, en af/esq/fhz.py. C: en cada caso, la tensión, en energías de excitación, y los átomos que se excitan. ue: lo que quita la tensión de frenado. v: velocidad con la energía de excitación (puntos por segundo); t0, tf y tc, lo que espera antes de salir, al acabar y al pasar al caso siguiente
const FHD={k:40,g:236,c:284,m:324,y:74,b:185,h:35,ue:.3,v:104,t0:.7,tf:2.7,tc:.9,C:[[.832,[]],[196/184,[9]],[196/107,[5]],[196/92,[4,9]]],az:'#5583c4',na:'#c4625a',gr:'#8b98a6'};
let FHV=null,FHF=0;
function fhzLee(){if(FHV){cancelAnimationFrame(FHV.r);FHV.o.disconnect();FHV=null}const s=document.querySelector('#side .fhz');if(!s)return;const q=k=>s.querySelector('.'+k),P=FHV={s,ele:q('ele').firstChild,tra:q('tra'),pen:q('pen'),med:q('med'),pun:q('pun'),ver:q('ver'),A:[...q('ato').children].map(e=>({e,x:+e.getAttribute('cx'),y:+e.getAttribute('cy')})),F:[...q('fra').children],N:[...q('cas').children],Q:q('cur').getAttribute('d').slice(1).split('L').map(p=>p.split(' ').map(Number)),r:0,ve:false,t:0,n:0,fin:0,pa:0,C:[0]};
 const va=k=>{P.fin=FHF=P.pa=0;P.n=1;fhzCaso(k);P.bt();P.anda()};q('est').remove();P.N.forEach((e,i)=>e.addEventListener('click',n=>{n.preventDefault();va(i)}));P.anda=()=>{cancelAnimationFrame(P.r);P.t=0;P.r=requestAnimationFrame(fhzMueve)};P.otra=()=>va(0);
 P.bt=()=>{};fhzCaso(0);for(let k=0;k<4;k++){let t=0;while(P.k===k){t=P.te+.02;fhzPaso(.02)}P.C[k+1]=P.C[k]+t}P.n=0;P.tot=P.C[4]-FHD.tc;P.dm=.05;P.el=()=>Math.min(P.C[P.k]+P.te,P.C[P.k+1]);P.cero=t=>{let k=3;while(k&&P.C[k]>t)k--;fhzCaso(k)};P.paso=fhzPaso;
 fhzCaso(FHF?3:0);if(FHF){P.n=1;for(let i=0;i<4000&&!P.fin;i++)fhzPaso(.02)}DPARO(s.closest('figure')||s,P);
 P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve||P!==FHV)return;P.ve=v;if(v)P.anda();else cancelAnimationFrame(P.r)});P.o.observe(s)}
// empieza el caso k: f, la fase (0, espera; 1, va; 2, vuelve; 3, del colector al medidor; 4, quieto; 5, pasa al siguiente); q, el tiempo que lleva en ella
function fhzCaso(k){const P=FHV,G=FHD;Object.assign(P,{k,f:0,q:0,te:0,x:G.k,e:0,i:0,T:[[G.k,G.b]]});P.F.forEach((e,i)=>e.style.borderLeftColor=i===k?'#5583c4':'transparent');
 P.N.forEach((e,i)=>{e.children[0].setAttribute('fill',i===k?G.az:'var(--bg,#fff)');e.children[1].setAttribute('fill',i===k?'#fff':'currentColor');if(i===k){const c=e.children[0];P.ver.setAttribute('d',`M${c.getAttribute('cx')} ${+c.getAttribute('cy')+8.6}V98`)}});for(const a of P.A){a.e.setAttribute('fill','none');a.e.setAttribute('stroke',G.gr);a.e.removeAttribute('opacity')}
 P.pun.setAttribute('opacity',0);P.med.setAttribute('opacity',0);P.tra.removeAttribute('opacity');P.ele.setAttribute('fill',G.az);P.ele.setAttribute('r',5);P.ele.setAttribute('opacity',0);P.pen.setAttribute('opacity',0);fhzPinta()}
function fhzPinta(){const P=FHV,G=FHD,f=v=>v.toFixed(1),A=P.A[G.C[P.k][1].reduce((m,j)=>Math.abs(P.A[j].x-P.x)<Math.abs((P.A[m]||{x:1e4}).x-P.x)?j:m,-1)],d=A?A.y-G.y:0; // al llegar a un átomo que excita, se acerca hasta tocarlo
 P.ele.setAttribute('cx',f(P.x));P.ele.setAttribute('cy',f(G.y+(A&&P.f<3?Math.sign(d)*(Math.abs(d)-11.5)*Math.exp(-(((P.x-A.x)/8)**2)):0)));P.pen.setAttribute('cx',f(Math.min(P.x,G.c)));P.pen.setAttribute('cy',f(G.b-G.h*P.e));P.tra.setAttribute('d','M'+P.T.map(p=>f(p[0])+' '+f(p[1])).join('L'))}
function fhzPaso(dt){const P=FHV,G=FHD,[N,X]=G.C[P.k],va=f=>{P.f=f;P.q=0};P.q+=dt;P.te+=dt;const u=t=>Math.min(1,P.q/t);
 if(P.f===0){P.ele.setAttribute('opacity',u(.35));P.pen.setAttribute('opacity',u(.35));if(P.q>=G.t0)va(1);return}
 if(P.f===1){const x0=P.x,s=N/(G.g-G.k);let x=x0+G.v*Math.sqrt(Math.max(.03,P.e))*dt;
  if(x0<G.g){const a=P.A[X[P.i]];if(a&&x>=a.x){P.T.push([a.x,G.b-G.h],[a.x,G.b]);P.e=(x-a.x)*s;P.i++;a.e.setAttribute('fill',G.na);a.e.setAttribute('stroke',G.na)}else if(x>=G.g){P.e+=(G.g-x0)*s;P.T.push([G.g,G.b-G.h*P.e]);x=G.g}else P.e+=(x-x0)*s}
  else{P.e-=G.ue*(x-x0)/(G.c-G.g);if(P.e<=0){P.e=0;va(2)}else if(x>=G.c-7){x=G.c;P.e=N*(G.g-(X.length?P.A[X[X.length-1]].x:G.k))/(G.g-G.k)-G.ue;P.ele.setAttribute('r',3.4);va(3)}}
  P.x=x;P.T.push([x,G.b-G.h*P.e]);fhzPinta();return}
 if(P.f===2){P.pen.setAttribute('opacity',0);P.x=Math.max(G.g+4,P.x-G.v*.34*Math.min(1,P.q*2.4)*dt);if(P.x<=G.g+4){P.o_=(P.o_||0)+dt/.3;P.ele.setAttribute('opacity',Math.max(0,1-P.o_).toFixed(2));if(P.o_>=1){P.o_=0;va(4)}}P.ele.setAttribute('cx',P.x.toFixed(1));return}
 if(P.f===3){P.x+=44*dt;P.ele.setAttribute('cx',P.x.toFixed(1));if(P.x>=G.m-14){P.ele.setAttribute('opacity',0);va(4)}return}
 if(P.f===4){if(!X.length||P.k===2)P.med.setAttribute('opacity',(.38*u(.25)).toFixed(2));if(P.q>=G.tf){if(P.n&&P.k===3){P.fin=FHF=1;P.bt()}else va(5)}return}
 // al siguiente: se borra lo de este, y el punto va por la curva de un número al otro
 const w=u(G.tc),n=(P.k+1)%4,Q=P.Q,x=i=>+P.N[i].children[0].getAttribute('cx'),h=.5-.5*Math.cos(Math.PI*w),xx=x(P.k)+(x(n)-x(P.k))*h,j=Math.max(1,Q.findIndex(p=>p[0]>=xx)),[a,b]=[Q[j-1],Q[j]],c=(xx-a[0])/(b[0]-a[0]||1);
 P.pun.setAttribute('opacity',1);P.pun.setAttribute('cx',xx.toFixed(1));P.pun.setAttribute('cy',(a[1]+(b[1]-a[1])*c).toFixed(1));P.ver.setAttribute('d',`M${xx.toFixed(1)} ${(a[1]+(b[1]-a[1])*c+4).toFixed(1)}V98`);const z=(1-w).toFixed(2);P.tra.setAttribute('opacity',z);if(P.k%2===0){P.med.setAttribute('opacity',(.38*(1-w)).toFixed(2));P.pen.setAttribute('opacity',z)}for(const i of X)P.A[i].e.setAttribute('opacity',Math.max(.35,1-w).toFixed(2));
 {const e=P.N[P.k];e.children[0].setAttribute('fill','var(--bg,#fff)');e.children[1].setAttribute('fill','currentColor')}if(w>=1){if(!n)P.n=1;fhzCaso(n)}}
function fhzMueve(now){const P=FHV;if(!P||!P.ve||P.fin||P.pa)return;P.r=requestAnimationFrame(fhzMueve);if(!DIBYO.v){P.t=0;return}const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(dt){fhzPaso(dt);P.lin()}}
LNGU.guias.push(fhzLee);
/*dib-fin*/
