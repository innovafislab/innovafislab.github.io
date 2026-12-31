/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: g, calibración del amperímetro y de la sonda; off, desajuste del cero del teslámetro al abrir (mT)
const newLab=()=>({g:[1+(rnd()-.5)*.008,1+(rnd()-.5)*.010],off:(rnd()<.5?-1:1)*(.06+.09*rnd())});let LAB=newLab();const SESV=2;
// ori: 0, sonda a lo largo del eje; 1, atravesada; p: dónde está su punta (cm); on, u: fuente, con sus mandos de 0…12 V y 0…2 A; am, d: amperímetro; te, tr, ac, ce: teslámetro encendido, su alcance, campo alterno y mando de cero (mT)
const initState=()=>({ori:0,p:{z:0,r:0},on:true,u:[12,1.94],am:true,d:'DCA10',te:true,tr:0,ac:0,ce:0});let S=initState(); // al abrir, todo encendido: 2 A por la bobina y la punta de la sonda en su centro
/* ================= física ================= */
const MU0=4e-7*Math.PI,RC=.20,NESP=100,RCOIL=2.1,RSER=.08,KI=1.03; // radio medio y vueltas de la bobina; su resistencia y la del resto del circuito; KI: lo que da de más el mando de corriente de la fuente
const BE=[.018,.013]; // campo de la Tierra a lo largo de z y de ρ, en mT
const WCORE=.003; // m: grosor efectivo de cada uno de los nueve hilos con los que se reparte el devanado en el cálculo del campo
// Integrales elípticas completas K y E, por la media aritmético-geométrica
function ellKE(m){let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=m/2,p=1;for(let i=0;i<14&&Math.abs(c)>1e-15;i++){const an=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=an;p*=2;s+=p*c*c/2}const K=Math.PI/(2*a);return [K,K*(1-s)]}
// Campo de una espira de radio R por la que pasa 1 A, en el punto (z, ρ): [Bz, Bρ] en teslas. A menos de WCORE del hilo (la sonda puede cruzar el devanado) el campo no crece más, como en un haz de hilos de ese grosor
function loopB(R,z,r){const a2=(R+r)*(R+r)+z*z,b2=Math.max(WCORE*WCORE,(R-r)*(R-r)+z*z),[K,E]=ellKE(1-b2/a2),C=MU0/(2*Math.PI*Math.sqrt(a2));return [C*(K+(R*R-r*r-z*z)/b2*E),r<1e-7?0:C*z/r*(-K+(R*R+r*r+z*z)/b2*E)]}
// La bobina: sus N vueltas repartidas por la sección del devanado
function coilB(z,r,I){let bz=0,br=0;for(const dR of[-.006,0,.006])for(const dz of[-.0073,0,.0073]){const b=loopB(RC+dR,z-dz,r);bz+=b[0];br+=b[1]}return [bz*NESP*I/9,br*NESP*I/9]}
const corr=()=>S.on?Math.min(S.u[1]*KI,S.u[0]/(RCOIL+RSER)):0;
// Lo que marca el teslámetro, en mT: la componente del campo a lo largo de la varilla, en la punta, más el campo de la Tierra y el desajuste del cero
function tesla(){if(S.ac)return 0;const [bz,br]=coilB(SV.z/100,SV.r/100,corr()),c=-Math.cos(SV.th),s=Math.sin(SV.th);return (bz*c+br*s)*1e3*LAB.g[1]+BE[0]*c+BE[1]*s+LAB.off+S.ce}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
// el cable del amperímetro está en el borne de 10 A: los alcances de mA no reciben corriente
function mide(){const I=corr(),p=AMM.p();let ch=AMM.lee(p.id==='DCA10'?baila(I*LAB.g[0],p):p.fn==='OHM'?null:0);ch=TES.lee(tesla()+gauss()*.33*[.01,.1,1][S.tr],S.tr)||ch;if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= lo que suena ================= */
// el pie de la sonda al deslizarse por la mesa
SON.capa('pi',{r:'m',f:[['bandpass',520,.8],['lowpass',1900]],g:.20,p:()=>SNO.pie()});
/* ================= la sonda: dónde está y cómo se mueve ================= */
const PSTEP=.5,LAY={S:{bob:[.120,.120],tes:[-.312,-.200,.16],fu:[.505,-.172,-.36],amm:[.352,.232,-.20],reg:[-.345,.290,.012],rf:.60,rm:-.34,atr:(a,b)=>{const x=Math.max(-.176,b.x-.062);return [[a.x,a.z-.014,a.y],[a.x-.002,a.z-.036,.170],[a.x-.014,a.z-.056,.060],[a.x-.044,a.z-.056],[(a.x+x)/2-.02,a.z-.024],[x+.004,a.z+.040],[x,b.z+.004],[Math.min(x,-.150),-.150],[-.205,-.082],[-.290,-.068],[-.352,-.078],[-.371,-.150,.058]]}},
 // En vertical, como en apaisado: la bobina y la sonda delante, casi de lado; detrás, a la izquierda, el teslámetro y la fuente, donde no estorban a la sonda ni atravesada; al pie, a la izquierda, el amperímetro, y la regla
 T:{bob:[.250,.250],gi:.25,tes:[-.440,-.355,.06],fu:[-.195,-.360,0],amm:[-.336,.525,.06],reg:[-.165,.612,0],ro:{tes:[-.338,-.281],amm:[-.190,.528]},rf:-.10,rm:-.40,
  // el cable de la sonda. A lo largo del eje: va cayendo por la izquierda del mango mientras gira hacia atrás, con más vuelo cuanto más sitio le queda, y sigue por la mesa al frente del teslámetro
  eje:a=>{const k=cl((a.x+.36)/.18,0,1),b=[a.x-.062-.118*k,a.z-.245],e=[-.486,-.200],l=(t,v)=>[b[0]+(e[0]-b[0])*t,b[1]+(e[1]-b[1])*v];return [[a.x-.012,a.z+.002,a.y-.001],[a.x-.037-.013*k,a.z-.007,.214],[a.x-.055-.030*k,a.z-.053,.166],[a.x-.060-.055*k,a.z-.118,.096],[a.x-.060-.085*k,a.z-.184,.033],b,l(.34,.28),l(.70,.62),e,[-.502,-.245],[-.506,-.270,.018],[-.5065,-.290,.045]]},
  // atravesada: da media vuelta en el aire, por encima de la fuente si está ahí, y vuelve por delante de los dos aparatos
  atr:a=>{const b=[a.x-.108,Math.max(a.z+.090,-.290)],e=[-.460,-.232],l=(t,v)=>[b[0]+(e[0]-b[0])*t,b[1]+(e[1]-b[1])*v];return [[a.x-.010,a.z-.026,a.y-.001],[a.x-.034,a.z-.043,.216],[a.x-.062,a.z-.031,.198],[a.x-.079,a.z+.004,.166],[a.x-.088,a.z+.040,.090],[a.x-.096,a.z+.068,.020],b,l(.35,.45),l(.70,.85),e,[-.496,-.246],[-.505,-.268,.018],[-.5065,-.290,.045]]}}};let LK='';
const SV={z:0,r:0,th:Math.PI,v:0,m:0},thO=()=>S.ori?Math.PI/2:Math.PI,cl2=(z,r)=>[cl(z,0,RJ.z),cl(r,0,RJ.r)],gi=()=>LAY[LK].gi||0,gir=(a,c)=>{const g=gi(),k=Math.cos(g),s=Math.sin(g);return [a*k+c*s,c*k-a*s]}, // gi: lo que está girado sobre la mesa todo el conjunto de la bobina, su rejilla y la sonda
 aSc=(z,r)=>{const c=LAY[LK].bob,[x,y]=gir(-z/100,-r/100);return [c[0]+x,c[1]+y]},deSc=p=>{const c=LAY[LK].bob,g=gi(),k=Math.cos(g),s=Math.sin(g),x=p.x-c[0],z=p.z-c[1];return [(z*s-x*k)*100,-(x*s+z*k)*100]};
// Al girar la sonda, su pie describe un arco alrededor de la punta. ¿Queda libre el teslámetro? (z, r, en cm)
function giraLibre(z,r){const [x0,z0]=aSc(z,r),M=TES.g.matrixWorld.clone().invert(),{xp,zp,r:rb}=SNH,v=V3();for(let i=0;i<=16;i++){const t=Math.PI*(1-i/32)+gi(),c=Math.cos(t),s=Math.sin(t);v.set(x0+xp*c+zp*s,0,z0-xp*s+zp*c).applyMatrix4(M);const dx=Math.max(0,Math.abs(v.x)-TE.W/2-.014),dz=Math.max(0,v.z-.050,-v.z-TE.D-.050);if(Math.hypot(dx,dz)<rb+.004)return false}return true}
// el punto más cercano, hacia el eje y la bobina, desde el que se puede girar
function giro(z,r){for(let t=0;t<1;t+=.04){const a=z+(4-z)*t*(z>4),b=r*(1-t);if(giraLibre(a,b))return [a,b]}return [Math.min(z,4),0]}
let agarra=false,GI=null;
function setP(z,r,pega){[z,r]=cl2(z,r);if(pega){z=Math.round(z/PSTEP)*PSTEP;r=Math.round(r/PSTEP)*PSTEP}if(z===S.p.z&&r===S.p.r&&!pega)return;S.p={z,r};sig()}
function setOri(o){if(o===S.ori)return;S.ori=o;setP(S.p.z,S.p.r,true);rotT();GI=null;sig()}
const rotT=()=>S.ori?RT.tes.pon('CAMPO PERPENDICULAR AL EJE','B_ρ, en militeslas'):RT.tes.pon('CAMPO A LO LARGO DEL EJE','B_z, en militeslas');
function ponSonda(){const [x,z]=aSc(SV.z,SV.r);SNO.sit(x,z,SV.th+gi());marca();cable('S');fantasmaA()}
// mientras cruza el devanado, la bobina se transparenta
let ghT=0,gh=0;const fantasmaA=()=>{ghT=SV.z<2.2&&SV.r<20.8&&Math.sin(SV.th)>.30?.46:0};
let tMide=0;
function mueveSonda(dt){const tt=thO();let [gz,gr]=[S.p.z,S.p.r];const et=tt-SV.th;let gira=false;
 if(Math.abs(et)>1e-3){if(!GI)GI=giro(SV.z,SV.r);if(!agarra)[gz,gr]=GI;gira=agarra||Math.hypot(gz-SV.z,gr-SV.r)<.6}else GI=null;
 const ez=gz-SV.z,er=gr-SV.r,d=Math.hypot(ez,er),k=agarra?1-Math.exp(-dt/.035):Math.min(1-Math.exp(-dt/.095),d>0?75*dt/d:1);if(d<2e-3&&Math.abs(et)<=1e-3){if(d>0||et||SV.v>0){SV.z=S.p.z;SV.r=S.p.r;SV.th=tt;ponSonda();SV.v=0;SON.pon('pi',0,1,.05);mide();return true}if(SV.m&&!agarra){if(SV.m>.25)SON.apoya(SNO.pie(),.24*Math.min(1,SV.m));SV.m=0}return false}
 const z0=SV.z,r0=SV.r,t0=SV.th;SV.z+=ez*k;SV.r+=er*k;if(gira)SV.th+=Math.sign(et)*Math.min(Math.abs(et),Math.max(.004,Math.abs(et)*(1-Math.exp(-dt/.16))),2.6*dt);const v=Math.hypot(SV.z-z0,SV.r-r0,(SV.th-t0)*31)/Math.max(dt,1e-3);SV.v=v;SV.m=Math.max(SV.m,v/40);SON.pon('pi',Math.min(1,v/45),.8+.4*Math.min(1,v/60),.05);ponSonda();const n=performance.now();if(n-tMide>90){tMide=n;mide()}return true}
/* ----- el punto en el que se mide: bajo la punta, un aro rojo en la rejilla y dos líneas hasta las escalas, para leer z y ρ. Se ven siempre, aunque haya algo delante ----- */
const MK=(()=>{const G=augN(new THREE.Group()),f=o=>new THREE.MeshBasicMaterial({color:lin('#d0321f'),transparent:true,opacity:o,depthWrite:false,depthTest:false,toneMapped:false}),a=f(.95),b=f(.60),P=(g,m,o,y=.0010)=>{const q=augN(new THREE.Mesh(g,m));q.renderOrder=o;q.position.y=y;q.frustumCulled=false;return q},ho=g=>g.rotateX(-Math.PI/2);
 G.add(P(ho(new THREE.RingGeometry(.0043,.0064,40)),a,7),P(ho(new THREE.CircleGeometry(.0016,18)),a,7));const pl=P(new THREE.CylinderGeometry(.0005,.0005,CMG.y-.004,6),b,7,CMG.y/2);G.add(pl);SC.add(G);const L=['r','z'].map(()=>{const q=P(ho(new THREE.PlaneGeometry(1,1)),b,6);SC.add(q);return q});
 return {G,L,ver(v){G.visible=v;for(const q of L)q.visible=v}}})();
function marca(){const {z,r}=SV,p=(q,a,c,l,m)=>{const [x,y]=aSc(a,c);q.position.set(x,.0010,y);q.rotation.y=gi();q.scale.set(l,1,m)},[x,y]=aSc(z,r),[a,b]=MK.L;MK.G.position.set(x,0,y);p(a,z,(r-RJ.re-.7)/2,.0016,Math.max(1e-4,(r+RJ.re+.7)/100));p(b,(z+RJ.z+.7)/2,r,Math.max(1e-4,(RJ.z+.7-z)/100),.0016)}
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
const luces=()=>FU.lim(S.on&&S.u[1]*KI<S.u[0]/(RCOIL+RSER)-1e-6);
function setU(i,v){const K=[FU.V,FU.A][i];v=cl(v,0,K.v1);if(v===S.u[i])return;SON.gira(FU.cen(),(v-S.u[i])/K.v1);S.u[i]=v;K.pon(v);luces();mide();if(AUGON)augSync();sig()}
function enchufa(){S.on=!S.on;FU.pon(S.on);SON.palanca(FU.cen(),.8);luces();TES.ya();mide();if(AUGON)augSync();sig()}
function enchufaT(){S.te=!S.te;TES.pon(S.te);SON.palanca(TES.cen(),.8);TES.ya();mide();sig()}
function setTr(v){v=cl(Math.round(v),0,2);if(v===S.tr)return;S.tr=v;TES.R.pon(v);TES.ya();SON.muesca(TES.cen(),.8,1.2);mide();sig()}
function setAc(v){S.ac=v?1:0;TES.sw(S.ac);TES.ya();SON.palanca(TES.cen(),.5);mide();sig()}
const ZST=.0012; // mT por grado del mando de cero, que da varias vueltas
function setCe(v){v=cl(v,-1.5,1.5);if(v===S.ce)return;SON.gira(TES.cen(),(v-S.ce)/.7);S.ce=v;TES.Z.pon(v/ZST);mide();sig()}
function setDial(id){if(S.d===id)return;const dc=AMM.p().i===podP('na',id).i;S.d=id;AMM.set(id);if(dc)SON.tecla(AMM.g.position,1.2);else SON.muesca(AMM.g.position,.7,1.4);mide();sig()}
function enciende(){S.am=!S.am;AMM.enc(S.am);SON.boton(AMM.g.position,.8);mide();sig()}
/* ================= disposición y cables ================= */
const enA=(o,x,z,y)=>{const p=hacia(o.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,p.y,p.z]};
const K=k=>({P:()=>[FU.sal(FU.cl.p),BOB.j(2)],M:()=>[BOB.j(1),AMM.sal(AMM.cl['10A'])],N:()=>[AMM.sal(AMM.cl.COM),FU.sal(FU.cl.n)],S:()=>[SNO.cab(),TES.son()]})[k]();
// El de la sonda: a lo largo del eje, cae del mango hacia un lado y vuelve al frente del teslámetro; atravesada, cae por detrás y viene al frente por el pasillo que queda entre el teslámetro y el pie de la sonda
const rS=.0026,hor=d=>{const h=V3(d.x,0,d.z);return h.lengthSq()>1e-4?h.normalize():V3()},nS=30;
const viaS=([A,Z])=>{const f=(E,l)=>E.p.clone().addScaledVector(E.d,l),q=sst(0,1,(Math.PI-SV.th)/(Math.PI/2)),u=P=>new THREE.CatmullRomCurve3(P,false,'centripetal').getSpacedPoints(nS),a=u((LAY[LK].eje?LAY[LK].eje(A.p).map(([x,z,h])=>[x,h||rS+.0002,z]):tendido(f(A,.014),hor(A.d),f(Z,.014),hor(Z.d),undefined,rS+.0002,.05)).map(p=>V3(...p)));if(LAY[LK].eje)a[0].copy(f(A,.014));const P=c=>{if(LAY[LK].eje)return c.slice(1,-1).map(p=>[p.x,p.y,p.z]);const M=TES.g.matrixWorld,I=M.clone().invert(),X=TE.W/2+.0340,Y=.2220,Z=.0230;for(let i=1;i<c.length-1;i++){const p=c[i].applyMatrix4(I),dx=X-p.x,dz=Z-p.z,dy=Y-p.y;if(dx>0&&p.x>-X&&dz>0&&p.z>-TE.D-.045&&dy>0){const m=Math.min(dx,dz,dy);if(m===dx)p.x=X;else if(m===dz)p.z=Z;else p.y=Y}}
  // y si entre dos puntos se corta una esquina, se añade otro que la rodea
  const o=[];for(let i=1;i<c.length-1;i++){o.push(c[i]);const a=c[i],b=c[i+1];if(i<c.length-2&&[.25,.5,.75].some(t=>{const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t,z=a.z+(b.z-a.z)*t;return x<X-.010&&x>-X&&z<Z-.010&&z>-TE.D-.045&&y<Y-.010}))o.push(V3(X+.010,(a.y+b.y)/2,Z+.010))}return o.map(p=>{p.applyMatrix4(M);return [p.x,p.y,p.z]})}; // lo que quedaría dentro del teslámetro sale por el lado más cercano: el frente, el costado o la tapa
 if(q<.001)return P(a);
 const y=rS+.0002,b=u(LAY[LK].atr(A.p,SNO.pie()).map(([x,z,h])=>V3(x,h||y,z)));b[0].copy(f(A,.014));return P(a.map((p,i)=>p.lerp(b[i],q)))};
// como redA, pero por el canto izquierdo de la mesa: a la altura z, por los puntos v
const redI=(A,z,v)=>{const x=TBL.x0,r=.0032;return [A,{p:V3(x-.0240,-.3000,z),d:V3(0,1,0)},[...v,[x+.0340,r+.0002,z],[x+.0070,r+.0036,z],[x-.0095,r+.0012,z],[x-.0215,-.0140,z],[x-.0240,-.0600,z]],{k2:.02,s:.012}]};
const VIA={S:{P:()=>[[.452,.020,-.092],[.432,-.058],[.372,-.014],[.300,.046],[.244,.088]],M:()=>[[.226,.136],[.250,.186],[.262,.236],[.274,.276],[.292,.292],[.306,.020,.272]],N:()=>[[.394,.030,.276],[.414,.306],[.448,.288],[.464,.220],[.462,.130],[.468,.040],[.486,-.040],[.496,.012,-.090]],S:viaS},
 T:{P:()=>[[-.158,.007,-.300],[-.140,-.294],[-.090,-.300],[.010,-.324],[.150,-.330],[.282,-.285],[.372,-.180],[.404,-.030],[.402,.110],[.378,.195],[.346,.012,.228]],M:()=>[[.350,.012,.252],[.385,.268],[.400,.325],[.372,.410],[.290,.485],[.160,.535],[.000,.560],[-.150,.580],[-.280,.604],[-.340,.604],[-.367,.016,.580]],N:()=>[[-.311,.026,.579],[-.313,.608],[-.345,.632],[-.394,.620],[-.426,.560],[-.436,.440],[-.440,.300],[-.443,.150],[-.434,.010],[-.400,-.090],[-.334,-.164],[-.262,-.216],[-.206,-.256],[-.164,-.280],[-.140,-.290],[-.133,.008,-.303]],S:viaS}};
function cable(k){const e=K(k),v=VIA[LK][k](e);(k==='S'?HS:HZ).set(k,...e,v.length?v:null,LK!=='T'?{}:k==='N'?{sobre:[[HZ,'P'],[HZ,'M']]}:k==='S'?{sobre:[[HZ,'N'],[HZ,'P']]}:{})}
// en vertical, las letras de los dos rótulos cuentan para el encuadre
DESK.more=()=>LK==='T'?[RT.tes,RT.amm].flatMap(q=>{q.updateMatrixWorld();const b=letras(q),{width:w,height:h}=q.geometry.parameters;return [b[0],b[2]].map(t=>V3((t-.5)*w,0,(b[3]-.5)*h).applyMatrix4(q.matrixWorld))}):[];
function layout(){LK=TALL?'T':'S';const L=LAY[LK];BOB.sit(...L.bob,gi());TES.sit(...L.tes);FU.sit(...L.fu);AMM.sit(...L.amm);CUA.position.x=L.bob[0];CUA.position.z=L.bob[1];CUA.rotation.y=gi();ponRegla();for(const k of['P','M','N'])cable(k);GI=null;ponSonda();
 for(const q of HR.B.casters)q.userData.noFit=LK==='T';for(const [i,o] of[TES,FU].entries())HR.set('R'+(i+1),...(L.ri?redI(o.red(),...L.ri[i]):redA(o.red(),i?L.rf:L.rm,[])));
 const an=LK==='S'&&ANCHA();for(const [k,o,d,w] of[['tes',TES,.056,[[-.480,.016,1.25],[-.462,.016,1.12]]],['amm',AMM,.088,[[.606,.236,1.25],[.290,.332,1.25],[.246,.303,1.1]]]]){const a=o.g.rotation.y,p=hacia(o.W,0,0,d);rotula(RT[k],an?w.map(([x,z,e])=>[x,z,a,e]):[L.ro?[...L.ro[k],a,1.2]:[p.x,p.z,a,1]])}if(AUGON)augSync(); // los rótulos: en una ventana ancha, a un lado de cada aparato, porque delante los tapan la sonda y el panel; en el móvil, donde no los cruza ningún cable
 // el encuadre de partida deja sitio para la sonda en sus posiciones extremas
 DESK.extra=[];for(const [z,q,t] of[[20,0,0],[20,24,0],[0,24,0],[20,24,1],[0,24,1]]){const [x0,z0]=aSc(z,q),P=t?[[0,CMG.y+.012,-.420],[-SNH.r-.048,.0002,-SNH.xp],[-.048,SNH.h,-SNH.xp]]:[[-.420,CMG.y+.012,0],[-.470,.0040,0],[-SNH.xp,.0002,-SNH.zp+SNH.r],[-SNH.xp,SNH.h,-SNH.zp]];for(const [a,b,c] of P){const [x,z]=gir(a,c);DESK.extra.push(V3(x0+x,b,z0+z))}}}
/* ================= vistas ================= */
const VW={get S(){return [-.30,ANCHA()?.52:.60]},T:[0,.55],P:[0,.52]};
function applyState(){[FU.V,FU.A].forEach((v,i)=>v.pon(S.u[i]));FU.pon(S.on);luces();TES.pon(S.te);TES.R.pon(S.tr);TES.Z.pon(S.ce/ZST);TES.sw(S.ac);TES.ya();AMM.set(S.d);AMM.enc(S.am);Object.assign(SV,{z:S.p.z,r:S.p.r,th:thO(),v:0,m:0});GI=null;SON.pon('pi',0,1,.05);rotT();if(LK)ponSonda();gh=ghT;BOB.vela(gh);if(AUGON)augSync();mide();invalidate()}
let quieto=false; // para las pruebas: solo avanza con pasa()
function paso(dt,si){if(quieto&&si!=="pasa")return false;let r=mueveSonda(dt);if(mueveRegla(dt))r=true;if(AUGON){const a=COR.anda(true,dt),b=CBO.anda(dt);if(a||b)r=true}if(gh!==ghT){const e=ghT-gh;gh=Math.abs(e)<.01?ghT:gh+e*(1-Math.exp(-dt/.12));BOB.vela(gh);r=true}return r}
/* ================= lo que no se ve: corriente y campo B ================= */
const COR=corrientes(HZ,['P','M','N']),CBO=campoAro(BOB,(z,q)=>coilB(z,q,1));HZ.on=()=>{if(AUGON)COR.pon()};
function augSync(){const k=AUGON?corr()/2:0,v=k>.008;if(AUGON)COR.pon();for(const n of['P','M','N'])COR.set(n,k);if(!v)COR.anda(false,0);CBO.ver(v);if(v)CBO.pon(k);invalidate()}
/* ================= medida del diámetro: la regla pasa de la mesa a la bobina ================= */
// Se apoya en los bloques de los lados, contra la cara de los bornes: su canto graduado queda justo por el diámetro, con el cero en la marca del centro del devanado. t: 0, en la mesa; 1, en la bobina
const MR={on:false,t:0,prev:null,G:marcasR(BOB)},mrA=V3(),mrB=V3(),mrQ=new THREE.Quaternion(),mrR=new THREE.Quaternion(),mrS=V3(1,1,1),mrM=new THREE.Matrix4();
const mrFin=()=>mul(BOB.W,new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(1,0,0),V3(0,-1,0)).setPosition(HC.w/2+.0001,CMG.y+.0002,CMG.R));
function ponRegla(){const t=MR.t,[x,z,a]=LAY[LK].reg;if(t<=0){REG.sit(x,z,a);return}const F=mrFin();mul(MX(x,0,z,0,a)).decompose(mrA,mrQ,mrS);F.decompose(mrB,mrR,mrS);
 // se levanta hacia delante, da la vuelta por delante de la bobina y llega a ella de lado, sin rozar nada
 const c=RGL.L/2,ca=mrA.clone().add(V3(c,0,0).applyQuaternion(mrQ)),cb=mrB.clone().add(V3(c,0,0).applyQuaternion(mrR)),k=sst(0,1,t),P=new THREE.CatmullRomCurve3([ca,V3(ca.x*.55+cb.x*.45+.05,CMG.y+.12,Math.max(ca.z,cb.z+.30)+(LK==='S'?.26:.02)),V3(cb.x+gir(.13,.34)[0],CMG.y+.09,cb.z+gir(.13,.34)[1]),cb],false,'catmullrom',.5).getPoint(k),q=mrQ.clone().slerp(mrR,sst(.14,.62,k));
 P.sub(V3(c,0,0).applyQuaternion(q));mrM.compose(P,q,mrS.set(1,1,1)).decompose(REG.g.position,REG.g.quaternion,REG.g.scale);REG.g.updateMatrixWorld(true);REG.W.copy(REG.g.matrixWorld);SOM.sucio=true}
