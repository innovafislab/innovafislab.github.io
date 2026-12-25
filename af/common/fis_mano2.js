/* ================= la mano del alumno ================= */
// Una mano derecha de verdad: la malla, la piel y el relieve (huellas, arrugas de los nudillos, rayas de la palma) son los de «Vitruvian», de dominio público (CC0). Cada práctica trae los puntos de sus posturas (fis_mano2_max.js y los demás), calculados con af/mano_fis: las yemas del pulgar y de los otros dedos tocan la pieza de frente, cada una por su lado, y ceden justo hasta su superficie; las uñas quedan hacia fuera.
// geoMano: sin nada de THREE. sub(V, R): un paso de Catmull-Clark a partir de los puntos V de la malla; da los puntos (P) y las normales (N) de lo que se dibuja. Detrás van las uñas, con el pliegue de piel que las rodea: piezas rígidas, hechas con su curvatura, su grosor y su borde libre (af/mano_fis/unas.py); R: dónde está cada una, su origen y sus tres ejes
const geoMano=(D=>{const bin=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)},
 CV=bin(D.cv,Uint16Array),CU=Float32Array.from(bin(D.cu,Uint16Array),(v,i)=>i&1?1-v/65535:v/65535),QC=bin(D.q,Uint16Array),CF=Float32Array.from(bin(D.f,Uint8Array),v=>v/255),nC=CV.length,nF=QC.length/4,nV=CV.reduce((a,b)=>Math.max(a,b),0)+1,F=Uint16Array.from(QC,c=>CV[c]);
 // aristas: a, b y las dos caras que la comparten (-1: orilla)
 const E=[],em=new Map(),ek=(a,b)=>a<b?a*65536+b:b*65536+a,FE=new Uint16Array(4*nF);for(let f=0;f<nF;f++)for(let j=0;j<4;j++){const a=F[4*f+j],b=F[4*f+(j+1)%4],k=ek(a,b);let e=em.get(k);if(e===undefined){e=E.length;em.set(k,e);E.push([a,b,f,-1])}else E[e][3]=f;FE[4*f+j]=e}
 const nE=E.length,nP=nV+nF+nE,nf=new Uint8Array(nV),ne=new Uint8Array(nV),bo=new Uint8Array(nV);for(const v of F)nf[v]++;for(const [a,b,,g] of E){ne[a]++;ne[b]++;if(g<0){bo[a]++;bo[b]++}}
 // rincones que se dibujan: el punto y su sitio en la imagen de la piel; en una costura, un punto lleva dos
 const RV=[...CV],RU=[...CU],RF_=[...CF],rm=new Map(),I=[],Ib=[],eR=(a,b,e)=>{const k=ek(a,b);let r=rm.get(k);if(r===undefined){r=RV.length;rm.set(k,r);RV.push(nV+nF+e);RU.push((CU[2*a]+CU[2*b])/2,(CU[2*a+1]+CU[2*b+1])/2);for(let i=0;i<4;i++)RF_.push((CF[4*a+i]+CF[4*b+i])/2)}return r};
 for(let f=0;f<nF;f++){const c=[0,1,2,3].map(j=>QC[4*f+j]),m=RV.length;RV.push(nV+f);RU.push(c.reduce((s,q)=>s+CU[2*q],0)/4,c.reduce((s,q)=>s+CU[2*q+1],0)/4);for(let i=0;i<4;i++)RF_.push(c.reduce((s,q)=>s+CF[4*q+i],0)/4);const e=c.map((q,j)=>eR(q,c[(j+1)%4],FE[4*f+j]));for(let j=0;j<4;j++){const p=e[(j+3)%4];I.push(c[j],e[j],m,c[j],m,p)}Ib.push(c[0],c[1],c[2],c[0],c[2],c[3])}
 const nR=RV.length,UC=D.uc,nU=UC[5],UP=Float32Array.from(bin(D.up,Int16Array),v=>v*1e-5),UN=Float32Array.from(bin(D.un,Int8Array),v=>v/127),UI=bin(D.ui,Uint16Array);for(const v of bin(D.uu,Uint16Array))RU.push(v/65535);for(let i=nR;i<nR+nU;i++)RU[2*i+1]=1-RU[2*i+1];for(const v of bin(D.uf,Uint8Array))RF_.push(v/255);for(const i of UI)I.push(nR+i);
 const rv=Uint16Array.from(RV),X=new Float32Array(3*nP),Y=new Float32Array(3*nP),S1=new Float32Array(3*nV),S2=new Float32Array(3*nV),S3=new Float32Array(3*nV),
  cr=(a,b,c,d)=>{const x=X[3*c]-X[3*a],y=X[3*c+1]-X[3*a+1],z=X[3*c+2]-X[3*a+2],u=X[3*d]-X[3*b],v=X[3*d+1]-X[3*b+1],w=X[3*d+2]-X[3*b+2],p=y*w-z*v,q=z*u-x*w,r=x*v-y*u;for(const i of[a,b,c,d]){Y[3*i]+=p;Y[3*i+1]+=q;Y[3*i+2]+=r}};
 function sub(V,R){const P=new Float32Array(3*(nR+nU)),N=new Float32Array(3*(nR+nU));S1.fill(0);S2.fill(0);S3.fill(0);Y.fill(0);
  for(let f=0;f<nF;f++)for(let e=0;e<3;e++){const s=(V[3*F[4*f]+e]+V[3*F[4*f+1]+e]+V[3*F[4*f+2]+e]+V[3*F[4*f+3]+e])/4;X[3*(nV+f)+e]=s;for(let j=0;j<4;j++)S1[3*F[4*f+j]+e]+=s}
  for(let i=0;i<nE;i++){const [a,b,f,g]=E[i];for(let e=0;e<3;e++){const m=(V[3*a+e]+V[3*b+e])/2;S2[3*a+e]+=m;S2[3*b+e]+=m;if(g<0){S3[3*a+e]+=V[3*b+e];S3[3*b+e]+=V[3*a+e];X[3*(nV+nF+i)+e]=m}else X[3*(nV+nF+i)+e]=(2*m+X[3*(nV+f)+e]+X[3*(nV+g)+e])/4}}
  for(let i=0;i<nV;i++)for(let e=0;e<3;e++){const k=3*i+e;if(bo[i])X[k]=(6*V[k]+S3[k])/8;else{const n=nf[i];X[k]=(S1[k]/n+2*S2[k]/ne[i]+(n-3)*V[k])/n}}
  for(let f=0;f<nF;f++)for(let j=0;j<4;j++)cr(F[4*f+j],nV+nF+FE[4*f+j],nV+f,nV+nF+FE[4*f+(j+3)%4]);
  for(let i=0;i<nR;i++){const a=3*rv[i],l=1/(Math.hypot(Y[a],Y[a+1],Y[a+2])||1);for(let e=0;e<3;e++){P[3*i+e]=X[a+e];N[3*i+e]=Y[a+e]*l}}
  for(let f=0;f<5;f++){const r=R[f];for(let i=UC[f];i<UC[f+1];i++){const a=3*i,b=3*(nR+i);let l=0;for(let e=0;e<3;e++){P[b+e]=r[e]+r[3+e]*UP[a]+r[6+e]*UP[a+1]+r[9+e]*UP[a+2];const n=r[3+e]*UN[a]+r[6+e]*UN[a+1]+r[9+e]*UN[a+2];N[b+e]=n;l+=n*n}l=1/(Math.sqrt(l)||1);for(let e=0;e<3;e++)N[b+e]*=l}}
  return {P,N}}
 // VE: por cada punto, otros cuatro alrededor, a unos 2 mm: la luz que entra en la piel sale repartida por ahí
 const nT=nR+nU,pt=i=>i<nR?rv[i]:nP+i-nR,re=new Int32Array(nP+nU).fill(-1),AD=Array.from({length:nP+nU},()=>[]);for(let i=0;i<nT;i++)if(re[pt(i)]<0)re[pt(i)]=i;for(let i=0;i<I.length;i+=3)for(let j=0;j<3;j++){const a=pt(I[i+j]),b=pt(I[i+(j+1)%3]);if(!AD[a].includes(b))AD[a].push(b);if(!AD[b].includes(a))AD[b].push(a)}
 const veci=(P)=>{const VE=new Uint32Array(4*nT),X_=q=>3*re[q],d2=(a,b)=>{const i=X_(a),j=X_(b);return (P[i]-P[j])**2+(P[i+1]-P[j+1])**2+(P[i+2]-P[j+2])**2},ME=new Array(nP+nU);for(let i=0;i<nT;i++){const v=pt(i);let L=ME[v];if(!L){const A=[...AD[v]].sort((a,b)=>d2(b,v)-d2(a,v));L=[];for(let k=0;k<4;k++){const n=A[Math.floor(k*A.length/4)]??v;let m=n,D=0;for(const q of AD[n]||[]){const d=d2(q,v);if(d>D&&!L.includes(q)){D=d;m=q}}L.push(m)}ME[v]=L}for(let k=0;k<4;k++)VE[4*i+k]=re[L[k]]}return VE};
 return {bin,sub,veci,nR:nR+nU,U:Float32Array.from(RU),F:Float32Array.from(RF_),I:Uint32Array.from(I),Ib:Uint32Array.from(Ib)}})(MANO_D);
