/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: calibración del amperímetro y del teslámetro, y campo coercitivo de cada núcleo
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {gA:u(.004),gT:u(.015),kH:[u(.05),u(.05)]}}
let LAB=newLab();const SESV=1;
// al abrir, todo encendido y el núcleo macizo imanándose por primera vez. part: núcleo que está puesto (0, macizo; 1, de chapas); i: límite de corriente de la fuente; on: encendida; inv: conexión invertida; M: estado de cada núcleo [B dentro del hierro (T), cuánto se ha vencido la histéresis (de −1 a 1)]; db: selector del polímetro; m: lo que se mide con el calibre (0, el lado del núcleo; 1, su ancho; 2, su alto; 3, el grueso de la sonda); q: lo que se abre el calibre (mm)
const initState=()=>({part:0,i:1,v:12,on:1,inv:0,M:[[0,0],[0,0]],db:'DCA10',ini:1,m:0,q:40});let S=initState();
// x: el núcleo, de 0 (puesto) a 1 (fuera, tumbado en la mesa para medirlo)
const D={I:0,gi:0,rel:null,pide:null,b0:0,t0:-1e9,x:0};
/* ================= física ================= */
const RCB=5.3; // las dos bobinas en serie, el amperímetro y los cables (ohmios)
// l: longitud media del circuito magnético (m); s: sección (m²); Hc: campo coercitivo (A/m); H sin histéresis = a·B + b·Bⁿ; b0: lo que tarda en cambiar de rama (T). SG: parte del flujo que se escapa entre las ramas; DE: entrehierro (la sonda y el mal ajuste del yugo, m)
const HNU=[{l:.3640,s:9.0e-4,Hc:254,a:150,b:75.5,n:8.2,b0:.25},{l:.3540,s:9.0e-4,Hc:56,a:60,b:1.9,n:15.2,b0:.20}],SGF=1.30,DEN=.0022,NES=2*600,MU0=4e-7*Math.PI;
const hAn=(c,b)=>{const u=Math.abs(b);return Math.sign(b)*(c.a*u+c.b*Math.pow(u,c.n))};
// lleva el núcleo k de NI0 a NI1 amperios-vuelta por el camino que le toca según su historia
function imana(k,A0,A1){const c=HNU[k],M=S.M[k],Hc=c.Hc*LAB.kH[k],n=Math.max(1,Math.ceil(Math.abs(A1-A0)/8)),g=DEN/(SGF*MU0);let [b,x]=M;for(let j=1;j<=n;j++){const NI=A0+(A1-A0)*j/n,s=Math.sign(A1-A0),b1=b,x1=x,xi=u=>s+(x1-s)*Math.exp(-Math.abs(u-b1)/c.b0),f=u=>c.l*(hAn(c,u)+Hc*xi(u)/(1+Math.pow(Math.abs(u)/1.75,6)))+u*g-NI;
  // f crece con u: se busca el cero a partir de b, hacia el lado al que va la corriente
  let p=b1,q=b1+s*.02;if(f(p)*s>=0)continue;let w=0;while(f(q)*s<0&&w++<60){p=q;q+=s*.02*(1+w*.3)}for(let i=0;i<26;i++){const m=(p+q)/2;if(f(m)*s<0)p=m;else q=m}b=(p+q)/2;x=xi(b)}M[0]=b;M[1]=x}
