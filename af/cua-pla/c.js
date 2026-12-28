/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: trabajo de extracción del ánodo (eV), corriente inversa relativa, brillo de la lámpara, calibración de los polímetros (salida y U) y desajuste del cero del amplificador (V de salida con amplificación 10⁴)
function newLab(){const u=a=>1+(rnd()-.5)*a;return {W:1.78+(rnd()-.5)*.04,eta:.0008*u(.4),lum:u(.2),g1:u(.006),g2:u(.006),of:(rnd()<.5?-1:1)*(.018+.045*rnd())}}
let LAB=newLab();const SESV=1,ZR=.30; // recorrido del mando de cero: de −ZR a +ZR voltios de salida con amplificación 10⁴
// al abrir, todo encendido y como pide la ficha: fuente en 3 V y 1 A, amplificador en «low drift», 10⁴ y 0,3 s, y el filtro verde puesto. Con el reóstato en 0,36 V llega al ánodo una parte de los electrones, y «Salida» marca unos 6 V
const initState=()=>({on:1,ae:1,u:3,i:1,mo:1,ze:0,ga:4,ta:2,rh:.12,fi:3,sh:0,m1:1,d1:pdi('DCV20'),m2:1,d2:pdi('DCV2')});
let S=initState();
/* ================= física ================= */
// Efecto fotoeléctrico con el método de la tensión de frenado. La luz de la lámpara (filamento a unos 2750 K), filtrada, arranca electrones del cátodo; para llegar al ánodo tienen que vencer la tensión U:
// con luz de frecuencia f solo lo consiguen si e·U < h·f − W_A, donde W_A es el trabajo de extracción del ánodo. Cerca de ese límite la corriente crece con el cuadrado de lo que le sobra de energía (ley de Fowler).
// El ánodo también recibe algo de luz y emite unos pocos electrones, que la tensión de frenado lleva al cátodo: es una corriente inversa muy pequeña, que hace que la corriente total pase por cero un poco antes del límite.
const HP=6.62607015e-34,QEL=1.602176634e-19,CL_=2.99792458e8,KBZ=1.380649e-23,HCNM=HP*CL_/QEL*1e9,DU=.002,NU=1701;let IKT=[],UZ=[]; // h·c en eV·nm; corriente del cátodo de cada filtro, en nA, tabulada de 0 a 3,4 V
function tablas(){IKT=[];const planck=(l,T)=>Math.pow(l,-5)/(Math.exp(HP*CL_/(l*1e-9*KBZ*T))-1),qe=l=>{const x=Math.max(0,(HCNM/l-1.86)/1.34);return Math.pow(x,1.6)/(1+Math.pow(x/1.42,4))}, // rendimiento del cátodo de antimonio y cesio: máximo en el ultravioleta cercano, nulo hacia 665 nm
  fow=x=>{const a=Math.exp(-Math.abs(x)),s=a-a*a/4;return x>0?x*x/2+Math.PI*Math.PI/6-s:s},KT=.008,TP=[.22,.33,.40,.45,.45],SG=8/2.3548,NL=41; // los filtros dejan pasar una banda de 8 nm de anchura
 FILT.forEach((F,k)=>{const T=new Float64Array(NU),w=[],E=[];for(let j=0;j<NL;j++){const l=F.l+2.6*SG*(2*j/(NL-1)-1);w.push(TP[k]*Math.exp(-.5*Math.pow((l-F.l)/SG,2))*planck(l,2750)*qe(l)*l);E.push(HCNM/l-LAB.W)}
  for(let i=0;i<NU;i++){let s=0;for(let j=0;j<NL;j++)s+=w[j]*fow((E[j]-i*DU)/KT)/fow(E[j]/KT);T[i]=s}IKT.push(T)});
 const k0=800*LAB.lum/IKT[3][0];for(const T of IKT)for(let i=0;i<NU;i++)T[i]*=k0;
 UZ=FILT.map((F,k)=>{let a=0,b=3.3;for(let i=0;i<40;i++){const m=(a+b)/2;cellI(k,m)>0?a=m:b=m}return a})} // UZ: la tensión que anula la corriente con cada filtro; es la energía máxima de los electrones que se dibujan, en eV, para que el dibujo y el polímetro digan lo mismo // con el filtro verde y sin tensión de frenado, unos 800 nA
