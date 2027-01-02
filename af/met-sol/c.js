//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: lo que responde la célula (K), la luz de la sala que recibe (b), la intensidad del foco (I, cd), la luz de la sala en el fotómetro (s, lx) y lo que se desvía el fotómetro (c)
const u1=k=>1+(rnd()-.5)*k;function newLab(){return {K:u1(.12),b:.021*u1(.4),I:1480*u1(.12),s:58*u1(.4),c:u1(.05)}}
let LAB=newLab();const SESV=1;
// a: ángulo entre la luz y la superficie de la célula (grados); d: de la bombilla a la célula (m); on: foco encendido; f: sensor del fotómetro junto a la célula; u: su unidad; lx: encendido; ret: lectura retenida; pos: alcance del polímetro; ep: encendido
const initState=()=>({a:30,d:.75,on:1,f:0,u:'lx',lx:1,ret:0,pos:'DCV2',ep:1});let S=initState();
/* ================= física ================= */
// Marco de la regla: u, desde su cero hacia donde alumbra el foco; y, altura; v, hacia quien mira. La bombilla es un disco de radio RBO que alumbra menos hacia los lados. Las células quedan a CEL.z de la varilla: el cero de la regla está ese poco por delante de la bombilla, y así la marca del disco da la distancia de una a otras
const DMIN=.30,DMAX=1,UF=-CEL.z,RBO=.045,D={V:0,E:0,n:0};
const luzP=(u,y,v,n)=>{const a=u-UF,b=y-HC,q=a*a+b*b+v*v,r=Math.sqrt(q),c=-(n[0]*a+n[1]*b+n[2]*v)/r,k=a/r;return c<=0||k<=.25?[0,0]:[(.34*k*k+.66*k**5)/(q+RBO*RBO)*(1+RBO*RBO),c]}; // 1: a un metro y de frente
// la lámina transparente refleja más cuanto más rasante llega la luz
const FR=c=>{const n=1.49,s=Math.sqrt(1-c*c)/n,q=Math.sqrt(1-s*s);return 1-(((c-n*q)/(c+n*q))**2+((q-n*c)/(q+n*c))**2)/2},FR0=FR(1);
// Tensión de una célula sin nada conectado, con I de corriente generada por la luz: a poca luz se la lleva la fuga (RSH) y la tensión es proporcional; con mucha, el diodo, y crece cada vez menos
const RSH=.060,IDS=2.1e-5,VTH=.0385,celdaV=I=>{let v=Math.min(I*RSH,.30+VTH*Math.log(1+I));for(let i=0;i<14;i++){const x=IDS*Math.exp(v/VTH),e=(v/RSH+x-IDS-I)/(1/RSH+x/VTH);v-=cl(e,-.05,.05);if(Math.abs(e)<1e-9)break}return v};
// cuatro células en serie, cada una con la luz que le llega
function voltios(a,d,k){const t=a*DEG,ex=Math.cos(t),ez=Math.sin(t),n=[-ez,0,ex],z=CEL.z;let V=0;for(let i=0;i<4;i++){let E=0;for(let j=-1;j<2;j++)for(const w of[-.0134,.0134]){const x=-.0396+.0264*i+j*.0083,[g,c]=luzP(d+x*ex+z*n[0],HC+w,x*ez+z*n[2],n);if(g)E+=g*c*FR(c)/FR0}V+=celdaV(E/6*k*LAB.K+LAB.b)}return V}
/* ================= disposición ================= */
// o: el cero de la regla en la mesa [x, z]; g: hacia dónde alumbra el foco (giro alrededor de y); p: polímetro; l: fotómetro; r: su sensor en la mesa [x, z, giro]; s: interruptor; n: por dónde sale el cable de la red
// En vertical (T), el foco delante, a la izquierda, y la célula al fondo, a la derecha: los dos de lado, con la regla entre ellos: lo primero es que se entienda el experimento. A lo ancho del todo no cabe: la regla mide un metro y se quedaría muy pequeño. Los aparatos, delante, que es donde se leen
const LAY={S:{o:[-.42,-.36],g:0,p:[.030,.150,.16],l:[.400,.060,.06],r:[.550,-.050,-.20],s:[-.520,-.105,.10],n:-.470,tp:[.042,.226,.16],tl:[.408,.194,.06],ev:[[.394,-.020,-.6,-.8,.122],[.550,-.050,-.6,-.8,.078,1]],
  vl:(a,e)=>[[a.x-.010,.045,a.z+.004],[a.x-.012,a.z+.050],[-.738,-.215],[-.705,-.135],[e.x-.050,e.z-.010]],vn:(p,d)=>[[p.x+d.x*.030,p.z+d.z*.030],[-.405,-.150],[-.418,-.215],[-.448,-.300],[-.462,-.420],[-.468,-.530]]},
 T:{o:[-.255,.155],g:.74,p:[.040,.640,.05],l:[.222,.630,-.02],r:[.330,.420,1.45],s:[-.425,.600,-1.5708],n:-.740,tp:[.045,.744,.05],tl:[.219,.770,-.02],ev:[[.222,.560,-1,0,.068],[.330,.420,-1,0,.064,1]],vl:(a,e)=>[[a.x-.010,.060,a.z+.022],[a.x-.004,a.z+.070],[e.x-.012,e.z-.020]],vn:(p,d)=>[[p.x+d.x*.030,p.z+d.z*.030],[-.470,.716],[-.550,.694],[-.625,.560],[-.690,.300],[-.735,0]]}};
