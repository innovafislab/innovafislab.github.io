/* ================= contorno de una pieza: la línea que rodea su silueta tal como se ve ================= */
// Para el aro de la ayuda. Sirve para cualquier forma: un trípode, la U de una puerta fotoeléctrica, un trozo de un cuerpo que es una sola malla, un hilo o un cable. La silueta se dibuja en una rejilla pequeña, se mide a qué distancia queda cada casilla y el contorno es la línea que está a «margen» puntos de la pieza
// sila(q, margen) → {camino(): lo que va en el atributo d de un <path>, puntos(): [[x, y]…], en puntos de la imagen; vale(): si aún sirve con la cámara de ahora}. q, una cosa o varias juntas en una lista; de cada una:
//  mallas: [Mesh…], cuerpos (Body, con .casters), trozos ({me, a, n}: los n vértices de la malla me que empiezan en el a) o una función que las devuelva; caja: {m: Object3D, Matrix4 o función que la devuelva, b: [x0, x1, y0, y1, z0, z1] (m)}, para quedarse solo con lo que cae dentro
//  linea: [Vector3…] o función que la devuelva, y r, su radio (m): un hilo, un cable o una varilla fina
//  caja sin mallas: la propia caja, para lo que no tiene cuerpo (un haz de luz, un hueco)
//  ref: el grupo con el que se mueve (por defecto, el de la primera malla). El contorno va pegado a él: si la pieza se mueve, la sigue sin volver a calcularse
// Los huecos se marcan si son grandes (un aro); los pequeños, no
const sila=(()=>{const V=new THREE.Vector3(),W=new THREE.Vector3(),M4=new THREE.Matrix4(),I4=new THREE.Matrix4(),VP=new THREE.Matrix4(),NMAX=230;let G=new Uint8Array(1),F=new Float32Array(1);
 const mat4=m=>typeof m==='function'?mat4(m()):m.isObject3D?m.matrixWorld:m,mallas=q=>{const L=typeof q.mallas==='function'?q.mallas():q.mallas||[],R=[];for(const o of L)if(o)for(const e of o.casters||(o.B&&o.B.casters)||[o])R.push(e.me?e:{me:e});return R};
 // triángulos de una malla que caen en la caja: con su dibujo más sencillo, si lo tiene
 const TR=new WeakMap(),tris=({me:e,a:va,n:vn},c)=>{let m=TR.get(e);if(!m)TR.set(e,m=new Map());const k=(c?c.b.join()+(c.id||''):'')+(vn?'|'+va+'+'+vn:'');let t=m.get(k);if(t)return t;const g=e.geometry,P=g.attributes.position.array,I=g.index?g.index.array:null,L=g.userData.lod;let a=0,n=I?I.length:P.length/3;if(L&&!vn){let j=0;while(j<L.length-1&&L[j][1]>(c?60000:9000)&&L[j+1][1]>300)j++;[a,n]=L[j]}else if(L)[a,n]=L[0];
  const o=[],den=i=>!vn||i>=va&&i<va+vn;if(c){M4.copy(mat4(c.m)).invert().multiply(e.matrixWorld);const [x0,x1,y0,y1,z0,z1]=c.b;for(let i=a;i<a+n;i+=3){if(!den(I?I[i]:i))continue;V.set(0,0,0);for(let j=0;j<3;j++){const p=3*(I?I[i+j]:i+j);V.x+=P[p];V.y+=P[p+1];V.z+=P[p+2]}V.multiplyScalar(1/3).applyMatrix4(M4);if(V.x>=x0&&V.x<=x1&&V.y>=y0&&V.y<=y1&&V.z>=z0&&V.z<=z1)for(let j=0;j<3;j++)o.push(I?I[i+j]:i+j)}}else for(let i=a;i<a+n;i+=3){const q=I?I[i]:i;if(den(q))o.push(q,I?I[i+1]:i+1,I?I[i+2]:i+2)}
  t=Uint32Array.from(o);m.set(k,t);return t};
 return (q,margen=5)=>{const L=Array.isArray(q)?q:[q],bw=box.clientWidth,bh=box.clientHeight;camSet();CAM.updateMatrixWorld();VP.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse);
  // 1. todo lo que hay que dibujar, en puntos de la imagen: triángulos (T) y líneas (S: puntos y medio grueso)
  const T=[],S=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,ref=null;const cen=new THREE.Vector3();let nc=0;const cab=(x,y,r=0)=>{if(x-r<x0)x0=x-r;if(x+r>x1)x1=x+r;if(y-r<y0)y0=y-r;if(y+r>y1)y1=y+r};
  // punto de la escena a la imagen; detrás de la cámara no vale
  const pro=(x,y,z)=>{const e=VP.elements,w=e[3]*x+e[7]*y+e[11]*z+e[15];if(w<1e-4)return null;return [((e[0]*x+e[4]*y+e[8]*z+e[12])/w+1)*bw/2,(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/w)*bh/2,w]};
  for(const o of L){const c=o.caja,ms=mallas(o);if(o.ref&&!ref)ref=typeof o.ref==='function'?o.ref():o.ref;
   for(const z of ms){const e=z.me;if(!ref)ref=e;const t=tris(z,c);if(!t.length)continue;const P=e.geometry.attributes.position.array,E=e.matrixWorld.elements,H=new Map(),A=new Float32Array(t.length*2);let ok=true;
    for(let i=0;i<t.length;i++){let h=H.get(t[i]);if(h===undefined){const p=3*t[i],x=P[p],y=P[p+1],z=P[p+2],X=E[0]*x+E[4]*y+E[8]*z+E[12],Y=E[1]*x+E[5]*y+E[9]*z+E[13],Z=E[2]*x+E[6]*y+E[10]*z+E[14];h=pro(X,Y,Z);H.set(t[i],h);if(h){cab(h[0],h[1]);cen.x+=X;cen.y+=Y;cen.z+=Z;nc++}}if(!h){A[2*i]=NaN;continue}A[2*i]=h[0];A[2*i+1]=h[1]}
    T.push(A)}
   if(o.linea){const P=typeof o.linea==='function'?o.linea():o.linea,R=[];for(const p of P){const h=pro(p.x,p.y,p.z);if(!h){R.push(null);continue}const r=Math.max(.6,(o.r||0)*CAM.projectionMatrix.elements[5]*bh/2/h[2]);R.push([h[0],h[1],r]);cab(h[0],h[1],r);cen.add(p);nc++}S.push(R);if(!ref)ref=o.ref||SC}
   if(c&&!ms.length&&!o.linea){M4.copy(mat4(c.m));if(!ref)ref=c.m.isObject3D?c.m:SC;const [a,b,d,e,f,g]=c.b,C=[];for(let i=0;i<8;i++){V.set(i&1?b:a,i&2?e:d,i&4?g:f).applyMatrix4(M4);const h=pro(V.x,V.y,V.z);if(h){cab(h[0],h[1]);cen.add(V);nc++}C.push(h||[NaN,NaN])}const A=[];for(const [i,j,k,l] of[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]])for(const n of[i,j,k,i,k,l])A.push(C[n][0],C[n][1]);T.push(Float32Array.from(A))}}
  if(!nc)return {camino:()=>'',puntos:()=>[],vale:()=>false,n:0};cen.multiplyScalar(1/nc);ref=ref||SC;
  // solo lo que cae cerca de la imagen
  const mg=margen+4;x0=Math.max(-60,x0-mg);x1=Math.min(bw+60,x1+mg);y0=Math.max(-60,y0-mg);y1=Math.min(bh+60,y1+mg);if(x1<=x0||y1<=y0)return {camino:()=>'',puntos:()=>[],vale:()=>false,n:0};
  // 2. la rejilla: casillas de k puntos
  const k=Math.max(1,Math.max(x1-x0,y1-y0)/NMAX),w=Math.ceil((x1-x0)/k)+3,h=Math.ceil((y1-y0)/k)+3,N=w*h;if(G.length<N){G=new Uint8Array(N);F=new Float32Array(N)}else G.fill(0,0,N);
  const pon=(x,y)=>{if(x>=0&&y>=0&&x<w&&y<h)G[y*w+x]=1},seg=(ax,ay,bx,by,r)=>{const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)*1.5));for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(r<.8)pon(Math.round(x),Math.round(y));else{const a=Math.ceil(r);for(let u=-a;u<=a;u++)for(let v=-a;v<=a;v++)if(u*u+v*v<=r*r+.3)pon(Math.round(x+u),Math.round(y+v))}}};
  for(const A of T)for(let i=0;i<A.length;i+=6){const ax=(A[i]-x0)/k+1,ay=(A[i+1]-y0)/k+1,bx=(A[i+2]-x0)/k+1,by=(A[i+3]-y0)/k+1,cx=(A[i+4]-x0)/k+1,cy=(A[i+5]-y0)/k+1;if(!(ax===ax&&bx===bx&&cx===cx))continue;
   const u0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),u1=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx))),v0=Math.max(0,Math.floor(Math.min(ay,by,cy))),v1=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));if(u0>u1||v0>v1)continue;
   if(u1-u0<=2&&v1-v0<=2){pon(Math.round((ax+bx+cx)/3),Math.round((ay+by+cy)/3));pon(Math.round(ax),Math.round(ay));pon(Math.round(bx),Math.round(by));pon(Math.round(cx),Math.round(cy));continue}
   seg(ax,ay,bx,by,0);seg(bx,by,cx,cy,0);seg(cx,cy,ax,ay,0);const D=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(D)<1e-6)continue;
   for(let v=v0;v<=v1;v++){let on=false;for(let u=u0;u<=u1;u++){const a=((bx-u)*(cy-v)-(by-v)*(cx-u))/D,b=((cx-u)*(ay-v)-(cy-v)*(ax-u))/D;if(a>=0&&b>=0&&a+b<=1){G[v*w+u]=1;on=true}else if(on)break}}}
  for(const R of S)for(let i=0;i<R.length;i++){const a=R[i],b=R[Math.min(R.length-1,i+1)];if(a&&b)seg((a[0]-x0)/k+1,(a[1]-y0)/k+1,(b[0]-x0)/k+1,(b[1]-y0)/k+1,(a[2]+b[2])/2/k)}
  // 3. distancia de cada casilla a la silueta, en casillas (dos pasadas, con los vecinos)
  const E=1e6;for(let i=0;i<N;i++)F[i]=G[i]?0:E;const q2=Math.SQRT2,q5=Math.sqrt(5);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let d=F[i];if(!d)continue;if(x)d=Math.min(d,F[i-1]+1);if(y){d=Math.min(d,F[i-w]+1);if(x)d=Math.min(d,F[i-w-1]+q2);if(x<w-1)d=Math.min(d,F[i-w+1]+q2);if(x>1)d=Math.min(d,F[i-w-2]+q5);if(x<w-2)d=Math.min(d,F[i-w+2]+q5);if(y>1){if(x)d=Math.min(d,F[i-2*w-1]+q5);if(x<w-1)d=Math.min(d,F[i-2*w+1]+q5)}}F[i]=d}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let d=F[i];if(!d)continue;if(x<w-1)d=Math.min(d,F[i+1]+1);if(y<h-1){d=Math.min(d,F[i+w]+1);if(x<w-1)d=Math.min(d,F[i+w+1]+q2);if(x)d=Math.min(d,F[i+w-1]+q2);if(x<w-2)d=Math.min(d,F[i+w+2]+q5);if(x>1)d=Math.min(d,F[i+w-2]+q5);if(y<h-2){if(x<w-1)d=Math.min(d,F[i+2*w+1]+q5);if(x)d=Math.min(d,F[i+2*w-1]+q5)}}F[i]=d}
  // 4. la línea que está a esa distancia (cuadrados que marchan): tramos sueltos que se van enlazando
  const iso=margen/k,B=new Map(),lee=(x,y)=>x<0||y<0||x>=w||y>=h?E:F[y*w+x],en=(a,b)=>(iso-a)/(b-a);
  for(let y=-1;y<h;y++)for(let x=-1;x<w;x++){const a=lee(x,y),b=lee(x+1,y),c=lee(x+1,y+1),d=lee(x,y+1),s=(a<iso?1:0)|(b<iso?2:0)|(c<iso?4:0)|(d<iso?8:0);if(!s||s===15)continue;
   // lados: 0, arriba; 1, derecha; 2, abajo; 3, izquierda. Se recorren dejando la pieza a la derecha
   const p=l=>l===0?[x+en(Math.min(a,iso+9),Math.min(b,iso+9)),y,'h'+x+','+y]:l===1?[x+1,y+en(Math.min(b,iso+9),Math.min(c,iso+9)),'v'+(x+1)+','+y]:l===2?[x+en(Math.min(d,iso+9),Math.min(c,iso+9)),y+1,'h'+x+','+(y+1)]:[x,y+en(Math.min(a,iso+9),Math.min(d,iso+9)),'v'+x+','+y];
   for(const [i,j] of({1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]})[s]){const u=p(i),v=p(j);B.set(u[2],[u,v])}}
  const C=[];while(B.size){const k0=B.keys().next().value;let e=B.get(k0);const c=[];let n=0;while(e&&n++<20000){B.delete(e[0][2]);c.push([(e[0][0]-1)*k+x0,(e[0][1]-1)*k+y0]);e=B.get(e[1][2])}if(c.length>5)C.push(c)}
  const area=c=>{let s=0;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2},Z=C.map(c=>[c,area(c)]),mx=Math.max(...Z.map(z=>Math.abs(z[1]))),sg=Math.sign((Z.find(z=>Math.abs(z[1])===mx)||[0,1])[1]);
  const R=Z.filter(z=>Math.sign(z[1])===sg?Math.abs(z[1])>Math.max(30,mx*.004):Math.abs(z[1])>mx*.22).map(z=>{ // se queda con unos pocos puntos y los suaviza
   let c=z[0];const m=Math.max(1,Math.round(3.2/k)),o=[];for(let i=0;i<c.length;i+=m)o.push(c[i]);for(let v=0;v<2;v++){const L=o.length,s=o.map((p,i)=>{const a=o[(i+L-1)%L],b=o[(i+1)%L];return [(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4]});for(let i=0;i<L;i++)o[i]=s[i]}return o});
  // 5. pegado a la pieza: cada punto pasa al plano que la corta de frente a la cámara, y de ahí a su grupo
  const n=new THREE.Vector3();CAM.getWorldDirection(n);const ci=CAM.position.clone(),dz=Math.max(.02,cen.clone().sub(ci).dot(n));I4.copy(ref.matrixWorld).invert();const K=R.map(c=>c.map(([x,y])=>{V.set(x/bw*2-1,1-y/bh*2,.5).unproject(CAM).sub(ci);const t=dz/V.dot(n);return V.multiplyScalar(t).add(ci).clone().applyMatrix4(I4)})),d0=ci.clone().applyMatrix4(I4).sub(cen.clone().applyMatrix4(I4)),W0=bw+'x'+bh;
  const pun=()=>{camSet();CAM.updateMatrixWorld();VP.multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse).multiply(ref.matrixWorld);const e=VP.elements;return K.map(c=>c.map(p=>{const w=e[3]*p.x+e[7]*p.y+e[11]*p.z+e[15];return [((e[0]*p.x+e[4]*p.y+e[8]*p.z+e[12])/w+1)*box.clientWidth/2,(1-(e[1]*p.x+e[5]*p.y+e[9]*p.z+e[13])/w)*box.clientHeight/2]}))},
   // curva suave que pasa por los puntos medios
   cam=()=>pun().map(c=>{const f=v=>v.toFixed(1),l=c.length,m=i=>{const a=c[i%l],b=c[(i+1)%l];return f((a[0]+b[0])/2)+' '+f((a[1]+b[1])/2)};let s='M'+m(l-1);for(let i=0;i<l;i++)s+='Q'+f(c[i][0])+' '+f(c[i][1])+' '+m(i);return s+'Z'}).join('');
  return {camino:cam,puntos:()=>pun().flat(),n:K.length,ref,cen,
   // vale mientras se mire la pieza desde casi el mismo sitio y con el mismo tamaño
   vale(gr=2.5){if(box.clientWidth+'x'+box.clientHeight!==W0)return false;camSet();I4.copy(ref.matrixWorld).invert();V.copy(CAM.position).applyMatrix4(I4).sub(W.copy(cen).applyMatrix4(I4));const a=V.angleTo(d0),z=V.length()/d0.length();return a<gr*Math.PI/180&&z>.94&&z<1.06}}}})();
