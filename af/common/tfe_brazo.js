/* ================= el resto del brazo ================= */
// La manga de fis_mano2.js se desvanece antes del codo. En el motor de Stirling el brazo entra desde fuera de la imagen, así que la manga tiene que llegar hasta allí: esta es la parte que falta, el codo y el brazo, con los mismos pliegues y la misma tela. LMG: largo total, desde la muñeca (m)
const LMG=.95;{const o=MF.tela.userData.o,ca=(a,b)=>{if(!o.frag.includes(a))throw Error('tfe_brazo: '+a);o.frag=o.frag.split(a).join(b)};
 ca('smoothstep(.112,.213,s)','smoothstep('+(LMG-.13).toFixed(3)+','+(LMG-.01).toFixed(3)+',s)');
 // de cerca, el jaspeado de la tela, más fino; y el fondo de los pliegues, más oscuro que sus lomos
 ca('*.46*k1','*.24*k1');ca('*.34*k2','*.13*k2');ca('-.5)*.16;}','-.5)*.05;}');
 ca('float x=vUU.x*mix(150.','{float t=vUU.x*6.28319,z=s*62.,g=smoothstep(.090,.130,s),h=.0046*lom(t+z*.55+.4*sin(2.*t),1.7)+.0036*lom(-t*1.5+z*.45+1.9,1.9)+.0026*lom(t*2.+z*.8+.4*sin(3.*t+1.),2.2)-.0030;c*=1.+g*(.40*smoothstep(-.0031,.0046,h)-.30);}\nfloat x=vUU.x*mix(150.');ca('normal=bumpN(normal,-vViewPosition,hh);','vec2 ar=arru(vUU.x*6.28319,s);hh+=.0010*ar.y-.0015*ar.x;c*=1.-.42*min(ar.x,1.)+.05*ar.y;\nnormal=bumpN(normal,-vViewPosition,hh);');
 // las arrugas: cada una, un surco y el lomo que lo acompaña, más juntas hacia el codo
 o.head+='vec2 arru(float t,float s){vec2 r=vec2(0.);for(int k=0;k<15;k++){float f=float(k),a=mod(t-f*2.39996+3.14159,6.28319)-3.14159,L=.70+.65*fract(f*.618),d=s-.106-.0265*f-.010*sin(f*5.1)-(fract(f*.382+.3)-.5)*.075*a-.0040*sin(a*2.6+f*1.9),w=.0026+.0018*fract(f*.73),q=smoothstep(1.,.2,abs(a)/L);r+=q*vec2(exp(-d*d/(w*w)),exp(-(d-2.1*w)*(d-2.1*w)/(2.6*w*w)));}return r;}\n';o.head+='float lom(float x,float p){float a=sin(x);return pow(clamp((1.02-sqrt(a*a+.045))/.808,0.,1.),p);}\n'}