// corriente de la célula, en nA, con el filtro k y la tensión de frenado U (ánodo negativo respecto del cátodo)
function cellI(k,U){const T=IKT[k],x=Math.max(0,U)/DU,i=Math.floor(x),ik=i>=NU-1?0:T[i]+(T[i+1]-T[i])*(x-i);return ik-LAB.eta*T[0]*(1-Math.exp(-(Math.max(-.2,U)+.2)/.25))}
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
const RREO=330,AMPG=[1,10,100,1e3,1e4,1e5],AMPT=[0,.1,.3,1,3],D={U:0,I:0,out:0,Vs:0,lim:0,vn:0,vo:null,dr:0,tm:0,s1:'',s2:'',A:{},pb:0,shu:null,fv:-1};
const vuela=()=>FIL.some(f=>f.u!==f.a);
// Amplificador de medida. En «low drift» mide la corriente: la convierte en tensión con sus 10⁴ Ω de entrada y la amplifica (con 10⁴, 1 V de salida son 10 nA). En «electrómetro» casi no deja pasar corriente:
// la célula se carga hasta que la tensión entre sus electrodos frena a todos los electrones, y lo que se amplifica es esa tensión. El cero se desplaza poco a poco con el tiempo (deriva).
function mide(dt){let Vs=S.on?S.u:0,lim=0;if(Vs/RREO>S.i+1e-9){Vs=S.i*RREO;lim=S.on}const U=Vs*S.rh,luz=S.on&&!S.sh&&!vuela(),G=AMPG[S.ga],tau=AMPT[S.ta];let I=0,vin;D.dr+=gau()*2.5e-4*Math.sqrt(dt)-D.dr*dt/500;
 if(S.mo){I=luz?cellI(S.fi,U):0;vin=I*1e-5;D.vn=0}else{if(luz){let t=0,n=0;while(t<dt&&n++<5000){const i=cellI(S.fi,U+D.vn);let h=Math.min(dt-t,.02),dv=i*1e-9*h/2e-9;if(Math.abs(dv)>.02){h*=.02/Math.abs(dv);dv=Math.sign(dv)*.02}D.vn=cl(D.vn+dv,-12,12);t+=h}I=cellI(S.fi,U+D.vn)}vin=D.vn}
 const ob=cl(G*(vin+(S.ze+LAB.of+D.dr)*1e-4),-10.6,10.6);D.vo=D.vo===null?ob:D.vo+(ob-D.vo)*(tau?1-Math.exp(-dt/tau):1);D.out=cl(D.vo+gau()*G*1e-7/Math.sqrt(1+tau/.05),-10.6,10.6);if(!S.ae)D.out=D.vo=0;D.U=U;D.I=I;D.Vs=Vs;D.lim=lim}
function pant(){const a=PDI[S.d1],b=PDI[S.d2],x=pLee(a.fn==='OHM'?null:a.fn==='DCV'?D.out*LAB.g1:0,a),y=pLee(b.fn==='OHM'?null:b.fn==='DCV'?D.U*LAB.g2:0,b),c=x!==D.s1||y!==D.s2;D.s1=x;D.s2=y;return c}
// en cada fotograma: lo que se está moviendo. Las lecturas se renuevan unas tres veces por segundo, como en los aparatos
function paso(dt){let mv=false;if(dt>0){D.tm-=dt;if(D.tm<=0){D.tm=.36;mide(.36);tRel=performance.now();if(pant())mv=true}}
 if(D.pb>0){D.pb=Math.max(0,D.pb-dt/.16);mv=true}
 if(giros(dt))mv=true;if(filtros(dt))mv=true;if(corre(dt))mv=true;if(GOL.paso(dt))mv=true;if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// Con todo quieto solo cambian las cifras: se redibuja nada más ese trozo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);if(dt<.3)return;tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;mide(dt);if(pant()){wSync();invalidate()}},120);
/* ================= todo en su sitio ================= */
const ANG=()=>({kv:FUE.ang[0](S.u),ka:FUE.ang[1](S.i),mode:-AAN.mode(S.mo)*DEG,zero:-S.ze/ZR*135*DEG,gain:-AAN.gain(S.ga)*DEG,tau:-AAN.tau(S.ta)*DEG}),KG={kv:FUE.k[0].g,ka:FUE.k[1].g,mode:AMP.k.mode.g,zero:AMP.k.zero.g,gain:AMP.k.gain.g,tau:AMP.k.tau.g};
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
// el filtro que se quita vuelve a su sitio de la mesa y el que se pone va hasta la boca de la célula: u, de 0 (mesa) a 1 (puesto)
const qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),ease2=u=>u*u*(3-2*u);
function filtros(dt){let mv=false;FIL.forEach((f,i)=>{const a=i===S.fi?1:0;f.a=a;if(f.u!==a){const otro=FIL.some((g,j)=>j!==i&&g.u>.45&&a);if(!(a&&otro)){f.u=a>f.u?Math.min(1,f.u+dt/.62):Math.max(0,f.u-dt/.62);if(f.u===a)SON.aro(PSO.fil(i),a)}mv=true}
  const k=ease2(f.u),A=f.casa,B=f.otro;A.getWorldQuaternion(qA);B.getWorldQuaternion(qB);f.g.position.lerpVectors(A.position,B.position,k);f.g.position.y+=.075*Math.sin(Math.PI*Math.min(1,k*1.02))*(1-.55*k);f.g.position.x-=0;f.g.quaternion.slerpQuaternions(qA,qB,sst(.10,.85,f.u));f.luz(k);f.som.material.opacity=1-sst(.0,.035,f.g.position.y);f.som.visible=f.som.material.opacity>.01});return mv}