let LK='S',UX=[1,0],VX=[0,1];
const B2W=(u,v)=>{const o=LAY[LK].o;return [o[0]+u*UX[0]+v*VX[0],o[1]+u*UX[1]+v*VX[1]]},W2B=(x,z)=>{const o=LAY[LK].o,a=x-o[0],b=z-o[1];return [a*UX[0]+b*UX[1],a*VX[0]+b*VX[1]]};
// rectángulos que tapan la luz del foco: la placa, su canto y el sensor
const _r=new THREE.Matrix4(),RECT=()=>{const o=[],m=CELU.g.matrixWorld,q=LXO.S.g.matrixWorld,y=CEL.y0+CEL.H/2,Y=V3(0,1,0),f=(m,p,a,b,w,h)=>o.push([V3(...p).applyMatrix4(m),rumbo(m,...a),rumbo(m,...b),w,h]);f(m,[0,y,.0065],[1,0,0],[0,1,0],CEL.W/2,CEL.H/2);f(m,[0,y,.0065],[0,0,1],[0,1,0],.0027,CEL.H/2);f(q,[0,.0110,0],[1,0,0],[0,0,1],.0410,.0275);f(q,[0,.0110,0],[1,0,0],[0,1,0],.0410,.0108);return o};
// sensor del fotómetro. u: 0, en la mesa; 1, de pie delante del pie de la célula, mirando al foco
const _qa=new THREE.Quaternion(),_qb=new THREE.Quaternion(),_mm=new THREE.Matrix4();let UF_=0;
function sensor(u){UF_=u;const L=LAY[LK],[x,z]=B2W(S.d-BAR.R-.0008,0),e=sst(0,1,u),g=LXO.S.g;_mm.makeBasis(V3(-VX[0],0,-VX[1]),V3(-UX[0],0,-UX[1]),V3(0,1,0));_qb.setFromRotationMatrix(_mm);_qa.setFromEuler(new THREE.Euler(0,L.r[2],0));
 g.position.set(L.r[0]+(x-L.r[0])*e,.0002+(DIS.t+.0276-.0002)*e+.105*Math.sin(Math.PI*e),L.r[1]+(z-L.r[1])*e);g.quaternion.copy(_qa).slerp(_qb,sst(.08,.86,u));g.updateMatrixWorld(true)}
/* ================= cables que siguen a la célula y al sensor ================= */
// Cada uno sale de su clavija, cae a la mesa, rodea el disco si hace falta y va hasta el aparato. A, Z: salidas {p, d}; r: radio del cable; R: a qué distancia rodea el eje del disco; f, g: tramo en el que baja a la mesa por cada extremo (m); w: puntos de paso en la mesa
// curva más suave que pasa cerca de los puntos P, separados h, y sale de sus extremos en la misma dirección (los dos primeros y los dos últimos no se mueven). l: hasta qué longitud se suavizan los codos
function alisa(P,h,l){const n=P.length,m=(l/h)**4,D=[],E=[],F=[],w=i=>i<2||i>n-3?1e7*(1+m):1;for(let i=0;i<n;i++){const k=Math.min(i,n-1-i);let d=w(i)+m*(k?k>1?6:5:1);if(i>0)d-=E[i-1]*E[i-1]*D[i-1];if(i>1)d-=F[i-2]*F[i-2]*D[i-2];D.push(d);E.push(i<n-1?(m*(i===0||i===n-2?-2:-4)-(i>0?F[i-1]*E[i-1]*D[i-1]:0))/d:0);F.push(i<n-2?m/d:0)}
 const o=P.map(()=>[0,0]);for(let j=0;j<2;j++){const z=[];for(let i=0;i<n;i++)z.push(w(i)*P[i][j]-(i>0?E[i-1]*z[i-1]:0)-(i>1?F[i-2]*z[i-2]:0));for(let i=n-1;i>=0;i--)o[i][j]=z[i]/D[i]-(i<n-1?E[i]*o[i+1][j]:0)-(i<n-2?F[i]*o[i+2][j]:0)}return o}