function mueveRegla(dt){const f=MR.on?1:0;if(MR.t===f)return false;MR.t=f?Math.min(1,MR.t+dt/1.25):Math.max(0,MR.t-dt/1.15);ponRegla();if(MR.t===f)SON.madera(f?BOB.cen():REG.pto(.25),f?.30:.42,f?1.5:1);return true}
const mrVista=()=>{const t=Math.tan(CAM.fov*DEG/2),n=rumbo(BOB.W,1,0,0);return [hacia(BOB.W,.02,CMG.y-.030,-.045),Math.max(.300/t,.310/(t*CAM.aspect))+.06,Math.atan2(n.x,n.z)+.22,.30]};
function mide2R(v){v=!!v;if(v===MR.on)return;MR.on=v;MR.G.visible=v;document.body.classList.toggle('r2',v);MK.ver(!v);MRB.classList.toggle('on',v);if(v){MR.prev={az,el,dist,tg:TG.clone(),touched,zb};zb=null;flyTo(...mrVista())}else{const p=MR.prev;zb=p.zb;flyTo(p.tg,p.dist,p.az,p.el);touched=p.touched}SON.apoya(REG.pto(.25),.25);mcSync();invalidate()}
const MRB=document.createElement('div');MRB.className='calov r2b';MRB.innerHTML='<div class="ch"><h3>Diámetro 2<i>R</i> de la bobina, con la regla</h3><button class="x" type="button">Cerrar</button></div>';$('.left .card').appendChild(MRB);MRB.querySelector('.x').onclick=()=>mide2R(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')mide2R(false)});
function reinicio(){mide2R(false);S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(Array.isArray(x.g)&&x.g.length===2&&x.g.every(v=>n(v,.99,1.01))&&n(Math.abs(x.off),.05,.16)))return;LAB={g:x.g.slice(),off:x.off};const i=initState(),p=s.p||{},u=s.u||[],q=(v,a,b,d)=>n(v,a,b)?v:d,m=(v,b)=>Math.round(q(v,0,b,0)/PSTEP)*PSTEP;
 S={ori:s.ori===1?1:0,p:{z:m(p.z,RJ.z),r:m(p.r,RJ.r)},on:s.on!==false,u:[q(u[0],0,12,i.u[0]),q(u[1],0,2,i.u[1])],am:s.am!==false,d:podP('na',s.d)?s.d:i.d,te:s.te!==false,tr:Math.round(q(s.tr,0,2,0)),ac:s.ac?1:0,ce:q(s.ce,-1.5,1.5,0)}}
