/* ================= cables que se tienden solos entre dos clavijas cualesquiera ================= */
// Cada cable es una varilla fina y flexible que pesa: puntos cada 6 mm, tramos de longitud casi fija, rigidez a la flexión (lam: cuanto mayor, curvas más amplias), una tensión que lo acorta y su peso (a: cuanto menor, más cae).
// En cada vuelta se resuelve de golpe el equilibrio (un sistema de cinco diagonales por coordenada) con los apoyos y topes que tenga en ese momento. Sale derecho de cada clavija, cae y se apoya en la mesa, en la placa, en una pieza o en otro cable; los aparatos los rodea.
const CUE={lam:.034,a:.16,h:.0058,ks:30,its:52,R:CABR,D:.0047,CP:.0060,CL:.0300}; // R: radio; D: a qué distancia pasan los ejes de dos cables, contando con lo que hay entre un punto y el siguiente; CP y CL: radio y largo de una clavija
// S: lo que hay en la mesa. boxes: cosas por encima de las que se pasa {x, z, c, s, hx, hz, top | tf(z local), sk}; walls: aparatos que se rodean {x1, x2, z1, z2, st}; caps: clavijas y arranques de los cables {id, e, a, n, L, r}
const cueS=(boxes,walls,caps)=>({boxes,walls,caps,grid:new Map()});
// altura de lo que hay debajo de (x, z), con una rampa alrededor de cada cosa: el cable no sube escalones
function cueH(sc,x,z){let h=0;for(const b of sc.boxes){const ex=x-b.x,ez=z-b.z,u=b.c*ex-b.s*ez,v=b.s*ex+b.c*ez,dx=Math.max(0,Math.abs(u)-b.hx),dz=Math.max(0,Math.abs(v)-b.hz),d=dx&&dz?Math.hypot(dx,dz):dx+dz;if(d>.09)continue;const t=(b.tf?b.tf(cl(v,-b.hz,b.hz)):b.top)-(d>.0025?(d-.0025)*(b.sk||1.25):0);if(t>h)h=t}return h}
const CUG=.016,cueK=(ix,iz)=>ix*4096+iz;
function cueAdd(sc,P){const D=CUE.D+.001;for(let i=2;i<P.length;i+=2){const a=P[i-2],b=P[i],s=[a.x,a.y,a.z,b.x,b.y,b.z];for(let ix=Math.floor((Math.min(a.x,b.x)-D+1)/CUG);ix<=Math.floor((Math.max(a.x,b.x)+D+1)/CUG);ix++)for(let iz=Math.floor((Math.min(a.z,b.z)-D+1)/CUG);iz<=Math.floor((Math.max(a.z,b.z)+D+1)/CUG);iz++){const k=cueK(ix,iz);let L=sc.grid.get(k);if(!L)sc.grid.set(k,L=[]);L.push(s)}}}
// Saca un punto del cable de donde no puede estar. own: {id, a, b}: el cable y los aparatos en los que está enchufado; i de m: qué punto es; Y: todos, para saber hacia dónde va ahí el cable: empujarlo a lo largo de sí mismo no sirve de nada
function cueFix(sc,q,own,i,m,Y){const R=CUE.R;
 for(const w of sc.walls)if(q[0]>w.x1&&q[0]<w.x2&&q[2]>w.z1&&q[2]<w.z2){if(w.st===own.a&&i<=9||w.st===own.b&&i>=m-9)continue;const d0=q[0]-w.x1,d1=w.x2-q[0],d2=q[2]-w.z1,d3=w.z2-q[2],n=Math.min(d0,d1,d2,d3);if(n===d0)q[0]=w.x1;else if(n===d1)q[0]=w.x2;else if(n===d2)q[2]=w.z1;else q[2]=w.z2}
 const Ya=Y[Math.max(0,i-1)],Yb=Y[Math.min(m,i+1)];let tx=Yb[0]-Ya[0],ty=Yb[1]-Ya[1],tz=Yb[2]-Ya[2];{const l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l}
 for(const c of sc.caps){if(c.id===own.id&&(c.r||(c.e===0?i<=4:i>=m-4)))continue;const DP=(c.r||CUE.CP)+R+.0006,n=c.n,dx=q[0]-c.a.x,dy=q[1]-c.a.y,dz=q[2]-c.a.z,t=dx*n.x+dy*n.y+dz*n.z;if(t<-.003||t>c.L+(c.r?.002:R+.0010))continue;let rx=dx-t*n.x,ry=dy-t*n.y,rz=dz-t*n.z;if(rx*rx+ry*ry+rz*rz>DP*DP*1.4)continue;
  const s=rx*tx+ry*ty+rz*tz;rx-=s*tx;ry-=s*ty;rz-=s*tz;let d=Math.hypot(rx,ry,rz);const la=DP-d,al=c.L-t+R+.0010;if(la<=0)continue; // la: lo que falta por un lado; al: por encima de la clavija
  if(!c.r&&al<la*1.4){q[0]+=n.x*al;q[1]+=n.y*al;q[2]+=n.z*al;continue}
  if(d<2e-4){rx=n.y*tz-n.z*ty;ry=n.z*tx-n.x*tz;rz=n.x*ty-n.y*tx;d=Math.hypot(rx,ry,rz)||1;if(ry<0||Math.abs(ry)<1e-3&&rz<0){rx=-rx;ry=-ry;rz=-rz}}const f=la/d;q[0]+=rx*f;q[1]+=ry*f;q[2]+=rz*f}
 const L=sc.grid.get(cueK(Math.floor((q[0]+1)/CUG),Math.floor((q[2]+1)/CUG)));
 if(L){const D=CUE.D;for(const s of L){const sx=s[3]-s[0],sy=s[4]-s[1],sz=s[5]-s[2],px=q[0]-s[0],py=q[1]-s[1],pz=q[2]-s[2],l2=sx*sx+sy*sy+sz*sz,u=l2?cl((px*sx+py*sy+pz*sz)/l2,0,1):0;let rx=px-u*sx,ry=py-u*sy,rz=pz-u*sz;const d=Math.hypot(rx,ry,rz);if(d>=D)continue;
   if(d<1e-6){rx=0;ry=1;rz=0}else{rx/=d;ry/=d;rz/=d}if(s[1]+u*sy<.016||ry>-.3){ry+=.9;const l=Math.hypot(rx,ry,rz);rx/=l;ry/=l;rz/=l} // por encima del otro, salvo que el otro vaya por el aire y este por debajo
   const f=D-d;q[0]+=rx*f;q[1]+=ry*f;q[2]+=rz*f}}
 const h0=cueH(sc,q[0],q[2]),h=h0+R+(h0>0?.0006:.0001);if(q[1]<h)q[1]=h}