/* ----- la piel y la manga ----- */
// vMa: cuánto se ve (0 a 1); cada mano lleva el suyo: va, casi a cero, en una casilla de su matriz que siempre vale 0. uPi, el color; uAl, el relieve (0,6 mm de negro a blanco). vF: qué es (0, la piel de la mano; hasta 0,5, el pliegue que rodea una uña, más oscuro cuanto más bajo; 1, la uña), aspereza, cuánta luz deja pasar por lo fina que es y a qué distancia está de la muñeca
const imgM=(s,a,g)=>{const t=new THREE.Texture();if(g)t.format=THREE.LuminanceFormat;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=a;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;if(typeof invalidate==='function')invalidate()};im.src=s;return {value:t}},uPi=imgM(MANO_D.im,2),uAl=imgM(MANO_D.al,4,true);
MF.piel=mat('#ffffff',.42,0,{uv:1,transparent:true,id:'piel',uniforms:{uPi,uAl},vhead:'attribute vec4 aF,aVe;varying vec4 vF,vIs;varying float vMa;\n',vert:'vF=aF;vMa=1.-modelMatrix[0][3]*1e4;'+(HQ?`{vIs=vec4(0.);for(int i=0;i<4;i++){int j=int(aVe[i]+.5);vIs+=.25*texelFetch(tVA,ivec2(j%${VTW},j/${VTW}),0);}}`:'vIs=vec4('+BAKE.E0.map(v=>(v*.62).toFixed(3)).join(',')+',.8);'),head:'uniform sampler2D uPi,uAl;varying float vMa;varying vec4 vF,vIs;\nvec3 pN0;float pU,pR,pG;\n',frag:`{vec3 k=texture2D(uPi,vUU).rgb;k=k*(k*(k*.305306+.682171)+.012523);k=mix(vec3(dot(k,vec3(.30,.55,.15))),k,.92)*vec3(.70,.665,.665);vec3 N0=normal;float un=step(.75,vF.x),pl=step(.15,vF.x),ga=mix(1.,.2778,pl),so=pl*(1.-un)*clamp((.5-vF.x)/.20,0.,1.);
// el relieve, por diferencias en la propia imagen
vec2 tx=vec2(1./2208.,1./1388.),dx=dFdx(vUU),dy=dFdy(vUU);float l=max(0.,.5*log2(max(dot(dx/tx,dx/tx),dot(dy/tx,dy/tx)))-.35);vec2 e=tx*exp2(l);
float h0=textureLod(uAl,vUU,l).r-.5;vec2 g=vec2(textureLod(uAl,vUU+vec2(e.x,0.),l).r-textureLod(uAl,vUU-vec2(e.x,0.),l).r,textureLod(uAl,vUU+vec2(0.,e.y),l).r-textureLod(uAl,vUU-vec2(0.,e.y),l).r)/(2.*e);
h0*=ga;g*=.00054*ga;normal=bumpG(N0,-vViewPosition,dot(g,dx),dot(g,dy));
// los pliegues, más oscuros y rojizos; de muy cerca, el grano de la piel
float su=smoothstep(.06,.46,-h0)*(1.-un);k*=mix(vec3(1.),vec3(.93,.85,.82),su)*(1.+h0*.16*(1.-un));
vec4 m=tz(9.,.2);k*=.965+.07*m.g;k*=mix(vec3(1.),vec3(.42,.27,.24),so*.85);float w=clamp((.00016/gW-.5)/1.5,0.,1.);if(w>0.&&un<.5){vec3 a=grd(70.,.1);normal=incl(normal,a.yz*.000022*w);}
diffuseColor=vec4(k,vMa);pN0=N0;pG=1.-clamp(dot(normalize(vViewPosition),N0),0.,1.);pU=un;pR=mix(.33+.42*vF.y+.08*su,.20+.30*vF.y+.10*(m.g-.5)+.05*(m.r-.5),un);roughnessFactor=pR;
// la luz que entra en la piel sale repartida: el rojo apenas nota las arrugas y el azul, del todo; en las sombras queda más roja, y por lo fino pasa la de detrás
IR=mix(IR,vIs,.62);vec3 a0=alMundo(N0),a1=alMundo(normal),e0=textureLod(tEC,a0,5.5).rgb,e1=textureLod(tEC,a1,5.5).rgb;IR.rgb*=clamp(mix(vec3(1.),(e1+.06)/(e0+.06),vec3(.34,.50,.56)),.45,1.6);
float q=dot(IR.rgb,vec3(.3333))/${((BAKE.E0[0]+BAKE.E0[1]+BAKE.E0[2])/3).toFixed(4)};IR.rgb*=mix(vec3(1.05,.99,.97),vec3(1.),smoothstep(.05,.50,q));
IR.rgb=sqrt(IR.rgb*IR.rgb+vec3(.285,.285,.295)*vec3(.285,.285,.295)*${(((BAKE.E0[0]+BAKE.E0[1]+BAKE.E0[2])/3)**2).toFixed(4)});
IR.rgb+=vF.z*textureLod(tEC,-a0,5.).rgb*vec3(.26,.09,.055);
IR.a=mix(clamp(IR.a,0.,1.),1.,.25);}`,rad:'F0=vec3(mix(.030,.050,pU));radiance=mix(radiance,textureLod(tEC,mix(Rv,alMundo(pN0),.5),4.8).rgb*envMapIntensity,.30*(1.-pU))*mix(.36,.70,pU)*(1.-(1.-pU)*.80*pG*pG*pG);'});
// la manga de una sudadera: puño de canalé, ajustado a la muñeca, y punto liso, que se desvanece antes del codo
MF.tela=mat('#3f4654',.95,0,{uv:1,transparent:true,id:'tela',vhead:'varying float vMa;\n',vert:'vMa=1.-modelMatrix[0][3]*1e4;',head:'varying float vMa;\n',frag:`{float s=vUU.y,w=clamp((.0011/gW-.5)/1.5,0.,1.),w2=clamp((.00042/gW-.5)/1.5,0.,1.),pu=1.-smoothstep(.0716,.0726,s);vec4 m=tz(9.,.2),m2=tz(37.,.6);vec3 c=diffuseColor.rgb*(.90+.12*m.g+.10*m2.r);
float x=vUU.x*mix(150.,92.,pu),q=abs(fract(x*.5)-.5)*2.,ri=mix(1.,smoothstep(.96,.42,q),pu),cx=abs(fract(x)-.5),yy=s/mix(.00105,.00130,pu)+cx*1.5,st=1.-abs(fract(yy)-.5)*2.,bo=smoothstep(.5,.36,cx);
float hh=w*.00052*ri+w2*.00016*st*bo;c*=mix(1.,mix(.60,1.04,ri),pu*mix(.75,1.,w));c*=mix(1.,.80+.26*st*bo,w2);
if(w2>0.){float h=fract(sin(dot(vec2(floor(x),floor(yy)),vec2(12.9898,78.233)))*43758.5453);c*=1.+(h-.5)*.20*w2;}
c*=1.-.45*exp(-pow((s-.0722)/.0007,2.))*w;
normal=bumpN(normal,-vViewPosition,hh);float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.);c*=1.+.70*pow(1.-nv,3.);
diffuseColor=vec4(c,vMa*(1.-smoothstep(.125,.215,s)));}`});
// q: una postura; en ella, w, e, n, la muñeca (m), hacia el codo y hacia el dorso; s: radio de la muñeca a las distancias t, en 48 direcciones
const puno=q=>{const ns=48,nt=q.t.length,B=geoMano.bin(q.s,Uint8Array),W=V3(...q.w),e=V3(...q.e),b=V3(...q.n),a=b.clone().cross(e),n=96,mo=k=>(k%ns+ns)%ns,
  // la tela no se mete en los huecos
  R=q.t.map((_,i)=>{const r=j=>B[i*ns+mo(j)]/4000,x=Array.from({length:ns},(_,j)=>Math.max(...[-2,-1,0,1,2].map(d=>r(j+d)-.00030*d*d)));return x.map((_,j)=>[-1,0,1].reduce((s,d)=>s+x[mo(j+d)],0)/3)}),
  rad=(s,u)=>{let i=0;while(i<nt-2&&s>q.t[i+1])i++;const f=Math.max(0,Math.min(1.0,(s-q.t[i])/(q.t[i+1]-q.t[i]))),k=u*ns,j=Math.floor(k),g=k-j,v=i=>R[i][mo(j)]*(1-g)+R[i][mo(j+1)]*g;return v(i)*(1-f)+v(i+1)*f+Math.max(0,s-q.t[nt-1])*.07},
  S=[[.0400,.0002],[.0300,.0002],[.0210,.0002],[.0165,.0003],[.0149,.0007],[.0141,.0015],[.0143,.0023],[.0153,.0029],[.0170,.0031]];
 for(let i=0;i<=14;i++)S.push([.0195+.0036*i,.0031-.0002*Math.sin(i/14*Math.PI)]);S.push([.0716,.0028],[.0724,.0026],[.0732,.0031],[.0742,.0048],[.0756,.0068],[.0776,.0088],[.0804,.0106],[.0842,.0122],[.0890,.0134]);for(let i=1;i<=17;i++)S.push([.0890+.150*Math.pow(i/17,1.15),.0134+.0050*i/17]);
 const pl=(x,p)=>Math.pow(1-Math.abs(Math.sin(x)),p),P=[],U=[],I=[];
 for(const [s,d] of S)for(let j=0;j<=n;j++){const u=j/n,t=u*2*Math.PI,c=sst(.0732,.0860,s),g=sst(.090,.130,s),z=s*62;
  let h=.0005*Math.sin(3*t+1)*sst(.03,.05,s);h+=c*(1-.55*g)*(.0010*Math.sin(11*t+.8*Math.sin(3*t))+.0008*Math.sin(17*t+1.7+Math.sin(2*t)));h+=g*(.0046*pl(t+z*.55+.4*Math.sin(2*t),1.7)+.0036*pl(-t*1.5+z*.45+1.9,1.9)+.0026*pl(t*2+z*.8+.4*Math.sin(3*t+1),2.2)-.0030);
  const r=rad(s,u)+d+h,x=r*Math.cos(t),y=r*Math.sin(t);P.push(W.x+e.x*s+a.x*x+b.x*y,W.y+e.y*s+a.y*x+b.y*y,W.z+e.z*s+a.z*x+b.z*y);U.push(u,s)}
 const m=n+1;for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const u=i*m+j,v=u+1,w=u+m,x=w+1;I.push(u,v,w,v,x,w)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const N=g.attributes.normal.array;for(let i=0;i<S.length;i++)for(let k=0;k<3;k++){const u=3*i*m+k,v=3*(i*m+n)+k,z=(N[u]+N[v])/2;N[u]=N[v]=z}
 const o=geo(P,[...N],I,U);o.userData.rj=[[0,S.length,m,1]];return o};