/* ================= piezas que se manejan ================= */
const aRej=()=>{const p=planePt(V3(0,1,0),V3());if(!p)return;const [z,r]=deSc(p);if(z>-.6&&z<RJ.z+.6&&r>-.6&&r<RJ.r+.6)setP(z,r,true)}; // un toque en la rejilla lleva la punta a ese punto
const KEYS={bob:{des:1,tap:aRej,dbl:()=>[BOB.cen(),.62,gi()-.50,.30]},rej:{des:1,tap:aRej,dbl:()=>{const [x,z]=aSc(11,7);return [V3(x,0,z),.70,gi(),1.40]}},fu:{dbl:()=>FU.vista()},fus:{des:1,tap:enchufa,dbl:()=>FU.detras()},tew:{des:1,tap:enchufaT,dbl:()=>TES.detras()},tes:{dbl:()=>TES.vista()},teS:{des:1,tap(){setAc(!S.ac)},dbl:()=>TES.vista()},
 son:{mar:.6,grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const [z0,r0]=deSc(p),a=S.p.z-z0,b=S.p.r-r0;agarra=true;return {move(){const q=planePt(n,h.point);if(q){const [z,r]=deSc(q);setP(z+a,r+b)}},end(){agarra=false;setP(S.p.z,S.p.r,true)}}},dbl:()=>{const [x,z]=aSc(SV.z,SV.r);const [a,c]=gir(-.10,0);return [V3(x+a,CMG.y*.7,z+c),.62,az,Math.max(el,.55)]}}};