const con=()=>S.on&&!SRB.sinRed,Ifu=()=>con()?Math.min(S.i,S.v/RCB):0,unido=()=>!D.rel&&MOV.every(q=>q.u>=1),listo=()=>unido()&&!D.x,Ib=()=>unido()?(S.inv?-1:1)*Ifu():0;
// la corriente ha cambiado: el núcleo sigue su camino, si está puesto. Al soltar los cables pasa antes por cero
function actua(){const I=Ib();if(I===D.I)return;if(D.x>0){D.I=I;return}const k=D.k;if(I*D.I<0){imana(k,NES*D.I,0);D.I=0}imana(k,NES*D.I,NES*I);D.I=I}
const Bent=()=>D.rel||D.x>0?0:S.M[D.k][0]/SGF; // campo en el entrehierro, donde está la sonda
// lo que marca el teslámetro tarda un poco en llegar al valor nuevo: va de b0 al valor actual desde el instante t0
const Bya=()=>{const b=Bent();return b+(D.b0-b)*Math.exp(-(performance.now()-D.t0)/170)},desde=()=>{D.b0=Bya();D.t0=performance.now()},quieta=()=>{D.t0=-1e9};
/* ================= mover cosas ================= */
let tS=0;const sigue=()=>{clearTimeout(tS);let n=0;const f=()=>{mide();if(++n<6)tS=setTimeout(f,170)};tS=setTimeout(f,60)},sig=()=>{desde();actua();mcSync();sigue();invalidate()};SRB.alRed=()=>sig();
function setI(v){v=cl(v,0,2);if(v===S.i)return;S.i=v;SRB.A.pon(v);sig()}
function setV(v){v=cl(v,0,12);if(v===S.v)return;S.v=v;SRB.V.pon(v);sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;S.on=v;SRB.pon(v);SON.boton(SRB.g.position,1.1);sig()}
function setDb(id){if(id===S.db)return;S.db=id;MIB.set(id);SON.dial(MIB.g.position);sig()}
// invertir la conexión: la clavija roja y la azul cambian de borne
function invierte(){if(!listo())return;S.inv=S.inv?0:1;for(const q of MOV)q.va();sig()}
// cambiar de núcleo: antes, la corriente a cero
// si se pulsa una pestaña mientras se cambian los núcleos, o mientras se mide el que está fuera, queda pedida (D.pide): se marca ya y se cambia al acabar
function setPart(p){if(D.rel||D.x>0||CM.on){D.pide=p===S.part?null:p;if(D.pide!=null&&CM.on)CM.hide();mcSync();return}D.pide=null;if(p===S.part)return;desde();S.part=p;if(S.i){S.i=0;SRB.A.pon(0)}actua();D.rel={a:D.k,b:p,u:0};sig()}
/* ----- piezas en movimiento ----- */
const MOV=[],QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1),MB=new THREE.Matrix4(),UP=V3(0,1,0);
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
// clavijas de la fuente: salen de frente, se cruzan por fuera y entran en el otro borne
const bor12=i=>mul(SRB.W,SRB.F,MX(...F12[(i?1:0)===(S.inv?1:0)?'p':'n'],.0016));
CPS.forEach((O,i)=>{const q={O,u:1,A:new THREE.Matrix4(),pon(){pon(O,bor12(i))},va(){q.A.copy(O.W);q.u=0;SON.saca(O.g.position.clone(),1)},paso(dt){if(q.u>=1)return false;const a=q.u;q.u=Math.min(1,a+dt/1.05);const u=q.u,B=bor12(i),k=sst(.22,.78,u),h=.046*(sst(0,.26,u)-sst(.74,1,u)),n=V3().setFromMatrixColumn(B,2),x=V3().setFromMatrixColumn(B,0);q.A.decompose(PA,QA,VS);B.decompose(PB,QB,VS);PA.lerp(PB,k).addScaledVector(n,h).addScaledVector(x,(i?-1:1)*.027*Math.sin(Math.PI*k));MB.compose(PA,QB,ES);pon(O,MB);cable(i?'A3':'A1');if(a<.93&&u>=.93)SON.enchufa(O.g.position.clone(),1);if(u>=1){q.pon();cable(i?'A3':'A1');if(MOV.every(m=>m.u>=1)){COR.pon();sig();if(BAKE.done)BAKE.request(520);mcSync()}}return true}};MOV.push(q)});
/* ----- el relevo de los núcleos. En su sitio: la U metida en el pie y el yugo apoyado por la izquierda en la rama y por la derecha en la sonda -----
   v: 0, el núcleo k está puesto; 1, espera en el sitio E de la mesa, con las bobinas levantadas y la sonda apartada. Primero se va el yugo, luego la sonda, suben las bobinas y sale la U por delante */
