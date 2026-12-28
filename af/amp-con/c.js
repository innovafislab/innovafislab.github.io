/* ================= estado ================= */
const DMIN=.010,DMAX=.36; // separación en aire, sin planchas (m)
const newLab=()=>({});let LAB=newLab();const SESV=3;
const initState=()=>({n:0,d:DMAX,bm:{on:true,fn:'CAP'},m:0,q:18,rx:0});let S=initState(); // al abrir, el polímetro ya mide capacidad, con las placas separadas al máximo
const grosor=n=>SHT.slice(0,n).reduce((a,b)=>a+b,0),gapNow=()=>S.n?grosor(S.n):S.d;
let DN=DMAX; // separación que hay ahora mismo entre las placas
/* ================= física ================= */
// Capacidad que ve el polímetro: la de los cables y el montaje (CRES), la del condensador plano, con las planchas y el aire que quede entre las placas, y el efecto de borde, en aire
const EPS0=8.8541878e-12,EPSR=3.12,CRES=62.4e-12,SIDE=BO.PL,AREA=SIDE*SIDE;
function solve(){const g=PLA.reduce((a,p)=>a+(p.q>=1?p.t:0),0),d=Math.max(DN,g),Cp=EPS0*AREA/(d-g+g/EPSR),Ce=EPS0*(2*SIDE/Math.PI)*(1+Math.log(2*Math.PI*SIDE/d));return {d,C:CRES+Cp+Math.max(0,Ce)}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const fx=(v,dec)=>(v<0?'-':' ')+Math.abs(v).toFixed(dec);
let NOW=solve(),tM=0;
function mide(){tM=performance.now();NOW=solve();let d=null;if(S.bm.on){const f=S.bm.fn;
  if(f==='CAP'){const nF=NOW.C*1e9+gauss()*.00035;d=nF<1.9995?{s:fx(nF,3),un:'nF',auto:1,tag:''}:{s:fx(nF,2),un:'nF',auto:1,tag:''}}
  else if(f==='DCV')d={s:fx(gauss()*.00004,4),un:'V',auto:1,tag:'DC'};
  else if(f==='ACV')d={s:fx(Math.abs(.0021+gauss()*.0003),4),un:'V',auto:1,tag:'AC'};
  else if(f==='OHM')d={s:' -OL-',un:'MΩ',auto:1,tag:''};
  else if(f==='DIO')d={s:' -OL-',un:'V',auto:0,tag:''};
  else d={s:fx(0,4),un:'A',auto:1,tag:f==='DCA'?'DC':'AC'}}
 const ch=MM.pon(d);if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
const ponPlaca=()=>{MG.position.x=XI-DN-BO.HOLD;MG.updateMatrixWorld(true);refPlacas(BNC.W,XI-DN,XI);if(AUGON)augSync()};
function setD(d){if(S.n||CM.on)return;d=cl(d,DMIN,DMAX);if(d===S.d)return;SON.jinete(MG.getWorldPosition(V3()),d-DN);S.d=DN=d;ponPlaca();cable('V');if(performance.now()-tM>330)mide();sig()}
function setN(n){n=cl(Math.round(n),0,SHT.length);if(CM.on)CM.hide();if(n===S.n)return;S.n=n;sig()}
const enH=()=>CM.on?0:S.n; // planchas que tienen que estar ahora entre las placas: mientras se miden, ninguna
const FNS=['DCV','ACV','OHM','DIO','DCA','ACA','CAP']; // teclas con función en esta práctica; el resto no cambia la medida
function tecla(id){SON.tecla(MM.g.position,1);if(S.bm.on&&FNS.includes(id)&&id!==S.bm.fn){S.bm.fn=id;mide()}sig()}
function enciende(){S.bm.on=!S.bm.on;MM.enc(S.bm.on);SON.boton(MM.g.position,1);mide();sig()}
/* ----- las planchas, de la pila al hueco: se levantan, se ponen de pie delante de las placas y entran entre ellas ----- */
const PIL=new THREE.Group();SC.add(PIL); // sitio de la pila: centro, en la mesa
const QX=new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),Math.PI/2),QY=a=>new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),a),FA=.56,suav=u=>u*u*(3-2*u);
// en la pila, la 1 arriba del todo y la 7 abajo; cada una, algo corrida y girada. Para medir una, o las primeras juntas, salen de la pila: SXM hacia la izquierda, para el calibre; SZM hacia delante, para la regla
const COR_P=[[.0012,-.0010,.012],[-.0024,.0016,-.010],[.0016,.0024,.006],[-.0008,-.0022,-.014],[.0026,.0004,.009],[-.0020,.0020,-.005],[0,0,0]],SXM=.046,SZM=.066,
 // dónde está la pila: va del sitio a (e: su parte del camino, 0 a 1) al sitio k. 0, el suyo; 1, el canto de delante de la mesa, asomando (el grosor); 2, donde se mide el lado (en la pantalla apaisada, el suyo)
 PLF={k:0,a:0,e:1},sitP=k=>{const L=LAY[LK];return k===1?[L.bor[0],ZBO,0,0]:k&&L.lad?[...L.lad,1]:[...L.pil,1]},llega=k=>PLF.k===k&&PLF.e>=1,
 hue=()=>{const e=ease(PLF.e);return .0002*(sitP(PLF.a)[3]*(1-e)+sitP(PLF.k)[3]*e)},altura=i=>PLA.slice(i+1).reduce((a,p)=>a+p.t+hue(),0)+PLA[i].t/2+.0002,
 saleX=i=>{let m=0;for(let k=0;k<7;k++){if(k===i)m=Math.max(m,CM.u[k]);if(k>=i)m=Math.max(m,CM.u[7+k])}return ease(m)},saleZ=i=>i?0:ease(CM.u[14]);