// corredera de la célula
function corre(dt){const a=S.sh?1:0;if(D.shu===null)D.shu=a;let mv=false;if(D.shu!==a){D.shu=a>D.shu?Math.min(1,D.shu+dt/.16):Math.max(0,D.shu-dt/.16);mv=true}SHU.position.z=-.0240*D.shu;return mv}
function layout(){const l=LY(),p=(g,q)=>{g.position.set(q[0],0,q[1]);g.rotation.y=q[2]||0};p(FUE.g,l.fue);p(AMP.g,l.amp);p(RHE.g,l.rh);p(OPT,l.opt);M1.at(...l.m1);M2.at(...l.m2);[l.m1,l.m2].forEach(([x,z,a],i)=>{ROT[i].position.set(x+Math.sin(a)*l.rot,0,z+Math.cos(a)*l.rot);ROT[i].rotation.y=a});
 OPT.updateMatrixWorld(true);const m=mul(OPT.matrixWorld,MX(LX+LBX/2+TLA-FCU+.0002,YAX,0),AXP),q=new THREE.Vector3(),r=new THREE.Quaternion(),s=new THREE.Vector3();m.decompose(q,r,s);FIL.forEach((f,i)=>{f.casa.position.set(l.fil[i][0],0,l.fil[i][1]);f.casa.rotation.y=l.fil[i][2]||0;f.otro.position.copy(q);f.otro.quaternion.copy(r)});
 for(const k in CBS)CBS[k].g.visible=PLG.f[k].g.visible=(k==='T')===TALL;filtros(0);SC.updateMatrixWorld(true);wSync()}
function wSync(){FUE.pon(S.on,D.lim);AMP.btn.g.position.z=-.0024*D.pb;AMP.ent(S.ae?S.mo:-1);RHE.set(S.rh);M1.pon(S.d1,!!S.m1,D.s1);M2.pon(S.d2,!!S.m2,D.s2);
 const o=S.on?1:0;if(LUZ.on!==o){LUZ.on=o;LUZ.a.color.set(o?0xffffff:0x15120f);LUZ.b.color.set(o?0xffffff:0x2a2926)}uFE.forEach((u,i)=>{u.value=o*sst(.86,1,FIL[i].u)*.75});}
