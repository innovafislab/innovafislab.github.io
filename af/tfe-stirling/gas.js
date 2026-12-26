/* ================= el aire, a la vista ================= */
// No es un dibujo del aire: es un cálculo. El aire encerrado se reparte en cinco recintos (extremo caliente, hueco que rodea al desplazador, extremo frío, conducto y cilindro del émbolo). Lo que se mueven las piezas y lo que el aire se dilata o se encoge fijan cuánto pasa de uno a otro. Cada trozo de aire lleva consigo su temperatura, y solo la cambia por contacto con las paredes y, un poco, al comprimirse. Por eso al extremo caliente llega templado y se va calentando allí, desde el vidrio hacia dentro, y al frío llega todavía caliente y lo pierde enseguida. Con las temperaturas del motor, la presión sube y baja como en el osciloscopio y el ciclo sale del mismo orden, unas décimas de julio
// En los dos extremos y en el cilindro, la temperatura va en una malla: x, a lo largo, de 0 (la pieza que se mueve) a 1 (el fondo fijo); m, el cuadrado del radio, de 0 (el eje) a 1 (la pared). Con esas dos coordenadas todas las celdas tienen el mismo volumen
// Medidas (m), respecto de (AX, AY, ZC): GRT, GRD: radios del tubo y del desplazador; GXA: la brida; GXC, GLC: principio y largo del fondo redondo del tubo; GLF: largo del extremo redondo del desplazador; GYA, GRW: fondo y radio del cilindro
const GRT=.0153,GRD=RDS,GXA=.0450,GXC=.1440,GLC=.0182,GLF=.0130,GYA=HB+.0153,GRW=.0124,GYK=[HB+.0150,AY-.0205],GRK=.0027,GAX=GRT*GRT*Math.PI;
// k: lo deprisa que toma o cede calor (1/s): [en el eje, de más junto a la pared, grueso de esa capa, de más junto al fondo, grueso]
const GKH=[30,125,.18,130,.18],GKC=[110,110,.22,260,.18],GKG=62,GKK=60,GKW=45,GGA=1.4;
class Recinto{constructor(nx,nm,s0,s1,T){Object.assign(this,{nx,nm,s0,s1,V:1e-6,q0:0,q1:0,A:0,T:new Float64Array(nx*nm).fill(T),U:new Float64Array(nx*nm),K:null})}
 // por dónde entra o sale el aire en cada tapa: s>0, por una corona junto a la pared, desde m=s; s<0, por el centro, hasta m=−s; 0, tapa cerrada
 S(s,m){return !s?0:s<0?Math.min(1,-m/s):m>s?(m-s)/(1-s):0}
 G(s,m){return !s?0:s<0?m<-s?-1/s:0:m>s?1/(1-s):0}
 // velocidad en (x, m): lo que entra por x=0 (q0), lo que sale por x=1 (q1) y un remolino (A), que baja por la pared y vuelve por el eje
 vel(x,m,o,q0=this.q0,q1=this.q1){const {V,A,s0,s1}=this,p=Math.PI*x;o[0]=(q0*(1-x)*this.G(s0,m)+q1*x*this.G(s1,m))/V+4*A*Math.sin(p)*(2*m-1);o[1]=(q0*this.S(s0,m)-q1*this.S(s1,m)-(q0-q1)*m)/V+4*A*Math.PI*Math.cos(p)*m*(1-m);return o}
 en(x,m){const {nx,nm,T}=this,a=cl(x*nx-.5,0,nx-1),b=cl(m*nm-.5,0,nm-1),i=Math.min(nx-2,a|0),j=Math.min(nm-2,b|0),f=a-i,g=b-j,k=i*nm+j;return (T[k]*(1-g)+T[k+1]*g)*(1-f)+(T[k+nm]*(1-g)+T[k+nm+1]*g)*f}
 // la boca de la tapa x=0 (f=0) o x=1 (f=1): temperatura media del aire que hay en ella
 boca(f){const {nx,nm,T}=this,s=f?this.s1:this.s0,i=f?nx-1:0;let a=0,n=0;for(let j=0;j<nm;j++)if(this.G(s,(j+.5)/nm)>0){a+=T[i*nm+j];n++}return a/n}
 // T0, T1: temperatura del aire que entra por cada tapa. d: cuánto se mezcla
 lleva(dt,T0,T1,d){const {nx,nm,T,U}=this,v=_gv;for(let i=0;i<nx;i++)for(let j=0;j<nm;j++){const x=(i+.5)/nx,m=(j+.5)/nm;this.vel(x,m,v);this.vel(cl(x-v[0]*dt/2,0,1),cl(m-v[1]*dt/2,0,1),v);const a=x-v[0]*dt,b=cl(m-v[1]*dt,0,1),p=a*nx*2,q=(1-a)*nx*2;let T_=this.en(a,b);if(p<1&&v[0]>0&&this.G(this.s0,m)>0)T_=T0+(T_-T0)*Math.max(0,p);else if(q<1&&v[0]<0&&this.G(this.s1,m)>0)T_=T1+(T_-T1)*Math.max(0,q);U[i*nm+j]=T_}
  const a=d*dt*nx*nx,b=1.5*d*dt*nm*nm;for(let i=0;i<nx;i++)for(let j=0;j<nm;j++){const k=i*nm+j,c=U[k];T[k]=c+a*((i?U[k-nm]:c)+(i<nx-1?U[k+nm]:c)-2*c)+b*((j?U[k-1]:c)+(j<nm-1?U[k+1]:c)-2*c)}}
 pared(k){this.K=new Float64Array(this.nx*this.nm);for(let i=0;i<this.nx;i++)for(let j=0;j<this.nm;j++){const x=(i+.5)/this.nx,m=(j+.5)/this.nm;this.K[i*this.nm+j]=k.length?k[0]+k[1]*Math.exp((m-1)/k[2])+k[3]*Math.exp((x-1)/k[4]):k}return this}
 // lo que se dilata por segundo con el calor que recibe
 dilata(Tw){const {T,K}=this;let b=0;for(let i=0;i<T.length;i++)b+=K[i]*(Tw/T[i]-1);return b*this.V/T.length}
 calor(Tw,dt,a){const {T,K}=this;for(let i=0;i<T.length;i++)T[i]=cl(T[i]*a+(Tw-T[i])*(1-Math.exp(-K[i]*dt)),200,1500)}
 masa(){const T=this.T;let s=0;for(let i=0;i<T.length;i++)s+=1/T[i];return s*this.V/T.length}}