// camino más corto en planta entre a y b, [x, z], rodeando los aparatos
function cueGuia(sc,a,b){const g=.006,e=.001,W=sc.walls.map(w=>({x1:w.x1-g,x2:w.x2+g,z1:w.z1-g,z2:w.z2+g})),
  out=p=>{for(const w of W)if(p[0]>w.x1&&p[0]<w.x2&&p[1]>w.z1&&p[1]<w.z2){const d0=p[0]-w.x1,d1=w.x2-p[0],d2=p[1]-w.z1,d3=w.z2-p[1],n=Math.min(d0,d1,d2,d3);return n===d0?[w.x1-e,p[1]]:n===d1?[w.x2+e,p[1]]:n===d2?[p[0],w.z1-e]:[p[0],w.z2+e]}return p},
  hit=(p,q)=>{for(const w of W){let t0=0,t1=1,ok=true;const dx=q[0]-p[0],dz=q[1]-p[1],E=e/2;for(const [f,r] of[[-dx,p[0]-w.x1-E],[dx,w.x2-E-p[0]],[-dz,p[1]-w.z1-E],[dz,w.z2-E-p[1]]]){if(Math.abs(f)<1e-12){if(r<0){ok=false;break}}else{const t=r/f;if(f<0){if(t>t1){ok=false;break}if(t>t0)t0=t}else{if(t<t0){ok=false;break}if(t<t1)t1=t}}}if(ok&&t1-t0>1e-6)return true}return false},
  a1=out(a),b1=out(b),N=[a1,b1];for(const w of W)N.push([w.x1-e,w.z1-e],[w.x2+e,w.z1-e],[w.x1-e,w.z2+e],[w.x2+e,w.z2+e]);
 const n=N.length,D=new Array(n).fill(1e9),V=new Array(n).fill(-1),F=new Array(n).fill(false);D[0]=0;for(;;){let u=-1;for(let i=0;i<n;i++)if(!F[i]&&(u<0||D[i]<D[u]))u=i;if(u<0||D[u]>1e8||u===1)break;F[u]=true;for(let v=0;v<n;v++)if(!F[v]){const d=D[u]+Math.hypot(N[v][0]-N[u][0],N[v][1]-N[u][1]);if(d<D[v]&&!hit(N[u],N[v])){D[v]=d;V[v]=u}}}
 const P=[];for(let u=1;u>=0;u=V[u]){P.unshift(N[u]);if(!u)break}if(P[0]!==a1)P.unshift(a1);if(a1!==a)P.unshift(a);if(b1!==b)P.push(b);return P}