const TILT=()=>Math.atan2(HI.d+.0002,HI.W/2+HI.ex-(LAY[LK].ph?.0126:.0044)); // lo que se inclina el yugo, apoyado en la sonda
function coloca(k,v,E=LAY[LK].es){const N=NUH[k],H=N.H,yp=HI.b0+H,Q=LAY[LK],a0=PIE.g.rotation.y,L=(m,p)=>p.applyMatrix4(m),TIL=TILT();
 // la U
 {const s1=sst(.44,.58,v),s2=sst(.54,.90,v),s3=sst(.86,.97,v),A=L(PIE.W,V3(0,HI.b0,0)),B=V3(E[0],.0004,E[1]),M=L(PIE.W,V3(Q.mx||.010,0,.175)),C=new THREE.CatmullRomCurve3([V3(A.x,0,A.z),V3(M.x,0,M.z),V3(B.x,0,B.z)],false,'centripetal'),p=C.getPointAt(s2),y=HI.b0+.030*s1;p.y=s2<=0?y:lerp(HI.b0+.030,.030,sst(0,.4,s2))+Q.al*sst(.30,.55,s2)*(1-sst(.72,1,s2))-(.030-.0004)*s3;pon(N.U,mul(MX(p.x,p.y,p.z),MX(0,0,0,0,lerp(a0,E[2],sst(.1,.9,s2)))))}
 // el yugo
 {const s1=sst(0,.12,v),s2=sst(.12,.42,v),s4=sst(.92,1,v),A=L(PIE.W,V3(0,yp+.0504,0)),B=V3(E[0],H+.060+Q.al,E[1]),p=A.clone().lerp(B,s2);p.y+=.050*Math.sin(Math.PI*s2);if(v<=0)pon(N.Y,mul(PIE.W,MX(-HI.W/2,yp+.0004,0),MX(0,0,0,0,0,TIL),MX(HI.W/2,0,0)));else{const t=TIL*(1-s1),q=mul(PIE.W,MX(-HI.W/2,yp+.0004,0),MX(0,0,0,0,0,t),MX(HI.W/2,0,0));q.decompose(PA,QA,VS);if(s2<=0){PA.y+=.050*s1;MB.compose(PA,QA,ES);pon(N.Y,MB)}else{p.y-=s4*(.0592+Q.al);pon(N.Y,mul(MX(p.x,p.y,p.z),MX(0,0,0,0,lerp(a0,E[2],s2))))}}}
 COB.g.position.set(PIE.g.position.x,.158*sst(.24,.46,v),PIE.g.position.z);COB.g.rotation.y=a0;COB.g.updateMatrixWorld(true);COB.W.copy(COB.g.matrixWorld);
 D.gi=sst(.11,.30,v);PRB.gira(-Q.gp*D.gi);PRB.b.position.y=HI.H[k]-HI.H[0];PRB.g.updateMatrixWorld(true)}
// el núcleo k, con su yugo encima, de pie en la mesa: P, [x, z, giro]; h, lo que está levantado
function espera(k,P,h=0){const N=NUH[k];pon(N.U,mul(MX(P[0],.0004+h,P[1]),MX(0,0,0,0,P[2])));pon(N.Y,mul(MX(P[0],N.H+.0008+h,P[1]),MX(0,0,0,0,P[2])))}
const lerp=(a,b,t)=>a+(b-a)*t;
/* ----- el núcleo, fuera, para medirlo: tumbado en la mesa, con la U detrás y el yugo delante, y las bobinas apoyadas en el pie -----
   x: 0, puesto; 1, tumbado. Se va el yugo, se aparta la sonda, suben las bobinas, sale la U y las bobinas bajan. f: lo que está girado en la mesa, para medir su alto; g: la sonda, de vuelta a su sitio, para medir su grueso */
const RX9=MX(0,0,0,Math.PI/2),HTO=k=>HI.H[k]+HI.a+.0002,mesaN=()=>{const q=LAY[LK].me;return MX(q[0],0,q[1],0,q[2])}; // HTO: alto del núcleo con su yugo; mesaN: el centro del núcleo tumbado
const enLa=(m,O,A,u,r)=>{m.decompose(PB,QB,VS);PA.copy(A.p).lerp(PB,u);QA.copy(A.q).slerp(QB,r);MB.compose(PA,QA,ES);return MB};
function fuera(k,x,f=0,g=0){const N=NUH[k],H=N.H,h=HTO(k),a0=PIE.g.rotation.y,F=mul(mesaN(),MX(0,.0154,0,0,f*Math.PI/2)),q0=new THREE.Quaternion().setFromAxisAngle(UP,a0);
 // la U
 {const s1=sst(.36,.48,x),s2=sst(.46,.92,x),m=mul(F,MX(0,0,-h/2-.016*(1-sst(.94,1,x))),RX9),A={p:V3(0,HI.b0+.030*s1,0).applyMatrix4(PIE.W),q:q0};enLa(m,N.U,A,s2,sst(.30,.95,s2));PA.y+=.050*Math.sin(Math.PI*s2)+LAY[LK].al*sst(.20,.45,s2)*(1-sst(.84,1,s2));MB.compose(PA,QA,ES);pon(N.U,MB)}
 // el yugo
 {const s1=sst(0,.10,x),s2=sst(.10,.36,x),s3=sst(.36,.44,x),m=mul(F,MX(0,0,-h/2+H+.0002),RX9),A={p:V3(0,HI.b0+H+.0004+.050*s1,0).applyMatrix4(PIE.W),q:q0};if(s2<=0){const t=TILT()*(1-s1);pon(N.Y,mul(MX(0,.050*s1,0),PIE.W,MX(-HI.W/2,HI.b0+H+.0004,0),MX(0,0,0,0,0,t),MX(HI.W/2,0,0)))}else{enLa(m,N.Y,A,s2,sst(.20,.90,s2));PA.y+=.050*Math.sin(Math.PI*s2)+.110*s2*(1-s3);MB.compose(PA,QA,ES);pon(N.Y,MB)}}
 COB.g.position.set(PIE.g.position.x,.158*sst(.18,.36,x)-(.158+HI.yc-HI.bh-.0002)*sst(.72,.90,x),PIE.g.position.z);COB.g.rotation.y=a0;COB.g.updateMatrixWorld(true);COB.W.copy(COB.g.matrixWorld);
 D.gi=sst(.08,.22,x)*(1-g);PRB.gira(-LAY[LK].gp*D.gi);PRB.b.position.y=HI.H[k]-HI.H[0];PRB.g.updateMatrixWorld(true)}