const _gv=[0,0],GH=new Recinto(20,8,.72,0,600).pared(GKH),GC=new Recinto(14,8,.70,.80,340).pared(GKC),GW=new Recinto(10,6,0,-.34,345).pared(GKW),GG={n:22,T:new Float64Array(22),U:new Float64Array(22),Q:new Float64Array(23),V:Math.PI*(GRT*GRT-GRD*GRD)*(LDS-GLF)},GK={n:8,T:new Float64Array(8),U:new Float64Array(8),Q:new Float64Array(9),V:1.3e-6};
// Th, Tc: temperatura de los dos focos; t: giro hasta el que se ha calculado; x, y: dónde se dibujan el desplazador y el émbolo; nue: hay que volver a repartir las motas
const GAS={Th:684,Tc:327,al:0,t:0,x:0,y:0,ya:false,nue:true};
// volúmenes con el volante en t
const gasV=(t,o)=>{const q=mec(t),xl=q.xd-AX;o.xl=xl;o.yb=q.yp-.0080;o.h=GAX*(GXC+GLC*2/3-xl-LDS+GLF-GLF*2/3*(GRD/GRT)**2);o.c=GAX*(xl-GXA);o.w=Math.PI*GRW*GRW*Math.max(.0002,o.yb-GYA);return o},_ga=gasV(0,{}),_gb=gasV(0,{});
const gLin=(A,u)=>{const n=A.length,a=cl(u*n-.5,0,n-1),i=Math.min(n-2,a|0);return A[i]+(A[i+1]-A[i])*(a-i)},
 // lo mismo, con aire que puede entrar por los dos lados: a, el de u=0; b, el de u=1
 gCor=(A,u,a,b)=>{const p=2*u*A.length,q=2*(1-u)*A.length;return p<1?a+(A[0]-a)*Math.max(0,p):q<1?b+(A[A.length-1]-b)*Math.max(0,q):gLin(A,u)},
 // temperatura de las paredes del hueco: de la del foco caliente a la del frío
 gTg=i=>GAS.Th-(GAS.Th-GAS.Tc)*(i+.5)/GG.n;