const _h=d=>{const l=Math.hypot(d.x,d.z)||1;return [d.x/l,d.z/l]},NPC=66;
function traza(A,Z,r,R,f,g,w=[],o={}){const c=[CAR.position.x,CAR.position.z],h=_h(A.d),k=_h(Z.d),p=[A.p.x,A.p.z],z=[Z.p.x,Z.p.z],q=[p[0]-c[0],p[1]-c[1]],L2=[z[0]+k[0]*g,z[1]+k[1]*g],Q=[p,[p[0]+h[0]*.016,p[1]+h[1]*.016]],fi=P=>Math.atan2((P[0]-c[0])*VX[0]+(P[1]-c[1])*VX[1],-(P[0]-c[0])*UX[0]-(P[1]-c[1])*UX[1]);
 const b=q[0]*h[0]+q[1]*h[1],n2=q[0]*q[0]+q[1]*q[1],L1=n2<R*R?(t=>[p[0]+h[0]*t,p[1]+h[1]*t])(-b+Math.sqrt(b*b-n2+R*R)):[p[0]+h[0]*f,p[1]+h[1]*f],X=w.length?w[0]:L2,D=Math.hypot(X[0]-c[0],X[1]-c[1]);Q.push(L1);
 if(D>R){let a=fi(L1),t=fi(X),e=Math.acos(R/D),m=0;while(t-a>Math.PI)t-=2*Math.PI;while(t-a<-Math.PI)t+=2*Math.PI;if(a<t-e)m=t-e-a;else if(a>t+e)m=t+e-a;const n=Math.ceil(Math.abs(m)/.30);for(let i=1;i<=n;i++){const s=a+m*i/n;Q.push([c[0]+R*(-UX[0]*Math.cos(s)+VX[0]*Math.sin(s)),c[1]+R*(-UX[1]*Math.cos(s)+VX[1]*Math.sin(s))])}}
 Q.push(...w,L2,[z[0]+k[0]*.016,z[1]+k[1]*.016],z);
 // o.ev: [x, z, sx, sz, m]: el cable pasa por el lado (sx, sz) de ese punto, a no menos de m
 for(const [x,y,u,v,m] of o.ev||[])for(let i=2;i<Q.length-3;i++){const [a,b]=[Q[i],Q[i+1]],e=(a[0]-x)*v-(a[1]-y)*u,f=(b[0]-x)*v-(b[1]-y)*u;if(e*f>0||e===f)continue;const s=e/(e-f),t=(a[0]+(b[0]-a[0])*s-x)*u+(a[1]+(b[1]-a[1])*s-y)*v;if(t<m&&t>-.25){Q.splice(i+1,0,[x+u*m,y+v*m]);break}}
 // a pasos iguales, y suavizado
 const rep=(Q,n)=>{const s=[0];for(let i=1;i<Q.length;i++)s.push(s[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const o=[];let j=1;for(let i=0;i<n;i++){const t=s[s.length-1]*i/(n-1);while(j<Q.length-1&&s[j]<t)j++;const u=(t-s[j-1])/Math.max(s[j]-s[j-1],1e-9);o.push([Q[j-1][0]+(Q[j][0]-Q[j-1][0])*u,Q[j-1][1]+(Q[j][1]-Q[j-1][1])*u])}return [o,s[s.length-1]]};
 let [P,L]=rep(Q,NPC);[P,L]=rep(alisa(P,L/(NPC-1),o.l||.050),NPC);
 // altura: baja con la pendiente con la que sale de la clavija; en la mesa, apoyado en lo que tiene debajo
 const pe=d=>d.y/Math.max(Math.hypot(d.x,d.z),.25),baja=(y0,m,s,f,b)=>{if(s>=f)return b;const t=s/f,u=1-t;return Math.max(b,(1+2*t)*u*u*y0+t*u*u*f*m+t*t*(3-2*t)*b)},H=[];
 for(let i=0;i<NPC;i++){const s=L*i/(NPC-1),e=Math.hypot(P[i][0]-c[0],P[i][1]-c[1]),b=r+.0002+DIS.t*(1-sst(DIS.R-.002,DIS.R+.010,e));H.push(Math.max(baja(A.p.y,pe(A.d),s,f,b),baja(Z.p.y,pe(Z.d),L-s,g,b)))}
 return {P,H,r,A,Z}}
// Donde un cable cruza a otro, o van casi a la par, uno descansa en el otro a lo largo de todo ese trozo: el que llega más alto o, si están los dos en la mesa, j. Se miran de 2,5 en 2,5 mm
function cruza(j,i){const n=NPC-1,c=i.r+j.r+.0004,G=8,alto=(q,s)=>{const m=Math.min(n-1,Math.floor(s));return q.H[m]+(q.H[m+1]-q.H[m])*(s-m)};let U=[];
 const fin=()=>{if(!U.length)return;const a=U[0],z=U[U.length-1],e0=a[2]-a[3],e1=z[2]-z[3],e=Math.abs(e0)>Math.abs(e1)?e0:e1,q=e<-.0012?i:j,l=Math.hypot(q.P[1][0]-q.P[0][0],q.P[1][1]-q.P[0][1])||.01,F=[];
  for(const [s,t,h,y,D] of U){const f=(q===j?y-h:h-y)+Math.sqrt(c*c-D*D);if(f>0)F.push([q===j?s:t,f*1.05])}U=[];
  if(F.length)for(let m=2;m<n-1;m++){let e=0;for(const [s,f] of F){const d=(m-s)*l/.048;if(d>-1&&d<1)e=Math.max(e,f*(1-d*d)**2)}q.H[m]+=e}};
 for(let k=2*G;k<=(n-2)*G;k++){const s=k/G,m=Math.min(n-1,Math.floor(s)),x=j.P[m][0]+(j.P[m+1][0]-j.P[m][0])*(s-m),z=j.P[m][1]+(j.P[m+1][1]-j.P[m][1])*(s-m);let D=1e9,t=0;
  for(let a=2;a<n-2;a++){const u=i.P[a],v=i.P[a+1],ex=v[0]-u[0],ez=v[1]-u[1],w=cl(((x-u[0])*ex+(z-u[1])*ez)/(ex*ex+ez*ez||1),0,1),d=(x-u[0]-ex*w)**2+(z-u[1]-ez*w)**2;if(d<D){D=d;t=a+w}}
  D=Math.sqrt(D);if(D<c)U.push([s,t,alto(j,s),alto(i,t),D]);else fin()}fin()}
const curva=t=>{const v=t.P.map((p,i)=>V3(p[0],t.H[i],p[1])),e=(E,q)=>E.p.clone().addScaledVector(E.d,q);return new THREE.CatmullRomCurve3([e(t.A,-.004),t.A.p.clone(),e(t.A,.006),...v.slice(1,-1).filter(p=>p.distanceTo(t.A.p)>.012&&p.distanceTo(t.Z.p)>.012),e(t.Z,.006),t.Z.p.clone(),e(t.Z,-.004)],false,'centripetal')};
const enW=(m,e)=>({p:e.p.clone().applyMatrix4(m),d:e.d.clone().transformDirection(m)});
// Desde un aparato hacia t: si la recta lo atraviesa, el cable sube por el lado por el que sale y, si hace falta, pasa por detrás. m: su sitio; a: medio ancho; b, c: su fondo, de atrás adelante
const corta=(p,q,R)=>{let u=0,v=1;for(let i=0;i<2;i++){const d=q[i]-p[i];if(Math.abs(d)<1e-9){if(p[i]<R[i]||p[i]>R[i+2])return false;continue}const a=(R[i]-p[i])/d,b=(R[i+2]-p[i])/d;u=Math.max(u,Math.min(a,b));v=Math.min(v,Math.max(a,b))}return u<v};
// Si el cable sale por delante (c), da la vuelta también a esa esquina
function esquiva(p,t,m,a,b,c){const i=m.clone().invert(),l=q=>{const v=V3(q[0],0,q[1]).applyMatrix4(i);return [v.x,v.z]},g=(x,z)=>{const v=V3(x,0,z).applyMatrix4(m);return [v.x,v.z]},P=l(p),q=P[0]<0?-1:1,T=l(t),o=[];P[0]*=q;T[0]*=q;if(corta(P,T,[-a,b,a,c])){o.push(g(q*(a+.004),b-.004));if(P[1]>c&&corta(P,[a+.004,b-.004],[-a,b,a,c]))o.push(g(q*(a+.004),c+.004));if(corta([a+.002,b-.002],T,[-a,b,a-.004,c]))o.unshift(g(-q*(a+.004),b-.004))}return o}
function cables(){const m=CELU.g.matrixWorld,ce=[CAR.position.x,CAR.position.z],[k,r]=CELU.J.map(e=>enW(m,e)),va=(e,g,x)=>{const h=_h(e.d);return esquiva([e.p.x+h[0]*g,e.p.z+h[1]*g],ce,POL.W,.045+x,-.150-x,LK==='T'?.012+x:.010)},q=PCL[LK],zk=POL.sal(q.COM),zr=POL.sal(q.V),ev=x=>({ev:LAY[LK].ev.filter(e=>!e[5]||UF_<.5).map(e=>[...e.slice(0,4),e[4]+x])}),R=LK==='T'?[.132,.150]:[.150,.132],a=traza(k,zk,CABR,R[0],.190,.070,va(zk,.070,.030),ev(.018)),b=traza(r,zr,CABR,R[1],.190,.060,va(zr,.060,.016),ev(0)),s=traza(enW(LXO.S.g.matrixWorld,LXO.S.sal),LXO.sal(LXO.sal0),.0019,UF_>.02?.116:.02,UF_>.02?.070:.030,.050,[],{l:.034});for(let i=0;i<2;i++){cruza(b,a);cruza(s,a);cruza(s,b)}CBV.pon('k',curva(a));CBV.pon('r',curva(b));CBS.pon('s',curva(s));for(const H of[CBV,CBS]){H.somb();H.zona(CAR.position,.06)}}
/* ================= montaje ================= */
function pon(){const [x,z]=B2W(S.d,0);CAR.position.set(x,0,z);CELU.g.rotation.y=-S.a*DEG;CAR.updateMatrixWorld(true);if(!AN)sensor(S.f);else sensor(UF_);cables();LUZF.toca();if(AUGON)rayos()}
function layout(){LK=TALL?'T':'S';const L=LAY[LK],g=L.g;UX=[Math.cos(g),-Math.sin(g)];VX=[Math.sin(g),Math.cos(g)];let p=B2W(UF+.0330-.1950,FCO.XR);FCO.G.position.set(p[0],0,p[1]);FCO.R.rotation.y=g+Math.PI/2;FCO.G.updateMatrixWorld(true);
 p=B2W(0,-DIS.R-.0009);RGL.position.set(p[0],0,p[1]);RGL.rotation.y=g;CAR.rotation.y=g;POL.sit(...L.p);for(const k of['S','T'])PCL[k].g.visible=k===LK;LXO.sit(...L.l);SWI.g.position.set(L.s[0],0,L.s[1]);SWI.g.rotation.y=L.s[2];SWI.g.updateMatrixWorld(true);for(const k of['pol','lux']){const t=L['t'+k[0]];RT[k].position.set(t[0],.0003,t[1]);RT[k].rotation.y=t[2];RT[k].scale.setScalar(LK==='T'?1.45:1)}
 const m=FCO.H.matrixWorld,a=FCO.sal.p.clone().applyMatrix4(m),d=FCO.sal.d.clone().transformDirection(m),i=SWI.sal(-1);HL_.set('L',{p:a,d,c:'n'},i,L.vl(a.clone().addScaledVector(d,.026),i.p.clone().addScaledVector(i.d,.040)),{});const s=SWI.sal(1);HR.set('N',...redA(s,L.n,L.vn(s.p,s.d)));HR.B.g.userData.noFit=TALL;
 const [bp,bd]=LUZF.at();FOP.value.copy(bp);DESK.extra=[];for(const t of[L.tp,L.tl])for(const s of[-.050,.050])DESK.extra.push(V3(t[0]+s*Math.cos(t[2]),0,t[1]-s*Math.sin(t[2])+(LK==='T'?.022:.016))); // también los rótulos de la mesa
 for(const d of[DMIN,DMAX])for(const [u,y,v] of[[-.103,0,0],[.103,0,0],[0,0,.103],[-.056,.245,0],[.056,.245,0],[0,.245,.056],[0,.245,-.056]]){const q=B2W(d+u,v);DESK.extra.push(V3(q[0],y,q[1]))}pon()}
/* ================= lo que hace el alumno ================= */
const sig=()=>{mcSync();invalidate()};
function setA(a){a=cl(a,0,90);if(a===S.a)return;S.a=a;pon();sig()}
function setD(d){d=cl(d,DMIN,DMAX);if(d===S.d)return;S.d=d;pon();sig()}
function foco_(){S.on=S.on?0:1;SWI.pon(!!S.on);sig()}
let AN=null;function fotom(){if(AN)return;S.f=S.f?0:1;AN={t:0,a:UF_,b:S.f};sig()}
function tecla(id){lxPulsa(LXO,id);if(id==='on')S.lx=1;else if(id==='off'){S.lx=0;S.ret=0}else if(!S.lx){sig();return}else if(id==='ret')S.ret=S.ret?0:1;else S.u=id;lxEst();sig()}
const lxEst=()=>{LXO.on=!!S.lx;LXO.u=S.u;LXO.ret=!!S.ret;LXO.ya=true;LXO.lee(LXO.val())};
const setPol=id=>{if(id===S.pos)return;S.pos=id;POL.set(id);lee(KL);sig()},encPol=()=>{S.ep=S.ep?0:1;POL.enc(S.ep);sig()};
/* ================= el tiempo ================= */
// La luz del foco sube y baja un poco con la tensión de la red
let KL=0,FL=0,fl2=0;const gau=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return (s-3)*1.414};
function paso(dt){dt=Math.min(dt,.1);let mv=false;
 {const m=S.on?1:0,k=KL+(m-KL)*(1-Math.exp(-dt/(m?.055:.10)));KL=Math.abs(m-k)<.004?m:k;if(LUZF.luz(KL)||KL!==m)mv=true;CIAS.S.luz(KL)}if(CIAS.paso(dt))mv=true;
 if(AN){AN.t+=dt;const u=cl(AN.t/1.05,0,1);sensor(AN.a+(AN.b-AN.a)*u);cables();LUZF.toca();if(u>=1){AN=null;sensor(S.f);mcSync()}mv=true}
 FL+=-FL*dt/1.1+gau()*Math.sqrt(2*dt/1.1);const k=KL*(1+.0042*FL);
 if(LXO.paso(dt))mv=true;if(rayStep(dt))mv=true;if(lee(k))refresca();return mv?true:2}
function lee(k){D.V=voltios(S.a,S.d,k);const m=LXO.S.g.matrixWorld,p=LXO.S.dom.clone().applyMatrix4(m),n=rumbo(m,0,1,0),[u,v]=W2B(p.x,p.z),[g,c]=luzP(u,p.y,v,[n.x*UX[0]+n.z*UX[1],n.y,n.x*VX[0]+n.z*VX[1]]);D.E=(LAB.I*g*c*k+LAB.s)*LAB.c;const a=POL.lee(D.V+.00035*gau()),b=LXO.lee(D.E);return a||b}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[.36,.57],T:[0,.60],P:[.2,.50]};
function applyState(){AN=null;KL=S.on?1:0;LUZF.luz(KL);SWI.pon(!!S.on);POL.set(S.pos);POL.enc(S.ep);lxEst();pon();lee(KL);mcSync()}
function reinicio(){S=initState();applyState()}
function sesLoad(s,x,f){if(!(Math.abs(x.K-1)<.07&&x.b>.012&&x.b<.03&&x.I>1300&&x.I<1650&&x.s>40&&x.s<80&&Math.abs(x.c-1)<.03))return;LAB={K:+x.K,b:+x.b,I:+x.I,s:+x.s,c:+x.c};S={a:f('a',0,90,60),d:f('d',DMIN,DMAX,.75),on:s.on?1:0,f:s.f?1:0,u:s.u==='fc'?'fc':'lx',lx:s.lx?1:0,ret:0,pos:podP(s.pos)?s.pos:'DCV2',ep:s.ep===0?0:1}}
const cenW=(o,y)=>o.getWorldPosition(V3()).add(V3(0,y,0));
const KEYS={cel:{grab(h){const n=V3(0,1,0),c=CAR.position,q=h.point.clone(),lej=Math.hypot(q.x-c.x,q.z-c.z)>.018,an=p=>Math.atan2(-(p.z-c.z),p.x-c.x);let a0=an(q),a=S.a,x0=null;return {move(e){if(lej){const p=planePt(n,q);if(!p)return;const b=an(p);let d=b-a0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;a0=b;a=cl(a-d/DEG,-8,98)}else{if(x0!==null)a=cl(a+(e.clientX-x0)*.45,-8,98);x0=e.clientX}setA(a)}}},dbl:()=>[cenW(CAR,TALL?.215:.17),.62,.10,.30]},
 dis:{grab(h){const n=V3(0,1,0),q=h.point.clone(),p0=planePt(n,q),d0=S.d;return p0?{move(){const p=planePt(n,q);if(p)setD(d0+(p.x-p0.x)*UX[0]+(p.z-p0.z)*UX[1])}}:null},dbl:()=>TALL?[cenW(CAR,.036).add(V3(0,0,-.037)),.56,0,.95]:[cenW(CAR,.01),.46,0,.95]},
 reg:{dbl:()=>{const [x,z]=B2W(S.d,-DIS.R-.012);return [V3(x,.005,z),.26,LAY[LK].g,1.40]}},foc:{dbl:()=>[V3(0,0,-.08).applyMatrix4(FCO.boca()),.78,.55,.28]},swi:{tap:foco_,dbl:()=>[cenW(SWI.g,.01),.30,SWI.g.rotation.y,.80]},sen:{tap:fotom,dbl:()=>[cenW(LXO.S.g,.01),.34,0,.55],des:1},lux:{dbl:()=>[cenW(LXO.g,.02),.46,LXO.g.rotation.y,.95]}};