const cueL=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]);return L};
// m + 1 puntos a distancias iguales a lo largo de P
function cueR(P,m){const n=P.length,c=[0];for(let i=1;i<n;i++)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2]));const Q=[];let j=1;for(let i=0;i<=m;i++){const s=c[n-1]*i/m;while(j<n-1&&c[j]<s)j++;const t=c[j]>c[j-1]?(s-c[j-1])/(c[j]-c[j-1]):0,a=P[j-1],b=P[j];Q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t])}return Q}
// equilibrio del cable entre los puntos A y B, con rumbos na y nb hacia fuera de cada clavija; P: por dónde se empieza. o.its: vueltas; o.v: lo más que se mueve un punto en cada una
function cueSol(sc,own,A,na,B,nb,P,o={}){const {h,ks,lam,a:pe}=CUE,its=o.its||CUE.its,vm=o.v||.010;let m=Math.max(4,Math.round(cueL(P)/h)),Y=cueR(P,m),T,Z;const nue=()=>{Y[0]=A;Y[m]=B;T=[0,1,2].map(()=>new Float64Array(m+1));Z=[0,1,2].map(()=>new Int8Array(m+1))};nue(); // T, Z: tope activo de cada punto y hacia qué lado empuja
 const q=[0,0,0];for(let it=0;it<its;it++){const e=cueL(Y)/m,be=(lam/e)**2,g=e*e/pe,n=m-1,kp=300*(1+be+ks),l0=e*(1-1/ks)*ks,f=[0,1,2].map(()=>new Float64Array(n)),x=[0,1,2].map(j=>[A[j]-na[j]*e,B[j]-nb[j]*e]),d0=6*be+2*ks,b0=-4*be-ks;
  for(let i=1;i<=m;i++){const u=Y[i-1],v=Y[i],d=l0/(Math.hypot(v[0]-u[0],v[1]-u[1],v[2]-u[2])||1);for(let j=0;j<3;j++){const w=(v[j]-u[j])*d;if(i<m)f[j][i-1]+=w;if(i>1)f[j][i-2]-=w}}
  for(let j=0;j<3;j++){f[j][0]+=be*(4*A[j]-x[j][0])+ks*A[j];f[j][n-1]+=be*(4*B[j]-x[j][1])+ks*B[j];if(n>1){f[j][1]-=be*A[j];f[j][n-2]-=be*B[j]}}for(let i=0;i<n;i++)f[1][i]-=g;
  for(let i=1;i<m;i++){const y=Y[i];q[0]=y[0];q[1]=y[1];q[2]=y[2];cueFix(sc,q,own,i,m,Y);for(let j=0;j<3;j++){const d=q[j]-y[j];if(Math.abs(d)>6e-7){T[j][i]=q[j];Z[j][i]=d>0?1:-1}else if(Z[j][i]&&(y[j]-T[j][i])*Z[j][i]>2e-7)Z[j][i]=0}}
  const w=it<its-6?.7:1;for(let j=0;j<3;j++){const F=f[j],al=new Float64Array(n),ga=new Float64Array(n),de=new Float64Array(n),z=new Float64Array(n);
   for(let i=0;i<n;i++){let a=d0,r=F[i];if(Z[j][i+1]){a+=kp;r+=kp*T[j][i+1]}let b=b0;if(i){a-=al[i-1]*ga[i-1]*ga[i-1];b-=de[i-1]*al[i-1]*ga[i-1];r-=ga[i-1]*z[i-1]}if(i>1){a-=be*de[i-2];r-=de[i-2]*z[i-2]}al[i]=a;ga[i]=b/a;de[i]=be/a;z[i]=r}
   let x1=0,x2=0;for(let i=n-1;i>=0;i--){const v=z[i]/al[i]-(i<n-1?ga[i]*x1:0)-(i<n-2?de[i]*x2:0);x2=x1;x1=v;Y[i+1][j]+=cl(w*(v-Y[i+1][j]),-vm,vm)}}
  if(it%6===5&&it<its-8){const k=Math.max(4,Math.round(cueL(Y)/h));if(k!==m){Y=cueR(Y,k);m=k;nue()}}}
 for(let i=1;i<m;i++)cueFix(sc,Y[i],own,i,m,Y);return Y}