// un paso de dt segundos del motor, mientras el volante gira de t0 a t1
function gasPaso(t0,t1,dt){const a=gasV(t0,_ga),b=gasV(t1,_gb),{Th,Tc}=GAS,dh=(b.h-a.h)/dt,dc=(b.c-a.c)/dt,dw=(b.w-a.w)/dt;GH.V=(a.h+b.h)/2;GC.V=(a.c+b.c)/2;GW.V=(a.w+b.w)/2;
 let B=GH.dilata(Th),C=GC.dilata(Tc-6),W=GW.dilata(Tc+6),S=0;const eg=GKG*GG.V/GG.n,ek=GKK*GK.V/GK.n;for(let i=0;i<GG.n;i++)S+=eg*(gTg(i)/GG.T[i]-1);for(let i=0;i<GK.n;i++)S+=ek*(Tc/GK.T[i]-1);
 // la presión sube o baja a la vez en todas partes: al es (dp/dt)/γp. De ahí salen los caudales
 const V=GH.V+GC.V+GW.V+GG.V+GK.V,al=GAS.al=(B+C+W+S-dh-dc-dw)/V,Q=GG.Q,R=GK.Q;Q[0]=dh+al*GH.V-B;for(let i=0;i<GG.n;i++)Q[i+1]=Q[i]+al*GG.V/GG.n-eg*(gTg(i)/GG.T[i]-1);
 R[0]=-Q[GG.n]-(dc+al*GC.V-C);for(let i=0;i<GK.n;i++)R[i+1]=R[i]-al*GK.V/GK.n+ek*(Tc/GK.T[i]-1);
 GH.q0=Q[0];GC.q0=-Q[GG.n];GC.q1=R[0];GW.q1=-R[GK.n];for(const c of[GH,GC])c.A+=(Math.max(0,c.q0)/c.V-c.A)*Math.min(1,dt/.006);
 const h0=GH.boca(0),c0=GC.boca(0),c1=GC.boca(1),w1=GW.boca(1);GH.lleva(dt,GG.T[0],0,2);GC.lleva(dt,GG.T[GG.n-1],GK.T[0],3);GW.lleva(dt,0,GK.T[GK.n-1],3);
 const ad=1+(GGA-1)*al*dt;for(let i=0;i<GG.n;i++)GG.U[i]=gCor(GG.T,(i+.5)/GG.n+(Q[i]+Q[i+1])/2/GG.V*dt,h0,c0);for(let i=0;i<GK.n;i++)GK.U[i]=gCor(GK.T,(i+.5)/GK.n-(R[i]+R[i+1])/2/GK.V*dt,c1,w1);
 const fg=1-Math.exp(-GKG*dt),fk=1-Math.exp(-GKK*dt);for(let i=0;i<GG.n;i++)GG.T[i]=GG.U[i]*ad+(gTg(i)-GG.U[i])*fg;for(let i=0;i<GK.n;i++)GK.T[i]=GK.U[i]*ad+(Tc-GK.U[i])*fk;GH.calor(Th,dt,ad);GC.calor(Tc-6,dt,ad);GW.calor(Tc+6,dt,ad)}