const hilos=()=>{for(const k of['A2','P1','A3'])cable(k);cableS()};
// lo saca para medirlo, y lo devuelve cuando el calibre ya está en la mesa
let xf=0,xg=0;function saca(dt){const f=sst(.35,1,CM.u[2]),g=sst(0,.8,CM.u[3]);let t=D.x;if(CM.on){if(unido())t=1}else if(CM.s>=1&&!f&&!g)t=0;if(t===D.x&&f===xf&&g===xg)return false;
 const a=D.x,k=D.k;if(!a&&t){desde();if(S.i){S.i=0;SRB.A.pon(0)}actua();D.x=1e-9;sig()}D.x=t>a?Math.min(1,D.x+dt/2.6):Math.max(0,D.x-dt/2.6);const x=D.x,g0=PIE.g.position,U=NUH[k].U.g.position;xf=f;xg=g;
 if(x>0)fuera(k,x,f,g);else coloca(k,0);hilos();
 const S1=[[.44,()=>SON.hierro(NUH[k].Y.g.position,.7)],[.88,()=>SON.capsula(g0,.6)],[.92,()=>SON.hierro(U,.9)],[.997,()=>SON.hierro(U,.5)]],S0=[[.37,()=>SON.hierro(g0,.6)],[.19,()=>SON.capsula(g0,.6)]];for(const [c,s] of x>a?S1:S0)if((a-c)*(x-c)<0||x===c)s();
 if(x===1&&a<1&&CM.on)CM.ME.va();
 if(x===0){SON.yugo(g0);desde();if(D.I)imana(k,0,NES*D.I);COR.pon();if(BAKE.done)BAKE.request(520);sig();if(D.pide!=null){const p=D.pide;D.pide=null;setPart(p)}}return true}
function relevo(dt){const R=D.rel;if(!R)return false;const a=R.u;R.u=Math.min(2,a+dt/2.0);const u=R.u,g=PIE.g.position;if(u<1)coloca(R.a,u,LAY[LK].et);else{const L=LAY[LK],t=sst(.46,.90,u-1);espera(R.a,L.et.map((q,i)=>lerp(q,L.es[i],t)),.012*Math.min(1,4*t,4*(1-t)));if(a<1)SON.hierro(NUH[R.a].U.g.position);coloca(R.b,2-u)}
 for(const [t,f] of[[.90,()=>SON.hierro(NUH[R.a].U.g.position,.8)],[1.52,()=>SON.hierro(g,.6)],[1.76,()=>SON.capsula(g,.6)],[1.90,()=>SON.hierro(NUH[R.a].U.g.position,.6)]])if(a<t&&u>=t)f();
 hilos();
 if(u>=2){espera(R.a,LAY[LK].es);desde();D.k=R.b;D.rel=null;SON.yugo(g);D.I=0;COR.pon();if(BAKE.done)BAKE.request(520);sig();if(D.pide!=null)setPart(D.pide)}return true}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]; nu: núcleo; es: dónde espera el otro núcleo; et: donde se deja un momento el que sale; al: cuánto se levanta al llevarlo; ph: giro de la sonda con su soporte; gp: cuánto se aparta la sonda (rad); me: dónde se tumba el núcleo que se mide, su centro y su giro; cal: el sitio del calibre en la mesa (caP, en el móvil apaisado, fuera de la vista de partida, porque no hay sitio; en vertical, también). S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{nu:[.000,.105,-.14],srb:[-.300,-.195,.13],te:[.352,-.205,-.24],mb:[-.285,.215,.09],es:[.268,.250,-.32],et:[.085,.335,-.10],me:[.050,.415,.03],cal:[-.0300,.2850,.02],caP:[-.2600,.3800,.02],al:0,ph:0,gp:.95},
 T:{nu:[0,-.050,-.10],srb:[-.125,-.400,.03],te:[.166,-.420,-.06],mb:[-.112,.262,.08],es:[.100,.215,-.20],et:[.100,.315,-.20],me:[.070,.360,.02],cal:[-.0700,.4760,0],al:.135,mx:.052,ph:.74,gp:-2.1}};