// distancia entre los segmentos p1-q1 y p2-q2
const dSeg=(()=>{const a=V3(),b=V3(),r=V3();return (p1,q1,p2,q2)=>{a.subVectors(q1,p1);b.subVectors(q2,p2);r.subVectors(p1,p2);const A=a.dot(a),E=b.dot(b),f=b.dot(r);if(A<1e-12||E<1e-12)return r.length();const c=a.dot(r),B=a.dot(b),d=A*E-B*B;let s=d>1e-14?cl((B*f-c*E)/d,0,1):0,t=(B*s+f)/E;if(t<0){t=0;s=cl(-c/A,0,1)}else if(t>1){t=1;s=cl((B-c)/A,0,1)}return Math.hypot(r.x+a.x*s-b.x*t,r.y+a.y*s-b.y*t,r.z+a.z*s-b.z*t)}})();
// cuánto se mete el recorrido L en los cables ya tendidos
function cueM(sc,L){let w=0;for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],c=sc.grid.get(cueK(Math.floor(((p.x+q.x)/2+1)/CUG),Math.floor(((p.z+q.z)/2+1)/CUG)));if(c)for(const s of c){_c1.set(s[0],s[1],s[2]);_c2.set(s[3],s[4],s[5]);const d=2*CUE.R-dSeg(p,q,_c1,_c2);if(d>w)w=d}}return w}
const _c1=V3(),_c2=V3();
// El cable entero, de la salida A {p, d, st} a la Z, como puntos a distancias iguales (n + 1). Si por el camino más corto se mete en otro ya tendido, se prueba a pasarlo más alto o por un lado, y queda el que menos tropieza
function cueT(sc,id,A,Z,n){const s=.0050,v=(E,k)=>[E.p.x+E.d.x*k,E.p.y+E.d.y*k,E.p.z+E.d.z*k],EA=v(A,s),EB=v(Z,s),G=cueGuia(sc,[EA[0],EA[2]],[EB[0],EB[2]]),c=[0];for(let i=1;i<G.length;i++)c.push(c[i-1]+Math.hypot(G[i][0]-G[i-1][0],G[i][1]-G[i-1][1]));
 const t=c[c.length-1]||1,P=G.map((q,i)=>[q[0],EA[1]+(EB[1]-EA[1])*c[i]/t,q[1]]);P[0]=EA;P[P.length-1]=EB;const dx=EB[0]-EA[0],dz=EB[2]-EA[2],l=Math.hypot(dx,dz)||1,na=A.d.toArray(),nb=Z.d.toArray();let L=null,w=1;
 for(const [h,o] of[[0,0],[.026,0],[.050,0],[.014,.024],[.014,-.024]]){const Q=h||o?cueR(P,14).map((q,i)=>{const k=Math.sin(Math.PI*i/14);return [q[0]-dz/l*o*k,q[1]+h*k,q[2]+dx/l*o*k]}):P,Y=cueSol(sc,{id,a:A.st,b:Z.st},EA.slice(),na,EB.slice(),nb,Q),R=cueD([v(A,-.003),v(A,0),...Y,v(Z,0),v(Z,-.003)],n),m=cueM(sc,R);if(m<w-1e-5){w=m;L=R}if(w<.0005)break}return L}