const gasM=()=>{let g=0,k=0;for(const T of GG.T)g+=1/T;for(const T of GK.T)k+=1/T;return [GH.masa(),g*GG.V/GG.n,GC.masa(),k*GK.V/GK.n,GW.masa()]};
/* ----- las motas: cada una es un puñado de aire. Van donde las lleva la corriente, con el color de la temperatura del aire que tienen alrededor, y se agitan más cuanto más caliente está ----- */
// R: recinto (0, extremo caliente; 1, hueco; 2, extremo frío; 3, conducto; 4, cilindro); X: a lo largo; M: cuadrado del radio, o parte del grosor; F: ángulo; W: fase de su agitación; O: orden en el que aparecen al acercarse; Q: recinto en el que estaba en la imagen anterior; d: lo que le falta para llegar a su sitio
const GN=1500,GP=(()=>{const f=()=>new Float32Array(GN),r=new Uint8Array(GN);return {R:r,X:f(),M:f(),F:f(),W:f(),V:f(),O:f(),pos:new Float32Array(3*GN),t:f(),a:f(),Q:new Uint8Array(GN).fill(9),d:new Float32Array(3*GN)}})();
// se reparten según la masa de aire que hay en cada sitio
function gasSiembra(){const m=gasM(),S=m.reduce((a,b)=>a+b),q=[0];m.forEach((v,i)=>q.push(q[i]+v/S));for(let i=0;i<GN;i++){const u=(i+rnd())/GN;let r=0;while(r<4&&u>q[r+1])r++;GP.R[i]=r;GP.X[i]=rnd();GP.M[i]=rnd();GP.F[i]=DPI*rnd();GP.W[i]=DPI*rnd();GP.V[i]=.75+.5*rnd();GP.O[i]=rnd();GP.Q[i]=9}}
// dt: tiempo del motor; ds: tiempo de la pantalla
function gasMotas(dt,ds){const {R,X,M,F,W,V}=GP,v=_gv,m=gasM(),S=m.reduce((a,b)=>a+b),n=[0,0,0,0,0];for(let i=0;i<GN;i++)n[R[i]]++;
 // con los pasos se irían acumulando errores: si en un recinto hay más motas de las que le tocan, salen un poco más deprisa
 const kh=.35*(n[0]/GN-m[0]/S)*(GH.V+GC.V+GW.V)/.010,kw=.35*(n[4]/GN-m[4]/S)*(GH.V+GC.V+GW.V)/.010,q0=GH.q0-kh,qc=GC.q0+kh,qk=GC.q1-kw,qw=GW.q1+kw,L=[GH.V/GAX,LDS-GLF,GC.V/GAX,.070,Math.max(.0006,GW.V/(Math.PI*GRW*GRW))],b=Math.sqrt(ds)*.0030;
 for(let i=0;i<GN;i++){let r=R[i],x=X[i],z=M[i];const c=r===0?GH:r===2?GC:r===4?GW:null;
  if(c){r===0?c.vel(x,z,v,q0,0):r===2?c.vel(x,z,v,qc,qk):c.vel(x,z,v,0,qw);x+=v[0]*dt;z+=v[1]*dt;
   // vaivén al azar, para que se mezclen
   x+=(rnd()+rnd()-1)*b/L[r]*1.7;const s=Math.abs(Math.sqrt(Math.max(0,z))+(rnd()+rnd()-1)*b/(r===4?GRW:GRT)*1.7);z=s*s;if(z>1)z=Math.max(0,2-z);F[i]+=(rnd()+rnd()-1)*b/Math.max(.003,s*GRT)*1.7;
   if(x<0){if(r===4||(r===0?q0:qc)>=0||z<.7)x=-x;else{x=r?1-1e-3:1e-3;R[i]=1;z=rnd()}}
   else if(x>1){if(r===0||(r===2?qk:qw)<=0||r===2&&z<.7)x=2-x;else{x=r===2?1e-3:1-1e-3;R[i]=3;z=rnd()}}}
  else if(r===1){const k=x*GG.n;x-=(GG.Q[Math.min(GG.n,k|0)]-kh)/GG.V*dt;if(x<0){R[i]=0;x=rnd()*.02;z=.84+.15*rnd()}else if(x>1){R[i]=2;x=rnd()*.02;z=.84+.15*rnd()}}
  else{const k=x*GK.n;x+=(GK.Q[Math.min(GK.n,k|0)]-kw)/GK.V*dt;if(x<0){R[i]=2;x=1-rnd()*.03;z=.82+.17*rnd()}else if(x>1){R[i]=4;x=1-rnd()*.03;z=.30*rnd()}}
  X[i]=cl(x,0,1);M[i]=cl(z,0,1)}}