D.k=0;let LK='';const K=k=>({A1:()=>[CPS[0].cab(),MIB.sal(MIB.cl['10A'])],A2:()=>[MIB.sal(MIB.cl.COM),COB.sal(COB.cl.i2)],P1:()=>[COB.sal(COB.cl.i0),COB.sal(COB.cl.d0)],A3:()=>[COB.sal(COB.cl.d2),CPS[1].cab()]})[k]();
const enB=(x,z,y)=>{const p=hacia(PIE.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,y,p.z]};
// mientras las bobinas están levantadas, los cables suben con ellas
const lev=()=>COB.g.position.y,sube=(L,w)=>{const h=lev();return h<1e-4?L:L.map((q,i)=>{const t=(i+1)/(L.length+1),k=w==='z'?t**4:w==='a'?(1-t)**4:Math.pow(Math.abs(2*t-1),2.2);return q.length===2?[q[0],CABR+.0002+h*.86*k,q[1]]:[q[0],q[1]+h*k,q[2]]})};
const VIA={S:{A1:()=>[[-.270,-.050],[-.340,.030],[-.386,.140],[-.390,.230],[-.366,.276],[-.338,.276]],A2:()=>[[-.226,.296],[-.186,.284],[-.160,.226],[-.152,.150]],P1:()=>[enB(-.136,-.018),enB(-.100,-.076),enB(0,-.088),enB(.090,-.080),enB(.134,-.024)],A3:()=>[enB(.150,-.020),enB(.124,-.094),enB(.040,-.112),enB(-.080,-.108),[-.140,.012],[-.200,-.036]]},
 T:{A1:()=>[[-.084,-.250],[-.150,-.200],[-.198,-.080],[-.204,.110],[-.204,.236],[-.194,.300],[-.170,.316]],A2:()=>[[-.062,.336],[-.030,.300],[-.028,.200],[-.070,.070],enB(-.146,.026)],P1:()=>[enB(-.136,-.018),enB(-.100,-.070),enB(0,-.080),enB(.090,-.074),enB(.134,-.024)],A3:()=>[enB(.152,-.020),enB(.128,-.084),enB(.050,-.112),[-.010,-.212]]}};
function cable(k){const e=K(k);let v=VIA[LK][k](e);if(k!=='A1')v=sube(v,k==='A2'?'z':k==='A3'?'a':'p');HZ.set(k,...e,v,{k:.014})}
// el cable de la sonda: k, cuánto se ha apartado (de 0 a 1). En vertical, al apartarla, se levanta de la mesa y rodea la varilla por delante, sin salir de debajo de la pata de atrás
const VIS={S:k=>{const b=sst(0,1,k),Q=[[.178,.114,-.160],[.200,.066,-.172],[.212,.018,-.172],[.226,.0030,-.160],[.246,.0026,-.143],[.270,.0080,-.122],[.281,.034,-.112]];return [[.070,.112,-.118],[.096,.056,-.156],[.136,.010,-.172],[.190,.0026,-.162],[.238,.0026,-.145],[.270,.0080,-.122],[.281,.034,-.112]].map((p,i)=>p.map((v,j)=>lerp(v,Q[i][j],b)))},T:k=>{const a=sst(0,.30,k),b=sst(.28,1,k);return [[-.066,-.190,.085,.116,-.176],[-.036,-.230,.014,.094,-.200],[-.014,-.254,-.004,.060,-.246],[.006,-.272,-.008,.008,-.286],[.050,-.286,.046,.0026,-.290]].map(([x,z,X,Y,Z])=>[lerp(x,X,b),lerp(.0026,Y,a),lerp(z,Z,b)])}};
function cableS(){HS.set('S1',PRB.cab(),TES.son(),VIS[LK](D.gi),{k:.018,r:.0024})}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];PIE.sit(...L.nu);{const p=hacia(mul(PIE.W,MX(HI.ex,0,.0040,0,L.ph)),SOH.L,0,-SOH.z1);PRB.sit(p.x,p.z,L.nu[2]+L.ph)}for(const [k,o] of[['srb',SRB],['mb',MIB],['te',TES]])o.sit(...L[k]);D.pide=null;if(D.rel){D.k=S.part;D.rel=null}for(const q of MOV){q.u=1;q.pon()}coloca(1-D.k,1);if(D.x>0)fuera(D.k,D.x,xf,xg);else coloca(D.k,0);for(const k of['A1','A2','P1','A3'])cable(k);cableS();
 {const q=!TALL&&PM()?L.caP:L.cal;CAL_T.position.set(q[0],.0004,q[1]);CAL_T.rotation.set(-Math.PI/2,0,q[2]);CAL_T.updateMatrixWorld(true);CM.sync()}
 {const s=SRB.red();HR.set('M1',...redC(s,s.p.x-.030,[[s.p.x-.012,s.p.z-.090]]));const t=TES.ali(),b=hacia(TES.W,.1050,0,.0100),c=hacia(TES.W,.1100,0,-.0500);HR.set('M2',...redC(t,c.x+.010,[[t.p.x+.004,.0034,t.p.z+.016],[b.x,b.z],[c.x,c.z]]))}COR.pon();
 for(const [k,o,d] of[['mb',MIB,.0250],['te',TES,TF.D/2+.0260]]){const p=hacia(o.W,0,0,d);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y;RT[k].updateMatrixWorld(true)}}