function ponPila(){const A=sitP(PLF.a),B=sitP(PLF.k),e=ease(PLF.e),q=i=>A[i]+(B[i]-A[i])*e,L=LAY[LK],c=L.con,b=i=>c&&PLF.a*PLF.k===0&&A[0]!==B[0]?(1-e)*(1-e)*A[i]+2*e*(1-e)*c[i]+e*e*B[i]:q(i);PIL.position.set(b(0),PLF.e<1&&A[0]!==B[0]?L.bor[1]*Math.sin(Math.PI*e):0,b(1));PIL.rotation.y=q(2)}
function pone(i){const p=PLA[i],a=PIL.rotation.y,c=COR_P[i],A=V3(c[0]-SXM*saleX(i),altura(i),c[1]+SZM*saleZ(i)).applyAxisAngle(V3(0,1,0),a).add(PIL.position),qa=QY(a+c[2]-Math.PI/2).multiply(QX),yb=BNC.g.rotation.y,x=XI-grosor(i)-p.t/2,z=rumbo(BNC.W,0,0,1),B=hacia(BNC.W,x,BO.yc,BO.dz),C=B.clone().addScaledVector(z,.345),qb=QY(yb);
 if(p.q<=0){p.g.position.copy(A);p.g.quaternion.copy(qa)}else if(p.q<FA){const e=suav(p.q/FA),s=Math.sin(Math.PI*e);p.g.position.copy(A).lerp(C,e).addScaledVector(z,(LAY[LK].arc||.07)*s);p.g.position.y+=.05*s;p.g.quaternion.copy(qa).slerp(qb,e)}
 else{const e=suav((p.q-FA)/(1-FA));p.g.position.copy(C).lerp(B,e);p.g.quaternion.copy(qb)}p.g.updateMatrixWorld(true);VEC=true}
