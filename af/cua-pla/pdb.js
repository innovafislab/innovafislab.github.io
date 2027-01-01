/*dib-ini*/var DPARO,DIBYO;{
//@@FILE cua_dib.js
DPARO=DPAR;DIBYO=DIBY}
/* ----- el dibujo de la guía, en movimiento ----- */
// Un esquema en movimiento, con electrones que llegan al otro lado y otros que no, y que cambia con los mandos (encargo del 28 dic 2026).
// Cada fotón que llega al cátodo arranca un electrón. El electrón sale con más o menos energía, hasta la máxima que permite el filtro, y la tensión lo va frenando; son los mismos valores con los que se calcula la corriente. El que llega al ánodo sigue por el cable hasta el cátodo, y el que no llega se vuelve por el vacío. Solo se mueve mientras se ve, y también en los ordenadores que llevan quitadas las animaciones de Windows: ahí se quedaba quieto.
// Se mueve unos segundos y se para; al cambiar un mando vuelve a moverse otros pocos, y el botón lo repite. Se para también donde se quiera, como los demás (DPAR, en common/cua_dib.js), pero sin línea del tiempo, porque no tiene principio ni fin. Parado, si unos electrones llegan y otros no, enseña el esquema quieto (.est), con el camino de uno rápido y el de uno lento; si no, se queda como estaba. TV, TM: lo que se mueve al abrir y al tocar algo; qu, lo que le queda
// Medidas del dibujo (af/esq/cua_pla.py): k y a, cátodo y ánodo; y, altura del haz; yb, extremo de las placas; yc, el cable. v: velocidad con 1 eV; f, w: la de los fotones y la del cable; n: fotones por segundo; c: el color de cada filtro, que se lea con la página clara y con la oscura
const PLD={k:304,a:170,y:46,yb:114,yc:166,v:165,f:150,w:95,n:4.2,c:['#7a45e6','#9257ee','#3f78f2','#23a455','#d39c00'],si:'#5583c4',no:'#8b98a6'};
const PLTM={TV:15,TM:8};var PLV=null,PLF=0,plaR=0;const saleE=()=>{plaR=(plaR+.618034)%1;return 1-.92*Math.pow(plaR,1.3)}; // la energía con que sale cada electrón, respecto de la máxima
function plaLee(){if(PLV){cancelAnimationFrame(PLV.r);PLV.o.disconnect();PLV=null}const s=document.querySelector('#side .pla');if(!s)return;
 const q=k=>[...s.querySelectorAll('.'+k)],P=PLV={s,mov:q('mov')[0],fil:q('fil')[0],luz:q('luz')[0],tap:q('tap')[0],lam:q('lam')[0],ele:q('ele')[0],sig:q('sig'),F:[],E:[],ac:0,t:0,r:0,ve:false,c:'',g:'',qu:PLF?0:PLTM.TV,est:q('est')};P.fin=P.pa=0;P.otra=()=>plaVa(PLTM.TM);P.anda=()=>{cancelAnimationFrame(P.r);P.t=0;if(P.ve)P.r=requestAnimationFrame(plaMueve)};DPARO(s.closest('figure'),P);plaQuieto(0);
 P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve||P!==PLV)return;P.ve=v;P.t=0;if(v)P.r=requestAnimationFrame(plaMueve);else cancelAnimationFrame(P.r)});P.o.observe(s);for(let i=0;i<220;i++)plaPaso(.02);if(PLF)plaQuieto(1)}
// q: 1, se para; 0, se mueve
function plaQuieto(q){const P=PLV,U=Math.max(0,D.U+D.vn),e=q&&S.on&&!S.sh&&!vuela()&&U>.02&&U<UZ[S.fi]*.98;P.est.forEach(x=>x.style.display=e?'':'none');P.mov.style.display=e?'none':'';if(e)P.ele.setAttribute('opacity',1);P.fin=PLF=q;P.bt()}
function plaVa(t){const P=PLV;if(!P)return;P.qu=Math.max(P.qu,t);if(PLF||P.pa){P.pa=0;plaQuieto(0);P.anda()}}
// lo llama wSync: si ha cambiado algo de lo que enseña el dibujo, se mueve otra vez
function plaMira(){const P=PLV;if(P&&(PLF||P.pa)&&plaG()!==P.g)plaVa(PLTM.TM)}
function plaG(){const f=v=>v.toFixed(2);return [S.fi,S.on,f(D.shu||0),f(Math.max(0,D.U+D.vn)),f(FIL[S.fi].u)].join()}
// lo que no se mueve solo: el color del filtro, la lámpara, la tapa y los signos de la tensión
function plaDib(){const P=PLV;if(!P)return;const U=Math.max(0,D.U+D.vn),f=v=>v.toFixed(2),g=plaG();if(g===P.g)return;P.g=g;const c=PLD.c[S.fi];if(c!==P.c){P.c=c;for(const e of[...P.fil.children,...P.luz.children])e.setAttribute('fill',c);for(const e of P.est[0].children)for(const k of['stroke','fill'])if(e.getAttribute(k)&&e.getAttribute(k)!=='none')e.setAttribute(k,c)}
 P.fil.setAttribute('opacity',f(FIL[S.fi].u));P.lam.setAttribute('opacity',S.on?1:.35);P.tap.setAttribute('opacity',f(D.shu||0));P.sig.forEach((e,i)=>e.setAttribute('opacity',f(cl(U/.55-i,0,1))))}
