/* ================= la mano del alumno ================= */
// Una mano derecha de verdad: la malla, los pesos y la piel de MakeHuman (dominio público, CC0), con los huesos movidos por ángulos. Cada postura trae los suyos: se calculan con af/mano/pose.py para que las yemas toquen justo la pieza que coge.
// geoMano: sin nada de THREE. pon(p): p, ángulos por hueso (doblar, separar, girar), en grados; deja en P y N los puntos y las normales de la malla ya suavizada (un paso de Catmull-Clark)
const geoMano=(D=>{const bin=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)},
 P0=Float32Array.from(bin(D.p,Int16Array),v=>v*1e-5),WI=bin(D.wi,Uint8Array),WW=bin(D.ww,Uint8Array),QC=bin(D.q,Uint16Array),CV=bin(D.cv,Uint16Array),CU=Float32Array.from(bin(D.cu,Uint16Array),v=>v/65535),FQ=bin(D.f,Int8Array),CF=Float32Array.from(FQ,(v,i)=>v/[40,50,40,127][i%4]),nV=P0.length/3,nF=QC.length/4,nC=CV.length,nB=D.b.length,F=Uint16Array.from(QC,c=>CV[c]);
 // aristas: a, b y las dos caras que la comparten (-1: orilla)
 const E=[],em=new Map(),ek=(a,b)=>a<b?a*65536+b:b*65536+a,FE=new Uint16Array(4*nF);for(let f=0;f<nF;f++)for(let j=0;j<4;j++){const a=F[4*f+j],b=F[4*f+(j+1)%4],k=ek(a,b);let e=em.get(k);if(e===undefined){e=E.length;em.set(k,e);E.push([a,b,f,-1])}else E[e][3]=f;FE[4*f+j]=e}
 const nE=E.length,nP=nV+nF+nE,nf=new Uint8Array(nV),ne=new Uint8Array(nV),bo=new Uint8Array(nV);for(const v of F)nf[v]++;for(const [a,b,,g] of E){ne[a]++;ne[b]++;if(g<0){bo[a]++;bo[b]++}}
 // rincones que se dibujan: el punto y su sitio en la imagen de la piel; en una costura, un punto lleva dos
 const RV=[...CV],RU=[...CU],RF_=[...CF],rm=new Map(),I=[],Ib=[],eR=(a,b,e)=>{const k=ek(a,b);let r=rm.get(k);if(r===undefined){r=RV.length;rm.set(k,r);RV.push(nV+nF+e);RU.push((CU[2*a]+CU[2*b])/2,(CU[2*a+1]+CU[2*b+1])/2);for(let i=0;i<4;i++)RF_.push((CF[4*a+i]+CF[4*b+i])/2)}return r};
 for(let f=0;f<nF;f++){const c=[0,1,2,3].map(j=>QC[4*f+j]),m=RV.length;RV.push(nV+f);RU.push(c.reduce((s,q)=>s+CU[2*q],0)/4,c.reduce((s,q)=>s+CU[2*q+1],0)/4);for(let i=0;i<4;i++)RF_.push(c.reduce((s,q)=>s+CF[4*q+i],0)/4);const e=c.map((q,j)=>eR(q,c[(j+1)%4],FE[4*f+j]));for(let j=0;j<4;j++){const p=e[(j+3)%4];I.push(c[j],e[j],m,c[j],m,p)}Ib.push(c[0],c[1],c[2],c[0],c[2],c[3])}
 const nR=RV.length,rv=Uint16Array.from(RV),X=new Float32Array(3*nP),Y=new Float32Array(3*nP),V=new Float32Array(3*nV),S1=new Float32Array(3*nV),S2=new Float32Array(3*nV),S3=new Float32Array(3*nV),G=Array.from({length:nB+1},()=>new Float64Array(12)),P=new Float32Array(3*nR),N=new Float32Array(3*nR),
  // giro de t grados alrededor de u, por la derecha de la matriz M (3 × 3, por filas)
  gira=(M,u,t)=>{if(!t)return M;t*=Math.PI/180;const c=Math.cos(t),s=Math.sin(t),C=1-c,[x,y,z]=u,R=[c+x*x*C,x*y*C-z*s,x*z*C+y*s,y*x*C+z*s,c+y*y*C,y*z*C-x*s,z*x*C-y*s,z*y*C+x*s,c+z*z*C],O=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)O.push(M[3*i]*R[j]+M[3*i+1]*R[3+j]+M[3*i+2]*R[6+j]);return O},ID=[1,0,0,0,1,0,0,0,1];G[nB].set([1,0,0,0,0,1,0,0,0,0,1,0]);

 // Al doblar mucho un dedo, los pesos solos hunden la piel y la cruzan consigo misma en el pliegue del pulgar. Se alisa la malla ya puesta y se le devuelven los detalles que tenía sin doblar (DT), girados con su hueso. ms: cuánto, por punto; nada en las yemas, que tienen que tocar la pieza
 const NIT=7,ms=new Float32Array(nV),DT=new Float32Array(3*nV),DR=new Float32Array(3*nV),VT=new Float32Array(3*nV),alisa=A=>{for(let n=0;n<NIT;n++){VT.fill(0);for(const [a,b] of E)for(let e=0;e<3;e++){VT[3*a+e]+=A[3*b+e];VT[3*b+e]+=A[3*a+e]}for(let i=0;i<nV;i++){const w=ms[i];if(w)for(let e=0;e<3;e++)A[3*i+e]+=w*(VT[3*i+e]/ne[i]-A[3*i+e])}}};
 for(let i=0;i<nV;i++){let w=0;for(let k=4*i;k<4*i+4;k++){const q=D.b[WI[k]],n=q?q.n:'';w+=WW[k]/255*(/-3$/.test(n)?0:/-2$/.test(n)?.25:/^f1-1|^m1/.test(n)?.62:.45)}ms[i]=bo[i]?0:w}
 {const A=Float32Array.from(P0);alisa(A);for(let i=0;i<3*nV;i++)DT[i]=P0[i]-A[i]}
 function pon(p){for(let b=0;b<nB;b++){const q=D.b[b],w=p[q.n],g=G[b],h=q.h;let R=ID;if(w)R=gira(gira(gira(ID,q.s,w[1]),q.a,w[0]),q.d,w[2]);const t=[0,1,2].map(i=>h[i]-R[3*i]*h[0]-R[3*i+1]*h[1]-R[3*i+2]*h[2]);if(q.p<0){for(let i=0;i<3;i++){for(let j=0;j<3;j++)g[4*i+j]=R[3*i+j];g[4*i+3]=t[i]}}else{const a=G[q.p];for(let i=0;i<3;i++){for(let j=0;j<3;j++)g[4*i+j]=a[4*i]*R[j]+a[4*i+1]*R[3+j]+a[4*i+2]*R[6+j];g[4*i+3]=a[4*i]*t[0]+a[4*i+1]*t[1]+a[4*i+2]*t[2]+a[4*i+3]}}}
  for(let i=0;i<nV;i++){const x=P0[3*i],y=P0[3*i+1],z=P0[3*i+2];let u=0,v=0,o=0;for(let k=4*i;k<4*i+4;k++){const w=WW[k]/255;if(!w)continue;const g=G[WI[k]];u+=w*(g[0]*x+g[1]*y+g[2]*z+g[3]);v+=w*(g[4]*x+g[5]*y+g[6]*z+g[7]);o+=w*(g[8]*x+g[9]*y+g[10]*z+g[11])}V[3*i]=u;V[3*i+1]=v;V[3*i+2]=o;const a=DT[3*i],b=DT[3*i+1],c=DT[3*i+2];let r=0,s=0,t=0;for(let k=4*i;k<4*i+4;k++){const w=WW[k]/255;if(!w)continue;const g=G[WI[k]];r+=w*(g[0]*a+g[1]*b+g[2]*c);s+=w*(g[4]*a+g[5]*b+g[6]*c);t+=w*(g[8]*a+g[9]*b+g[10]*c)}DR[3*i]=r;DR[3*i+1]=s;DR[3*i+2]=t}
  alisa(V);for(let i=0;i<3*nV;i++)V[i]+=DR[i];
  S1.fill(0);S2.fill(0);S3.fill(0);
  for(let f=0;f<nF;f++)for(let e=0;e<3;e++){const s=(V[3*F[4*f]+e]+V[3*F[4*f+1]+e]+V[3*F[4*f+2]+e]+V[3*F[4*f+3]+e])/4;X[3*(nV+f)+e]=s;for(let j=0;j<4;j++)S1[3*F[4*f+j]+e]+=s}
  for(let i=0;i<nE;i++){const [a,b,f,g]=E[i];for(let e=0;e<3;e++){const m=(V[3*a+e]+V[3*b+e])/2;S2[3*a+e]+=m;S2[3*b+e]+=m;if(g<0){S3[3*a+e]+=V[3*b+e];S3[3*b+e]+=V[3*a+e];X[3*(nV+nF+i)+e]=m}else X[3*(nV+nF+i)+e]=(2*m+X[3*(nV+f)+e]+X[3*(nV+g)+e])/4}}
  for(let i=0;i<nV;i++)for(let e=0;e<3;e++){const k=3*i+e;if(bo[i])X[k]=(6*V[k]+S3[k])/8;else{const n=nf[i];X[k]=(S1[k]/n+2*S2[k]/ne[i]+(n-3)*V[k])/n}}
  Y.fill(0);const cr=(a,b,c,d)=>{const x=X[3*c]-X[3*a],y=X[3*c+1]-X[3*a+1],z=X[3*c+2]-X[3*a+2],u=X[3*d]-X[3*b],v=X[3*d+1]-X[3*b+1],w=X[3*d+2]-X[3*b+2],p=y*w-z*v,q=z*u-x*w,r=x*v-y*u;for(const i of[a,b,c,d]){Y[3*i]+=p;Y[3*i+1]+=q;Y[3*i+2]+=r}};
  for(let f=0;f<nF;f++)for(let j=0;j<4;j++)cr(F[4*f+j],nV+nF+FE[4*f+j],nV+f,nV+nF+FE[4*f+(j+3)%4]);
  for(let i=0;i<nR;i++){const a=3*rv[i],l=1/(Math.hypot(Y[a],Y[a+1],Y[a+2])||1);for(let e=0;e<3;e++){P[3*i+e]=X[a+e];N[3*i+e]=Y[a+e]*l}}}
 return {P,N,U:Float32Array.from(RU),F:Float32Array.from(RF_),I:Uint32Array.from(I),Ib:Uint32Array.from(Ib),pon,G,X,nP,e:D.e}})(MANO_D);
