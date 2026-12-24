/* ================= cantos matados en esquinas muy cerradas ================= */
// Al matar el canto de una pieza recortada, ExtrudeGeometry encoge su contorno. Donde una esquina está menos redondeada que lo que se encoge, el contorno encogido se cruza consigo mismo: hace un lazo, y la cara plana sale con triángulos de más, de menos o del revés, que dejan rendijas. Aquí los puntos de cada lazo se juntan en el sitio donde se cortan los dos lados de la esquina, la cara se trocea con ese contorno ya limpio y los vértices se llevan allí. Va el primero de los mods
{const E=THREE.ExtrudeGeometry,U=THREE.ShapeUtils,T0=U.triangulateShape,T=(c,h)=>T0.call(U,c,h),V2=THREE.Vector2;let O=null;
 // hacia dónde se mueve un punto del contorno al encogerlo: la misma cuenta que hace la biblioteca
 const V=(p,a,b)=>{const px=p.x-a.x,py=p.y-a.y,nx=b.x-p.x,ny=b.y-p.y,pl=Math.hypot(px,py)||1,nl=Math.hypot(nx,ny)||1,c=px*ny-py*nx;if(Math.abs(c)<=Number.EPSILON){const e=Math.abs(px)>Number.EPSILON?(px>0)===(nx>0)&&Math.abs(nx)>Number.EPSILON:(px<0)===(nx<0)&&Math.sign(py)===Math.sign(ny);return e?[-py/pl,px/pl]:[px/pl*Math.SQRT2,py/pl*Math.SQRT2]}const ax=a.x-py/pl,ay=a.y+px/pl,f=((b.x-ny/nl-ax)*ny-(b.y+nx/nl-ay)*nx)/c,x=ax+px*f-p.x,y=ay+py*f-p.y,l=x*x+y*y,k=l>2?Math.sqrt(2/l):1;return [x*k,y*k]},
  mov=r=>r.map((p,i)=>V(p,r[(i+r.length-1)%r.length],r[(i+1)%r.length])),enc=(r,m,q)=>r.map((p,i)=>[p.x+m[i][0]*q,p.y+m[i][1]*q]),
  // contorno encogido sin lazos: los lados que se han dado la vuelta desaparecen, y sus puntos van a donde se cortan los lados de antes y de después. null si no hay ninguno
  limpia=(r,P,q)=>{const n=r.length,g=Array.from({length:n},(_,i)=>i),Q=P.map(p=>p.slice()),dir=i=>{const a=r[i],b=r[(i+1)%n];return [b.x-a.x,b.y-a.y]};let hay=false;
   // L: grupos de puntos ya juntos, en orden; cada uno, con sus índices
   let L=g.map(i=>({v:[i],p:Q[i]}));
   for(let w=0;w<n&&L.length>3;w++){let k=-1;for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length],d=dir(a.v[a.v.length-1]);if((b.p[0]-a.p[0])*d[0]+(b.p[1]-a.p[1])*d[1]<-1e-12){k=i;break}}if(k<0)break;hay=true;
    const m=L.length,A=L[(k+m-1)%m],a=L[k],b=L[(k+1)%m],B=L[(k+2)%m],d=dir(A.v[A.v.length-1]),e=dir(b.v[b.v.length-1]),c=d[0]*e[1]-d[1]*e[0];
    // las rectas de los dos lados que quedan; si son casi paralelas, el punto medio
    let X=[(a.p[0]+b.p[0])/2,(a.p[1]+b.p[1])/2];if(Math.abs(c)>1e-3*Math.hypot(...d)*Math.hypot(...e)){const t=((b.p[0]-a.p[0])*e[1]-(b.p[1]-a.p[1])*e[0])/c,Y=[a.p[0]+d[0]*t,a.p[1]+d[1]*t];if(Math.hypot(Y[0]-X[0],Y[1]-X[1])<3*Math.abs(q)+1e-9)X=Y}
    const N={v:a.v.concat(b.v),p:X};if(k===m-1){L.pop();L[0]=N}else L.splice(k,2,N)}
   if(!hay)return null;for(const o of L)for(const i of o.v)Q[i]=o.p;return {Q,L}};
 const A=r=>{let v=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];v+=a.x*b.y-b.x*a.y}return Math.abs(v/2)};
 // primero, por el contorno encogido y limpio; si aun así los triángulos no suman la superficie de la cara (un agujero que al agrandarse se sale del borde), por el de fuera
 U.triangulateShape=(c,h)=>{if(!O||!O.q)return T(c,h);const o=O,R=[c,...h],M=R.map(mov),l=R.map((r,i)=>limpia(r,enc(r,M[i],o.q),o.q)),I=[];let n=0;
  const K=R.map((r,i)=>{const g=l[i]?l[i].L.map(u=>[u.p,u.v[0]]):enc(r,M[i],o.q).map((p,j)=>[p,j]),b=n;n+=r.length;return g.map(([p,j])=>{I.push(b+j);return new V2(p[0],p[1])})}),P=K.flat();
  O=null;new E(new THREE.Shape([[0,0],[1,0],[0,1]].map(q=>new V2(...q))),{depth:1,bevelEnabled:false,steps:1});O=o; // una pieza sin canto pone a cero lo que encoge el motor, que aquí ya va hecho
  if(l.some(Boolean))o.R.push([R,M]);const F=T(K[0],K.slice(1)),S=A(K[0])-K.slice(1).reduce((v,q)=>v+A(q),0),s=F.reduce((v,[i,j,k])=>v+Math.abs((P[j].x-P[i].x)*(P[k].y-P[i].y)-(P[j].y-P[i].y)*(P[k].x-P[i].x))/2,0);
  if(Math.abs(s-S)>.01*S+1e-9){if(window.__caras)__caras.push(['por fuera',c.length,h.length,s*1e6,S*1e6]);return T(c,h)}
  return F.map(f=>f.map(i=>I[i]))};
 THREE.ExtrudeGeometry=class extends E{constructor(s,o={}){const q=o.bevelEnabled===false?0:o.bevelOffset||0,W=O={q,R:[]};let e=null;try{super(s,o)}catch(x){e=x}finally{O=null}if(e)throw e;if(!W.R.length)return;
  const p=this.attributes.position,B=o.bevelThickness,S=o.bevelSize,n=o.bevelSegments===undefined?3:o.bevelSegments,D=o.depth===undefined?100:o.depth,tol=2e-7;
  for(const [R,M] of W.R)for(let b=0;b<n;b++){const t=b/n*Math.PI/2,z=B*Math.cos(t),bs=S*Math.sin(t)+q,X=[];R.forEach((r,i)=>{const P=enc(r,M[i],bs),l=limpia(r,P,bs);if(l)P.forEach((a,j)=>{const c=l.Q[j];if(Math.hypot(a[0]-c[0],a[1]-c[1])>1e-9)X.push([a[0],a[1],c[0],c[1]])})});if(!X.length)continue;
   for(let i=0;i<p.count;i++){const pz=p.getZ(i);if(Math.abs(pz+z)>1e-7&&Math.abs(pz-D-z)>1e-7)continue;const x=p.getX(i),y=p.getY(i);for(const a of X)if(Math.abs(a[0]-x)<tol&&Math.abs(a[1]-y)<tol){p.setXY(i,a[2],a[3]);break}}}
  p.needsUpdate=true;this.computeVertexNormals();if(window.__caras)__caras.push(W.R.map(([R])=>R.map(r=>r.length)))}}}
