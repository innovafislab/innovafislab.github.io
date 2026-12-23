/* ================= la luz de las prácticas de Mecánica Clásica ================= */
// Sustituye al cálculo de luz común sin tocarlo. La luz tiene dos partes. La ambiente (techo, paredes y rebote de la mesa) se calcula una sola vez, al abrir. La de la ventana, que da las sombras que se ven, se rehace en el mismo fotograma en que algo se mueve, y solo en los trozos por los que pasa lo que se mueve: la sombra va siempre pegada a la pieza y casi no cuesta.
// SCN.luz: {dir, tan, kc, amb, ac, ex, ref, bri, esp, fon}: hacia dónde está la ventana, tangente de su radio, su luz, la ambiente y su tono, la exposición, cuánto se ven los reflejos del laboratorio y el brillo de la ventana, cuánto espejea la mesa, y el fondo.
// LUZ.movil(grupo, {x, z, r, sim}): pieza que se mueve. El hueco oscuro que deja donde se apoya en la mesa se calcula aparte y viaja con ella; x, z: centro de ese hueco en el grupo; r: su semilado. Sin r, la pieza solo da la sombra de la ventana. sim: gira sobre su propio eje y su sombra no cambia.
const LUZ=(()=>{const P=Object.assign({dir:[-.58,.68,.45],tan:.085,kc:[8.4,8.05,7.5],amb:1.25,ac:[.97,1,1.03],ex:.46,ref:1.25,bri:.75,esp:.70,sue:[.34,.30,.25],fon:[3.3,1.10,1.03,.93,.06]},SCN.luz||{}),L={P,mv:[],n:0,ms:0,full:true};
 if(!HQ){L.movil=L.mueve=L.todo=()=>{};return L}
 const KD=V3(...P.dir).normalize(),F=q=>{if(!q[8])return 1;const a=Math.acos(Math.min(1,q[0]*KEYL[0]+q[1]*KEYL[1]+q[2]*KEYL[2]));return .42/(.42+1.30*Math.exp(-a*a/.20))};L.KD=KD;
 const A=(COARSE?ENVD.m:ENVD.g).map(q=>({d:V3(q[0],q[1],q[2]),c:[0,1,2].map(i=>q[3+i]*F(q)*P.amb*P.ac[i]),o:q[6],t:q[7]}));
 {const e=[0,1,2].map(i=>A.reduce((s,q)=>s+q.c[i]*Math.max(0,q.d.y),0)+P.kc[i]*KD.y);L.E0=e;uEN.uBn.value.set(...MESA.alb.map((a,i)=>a*e[i]/Math.PI));
  const n=COARSE?56:72;for(let i=0;i<n;i++){const y=-(i+.5)/n,r=Math.sqrt(1-y*y),f=i*2.399963;A.push({d:V3(r*Math.cos(f),y,r*Math.sin(f)),c:uEN.uBn.value.toArray().map(v=>v*2*Math.PI/n),o:2/n,t:1.05*Math.sqrt(2/n)})}
  uEN.uBn.value.set(...P.sue)} // lo que reflejan las piezas hacia abajo fuera de la mesa: el suelo, más oscuro
 A.forEach((q,i)=>q.s=(i*.7548776)%1);A.sort((a,b)=>a.s-b.s);
 /* ----- lienzos ----- */
 const hf=(w,h,f)=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:f,magFilter:f,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}),zt=n=>{const t=new THREE.WebGLRenderTarget(n,n,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,stencilBuffer:false,generateMipmaps:false});t.depthTexture=new THREE.DepthTexture(n,n,THREE.UnsignedIntType);t.depthTexture.minFilter=t.depthTexture.magFilter=THREE.NearestFilter;return t};
 const ZA=zt(1024),ZK=zt(COARSE?1024:2048),ZB=zt(512),LC=new THREE.OrthographicCamera(-1,1,1,-1,.01,4),PC=new THREE.Camera(),C0=new THREE.Camera(),zMat=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});PC.layers.set(2);
 const U={tZ:{value:null},tZB:{value:ZB.depthTexture},uM:{value:new THREE.Matrix4()},uD:{value:V3()},uX:{value:V3()},uY:{value:V3()},uC:{value:V3()},uG:{value:V3()},uO:{value:0},uIs:{value:1},uRg:{value:1},uTn:{value:.1},uPh:{value:0},uVT:{value:new THREE.Vector2()}};
 const VIS=(nb,np,rb,rm)=>`uniform sampler2D tZ;uniform mat4 uM;uniform vec3 uD,uX,uY,uC,uG;uniform float uO,uIs,uRg,uTn,uPh;
vec2 vd(int i,float n,float h){float a=float(i)*2.39996+h;return sqrt((float(i)+.5)/n)*vec2(cos(a),sin(a));}
float vis(vec3 p,vec3 n,float c,float h){vec3 s=(uM*vec4(p+n*.0009,1.)).xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;vec2 g=vec2(dot(uX,n),dot(uY,n))/c;g*=min(1.,2.5/max(length(g),.001));s.z-=.00045/uRg;
 float S=0.,k=0.;for(int i=0;i<${nb};i++){vec2 o=vd(i,${nb}.,h)*${rb};if(i==0)o=vec2(0.);float z=min(s.z+dot(g,o)/uRg,.99998),d=texture2D(tZ,s.xy+o*uIs).r;if(d<z){S+=z-d;k+=1.;}}if(k<.5)return 1.;
 float r=clamp(S/k*uRg*uTn,.0007,${rm}),A=0.;for(int i=0;i<${np};i++){vec2 o=vd(i,${np}.,h)*r;A+=step(min(s.z+dot(g,o)/uRg,.99998),texture2D(tZ,s.xy+o*uIs).r);}return A/${np}.;}
vec4 lit(vec3 p,vec3 n,float h){float c=dot(n,uD);if(c<=.001)return vec4(0.);float v=vis(p,n,c,h);return vec4(mix(uG,uC,v)*c,v*c*uO);}`;
 // la luz de la ventana, con menos lecturas: qué la tapa se busca en un mapa pequeño (la profundidad más cercana a la luz de cada 4 × 4 puntos) y solo se afina donde hay algo delante
 const VISK=(nb,np,rb,rm)=>`uniform sampler2D tZ,tZB;uniform mat4 uM;uniform vec3 uD,uX,uY,uC,uG;uniform float uO,uIs,uRg,uTn,uPh;
vec2 vd(int i,float n,float h){float a=float(i)*2.39996+h;return sqrt((float(i)+.5)/n)*vec2(cos(a),sin(a));}
float vis(vec3 p,vec3 n,float c,float h){vec3 s=(uM*vec4(p+n*.0009,1.)).xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;vec2 g=vec2(dot(uX,n),dot(uY,n))/c;g*=min(1.,2.5/max(length(g),.001));s.z-=.00045/uRg;
 float S=0.,k=0.,e=(abs(g.x)+abs(g.y))*.001/(uIs*uRg);for(int i=0;i<3;i++){vec2 o=i==0?vec2(0.):vec2(cos(h),sin(h))*(i==1?.0016:-.0016);float z=min(s.z+dot(g,o)/uRg,.99998),d=textureLod(tZ,s.xy+o*uIs,0.).r;if(d<z){S+=z-d;k+=1.;}}
 for(int i=0;i<${nb};i++){vec2 o=vd(i,${nb}.,h)*${rb};float z=min(s.z+dot(g,o)/uRg-e,.99998),d=textureLod(tZB,s.xy+o*uIs,0.).r;if(d<z){S+=z-d;k+=1.;}}if(k<.5)return 1.;
 float r=clamp(S/k*uRg*uTn,.0007,${rm}),A=0.;for(int i=0;i<${np};i++){vec2 o=vd(i,${np}.,h)*r;A+=step(min(s.z+dot(g,o)/uRg,.99998),textureLod(tZ,s.xy+o*uIs,0.).r);}return A/${np}.;}
vec4 lit(vec3 p,vec3 n,float h){float c=dot(n,uD);if(c<=.001)return vec4(0.);float v=vis(p,n,c,h);return vec4(mix(uG,uC,v)*c,v*c*uO);}`;
 const add={blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,depthTest:false,depthWrite:false,transparent:true,toneMapped:false},pon={blending:THREE.NoBlending,depthTest:false,depthWrite:false,toneMapped:false};
 const vert=(v,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:U,vertexShader:'attribute float vid;uniform vec2 uVT;varying vec4 vC;'+v+'void main(){vec4 w=modelMatrix*vec4(position,1.);vC=lit(w.xyz,normalize(mat3(modelMatrix)*normal),uPh);float i=mod(vid,uVT.x),j=floor(vid/uVT.x);gl_Position=vec4((vec2(i,j)+.5)/uVT*2.-1.,0.,1.);gl_PointSize=1.;}',fragmentShader:'varying vec4 vC;void main(){gl_FragColor=vC;}'},o));
 const VA=vert(VIS(4,6,'.040','.050'),add),VK=vert(VISK(7,14,'.032','.040'),pon);
 const hoja=m=>{const s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);return s};
 // luz sobre un plano horizontal: uQ lleva (u, v) a (x, z)
 const plano=(R,y,v,o,ph)=>{const u=Object.assign({uQ:{value:new THREE.Matrix3().set(R.x1-R.x0,0,R.x0,0,R.z1-R.z0,R.z0,0,0,1)},uY0:{value:y}},U),m=new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;uniform mat3 uQ;uniform float uY0;'+v+'void main(){vec2 q=(uQ*vec3(vU,1.)).xy;gl_FragColor=lit(vec3(q.x,uY0,q.y),vec3(0.,1.,0.),'+ph+');}'},o)),s=hoja(m);s.u=u;return s};
 const VPA=VIS(8,9,'.040','.050'),VPK=VISK(8,14,'.034','.045'),IGN='uPh+6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))';
 const sT=plano(TBL,0,VPA,add,'uPh'),sTk=plano(TBL,0,VPK,pon,IGN),sP=PLT&&plano(PLT,YP,VPA,add,'uPh'),sPk=PLT&&plano(PLT,YP,VPK,pon,IGN);
 const mB=new THREE.ShaderMaterial(Object.assign({uniforms:{a:{value:null},e:{value:new THREE.Vector2()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a;uniform vec2 e;varying vec2 u;void main(){vec4 s=texture2D(a,u)*.20;for(int i=0;i<4;i++){vec2 d=vec2(i<2?1.:-1.,(i==0||i==3)?1.:-1.);s+=texture2D(a,u+d*e*.85)*.13+texture2D(a,u+(i<2?vec2(d.y,0.):vec2(0.,d.y))*e*1.35)*.07;}gl_FragColor=s;}'},pon)),sB=hoja(mB);
 const sR=hoja(new THREE.ShaderMaterial({uniforms:{t:{value:ZK.depthTexture}},colorWrite:false,depthTest:true,depthWrite:true,depthFunc:THREE.AlwaysDepth,toneMapped:false,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D t;void main(){ivec2 i=ivec2(gl_FragCoord.xy)*${COARSE?2:4};float d=1.;for(int y=0;y<${COARSE?2:4};y++)for(int x=0;x<${COARSE?2:4};x++)d=min(d,texelFetch(t,i+ivec2(x,y),0).r);gl_FragDepth=d;}`}));
 const dim=(R,w)=>[w,Math.max(8,Math.round(w*(R.z1-R.z0)/(R.x1-R.x0)))],X={tVK:{value:null},tTK:{value:null},tPK:{value:null}},blk=(()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1,THREE.RGBAFormat);t.needsUpdate=true;return t})();
 L.X=X;const MM=3;for(let i=0;i<MM;i++){X['tD'+i]={value:blk};X['uD'+i]={value:new THREE.Matrix3().set(0,0,-9,0,0,-9,0,0,1)}}
 let vA=null,vB=null,vK=null,tA=null,tB=null,tK=null,tK0=null,pA=null,pB=null,pK=null,pK0=null,PTS=[],MALL=[],CAS=[],R=.5,ctr=V3(),fase=0,kk=0,t1=0,fin=false,pend=false;
 const limpia=t=>{R3.setRenderTarget(t);R3.clear(true,false,false)};
 // coloca la cámara de luz: mira desde d a la esfera de centro c y radio r
 function luzCam(d,c,r,z,tn,ph){LC.left=LC.bottom=-r;LC.right=LC.top=r;LC.near=.02;LC.far=2*r+.1;LC.position.copy(c).addScaledVector(d,r+.05);LC.up.set(Math.abs(d.y)>.9?1:0,Math.abs(d.y)>.9?0:1,0);LC.lookAt(c);LC.updateProjectionMatrix();LC.updateMatrixWorld();
  U.tZ.value=z.depthTexture;U.uM.value.multiplyMatrices(LC.projectionMatrix,LC.matrixWorldInverse);U.uD.value.copy(d);U.uX.value.setFromMatrixColumn(LC.matrixWorld,0);U.uY.value.setFromMatrixColumn(LC.matrixWorld,1);U.uIs.value=1/(2*r);U.uRg.value=LC.far-LC.near;U.uTn.value=tn;U.uPh.value=ph}
 const fondo=(z,l)=>{LC.layers.set(l);SC.overrideMaterial=zMat;R3.setRenderTarget(z);R3.clear(false,true,false);R3.render(SC,LC);SC.overrideMaterial=null},puntos=m=>{for(const p of PTS)p.material=m;R3.render(SC,PC)};
 const entorno=f=>{const bg=SC.background,au=R3.autoClear,old=R3.getRenderTarget(),sh=SC.autoUpdate,cc=R3.getClearColor(new THREE.Color()),ca=R3.getClearAlpha();SC.background=null;R3.autoClear=false;SC.autoUpdate=false;R3.setClearColor(0,0);f();R3.setRenderTarget(old);SC.background=bg;R3.autoClear=au;SC.autoUpdate=sh;R3.setClearColor(cc,ca)};
 /* ----- la ventana ----- */
 // De cada pieza se guardan las cajas que ocupa vista desde la ventana: x, y; lo cerca que está de ella, z; y su altura sobre la mesa, h. Al moverse algo, se rehace la sombra solo en las baldosas de la mesa y en las piezas a las que llega, antes y ahora
 const KX=V3(),KY=V3(),v8=V3(),nueva=()=>({x0:1e9,y0:1e9,z0:1e9,x1:-1e9,y1:-1e9,z1:-1e9,h:-1e9}),mete1=(b,v)=>{const x=v.dot(KX),y=v.dot(KY),z=v.dot(KD);if(x<b.x0)b.x0=x;if(x>b.x1)b.x1=x;if(y<b.y0)b.y0=y;if(y>b.y1)b.y1=y;if(z<b.z0)b.z0=z;if(z>b.z1)b.z1=z;if(v.y>b.h)b.h=v.y},
  caja=o=>{const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const q=g.boundingBox,b=nueva();if(q.isEmpty())return b;for(let i=0;i<8;i++)mete1(b,v8.set(i&1?q.max.x:q.min.x,i&2?q.max.y:q.min.y,i&4?q.max.z:q.min.z).applyMatrix4(o.matrixWorld));return b},
  // un cable, por trozos
  cajas=c=>{if(!c.tr)return [caja(c.o)];const P=c.o.geometry.attributes.position.array,n=P.length/3,k=Math.ceil(n/c.tr),L=[];for(let a=0;a<n;a+=k){const b=nueva();for(let i=a;i<Math.min(n,a+k+c.an);i+=3)mete1(b,v8.set(P[3*i],P[3*i+1],P[3*i+2]).applyMatrix4(c.o.matrixWorld));L.push(b)}return L};
 const seVe=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true},bor=d=>Math.min(.036,.003+P.tan*1.1*Math.max(0,d));
 // devuelve las cajas que cambian (o null si todo está igual) y marca las piezas que han cambiado
 function mira(){const Z=[];let hay=false;for(const c of CAS){const o=c.o,e=o.matrixWorld.elements,v=seVe(o),g=o.geometry.attributes.position.version;let k=v!==c.v||g!==c.g;if(!k&&v)for(let i=0;i<16;i++)if(Math.abs(e[i]-c.m[i])>2e-6){k=true;break}c.k=k;if(!k)continue;hay=true;const q=c.da&&!(c.sim&&v&&c.v);if(q&&c.v)Z.push(...c.b);c.gk=g!==c.g;if(c.gk){o.geometry.boundingBox=null;c.g=g}c.v=v;c.m.set(e);if(v){c.b=cajas(c);if(q)Z.push(...c.b)}}return hay?Z:null}
 // baldosas de un plano horizontal: solo se dibujan las que toca alguna caja
 function mosaico(Q,y,nx,nz){const g=new THREE.BufferGeometry(),p=[],u=[],I=new Uint16Array(nx*nz*6),on=new Uint8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)for(const [a,b] of[[0,0],[1,0],[1,1],[0,1]]){const s=(i+a)/nx,t=(j+b)/nz;p.push(s*2-1,t*2-1,0);u.push(s,t)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(new THREE.BufferAttribute(I,1));
  const pinta=()=>{let n=0;for(let k=0;k<on.length;k++)if(on[k]){const a=4*k;I[n++]=a;I[n++]=a+1;I[n++]=a+2;I[n++]=a;I[n++]=a+2;I[n++]=a+3}g.index.needsUpdate=true;g.setDrawRange(0,n);return n};
  return {g,todo(){on.fill(1);return pinta()},marca(Z){on.fill(0);const x=KX,z=KY,D=x.x*z.z-x.z*z.x;for(const b of Z){if(b.h<=y+1e-4)continue;const m=bor((b.h-y)/KD.y);let a=1e9,c=1e9,d=-1e9,e=-1e9;for(let i=0;i<4;i++){const p=(i&1?b.x1+m:b.x0-m)-y*x.y,q=(i&2?b.y1+m:b.y0-m)-y*z.y,X=(p*z.z-x.z*q)/D,V=(x.x*q-p*z.x)/D;a=Math.min(a,X);d=Math.max(d,X);c=Math.min(c,V);e=Math.max(e,V)}
    const f=(v,p,q,n)=>Math.floor((v-p)/(q-p)*n),i0=Math.max(0,f(a,Q.x0,Q.x1,nx)),i1=Math.min(nx-1,f(d,Q.x0,Q.x1,nx)),j0=Math.max(0,f(c,Q.z0,Q.z1,nz)),j1=Math.min(nz-1,f(e,Q.z0,Q.z1,nz));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)on[j*nx+i]=1}return pinta()}}}
 const lienzo=(s,a,b,M)=>{const q=s.children[0],w=sB.children[0],g0=q.geometry,g1=w.geometry;q.geometry=w.geometry=M.g;R3.setRenderTarget(a);R3.render(s,C0);mB.uniforms.a.value=a.texture;mB.uniforms.e.value.set(1/a.width,1/a.height);R3.setRenderTarget(b);R3.render(sB,C0);q.geometry=g0;w.geometry=g1},MT=mosaico(TBL,0,40,24),MP=PLT&&mosaico(PLT,YP,20,20);
 const toca=(b,Z)=>{for(const z of Z){if(z.z1<b.z0)continue;const m=bor(z.z1-b.z0);if(b.x1+m>z.x0&&b.x0-m<z.x1&&b.y1+m>z.y0&&b.y0-m<z.y1)return true}return false};
 function ventanaK(Z){const t=performance.now();for(const m of L.mv)if(m.r)m.mat();luzCam(KD,ctr,R,ZK,P.tan,.7);U.uC.value.set(...P.kc);U.uG.value.copy(U.uC.value).multiplyScalar(.035);U.uO.value=0;
  if(!Z||Z.length){fondo(ZK,1);R3.setRenderTarget(ZB);R3.render(sR,C0)}
  if(!Z)limpia(vK);else for(const p of PTS){const c=p.userData;let k=c.cs.some(q=>q.k);if(k){c.b=null;if(c.cs.some(q=>q.gk))p.geometry.boundingBox=null}else if(Z.length){if(!c.b)c.b=caja(p);k=toca(c.b,Z)}p.visible=k}
  R3.setRenderTarget(vK);puntos(VK);if(Z)for(const p of PTS)p.visible=true;
  if(!Z?MT.todo():MT.marca(Z))lienzo(sTk,tK0,tK,MT);if(sPk&&(!Z?MP.todo():MP.marca(Z)))lienzo(sPk,pK0,pK,MP);
  L.n++;L.ms=performance.now()-t}
 /* ----- la ambiente, dirección a dirección ----- */
 function pasa(q){const dn=q.d.y<0,col=(g=1)=>{U.uC.value.set(...q.c).multiplyScalar(g);U.uG.value.copy(U.uC.value).multiplyScalar(dn?.16:.05);U.uO.value=q.o*g};luzCam(q.d,ctr,R,ZA,q.t,q.s*6.283);col();fondo(ZA,1);R3.setRenderTarget(vB);puntos(VA);if(dn)return;
  if(L.mv.length)fondo(ZA,10);R3.setRenderTarget(tB);R3.render(sT,C0);if(sP){R3.setRenderTarget(pB);R3.render(sP,C0)}
  if(fase===1)for(const m of L.mv)if(m.r){luzCam(q.d,m.c,m.R,ZA,q.t,q.s*6.283);U.uC.value.setScalar(1/L.eA*(q.c[0]+q.c[1]+q.c[2])/3);U.uG.value.setScalar(0);U.uO.value=0;fondo(ZA,m.l);R3.setRenderTarget(m.t);R3.render(m.s,C0)}}
 const cambia=()=>{let t=vA;vA=vB;vB=t;t=tA;tA=tB;tB=t;t=pA;pA=pB;pB=t},usa=()=>{uL.tVA.value=vA.texture;uL.tVB.value=vB.texture;uL.tTA.value=tA.texture;uL.tTB.value=tB.texture;uL.tPA.value=pA.texture;uL.tPB.value=pB.texture};
 /* ----- piezas que se mueven ----- */
 L.movil=(g,o={})=>{const m=Object.assign({g:g.g||g,r:0},o);L.mv.push(m);return m};L.mueve=()=>{};
 function prepara(){SC.updateMatrixWorld(true);PTS=[];SC.traverse(o=>{if(o.isPoints)PTS.push(o)});let i=0;for(const m of L.mv){m.l=11+Math.min(i,8);if(m.r&&i<MM){m.i=i;const c=(m.x||0),d=(m.z||0),r=m.r;m.t=hf(160,160,THREE.LinearFilter);m.s=plano({x0:-1,x1:1,z0:-1,z1:1},0,VPA,add,'uPh');m.mat=()=>{const e=m.g.matrixWorld.elements,q=m.s.u.uQ.value;q.set(2*r*e[0],2*r*e[8],e[0]*(c-r)+e[8]*(d-r)+e[12],2*r*e[2],2*r*e[10],e[2]*(c-r)+e[10]*(d-r)+e[14],0,0,1);X['uD'+m.i].value.copy(q).invert()};m.mat()}else m.r=0;i++;
   m.g.traverse(o=>{if(o.isMesh){o.userData.mvl=m.l;if(m.sim)o.userData.sim=true}})}
  MALL=[];SC.traverse(o=>{if(o.isMesh&&o.layers.mask&2)MALL.push(o)});for(const o of MALL){if(o.userData.mvl&&!o.userData.sim)o.layers.enable(o.userData.mvl);else o.layers.enable(10)}
  // esfera que abarca todo lo que da sombra, con lo que recorren las piezas que se mueven
  const b=new THREE.Box3(),q=new THREE.Box3();for(const o of MALL){if(o.geometry.boundingBox===null)o.geometry.computeBoundingBox();b.union(q.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))}for(const p of(SCN.luzp?SCN.luzp():[]))b.expandByPoint(p);b.getCenter(ctr);R=b.min.distanceTo(b.max)/2+.004;L.R=R;
  for(const m of L.mv)if(m.r){const c=new THREE.Box3();m.g.traverse(o=>{if(o.isMesh&&o.layers.mask&2)c.union(q.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))});c.expandByPoint(V3(m.g.matrixWorld.elements[12],0,m.g.matrixWorld.elements[14]));m.c=c.getCenter(V3());m.R=c.min.distanceTo(c.max)/2+.004}
  L.eA=A.reduce((s,q)=>s+(q.c[0]+q.c[1]+q.c[2])/3*Math.max(0,q.d.y),0);
  // da: da sombra. Las que no la dan también se vigilan, porque la reciben
  luzCam(KD,ctr,R,ZK,P.tan,.7);KX.copy(U.uX.value);KY.copy(U.uY.value);CAS=[];const S=new Set(MALL),mete=o=>{const c={o,da:S.has(o),sim:!!o.userData.sim,v:seVe(o),g:o.geometry.attributes.position.version,m:new Float32Array(16),k:false,tr:o.userData.cab?10:0,an:o.userData.cab||0};c.b=cajas(c);c.m.set(o.matrixWorld.elements);CAS.push(c);return c};
  for(const p of PTS){p.userData.b=caja(p);p.userData.cs=p.parent.children.filter(o=>o.isMesh&&o.geometry.attributes.vid).map(mete)}{const H=new Set(CAS.map(c=>c.o));for(const o of MALL)if(!H.has(o))mete(o)}}
 function empieza(){kk=0;fase=fin?2:1;BAKE.busy=true;BAKE.want=false;pend=false;SC.updateMatrixWorld(true);entorno(()=>{for(const t of[vB,tB,pB])limpia(t);if(fase===1)for(const m of L.mv)if(m.r)limpia(m.t)})}
 L.todo=()=>{if(!vA)return;L.full=true;pend=true;if(!fin)return;BAKE.want=true;despierta()};
 const despierta=()=>{if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)};
 BAKE.init=()=>{if(L.arregla)L.arregla(X,MM);prepara();const h=Math.ceil(NV/VTW),N=THREE.NearestFilter,I=THREE.LinearFilter;U.uVT.value.set(VTW,h);[vA,vB,vK]=[0,1,2].map(()=>hf(VTW,h,N));const w=SCN.tres||(COARSE?640:832);[tA,tB]=[0,1].map(()=>hf(...dim(TBL,Math.round(w*.75)),I));[tK,tK0]=[0,1].map(()=>hf(...dim(TBL,w),I));const pw=COARSE?384:512;[pA,pB,pK,pK0]=[0,1,2,3].map(()=>PLT?hf(...dim(PLT,pw),I):hf(4,4,I));usa();X.tVK.value=vK.texture;X.tTK.value=tK.texture;X.tPK.value=pK.texture;for(const m of L.mv)if(m.r)X['tD'+m.i].value=m.t.texture;L.full=true;empieza();invalidate()};
 BAKE.request=()=>{if(typeof invalidate==='function')invalidate()};BAKE.N=A.length;
 // un paso por fotograma
 BAKE.step=now=>{if(!vA)return false;_ln=-1e9;SC.updateMatrixWorld();if(L.full){L.full=false;mira();entorno(()=>ventanaK(null))}else{const Z=mira();if(Z)entorno(()=>ventanaK(Z))}
  if(uL.uMx.value>0){const t=Math.min(1,(now-t1)/420);uL.uMx.value=Math.max(.001,t);if(t>=1){cambia();usa();uL.uMx.value=0}return true}
  if(fase===0){if(!pend)return false;if(mode||fly||RUN){despierta();return false}empieza()}
  const n=fase===1?Math.ceil(BAKE.per*1.6):Math.max(2,Math.ceil(BAKE.per*.4));if(fase===2&&(mode||fly||RUN)){despierta();return false}
  entorno(()=>{for(let i=0;i<n&&kk<A.length;i++)pasa(A[kk++])});
  if(fase===1){uL.tVA.value=vB.texture;uL.tTA.value=tB.texture;uL.tPA.value=pB.texture;uL.uNm.value=A.length/kk}
  if(kk>=A.length){BAKE.busy=false;BAKE.done++;if(fase===1){cambia();usa();uL.uNm.value=1;fin=true}else{t1=now;uL.uMx.value=.001}fase=0;if(pend)BAKE.want=true;return true}
  if(fase===2){despierta();return false}return true};
 liveReq=()=>invalidate();{const r0=relayout;relayout=()=>{r0();L.todo()}}
 L.zMat=zMat;L.partes={get CAS(){return CAS},get PTS(){return PTS},fondo,puntos,lienzo,mosaico,MT,MP,entorno,luzCam,VK,ZK,get tK(){return tK},get tK0(){return tK0},sTk};L.ver=()=>({R,ctr,ms:L.ms,n:L.n,N:A.length,cas:CAS.length,pts:PTS.length});L.mira=mira;L.pasoK=Z=>entorno(()=>ventanaK(Z));return L})();