// n + 1 puntos sobre la curva suave que pasa por los de P
const cueD=(P,n)=>{const Q=[];for(const p of P){const q=p.isVector3?p:V3(...p);if(!Q.length||q.distanceTo(Q[Q.length-1])>1e-5)Q.push(q)}const c=new THREE.CatmullRomCurve3(Q,false,'centripetal');c.arcLengthDivisions=Math.max(160,Q.length*5);return c.getSpacedPoints(n)};
// curva por esos puntos, para el tubo
class PtsC extends THREE.Curve{constructor(P){super();this.P=P}getPoint(t,o=V3()){const P=this.P,n=P.length-1,x=cl(t,0,1)*n,i=Math.min(n-1,Math.floor(x)),u=x-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)],u2=u*u,u3=u2*u,w0=-.5*u3+u2-.5*u,w1=1.5*u3-2.5*u2+1,w2=-1.5*u3+2*u2+.5*u,w3=.5*u3-.5*u2;return o.set(w0*a.x+w1*b.x+w2*c.x+w3*d.x,w0*a.y+w1*b.y+w2*c.y+w3*d.y,w0*a.z+w1*b.z+w2*c.z+w3*d.z)}getPointAt(t,o){return this.getPoint(t,o)}getTangentAt(t,o){return this.getTangent(t,o)}getLength(){let L=0;for(let i=1;i<this.P.length;i++)L+=this.P[i].distanceTo(this.P[i-1]);return L}}
// n + 1 puntos del cable entero, con los dos trozos que salen de las clavijas
const cuePt=(E,k)=>[E.p.x+E.d.x*k,E.p.y+E.d.y*k,E.p.z+E.d.z*k],cueSal=(A,Z,Y,n)=>{const L=cueD([cuePt(A,-.003),cuePt(A,0),...Y,cuePt(Z,0),cuePt(Z,-.003)],n);for(let i=3;i<=n-3;i++)if(L[i].y<CUE.R+.0001)L[i].y=CUE.R+.0001;return L};
// el recorrido L de A a Z, sacado de donde se haya metido
function cueV(sc,id,A,Z,L){const n=L.length-1,a=cuePt(A,.0050),b=cuePt(Z,.0050),Q=[a];for(let i=2;i<=n-2;i++)Q.push([L[i].x,L[i].y,L[i].z]);Q.push(b);return cueSal(A,Z,cueSol(sc,{id,a:A.st,b:Z.st},a.slice(),A.d.toArray(),b.slice(),Z.d.toArray(),Q,{its:3,v:.006}),n)}
// Un paso del cable de A a Z mientras se lleva una de sus clavijas. Se calcula por dónde iría si se soltara ahora, desde el camino más corto (así nunca queda una vuelta alrededor de una clavija), y el cable va hacia allí desde donde estaba (L, sus n + 1 puntos), g de lo que le falta, sin meterse en nada
function cueP(sc,id,A,Z,L,g){const n=L.length-1,EA=cuePt(A,.0050),EB=cuePt(Z,.0050),na=A.d.toArray(),nb=Z.d.toArray(),own={id,a:A.st,b:Z.st},G=cueGuia(sc,[EA[0],EA[2]],[EB[0],EB[2]]),c=[0];for(let i=1;i<G.length;i++)c.push(c[i-1]+Math.hypot(G[i][0]-G[i-1][0],G[i][1]-G[i-1][1]));
 const t=c[c.length-1]||1,P=G.map((q,i)=>[q[0],EA[1]+(EB[1]-EA[1])*c[i]/t,q[1]]);P[0]=EA;P[P.length-1]=EB;const F=cueSal(A,Z,cueSol(sc,own,EA.slice(),na,EB.slice(),nb,P,{its:26}),n);if(g>=1)return F;
 // de donde estaba a donde va; con las puntas ya en sus clavijas
 const a=F[0].clone().sub(L[0]),b=F[n].clone().sub(L[n]),Q=[EA];for(let i=2;i<=n-2;i++){const u=i/n,x=1-sst5(Math.min(1,u/.5)),y=1-sst5(Math.min(1,(1-u)/.5)),p=L[i].clone().addScaledVector(a,x).addScaledVector(b,y).lerp(F[i],g);Q.push([p.x,p.y,p.z])}Q.push(EB);return cueSal(A,Z,cueSol(sc,own,EA.slice(),na,EB.slice(),nb,Q,{its:3,v:.006}),n)}
