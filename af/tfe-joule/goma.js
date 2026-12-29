/* ================= la goma, al pasarla de una botella a la otra ================= */
// Puesta, la goma es una de las cuatro de GOM, que no se mueven. Mientras se cambia de botella se ve esta, que cambia de forma: GMV.pon(l, g, u) la pone como en GOM[l][g] (u = 0), como en la de la otra botella (u = 1) o por el camino. Se saca de su boquilla a lo largo de ella, pasa por delante de la botella de nitrógeno y se mete en la otra; lo que apoya en la mesa se va corriendo con ella
const GMV=(()=>{const n=200,k=14,L_=.0305,SAL=.046,qs=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},
 g=new THREE.TubeGeometry(new THREE.LineCurve3(V3(0,.02,0),V3(.1,.02,0)),n,RGO,k,false),I=(a,b)=>{const A=[],R=[],O=[],v=(i,j)=>i*(k+1)+j;for(let i=0;i<n;i+=a)A.push(i);A.push(n);for(let j=0;j<k;j+=b)R.push(j);R.push(k);for(let i=1;i<A.length;i++)for(let j=1;j<R.length;j++){const w=v(A[i-1],R[j-1]),x=v(A[i],R[j-1]),y=v(A[i],R[j]),z=v(A[i-1],R[j]);O.push(w,x,z,x,y,z)}return new Uint32Array(O)};
 g.userData.lo=[I(1,1),I(1,1),I(2,1),I(2,2)];
 const B=new Body(SC,{mov:true}).add(g,JT.gom);B.done();const AB=[0,1,2].map(i=>{const b=new Body(SC,{mov:true});if(i<2)clampG(b,MX(0,0,0));else b.add(ring(.0043,RGO-.0001,-.0005,.0090,.0004,32),JT.gom).add(cyl(.0046,.0070,.0080,.0002,24),NEG);b.done();return b}); // la goma; sus dos abrazaderas, la de la boca y la del serpentín, y la boca, con su hueco, que se ve al sacarla
 const me=B.casters[0],G=me.geometry,P=G.attributes.position.array,N=G.attributes.normal.array,Q=Array.from({length:n+1},()=>V3()),M=new Map();
 // de cada goma puesta: sus puntos, repartidos por igual, y su boquilla
 const de=(l,g)=>{const c=l+' '+g;let q=M.get(c);if(!q){const u=GOM[l][g].cu,m=mul(MCC(LAY[l]),BOT[g].n);q={p:Array.from({length:n+1},(_,i)=>u.getPointAt(i/n)),L:u.getLength(),e:V3(0,1,0).transformDirection(m),q:new THREE.Quaternion().setFromRotationMatrix(m)};M.set(c,q)}return q},
  t=V3(),t0=V3(),nn=V3(),bb=V3(),E=V3(),a=V3(),b=V3(),ej=V3(),qa=new THREE.Quaternion();
 const O={B,AB,Q,ver(v){for(const q of[B,...AB])q.g.visible=v}};
 O.pon=(l,g,u)=>{const A=de(l,g),Z=de(l,1-g),s=qs(.20,.86,u),v=cl((u-.24)/.60,0,1),w=v*v*v*(v*(6*v-15)+10),sa=SAL*qs(.02,.24,u),en=SAL*(1-qs(.84,1,u));
  // por dónde va la boca de la goma
  a.copy(A.p[0]).addScaledVector(A.e,sa);b.copy(Z.p[0]).addScaledVector(Z.e,en);E.copy(a).lerp(b,w);const h=Math.sin(Math.PI*w);E.y-=.018*h;E.z+=.085*h;
  t.copy(A.p[0]).lerp(Z.p[0],s);E.sub(t);
  for(let i=0;i<=n;i++){const f=1-qs(0,.62,i/n),q=Q[i].copy(A.p[i]).lerp(Z.p[i],s).addScaledVector(E,f);if(q.x>TBL.x0&&q.x<TBL.x1&&q.z>TBL.z0-.004&&q.y<RGO+.0002)q.y=RGO+.0002}
  // suelta, no hace codos: se alisa por donde la lleva la mano, sin tocar la boca ni la vuelta de la entrada del serpentín
  const al=qs(.05,.24,u)*(1-qs(.82,.98,u));if(al>0)for(let v=0;v<140;v++)for(let i=2;i<.64*n;i++){const f=i/n,q=Q[i],o=.5*al*qs(.02,.12,f)*(1-qs(.44,.63,f));q.lerp(t.copy(Q[i-1]).add(Q[i+1]).multiplyScalar(.5),o);if(q.y<RGO+.0002&&q.z>TBL.z0-.004)q.y=RGO+.0002}
  // el tubo: en cada anillo, la dirección anterior llevada a la nueva, sin retorcerlo
  nn.set(0,0,1);for(let i=0;i<=n;i++){t.copy(Q[Math.min(n,i+1)]).sub(Q[Math.max(0,i-1)]).normalize();if(!i){ej.set(Math.abs(t.x)<.8?1:0,Math.abs(t.x)<.8?0:1,0);nn.crossVectors(t,ej).normalize()}else nn.addScaledVector(t,-nn.dot(t)).normalize();bb.crossVectors(t,nn);const q=Q[i];
   for(let j=0;j<=k;j++){const f=2*Math.PI*j/k,c=-Math.cos(f),d=Math.sin(f),o=3*(i*(k+1)+j);for(let e=0;e<3;e++){const x=c*nn.getComponent(e)+d*bb.getComponent(e);N[o+e]=x;P[o+e]=q.getComponent(e)+RGO*x}}}
  G.attributes.position.needsUpdate=G.attributes.normal.needsUpdate=true;G.boundingBox=null;G.computeBoundingSphere();{const c=G.boundingSphere;G.userData.sp=[c.center.x,c.center.y,c.center.z,c.radius]}
  B.L.N.set(N,3*me.userData.v0);if(B.D)B.D.r.geometry.attributes.normal.needsUpdate=true;B.deforma(me);B.L.box=null;
  // la abrazadera de la boca va con ella, bien puesta sobre la goma
  const i=(.0480-L_)/(A.L+(Z.L-A.L)*s)*n,j=Math.floor(i);qa.copy(A.q).slerp(Z.q,s);t0.set(0,1,0).applyQuaternion(qa);AB[0].g.position.copy(Q[j]).lerp(Q[j+1],i-j);AB[0].g.quaternion.setFromUnitVectors(t0,t.copy(Q[j+1]).sub(Q[j]).normalize()).multiply(qa);AB[2].g.position.copy(Q[0]);AB[2].g.quaternion.setFromUnitVectors(t0,t.copy(Q[1]).sub(Q[0]).normalize()).multiply(qa);
  mul(MAA(LAY[l]),MX(XBA,YSH+.0125,-ZBA,0,2.4)).decompose(AB[1].g.position,AB[1].g.quaternion,AB[1].g.scale)};
 O.ver(false);return O})();