let VEC=true; // se ha movido alguna: hay que mirar otra vez cuáles se tocan
const enSitio=()=>{const n=enH();ponPila();PLA.forEach((p,i)=>{p.q=i<n?1:0;pone(i)});DN=gapNow();ponPlaca()};
function mueve(dt){let an=false,vj=0;const N=PLA.length,n=enH(),vel=Math.min(2.2,.75+.25*PLA.reduce((a,p,i)=>a+(p.q!==(i<n?1:0)?1:0),0));
 for(let k=0;k<N;k++){const i=k,p=PLA[i],o=i<n?1:0;if(p.q===o)continue;an=true;vj=Math.max(vj,i+1);
  if(o&&(!llega(0)||CM.s<1||CM.u.some(u=>u>0)))continue; // la pila aún está donde se miden, o el calibre o la regla, encima: primero vuelve todo a su sitio
  if(o&&i>0&&PLA[i-1].q<.74||!o&&i<N-1&&PLA[i+1].q>.26)continue;const q0=p.q,q=cl(q0+(o?1:-1)*dt*vel,0,1); // una sale cuando la anterior ya está entrando, para que no se crucen
  if(o&&q>FA&&DN<grosor(i+1)+.004)continue; // hasta que el hueco no está abierto, espera delante
  p.q=q;pone(i);const w=p.g.position;if(q0===0||q0===1&&!o)SON.plancha(w,.6);if((q0<FA)!==(q<FA))SON.plancha(w,1);if(q===0)SON.posa(w,.8)}
 const sal=PLA.filter(p=>p.q>0).length,ob=an||CM.on&&S.n?grosor(Math.max(S.n,sal,vj))+.009:gapNow(),g=ob-DN;if(g!==0){an=true;const v=g*(1-Math.exp(-dt/.13)),u=Math.abs(g)<.0004?g:Math.sign(g)*Math.max(Math.abs(v),Math.min(Math.abs(g),dt*.02));if(Math.abs(u)>.0012)SON.jinete(MG.getWorldPosition(V3()),u);DN+=u;if(Math.abs(ob-DN)<1e-6){DN=ob;if(!CM.on&&!PLA.some((p,i)=>p.q!==(i<S.n?1:0))&&S.n)SON.golpea(MG.getWorldPosition(V3()))}ponPlaca();cable('V')}
 return an}
/* ================= medir las planchas, en la propia mesa (medc.js) ================= */
// El grosor: la pila va al canto de delante de la mesa y asoma por él; la plancha que se mide, o las primeras juntas, sale hacia la izquierda, y el calibre, de pie, la coge por ese borde, con una pata por encima y la otra por debajo. El lado L: la de arriba sale hacia delante y la regla se apoya en ella
// S.m: 0 a 6, una plancha; 7 a 13, de la primera a esa, juntas; 14, el lado
const OVB=.075,ZBO=TBL.z1+OVB-SL/2,YV=V3(0,1,0),RRE=new THREE.Matrix4(),KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,grM=k=>(k<7?SHT[k]:grosor(k-6))*1000,
 // altura de la cara de abajo de lo que se mide, con la pila en el canto de la mesa
 ybM=k=>.0002+PLA.slice(k%7+1).reduce((a,p)=>a+p.t,0),xbM=()=>LAY[LK].bor[0]-SL/2-SXM,
 ZCA=TBL.z1+OVB-.0145,calM=k=>new THREE.Matrix4().makeBasis(YV,V3(-1,0,0),V3(0,0,1)).setPosition(xbM()-.017,ybM(k),ZCA), // cerca del canto de delante, para que se vea la lámina entre las dos bocas
 // los dos extremos, ampliados: del borde de la plancha al pie de las cifras de la regla. En un recuadro más bajo (móvil) hay que abarcar algo más de ancho para que quepan
 EXR=()=>{const e=$('#pinE .rz');return e&&e.clientWidth?e.clientHeight/e.clientWidth:.872},EXW=()=>Math.max(.0225,.0178/EXR()),
 // la regla, sobre la plancha 1, con el cero en su borde izquierdo (o corrida rx milímetros)
 regM=rx=>{const L=sitP(2),c=COR_P[0];return mul(MX(L[0],0,L[1],0,L[2]),MX(c[0],SHT.reduce((a,t)=>a+t+.0002,0)+.0007,c[1]+SZM,0,c[2]),MX(-SL/2+mm(rx),0,SL/2-.041,-Math.PI/2))},
 CM=calAqui({esp:.5,listo:k=>llega(k<14?1:2)&&PLA.every(p=>p.q===0),open(){auto=true},ir(){auto=true},P:[...Array(14).keys()].map(k=>({get q0(){return grM(k)+7},get a(){return grM(k)},get b(){return grM(k)+30},sal:V3(-.05,0,0),lo:()=>grM(k),m:()=>calM(k),v:()=>CAM.aspect>1?[V3(xbM()+.058,.036,ZCA),Math.max(.240/KV(),.142*CAM.aspect/KV()),-.42,.22]:[V3(xbM()+.010,.030,ZCA),.150/KV(),-.34,.24]})).concat([
  {rg:{g:RGG,rest:()=>RRE,k:'reg',get sal(){return V3(0,LK==='T'?.11:.045,0)}},get sal(){return V3(0,LK==='T'?.11:.05,0)},m:()=>regM(S.rx),v(){const c=V3(SL/2,0,0).applyMatrix4(regM(0));return CAM.aspect>1?[c.add(V3(-.020,-.02,.018)),Math.max(.50,.44/KV()),sitP(2)[2]+COR_P[0][2],1.00]:[c.add(V3(0,-.02,.040)),.335/KV(),sitP(2)[2]+COR_P[0][2],1.10]},
   sl:{l:()=>'Regla',n:'Posición de la regla',a:-9,b:4,s:.1,f:.5,g:()=>S.rx,w:setR},ex:[0,1].map(i=>({t:i?'Borde derecho (cm)':'Borde izquierdo (cm)',c:()=>V3(i*SL-mm(S.rx)+.0003,EXW()*EXR()/2-.01605,.0005).applyMatrix4(RGG.matrixWorld),get ancho(){return EXW()},near:.03,far:.034}))}])});