// de 0 a 1: de la temperatura del foco frío a la del caliente. El color solo depende de esto
const gTh=T=>cl((T-318)/(Math.max(660,.965*GAS.Th)-318),0,1);
// dónde se dibuja cada una, y de qué color. Al pasar de un recinto a otro, llega a su sitio poco a poco
function gasPos(ds){const {R,X,M,F,W,V,Q,d,pos,t,a}=GP,v=_gb,xr=v.xl+LDS,xf=xr-GLF,de=Math.exp(-ds/.09);for(let i=0;i<GN;i++){const r=R[i],x=X[i],m=M[i],j=3*i,o0=pos[j],o1=pos[j+1],o2=pos[j+2];let T,px=0,s,al=1;
  if(r===0)T=GH.en(x,m);else if(r===1)T=gLin(GG.T,x);else if(r===2)T=GC.en(x,m);else if(r===3)T=gLin(GK.T,x);else T=GW.en(x,m);const u=gTh(T);
  // agitación: más rápida y más amplia en el aire caliente
  W[i]+=ds*(6+15*u)*V[i];const J=.00034*(1+.7*u),w=W[i],jx=J*Math.sin(w),jr=J*Math.sin(1.31*w+F[i]),jf=J*Math.cos(.83*w);
  if(r===0){s=Math.sqrt(m)*GRT*.955;const q=s*s,x0=xf+GLF*Math.sqrt(Math.max(0,1-q/(GRD*GRD))),x1=GXC+GLC*Math.sqrt(Math.max(0,1-q/(GRT*GRT)));px=x0+.0007+x*Math.max(0,x1-x0-.0014)}
  else if(r===1){s=(GRD+GRT)/2+(m-.5)*.0003;px=xf-x*(LDS-GLF)}
  else if(r===2){s=Math.sqrt(m)*GRT*.955;px=v.xl-.0006-x*Math.max(0,v.xl-GXA-.0008)}
  if(r<3){const f=F[i]+jf/Math.max(.004,s);s=r===1?s:Math.min(s+jr,GRT*.965);pos[j]=px+jx;pos[j+1]=s*Math.cos(f);pos[j+2]=s*Math.sin(f)}
  else if(r===3){const y=(x-.30)/.66;s=Math.sqrt(m)*.0019;al=y>0&&y<1?1:0;pos[j]=.0240+s*Math.cos(F[i])+jr*.5;pos[j+1]=GYK[1]-AY-y*(GYK[1]-GYK[0])+jx;pos[j+2]=s*Math.sin(F[i])}
  else{s=Math.min(Math.sqrt(m)*GRW*.95+jr,GRW*.955);const f=F[i]+jf/Math.max(.004,s),e=v.yb-GYA;al=e>.0011?1:0;pos[j]=s*Math.cos(f);pos[j+1]=GYA-AY+.0006+(1-x)*Math.max(0,e-.0012)+jx;pos[j+2]=s*Math.sin(f)}
  // entre el tubo y el conducto, y entre el conducto y el cilindro, pasa por dentro de la pieza de metal: ahí no se ve
  const c=Q[i];if(c!==r){if(c<3&&r<3){d[j]=o0-pos[j];d[j+1]=o1-pos[j+1];d[j+2]=o2-pos[j+2]}else d[j]=d[j+1]=d[j+2]=0;Q[i]=r}else{d[j]*=de;d[j+1]*=de;d[j+2]*=de}pos[j]+=d[j];pos[j+1]+=d[j+1];pos[j+2]+=d[j+2];t[i]=u;a[i]=al}}