/* ----- la mano en la escena ----- */
// uMa: cuánto se ve (0 a 1). La piel lleva su imagen, los poros y el rojo que toma en las sombras; el puño es el de una bata blanca, que se desvanece antes del codo
const uMa={value:0},uPi=(()=>{const t=new THREE.Texture();t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=4;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;if(typeof invalidate==='function')invalidate()};im.src=MANO_D.im;return {value:t}})();
MF.piel=mat('#ffffff',.5,0,{uv:1,transparent:true,id:'piel',uniforms:{uPi,uMa},vhead:'attribute vec4 aF;varying vec4 vF;\n',vert:'vF=aF;',head:'uniform sampler2D uPi;uniform float uMa;varying vec4 vF;\n',frag:`{vec3 k=texture2D(uPi,vUU).rgb;k=k*(k*(k*.305306+.682171)+.012523)*vec3(.70,.665,.64);vec3 N0=normal;
float w=clamp((.0005/gW-.5)/1.5,0.,1.),w2=clamp((.0011/gW-.5)/1.5,0.,1.);vec4 m=tz(9.,.2);k*=.95+.10*m.g;float hh=0.,gl=0.;
if(w>0.){vec3 a=grd(46.,.1),b=grd(15.,.4);normal=incl(normal,(a.yz*.00005+b.yz*.00009)*w);k*=1.+(a.x-.5)*.10*w;}
// pliegues: en la cara de la palma, uno o dos por nudillo; en el dorso, las arrugas de los nudillos
float t=vF.z,pa=vF.w,o=(m.g-.5)*.10+(m.r-.5)*.02,pl=0.;
{float q=smoothstep(.05,.45,pa);for(int i=1;i<3;i++){float z=(t-float(i)+o)*(i==2?.022:.030);pl+=q*(exp(-z*z/(.00042*.00042))+(i==2?0.:.6)*exp(-(z-.0017)*(z-.0017)/(.00034*.00034)));}}
{float q=smoothstep(.10,-.45,pa);for(int i=1;i<3;i++){float z=(t-float(i)+.04)*(i==2?.022:.030),r=exp(-z*z/(.0036*.0036)),v=.5+.5*sin((z+o*.012)*5200.+2.5*sin(vUU.x*90.));pl+=q*r*.42*v*v;}}
hh-=pl*.00016*w2;k*=mix(vec3(1.),vec3(.80,.62,.56),min(1.,pl*.62));
// la uña: placa rosada y brillante, con su media luna y el borde blanco, metida en el pliegue de la piel
{vec2 u=vec2(vF.x,(vF.y-.52)*2.05);float al=.62,d=length(max(abs(u)-vec2(1.-al,1.-al*.9),0.)*vec2(1.,1.08))-al,aa=max(fwidth(d),.02),n=pa<-.1?1.-smoothstep(-aa,aa,d):0.,bo=pa<.0?exp(-d*d*130.):0.;
if(n+bo>.01){float lu=smoothstep(.34,.20,length(vec2(u.x*.62,(vF.y-.02)*1.15))),li=smoothstep(.90,.95,vF.y+.03*u.x*u.x);vec3 c=mix(vec3(.665,.405,.335),vec3(.76,.575,.50),lu*.8);c=mix(c,vec3(.80,.74,.66),li);c*=.97+.05*sin(vF.x*34.)*w;k=mix(k,c,n);k*=1.-bo*mix(.42,.16,li)*(1.-.4*n);normal=normalize(mix(normal,N0,n));hh+=.00018*smoothstep(.10,-.10,d)*w2;gl=n;}}
if(w2>0.)normal=bumpN(normal,-vViewPosition,hh);
diffuseColor=vec4(k,uMa);roughnessFactor=mix(clamp(.45+(m.g-.5)*.18+pl*.1,.3,.75),.20,gl);
float l=dot(IR.rgb,vec3(.3333))/${((BAKE.E0[0]+BAKE.E0[1]+BAKE.E0[2])/3).toFixed(4)};IR.rgb*=mix(vec3(1.20,.95,.88),vec3(1.02,1.,.985),smoothstep(.10,.70,l));
// la piel deja pasar la luz y se ilumina a sí misma: entre los dedos y en el hueco de la mano no queda nada negro, sino más rojo
IR.rgb=sqrt(IR.rgb*IR.rgb+vec3(3.4,2.4,1.9));IR.a=mix(clamp(IR.a,0.,1.),1.,.62);}`});
MF.tela=mat('#cfcdc8',.92,0,{uv:1,transparent:true,id:'tela',uniforms:{uMa},head:'uniform float uMa;\n',frag:`{float s=vUU.y,w=clamp((.00035/gW-.5)/1.5,0.,1.);vec4 m=tz(7.,.3);diffuseColor.rgb*=.97+.05*m.g;
if(w>0.){vec2 q=vec2(vUU.x*300.,s*1900.);float t=sin((q.x+q.y)*3.1416),z=sin(q.y*3.1416*.5);diffuseColor.rgb*=1.+w*(.045*t+.02*z);}
{float a=abs(s-.0465)*1000.,d=step(.35,fract(vUU.x*95.)),v=max(.35,gW*700.);diffuseColor.rgb*=1.-.22*d*(1.-smoothstep(v*.6,v*1.6,a))*min(1.,.5/v);}
diffuseColor.a=uMa*(1.-smoothstep(.150,.250,s));}`});
// el puño: a, b y e, ejes de la muñeca (ancho, grueso y hacia el codo). Dobladillo de 2 cm cosido y, detrás, arrugas que se cruzan
const G_PUNO=(()=>{const e=V3(...MANO_D.e),f=k=>V3(...MANO_D.b.find(q=>q.n===k).h),a=f('f2-1').sub(f('f5-1'));a.addScaledVector(e,-a.dot(e)).normalize();const b=e.clone().cross(a).normalize(),n=84,S=[],P=[],I=[],U=[];
 for(let i=0;i<=5;i++)S.push([.050-.0045*i,1]);for(const s of[.0268,.0262])S.push([s,s<.0265?.5:.95]);for(let i=0;i<=58;i++)S.push([.0266+.238*Math.pow(i/58,1.10),0]);
 const pl=(x,p)=>Math.pow(1-Math.abs(Math.sin(x)),p),r=(t,s,d)=>{const k=sst(.030,.215,s),c=sst(.043,.062,s),A=.0400+.017*k,B=.0345+.019*k,x=Math.cos(t),y=Math.sin(t),z=s*95;
  let h=.0009*Math.sin(3*t+.7)+.0006*Math.sin(5*t+2.1);h+=c*(.0042*pl(t*1.0+z*.55+.6+.35*Math.sin(2*t),1.6)+.0034*pl(-t*1.5+z*.42+1.9,1.8)+.0028*pl(t*2+z*.8+.4*Math.sin(3*t+1),2.2)-.0028);h+=.0011*(1-c)*sst(.0275,.0305,s)-.0010*sst(.0462,.0476,s)*(1-sst(.052,.060,s));
  const q=1/Math.sqrt(x*x/(A*A)+y*y/(B*B))+h-d*.0013;return [x*q,y*q-.0015]};
 for(const [s,d] of S)for(let j=0;j<=n;j++){const t=j/n*2*Math.PI,[x,y]=r(t,s,d),p=e.clone().multiplyScalar(s).addScaledVector(a,x).addScaledVector(b,y);P.push(p.x,p.y,p.z);U.push(j/n,s)}
 const m=n+1;for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const u=i*m+j,v=u+1,w=u+m,x=w+1;I.push(u,v,w,v,x,w)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const N=g.attributes.normal.array;for(let i=0;i<S.length;i++)for(let k=0;k<3;k++){const u=3*i*m+k,v=3*(i*m+n)+k,z=(N[u]+N[v])/2;N[u]=N[v]=z}
 const o=geo(P,[...N],I,U);o.userData.rj=[[0,S.length,m,1]];return o})();