/* ----- la mano en la escena ----- */
// q: las posturas sobre una pieza: ce, cerrada; ab, abierta; ga y gb, los dedos rodados con ella hacia un lado y hacia el otro. El origen es el centro de la pieza; x, su eje. iz: la mano izquierda, que es la derecha en un espejo.
// ejes(a, b): hacia dónde van el eje de la pieza y, de la muñeca al codo, el antebrazo; pon(p, k, v, s): el centro de la pieza, cuánto están cerrados los dedos (0 a 1), cuánto se ve la mano y cuánto han rodado los dedos con la pieza (−1 a 1; con s creciente, gira en sentido positivo alrededor de a)
function mano(par,q,iz){const g=new THREE.Group();(par||SC).add(g);g.visible=false;g.userData.noFit=g.userData.noFis=true;const M=geoMano,B=new Body(g),
  esp=A=>{if(iz){A=Float32Array.from(A);for(let i=0;i<A.length;i+=3)A[i]=-A[i]}return A},vol=I=>{if(iz){I=Uint32Array.from(I);for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}}return I};
 // cada postura, ya suavizada, y lo que se aparta de la cerrada
 const V=Float32Array.from(M.bin(q.ce,Int16Array),v=>v*1e-5),mv=q.mv?M.bin(q.mv,Uint16Array):[],pos=k=>{const A=V.slice(),d=M.bin(q[k],Int16Array);mv.forEach((i,j)=>{for(let e=0;e<3;e++)A[3*i+e]=d[3*j+e]*1e-5});const o=M.sub(A,q.u[k]);return [esp(o.P),esp(o.N)]},C=(o=>[esp(o.P),esp(o.N)])(M.sub(V,q.u.ce)),
  res=(a,b)=>a.map((x,i)=>x.map((v,j)=>v-b[i][j])),dA=q.ab?res(pos('ab'),C):null,[dB,dC]=q.ga?(a=>(b=>[[0,1].map(i=>a[i].map((v,j)=>(b[i][j]-v)/2)),[0,1].map(i=>a[i].map((v,j)=>(b[i][j]+v)/2-C[i][j]))])(pos('gb')))(pos('ga')):[],
  mu=[];for(let i=0;i<M.nR;i++)if([dA,dB,dC].some(d=>d&&d.some(x=>Math.abs(x[3*i])+Math.abs(x[3*i+1])+Math.abs(x[3*i+2])>1e-6)))mu.push(3*i,3*i+1,3*i+2);
 const G=geo(C[0],C[1],vol(M.I),M.U),Ib=vol(M.Ib);G.userData.lo=[Ib,Ib,Ib,Ib];let GP=puno(q);if(iz){const a=GP.attributes,rj=GP.userData.rj;GP=geo(esp(a.position.array),esp(a.normal.array),vol(GP.index.array),a.uv.array);GP.userData.rj=rj.map(r=>[r[0],r[1],r[2],-r[3]])}
 B.add(G,MF.piel).add(GP,MF.tela).done();const me=B.casters[0];me.geometry.setAttribute('aF',new THREE.BufferAttribute(M.F,4));{const V=me.geometry.attributes.vid.array,E=M.VE||(M.VE=M.veci(C[0])),Q=new Float32Array(E.length);for(let i=0;i<E.length;i++)Q[i]=V[E[i]];me.geometry.setAttribute('aVe',new THREE.BufferAttribute(Q,4))}const z0=new THREE.MeshBasicMaterial({colorWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:.6,polygonOffsetUnits:2});
 // lo último que se dibuja, y antes solo su profundidad: así, a medio aparecer, no se ven unos dedos a través de otros y detrás de la manga que se desvanece está todo
 let al=0;for(const e of B.casters){const z=new THREE.Mesh(e.geometry,z0),f=e.onBeforeRender;z.renderOrder=1020;z.onBeforeRender=e.onBeforeRender=function(r,s,c){f.call(this,r,s,c);this.matrixWorld.elements[3]=al*1e-4};z.raycast=e.raycast=()=>{};z.matrixAutoUpdate=true;e.renderOrder=1021;g.add(z)}g.renderOrder=B.g.renderOrder=900; // (el grupo de la mesa lleva 810)
 const base=(a,b)=>{const x=a.clone().normalize(),z=x.clone().cross(b).normalize();return new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z)};let kk=1,ss=0;
 const dedos=(k,s=0)=>{if(!mu.length||Math.abs(k-kk)<1e-4&&Math.abs(s-ss)<1e-3)return;kk=k;ss=s;const A=me.geometry.attributes,a=1-k,s2=s*s;[A.position.array,A.normal.array].forEach((T,i)=>{const c=C[i],x=dA?dA[i]:c,y=dB?dB[i]:c,z=dC?dC[i]:c,ka=dA?a:0,kb=dB?s:0,kc=dC?s2:0;for(const j of mu)T[j]=c[j]+ka*x[j]+kb*y[j]+kc*z[j]});A.position.needsUpdate=A.normal.needsUpdate=true;B.L.N.set(A.normal.array,3*me.userData.v0);B.L.box=null;B.deforma(me);if(B.D)B.D.r.geometry.attributes.normal.needsUpdate=true};
 return {g,B,q,dedos,ejes(a,b){g.quaternion.setFromRotationMatrix(base(iz?a.clone().negate():a,b));return this},pon(p,k,v,s){const n=v>.004;g.visible=n;if(!n)return;al=v>.996?0:1-v;dedos(k,s);g.position.copy(p)}}}