/* ================= lo que se oye ================= */
// los pulsadores, los conmutadores y los filtros tienen su golpe; la corredera de la célula y la escobilla del reóstato apenas se oyen al moverse
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),fue:()=>PSO.w(FUE.g,0,.08,0),amp:()=>PSO.w(AMP.g,0,.08,0),m1:()=>PSO.w(M1.G,0,.08,0),m2:()=>PSO.w(M2.G,0,.08,0),reo:()=>PSO.w(RHE.cg,0,.15,0),cel:()=>PSO.w(OPT,.02,.08,.03),fil:i=>FIL[i].g.position.clone()};
SON.aro=(p,e)=>SON.mete(p,e?.8:.5,e?.95:1.12); // un filtro que entra en su tubo (e: 1) o sale de él
SON.capa('reo',{f:[['highpass',350],['lowpass',2300]],g:.032,p:()=>PSO.reo()}); // la escobilla, por las vueltas del hilo: a más velocidad, más agudo
{let u=S.rh,v=0;SON.cada(dt=>{const w=Math.abs(S.rh-u)*.29/Math.max(dt,.02);u=S.rh;v+=(Math.min(1,w*5)-v)*.5;SON.pon('reo',v>.01?.25+.75*v:0,.70+.65*v,.03)})}
/* ================= mandos ================= */
const sig=()=>{mide(.02);pant();mcSync();invalidate()};
function setN(k,v,a,b){v=cl(v,a,b);if(v===S[k])return;S[k]=v;sig()}
function setC(k,v,n){v=((Math.round(v)%n)+n)%n;if(v===S[k])return;S[k]=v;if(k==='mo'){D.vn=0;D.vo=null}SON.selector(PSO.amp());sig()}
function setM(k,i){if(i===S[k])return;S[k]=i;SON.selector(PSO[k==='d1'?'m1':'m2']());sig()}
function pOn(k){S[k]=S[k]?0:1;SON.boton(PSO[k](),.8);sig()}
// los interruptores están detrás de cada aparato, junto a su cable
function red_(){S.on=S.on?0:1;SON.interruptor(PSO.fue());sig()}
function redA(){S.ae=S.ae?0:1;D.vo=null;SON.interruptor(PSO.amp());sig()}
function descarga(){D.pb=1;if(!S.mo){D.vn=0;D.vo=null}SON.boton(PSO.amp());sig()} // en «electrómetro» descarga la célula; en «baja deriva» no hace nada
function setFil(i){if(i===S.fi)return;S.fi=i;SON.roce({f:1000,v:.014,a:.02,d:.06,p:PSO.fil(i)});sig()}
function tapa(){S.sh=S.sh?0:1;const p=PSO.cel();SON.roce({f:1400,v:.024,a:.02,s:.07,d:.04,p});SON.toca('sel',.34,p,{i:1,k:1.12,t:.14});sig()}
function applyState(){tablas();D.vn=0;D.vo=null;mide(.4);pant();D.A={};D.shu=null;for(const f of FIL)f.u=-1;FIL.forEach((f,i)=>{f.u=f.a=i===S.fi?1:0});giros(0);filtros(0);corre(0);wSync();invalidate()}
function reinicio(){S=initState();D.tm=0;applyState();mcSync()}
function sesLoad(s,x,f){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('W',1.7,1.86)&&n('eta',3e-4,1.4e-3)&&n('lum',.8,1.2)&&n('g1',.99,1.01)&&n('g2',.99,1.01)&&n('of',-.08,.08)))return;LAB={};for(const k of['W','eta','lum','g1','g2','of'])LAB[k]=+x[k];const e=(k,b,d)=>Math.round(f(k,0,b,d));
 S={on:s.on?1:0,ae:s.ae===0?0:1,u:f('u',0,12,3),i:f('i',0,2,1),mo:s.mo?1:0,ze:f('ze',-ZR,ZR,0),ga:e('ga',5,4),ta:e('ta',4,2),rh:f('rh',0,1,.12),fi:e('fi',4,3),sh:s.sh?1:0,m1:s.m1?1:0,d1:e('d1',PDI.length-1,2),m2:s.m2?1:0,d2:e('d2',PDI.length-1,1)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.56],T:[-.04,.62],P:[.08,.46]};
