/* ================= el hilo, flojo ================= */
// Con el portapesas en el suelo ya no tira nadie del hilo. El carrito sigue por inercia, pero el hilo apenas pesa: el tramo que va del carrito a la polea cae sobre el carril, y lo que sobra pasa por la polea y se amontona junto a las pesas. Vuelve a tensarse cuando la mano trae el carrito y levanta el portapesas.
// Cada tramo es una fila de n trocitos de la misma longitud, con su peso y el freno del aire. paso(h, a, b, L, saca): h, tiempo; a, b: sus extremos; L: lo que mide; do_ y ri: cuánto se resisten dos trocitos seguidos a doblarse. saca(P, k): aparta el punto que empieza en P[k] de lo que no puede atravesar, y dice si lo toca
class Floja{constructor(n,cab,gz,do_,ri){this.n=n;this.c=cab;this.gz=gz;this.do=do_;this.ri=ri;this.P=new Float64Array(3*n+3);this.A=new Float64Array(3*n+3);this.on=false;this.r=0}
 // recto, con una curva muy leve: por ahí empieza a doblarse
 nace(a,b){const {n,P,gz}=this,d=[b.x-a.x,b.y-a.y,b.z-a.z],l=Math.hypot(...d),q=Math.abs(d[1])>Math.abs(d[0])?[1,0]:[0,1];for(let i=0;i<=n;i++){const u=i/n,e=Math.sin(Math.PI*u)*(Math.sin(9*u+1)+.7*Math.sin(23*u))*.0006,k=3*i;P[k]=a.x+d[0]*u+q[0]*e;P[k+1]=a.y+d[1]*u+q[1]*e;P[k+2]=a.z+d[2]*u+e*gz}this.A.set(P);this.on=true;this.r=0}
 paso(t,a,b,L,saca){const {n,P,A,ri}=this,l=L/n,H=1/200,dm=this.do*l,W=[0,0,0],U=[0,0,0];this.r=Math.min(.05,this.r+t);while(this.r>0){this.r-=H;const k=Math.exp(-4.5*H);
   for(let i=1;i<n;i++)for(let c=0,e=3*i;c<3;c++,e++){const v=(P[e]-A[e])*k;A[e]=P[e];P[e]+=v-(c===1?9.8*H*H:0)}
   P[0]=a.x;P[1]=a.y;P[2]=a.z;P[3*n]=b.x;P[3*n+1]=b.y;P[3*n+2]=b.z;
   for(let q=0;q<12;q++){
    // cada trocito, de su longitud; y dos seguidos, sin doblarse del todo
    for(let s=1;s<=(q&1||ri>.2?2:1);s++)for(let i=0;i+s<=n;i++){const e=3*i,f=e+3*s,x=P[f]-P[e],y=P[f+1]-P[e+1],z=P[f+2]-P[e+2],d=Math.hypot(x,y,z)||1e-9,w0=i?1:0,w1=i+s<n?1:0;if(!(w0+w1))continue;let g;if(s===1)g=(d-l)/d/(w0+w1);else if(d<dm)g=ri*(d-dm)/d/(w0+w1);else continue;
     if(w0){P[e]+=x*g;P[e+1]+=y*g;P[e+2]+=z*g}if(w1){P[f]-=x*g;P[f+1]-=y*g;P[f+2]-=z*g}}
    // y el medio de cada trocito, para que tampoco corte un canto entre punto y punto
    if(q%4===3)for(let i=0;i<n;i++){const e=3*i;for(let c=0;c<3;c++)W[c]=U[c]=(P[e+c]+P[e+3+c])/2;if(saca(W,0))for(let c=0;c<3;c++){const d=W[c]-U[c];if(i)P[e+c]+=d;if(i<n-1)P[e+3+c]+=d}}
    if(q%4===3)for(let i=1;i<n;i++)if(saca(P,3*i)&&q===11){const e=3*i;for(const c of[0,2])A[e+c]+=(P[e+c]-A[e+c])*.55;A[e+1]=P[e+1]}}}}
 // el tubo: tres trozos entre cada dos puntos. pas: por dónde va entre a, b, c y d, a una fracción u de b a c. El de la polea pasa por los puntos, para no hundirse en los cantos; el del suelo los deja a un lado y otro, para que las vueltas salgan redondas. Los anillos, como en CabV.pon (mec_piezas.js), sin la sombra, que un hilo no deja
 pinta(x0){const {n,P,c,ri}=this,N=c.n,K=c.k,r=c.r,C=this.C||(this.C=new Float64Array(3*N+3)),g=c.m.geometry,O=g.attributes.position.array,M=g.attributes.normal.array,m=N/n,pas=ri>.2?(a,b,c,d,u)=>(a*(1-u)**3+b*(3*u*u*u-6*u*u+4)+c*(-3*u*u*u+3*u*u+3*u+1)+d*u*u*u)/6:(a,b,c,d,u)=>b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
  for(let i=0;i<n;i++)for(let q=0;q<3;q++){const e=3*i+q,b=P[e],d=P[e+3],a=i?P[e-3]:2*b-d,f=i<n-1?P[e+6]:2*d-b;for(let s=0;s<m;s++)C[3*(m*i+s)+q]=pas(a,b,d,f,s/m)+(q?0:x0)}for(let q=0;q<3;q++)C[3*N+q]=P[3*n+q]+(q?0:x0);
  let ax=0,ay=0,az=0,e=0;for(let i=0;i<=N;i++){const a=3*Math.max(0,i-1),b=3*Math.min(N,i+1);let x=C[b]-C[a],y=C[b+1]-C[a+1],z=C[b+2]-C[a+2],l=1/(Math.hypot(x,y,z)||1);x*=l;y*=l;z*=l;if(!i){if(Math.abs(y)>.9)ax=1;else ay=1}const d=ax*x+ay*y+az*z;ax-=d*x;ay-=d*y;az-=d*z;l=1/(Math.hypot(ax,ay,az)||1);ax*=l;ay*=l;az*=l;const u=y*az-z*ay,v=z*ax-x*az,w=x*ay-y*ax;
   for(let j=0;j<=K;j++){const [s,k]=c.cs[j],X=k*ax+s*u,Y=k*ay+s*v,Z=k*az+s*w;M[e]=X;O[e++]=C[3*i]+r*X;M[e]=Y;O[e++]=C[3*i+1]+r*Y;M[e]=Z;O[e++]=C[3*i+2]+r*Z}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;g.boundingBox=g.boundingSphere=null}}
// Lo que la primera vez cuesta bastante más que las siguientes (los hilos flojos, el ruido de rodar) se hace antes, con todo quieto y cada cosa por su lado: si no, el carrito daba un tirón al soltarlo por primera vez y otro cuando el portapesas llegaba al suelo
const ENSAYO=[()=>{const a=V3(0,.12,0),b=V3(.9,.12,0);for(const [F,s]of[[FLH,saH],[FLV,saV]]){const f=new Floja(F.n,F.c,F.gz,F.do,F.ri);f.nace(a,b);for(let i=0;i<16;i++){f.paso(.016,a,b,.92,s);f.pinta(X0M)}}}];
{const va=()=>{if(!ENSAYO.length)return;if(BAKE.done&&D.f===0&&!FLH.on&&!document.hidden)ENSAYO.shift()();setTimeout(va,300)};setTimeout(va,2500)}