/* ----- cómo se ve ----- */
// Las temperaturas de los cinco recintos, en una sola imagen de 24×36 puntos. gUV(x0, y0, nx, nm): dónde está cada malla. q: cuánto se acerca en cada imagen al valor del momento; con el motor a su velocidad, poco, y lo que se ve es la media de la vuelta
const GTX=(()=>{const w=24,h=36,d=new Uint8Array(4*w*h),f=new Float32Array(w*h),t=new THREE.DataTexture(d,w,h,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;return {w,h,d,f,t}})(),GSI=[[0,0,20,8],[0,18,22,1],[0,9,14,8],[0,21,8,1],[0,24,10,6]];
function gasTex(q){const {w,d,f,t}=GTX,pon=(x,y,T)=>{const k=y*w+x;f[k]+=(gTh(T)-f[k])*q;d[4*k]=f[k]*255;d[4*k+3]=255};for(const [k,c] of[[0,GH],[2,GC],[4,GW]]){const [x0,y0,nx,nm]=GSI[k];for(let i=0;i<nx;i++)for(let j=0;j<nm;j++)pon(x0+i,y0+j,c.T[i*nm+j])}for(const [k,c] of[[1,GG],[3,GK]])for(let i=0;i<c.n;i++)for(const y of[0,1])pon(i,GSI[k][1]+y,c.T[i]);t.needsUpdate=true}
const GSL=`uniform sampler2D tG,tN;uniform float uA,uT,uSg,uK;
// del azul del aire frío al naranja del caliente, pasando por el violeta
vec3 ram(float t){vec3 c=mix(vec3(.13,.40,.86),vec3(.36,.36,.82),smoothstep(0.,.22,t));c=mix(c,vec3(.60,.30,.70),smoothstep(.18,.44,t));c=mix(c,vec3(.86,.27,.42),smoothstep(.40,.64,t));c=mix(c,vec3(.97,.38,.16),smoothstep(.60,.82,t));return mix(c,vec3(1.,.60,.16),smoothstep(.80,1.,t));}
vec2 gUV(vec4 q,vec2 u){return (q.xy+.5+clamp(u*q.zw-.5,vec2(0.),q.zw-1.))/vec2(${GTX.w}.,${GTX.h}.);}`,
 gQ=k=>'vec4('+GSI[k].map(v=>v.toFixed(1)).join(',')+')';
const GSV='varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
// el aire del tubo: la mirada lo cruza desde que entra en el vidrio hasta que sale, descontando el desplazador; en cada tramo se toman cinco puntos
const GMT=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{tG:{value:GTX.t},tN:{value:NOISE},uA:{value:0},uT:{value:0},uSg:{value:22},uK:{value:1},uO:{value:V3()},uX:{value:new THREE.Vector2()}},vertexShader:GSV,fragmentShader:'varying vec3 vP;uniform vec3 uO;uniform vec2 uX;'+GSL+`
const float RT=${GRT.toFixed(5)},RD=${GRD.toFixed(5)},XA=${GXA.toFixed(5)},XC=${GXC.toFixed(5)},LC=${GLC.toFixed(5)},LF=${GLF.toFixed(5)};
// corte con un extremo redondo: s=-1, al entrar; 1, al salir; -1., no lo toca
float cap(vec3 o,vec3 d,float c,float l,float r,float s){vec3 p=vec3((o.x-c)/l,o.yz/r),q=vec3(d.x/l,d.yz/r);float A=dot(q,q),B=dot(p,q),h=B*B-A*(dot(p,p)-1.);return h<0.?-1.:(-B+s*sqrt(h))/A;}
vec4 S=vec4(0.);
void tramo(vec3 o,vec3 d,float a,float b){float l=(b-a)*.2;if(l<=0.)return;float xf=uX.y-LF;for(int i=0;i<5;i++){vec3 p=o+d*(a+l*(float(i)+.5));float m=min(dot(p.yz,p.yz)/(RT*RT),1.),x0=xf+LF*sqrt(max(0.,1.-m*RT*RT/(RD*RD))),x1=XC+LC*sqrt(1.-m),k=1.;vec2 u,g;
  if(p.x>x0){float x=(p.x-x0)/max(x1-x0,1e-4);u=gUV(${gQ(0)},vec2(x,m));g=vec2(x*.16+.1,0.);}else if(p.x<uX.x){float x=(uX.x-p.x)/max(uX.x-XA,1e-4);u=gUV(${gQ(2)},vec2(x,m));g=vec2(.7-x*.16,.31);}else{u=gUV(${gQ(1)},vec2((xf-p.x)/(xf-uX.x),.5));g=vec2(p.x*7.,.6);k=7.5;}
  float t=texture2D(tG,u).r,n=texture2D(tN,g+vec2(uT*.013,dot(p.yz,vec2(5.1,3.7))+uT*.021)).r,e=1.-exp(-l*uSg*uK*k*(1.12-.22*t)*(.62+.76*n));S.rgb+=(1.-S.a)*e*ram(t);S.a+=(1.-S.a)*e;}}
void main(){vec3 o=uO,d=vP-uO;float t0=length(d);d/=t0;float a=max(dot(d.yz,d.yz),1e-7),b=dot(o.yz,d.yz),c=dot(o.yz,o.yz),t1=(-b+sqrt(max(b*b-a*(c-RT*RT),0.)))/a,xf=uX.y-LF;
 if(o.x+d.x*t1>XC)t1=cap(o,d,XC,LC,RT,1.);if(d.x<0.)t1=min(t1,(XA-o.x)/d.x);if(t1<=t0)discard;
 float s0=1e3,s1=1e3,h=b*b-a*(c-RD*RD);if(h>0.){h=sqrt(h);s0=(-b-h)/a;s1=(-b+h)/a;if(o.x+d.x*s0>xf)s0=cap(o,d,xf,LF,RD,-1.);if(o.x+d.x*s1>xf)s1=cap(o,d,xf,LF,RD,1.);if(d.x>0.)s0=max(s0,(uX.x-o.x)/d.x);else if(d.x<0.)s1=min(s1,(uX.x-o.x)/d.x);if(s1<=s0||s0<0.)s0=s1=1e3;}
 tramo(o,d,t0,min(t1,s0));if(s1<t1)tramo(o,d,max(t0,s1),t1);
 if(S.a<.003)discard;gl_FragColor=vec4(S.rgb/S.a,S.a*uA);}`});