// t: giro y altura en el móvil de pie, donde los polímetros y el reóstato quedan delante
const cerca=(g,x,y,z,d,a,e,t)=>()=>[PSO.w(g,x,y,z),d,g.rotation.y+(TALL&&t?t[0]:a),TALL&&t?t[1]:e],KEYS={fue:{dbl:cerca(FUE.g,0,.10,0,.46,0,.34,[.18,.75])},amp:{dbl:cerca(AMP.g,0,.10,0,.46,0,.32,[0,.64])},opt:{dbl:cerca(OPT,0,.075,.02,.46,-.12,.42)},fbt:{tap:red_,dbl:false},abk:{tap:redA,dbl:false},abt:{tap:descarga,dbl:false},shu:{tap:tapa,dbl:false}};FILT.forEach((F,i)=>{KEYS['fil'+i]={tap(){unToque(()=>setFil(i))},dbl:()=>[FIL[i].g.getWorldPosition(V3()),.22,VW.S[0],.72]}});
// mandos: se giran arrastrando alrededor de su eje o tocando un número de su escala. A: ángulo de la posición; I: posición de un ángulo (grados desde arriba, en sentido horario)
function mando(k,o,par,g,I,r=.016){const c=V3(),n=V3(),x=V3(),y=V3(),pr=()=>{const m=o.g.parent.matrixWorld;n.set(0,0,1).transformDirection(m);c.setFromMatrixPosition(m).addScaledVector(n,o.h);x.set(1,0,0).transformDirection(m);y.set(0,1,0).transformDirection(m)},an=p=>{const v=p.clone().sub(c);return [Math.atan2(v.dot(x),v.dot(y))/DEG,v.length()]};
 KEYS[k]={grab(){pr();const p=planePt(n,c);if(!p)return null;let [a,r0]=an(p),u=-g()/DEG,mv=false;const b0=a;return {move(){pr();const q=planePt(n,c);if(!q)return;const b=an(q)[0];let d=b-a;d-=360*Math.round(d/360);if(Math.abs(d)>.4)mv=true;a=b;u=cl(u+d,-150,150);I(u)},end(){if(!mv&&r0>.0078)unToque(()=>I(b0))}}},dbl:KEYS[par].dbl};tag(o.B,k);
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.012,24).rotateX(Math.PI/2).translate(0,0,.006),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};o.g.parent.add(m)}
const cercaDe=(a,n,f)=>{let b=0,d=1e9;for(let i=0;i<n;i++){const e=Math.abs(a-f(i));if(e<d){d=e;b=i}}return b};
mando('kv',FUE.k[0],'fue',()=>ANG().kv,a=>setN('u',Math.round((a+135)/270*12*20)/20,0,12));mando('ka',FUE.k[1],'fue',()=>ANG().ka,a=>setN('i',Math.round((a+135)/270*2*50)/50,0,2));
mando('kmo',AMP.k.mode,'amp',()=>ANG().mode,a=>setC('mo',a>0?1:0,2));mando('kze',AMP.k.zero,'amp',()=>ANG().zero,a=>setN('ze',a/135*ZR,-ZR,ZR));
mando('kga',AMP.k.gain,'amp',()=>ANG().gain,a=>setC('ga',cercaDe(a,6,AAN.gain),6));mando('kta',AMP.k.tau,'amp',()=>ANG().tau,a=>setC('ta',cercaDe(a,5,AAN.tau),5));
pMando(M1,'pa',()=>S.d1,i=>setM('d1',i),()=>pOn('m1'));pMando(M2,'pb',()=>S.d2,i=>setM('d2',i),()=>pOn('m2'));reoK(RHE,'reo',()=>S.rh,v=>setN('rh',v,0,1));
tag(FUE.B,'fue');tag(AMP.B,'amp');tag(FUE.btn.B,'fue');basculaK(FUE.red,'fbt');basculaK(AMP.red,'abk');tag(AMP.btn.B,'abt');tag(OPB,'opt');tag(SHB,'shu');tag(PLG.F,'fue');tag(PLG.A,'amp');tag(PLG.O,'opt');tag(PLG.R,'reo');tag(PLG.f.S,'reo');tag(PLG.f.T,'reo');tag(PLG['1'],'pa');tag(PLG['2'],'pb');
{const o=AMP.btn,k='abt',m=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0085,.010,20).rotateX(Math.PI/2).translate(0,0,.005),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};o.g.parent.add(m)}
const HLG={reo:[RHE.C],ze:[AMP.k.zero.B],shu:[SHB]};

// las cifras se leen en los propios polímetros, también en el móvil: no hay ventanitas, y solo se busca sitio para el panel
ventanitas({el:document.createElement('div')});