/* ================= medir el núcleo que está puesto y la sonda, con el calibre ================= */
// lo que miden de verdad (mm): a, el lado de la sección; W, el ancho; H, el alto con el yugo. DSO: grueso de la sonda, que es lo que separa el yugo de la rama
const DIM=[{a:29.95,W:101.90,H:140.05},{a:30.05,W:102.05,H:134.90}],DSO=2.00,YCA=.0409,KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,dN=()=>DIM[S.part];
// el calibre va por encima del núcleo, con las patas hacia abajo; en la sonda, de canto, con las patas a los dos lados de la lámina
const enN=(x,z)=>mul(mesaN(),MX(-mm(x)/2,YCA,z-.0015)),laS=()=>mul(PRB.W,MX(-SOH.L,PRB.b.position.y+HI.b0+HI.H[0]+.0013,SOH.z1-.0400)), // la lámina de la sonda, en su sitio, a 4 cm de la punta
 
 mSo=()=>mul(laS(),new THREE.Matrix4().makeBasis(V3(0,1,0),V3(-1,0,0),V3(0,0,1)).setPosition(-.0300,-mm(DSO)/2,0)),
 vSac=()=>[hacia(PIE.W,.02,.070,.100),Math.max(1.00,.54/KV()),-.10,.55],vNu=(x,z,w)=>[hacia(mesaN(),x,.030,z),Math.max(.40,w/KV()),mesaN_g(),TALL?.95:.72],mesaN_g=()=>LAY[LK].me[2]-.12,
 vSo=()=>{const m=laS(),n=rumbo(m,0,0,1);return [hacia(m,-.010,.010,0),Math.max(.24,.15/KV()),Math.atan2(n.x,n.z)+.20,.30]},vv=f=>()=>D.x<1?vSac():f(),
 CM=calAqui({esp:.8,listo:()=>D.x>=1,espera:()=>D.x<1?0:.42,open(){if(AUGON)setAug(false)},P:[
  {q0:42,a:20,b:50,sal:V3(0,.150,0),lo:()=>dN().a,m:()=>enN(HI.W*1000,0),v:vv(()=>vNu(-.010,.010,.20))},
  {q0:112,a:90,b:120,sal:V3(0,.150,0),lo:()=>dN().W,m:()=>enN(dN().W,HTO(S.part)/2-HI.a/2),v:vv(()=>vNu(.022,HTO(S.part)/2-HI.a/2-.012,.215))},
  {q0:149,a:120,b:150,sal:V3(0,.150,0),lo:()=>dN().H,m:()=>enN(dN().H,HI.W/2-HI.a/2),v:vv(()=>vNu(.018,HI.W/2-HI.a/2-.012,.235))},
  {q0:8,a:0,b:12,sal:V3(0,0,0),lo:()=>DSO,m:mSo,v:vv(vSo)}]});