MF.tela.depthWrite=false; // la profundidad de la manga la da ya su primera pasada
// brazo(mano, hombro): lo añade a esa mano. hombro: hacia dónde sigue el brazo pasado el codo, en los ejes de la postura
const brazo=(M,hombro)=>{const q=M.q,nr=48,nt=q.t.length,tl=q.t[nt-1],Q=geoMano.bin(q.s,Uint8Array),mo=k=>(k%nr+nr)%nr,W=V3(...q.w),e=V3(...q.e),b=V3(...q.n),a=b.clone().cross(e),f=V3(...hombro).normalize(),gi=e.clone().cross(f),an=Math.atan2(gi.length(),e.dot(f)),n=96;gi.normalize();
 // el contorno del antebrazo, como en puno()
 const r0=j=>Q[(nt-1)*nr+mo(j)]/4000,x0=Array.from({length:nr},(_,j)=>Math.max(...[-2,-1,0,1,2].map(d=>r0(j+d)-.0003*d*d))),R=x0.map((_,j)=>[-1,0,1].reduce((s,d)=>s+x0[mo(j+d)],0)/3),Rm=R.reduce((s,v)=>s+v,0)/nr,
  S0=.2390,C0=.215,C1=.335,CM=(C0+C1)/2,pl=(x,p)=>Math.pow(1-Math.abs(Math.sin(x)),p),lo=(x,p)=>Math.pow(cl((1.02-Math.sqrt(Math.sin(x)**2+.045))/.808,0,1),p), // el lomo de un pliegue: como en puno(), en arista, y redondeado
  // el eje: recto hasta el codo, que se dobla poco a poco
  ej=[],ds=.002,N0=Math.round((LMG-S0+.02)/ds),q0=new THREE.Quaternion(),dir=s=>e.clone().applyQuaternion(q0.setFromAxisAngle(gi,an*sst(C0,C1,s)));{const p=W.clone().addScaledVector(e,C0),A=[];let s=C0;for(;s<LMG+.03;s+=ds){A.push([s,p.clone()]);p.addScaledVector(dir(s+ds/2),ds)}ej.push(...A)}
 const cen=s=>{if(s<C0)return W.clone().addScaledVector(e,s);const k=Math.min(ej.length-2,Math.floor((s-C0)/ds)),g=(s-C0)/ds-k;return ej[k][1].clone().lerp(ej[k+1][1],g)},
  // hacia dentro del codo, la tela se arruga
  den=f.clone().addScaledVector(e,-e.dot(f)).normalize(),td=Math.atan2(den.dot(b),den.dot(a)),
  plie=(s,t,l)=>{const z=s*62;return .0046*l(t+z*.55+.4*Math.sin(2*t),1.7)+.0036*l(-t*1.5+z*.45+1.9,1.9)+.0026*l(t*2+z*.8+.4*Math.sin(3*t+1),2.2)-.0030},
  rad=(s,t)=>{const u=(t/(2*Math.PI)%1+1)%1,k=u*nr,j=Math.floor(k),g=k-j,v=R[mo(j)]*(1-g)+R[mo(j+1)]*g,cd=Math.exp(-(((s-CM)/.052)**2)),ce=.5+.5*Math.cos(t-td),q=sst(.240,.285,s);
   return v+(Rm-v)*.75*sst(.24,.36,s)+(s-tl)*.07*(1-.80*sst(.26,.42,s))+.0184+.0030*cd*(1-ce)+.0005*Math.sin(3*t+1)+(1-q)*plie(s,t,pl)+q*1.35*plie(s,t,lo)+Math.min(1,an)*cd*ce*.0050*Math.sin((s-CM)*2*Math.PI/.026+.9*Math.sin(t-td))},
  pt=(s,t,h=0)=>{const g=an*sst(C0,C1,s),r=rad(s,t)-h;q0.setFromAxisAngle(gi,g);return cen(s).add(a.clone().multiplyScalar(r*Math.cos(t)).addScaledVector(b,r*Math.sin(t)).applyQuaternion(q0))},
  S=[S0-.0032,S0+.0008];while(S[S.length-1]<LMG-.004){const s=S[S.length-1];S.push(s+(s<.50?.0060:.0110))}if(S.length%2===0)S.push(LMG+.003);
 const P=[],N=[],U=[],I=[],m=n+1,u=V3(),v=V3();S.forEach((s,i)=>{for(let j=0;j<=n;j++){const t=j/n*2*Math.PI,p=pt(s,t,i?0:.0006);u.copy(pt(s,t+.02)).sub(pt(s,t-.02));v.copy(pt(s+.002,t)).sub(pt(s-.002,t));u.cross(v).normalize();P.push(p.x,p.y,p.z);N.push(u.x,u.y,u.z);U.push(j/n,s)}});
 for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const o=i*m+j;I.push(o,o+1,o+m,o+1,o+m+1,o+m)}const g=geo(P,N,I,U);g.userData.rj=[[0,S.length,m,1]];
 const Y=new Body(M.g).add(g,MF.tela).done(),me=Y.casters[0];
 // la luz, en uno de cada dos puntos; la malla que da sombra pasa por esos mismos puntos, para que ninguno quede debajo de ella
 if(typeof menosLuz==='function'){const w=n/2+1,s=[],q=new Uint32Array(4*S.length*m),X=[];S.forEach((_,i)=>{for(let j=0;j<m;j++){const k=4*(i*m+j),a=i>>1,b=Math.min((S.length-1)/2,(i+1)>>1),c=j>>1,d=(j+1)>>1;q.set([a*w+c,a*w+d,b*w+c,b*w+d],k);if(!(i%2)&&!(j%2))s.push(i*m+j)}});menosLuz(Y,{S:s,Q:q});const f=s.length/w;for(let i=0;i+1<f;i++)for(let j=0;j+1<w;j++){const a=i*w+j,b=a+1,c=a+w;X.push(a,b,c,b,c+1,c)}Y.L.I=Uint32Array.from(X)}
 const tela=M.B.casters[1],zT=M.g.children.find(o=>o.isMesh&&o.geometry===tela.geometry),zm=new THREE.MeshBasicMaterial({colorWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:.6,polygonOffsetUnits:2}),zz=new THREE.Mesh(me.geometry,zm),f0=me.onBeforeRender;
 zT.material=zm.clone();
 // si la cámara llega a tocar la mano o el brazo, se desvanecen: con la manga entera, no hace falta quitarlos por nada más
 const p=V3(),A=cen(.20),D=cen(CM),F=cen(LMG),li=[[V3(),W,.050],[W,A,.060],[A,D,.074],[D,F,.080]],w=V3(),l3=c=>{if(c.isOrthographicCamera)return 1;let k=9;p.setFromMatrixPosition(c.matrixWorld);M.g.worldToLocal(p);for(const [x,y,r] of li){u.copy(y).sub(x);const t=cl(w.copy(p).sub(x).dot(u)/u.lengthSq(),0,1);k=Math.min(k,w.copy(x).addScaledVector(u,t).distanceTo(p)-r)}return sst(0,.030,k)},
  mas=(o,z)=>{const h=o.onBeforeRender;o.onBeforeRender=function(r,s,c,...x){h.call(this,r,s,c,...x);const E=this.matrixWorld.elements,k=(1-E[3]*1e4)*l3(c);E[3]=(1-k)*1e-4;if(z)this.material.depthWrite=k>.02}};
 for(const o of M.g.children)if(o.isMesh)mas(o,true);for(const o of M.B.casters)mas(o);
 zz.renderOrder=1020.2;zz.matrixAutoUpdate=true;zz.onBeforeRender=function(r,s,c){f0.call(this,r,s,c);zm.depthWrite=zT.material.depthWrite};me.renderOrder=1021.2;me.onBeforeRender=function(r,s,c){f0.call(this,r,s,c);this.matrixWorld.elements[3]=tela.matrixWorld.elements[3]};zz.raycast=me.raycast=()=>{};M.g.add(zz);return Y};