/* ================= luz y electrones (vista añadida: en el laboratorio no se ve) ================= */
// El haz de la lámpara, blanco hasta el filtro y, después, del color que este deja pasar, hasta el cátodo. Dentro de la célula, el cátodo (placa) y el ánodo (aro), y los electrones que la luz arranca: salen con más o menos energía y la tensión de frenado los va parando; los que no llegan al aro vuelven al cátodo.
// Por los cables, puntos claros que avanzan como lo hacen los electrones
const AUGR={ok:false,ph:0,ac:0,E:[]};
function augHaz(){const G=AUGR.G=new THREE.Group();OPT.add(G);const mt=(c,o)=>new THREE.MeshBasicMaterial({color:lin(c),transparent:true,opacity:o,depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),bm=(xa,xb,ra,rb,m)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(rb,ra,xb-xa,30,1,true).rotateZ(-Math.PI/2),m);b.position.set((xa+xb)/2,YAX,0);b.renderOrder=9;G.add(b);return b};
 const xf=LX+LBX/2+TLA+.0036,xk=CX+CBX*.27,xa=CX-CBX*.10;Object.assign(AUGR,{xk,xa});AUGR.mC=mt('#ffffff',.40);AUGR.b1=bm(LX,xf,.003,.0150,mt('#ffe7a6',.26));AUGR.b2=bm(xf+.004,CX-CBX/2,.0150,.0071,AUGR.mC);AUGR.b3=bm(CX-CBX/2,xk,.0071,.0062,AUGR.mC);
 const c=new THREE.Mesh(new THREE.CylinderGeometry(.0130,.0130,.0016,34).rotateZ(Math.PI/2),mt('#8fa3b8',.88));c.position.set(xk+.0008,YAX,0);c.renderOrder=9;G.add(c);const a=new THREE.Mesh(new THREE.TorusGeometry(.0125,.0011,10,44).rotateY(Math.PI/2),mt('#dfe3e6',.92));a.position.set(xa,YAX,0);a.renderOrder=10;G.add(a);
 const N=26,ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3).fill(9),3));const t=canvasTex(64,64,(x,w,h)=>{x.clearRect(0,0,w,h);const g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(120,225,255,1)');g.addColorStop(.7,'rgba(20,150,210,.75)');g.addColorStop(1,'rgba(20,150,210,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
 AUGR.p=new THREE.Points(ge,new THREE.PointsMaterial({map:t,size:.0085,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,sizeAttenuation:true}));AUGR.p.renderOrder=11;AUGR.p.frustumCulled=false;G.add(AUGR.p);for(let i=0;i<N;i++)AUGR.E.push({on:false});
 // cables: [nombre, tipo, sentido de los electrones]. ac: lámpara; dc: la corriente del reóstato; ph: la fotocorriente
 AUGR.u={};AUGR.C={};const D_=[['K1','ac',1],['K2','ac',-1],['B1','dc',1],['R1','dc',-1],['B3','ph',1],['R2','ph',1],['Y1','ph',-1]];for(const k of['ac','dc','ph'])AUGR.u[k]={uP:{value:0},uA:{value:0}};
 const mk=k=>new THREE.ShaderMaterial({uniforms:AUGR.u[k],transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:'varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uP,uA;varying vec2 vU;varying vec3 vN,vP;void main(){float d=abs(fract(vU.x-uP)-.5),f=max(0.,dot(normalize(vN),normalize(-vP))),a=smoothstep(.17,.05,d)*smoothstep(.25,.85,f);gl_FragColor=vec4(1.,.97,.80,a*uA);}'}),M_={ac:mk('ac'),dc:mk('dc'),ph:mk('ph')};
 for(const k of['S','T']){const g=AUGR.C[k]=new THREE.Group();SC.add(g);for(const [n,t,s] of D_){const c=CBC[k][n],e=new THREE.TubeGeometry(c,Math.min(420,Math.round(c.L/.004)),c.r+.00025,12,false),u=e.attributes.uv;for(let j=0;j<u.count;j++)u.setX(j,s*u.getX(j)*c.L/.030);const q=new THREE.Mesh(e,M_[t]);q.renderOrder=6;g.add(q)}}
 for(const g of[G,AUGR.C.S,AUGR.C.T])g.traverse(q=>{q.userData.noFit=true;q.raycast=()=>{}});AUGR.ok=true}
function augPaso(dt){if(!AUGR.ok)return;const lamp=S.on,pu=FIL[S.fi].u===1,luz=lamp&&pu&&!S.sh;AUGR.b1.visible=!!lamp;AUGR.b2.visible=!!(lamp&&pu);AUGR.b3.visible=!!luz;AUGR.mC.color.copy(lin(FILT[S.fi].g));
 const Em=UZ[S.fi],U=D.U+D.vn,K=.75,P=AUGR.p.geometry.attributes.position;AUGR.ac+=(luz?5+9*Math.pow(IKT[S.fi][0]/IKT[3][0],.4):0)*dt;
 AUGR.E.forEach((e,i)=>{if(!e.on&&AUGR.ac>=1){AUGR.ac-=1;const a=rnd()*6.283,q=.0085*Math.sqrt(rnd()),b=a+(rnd()-.5)*1.2;Object.assign(e,{on:true,s:0,v:Math.sqrt(2*K*Em*saleE()),y0:q*Math.cos(a),z0:q*Math.sin(a),y1:.0125*Math.cos(b),z1:.0125*Math.sin(b)})}
  if(e.on){e.v-=K*Math.max(0,U)*dt;e.s+=e.v*dt;if(e.s>=1||e.s<0)e.on=false}if(e.on){const k=e.s*e.s;P.setXYZ(i,AUGR.xk+(AUGR.xa-AUGR.xk)*e.s,YAX+e.y0+(e.y1-e.y0)*k,e.z0+(e.z1-e.z0)*k)}else P.setXYZ(i,0,-9,0)});if(AUGR.ac>2)AUGR.ac=2;P.needsUpdate=true;
 AUGR.ph+=dt*2*Math.PI*.55;const kd=Math.min(1,Math.sqrt(D.Vs/RREO/.0091)),kp=Math.sign(D.I)*Math.min(1,Math.pow(Math.abs(D.I)/480,.38)),u=AUGR.u;u.ac.uP.value=.85*Math.cos(AUGR.ph);u.ac.uA.value=lamp?.9:0;u.dc.uP.value+=kd*dt*1.4;u.dc.uA.value=kd>1e-3?.35+.6*kd:0;u.ph.uP.value+=kp*dt*1.1;u.ph.uA.value=Math.abs(kp)>1e-3?.3+.65*Math.abs(kp):0;AUGR.C.S.visible=!TALL;AUGR.C.T.visible=TALL}
function augSync(on){if(on&&!AUGR.ok)augHaz();if(!AUGR.ok)return;AUGR.G.visible=AUGR.C.S.visible=AUGR.C.T.visible=on;if(on)augPaso(0)}

/* ----- el dibujo de la guía, en movimiento ----- */
// El profesor, 28 dic 2026, 17:10: «una especie de esquema móvil en el tiempo, donde se vean electrones que llegan al otro lado y otros que no son capaces de llegar. Y además que al variar los sliders también varíe esa ilustración».
// Cada fotón que llega al cátodo arranca un electrón. El electrón sale con más o menos energía, hasta la máxima que permite el filtro, y la tensión lo va frenando; son los mismos valores con los que se calcula la corriente. El que llega al ánodo sigue por el cable hasta el cátodo, y el que no llega se vuelve por el vacío. Solo se mueve mientras se ve, y también en los ordenadores que llevan quitadas las animaciones de Windows, como el portátil del profesor: ahí se quedaba quieto.
// Medidas del dibujo (af/esq/cua_pla.py): k y a, cátodo y ánodo; y, altura del haz; yb, extremo de las placas; yc, el cable. v: velocidad con 1 eV; f, w: la de los fotones y la del cable; n: fotones por segundo; c: el color de cada filtro, que se lea con la página clara y con la oscura
const PLD={k:304,a:170,y:46,yb:114,yc:166,v:165,f:150,w:95,n:4.2,c:['#7a45e6','#9257ee','#3f78f2','#23a455','#d39c00'],si:'#e8590c',no:'#8b98a6'};
let PLV=null,plaR=0;const saleE=()=>{plaR=(plaR+.618034)%1;return 1-.92*Math.pow(plaR,1.3)}; // la energía con que sale cada electrón, respecto de la máxima
function plaLee(){if(PLV){cancelAnimationFrame(PLV.r);PLV.o.disconnect();PLV=null}const s=document.querySelector('#side .pla');if(!s)return;
 const q=k=>[...s.querySelectorAll('.'+k)],P=PLV={s,mov:q('mov')[0],fil:q('fil')[0],luz:q('luz')[0],tap:q('tap')[0],lam:q('lam')[0],ele:q('ele')[0],sig:q('sig'),F:[],E:[],ac:0,t:0,r:0,ve:false,c:'',g:''};q('est').forEach(e=>e.style.display='none');
 P.o=new IntersectionObserver(l=>{const v=l[l.length-1].isIntersecting;if(v===P.ve||P!==PLV)return;P.ve=v;P.t=0;if(v)P.r=requestAnimationFrame(plaMueve);else cancelAnimationFrame(P.r)});P.o.observe(s);for(let i=0;i<220;i++)plaPaso(.02)}
// lo que no se mueve solo: el color del filtro, la lámpara, la tapa y los signos de la tensión
function plaDib(){const P=PLV;if(!P)return;const U=Math.max(0,D.U+D.vn),f=v=>v.toFixed(2),g=[S.fi,S.on,f(D.shu||0),f(U),f(FIL[S.fi].u)].join();if(g===P.g)return;P.g=g;const c=PLD.c[S.fi];if(c!==P.c){P.c=c;for(const e of[...P.fil.children,...P.luz.children])e.setAttribute('fill',c)}
 P.fil.setAttribute('opacity',f(FIL[S.fi].u));P.lam.setAttribute('opacity',S.on?1:.35);P.tap.setAttribute('opacity',f(D.shu||0));P.sig.forEach((e,i)=>e.setAttribute('opacity',f(cl(U/.55-i,0,1))))}
function plaMas(t,o,A){const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in o)e.setAttribute(k,o[k]);PLV.mov.append(e);A.e=e;return A}
function plaMueve(now){const P=PLV;if(!P||!P.ve)return;P.r=requestAnimationFrame(plaMueve);const dt=P.t?Math.min(.05,(now-P.t)/1000):0;P.t=now;if(dt)plaPaso(dt)}
function plaPaso(dt){const P=PLV;plaDib();
 const G=PLD,x0=G.k-6,x1=G.a+5,Ld=x0-x1,Em=UZ[S.fi],U=Math.max(0,D.U+D.vn),a=Math.max(2,G.v*G.v*U/(2*Ld)),f=v=>v.toFixed(1);
 // fotones: un trozo de onda, más apretada cuanto mayor es la frecuencia
 P.ele.setAttribute('opacity',P.E.some(o=>o.p>=0)?1:.35);P.ac+=S.on&&!vuela()?G.n*dt:0;if(P.ac>=1){P.ac-=1;const L=FILT[S.fi].l/76,l=20;let d='';for(let i=0;i<=40;i++){const x=-l/2+l*i/40;d+=(i?'L':'M')+f(x)+' '+(3.7*Math.sin(Math.PI*i/40)*Math.sin(2*Math.PI*x/L)).toFixed(2)}P.F.push(plaMas('path',{d,fill:'none',stroke:PLD.c[S.fi],'stroke-width':1.8},{x:102,E:Em}))}
 P.F=P.F.filter(o=>{const b=o.x+10;o.x+=G.f*dt;const c=o.x+10,tapa=S.sh&&b<=131&&c>131;if(tapa||c>=G.k-3){o.e.remove();if(!tapa&&o.E>0){const q=saleE();P.E.push(plaMas('circle',{r:3.5,fill:G.no},{x:x0,y:G.y+8*(plaR-.5),v:G.v*Math.sqrt(o.E*q),yT:72+36*((plaR*7.3)%1),yR:0,c:0,p:-1}))}return false}o.e.setAttribute('transform','translate('+f(o.x)+' '+G.y+')');return true});
 P.E=P.E.filter(o=>{let x,y,s=1;if(o.p<0){o.v-=a*dt;o.x-=o.v*dt;const d=x0-o.x,q=Ld-d;s=o.v>0&&o.v*o.v>2*a*q?1:0;if(o.v>0&&!s)o.yR=G.y+14+44*Math.min(1,(d+o.v*o.v/(2*a))/Ld);
   const t=s?2*q/(o.v+Math.sqrt(Math.max(0,o.v*o.v-2*a*q))):(o.v+Math.sqrt(o.v*o.v+2*a*Math.max(0,d)))/a;o.y+=((s?o.yT:o.yR)-o.y)*Math.min(1,dt/Math.max(t,dt));x=o.x;y=o.y;
   if(q<=0){o.p=0;o.y0=y}else if(o.v<0&&d<=0){o.e.remove();return false}}
  // por el cable: baja por el ánodo, cruza la pila y el medidor y sube por el cátodo
  if(o.p>=0){o.p+=G.w*dt;const A=G.yc-o.y0,B=G.k-G.a;x=o.p<A?G.a:Math.min(G.k,G.a+o.p-A);y=o.p<A?o.y0+o.p:Math.min(G.yc,G.yc-(o.p-A-B));if(y<G.yb-16){o.e.remove();return false}}
  o.e.setAttribute('cx',f(x));o.e.setAttribute('cy',f(y));if(s!==o.c){o.c=s;o.e.setAttribute('fill',s?G.si:G.no)}return true})}
LNGU.guias.push(plaLee);

/* ================= panel ================= */
{const w=mcRow('fil'),t=document.createElement('span'),R=mcTabs(FILT.map((F,i)=>[i,String(F.l)]),()=>S.fi,setFil,'Filtro, en nanómetros');t.className='flb';t.innerHTML='<span>Filtro</span> (nm)';R.classList.add('filt');w.append(t,R)}
mcSl(()=>({l:()=>'Reóstato',n:'Cursor del reóstato',a:0,b:1,s:.0002,f:.0003,g:()=>S.rh,w:v=>setN('rh',v,0,1),hl:'reo'}));
mcSl(()=>({l:()=>'Cero del amplificador',n:'Cero del amplificador',a:-ZR,b:ZR,s:.0005,f:.001,g:()=>S.ze,w:v=>setN('ze',v,-ZR,ZR),hl:'ze'}));
mcActs([{go:true,h:()=>'<span>'+(S.sh?'Destapar la célula':'Tapar la célula')+'</span>',on:tapa}]);
//@@FILE ayu.js
const API={PLV:()=>PLV,AYU:()=>AYU,fitDesk,SON,CUM,CUB,CUV,D,M1,M2,PDI,FIL,SHU,RHE,FUE,AMP,OPT,setN,setC,setM,setFil,tapa,red_,mide,pant,cellI,IKT:()=>IKT,wSync,GOL,CBC,lay:LAY};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;FILT.forEach((F,i)=>dclPon({['fil'+i]:()=>S.fi===i}));
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