// q: una postura (posturas.py). iz: la mano izquierda, que es la derecha en un espejo. ejes(x, y): hacia dónde apuntan la línea que va del pulgar al índice (o, si la postura lo da, e, el eje de la pieza) y el antebrazo, de la muñeca al codo; pon(p, k, v, s): el centro de la pieza, cuánto están cerrados los dedos (0 a 1), cuánto se ve la mano y, si la postura trae ga y gb, cuánto han girado los dedos con la pieza (−1 a 1)
function mano(par,q,iz){const g=new THREE.Group();(par||SC).add(g);g.visible=false;g.userData.noFit=g.userData.noFis=true;const M=geoMano,B=new Body(g),
  esp=A=>{if(iz){A=Float32Array.from(A);for(let i=0;i<A.length;i+=3)A[i]=-A[i]}return A},vol=I=>{if(iz){I=Uint32Array.from(I);for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}}return I},ve=a=>V3(iz?-a[0]:a[0],a[1],a[2]);
 M.pon(q.ce);const G=geo(esp(M.P),esp(M.N),vol(M.I),M.U),Ib=vol(M.Ib);G.userData.lo=[Ib,Ib,Ib,Ib];let GP=G_PUNO;if(iz){const a=GP.attributes;GP=geo(esp(a.position.array),esp(a.normal.array),vol(GP.index.array),a.uv.array);GP.userData.rj=G_PUNO.userData.rj.map(r=>[r[0],r[1],r[2],-r[3]])}
 B.add(G,MF.piel).add(GP,MF.tela).done();const me=B.casters[0];me.geometry.setAttribute('aF',new THREE.BufferAttribute(M.F,4));const z0=new THREE.MeshBasicMaterial({colorWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:.6,polygonOffsetUnits:2});
 // lo último que se dibuja, y antes solo su profundidad: así, a medio aparecer, no se ven unos dedos a través de otros y detrás de la manga que se desvanece está todo
 for(const e of B.casters){const z=new THREE.Mesh(e.geometry,z0);z.renderOrder=1020;z.onBeforeRender=e.onBeforeRender;z.raycast=e.raycast=()=>{};z.matrixAutoUpdate=true;e.renderOrder=1021;g.add(z)}g.renderOrder=B.g.renderOrder=900; // (el grupo de la mesa lleva 810)
 const H=[...new Set([...Object.keys(q.ce),...Object.keys(q.ab)])],O=[0,0,0],c=ve(q.c),base=(a,b)=>{const x=a.clone().normalize(),z=x.clone().cross(b).normalize();return new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z)},R0=base(ve(q.e||q.u),ve(MANO_D.e)).transpose(),o=V3();let kk=1,ss=0;
 const dedos=(k,s=0)=>{if(Math.abs(k-kk)<1e-4&&Math.abs(s-ss)<1e-3)return;kk=k;ss=s;const p={},r=(s<0?q.ga:q.gb)||q.ce,f=Math.abs(s);for(const h of H){const a=q.ab[h]||O,b=q.ce[h]||O,d=r[h]||O;p[h]=a.map((v,i)=>v+(b[i]-v)*k+(d[i]-b[i])*f)}M.pon(p);const A=me.geometry.attributes,n=esp(M.N);A.position.array.set(esp(M.P));A.normal.array.set(n);A.position.needsUpdate=A.normal.needsUpdate=true;B.L.N.set(n,3*me.userData.v0);B.L.box=null;B.deforma(me);if(B.D)B.D.r.geometry.attributes.normal.needsUpdate=true};
 return {g,B,q,dedos,ejes(a,b){g.quaternion.setFromRotationMatrix(base(a,b).multiply(R0));o.copy(c).applyQuaternion(g.quaternion);return this},pon(p,k,v,s){const n=v>.004;g.visible=n;if(!n)return;uMa.value=v>.996?1:v;dedos(k,s);g.position.copy(p).sub(o)}}}