// el del cilindro y el del conducto: lo mismo, en vertical. uY: altura del fondo y alto; q: malla; r: radio
const gasVert=(r,q,ux,sg)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{tG:{value:GTX.t},tN:{value:NOISE},uA:GMT.uniforms.uA,uT:GMT.uniforms.uT,uSg:{value:sg},uK:GMT.uniforms.uK,uO:{value:V3()},uY:{value:new THREE.Vector2()}},
 vertexShader:'varying vec3 vP;uniform vec2 uY;void main(){vP=vec3(position.x,uY.x+position.y*uY.y,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vP;uniform vec3 uO;uniform vec2 uY;'+GSL+`
void main(){vec3 o=uO,d=vP-uO;float t0=length(d);d/=t0;float a=max(dot(d.xz,d.xz),1e-7),b=dot(o.xz,d.xz),t1=(-b+sqrt(max(b*b-a*(dot(o.xz,o.xz)-${(r*r).toExponential(4)}),0.)))/a;if(d.y<0.)t1=min(t1,(uY.x-o.y)/d.y);else if(d.y>0.)t1=min(t1,(uY.x+uY.y-o.y)/d.y);float l=(t1-t0)*.2;if(l<=0.)discard;vec4 S=vec4(0.);
 for(int i=0;i<5;i++){vec3 p=o+d*(t0+l*(float(i)+.5));float m=min(dot(p.xz,p.xz)/${(r*r).toExponential(4)},1.),y=clamp((p.y-uY.x)/uY.y,0.,1.),t=texture2D(tG,gUV(${gQ(q)},${ux})).r,n=texture2D(tN,vec2(y*.14+uT*.017,dot(p.xz,vec2(5.1,3.7))+uT*.013)).r,e=1.-exp(-l*uSg*uK*(1.12-.22*t)*(.62+.76*n));S.rgb+=(1.-S.a)*e*ram(t);S.a+=(1.-S.a)*e;}
 if(S.a<.003)discard;gl_FragColor=vec4(S.rgb/S.a,S.a*uA);}`});
