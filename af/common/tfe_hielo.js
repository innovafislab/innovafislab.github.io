/* ================= hielo picado ================= */
// Cada trozo es un poliedro convexo de caras casi planas y cantos redondeados, distinto de los demás. La luz se sigue por dentro de él: entra, rebota en sus caras, atraviesa burbujas y grietas, que la devuelven blanca, y sale a los trozos de al lado o a lo que hay detrás del vaso. Entre los trozos hay esquirlas.
// Lo que define cada trozo (caras, grietas, sitio, giro, tamaño) va en una textura de números; moverlos o fundirlos no rehace ninguna malla.
// o: n, cuántos trozos; m, cuántas esquirlas; v, el volumen de todos juntos (m³); sem, la semilla
function hieloPicado(o){const NP=10,NV=8,TW=16+NV,N=o.n,M=o.m,T=N+M,PO=8,CAP=1.42;
 const azar=s=>()=>{s=(s*48271)%2147483647;return s/2147483647},rn=azar(o.sem||77123),D=new Float32Array(TW*T*4),tx=new THREE.DataTexture(D,TW,T,THREE.RGBAFormat,THREE.FloatType);tx.minFilter=tx.magFilter=THREE.NearestFilter;tx.generateMipmaps=false;
 const pon=(j,i,a,b,c,d)=>{const k=4*(i*TW+j);D[k]=a;D[k+1]=b;D[k+2]=c;D[k+3]=d};
 // direcciones de una esfera partida k veces
 const esfera=k=>{const g=new THREE.IcosahedronGeometry(1,0),p=g.attributes.position,V=[],key=new Map(),id=v=>{const q=v.toArray().map(x=>x.toFixed(5)).join();if(!key.has(q)){key.set(q,V.length);V.push(v)}return key.get(q)};let F=[];for(let i=0;i<p.count;i++)F.push(id(V3(p.getX(i),p.getY(i),p.getZ(i)).normalize()));
  for(let s=0;s<k;s++){const f=[],me=(a,b)=>id(V[a].clone().add(V[b]).normalize());for(let i=0;i<F.length;i+=3){const [a,b,c]=[F[i],F[i+1],F[i+2]],d=me(a,b),e=me(b,c),h=me(c,a);f.push(a,d,h,d,b,e,h,e,c,d,e,h)}F=f}return {V,F}};
 const E1=esfera(1),E2=esfera(2);
 // hasta dónde llega el trozo en la dirección d: la menor de las distancias a sus caras, con los cantos redondeados
 const radio=(P,d,R)=>{let s=Math.pow(1/R,2*PO);for(const [n,h] of P)s+=Math.pow(Math.max(n.dot(d)/h,0),2*PO);return Math.pow(s,-1/(2*PO))};
 const FO=[];for(let i=0;i<T;i++){const P=[],f0=rn()*6.283,e=i<N?1:1.35,S=V3(1+.55*(rn()-.5)*e,.70+.42*rn(),1+.55*(rn()-.5)*e);for(let j=0;j<NP;j++){const z=1-2*(j+.5)/NP+(rn()-.5)*.20,a=f0+j*2.39996+(rn()-.5)*.9,q=Math.sqrt(Math.max(0,1-z*z)),n=V3(q*Math.cos(a),z,q*Math.sin(a)).normalize(),h=.60+.34*rn()*rn()+(rn()<.18?-.10:.04);n.divide(S);const l=n.length();P.push([n.divideScalar(l),h/l])}
  let v=0;for(const d of E2.V)v+=Math.pow(radio(P,d,9),3);const k=Math.pow(v/E2.V.length,-1/3);for(const q of P)q[1]*=k;P.forEach(([n,h],j)=>pon(j,i,n.x,n.y,n.z,h));
  for(let j=0;j<2;j++){const n=V3(rn()-.5,rn()-.5,rn()-.5).normalize();pon(NP+j,i,n.x,n.y,n.z,(rn()-.5)*.9)}FO.push(P)}
 // tamaños: muchos pequeños y pocos grandes; las esquirlas, de 1 a 2,5 mm
 const r=[];for(let i=0;i<N;i++)r.push(.0036+.0042*Math.pow(rn(),1.4));{const v=r.reduce((s,q)=>s+4/3*Math.PI*q*q*q,0),k=Math.cbrt(o.v/v);for(let i=0;i<N;i++)r[i]*=k}for(let i=0;i<M;i++)r.push(.0011+.0016*rn()*rn());
 const giro=()=>new THREE.Quaternion().setFromEuler(new THREE.Euler(rn()*6.283,rn()*6.283,rn()*6.283)),q=r.map(giro);
 // lo que ocupa el trozo i ya girado: hacia los lados, hacia abajo y hacia arriba
 const ocupa=i=>{let a=0,b=0,c=0;for(const d of E2.V){const p=d.clone().multiplyScalar(radio(FO[i],d,CAP)*r[i]).applyQuaternion(q[i]);a=Math.max(a,Math.hypot(p.x,p.z));b=Math.max(b,-p.y);c=Math.max(c,p.y)}return [a,b,c]};
 const semi=r.map(()=>rn());
 const U={tPz:{value:tx},tN:{value:NOISE},uE0:{value:V3(...(BAKE.E0||[.9,.95,1]))},uMo:{value:[new THREE.Vector4(0,0,.03,.06),new THREE.Vector4(0,0,.03,.06)]},uMy:{value:new THREE.Vector2()},uFl:{value:new THREE.Vector4(0,.6,0,0)},uAg:{value:-9}}; // uMo: los dos montones, x y z de su eje, radio y altura de arriba; uMy, la de abajo; uFl: hacia dónde mira la abertura del fieltro del segundo, su semiancho, si lo hay y lo abierta que está la tapa; uAg: altura del agua
 const COM=`uniform sampler2D tPz;const int NP=${NP};
vec4 pz(float j,float i){return texture2D(tPz,(vec2(j,i)+.5)/vec2(${TW}.,${T}.));}
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
`;
 const VS=COM+`attribute vec3 aD;attribute float aI;uniform vec4 uMo[2];varying vec3 vL,vW;varying vec4 vA;varying vec2 vB;
void main(){float i=aI;vec4 C=pz(12.,i),Q=pz(13.,i),O=pz(14.,i),X=pz(15.,i);if(C.w<1e-5){vL=vW=vec3(0.);vA=vec4(0.);vB=vec2(0.);gl_Position=vec4(9.,9.,9.,1.);return;}
 float R=mix(${CAP.toFixed(2)},.98,X.x),s=pow(1./R,16.);for(int j=0;j<NP;j++){vec4 p=pz(float(j),i);float t=max(dot(p.xyz,aD)/p.w,0.);t*=t;t*=t;t*=t;s+=t*t;}
 vL=aD*pow(s,-.0625);vec3 w=C.xyz+rot(Q,vL)*C.w;
 // lo que toca la pared del vaso se aplasta contra ella
 vec4 m=O.z>.5?uMo[1]:uMo[0];vec2 e=w.xz-m.xy;float l=length(e),g=m.z-.00025;float k=O.w>.5?smoothstep(g-.0011,g-.0001,l):0.;if(O.w>.5&&l>g)w.xz=m.xy+e*g/l;
 // tapado por los de al lado
 float a=1.;for(int j=0;j<${NV};j++){vec4 n=pz(16.+float(j),i);if(n.w<1e-5)continue;float d=distance(n.xyz,w)/n.w,f=clamp((1.55-d)/.75,0.,1.);a*=1.-.40*f*f*(n.y>w.y?1.15:.65);}
 vA=vec4(i,a*mix(O.x,O.y,clamp((w.y-C.y)/C.w*.5+.5,0.,1.)),O.z,O.w);vB=vec2(k,C.w);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
 const FS=WETG+COM+`varying vec3 vL,vW;varying vec4 vA;varying vec2 vB;uniform sampler2D tN;uniform vec3 uE0;uniform vec4 uMo[2],uFl;uniform vec2 uMy;uniform float uAg;
vec4 P[NP];float RC=1.;
// F(x): 1 en la superficie del trozo. Devuelve la normal y deja F en f
vec3 nor(vec3 x,out float f){float a=dot(x,x)/(RC*RC),b=a*a,c=b*b;f=c*c;vec3 g=x*(c*b*a/(RC*RC));for(int j=0;j<NP;j++){float t=max(dot(P[j].xyz,x)/P[j].w,0.),t2=t*t,t4=t2*t2,t8=t4*t4;f+=t8*t8;g+=P[j].xyz*(t8*t4*t2*t/P[j].w);}f=pow(f,.0625);return normalize(g);}
// lo que recorre por dentro desde x en la dirección d
float sal(vec3 x,vec3 d){float t=1e3;for(int j=0;j<NP;j++){float a=dot(P[j].xyz,d);if(a>1e-4)t=min(t,(P[j].w-dot(P[j].xyz,x))/a);}float b=dot(x,d),c=dot(x,x)-RC*RC;return max(min(t,-b+sqrt(max(b*b-c,0.))),0.);}
vec3 irot(vec4 q,vec3 v){return rot(vec4(-q.xyz,q.w),v);}
bool cal(){return vA.z>.5&&uFl.z>.5;}
// la luz que llega dentro del montón, devuelta por el hielo: en el vaso, por todas partes; en el calorímetro, por la abertura del fieltro
vec3 blanco(vec3 p){vec4 m=vA.z>.5?uMo[1]:uMo[0];float y0=vA.z>.5?uMy.y:uMy.x,h=clamp((p.y-y0)/max(m.w-y0,.004),0.,1.);vec3 c=uE0*vec3(.232,.246,.256);
 if(cal()){vec2 s=vec2(sin(uFl.x),cos(uFl.x));float f=m.z-dot(p.xz-m.xy,s);return c*(.10+.80*exp(-max(f,0.)/.026))*(.80+.20*h);}
 return c*(.40+.34*h);}
// lo que hay fuera del montón
vec3 fuera(vec3 p,vec3 d,float l){if(cal()){vec4 m=uMo[1];vec2 q=p.xz-m.xy;float a=dot(d.xz,d.xz)+1e-6,b=dot(q,d.xz),R=m.z+.003,t=(-b+sqrt(max(b*b-a*(dot(q,q)-R*R),0.)))/a;vec3 h=p+d*t;float an=atan(h.x-m.x,h.z-m.y)-uFl.x;an=abs(mod(an+3.14159,6.28318)-3.14159);
  float bo=smoothstep(.104,.112,h.y),w=max(max(.70*smoothstep(uFl.y+.05,uFl.y-.05,an)*(1.-bo),bo*uFl.w),step(.114,p.y));vec3 f=uE0*vec3(.011,.016,.012)*(.4+.6*smoothstep(3.1,.6,an));return w<.004?f:mix(f,salaE(h,d,l),w);}
 return salaE(p,d,l);}
// lo que se ve al salir de un trozo: otros trozos, cada vez más blancos cuanto más montón queda por cruzar, y, si queda poco, lo de fuera
vec3 sigue(vec3 p,vec3 d,float l,float ru){if(vA.w<.5)return fuera(p,d,l);vec4 m=vA.z>.5?uMo[1]:uMo[0];float y0=vA.z>.5?uMy.y:uMy.x;vec2 q=p.xz-m.xy;float a=dot(d.xz,d.xz)+1e-6,b=dot(q,d.xz),t=(-b+sqrt(max(b*b-a*(dot(q,q)-m.z*m.z),0.)))/a;if(d.y>1e-4)t=min(t,max(m.w-p.y,0.)/d.y);else if(d.y<-1e-4)t=min(t,max(p.y-y0,0.)/-d.y);
 float k=1.-exp(-max(t-.0012,0.)*95.);vec3 u=p*41.+d*.7;vec4 n1=texture2D(tN,u.xy+u.z*.73),n2=texture2D(tN,u.zy*.61+u.x*.37);vec3 d2=normalize(d+(vec3(n1.g,n2.g,n1.r)-.5)*vec3(1.5,1.3,1.5)*k);
 vec3 s=blanco(p+d*min(t,.006))*(.16+1.45*smoothstep(.26,.76,n1.g*.55+n2.g*.45)+.35*smoothstep(.62,.80,n2.r));return mix(fuera(p+d*t,d2,l+k*1.3),s,k*.80);}
float grie(vec4 k,vec3 p,vec3 d,float t,float i){float a=dot(k.xyz,d);if(abs(a)<1e-3)return 0.;float s=(k.w-dot(k.xyz,p))/a;if(s<.02||s>t)return 0.;vec3 x=p+d*s;vec4 n=texture2D(tN,x.xy*.31+x.z*.23+i*.171),b=texture2D(tN,x.zy*1.3+i*.37);return smoothstep(.46,.66,n.g)*(.45+.75*b.r)*smoothstep(1.05,.75,length(x));}
void main(){float i=floor(vA.x+.5);for(int j=0;j<NP;j++)P[j]=pz(float(j),i);vec4 K1=pz(10.,i),K2=pz(11.,i),C=pz(12.,i),Q=pz(13.,i),X=pz(15.,i);RC=mix(${CAP.toFixed(2)},.98,X.x);float r=C.w,f;
 vec3 V=uOr>.5?-uVd:normalize(uCm-vW),x=vL,n=nor(x,f);x/=f;n=nor(x,f);float sub=smoothstep(-.0003,.0003,uAg-vW.y)*step(.5,vA.z);
 // la superficie mojada ondula un poco
 vec4 a=texture2D(tN,x.xy*.36*vB.y/.006+x.z*.21+i*.137),b=texture2D(tN,x.zy*1.05*vB.y/.006+x.x*.4+i*.291);n=normalize(n+(vec3(a.g,b.g,a.r)-.5)*.20+(vec3(b.r,a.r,b.g)-.5)*.10);
 vec3 N=rot(Q,n);if(vB.x>0.){vec4 m=vA.z>.5?uMo[1]:uMo[0];N=normalize(mix(N,normalize(vec3(vW.x-m.x,0.,vW.z-m.y)),vB.x*.9));}
 float c=clamp(dot(N,V),0.,1.);if(dot(N,V)<.02)N=normalize(N+V*(.02-dot(N,V)));
 float F=fres(c,.019)*(1.-.93*sub)*(1.-.80*vB.x),nI=mix(1.31,1.012,sub);
 vec3 d=irot(Q,refract(-V,N,1./nI)),p=x*.999,ac=vec3(0.),Tr=vec3(1.);
 for(int s=0;s<4;s++){float t=sal(p,d);vec3 m=p+d*t*.5;
  // burbujas y zonas lechosas, más hacia el centro
  float nu=texture2D(tN,m.xy*.23+m.z*.19+i*.217).g*.6+texture2D(tN,m.zy*.52+m.x*.31+i*.113).g*.4,bu=texture2D(tN,m.xy*3.1+m.zz*1.7+i*.31).r,ce=exp(-dot(m,m)*1.5),q=X.z*smoothstep(.40,.72,nu)*(.30+.90*ce)*(.70+.6*bu);
  float ta=1.-exp(-t*r*q*430.);if(s==0){float g=max(grie(K1,p,d,t,i),grie(K2,p,d,t,i+3.7));ta=1.-(1.-ta)*(1.-.62*g);}
  vec3 pw=C.xyz+rot(Q,m)*r;ac+=Tr*ta*blanco(pw)*1.22;Tr*=(1.-ta)*exp(-t*r*vec3(5.2,1.6,.7));p+=d*t;
  float e;vec3 o=nor(p,e);float cc=dot(d,o),k=1.-nI*nI*(1.-cc*cc);if(k<0.&&s<3){d=reflect(d,o);p*=.998;continue;}
  Tr*=1.-fres(clamp(cc,0.,1.),.019)*(1.-sub);if(k>0.)d=normalize(nI*d+(sqrt(k)-nI*cc)*o);break;}
 vec3 pw=C.xyz+rot(Q,p)*r,dw=rot(Q,d),L=ac+Tr*sigue(pw,dw,.5,0.);L*=mix(1.,vA.y,.92);
 // reflejo de la sala en la cara mojada
 vec3 R=reflect(-V,N);float oc=mix(.35,1.,vA.y);vec3 es=vA.w>.5&&cal()?fuera(vW,R,.2):salaE(vW,R,.2);
 vec3 h=L*(1.-F)+sua(es)*F*2.5*oc;if(!(dot(h,h)<1e6))h=blanco(vW);gl_FragColor=vec4(enc(tm(h)),1.);}`;
 const mat=wetMat({transparent:false,depthWrite:true,side:THREE.FrontSide,uniforms:U,vertexShader:VS,fragmentShader:FS});
 const mesh=(E,a,b)=>{const g=new THREE.InstancedBufferGeometry(),n=b-a,v=new Float32Array(E.V.length*3),I=new Float32Array(n);E.V.forEach((d,i)=>v.set([d.x,d.y,d.z],3*i));for(let i=0;i<n;i++)I[i]=a+i;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(E.V.length*3),3));g.setAttribute('aD',new THREE.BufferAttribute(v,3));g.setAttribute('aI',new THREE.InstancedBufferAttribute(I,1));g.setIndex(E.F);g.instanceCount=n;
  const q=new THREE.Mesh(g,mat);q.frustumCulled=false;q.raycast=()=>{};q.userData.noFis=q.userData.noFit=true;q.userData.cjt=()=>{const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=a;i<b;i++){const k=4*(i*TW+12),s=D[k+3]*CAP;if(s>0)for(let j=0;j<3;j++){c[j]=Math.min(c[j],D[k+j]-s);c[j+3]=Math.max(c[j+3],D[k+j]+s)}}return c[3]<c[0]?[0,0,0,0,0,0]:c};SC.add(q);return q};
 const ms=[mesh(E2,0,N),mesh(E1,N,T)];
 // pone el trozo i: sitio, tamaño (0…1), giro, lo tapado que está abajo y arriba, en qué montón (0 o 1) y si está posado en él
 const pone=(i,p,z,g,a0,a1,mo,pil)=>{if(!p||z<.02){pon(12,i,0,-9,0,0);return}const e=g||q[i];pon(12,i,p.x,p.y,p.z,r[i]*z);pon(13,i,e.x,e.y,e.z,e.w);pon(14,i,a0,a1,mo,pil?1:0);pon(15,i,1-z,semi[i],i<N?.25+1.15*semi[i]*semi[i]:.9,0)};
 // con todos puestos, busca los que tapan a cada uno
 const acaba=pil=>{for(let i=0;i<T;i++){const k=4*(i*TW+12),R=D[k+3],L=[];if(pil&&R>0)for(let j=0;j<N;j++){if(j===i)continue;const h=4*(j*TW+12),S=D[h+3];if(!S)continue;const d=Math.hypot(D[h]-D[k],D[h+1]-D[k+1],D[h+2]-D[k+2])-R-S*1.55;if(d<0)L.push([d,h])}L.sort((a,b)=>a[0]-b[0]);for(let j=0;j<NV;j++){const s=L[j];s?pon(16+j,i,D[s[1]],D[s[1]+1],D[s[1]+2],D[s[1]+3]):pon(16+j,i,0,0,0,0)}}tx.needsUpdate=true};
 return {n:N,m:M,r,q,semi,ocupa,radio:(i,d)=>radio(FO[i],d,CAP)*r[i],rn,U,ms,pone,acaba}}