tag(CELU.B,'cel');tag(DSC.B,'dis');DSC.q.userData.k='dis';DSC.q.userData.pick=true;tag(RGB_,'reg');for(const b of[FCO.B,FCO.P,FCO.Q])tag(b,'foc');tag(SWI.B,'swi');tag(SWI.K,'swi');tag(LXO.S.B,'sen');tag(LXO.B,'lux');for(const [id,t] of Object.entries(LXO.T)){tag(t.B,'t'+id);KEYS['t'+id]={tap:()=>tecla(id),dbl:KEYS.lux.dbl}}polK(POL,setPol,encPol);
CIAS.H.forEach((q,i)=>{tocaM(q.B.g,'ci'+i);KEYS['ci'+i]={tap(){CIAS.toca(i);sig()},dbl:()=>[CIAS.cen(i),.36*CIAS.g.scale.x,0,.02]}});
const HLG={cel:[CELU.B],dis:[DSC.B,CELU.B]};
/* ================= lo que se lee, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZA=rz('El disco graduado, visto desde arriba, con el canto de la célula','ra'),RZD=rz('La regla, junto a la marca del disco','rd');
let VEZ=0;const quieto=(el,f)=>{let k='',r=null;return br=>{const q=rectIn(el,br),z=el._rz||{z:1,x:0,y:0},n=[q.x,q.y,q.w,q.h,z.z,z.x,z.y,S.a,S.d,UF_.toFixed(3),KL.toFixed(2),BAKE.done,TALL,R3.getPixelRatio(),VEZ].join();if(HQ&&r&&n===k&&INS.L.length===r.i){INS.L.push(r);AFI.pega(r);return}const j=INS.L.length;f(q);r=INS.L[j];if(r)r.i=j;k=n}};
const arr=()=>V3(-VX[0],0,-VX[1]),ABA=V3(0,-1,0);
const dA=quieto(RZA,q=>{const [x,z]=B2W(S.d+.0465,.0465);drawOrtho(q,V3(x,.120,z),ABA,arr(),.118,{near:.150,far:.125,bg:CLARO,wk:0})}),dD=quieto(RZD,q=>{const [x,z]=B2W(S.d,-DIS.R-(TALL?.0104:.0122)),o=B2W(0,0);drawOrtho(q,V3(x,.010,z),ABA,arr(),.062,{near:.010,far:.012,bg:CLARO,wk:0,e:['x',V3(o[0],0,o[1])]})});
// el polímetro y el fotómetro se leen en la propia escena
//@@FILE met_doble.js
const PIN=mkPin('pinL','','El ángulo y la distancia, de cerca',{cls:'lect fix',draw(br){dA(br);dD(br)}});PIN.el.append(fig('Ángulo (°)',RZA),fig('Distancia (mm)',RZD));RECU.on=true;
// de pie, los dos arriba, uno al lado del otro, en el hueco que queda detrás del foco (enc: el encuadre les deja su sitio, y no toda su franja)
PIN.enc=true;Object.defineProperty(PIN,'zone',{get(){const q=TALL&&box.clientHeight>400;for(const c of['col','dos'])PIN.el.classList.toggle(c,q);return !q}});
// de pie, si se mira de cerca otra cosa (un aparato, el foco), los recuadros la taparían por arriba: se retiran hasta que la vista se aleja o vuelve a la célula
{const f0=RECU.mira;let no=false;RECU.mira=()=>{let m=f0();const c=CAR.position,v=TALL&&dist<D0*.6&&Math.hypot(TG.x-c.x,TG.z-c.z)>.14;if(v!==no){no=v;for(const g of PIN.el.querySelectorAll('figure')){g.style.visibility=v?'hidden':'';g.querySelector('.rz')._off=v||g.classList.contains('sob')}m=true}return m}}
/* ================= la luz (vista añadida) ================= */
// Rayos que salen de la bombilla, todos separados lo mismo (PRA grados). Los que dan en las células van en naranja y acaban en ellas; los demás, tenues, se pierden. Al inclinar la célula o alejarla le llegan menos
const PRA=1.3,NRH=10,NRV=5,RAY=(()=>{const n=(2*NRH+1)*(2*NRV+1),g=new THREE.BufferGeometry(),A={};for(const [k,m] of[['position',3],['aD',3],['aQ',2],['aP',2]])g.setAttribute(k,A[k]=new THREE.BufferAttribute(new Float32Array(n*4*m),m));const I=[],L=[];for(let i=0;i<n;i++){[[0,-1],[1,-1],[1,1],[0,1]].forEach((q,j)=>A.aQ.array.set(q,(4*i+j)*2));I.push(4*i,4*i+1,4*i+2,4*i,4*i+2,4*i+3)}g.setIndex(I);for(let a=-NRH;a<=NRH;a++)for(let b=-NRV;b<=NRV;b++){const x=Math.tan(a*PRA*DEG),y=Math.tan(b*PRA*DEG),l=Math.hypot(1,x,y);L.push([1/l,y/l,x/l])}
 // aD: del principio al final; aP: 1, si da en las células; cuánto se ve
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uA:{value:0},uH:{value:800}},vertexShader:'attribute vec3 aD;attribute vec2 aQ,aP;varying vec2 vQ,vP;varying float vW;uniform float uH;void main(){vP=aP;vQ=aQ;vec3 p=position+aD*aQ.x,v=cameraPosition-p,s=normalize(cross(aD,v));vec4 c=projectionMatrix*viewMatrix*vec4(p,1.);float px=c.w/(uH*projectionMatrix[1][1]*.5),w=max(mix(.00022,.00034,aP.x),px*mix(.42,.55,aP.x));vW=w/px;c=projectionMatrix*viewMatrix*vec4(p+s*aQ.y*(w+px*.7),1.);vQ.y=aQ.y*(w+px*.7)/px;gl_Position=c;}',
  fragmentShader:'uniform float uA;varying vec2 vQ,vP;varying float vW;void main(){float a=clamp(vW+.5-abs(vQ.y),0.,1.)*vP.y*uA*smoothstep(0.,mix(.30,.40,vP.x),vQ.x)*(vP.x>.5?1.:1.-smoothstep(.35,1.,vQ.x));if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.96,.66,.16),vec3(1.,.50,.02),vP.x),a);}'}),
 q=augN(new THREE.Mesh(g,m));q.frustumCulled=false;q.renderOrder=16;q.visible=false;q.layers.set(6);q.userData.cjt=()=>{const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9],P=A.position.array,V=A.aD.array;for(let i=0;i<P.length;i++){const j=i%3,x=P[i],y=x+V[i];c[j]=Math.min(c[j],x,y);c[j+3]=Math.max(c[j+3],x,y)}return c};SC.add(q);return {q,m,A,L,n:0}})();