$('#pinN').classList.add('vfd'); // el nonio ampliado, a la derecha: a la izquierda está el calibre
{const bg=new THREE.Color('#7492ad');drawOrtho=(f=>(q,c,d,u,w,o)=>f(q,c,d,u,w,CALU.uFr.value?{...o,bg}:o))(drawOrtho)} // y por el hueco que dejan las bocas se ve la mesa, al fondo
let auto=false; // auto: el calibre se cierra solo al llegar, hasta tocar
function setR(v){v=cl(Math.round(v*10)/10,-9,4);if(v===S.rx)return;S.rx=v;CM.sync();sig()}
// qué se mide: k, como S.m
function mide_(k){if(k===S.m&&CM.on)return;auto=true;if(CM.on)CM.ir(k);else{S.m=k;CM.show()}mcSync()}
// Un paso de la pila, del calibre y de la regla. La pila no se mueve hasta que se ha ido el aparato y las planchas están dentro
function midiendo(dt){const u0=CM.u.join(),qui=CM.on&&CM.s<.02&&CM.u.every(u=>u===0)&&!(llega(S.m<14?1:2)&&PLA.every(p=>p.q===0)),b=(calD(),CM.paso(qui?0:dt)), // qui: el calibre o la regla no sale de la mesa hasta que la pila está preparada
  f=CM.on?S.m<14?1:2:0,p0=CMV.position;let an=b;
 if(CM.u.join()!==u0){PLA.forEach((p,i)=>{if(p.q<1)pone(i)});const q=CM.on?S.m:-1;if(q>=0&&!_ds&&CM.u[q]>0){_ds=1;SON.plancha(PIL.position,.8)}}if(!CM.on||!CM.u[S.m])_ds=0;
 if((PLF.k!==f||PLF.e<1)&&CM.u.every(u=>u===0)&&!pegado()){an=true;if(PLF.k!==f){const A=sitP(PLF.k),B=sitP(f);if(PLF.e<1&&PLF.a===f){PLF.a=PLF.k;PLF.k=f;PLF.e=1-PLF.e}else if(PLF.e>=1){PLF.a=PLF.k;PLF.k=f;PLF.e=A[0]===B[0]&&A[1]===B[1]?1:0;if(PLF.e<1)SON.plancha(PIL.position,1)}}
  if(PLF.e<1){PLF.e=Math.min(1,PLF.e+dt/.62);if(PLF.e>=1)SON.posa(PIL.position,1.1)}ponPila();PLA.forEach((p,i)=>{if(p.q<1)pone(i)})}
 calVa();
 if(auto&&CM.on&&S.m<14&&CM.dentro()){an=true;const l=grM(S.m);S.q=Math.max(l,S.q-dt*17);if(S.q<=l+1e-9){S.q=l;auto=false;SON.metal(p0,.30)}calSet(S.q);mcSync()}
 if(an)SOM.sucio=true;return an}
