/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- el dibujo de la guía, en movimiento ----- */
// Un fotón tras otro. En BS1 pasa a estar en los dos caminos; cada polarizador le pone su marca, y en BS2 se juntan. Con las dos marcas distintas se sabe por dónde ha ido, y no hay anillos; P3 deja una sola, y vuelven. En la pantalla cada fotón es un punto: el primero, solo; después, muchos. Los números, en af/esq/cua_bor.py; lo común, en common/cua_dib.js
{const G={a:134,b:56,x:88,X:196,s:256,cx:304,cy:56,h:36},A=42,B=G.X-G.x+G.a-G.b,C=G.s-G.X,V=150,N=1300;
let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647,PT=[1,0].map(an=>{const o=[];while(o.length<N){const x=(az()*2-1)*(G.h-2),y=(az()*2-1)*(G.h-2),d=x*x+y*y;if(az()<Math.exp(-d/700)*(an?Math.cos(Math.PI/2*d/135)**2:.5))o.push(`M${DF(G.cx+x)} ${DF(G.cy+y)}h.01`)}return o}),PAT=[0,1,0];
DIBG('.bdb',(s,P)=>{const E={};for(const k of['f0','f1','f2','po2','po3','pts','rot'])E[k]=P.e(k);const eje=E.po2.querySelector('.eje'),mk=['f1','f2'].map(k=>E[k].querySelector('.mk')),m=['m1','m2','m3'].map(k=>E.f0.querySelector('.'+k));
 const pon=(e,x,y,o)=>{e.setAttribute('transform',`translate(${DF(x)} ${DF(y)})`);e.setAttribute('opacity',o)},ver=(e,v)=>e.style.visibility=v?'visible':'hidden';let np=-1;
 return {T:[6.6,6.6,6.8],ini:[0,.55],pinta(k,q,dt){const u=DSU(q/.6),g=k===0?90*u:k===1?90*(1-u):0;eje.setAttribute('transform',`translate(142 ${G.b}) rotate(${DF(g)})`);E.po3.setAttribute('opacity',(k===2?u:k===0?(dt?1-u:0):0).toFixed(2));[...E.rot.children].forEach((e,i)=>ver(e,i===k));
  const D=A+B+C,W=D/V,w=(q-.6)/W,d=w<0?-1:(w%1)*D;
  // d, lo que lleva recorrido el fotón
  if(d<0){pon(E.f0,0,0,0);pon(E.f1,0,0,0);pon(E.f2,0,0,0)}
  else if(d<A){pon(E.f0,46+d,G.a,1);pon(E.f1,0,0,0);pon(E.f2,0,0,0);m.forEach(e=>ver(e,0))}
  else if(d<A+B){const r=d-A,l=G.X-G.x,h=G.a-G.b;pon(E.f0,0,0,0);pon(E.f1,G.x+Math.min(r,l),G.a-Math.max(0,r-l),.9);pon(E.f2,G.x+Math.max(0,r-h),G.a-Math.min(r,h),.9);ver(mk[0],r>142-G.x);ver(mk[1],r>h+142-G.x);mk[1].setAttribute('transform',k?'rotate(90)':'')}
  else{const r=d-A-B,p=k===2&&r>228-G.X;pon(E.f0,G.X+r,G.b,1);pon(E.f1,0,0,0);pon(E.f2,0,0,0);ver(m[0],!p);ver(m[1],!p);m[1].setAttribute('transform',k?'rotate(90)':'');ver(m[2],p)}
  // la pantalla: lo de antes se apaga; el primer fotón deja un punto, y después se juntan muchos
  const pr=q<.55&&dt,n=pr?N:!dt?(k?0:N):q<.6+W?0:Math.round(1+(N-1)*DTR(q,.7+W,2.9+W)**1.6),c=pr?PAT[(k+2)%3]:PAT[k],id=c*1000+n;if(id!==np){np=id;E.pts.setAttribute('d',n?PT[c].slice(0,n).join(''):'')}E.pts.setAttribute('opacity',pr?(1-q/.55).toFixed(2):1);E.pts.setAttribute('stroke-width',n===1?4:1.5)}}})}
}/*dib-fin*/
