/* ================= el cambio de tubo, a dos manos ================= */
// Como se hace en el laboratorio, de pie delante de la mesa: la mano derecha baja la tensión a cero; la izquierda saca el tubo con su funda de los dos brazos y lo acerca; la derecha tira del tubo, lo deja en la mesa, coge el otro y lo mete en la funda, que es la misma; la izquierda lo devuelve a los brazos, y la derecha vuelve a subir la tensión. Las posturas salen de cua_manoh_d.js; aquí está por dónde va cada pieza, y la mano va con ella.
// El brazo de arriba cede al empujar el tubo hacia arriba (PLCE, en a.js): así sale su punta del agujero del de abajo, y luego la otra.
const CAMB=(()=>{if(typeof MANOS==='undefined'||!MANOS.on)return {on:false};const MD=MANOS.nueva(),MI=MANOS.nueva(),F=MANOS.F,Q=()=>new THREE.Quaternion(),UN=V3(1,1,1),ESP=new THREE.Matrix4().makeScale(-1,1,1),Y=V3(0,1,0),O={on:true,MD,MI},
 s3=t=>{t=cl(t,0,1);return t*t*(3-2*t)},mj=t=>{t=cl(t,0,1);return t*t*t*(10+t*(6*t-15))},vde=x=>x/(30*DEG),en=(t,a,b)=>b>a?cl((t-a)/(b-a),0,1):t>=b?1:0,
 com=o=>new THREE.Matrix4().compose(o.p,o.q,UN),des=m=>{const p=V3(),q=Q();m.decompose(p,q,V3());return {p,q}},
 mez=(a,b,t,c,d)=>{const u=1-t,p=c?a.p.clone().multiplyScalar(u*u*u).addScaledVector(c,3*u*u*t).addScaledVector(d,3*u*t*t).addScaledVector(b.p,t*t*t):a.p.clone().lerp(b.p,t);return {p,q:a.q.clone().slerp(b.q,t)}},
 // de la pieza a la palma: la derecha, tal cual; la izquierda, en un espejo
 palD=(m,g)=>des(m.clone().multiply(F[g].X)),palI=(m,g)=>des(m.clone().multiply(ESP).multiply(F[g].X).multiply(ESP)),
 // un eje (y, hacia arriba del tubo) y el lado de la palma (x)
 eje=(y,x)=>{const b=y.clone().normalize(),a=x.clone().addScaledVector(b,-x.dot(b)).normalize();return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a,b,a.clone().cross(b)))};
 // La funda, con el tubo dentro: su sitio en los brazos (L0) y delante de ellos, inclinada hacia la mano derecha (LW). uW: hacia dónde sale el tubo
 // rT: por dónde coge la funda la izquierda, alrededor de ella, para que el antebrazo venga de delante; delante de los brazos la funda gira un poco sobre sí misma, con la mano
 const rT=35*DEG,rY=a=>new THREE.Matrix4().makeRotationY(a),uW=V3(.70,-.60,.38).normalize(),L0={p:V3(0,YT,ZT),q:Q()},LW={p:V3(.005,.350,-.010),q:Q().setFromUnitVectors(Y,uW.clone().negate()).multiply(Q().setFromAxisAngle(Y,-15*DEG))},yT=.061,yP=-.1545,SAL=.288;
 // k: 0 a 1, lo que se ha levantado (10 mm), echado hacia delante y bajado
 const A1=.0102,A2=.105,sale=(a,b,c)=>{const q=Q().setFromAxisAngle(V3(1,0,0),-A2*b),t=V3(0,TE.y1,0),p=V3(0,YT+A1*a,ZT).add(t).sub(t.clone().applyQuaternion(q)).addScaledVector(Y.clone().applyQuaternion(q),-(A1+.0120)*c);return {p,q}},LF=sale(1,1,1);
 const cede=a=>{PLCE.rotation.z=Math.atan(a/.088)*1};
 // los tubos en la mesa
 const mesa=k=>{const [x,z,a]=MES[k],d=V3(Math.cos(a),0,Math.sin(a));return {p:V3(x,.0091,z),q:eje(d.clone().negate(),Y)}},MT=[mesa(0),mesa(1)];
 // al salir de la funda y al entrar en ella: la palma de la derecha, por encima del tubo
 const qW=(y=>eje(y,Y.clone().addScaledVector(y,-y.y).applyAxisAngle(y,-8*DEG)))(uW.clone().negate()),TE_=(k,s)=>({p:LW.p.clone().addScaledVector(uW,s),q:qW.clone()}),
 cogeP=o=>com(o).multiply(new THREE.Matrix4().makeTranslation(0,yP,0)),cogeT=o=>com(o).multiply(rY(rT)).multiply(new THREE.Matrix4().makeTranslation(0,yT,0));
 // el mando: GM_, a mitad de un giro: la mano va de tener el pulgar arriba a tener la palma hacia abajo, que es lo que da de sí el antebrazo
 const GM_=-30*DEG,GIR=78*DEG,mandoP=(g,f=1)=>{const o=FAT.k.g.parent,m=f*f*(3-2*f);o.updateWorldMatrix(true,false);return palD(o.matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,.013*(1-m))).multiply(new THREE.Matrix4().makeRotationZ(g)),'K')}; // con los dedos abiertos, algo más fuera: si no, tocarían el frontal
 // hacia dónde prefiere quedar cada codo, y por dónde se va cada mano
 // CD, la derecha con el tubo junto a la funda; CM, en la mesa; CK, en el mando; CI, la izquierda
 const CD=V3(.40,-.06,.91).normalize(),CM=V3(.36,.20,.91).normalize(),CK=V3(-.22,.06,.97).normalize(),CI=V3(-.40,-.10,.91).normalize(),VD=V3(.66,.16,.73).normalize(),VK=V3(.02,.10,1).normalize(),VI=V3(-.93,.10,.34).normalize();
 const nat=(M,st,f,iz)=>{const m=f*f*(3-2*f),q=MANOS.de(st).q.clone().slerp(F[st].q,m),e=V3(...CUMH.e).applyQuaternion(q);if(iz)e.x=-e.x;return e.applyQuaternion(M.q)};
 // el codo, hacia donde prefiere quedar, sin doblar la muñeca más de medio radián
 const codo=(M,st,f,iz,c)=>{const a=nat(M,st,f,iz),b=c||(iz?CI:CD),w=Math.acos(cl(a.dot(b),-1,1)),k=V3().crossVectors(a,b);if(w<1e-3)return a;return a.applyAxisAngle(k.normalize(),Math.min(w*(iz?.5:1),.50))};
 // a qué distancia, por v, queda la mano M entera fuera de la imagen. Si es mucha (el móvil de pie), no va tan lejos: aparece y desaparece poco a poco
 const lejos=(M,v)=>{const J=F.R.j,p=V3(),m=com(M);CAM.updateMatrixWorld();for(let L=.15;L<1.5;L+=.05){let a=1,b=1,c=1,d=1;for(const j of J){p.copy(j).applyMatrix4(m).addScaledVector(v,L).applyMatrix4(CAM.matrixWorldInverse);if(p.z>-.05)return L;p.applyMatrix4(CAM.projectionMatrix);if(p.x<1.08)a=0;if(p.x>-1.08)b=0;if(p.y<1.08)c=0;if(p.y>-1.08)d=0}if(a||b||c||d)return L}return 1.2};
 const lugar=(g,o)=>{g.position.copy(o.p);g.quaternion.copy(o.q)};let m=null;O.MOV=()=>m;
 // La luz: además de la de los dos montajes, la de en medio, sin el tubo en los brazos ni ninguno en la mesa (2). Mientras se cambia se pasa poco a poco de una a otra, y así ninguna sombra se queda donde ya no hay nada. l: 0, el de partida; 1, el de en medio; 2, el otro
 const LZ=()=>[0,1,2].every(k=>LUCES.M.has(k)),luz=l=>{const M=LUCES.M,a=M.get(l<1?m.a:2),b=M.get(l<1?2:m.b);LM.a=a;LM.b=b;uL.tVA.value=a.v.texture;uL.tVB.value=b.v.texture;uL.tPA.value=a.p.texture;uL.tPB.value=b.p.texture;uL.tTA.value=a.t.texture;uL.tTB.value=b.t.texture;uL.uMx.value=Math.round((l<1?l:l-1)*20)/20};
 BAKE.step=(f=>now=>m&&m.luz?false:f(now))(BAKE.step);
 // para calcular la de en medio: todo por el aire, a la vista y sin dar sombra
 O.aire=v=>{if(m)return;if(v){lugar(FUN,LW);for(const i of[0,1])for(const g of[TUB[i].g,TUS[i].g])lugar(g,TE_(i,SAL*.7))}else O.quieto();for(const b of[FNB,TUB[0].B,TUB[1].B,TUS[0].B,TUS[1].B])for(const q of b.casters)v?q.layers.disable(1):q.layers.enable(1)};
 // empieza: de S.k a k. Se reparten los tiempos (s); R: lo deprisa que va todo
 O.pon=k=>{const a=S.k,hay=S.on&&D.m>.04,D0=hay?FAT.ang(0)-FAT.ang(D.m):0,n=Math.ceil(D0/GIR),D1=S.on?FAT.ang(0)-FAT.ang(S.kv):0,n1=Math.ceil(D1/GIR),GT=.48,GV=.58,g=n=>n?n*GT+(n-1)*GV:0,T={};
  T.k0=hay?.80:0;T.k1=T.k0+(hay?.15:0);T.k2=T.k1+g(n);T.i0=Math.max(.80,T.k2-.04);T.i1=T.i0+.16;T.i2=T.i1+.20;T.i3=T.i2+.20;T.i4=T.i3+.18;T.i5=T.i4+.72;
  T.d0=T.i5;T.d1=T.d0+.15;T.d2=T.d1+.48;T.d3=T.d2+.58;T.d4=T.d3+.12;T.d5=T.d4+.34;T.d6=T.d5+.14;T.d7=T.d6+.66;T.d8=T.d7+.48;T.d9=T.d8+.12;
  T.i6=T.d9+.72;T.i7=T.i6+.18;T.i8=T.i7+.20;T.i9=T.i8+.18;T.iA=T.i9+.14;T.iB=T.iA+.76;
  T.k3=T.d9+.72;T.k4=Math.max(T.k3+.14,T.i9+.02);T.k5=T.k4+g(n1);T.k6=T.k5+(n1?.12:0);T.fin=Math.max(T.iB,(n1?T.k6:T.d9)+.80);
  m={a,b:k,t:0,luz:LZ(),T,n,n1,D0,D1,a0:FAT.ang(D.m),hay,GT,GV,vel:1.15,e:{}};
  // sitios de paso
  const P=m.P={};P.k=(u,f)=>mandoP(GM_+u,f);P.t0=palI(cogeT(L0),'T');P.eA=palD(cogeP(TE_(a,0)),'P');P.mA=palD(cogeP(MT[a]),'P');P.mB=palD(cogeP(MT[k]),'P');P.eB=palD(cogeP(TE_(k,0)),'P');
  const kI=D0/Math.max(1,n)/2,ini=hay?P.k(-kI,0):P.eA,v0=hay?VK:VD,v1=n1?VK:VD,LD=Math.min(.80,lejos(ini,v0)),LI=Math.min(.80,lejos(P.t0,VI)),sal=n1?P.k(-D1/n1/2,0):P.eB,LD2=Math.min(.80,lejos(sal,v1));m.fd=LD>.79;m.fi=LI>.79;m.fd2=LD2>.79;const mv=(o,v,l)=>({p:o.p.clone().addScaledVector(v,l),q:o.q});P.d0=mv(ini,v0,LD);P.i0=mv(P.t0,VI,LI);P.d1=mv(sal,v1,LD2);return m};
 // lo que hace el mando en el instante t, desde t0, en n giros: [cuánto se ha girado (0 a 1), ángulo de la mano, cuánto cierra]
 const giro=(t,t0,n,GT,GV,D0,s)=>{const h=D0/n/2;let u=t-t0;for(let i=0;i<n;i++){if(u<GT||i===n-1){const x=s3(en(u,0,GT));return [(i+x)/n,s*(-h+2*h*x),1]}u-=GT;if(u<GV){const x=s3(en(u,GV*.14,GV*.86));return [(i+1)/n,s*(h-2*h*x),1-.72*(s3(en(u,0,GV*.24))-s3(en(u,GV*.76,GV)))]}u-=GV}};
 // todo, en el instante t
 O.en=t=>{const {a,b,T,P}=m,o={};
  // la funda
  let L,s=0,dz=0;if(t<T.i4){const x=s3(en(t,T.i1,T.i2)),y=s3(en(t,T.i2,T.i3)),z=s3(en(t,T.i3,T.i4));L=sale(x,y,z);dz=Math.max(0,A1*x-(A1+.0120)*z)}else if(t<T.i5)L=mez(LF,LW,mj(en(t,T.i4,T.i5)),LF.p.clone().add(V3(.004,-.015,.090)),LW.p.clone().add(V3(-.020,.020,-.060)));else if(t<T.d9)L=LW;else if(t<T.i6)L=mez(LW,LF,mj(en(t,T.d9,T.i6)),LW.p.clone().add(V3(-.020,.020,-.060)),LF.p.clone().add(V3(.004,-.015,.090)));else{const z=1-s3(en(t,T.i6,T.i7)),y=1-s3(en(t,T.i7,T.i8)),x=1-s3(en(t,T.i8,T.i9));L=sale(x,y,z);dz=Math.max(0,A1*x-(A1+.0120)*z)}
  o.L=L;o.dz=dz;
  // los tubos: dónde está cada uno, y si es el que va en la funda
  // (cA, cB: cómo lo lleva la mano. Dentro de la funda el tubo está girado de otra forma alrededor de su eje, y coge la de la mano mientras sale)
  const qL=L.q,tu=(k,s,x)=>{const c=TE_(k,s);return {p:c.p,q:qL.clone().slerp(c.q,x)}};if(t<T.d1){o.A={p:L.p,q:qL};o.cA=TE_(a,0)}else if(t<T.d2){const x=mj(en(t,T.d1,T.d2));o.A=tu(a,SAL*x,s3(x*1.6));o.cA=TE_(a,SAL*x)}else if(t<T.d3){const E0=TE_(a,SAL);o.A=mez(E0,MT[a],mj(en(t,T.d2,T.d3)),E0.p.clone().addScaledVector(uW,.050).add(V3(0,-.01,0)),MT[a].p.clone().add(V3(.03,.075,.01)))}else o.A=MT[a];o.Am=t>=T.d3;
  if(t<T.d6)o.B=MT[b];else if(t<T.d7){const E0=TE_(b,SAL);o.B=mez(MT[b],E0,mj(en(t,T.d6,T.d7)),MT[b].p.clone().add(V3(.02,.085,.01)),E0.p.clone().addScaledVector(uW,.060).add(V3(0,-.01,0)))}else if(t<T.d8){const x=1-mj(en(t,T.d7,T.d8));o.B=tu(b,SAL*x,s3(x*1.6));o.cB=TE_(b,SAL*x)}else{o.B={p:L.p,q:qL};o.cB=TE_(b,0)}o.Bm=t<T.d6;
  // la mano izquierda, con la funda. Los últimos centímetros, de lado y con la mano abierta: la funda entra entre el pulgar y los dedos
  {const c=Math.min(s3(en(t,T.i0,T.i1)),1-s3(en(t,T.i9,T.iA))),M=palI(cogeT(L),'T'),x=t<T.i0?1-mj(en(t,T.i0-.80,T.i0)):t>T.iA-.05?mj(en(t,T.iA-.05,T.iB)):0;if(x>0){const u=1-x,g=M.p.clone();M.p.multiplyScalar(u*u*u).addScaledVector(g.clone().add(V3(-.13,0,-.004)),3*u*u*x).addScaledVector(P.i0.p.clone().lerp(g,.45).add(V3(-.05,.03,.02)),3*u*x*x).addScaledVector(P.i0.p,x*x*x)}o.I={M,f:c,st:'T',v:t>T.i0-.80&&t<T.iB?m.fi?s3(en(t,T.i0-.80,T.i0-.52))*(1-s3(en(t,T.iB-.30,T.iB))):1:0}}
  // la derecha: el mando, el tubo que sale, el que entra y otra vez el mando
  {let M,st,f,c=CD;const mc=x=>CK.clone().lerp(CD,x).normalize(),kI=m.n?m.D0/m.n/2:0,kF=m.n1?m.D1/m.n1/2:0,E0=TE_(a,0);if(m.hay&&t<T.k2){st='K';if(t<T.k0){M=mez(P.d0,P.k(-kI,0),mj(en(t,0,T.k0)));f=0}else if(t<T.k1){f=s3(en(t,T.k0,T.k1));M=P.k(-kI,f)}else{const g=giro(t,T.k1,m.n,m.GT,m.GV,m.D0,1);f=g[2];M=P.k(g[1],f);o.g=g[0]}c=CK}
   else if(t<T.d0){const t0=m.hay?T.k2:T.d0-.95,y=en(t,t0,t0+.14),A=m.hay?P.k(kI,1-y):P.d0,x=mj(en(t,Math.max(t0+(m.hay?.06:0),T.d0-1.05),T.d0));if(!m.hay){st='P';f=0}else if(y<1){st='K';f=1-y}else{st='A';f=1-s3(en(t,t0+.14,T.d0-.20))} // suelta el mando, y por el camino la mano se relaja
    const z=A.p.clone().add(V3(.005,.01,.10));M=mez(A,P.eA,x,z,P.eA.p.clone().add(V3(.06,.02,.08)));if(m.hay)M.p.add(V3(.004,0,.030).multiplyScalar(s3(y)*(1-x)*(1-x)));if(m.hay)c=mc(x);o.g=1}
   else if(t<T.d4){st='P';M=palD(cogeP(o.cA||o.A),'P');f=Math.min(s3(en(t,T.d0,T.d1)),1-s3(en(t,T.d3,T.d4)));c=CD.clone().lerp(CM,s3(en(t,T.d1,T.d3))).normalize();o.g=1}
   else if(t<T.d5){st='P';const x=mj(en(t,T.d4,T.d5));M=mez(P.mA,P.mB,x);M.p.y+=.045*Math.sin(Math.PI*x);f=0;c=CM;o.g=1}
   else if(t<T.d9){st='P';M=palD(cogeP(o.cB||o.B),'P');f=Math.min(s3(en(t,T.d5,T.d6)),1-s3(en(t,T.d8,T.d9)));c=CM.clone().lerp(CD,s3(en(t,T.d6,T.d8))).normalize();o.g=1}
   else if(m.n1&&t<T.k6+.01){st='K';c=CK;if(t<T.k3){const x=mj(en(t,T.d9,T.k3)),B=P.k(kF,0);st='A';f=s3(en(t,T.d9+.08,T.k3-.04));M=mez(P.eB,B,x,P.eB.p.clone().add(V3(.05,.02,.08)),B.p.clone().add(V3(.01,.01,.10)));c=mc(1-x);o.g=1}else if(t<T.k4){f=s3(en(t,T.k3,T.k3+.14));M=P.k(kF,f);o.g=1}else if(t<T.k5){const g=giro(t,T.k4,m.n1,m.GT,m.GV,m.D1,-1);f=g[2];M=P.k(g[1],f);o.g1=g[0]}else{f=1-s3(en(t,T.k5,T.k6));M=P.k(-kF,f);o.g1=1}}
   else{const A=m.n1?P.k(-kF,0):P.eB,t0=m.n1?T.k6:T.d9;st=m.n1?'K':'P';f=0;M=mez(A,{p:P.d1.p,q:A.q},mj(en(t,t0,t0+.78)));if(m.n1){o.g1=1;c=CK}else o.g=1}
   const z1=(m.n1?T.k6:T.d9)+.78;o.D={M,f,st,c,v:(m.fd?s3(en(t,0,.28)):1)*(m.fd2?1-s3(en(t,z1-.30,z1)):1)}}
  return o};
 const M4=new THREE.Matrix4(),cap=(o,y0,y1,r)=>[V3(0,y0,0).applyQuaternion(o.q).add(o.p),V3(0,y1,0).applyQuaternion(o.q).add(o.p),r];
 // pone cada cosa donde toca en el instante t
 O.va=t=>{const o=O.en(t),{a,b}=m;lugar(FUN,o.L);cede(o.dz);// cada tubo está dos veces; se usa la pieza que tiene luz en cada momento
  for(const [k,q,en] of[[a,o.A,o.Am&&m.luz],[b,o.B,o.Bm||!m.luz]]){lugar(TUB[k].g,q);lugar(TUS[k].g,q);TUB[k].g.visible=!en;TUS[k].g.visible=!!en}
  if(m.luz)luz(t<m.T.d9?s3(en(t,m.T.i2,m.T.i5)):1+s3(en(t,m.T.d9,m.T.i9)));
  for(const [h,q,iz] of[[MD,o.D,0],[MI,o.I,1]]){if(!q.v){h.pon(M4,'T',0,null,0);continue}const e=codo(q.M,q.st,q.f,iz,q.c);M4.compose(q.M.p,q.M.q,UN);if(iz)M4.multiply(ESP);h.pon(M4,q.st,q.f,e,q.v);h.sombra(iz?[cap(o.L,-.118,.118,.0135)]:o.Am?o.Bm?null:[cap(o.B,-.155,.13,.0085)]:t>m.T.d1?[cap(o.A,-.155,.13,.0085)]:null,1)}
  if(S.on)D.m=o.g1!==undefined?vde(o.g1*m.D1):m.hay?Math.max(0,vde(m.D0*(1-(o.g||0)))):0;FAT.k.g.rotation.z=FAT.ang(D.m);return o};
 // en los brazos, y los tubos en su sitio de siempre
 O.quieto=()=>{lugar(FUN,L0);cede(0);for(const i of[0,1]){lugar(TUB[i].g,L0);lugar(TUS[i].g,MT[i])}for(const h of[MD,MI])h.pon(M4,'T',0,null,0)};
 // un paso: lo que se oye, y el final. Devuelve true mientras dure
 O.paso=dt=>{if(!m)return false;const t0=m.t,T=m.T;m.t=Math.min(T.fin,m.t+Math.min(dt,.05)*m.vel);const pasa=x=>t0<x&&m.t>=x;O.va(m.t);if(S.k!==m.b&&m.t>=T.d8){S.k=m.b;mcSync()}
  const p=PSO.tub(),w=LW.p,z=MT[m.a].p,y=MT[m.b].p;if(pasa(T.i1+.05))SON.metal(p,.20,1.15);if(pasa(T.i3+.10))SON.metal(p,.26,1.25);if(pasa(T.d1+.04))SON.roce&&SON.roce({f:1700,v:.018,a:.05,s:.30,d:.10,p:w});if(pasa(T.d3-.02)){SON.cristal(z,.26,1);SON.madera(z,.30,1.15)}if(pasa(T.d6))SON.cristal(y,.16,1.08);if(pasa(T.d7+.04))SON.roce&&SON.roce({f:1700,v:.018,a:.05,s:.30,d:.10,p:w});if(pasa(T.i7-.04))SON.metal(p,.26,1.2);if(pasa(T.i9-.02))SON.metal(p,.32,1);
  if(m.t>=T.fin)O.acaba();return true};
 O.corta=()=>{if(m){m=null;O.quieto();monta(S.k);LUCES.a()}};
 // lo que esté a medias se da por hecho
 O.acaba=()=>{if(!m)return;const k=m.b;m=null;S.k=k;O.quieto();D.m=S.kv;D.kv=S.on?D.m:0;D.i=luce(D.kv);FAT.k.g.rotation.z=FAT.ang(D.m);monta(k);LUCES.a();sig()};
 return O})();