let _ds=0;
// Camino del calibre: sube, pasa por encima de la pila mientras se pone de pie, baja a la izquierda y entra a coger la plancha; al volver, al revés. El avance (CM.s) lo lleva medc.js. Con las esquinas redondeadas
const camino=(P,r=.035)=>{const Q=[P[0]];for(let i=1;i<P.length-1;i++){const b=P[i],u=P[i-1].clone().sub(b),v=P[i+1].clone().sub(b),ru=Math.min(r,u.length()*.5),rv=Math.min(r,v.length()*.5);if(ru<1e-4||rv<1e-4){Q.push(b);continue}u.setLength(ru).add(b);v.setLength(rv).add(b);for(let k=0;k<=6;k++){const t=k/6,w=1-t;Q.push(u.clone().multiplyScalar(w*w).addScaledVector(b,2*w*t).addScaledVector(v,t*t))}}Q.push(P[P.length-1]);const L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Q[i].distanceTo(Q[i-1]));
 return {L:L[L.length-1],en(s){const x=L[L.length-1]*cl(s,0,1);let i=1;while(i<L.length-1&&L[i]<x)i++;return Q[i-1].clone().lerp(Q[i],(x-L[i-1])/(L[i]-L[i-1]||1))}}};
const HCA=.105,CV={s:1,p:V3(),q:new THREE.Quaternion(),c:null,d:0,m:false};
// antes de dar el paso: dónde estaba el calibre
function calD(){CV.p.copy(CMV.position);CV.q.copy(CMV.quaternion)}
function calVa(){const s=CM.s,m=CM.on&&S.m<14;if(s>=1){CV.s=1;return}
 if(s<CV.s-1e-6||CV.c===null||CV.m!==m){const R=CAL_T.position,rq=CAL_T.quaternion,G=calM(m?S.m:0),b=V3(),q=new THREE.Quaternion();G.decompose(b,q,V3());const en=(x,z)=>Math.hypot(CV.p.x-x,CV.p.z-z),P=[CV.p.clone()],xl=xbM()-.125,aq=en(b.x,b.z)<.055&&CV.p.y<.05,re=en(R.x,R.z)<.02&&CV.p.y<.05; // aq: está cogiendo una plancha; re: en su sitio de la mesa
  if(m?re:!aq&&!re&&en(R.x,R.z)<1e-3){CV.c=null;CV.s=s;if(!m)return}
  if(m&&aq)P.push(V3(b.x-.052,CV.p.y,b.z),V3(b.x-.052,b.y,b.z),b.clone());
  else if(m)P.push(V3(CV.p.x,Math.max(HCA,CV.p.y),CV.p.z),V3(xl,HCA,b.z),V3(xl,b.y,b.z),b.clone());
  else if(re){CV.c=0;CV.s=s;CV.m=m;return}
  else if(aq)P.push(V3(xl,CV.p.y,b.z),V3(xl,HCA,b.z),V3(R.x,HCA,R.z),R.clone());
  else P.push(V3(CV.p.x,Math.max(HCA,CV.p.y),CV.p.z),V3(R.x,HCA,R.z),R.clone());
  const c=camino(P),l=P.map((p,i)=>i?p.distanceTo(P[i-1]):0),T=l.reduce((a,x)=>a+x,0),n=P.length,i0=m&&aq?1:!m&&aq?2:1,i1=m&&aq?2:!m?n-2:n-3;let a=0,z=0;for(let i=1;i<n;i++){if(i<=i0)a+=l[i];if(i<=i1)z+=l[i]}
  CV.c={c,a:a/T,z:Math.max(z/T,a/T+1e-3),q0:CV.q.clone(),q1:m?q:rq.clone()};CV.m=m}
 CV.s=s;if(!CV.c)return;const e=ease(s),C=CV.c;CMV.position.copy(C.c.en(e));CMV.quaternion.copy(C.q0).slerp(C.q1,ease(cl((e-C.a)/(C.z-C.a),0,1)));CMV.updateMatrixWorld(true)}