function rayos(){const t=S.a*DEG,n=[-Math.sin(t),Math.cos(t)],e=[Math.cos(t),Math.sin(t)],z=CEL.z,c=[S.d+z*n[0],z*n[1]],A=RAY.A;let k=0;RAY.n=0;for(const [a,b,h] of RAY.L){const w=a*n[0]+h*n[1];let l=1.30,p=0;const s=((c[0]-UF)*n[0]+c[1]*n[1])/w;if(w<-1e-6&&s>0){const u=UF+a*s-c[0],v=h*s-c[1],x=u*e[0]+v*e[1],y=HC+b*s;if(Math.abs(x)<CEL.W/2&&Math.abs(y-DIS.t-CEL.y0-CEL.H/2)<CEL.H/2){l=s;p=Math.abs(x)<CEL.a&&Math.abs(y-HC)<(CEL.b1-CEL.b0)/2?1:0}}if(b<0)l=Math.min(l,(HC-.004)/-b);RAY.n+=p;
  const f=.050,[X0,Z0]=B2W(UF+a*f,h*f),[X1,Z1]=B2W(UF+a*l,h*l);for(let j=0;j<4;j++){A.position.setXYZ(k+j,X0,HC+b*f,Z0);A.aD.setXYZ(k+j,X1-X0,b*(l-f),Z1-Z0);A.aP.setXY(k+j,p,p?.90:.34)}k+=4}for(const i of['position','aD','aP'])A[i].needsUpdate=true}