const medir=m=>{if(m!=null&&CM.on)CM.ir(m);else CM.show();sig()};
/* ================= vistas ================= */
const VW={S:[0,.56],T:[.0,.62],P:[.0,.56]};
function applyState(){D.k=S.part;D.rel=D.pide=null;D.I=0;D.x=xf=xg=0;SRB.V.pon(S.v);SRB.A.pon(S.i);SRB.pon(S.on);MIB.set(S.db);for(const q of MOV)q.u=1;if(S.ini){S.ini=0;actua()}else D.I=Ib();quieta();if(LK){for(const q of MOV)q.pon();coloca(1-D.k,1);coloca(D.k,0);for(const k of['A1','A2','P1','A3'])cable(k);cableS();COR.pon()}if(LK)CM.sync();TES.ya();mide();invalidate()}
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
function mide(){const p=podP(MIB.pos),I=D.I,a=MIB.lee(p.fn==='OHM'||p.fn==='CAP'?null:p.id==='DCA10'?I*LAB.gA*(1+gauss()*.0004):0);SRB.lim(con()&&S.v/RCB>S.i+1e-9);const b=TES.lee(Bya()*LAB.gT+gauss()*3e-5);if(a||b)refresca();return a||b}
setInterval(()=>{if(!document.hidden)mide()},650); // solo cambian las pantallas: se rehace su trozo de imagen, no la escena
function paso(dt){let mv=relevo(dt);for(const q of MOV)if(q.paso(dt))mv=true;if(CM.paso(dt))mv=true;if(saca(dt))mv=true;if(AUGON||FLU.visible)mv=augPaso(dt)||mv;return mv}
/* ================= lo que no se ve: corriente por los cables y campo dentro del núcleo ================= */
// líneas de campo: recorren la U y el yugo. Con la clavija roja en el +, la corriente entra por el borne de arriba de la bobina de la izquierda y da vueltas como la línea blanca: el campo sube por esa rama. La letra, junto al entrehierro
const LFL=[-.0085,-.0028,.0028,.0085].map(o=>{const x=HI.ex+o,y0=HI.b0+HI.a/2-o,y1=HI.b0+HI.H[0]+HI.a/2+o,r=.0100+o*.6,P=[],arc=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a),0])}};arc(x-r,y1-r,0);arc(-x+r,y1-r,Math.PI/2);arc(-x+r,y0+r,Math.PI);arc(x-r,y0+r,1.5*Math.PI);return lineaB(FLU,P,{cerrada:true,n:170,r:.00075,flechas:Math.abs(o)>.005?[.10,.38,.60,.88]:[]})}),FLB=letra(FLU,'B',[.0740,HI.b0+HI.H[0]+.018,.020],.036);
function augPaso(dt){const on=AUGON;if(!on){FLU.visible=false;COR.anda(false,0);return true}for(const k of['A1','A2','P1','A3'])COR.set(k,D.I/2);COR.anda(true,dt);const b=Bya()/1.1,k=Math.sqrt(Math.min(1,Math.abs(b)));FLU.visible=!D.rel&&!D.x;FLU.position.y=HI.H[D.k]===HI.H[0]?0:-.0025;for(const l of LFL){l.m.opacity=.92*k;l.sen(b<0?1:-1)}FLB.material.opacity=k;return D.I!==0||!!D.rel||D.x>0||Math.abs(b*1.1-Bent())>1e-4}
function augSync(){invalidate()}
function reinicio(){CM.hide(false);CM.u.fill(0);S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(n(x.gA,.99,1.01)&&n(x.gT,.98,1.02)&&Array.isArray(x.kH)&&x.kH.length===2&&x.kH.every(v=>n(v,.94,1.06))))return;LAB={gA:x.gA,gT:x.gT,kH:x.kH.slice()};const r=(k,a,b,d)=>Math.round(f(k,a,b,d)),ok=Array.isArray(s.M)&&s.M.length===2&&s.M.every(q=>Array.isArray(q)&&q.length===2&&n(q[0],-2,2)&&n(q[1],-1,1));S={part:r('part',0,1,0),i:f('i',0,2,1),v:f('v',0,12,12),on:r('on',0,1,1),inv:r('inv',0,1,0),M:ok?s.M.map(q=>q.slice()):[[0,0],[0,0]],db:podP(s.db)?s.db:'DCA10',ini:ok?(s.ini?1:0):1,m:r('m',0,3,0),q:f('q',0,150,40)}}
/* ================= piezas que se manejan ================= */
const KEYS={nu:{dbl:()=>[hacia(PIE.W,.010,.095,0),TALL?.52:.44,PIE.g.rotation.y+(TALL?.02:.20),.34]},prb:{dbl:()=>[hacia(PIE.W,HI.ex,.130,-.010),.26,PIE.g.rotation.y+.45,TALL?.94:.22]},te:{dbl:()=>ladea(TES.vista(),TALL?.18:-.36,TALL?.44:0)},srb:{dbl:()=>ladea(SRB.vista(),TALL?-.18:0,TALL?0:.62)},sbi:{tap(){setOn(!S.on)},dbl:()=>KEYS.srb.dbl()},cps:{tap:invierte,dbl:()=>KEYS.srb.dbl()},...CM.keys};
[0,1].forEach(k=>{KEYS['n'+k]={dcl:()=>S.part===k,tap(){if(S.part!==k)setPart(k)},dbl:()=>S.part===k?KEYS.nu.dbl():[hacia(NUH[k].U.W,0,.070,0),.40,LAY[LK].es[2]-.2,.32]};tag(NUH[k].U.B,'n'+k);tag(NUH[k].Y.B,'n'+k)});
tag(PIE.B,'nu');tag(COB.B,'nu');tag(PRB.B,'prb');tag(PRB.N,'prb');tag(TES.B,'te');tag(SRB.B,'srb');tag(SRB.S,'sbi');CPS.forEach(o=>tag(o.B,'cps'));polK(MIB,setDb);
mandoK('bV',SRB.V,{get:()=>S.v,set:setV,p:.05,r:1},KEYS.srb.dbl);mandoK('bA',SRB.A,{get:()=>S.i,set:setI,p:.01,r:.2},KEYS.srb.dbl);
const HLG={I:[SRB.A.B]};
/* ================= lectura: el amperímetro y el teslámetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','Lo que marcan el amperímetro y el teslámetro',{cls:'lect fix lcds'});PIN.el.append(repite(fig('Corriente <i>I</i>',MIB.L.dom()),MIB.L),repite(fig('Campo <i>B</i> (mT)',TES.L.dom()),TES.L));
ventanitas(PIN,{port:['vfi','viz','vsd','vde'],movil:['vsi','vfi','viz','vsd'],tumb:['vfi','vsi','viz','vsd']});
DESK.more=()=>{const L=[];for(const [q,w] of[[RT.mb,.115]])for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.42,0,.0130));return L};
/* ================= panel ================= */
partes([['1','núcleo macizo'],['2','núcleo laminado']],()=>D.pide??S.part,setPart);
mcSl(()=>CM.on?CM.sl():{l:()=>'Corriente',n:'Corriente de la fuente',a:0,b:2,s:.01,f:.05,g:()=>S.i,w:setI,hl:'I'});
const RAC=mcActs([{go:true,h:()=>'<span class="two">Invertir<br>cables</span>',on:invierte},{h:()=>S.on?'<span class="two">Apagar<br>fuente</span>':'<span class="two">Encender<br>fuente</span>',on(){setOn(!S.on)}},{h:()=>'<span class="two">Medir<br><i>S</i>, <i>l</i> y <i>d</i></span>',on:()=>medir()}]);
// mientras se mide, en vez de los botones, lo que se puede medir
const RMD=mcTabs([[0,'Lado'],[1,'Ancho'],[2,'Alto'],[3,'Sonda']],()=>S.m,medir,'Qué se mide');RMD.classList.add('rmd');MC.push(()=>{const o=CM.on;if(RMD._o===o)return;RMD._o=o;RMD.style.display=o?'':'none';RAC.style.display=o?'none':''});
//@@FILE dib.js
//@@FILE ayu.js
const API={CM,CMV,medir,fuera,saca,laS,DIM,AYU,PIE,NUH,COB,PRB,TES,SRB,MIB,CPS,HZ,HR,HS,COR,D,MOV,HNU,imana,Ib,Bent,Bya,quieta,actua,setI,setV,setOn,setDb,setPart,invierte,cable,cableS,VIA,LAY,layout,coloca,espera,mide,LFL,salta(){if(D.x>0&&!CM.on)for(let i=0;i<99&&D.x>0;i++){CM.paso(.04);saca(.04)}for(const q of MOV)if(q.u<1){q.u=1;q.pon();}for(const k of['A1','A3'])cable(k);if(D.rel){const b=D.rel.b;espera(D.rel.a,LAY[LK].es);coloca(b,0);D.k=b;D.rel=null;D.I=0;for(const k of['A2','P1','A3'])cable(k);cableS()}COR.pon();actua();quieta();TES.ya();mide();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