// ¿sigue el calibre, o la regla, donde se mide? En el móvil, la regla descansa en el camino de la pila: la pila espera a que esté posada, y si es la regla la que espera, lo hace en alto
const pegado=()=>p2(CMV.position,calM(0).elements)<.05&&CMV.position.y<HCA-.012||(LK==='T'?!(CM.on&&S.m===14)&&RGG.position.y>.006:p2(RGG.position,regM(S.rx).elements)<.05&&RGG.position.y>.012),p2=(p,e)=>Math.hypot(p.x-e[12],p.z-e[14]);
// lo que el calibre y la regla dejan en la lámina en la que se apoyan (su sombra), y lo que la lámina deja en el calibre (su reflejo)
{const f=SC.onBeforeRender,M=new THREE.Matrix4();SC.onBeforeRender=function(r,s,c,t){const m=CM.on&&S.m<14&&CMV.matrixWorld.elements[1]>.999&&PLA[S.m%7].q<=0,k=m&&S.m<7?S.m:0,p=CMV.position,g=m?grM(S.m)/1000:0;
 if(VEC){VEC=false;LAM.vecinas()}PLA.forEach((q,i)=>q.u.uCa.value.set(p.z+.00265,.00173,p.x+.041,m&&i===k?1+Math.max(0,mm(CALU.uSl.value)-g):0));CALU.uLm.value.set(xbM(),ybM(S.m)+g,TBL.z1+OVB,g);PLR.y=CM.on?PLA[0].g.position.y+PLA[0].t/2:0;
 const h=RGG.position.y-PLA[0].g.position.y,u=PLA[0].u.uRg.value;if(CM.on&&S.m===14&&h<.0045){const e=M.copy(PLA[0].g.matrixWorld).invert().multiply(RGG.matrixWorld).elements;u.set(e[13]+e[1]*.150-e[5]*.014,e[14]+e[2]*.150-e[6]*.014,e[1],e[2])}else u.set(0,0,0,0);
 f.call(this,r,s,c,t)}}
/* ================= disposición y cables ================= */
// sitio de cada cosa: [x, z, giro]; bor: dónde va la pila para medir el grosor, [x, lo que se levanta al ir]; lad: para medir el lado, si en el suyo no hay sitio; con: hacia dónde sale la pila, para no tropezar; arc: lo que se separan las planchas de las placas al subir (m). S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{ban:[-.125,-.170,-.34],mm:[.300,.140,-.10],pil:[-.205,.150,-.08],bor:[-.225,.012],cal:[.036,.312,1.36],reg:[-.040,.374,1.49],red:[.480,[]],rot:[-.012,.026]},
 T:{ban:[-.035,-.405,-.36],mm:[.194,.258,-.03],pil:[-.190,.165,-.02],bor:[-.200,.032],cal:[.078,.452,.0],reg:[-.322,.392,0],red:[.370,[]],rot:[-.012,.026]}};
let LK='';
// por dónde pasan los cables. El de la placa móvil cae junto a ella, delante del banco, y sus puntos se corren con la placa; en el móvil, por detrás de la pila: así no cuelga por encima de ella ni en el camino de las planchas
const enB=(x,z)=>{const p=hacia(BNC.W,x,0,z);return [p.x,p.z]},enP=(x,z)=>{const p=hacia(MM.W,x,0,z);return [p.x,p.z]};
const VIA={S:{V:{f(){const a=MG.position.x+.030,x=t=>a+.055+(.205-a-.055)*t;return [enB(a,.132),enB(x(.40),.139),enB(x(.74),.133),enB(.205,.139),enP(-.186,.010),enP(-.166,.100),enP(-.104,.147),enP(.010,.155)]}},G:{f:()=>[[.075,.045],enP(-.168,.020),enP(-.150,.094),enP(-.094,.132),enP(.024,.140)]}},
 T:{V:{f(){const p=enB(MG.position.x+.034,.192),q=(t,b)=>[p[0]+(-.030-p[0])*t-.8*b,p[1]+(-.072-p[1])*t+.6*b],b=.08*Math.hypot(p[0]+.030,p[1]+.072);return [p,q(.34,b),q(.70,.8*b),[-.030,-.072],[-.006,.030],enP(-.187,.020),enP(-.169,.098),enP(-.108,.137),enP(.010,.143)]}},
  G:{f:()=>[enB(.232,.095),[.150,-.160],[.104,-.142],[.050,-.116],[.018,-.040],enP(-.176,.020),enP(-.154,.090),enP(-.098,.126),enP(.024,.131)]}}};