function plaMas(t,o,A){const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in o)e.setAttribute(k,o[k]);PLV.mov.append(e);A.e=e;return A}
function plaMueve(now){const P=PLV;if(!P||!P.ve||P.pa)return;P.r=requestAnimationFrame(plaMueve);if(!DIBYO.v){P.t=0;return}const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(!dt)return;plaPaso(dt);P.qu-=dt;if(P.qu<=0){cancelAnimationFrame(P.r);P.qu=0;plaQuieto(1)}}
function plaPaso(dt){const P=PLV;plaDib();
 const G=PLD,x0=G.k-6,x1=G.a+5,Ld=x0-x1,Em=UZ[S.fi],U=Math.max(0,D.U+D.vn),a=Math.max(2,G.v*G.v*U/(2*Ld)),f=v=>v.toFixed(1);
 // fotones: un trozo de onda, más apretada cuanto mayor es la frecuencia
 P.ele.setAttribute('opacity',P.E.some(o=>o.p>=0)?1:.35);P.ac+=S.on&&!vuela()?G.n*dt:0;if(P.ac>=1){P.ac-=1;const L=FILT[S.fi].l/76,l=20;let d='';for(let i=0;i<=40;i++){const x=-l/2+l*i/40;d+=(i?'L':'M')+f(x)+' '+(3.7*Math.sin(Math.PI*i/40)*Math.sin(2*Math.PI*x/L)).toFixed(2)}P.F.push(plaMas('path',{d,fill:'none',stroke:PLD.c[S.fi],'stroke-width':1.8},{x:102,E:Em}))}
 P.F=P.F.filter(o=>{const b=o.x+10;o.x+=G.f*dt;const c=o.x+10,tapa=S.sh&&b<=131&&c>131;if(tapa||c>=G.k-3){o.e.remove();if(!tapa&&o.E>0){const q=saleE();P.E.push(plaMas('circle',{r:3.5,fill:G.no},{x:x0,y:G.y+8*(plaR-.5),v:G.v*Math.sqrt(o.E*q),yT:72+36*((plaR*7.3)%1),yR:0,c:0,p:-1}))}return false}o.e.setAttribute('transform','translate('+f(o.x)+' '+G.y+')');return true});
 P.E=P.E.filter(o=>{let x,y,s=1;if(o.p<0){o.v-=a*dt;o.x-=o.v*dt;const d=x0-o.x,q=Ld-d;s=o.v>0&&o.v*o.v>2*a*q?1:0;if(o.v>0&&!s)o.yR=G.y+14+44*Math.min(1,(d+o.v*o.v/(2*a))/Ld);
   const t=s?2*q/(o.v+Math.sqrt(Math.max(0,o.v*o.v-2*a*q))):(o.v+Math.sqrt(o.v*o.v+2*a*Math.max(0,d)))/a;o.y+=((s?o.yT:o.yR)-o.y)*Math.min(1,dt/Math.max(t,dt));x=o.x;y=o.y;
   if(q<=0){o.p=0;o.y0=y}else if(o.v<0&&d<=0){o.e.remove();return false}}
  // por el cable: baja por el ánodo, cruza la pila y el medidor y sube por el cátodo
  if(o.p>=0){o.p+=G.w*dt;const A=G.yc-o.y0,B=G.k-G.a;x=o.p<A?G.a:Math.min(G.k,G.a+o.p-A);y=o.p<A?o.y0+o.p:Math.min(G.yc,G.yc-(o.p-A-B));if(y<G.yb-16){o.e.remove();return false}}
  o.e.setAttribute('cx',f(x));o.e.setAttribute('cy',f(y));if(s!==o.c){o.c=s;o.e.setAttribute('fill',s?G.si:G.no)}return true})}
LNGU.guias.push(plaLee);
/*dib-fin*/