tag(BOB.B,'bob');tag(SNO.B,'son');tag(FU.B,'fu');tag(FU.SW,'fus');tag(TES.B,'tes');tag(TES.T,'teS');tag(TES.SW,'tew');tag(REG.B,'reg');KEYS.reg={tap(){mide2R(true)},dbl:false};
[['fv',FU.V,0,.05,1],['fa',FU.A,1,.01,.25]].forEach(([k,V,i,p,r])=>mandoK(k,V,{get:()=>S.u[i],set:v=>setU(i,v),p,r},()=>FU.vista()));
mandoK('teR',TES.R,{get:()=>S.tr,set:setTr,p:1,r:1},()=>TES.vista());mandoK('teZ',TES.Z,{get:()=>S.ce/ZST,set:v=>setCe(v*ZST),p:4,r:1},()=>TES.vista());
polK(AMM,setDial,enciende);
vivosK(FU);
const HLG={fa:[FU.A.B],ce:[TES.Z.B],so:[SNO.B]};
/* ================= lecturas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
// los dos extremos del diámetro, de cerca, mientras se mide con la regla
const rz=t=>{const e=document.createElement('div');e.className='rz';e.setAttribute('role','img');e.setAttribute('aria-label',t);return e},RZ=[rz('La marca del centro del devanado de un lado, junto al cero de la regla'),rz('La marca del centro del devanado del otro lado, sobre la regla')],BGR=new THREE.Color(0xdfe3e4),
 PRE=mkPin('pinR','','',{cls:'lect fix',draw(br){const M=BOB.W,a=MK.G.visible,b=CBO.G.visible,l=uL.uRoom.value;MK.ver(false);CBO.G.visible=false;uL.uRoom.value=l*1.45;RZ.forEach((e,i)=>drawOrtho(rectIn(e,br,2),hacia(M,.018,CMG.y-.004,i?-CMG.R:CMG.R),rumbo(M,-1,0,0),rumbo(M,0,1,0),.050,{near:.03,far:.05,bg:BGR}));MK.ver(a);CBO.G.visible=b;uL.uRoom.value=l}});
PRE.el.append(fig('Centro del devanado, a un lado',RZ[0]),fig('Centro del devanado, al otro lado',RZ[1]));PRE.zone=false;
/* ================= panel ================= */
// en la cabecera, cómo está puesta la sonda
{const n=document.createElement('div');n.className='tabs';n.id='ptabs';n.setAttribute('role','tablist');n.setAttribute('aria-label','Sonda');[['<span class="pr">a lo largo del </span>eje','<i>B</i><sub>z</sub>'],['atravesada','<i>B</i><sub>ρ</sub>']].forEach(([t,b],i)=>{const e=document.createElement('button');e.type='button';e.className='tab';e.setAttribute('role','tab');e.innerHTML=(i?'':'<span class="pl">Sonda </span>')+t+' · '+b;e.onclick=()=>setOri(i);n.appendChild(e);MC.push(()=>{const on=S.ori===i;if(e._on!==on){e._on=on;e.classList.toggle('on',on);e.setAttribute('aria-selected',on)}})});$('header h1').after(n)}
const cmT=v=>(Math.round(v*10)/10).toString().replace('.',',')+' cm';
mcSl(()=>({l:()=>'<i>z</i> = '+cmT(S.p.z),n:'Posición z de la sonda',a:0,b:RJ.z,s:PSTEP,f:PSTEP,g:()=>S.p.z,w:v=>setP(v,S.p.r,true),hl:'so'}));
mcSl(()=>({l:()=>'<i>ρ</i> = '+cmT(S.p.r),n:'Posición ρ de la sonda',a:0,b:RJ.r,s:PSTEP,f:PSTEP,g:()=>S.p.r,w:v=>setP(S.p.z,v,true),hl:'so'}));
mcSl(()=>({l:()=>'Corriente',n:'Corriente de la fuente',a:0,b:2,s:.01,f:.01,g:()=>S.u[1],w:v=>setU(1,v),hl:'fa'}));
mcSl(()=>({l:()=>'Cero',n:'Cero del teslámetro',a:-.5,b:.5,s:.002,f:.01,g:()=>S.ce,w:setCe,hl:'ce'}));
mcActs([{h:()=>'<span>Girar<span class="lg"> la sonda</span></span>',on:()=>setOri(S.ori?0:1)},{h:()=>'<span><span class="lg">Medir </span>2<i>R</i></span>',on:()=>mide2R(!MR.on),act:()=>MR.on},{h:()=>'<span><span data-l="Encender" data-e="Switch off">'+(S.on?'Apagar':'Encender')+'</span><span class="lg"> fuente</span></span>',on:enchufa}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,MR,mide2R,ponRegla,mueveRegla,CBO,COR,PRE,SV,K,BOB,SNO,REG,TES,FU,AMM,CUA,HZ,HS,HR,RT,LAY,VIA,MK,coilB,corr,tesla,mide,setP,setOri,setU,enchufa,setTr,setAc,setCe,setDial,enciende,enchufaT,layout,cable,giro,giraLibre,ponSonda,pasa(t,h=.016){quieto=true;for(let q=0;q<t-1e-9;q+=h)paso(h,"pasa");invalidate()},sigue(){quieto=false;invalidate()}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({bob:1,rej:1});