function cable(k){const v=VIA[LK][k]||{},a=k==='V'?enM(new THREE.Matrix4().copy(MG.matrixWorld),cM):BNC.sal(cF),b=MM.sal(MM.cl[k==='V'?'V':'COM']);(k==='V'?HV:HZ).set(k,a,b,v.f?v.f():v.v,v)}
// en vertical, un poco de aire a los lados
DESK.more=()=>LK==='T'?[V3(-.358,0,.31),V3(.380,0,.345)]:[];
function layout(){LK=TALL?'T':'S';const L=LAY[LK];BNC.sit(...L.ban);MM.sit(...L.mm);ponPila();ponPlaca();PLA.forEach((p,i)=>pone(i));CAL_T.position.set(L.cal[0],.0006,L.cal[1]);CAL_T.rotation.set(-Math.PI/2,L.cal[2],0,'YXZ');CAL_T.rotateY(.0066); // tumbado, descansa en la corredera, que es más gruesa, y en la punta de la regla
 cable('V');cable('G');HR.set('R',...redA(MM.red(),L.red[0],L.red[1]));RRE.compose(V3(L.reg[0],.0010,L.reg[1]),new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,0,L.reg[2])),V3(1,1,1));CM.sync();SOM.sucio=true;const r=(x,z,e)=>{const p=hacia(MM.W,x,0,z);return [p.x,p.z,MM.g.rotation.y,e]};rotula(RT,(LK==='S'&&ANCHA()&&!PM()?[r(.235,-.030,1.35),r(.030,.197,1.2)]:[]).concat([r(...L.rot,1)]))}
/* ================= vistas y piezas que se manejan ================= */
const VW={get S(){return [.04,ANCHA()?.38:.44]},T:[0,.60],P:[0,.40]};
function applyState(){MM.enc(S.bm.on);if(!CM.on)Object.assign(PLF,{k:0,a:0,e:1});CM.sync();enSitio();if(LK)cable('V');mide();invalidate()}
function paso(dt){const a=midiendo(dt),b=mueve(dt);return a||b}
// cargas y campo: la carga crece con la capacidad, porque el polímetro mide siempre con la misma tensión
function augSync(){CEL.ver(AUGON);const N=AUGON?130*Math.sqrt(Math.max(0,solve().C-CRES)/740e-12):0;QP.n(N);QN.n(N);if(AUGON){CEG.position.x=XI-DN;CEL.pon(Math.max(DN,.0008))}invalidate()}
function reinicio(){if(CM.on)CM.hide(false);S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const b=s.bm||{};S={n:Math.round(f('n',0,SHT.length,0)),d:f('d',DMIN,DMAX,DMAX),bm:{on:b.on!==false,fn:FNS.includes(b.fn)?b.fn:'CAP'},m:0,q:18,rx:0}}
const vRegla=x=>()=>[hacia(BNC.W,x(),BO.e,.034),.40,BNC.g.rotation.y,.72];
const KEYS={ban:{dbl:vRegla(()=>XI)},pln:{tap(h){const i=PLA.findIndex(p=>p.B.casters.includes(h.object));if(i<0)return;if(CM.on){if(S.m<14)mide_(S.m<7?i:7+i);return}setN(PLA[i].q>=.5?S.n-1:S.n+1)},dbl:false}, // un toque en la pila mete la siguiente; en las ya puestas, saca la última; dos seguidos, dos planchas
 ...CM.keys,mov:{grab(h){if(S.n||CM.on)return null;const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const I=new THREE.Matrix4().copy(BNC.W),bx=q=>q.clone().applyMatrix4(I).x;if(I.invert)I.invert();else I.getInverse(BNC.W);const o=DN+bx(p);return {move(){const q=planePt(n,h.point);if(q)setD(o-bx(q))},end(){mide()}}},dbl:vRegla(()=>XI-DN)}};
tag(BNC.B,'ban');tag(MB,'mov');for(const p of PLA)tag(p.B,'pln');bmmK(MM,tecla,enciende);
// de cerca, la pizarra entera, por debajo de los botones
KEYS.piz={dbl:()=>{const a=box.clientWidth/box.clientHeight,t=Math.tan(CAM.fov*Math.PI/360),k=PIZA.g.scale.x,c=PIZA.cen();c.y+=a>1?.018*k:0;return [c,Math.max(.31*k/(2*t*(a>1?.76:.9)),.53*k/(2*t*a*.92)),0,.12]},des:1};tocaM(PIZA.g,'piz');
// a la derecha, en el trozo de pared que queda libre: donde se vea entera, sin nada delante y sin tocar los botones ni el panel. En un móvil de pie, encima de la placa fija
// lo que no debe quedar delante: los aparatos enteros, la varilla de la placa fija, y los cables a trozos, porque el rectángulo de uno que cruza la mesa taparía media pared
const delPiz=()=>{const W=[HV,HZ],caj=(L,r)=>[0,1].map(s=>['x','y','z'].map(q=>(s?Math.max:Math.min)(...L.map(p=>p[q]))+(s?r:-r))),L=altosM(.10).filter(b=>!W.some(h=>h.B===b));
 L.push(caj([.25,.37].map(x=>hacia(BNC.W,x,BO.yc,BO.dz)),.014),caj([-1,1].flatMap(a=>[-1,1].map(b=>hacia(BNC.W,XI,BO.yc+a*SL/2,BO.dz+b*SL/2))),.022));for(const h of W)for(const c of Object.values(h.c))if(c){const P=c.getPoints(48);for(let i=0;i<48;i+=3)L.push(caj(P.slice(i,i+4),.006))}return L};