/* ----- lo que hace la mano ----- */
// guion(M, D, pos, dir): lleva la mano M. pos(): dónde está ahora la pieza; dir: por dónde llega y se va. D.mn, su estado: [fase, cuánto se ve, cuánto cierra los dedos, a qué distancia de la pieza está, dónde (x, y, z), lo que le falta para llegar a ella (x, y, z)]; fase 0, no está; 1, coge la pieza y va con ella; 2, la ha soltado y se va.
// coge(ya): aparece y cierra los dedos (ya: con ellos cerrados, para parar algo que se mueve); cogida: ya la tiene; suelta(): abre los dedos y se va; paso(dt): avanza y dice si aún se mueve
const MN0=[0,0,0,.055,0,0,0,0,0,0],guion=(M,D,pos,dir)=>{const v=dir.clone().normalize(),p=V3(),ha=(a,b,d)=>a<b?Math.min(b,a+d):Math.max(b,a-d);D.mn=MN0.slice();
 return {coge(ya){const m=D.mn;if(m[0]===1)return;if(m[1]<.02){m[2]=ya?1:0;m[3]=ya?0:MN0[3];m[7]=m[8]=m[9]=0}else{const q=pos();m[7]=m[4]-q.x;m[8]=m[5]-q.y;m[9]=m[6]-q.z}m[0]=1},
 suelta(){if(D.mn[0]===1)D.mn[0]=2},fuera(){D.mn=MN0.slice()},get cogida(){const m=D.mn;return m[0]===1&&m[2]>=1&&m[3]<=0},
 paso(dt){const m=D.mn;if(!m[0])return false;if(m[0]===1){m[1]=ha(m[1],1,dt/.15);m[3]=Math.max(0,m[3]-(.040+10*m[3])*dt);if(m[3]<.012)m[2]=ha(m[2],1,dt/.12);const k=Math.exp(-16*dt),q=pos();for(let i=0;i<3;i++){m[7+i]*=k;m[4+i]=q.getComponent(i)+m[7+i]}}
  else{m[2]=ha(m[2],0,dt/.10);if(m[2]<.55)m[3]+=(.06+5*m[3])*dt;if(m[3]>.022)m[1]=ha(m[1],0,dt/.24);if(m[1]<=0)D.mn=MN0.slice()}return true},
 pon(){const m=D.mn;M.pon(p.set(m[4],m[5],m[6]).addScaledVector(v,m[3]),m[2],m[1])}}};