/* ----- lo que hace la mano ----- */
// guion(M, D, pos, dir): lleva la mano M. pos(): dónde está ahora la pieza; dir: por dónde llega y se va. D.mn, su estado: [fase, cuánto se ve, cuánto cierra los dedos, a qué distancia de la pieza está, dónde (x, y, z), lo que le falta para llegar a ella (x, y, z)]; fase 0, no está; 1, coge la pieza y va con ella; 2, la ha soltado y se va.
// coge(ya): aparece y cierra los dedos (ya: con ellos cerrados, para parar algo que se mueve); cogida: ya la tiene; suelta(): abre los dedos y se va; paso(dt): avanza y dice si aún se mueve
const MN0=[0,0,0,.055,0,0,0,0,0,0],guion=(M,D,pos,dir)=>{const v=dir.clone().normalize(),p=V3(),ha=(a,b,d)=>a<b?Math.min(b,a+d):Math.max(b,a-d);D.mn=MN0.slice();
 return {coge(ya){const m=D.mn;if(m[0]===1)return;if(m[1]<.02){m[2]=ya?1:0;m[3]=ya?0:MN0[3];m[7]=m[8]=m[9]=0}else{const q=pos();m[7]=m[4]-q.x;m[8]=m[5]-q.y;m[9]=m[6]-q.z}m[0]=1},
 suelta(){if(D.mn[0]===1)D.mn[0]=2},fuera(){D.mn=MN0.slice()},get cogida(){const m=D.mn;return m[0]===1&&m[2]>=1&&m[3]<=0},
 paso(dt){const m=D.mn;if(!m[0])return false;if(m[0]===1){m[1]=ha(m[1],1,dt/.15);m[3]=Math.max(0,m[3]-(.040+10*m[3])*dt);if(m[3]<.012)m[2]=ha(m[2],1,dt/.12);const k=Math.exp(-16*dt),q=pos();for(let i=0;i<3;i++){m[7+i]*=k;m[4+i]=q.getComponent(i)+m[7+i]}}
  else{m[2]=ha(m[2],0,dt/.10);if(m[2]<.55)m[3]+=(.06+5*m[3])*dt;if(m[3]>.022)m[1]=ha(m[1],0,dt/.24);if(m[1]<=0)D.mn=MN0.slice()}return true},
 pon(){const m=D.mn;M.pon(p.set(m[4],m[5],m[6]).addScaledVector(v,m[3]),m[2],m[1])}}};