viste(PIZA,{p:()=>[.545,.215],k:[.96,.44],r:[.40,.30],li:delPiz});
const HLG={mov:[MB]};
/* ================= lectura ================= */
tag(RGL,'reg');
/* ================= qué se mide: una plancha, o varias juntas ================= */
{const e=document.createElement('div');e.className='cms';e.innerHTML='<div class="tabs ju" role="group" aria-label="Qué se mide"></div><div class="tabs nu" role="group" aria-label="Plancha"></div>';CM.ME.el.appendChild(e);const J=e.firstChild,N=e.lastChild,bt=(p,t,l,on,go)=>{const b=document.createElement('button');b.type='button';b.className='tab';b.textContent=t;if(l)b.setAttribute('aria-label',l);b.onclick=go;p.appendChild(b);MC.push(()=>{const v=on();if(b._on!==v){b._on=v;b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)}})};
 bt(J,'Una plancha','',()=>S.m<7,()=>mide_(S.m%7));bt(J,'Varias juntas','',()=>S.m>=7&&S.m<14,()=>mide_(7+Math.max(1,S.m%7)));SHT.forEach((_,i)=>bt(N,i+1,'Plancha '+(i+1),()=>S.m%7===i&&S.m<14,()=>mide_((S.m<7?0:7)+i)));MC.push(()=>{e.hidden=!(CM.on&&S.m<14)})}
{const a=$('#mL'),b=$('#mG');a.onclick=()=>CM.on&&S.m===14?CM.hide():mide_(14);b.onclick=()=>CM.on&&S.m<14?CM.hide():mide_(S.m<14?S.m:0);MC.push(()=>{for(const [q,v] of[[a,CM.on&&S.m===14],[b,CM.on&&S.m<14]])if(q._on!==v){q._on=v;q.classList.toggle('on',v);q.setAttribute('aria-pressed',v)}});
 // en el móvil, mientras se mide, los dos dejan su sitio a los botones de la medida (css.html); para pasar de una a otra queda este, al final de ellos
 const o=document.createElement('button');o.type='button';o.className='x otr';CM.ME.el.appendChild(o);o.onclick=()=>mide_(S.m<14?14:0);MC.push(()=>{const t=(S.m<14?a:b).innerHTML;if(o._t!==t)o.innerHTML=o._t=t})}
/* ================= panel ================= */
{const n=document.createElement('div');n.className='npl';n.innerHTML='<span>Planchas entre las placas</span><div class="tabs" id="ntabs" role="tablist"></div>';const t=n.querySelector('.tabs');for(let i=0;i<=SHT.length;i++){const q=document.createElement('button');q.type='button';q.className='tab';q.setAttribute('role','tab');q.setAttribute('aria-label',i+(i===1?' plancha':' planchas'));q.textContent=i;q.onclick=()=>setN(i);t.appendChild(q);MC.push(()=>{const on=S.n===i;if(q._on!==on){q._on=on;q.classList.toggle('on',on);q.setAttribute('aria-selected',on)}})}document.querySelector('header h1').after(n)}
MC.push(()=>mcBox.classList.toggle('vac',!CM.on&&S.n>0));mcSl(()=>CM.on?CM.sl():S.n?null:{l:()=>'Separación',n:'Separación de las placas',a:DMIN,b:DMAX,s:.001,f:.005,g:()=>S.d,w:setD,hl:'mov'});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,PIZA,paso,SOM,TBL,mueve,pone,BNC,MM,MG,PLA,HZ,HV,solve,mide,setD,setN,tecla,enciende,layout,LAY,VIA,cable,DN:()=>DN,enSitio,PIL,PLF,CM,CMV,RGG,mide_,setR,grM,xbM,ybM,CEL};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({mm:h=>MM.tecla(h.point)!=='POW'});
