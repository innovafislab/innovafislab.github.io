/* ================= campo eléctrico entre dos placas cuadradas ================= */
// En el borde de un condensador plano el campo tiene solución exacta (la de Maxwell, con placas que se prolongan hacia dentro): de cada punto de la placa sale una línea perpendicular a ella que se abomba hacia fuera, más cuanto más cerca está del borde. Aquí se suman los cuatro bordes. Con las placas cerca, las líneas son rectas; al separarlas, se abomban
// e^φ de la línea que sale a una distancia s del borde, con las placas separadas d
const bordeE=(s,d)=>{const q=2*Math.PI*Math.max(0,s)/d;let f=q<1?-Math.sqrt(2*q):-(q+1);for(let i=0;i<12;i++){const e=Math.exp(f),v=e-1;if(Math.abs(v)<1e-6)break;f-=(e-f-1-q)/v;if(f>0)f=0}return Math.exp(f)};
// Líneas de + (x = 0) a − (x = d), en el marco de par. L: lado (Lz, si a lo ancho es otro); n: líneas por lado, como mucho; r: grosor; cel: repartidas por celdas, sin ninguna en el borde. O.pon(d, k): las rehace para la separación d, con k por lado; O.ver(v)
function campoPlacas(par,o){const h=o.L/2,Lz=o.Lz||o.L,hz=Lz/2,n=o.n||5,NS=o.ns||24,K=5,NL=n*n,VP=(NS+1)*K+K+1,P=new Float32Array(NL*VP*3),I=[],r0=o.r||.00072;
 for(let l=0;l<NL;l++){const b=l*VP;for(let i=0;i<NS;i++)for(let j=0;j<K;j++){const a=b+i*K+j,c=b+i*K+(j+1)%K;I.push(a,a+K,c,c,a+K,c+K)}const f=b+(NS+1)*K;for(let j=0;j<K;j++)I.push(f+j,f+(j+1)%K,f+K)}
 const g=new THREE.BufferGeometry(),at=new THREE.BufferAttribute(P,3);g.setAttribute('position',at);g.setIndex(I);const m=new THREE.MeshBasicMaterial({color:lin(o.col||'#f0861c'),transparent:true,opacity:.92,depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),q=augN(new THREE.Mesh(g,m));q.frustumCulled=false;q.renderOrder=12;q.visible=false;par.add(q);
 // punto u (0 en la placa +, 1 en la −) de la línea que sale de (y, z)
 const linea=(y,z,d)=>{const a=bordeE(h-y,d),b=bordeE(h+y,d),c=bordeE(hz-z,d),e=bordeE(hz+z,d),k=d/(2*Math.PI),m=Math.max(a,b,c,e);return u=>{const f=(u-.5)*2*Math.PI,g=k*(1+Math.cos(f));return [d/2+k*(f+m*Math.sin(f)),y+(a-b)*g,z+(c-e)*g]}};
 const O={q,m,d:-1};O.ver=v=>{q.visible=!!v};O.pon=(d,k=n)=>{if(Math.abs(d-O.d)<1e-7&&k===O.k)return;O.d=d;O.k=k;g.setDrawRange(0,k*k*I.length/NL);const r=r0*cl(d/.05,.45,1),u=o.cel?i=>((i+.5)/k-.5)*.94:i=>(i/(k-1)-.5)*.97;let l=0;
  for(let a=0;a<k;a++)for(let b=0;b<k;b++,l++){const Q=linea(u(a)*o.L,u(b)*Lz,d);let T=0;for(let i=0,p=Q(0);i<12;i++){const q=Q((i+1)/12);T+=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);p=q}
   const b0=l*VP*3,pone=(k,x,y,z)=>{P[b0+k*3]=x;P[b0+k*3+1]=y;P[b0+k*3+2]=z},an=(k,c,t,R)=>{const v=Math.hypot(t[0],t[1],t[2])||1,x=t[0]/v,y=t[1]/v,z=t[2]/v,e=Math.hypot(x,z)||1,ax=z/e,az=-x/e,bx=y*az,by=z*ax-x*az,bz=-y*ax;for(let j=0;j<K;j++){const w=j/K*2*Math.PI,c1=Math.cos(w)*R,s1=Math.sin(w)*R;pone(k+j,c[0]+ax*c1+bx*s1,c[1]+by*s1,c[2]+az*c1+bz*s1)}};
   for(let i=0;i<=NS;i++){const c=Q(i/NS),p0=Q(Math.max(0,(i-.5)/NS)),p1=Q(Math.min(1,(i+.5)/NS));an(i*K,c,[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],r)}
   // punta de flecha, a media línea
   const H=Math.min(.0090,T*.42),c=Q(.5-H/T/2),e=Q(.5+H/T/2),t=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];an((NS+1)*K,c,t,Math.min(.0024,H*.32));pone((NS+1)*K+K,e[0],e[1],e[2])}
  at.needsUpdate=true};return O}
// n sitios repartidos por un cuadrado de lado L, en el plano x = x0 y con centro en (y0, z0): los primeros ya quedan bien repartidos
const reparto=(n,L,x0,y0,z0)=>{const H=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};return Array.from({length:n},(_,i)=>[x0,y0+(H(i+1,2)-.5)*L,z0+(H(i+1,3)-.5)*L])};
