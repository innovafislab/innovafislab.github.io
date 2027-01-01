/* ================= la mano que pone y quita el polarizador ================= */
// Una mano izquierda entra por la izquierda, para no tapar nunca el monitor: al poner o quitar el polarizador hay que ver lo que les pasa a los anillos. Coge el disco por el canto (los dedos por debajo, del lado de la escala, que en la mesa queda boca abajo; el pulgar, por encima), lo levanta, lo gira hasta ponerlo de pie, mete el vástago en su columna, lo suelta y se va. Al quitarlo, lo contrario. Mientras va por el aire, la luz de la mesa y la del banco pasan, poco a poco, de la de un sitio a la del otro (cua_luces.js: 0, en la mesa; 1, en el banco; 2, en el aire)
// La malla (cua_manoz.js) es de una mano derecha que coge el disco desde el lado de la escala. Con la matriz PM se ve en un espejo puesto en el plano del disco, y es una izquierda que lo coge desde el otro lado; va girada de en torno al eje, para que los dedos no den en la palanca, y sa más afuera, para que no entren en el aro de la escala
const POLP={x:LAY.S.pot[0],z:LAY.S.pot[1],th:LAY.S.pot[2],fi:68*DEG,de:35*DEG,sa:.0060,t1:.10658,sube:.054};
// al cogerlo de la mesa los dedos entran a ras de la madera y el canto del disco va subiendo apoyado en ellos. En veinte pasos: lo que tiene que subir la mano para no hundirse en la mesa (mm) y lo que se inclina el disco (grados), calculado con las dos mallas (af/mano_cua/recoge2.py)
const POLR=[[8.6,0.00],[8.6,0.00],[8.6,0.00],[8.6,0.00],[8.6,0.00],[8.6,0.00],[8.6,0.00],[8.6,1.03],[8.6,2.52],[8.6,3.12],[8.6,3.59],[8.6,3.92],[7.9,4.06],[6.1,4.70],[3.5,5.26],[1.4,5.79],[0.3,6.18],[0.0,6.12],[0.0,6.12],[0.0,6.12],[0.0,6.12]];
const POL=(()=>{const Q=()=>new THREE.Quaternion(),UN=V3(1,1,1),up=V3(0,1,0),R0=Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0,-1,0),V3(Math.cos(POLP.th),0,Math.sin(POLP.th)),V3(-Math.sin(POLP.th),0,Math.cos(POLP.th)))),g=V3(0,Math.sin(POLP.fi),Math.cos(POLP.fi)),w=g.clone().applyAxisAngle(V3(1,0,0),POLP.de).applyQuaternion(R0),aj=V3().crossVectors(w,up), // th: hacia dónde queda, en la mesa, la palanca a 0°; w: el lado por el que se coge
  PM=new THREE.Matrix4().makeScale(-1,1,1).multiply(new THREE.Matrix4().makeRotationX(POLP.de)).multiply(new THREE.Matrix4().makeTranslation(0,POLP.sa*g.y,POLP.sa*g.z));
 const ss=t=>{t=cl(t,0,1);return t*t*(3-2*t)},mj=t=>{t=cl(t,0,1);return t*t*t*(10+t*(6*t-15))},en=(t,a,b)=>cl((t-a)/(b-a),0,1); // mj: como se mueve un brazo, arranca y frena sin tirones
 // en la mesa, levantado t radianes por el lado de la mano: se apoya en el aro de la escala o, con la palanca a más de 60°, en la punta de la palanca
 const mesa=t=>({p:V3(POLP.x,Math.max(.0370*Math.sin(t)+.0124*Math.cos(t),.1010*Math.cos(POLP.th+POB.k.rotation.x)*Math.sin(t)+.0078*Math.cos(t))+.0004,POLP.z),q:Q().setFromAxisAngle(aj,t).multiply(R0)}),banco=h=>({p:V3(XPO,ZYA+h,0),q:Q()});
 let A=mesa(POLP.t1);const pon=o=>{POB.g.position.copy(o.p);POB.g.quaternion.copy(o.q)},B=banco(POLP.sube),bez=(a,b,c,d,t)=>{const u=1-t;return a.clone().multiplyScalar(u*u*u).addScaledVector(b,3*u*u*t).addScaledVector(c,3*u*t*t).addScaledVector(d,t*t*t)};
 // por el aire: sube por delante del banco, mientras gira, y entra por encima de su columna
 const aire=t=>({p:bez(A.p,V3(.050,.235,.235),V3(-.215,.345,.165),B.p,t),q:A.q.clone().slerp(B.q,ss(en(t,.02,.80)))});
 const rec=(k,i)=>{k=cl(k,0,1)*20;const n=Math.min(19,Math.floor(k));return POLR[n][i]+(POLR[n+1][i]-POLR[n][i])*(k-n)};
 /* tiempos (s), al ponerlo: llega, lo coge, lo lleva, lo mete, lo suelta y se va */
 const T={a:.98,b0:.82,b:1.42,c0:1.34,c:2.58,d0:2.55,d:3.08,e0:3.13,e:3.41,f0:3.29,f:4.18},DUR=T.f;
 const est={t:0,dir:0,L0:.8,L1:.8,ev:0},EP=V3(-.50,.86,.08).normalize(),EF=V3(-.88,.34,.33).normalize(),LE0=V3(-.58,.81,.05).normalize(),LE1=V3(-.91,.40,.12).normalize(),m4=new THREE.Matrix4(),m5=new THREE.Matrix4(),q=Q(),v=V3(),c=V3();
 // todo lo que hay en el instante t: dónde está el disco, dónde la mano (en el marco del disco, más lo que le falta para llegar o lo que se ha ido) y cuánto tiene cerrados los dedos
 function en_(t){A=mesa(POLP.t1);const kr=en(t,T.b0,T.b),o=t<T.c0?mesa(rec(kr,1)*DEG):t<T.c?aire(mj(en(t,T.c0,T.c))):banco(POLP.sube*(1-mj(en(t,T.d0,T.d))));
  const u=t<T.b?(t<T.b0?ss(en(t,.12,T.b0)):1+ss(en(kr,.46,1))):t<T.e0?2:t<T.f0+.06?2-ss(en(t,T.e0,T.e)):1-ss(en(t,T.f0+.06,T.f-.1)),l=1-mj(en(t,0,T.a)),r=ss(en(t,T.f0,T.f0+.34)),s=mj(en(t,T.f0+.02,T.f+.12))/mj(en(T.f,T.f0+.02,T.f+.12));
  // coge: aún está cogiéndolo de la mesa: la mano lleva ya el giro que tendrá al final; fu: lo que le falta para llegar al canto; su: lo que sube
  return {o,coge:t<T.c0,fu:.044*(1-ss(en(kr,0,.72))),su:rec(kr,0)*.001,u,l,r,s,luz:t<T.c0?0:t<T.c0+.24?ss(en(t,T.c0,T.c0+.24)):t<T.d0-.18?1:1+ss(en(t,T.d0-.18,T.d)),codo:ss(en(t,T.c0,T.c)),pol:t>=T.d-.10?1:0}}
 // H: el marco de la mano en la escena
 function mano(e){if(e.coge){m4.compose(A.p,A.q,UN);m4.elements[12]+=w.x*e.fu;m4.elements[13]+=e.su;m4.elements[14]+=w.z*e.fu}else m4.compose(e.o.p,e.o.q,UN);m4.multiply(PM);if(e.r>0){m5.makeTranslation(.010*e.r,.055*e.r*g.y,.055*e.r*g.z);m4.multiply(m5)}
  if(e.l>0||e.s>0){const a=e.l>0,L=(a?est.L0:est.L1)*(a?e.l:e.s),d=a?LE0:LE1;v.copy(d).multiplyScalar(L);v.y+=(a?.10:.05)*Math.sin(Math.PI*Math.min(1,a?e.l:e.s));m4.elements[12]+=v.x;m4.elements[13]+=v.y;m4.elements[14]+=v.z}return m4}
 return {T,DUR,est,mesa,banco,aire,en:en_,mano,pon,w,g,EP,EF,ss,mj}})();