function rayStep(dt){const on=AUGON&&S.on,U=RAY.m.uniforms,a=cl(U.uA.value+(on?dt*3.5:-dt*5),0,1);U.uH.value=box.clientHeight*1;if(on&&!dt&&a<1)return true;if(a===U.uA.value)return false;U.uA.value=a;RAY.q.visible=a>0;return true}
function augSync(on){if(on)rayos();sig()}
/* ================= panel ================= */
mcSl(()=>({l:()=>'Ángulo <i>α</i>',n:'Ángulo entre la luz y la célula',a:0,b:90,s:.5,f:1,g:()=>S.a,w:setA,hl:'cel'}));
mcSl(()=>({l:()=>'Distancia <i>d</i>',n:'Distancia de la bombilla a la célula',a:DMIN,b:DMAX,s:.001,f:.005,g:()=>S.d,w:setD,hl:'dis'}));
const IC={on:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1 V6" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M3.700 2.900 A4.500 4.500 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>'};
mcActs([{h:()=>IC.on+'<span>Foco</span>',on:foco_,act:()=>!!S.on},{h:()=>'<span>Fotómetro</span>',on:fotom,act:()=>!!S.f,off:()=>!!AN}]);
polB([['Polímetro',POL,'<i>V</i>']],{h:()=>'<span title="Unidad del fotómetro">Unidad <small>'+S.u+'</small></span>',on(){tecla(S.u==='lx'?'fc':'lx')},off:()=>!S.lx});
viste(CIAS,{p:()=>LK==='T'?[.10,.42]:[-.06,.36],k:[1,.55],li:()=>[FCO.B,FCO.P,FCO.Q,CELU.B],al:()=>{const [p,d]=LUZF.at();CIAS.S.lampara(p,d,LUZF.E*.838)}});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,CIAS,reini:reinicio,layout,D,LAY,LABF:()=>LAB,setA,setD,foco_,fotom,tecla,setPol,AN:()=>AN,KL:()=>KL,FCO,SWI,LUZF,RES,CAR,CELU,DSC,RGL,POL,LXO,CBV,CBS,HL_,HR,RT,B2W,W2B,sensor,cables,pon,paso,voltios,celdaV,luzP,UF_:()=>UF_,VW,RAY};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({sen:1,ci0:1,ci1:1,ci2:1,ci3:1});
