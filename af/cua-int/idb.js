/*dib-ini*/{
//@@FILE cua_dib.js
/* ----- los dibujos de la guía, en movimiento ----- */
// Los de antes solo tenían el montaje, y no se veía por qué hay máximos (el profesor, 28 dic 2026, 22:55: «repasa todas, sobre todo la intro después de objetivo»). Los números, en af/esq/cua_int.py; lo común a todos los dibujos, en common/cua_dib.js.
// Doble rendija: las dos ondas van hasta un punto de la pantalla, que pasa del centro al primer mínimo y a los dos primeros máximos. En naranja, lo que un camino tiene de más. m: esa diferencia, en longitudes de onda
{const G={y:90,b:88,s:264,g:40,d:30,l:12.7,M:[0,.5,1,2]},ata=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
DIBG('.idp1',(s,P)=>{const E={};for(const k of['on1','on2','mas','per','mar','pu','pun','cd','cdl','cdp','cdt','fre'])E[k]=P.e(k);const x0=[...E.fre.children].map(()=>0);let h=0;
 return {T:[4.4,4.8,4.8,5],ini:[0,1.6],pinta(k,q,dt){h+=dt*.8;const m0=G.M[(k+3)%4],m=k===2&&q>=1.6&&!dt?1:m0+(G.M[k]-m0)*DSU(q/1.5),y=G.y-G.d*m,r1=Math.hypot(G.s-G.b,y-G.y+G.g),n=r1/G.l,n2=n+m,j=m/n2,X=G.b+(G.s-G.b)*j,Y=G.y+G.g+(y-G.y-G.g)*j;
  E.on1.setAttribute('d',DONDA(G.b,G.y-G.g,G.s,y,n,4,h));E.on2.setAttribute('d',DONDA(G.b,G.y+G.g,G.s,y,n2,4,h,j,1));const hay=m>.04;ata(E.mas,{d:hay?DONDA(G.b,G.y+G.g,G.s,y,n2,4,h,0,j):'',opacity:hay?1:0});ata(E.per,{d:`M${G.b} ${G.y-G.g}L${DF(X)} ${DF(Y)}`,opacity:hay?1:0});
  const z=DTR(q,1.3,1.6);ata(E.mar,{transform:`translate(${DF(X+5)} ${G.y+G.g+14})`,opacity:k?z:0});[...E.mar.children].forEach((e,i)=>e.style.visibility=i===k-1?'visible':'hidden');
  E.pu.setAttribute('transform',`translate(${G.s} ${DF(y)})`);E.pun.setAttribute('fill-opacity',(Math.cos(Math.PI*m)**2).toFixed(2));
  ata(E.cd,{opacity:k>1?z:0});E.cdl.setAttribute('d',`M${G.s+48} ${G.y-5}V${DF(Math.min(G.y-5,y+5))}`);E.cdp.setAttribute('transform',`translate(${G.s+48} ${DF(y)})`);E.cdt.setAttribute('transform',`translate(${G.s+54} ${DF((G.y+y)/2)})`);E.cdt.children[0].style.visibility=k<3?'visible':'hidden';E.cdt.children[1].style.visibility=k===3?'visible':'hidden';
  [...E.fre.children].forEach((e,i)=>e.setAttribute('transform',`translate(${DF(G.l*(h%1)-4)} 0)`))}}});
// Abertura: las ondas del centro de cada mitad, hasta un punto de la pantalla a una altura y del centro. Ese punto pasa del centro al primer anillo oscuro, donde se anulan, da la vuelta, sigue hasta el anillo brillante y vuelve al oscuro con una abertura más pequeña. f: lo que lleva de vuelta; la figura de la derecha está a la misma escala
const A={y:90,b:84,s:198,c:284,l:12.7,R:[30,30,30,30,20]},alt=(m,R)=>{const h=m*A.l/2;return h*Math.sqrt(1+(A.s-A.b)**2/(R*R/4-h*h))};
DIBG('.idp2',(s,P)=>{const E={};for(const k of['on1','on2','mas','per','mar','ray','hue','c2','c3','air','cr','crl','crp','crt','pu','pf','vu','hz','fre'])E[k]=P.e(k);let h=0;const BR=1.34;
 return {T:[4.4,4.8,4.6,5.6,5.4],ini:[0,0],pinta(k,q,dt){h+=dt*.8;const z=DSU((q-.3)/1.2),v=k===0&&dt?DSU(q/1.1):1,R=k===4?DMZ(30,20,z):k===0?DMZ(20,30,v):30,y1=alt(.5,R),y=k===0?y1*(1-v):k===1?y1*z:k===2?y1:k===3?DMZ(1,BR,z)*y1:DMZ(BR,1,z)*y1;
  // los dos caminos y lo que uno tiene de más
  const p=A.y-y,r1=Math.hypot(A.s-A.b,y-R/2),r2=Math.hypot(A.s-A.b,y+R/2),n=r1/A.l,m=(r2-r1)/A.l,n2=n+m,j=m/n2,X=A.b+(A.s-A.b)*j,Y=A.y+R/2+(p-A.y-R/2)*j,hay=m>.04;
  E.on1.setAttribute('d',DONDA(A.b,A.y-R/2,A.s,p,n,3.4,h));E.on2.setAttribute('d',DONDA(A.b,A.y+R/2,A.s,p,n2,3.4,h,j,1));ata(E.mas,{d:hay?DONDA(A.b,A.y+R/2,A.s,p,n2,3.4,h,0,j):'',opacity:hay?1:0});ata(E.per,{d:`M${A.b} ${DF(A.y-R/2)}L${DF(X)} ${DF(Y)}`,opacity:hay?1:0});
  const o=k===1||k===4?DTR(q,1.4,1.7):k===2?1:k===3?1-DTR(q,.2,.5):0;ata(E.mar,{opacity:o,transform:`translate(${A.b+7} ${DF(A.y+R+(R<25?15:13))})`});[...E.ray.children].forEach((e,i)=>e.setAttribute('d',`M${A.b} ${DF(A.y+R*(i-2.5)/3)}L${A.s} ${DF(p)}`));
  E.hue.children[0].setAttribute('d',`M${A.b} ${A.y-66}L${A.b} ${DF(A.y-R-1.9)}`);E.hue.children[1].setAttribute('d',`M${A.b} ${DF(A.y+R+1.9)}L${A.b} ${A.y+66}`);E.c2.setAttribute('transform',`translate(0 ${DF(30-R)})`);E.c3.setAttribute('transform',`translate(0 ${DF(R-30)})`);
  // la figura, y el punto que da la vuelta
  E.air.setAttribute('r',DF(y1*2.15/.61));const f=k===2?DSU((q-.4)/3.2):k===3?DSU((q-1.6)/3):0,a=2*Math.PI*f,I=Math.max(Math.cos(Math.PI*m)**2,m>.55?.42*DTR(m,.55,.66):0);ata(E.pu,{transform:`translate(${A.s} ${DF(p)})`});ata(E.pf,{transform:`translate(${DF(A.c+y*Math.sin(a))} ${DF(A.y-y*Math.cos(a))})`});for(const e of[E.pu,E.pf])e.children[1].setAttribute('fill-opacity',I.toFixed(2));
  // la vuelta que lleva dada; con la abertura pequeña queda dibujada, con el radio del anillo
  const w=k===4?1:f,zz=k===3?DSU((q-.1)/.5):0;E.vu.setAttribute('d',w<.01||y<2?'':w>.995?`M${A.c} ${DF(A.y-y)}A${DF(y)} ${DF(y)} 0 1 1 ${A.c-.01} ${DF(A.y-y)}`:`M${A.c} ${DF(A.y-y)}A${DF(y)} ${DF(y)} 0 ${w>.5?1:0} 1 ${DF(A.c+y*Math.sin(a))} ${DF(A.y-y*Math.cos(a))}`);
  ata(E.hz,{d:`M${A.s+6} ${DF(p)}H${A.c-7}`,opacity:f>.02&&f<.98?0:.9});const cz=k===4?DTR(q,1.6,2):0;ata(E.cr,{opacity:cz});E.crl.setAttribute('d',`M${A.c} ${A.y}H${DF(A.c+y-5)}`);E.crp.setAttribute('transform',`translate(${DF(A.c+y)} ${A.y})`);E.crt.setAttribute('transform',`translate(${DF(A.c+y/2+1)} ${A.y-6})`);
  [...E.fre.children].forEach(e=>e.setAttribute('transform',`translate(${DF(A.l*(h%1)-4)} 0)`))}}});
// Red: la onda de cada hueco en una misma dirección, que va del máximo central a una dirección intermedia y a los dos primeros máximos. m: lo que cada onda recorre de más que la de al lado, en longitudes de onda
const N={y:100,b:80,d:34,l:11,L:92,m:210,p:294,D:37,M:[0,.5,1,2]};
DIBG('.idp3',(s,P)=>{const E={};for(const k of['per','mar','dir','ang','anl','cr','crl','crp','crt','sen','fre'])E[k]=P.e(k);const R=P.l('ray'),S=P.l('mas');let h=0;
 return {T:[4.4,4.8,5.4,5],ini:[0,1.6],pinta(k,q,dt){h+=dt*.8;const m0=N.M[(k+3)%4],m=!dt&&k===2?1:m0+(N.M[k]-m0)*DSU(q/1.5),t=Math.asin(m*N.l/N.d),c=Math.cos(t),v=Math.sin(t);
  R.forEach((e,i)=>{const y=N.y+N.d*(i-1.5),l=Math.min(N.L,(y-11)/Math.max(v,1e-3)),n=l/N.l,j=i*m/n,x2=N.b+l*c,y2=y-l*v;e.setAttribute('d',DONDA(N.b,y,x2,y2,n,3.2,h,j,1));S[i].setAttribute('d',i&&m>.03?DONDA(N.b,y,x2,y2,n,3.2,h,0,j):'')});
  const e=3*m*N.l,z=DTR(q,1.3,1.6);ata(E.per,{d:`M${N.b} ${N.y-1.5*N.d}L${DF(N.b+e*c)} ${DF(N.y+1.5*N.d-e*v)}`,opacity:m>.03?1:0});ata(E.mar,{opacity:k>1?z:0,transform:`translate(${N.b+(k<3?3:6)} ${N.y-N.d/2+(k<3?17:9)})`});[...E.mar.children].forEach((e,i)=>e.style.visibility=i===k-2?'visible':'hidden');
  const a=Math.atan2(N.D*m,N.p-N.m),T=Math.tan(a);ata(E.dir,{d:`M${N.m+5} ${DF(N.y-5*T)}L${N.p-3} ${DF(N.y-(N.p-N.m-3)*T)}`});ata(E.ang,{d:`M${N.m+34} ${N.y}A34 34 0 0 0 ${DF(N.m+34*Math.cos(a))} ${DF(N.y-34*Math.sin(a))}`,opacity:m>.15?1:0});ata(E.anl,{opacity:m>.6?1:0,transform:`translate(${DF(N.m+39)} ${DF(N.y-3-(m>1?(m-1)*8:0))})`});
  const y=N.y-N.D*m;ata(E.cr,{opacity:k>1?z:0});E.crl.setAttribute('d',`M${N.p+31} ${N.y-5}V${DF(Math.min(N.y-5,y+5))}`);E.crp.setAttribute('transform',`translate(${N.p+31} ${DF(y)})`);E.crt.setAttribute('transform',`translate(${N.p+35} ${DF((N.y+y)/2)})`);E.crt.children[0].style.visibility=k<3?'visible':'hidden';E.crt.children[1].style.visibility=k===3?'visible':'hidden';ata(E.sen,{cy:DF(y),opacity:k===1?0:DTR(q,1.2,1.5)});
  [...E.fre.children].forEach(e=>e.setAttribute('transform',`translate(${DF(N.l*(h%1)-2)} 0)`))}}})}
}/*dib-fin*/