const GAIRE=(()=>{const g=new THREE.Group();GM.add(g);g.position.set(AX,AY,ZC);g.visible=false;const pon=(geo,m,o)=>{const q=new THREE.Mesh(geo,m);q.layers.set(6);q.renderOrder=o;q.frustumCulled=false;q.userData.noFit=q.userData.noFis=true;const I=new THREE.Matrix4();q.onBeforeRender=(r,s,cam)=>{const O=m.uniforms.uO.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(I.copy(g.matrixWorld).invert());O.x-=q.position.x;m.uniformsNeedUpdate=true};g.add(q);return q};
 const P=[[0,GXA]];for(let i=0;i<=1;i++)P.push([GRT,GXA+i*(GXC-GXA)]);for(let i=1;i<=14;i++){const f=i/14*Math.PI/2;P.push([GRT*Math.cos(f),GXC+GLC*Math.sin(f)])}
 const T=pon(new THREE.LatheGeometry(P.map(q=>new THREE.Vector2(...q)),56).applyMatrix4(AXX),GMT,6.2),cil=r=>new THREE.CylinderGeometry(r,r,1,40).translate(0,.5,0),
  mw=gasVert(GRW,4,'vec2(1.-y,m)',16),mk=gasVert(GRK,3,'vec2(.96-.66*y,.5)',72),W=pon(cil(GRW),mw,6.2),K=pon(cil(GRK),mk,6.2);K.position.x=.0240;
 // de y0 a y0 + h
 const alto=(q,y0,h)=>{q.position.y=y0;q.scale.y=h;q.material.uniforms.uY.value.set(y0,h)};alto(K,GYK[0]-AY,GYK[1]-GYK[0]);alto(W,GYA-AY,.010);
 const q=new THREE.BufferGeometry();for(const [k,a,c] of[['position',GP.pos,3],['aT',GP.t,1],['aA',GP.a,1],['aO',GP.O,1]])q.setAttribute(k,new THREE.BufferAttribute(a,c));
 const mp=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{tG:{value:GTX.t},tN:{value:NOISE},uA:GMT.uniforms.uA,uT:GMT.uniforms.uT,uSg:{value:1},uH:{value:800},uN:{value:1},uM:{value:1}},vertexShader:'attribute float aT,aA,aO;uniform float uH,uN,uM;varying float vT,vA;void main(){vT=aT;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float s=uH*.00102/-p.z;gl_PointSize=clamp(s,2.4,26.);vA=aA*uM*clamp((uN-aO)*12.,0.,1.);if(vA<.01)gl_Position=vec4(9.,9.,9.,1.);}',
  fragmentShader:'varying float vT,vA;'+GSL+'void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r),l=.62+.50*clamp(dot(vec3(q.x,-q.y,z),vec3(-.40,.62,.67)),0.,1.);vec3 c=ram(vT);c=mix(c*l,vec3(1.),.10+.32*pow(clamp(dot(vec3(q.x,-q.y,z),vec3(-.30,.50,.81)),0.,1.),14.));gl_FragColor=vec4(c,uA*vA*(1.-smoothstep(.70,1.,r)));}'}),D=new THREE.Points(q,mp);
 D.layers.set(6);D.renderOrder=6.4;D.frustumCulled=false;D.userData.noFit=D.userData.noFis=true;g.add(D);return {g,W,D,mp,q,alto}})();
