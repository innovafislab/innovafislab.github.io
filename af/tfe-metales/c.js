/* ================= estado y física ================= */
// Un cilindro de metal con un calefactor en la tapa. El calefactor se calienta con la potencia I·V y le cede el calor al cilindro; este pierde un poco hacia el aire, más cuanto más caliente está. La sonda lo sigue con algo de retraso
const NM=['Aluminio','Cobre'],MAS=[.2264,.7486],VMX=20,IMX=5,CH=3.5,KH=.75,TAUS=5; // masas (kg); tensión y corriente máximas de la fuente; capacidad del calefactor (J/K) y cómo cede el calor (W/K); retraso de la sonda (s)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: resistencia de cada calefactor a 20 °C (Ω), temperatura del laboratorio (°C), calor específico de cada pieza (J/kg·K, según la aleación), pérdidas (W/K) y calibración del termopar
function newLab(){const u=()=>rnd()*2-1;return {R:[11.15+.12*u(),11.15+.12*u()],Ta:20.6+1.6*rnd(),c:[866+3*u(),373.5+1.5*u()],g:.022+.0015*u(),kt:1+.002*u(),ot:.15*u()}}
let LAB=newLab();const SESV=1;
// m: cilindro conectado (0, aluminio; 1, cobre); on: fuente encendida; vc, vf: mandos de tensión, grueso y fino (V); il: límite de corriente (A); t: cronómetro (s); run: en marcha; pa: tiempo parcial, si la pantalla lo está enseñando; vel: a cuántas veces lo real va el tiempo
const initState=()=>({m:0,on:1,vc:12,vf:0,il:3,t:0,run:1,pa:null,vel:1});
let S=initState(),PIN=null;
// D: temperatura de los dos cilindros, del calefactor conectado y de la sonda (°C); corriente y tensión; relojes; giro de los mandos, que siguen a su valor; b, q: teclas del cronómetro, lo hundidas que están y lo que les queda
const D={T:[21,21],h:21,s:21,I:0,V:0,cc:false,tf:9,tt:9,nI:0,nV:0,kv:12,kf:0,ki:3,po:0,ph:0,tc:0,b1:0,b2:0,q1:0,q2:0};
const vSet=()=>cl(S.vc+S.vf,0,VMX),Rh=()=>LAB.R[S.m]*(1+4e-4*(D.h-20))+.03;
function red(){const R=Rh(),v=S.on?vSet():0;D.cc=S.on&&v/R>S.il;D.I=D.cc?S.il:v/R;D.V=D.cc?S.il*R:v}
// pérdidas por convección natural: crecen algo más que la diferencia de temperatura
const perd=T=>{const d=T-LAB.Ta;return LAB.g*d*Math.pow(Math.max(Math.abs(d),.5)/13,.22)};
function fisica(dt){red();const m=S.m,q=KH*(D.h-D.T[m]);D.h+=(D.I*D.I*(Rh()-.03)-q)/CH*dt;D.T[m]+=(q-perd(D.T[m]))/(MAS[m]*LAB.c[m])*dt;const o=1-m;D.T[o]-=perd(D.T[o])/(MAS[o]*LAB.c[o])*dt;D.s+=(D.T[m]-D.s)*(1-Math.exp(-dt/TAUS))}
const CIF=[false,false,false],PAN=()=>[FUE.d,POL.d,CRO.d];
function pantallas(dt){D.tf+=dt;D.tt+=dt;D.tc+=dt;if(D.tf>=.33){D.tf=0;D.nI=(rnd()+rnd()-1)*.003;D.nV=(rnd()+rnd()-1)*.02;const c=(v,d)=>Math.max(0,v).toFixed(d);if(FBD.set(S.on?c(D.I+D.nI*(D.I>0),2)+'|'+c(D.V+D.nV*(D.V>0),1)+'|'+(D.cc?'cc':'cv'):'||'))CIF[0]=true}
 if(D.tt>=.40){D.tt=0;if(PGD.set((LAB.Ta+(D.s-LAB.Ta)*LAB.kt+LAB.ot+(rnd()+rnd()-1)*.035).toFixed(1)+'|°C'))CIF[1]=true}
 if(D.tc>=.030){D.tc=0;if(CHR.set(chrTxt(Math.min(5999.99,S.pa??S.t))))CIF[2]=true}}
/* ----- lo que se mueve ----- */
const ang=u=>-(-135+270*u)*DEG;
function mandos(dt){let mv=false;const s=(k,q,v)=>{const d=q-D[k];if(!d)return;D[k]+=cl(d,-dt*v,dt*v);mv=true};s('kv',S.vc,34);s('kf',S.vf,1.8);s('ki',S.il,8);s('po',S.on,9);for(const k of['1','2']){D['q'+k]=Math.max(0,D['q'+k]-dt);s('b'+k,D['q'+k]>0?1:0,22);mv=mv||D['q'+k]>0}return mv}
function wSync(){const z=GOL.y(23,9,.012);MV.gira(0,ang(D.ki/IMX)+z);MV.gira(1,ang(D.kf+.5)-z);MV.gira(2,ang(D.kv/VMX)+z);MV.gira(3,0,-.0032*D.po);MV.gira(4,0,-.0014*D.b1);MV.gira(5,0,-.0014*D.b2)}
function paso(dt){if(dt<=0)return 1;const v=S.vel;if(v>0){let q=dt*v;const n=Math.ceil(q/.25);for(let i=0;i<n;i++)fisica(q/n);if(S.run)S.t+=q}D.ph+=dt;const mv=mandos(dt),g=GOL.paso(dt);wSync();pantallas(dt);suena(dt);const l=calorStep(dt);
 PAN().forEach((m,i)=>{if(CIF[i]){CIF[i]=false;ZN.cifra(m)}});if(l)for(const z of ZCAL||(ZCAL=calorZonas()))ZN.M.push(z);if(ZN.L.length||l)return true;return mv||g||S.run&&v>0&&S.pa===null?1:120}
const sig=()=>{mcSync();sigue()};
let tuV=12;const PFU=j=>V3(FBK.kx[j],FBK.y0+FBK.ky,.02).applyMatrix4(GF.matrixWorld),PCI=()=>V3(0,.03,0).applyMatrix4(GC.matrixWorld),tic=(j,d)=>{if(Math.abs(d-tuV)>=.25){tuV=d;SON.tecla(PFU(j),.35);SON.roce({f:[['bandpass',1400,2.2]],v:.012,a:.005,d:.022,p:PFU(j)})}};
function setV(v){v=Math.round(cl(v,0,VMX)*100)/100;S.vc=cl(v-S.vf,0,VMX);tic(2,v);D.tf=9;sig()}
function setF(v){S.vf=Math.round(cl(v,-.5,.5)*100)/100;tic(1,v*4);D.tf=9;sig()}
function setI(v){S.il=Math.round(cl(v,0,IMX)*20)/20;tic(0,v*2);D.tf=9;sig()}
function enciende(on){S.on=on?1:0;SON.interruptor(V3(FBK.px,FBK.y0+FBK.py,.01).applyMatrix4(GF.matrixWorld));D.tf=9;sig()}
const cual=()=>{for(const m of[0,1])for(const s of[0,1])for(const q of CIL[m][s].casters){(s===0)===(m===S.m)?q.layers.enable(0):q.layers.disable(0);m===0?q.layers.enable(1):q.layers.disable(1)}};
// se conecta el otro cilindro: el que estaba se queda al lado, enfriándose
function metal(m){if(m===S.m)return;SON.clavija(PCI());S.m=m;D.h=D.T[m];D.s=D.T[m]+(D.s-D.T[1-m])*.4;IM.funde(420);cual();setTimeout(()=>{SON.golpe(m?[[620,.10,.10],[1730,.05,.08],[95,.16,.10]]:[[1480,.06,.30],[3920,.035,.22],[6100,.02,.12],[120,.08,.07]],1.1,PCI());SON.clavija(PCI())},260);D.tf=D.tt=9;invalidate();sig()}
// empieza una medida: el cilindro conectado, frío; la fuente, encendida; el cronómetro, de cero
function empieza(){D.T[S.m]=D.h=D.s=LAB.Ta;S.t=0;S.pa=null;S.run=1;if(!S.on)enciende(1);if(S.vel===0)S.vel=1;D.tf=D.tt=D.tc=9;SON.pitido(PCR(),1);sig()}
const PCR=()=>V3(0,.017,0).applyMatrix4(GR.matrixWorld);
function cronoD(){S.run=S.run?0:1;S.pa=null;D.tc=9;D.q1=.13;SON.pitido(PCR(),1);sig()}
function cronoI(){if(S.pa!==null)S.pa=null;else if(S.run)S.pa=S.t;else S.t=0;D.tc=9;D.q2=.13;SON.pitido(PCR(),.8);sig()}
function setVel(v){S.vel=v;SON.tecla(null,.25);sig()}
function applyState(){D.kv=S.vc;D.kf=S.vf;D.ki=S.il;D.po=S.on;cual();red();D.tf=D.tt=D.tc=9;pantallas(0);wSync();invalidate()}
function reinicio(){S=initState();D.T=[LAB.Ta,LAB.Ta];D.h=D.s=LAB.Ta;applyState();mcSync()}
D.T=[LAB.Ta,LAB.Ta];D.h=D.s=LAB.Ta;
function sesLoad(s,x,f){const c=newLab();if(!(Array.isArray(x.R)&&x.R.every(v=>v>10&&v<13)&&x.Ta>19&&x.Ta<24&&Array.isArray(x.c)&&x.c[0]>850&&x.c[0]<920&&x.c[1]>365&&x.c[1]<395&&x.g>.015&&x.g<.05&&Math.abs(x.kt-1)<.01&&Math.abs(x.ot)<.5))return;LAB={R:x.R.map(Number),Ta:+x.Ta,c:x.c.map(Number),g:+x.g,kt:+x.kt,ot:+x.ot};
 S=Object.assign(initState(),{m:s.m?1:0,on:s.on?1:0,vc:f('vc',0,VMX,12),vf:f('vf',-.5,.5,0),il:f('il',0,IMX,3),t:f('t',0,5999,0),run:s.run?1:0,vel:[0,1,5,15].includes(s.vel)?s.vel:1});const T=Array.isArray(s.Z)&&s.Z.length===4&&s.Z.every(v=>v>15&&v<260)?s.Z:null;D.T=T?[T[0],T[1]]:[LAB.Ta,LAB.Ta];D.h=T?T[2]:LAB.Ta;D.s=T?T[3]:LAB.Ta}
addEventListener('pagehide',()=>{S.Z=[...D.T,D.h,D.s]},{capture:true});document.addEventListener('visibilitychange',()=>{S.Z=[...D.T,D.h,D.s]},{capture:true});

/* ================= el calor, a la vista ================= */
// La carga que circula por los cables, el transistor que se calienta y el calor que sale de él, se reparte por el metal y, en pequeña parte, se escapa al aire
// Lo que va por dentro del metal se ve a través del cilindro, pero no a través de lo que haya delante: cada punto se compara con la escena a la altura de la cara del cilindro por la que se mira
const CAL_=(()=>{const nc=[0,1].map(k=>Math.round((CAB[0].cu[k].getLength()+CAB[1].cu[k].getLength())/2/.0088)),N={r:nc[1],b:nc[0],h:330,a:110},Q=[];let i=0;for(const t in N)for(let k=0;k<N[t];k++){const e={t,i:i++,k,n:N[t],u:rnd(),v:.75+.5*rnd(),a:6.2832*rnd(),y:rnd(),r:rnd(),f:6.2832*rnd()};if(t==='h'){const y=.0030+.0440*e.y,q=(y>.006&&y<.034?.0205:.0222)*Math.sqrt(e.r);e.p=[q*Math.cos(e.a),y,q*Math.sin(e.a)];e.s=[XCH+(rnd()-.5)*.0094,CYH-.0006,.0025+(rnd()-.5)*.0086]}Q.push(e)}
 const n=Q.length,P=new Float32Array(3*n),C=new Float32Array(n),A=new Float32Array(n),T=new Float32Array(n),g=new THREE.BufferGeometry();for(const e of Q)T[e.i]=e.t==='h'?1:0;for(const [k,a,c] of[['position',P,3],['aC',C,1],['aA',A,1],['aT',T,1]])g.setAttribute(k,new THREE.BufferAttribute(a,c));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uH:{value:800},uA:{value:0},uMi:{value:new THREE.Matrix4()}},vertexShader:'attribute float aC,aA,aT;uniform float uH;uniform mat4 uMi;varying float vC,vA;void main(){vC=aC;vA=aA;vec4 p=modelViewMatrix*vec4(position,1.);float b=.0030;if(aT>.5){vec3 l=(uMi*vec4(position,1.)).xyz,d=normalize((uMi*vec4(cameraPosition,1.)).xyz-l);float a=dot(d.xz,d.xz),k=dot(l.xz,d.xz),c=dot(l.xz,l.xz)-'+(CYR*CYR).toExponential(5)+',t=(-k+sqrt(max(k*k-a*c,0.)))/max(a,1e-5);if(d.y>1e-4)t=min(t,('+CYH.toFixed(4)+'-l.y)/d.y);b=max(t,0.)+.0016;}vec4 q=projectionMatrix*vec4(p.xyz*(1.-b/length(p.xyz)),1.);gl_Position=projectionMatrix*p;gl_Position.z=q.z/q.w*gl_Position.w;gl_PointSize=clamp(uH*mix(.0018,.0030,step(.5,aC))/-p.z,1.8,20.);}',
  fragmentShader:'varying float vC,vA;uniform float uA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r),l=.55+.45*clamp(dot(vec3(q.x,-q.y,z),vec3(-.4,.6,.7)),0.,1.);vec3 c=vC>.5?vec3(1.,.93,.45):mix(vec3(1.,.18,.03),vec3(1.,.66,.14),vC*2.2);gl_FragColor=vec4(c*l+vec3(.25)*pow(max(0.,z-.75)*4.,2.)*step(q.x,.3),uA*vA*(1.-smoothstep(.72,1.,r)));}'});
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;o.layers.set(6);o.renderOrder=14;o.userData.noFit=o.userData.noFis=true;SC.add(o);
 // el transistor, al rojo según la potencia
 const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:m.uniforms.uA,uQ:{value:0}},vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;uniform float uA,uQ;void main(){float l=.50+.50*max(vN.z,0.);gl_FragColor=vec4(mix(vec3(.50,.10,.03),vec3(1.,.42,.08)+vec3(.20,.26,.12)*l,uQ)*l,uA*(.10+.74*uQ));}'}),h=new THREE.Mesh(juntaG([rbox(.0106,.0050,.0098,.0006,.005,2).translate(XCH,CYH+.0025,.0025),rbox(.0104,.0018,.0072,.0004,.005,1).translate(XCH,CYH+.0007,.0104)]),hm);h.layers.set(6);h.renderOrder=13;h.visible=false;h.userData.noFit=h.userData.noFis=true;GC.add(h);
 IM.X6.push(o,h);return {o,g,m,P,C,A,Q,h,hm}})();
let ZCAL=null;const VG=V3();
function calorPos(){const F=GC.matrixWorld,cu=CAB[TALL?1:0].cu,I=Math.min(1,D.I/1.4),q=Math.min(1,D.I*D.V/22),w=Math.min(1,Math.max(0,D.T[S.m]-LAB.Ta)/30);CAL_.m.uniforms.uMi.value.copy(F).invert();
 for(const e of CAL_.Q){let c=0,a=1,wd=false;const u=e.u,j=e.i;if(e.t==='r'||e.t==='b'){const s=(e.k/e.n+(D.fl||0)/cu[e.t==='r'?1:0].L)%1;(e.t==='r'?cu[1]:cu[0]).getPointAt(e.t==='r'?s:1-s,VG);wd=true;c=.9;a=I>0?.95:.25}
  else if(e.t==='h'){const k=Math.pow(u,.65),t=Math.sin(e.f+D.ph*2.2*e.v)*.0009;VG.set(e.s[0]+(e.p[0]-e.s[0])*k+t,e.s[1]+(e.p[1]-e.s[1])*k-Math.abs(t)*.5,e.s[2]+(e.p[2]-e.s[2])*k+t*.6);c=.02+.40*(1-u);a=e.k<e.n*(.10+.55*w+.35*q)?(1-.35*u)*Math.min(1,u*12):0}
  else{const r=.0250+.004*u+.010*u*e.r,y=.010+.036*e.y+.055*u*u+.012*u;VG.set(r*Math.cos(e.a)*(1-.35*u*u),y,r*Math.sin(e.a)*(1-.35*u*u));c=.10;a=e.k<e.n*w?(1-u)*.75*Math.min(1,u*8):0}
  if(!wd)VG.applyMatrix4(F);CAL_.P[3*j]=VG.x;CAL_.P[3*j+1]=VG.y;CAL_.P[3*j+2]=VG.z;CAL_.C[j]=c;CAL_.A[j]=a}
 for(const k of['position','aC','aA'])CAL_.g.attributes[k].needsUpdate=true;CAL_.hm.uniforms.uQ.value=Math.pow(q,.5)}
for(const b of CAB)for(const c of b.cu)c.L=c.getLength();
function calorStep(dt){const on=AUGON&&!WIN,A=CAL_.m.uniforms.uA;A.value=cl(A.value+(on?dt*3:-dt*4),0,.94);CAL_.o.visible=CAL_.h.visible=A.value>0;if(!CAL_.o.visible)return false;CAL_.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const k=S.vel===0?0:Math.min(3,Math.sqrt(S.vel)),q=Math.min(1.6,D.I*D.V/13);D.fl=(D.fl||0)+dt*k*D.I*.020;for(const e of CAL_.Q)if(e.t==='h')e.u=(e.u+dt*e.v*k*(.06+.22*q))%1;else if(e.t==='a')e.u=(e.u+dt*e.v*.32*Math.max(k,.3))%1;calorPos();return true}
function calorZonas(){const L=[],v=V3();for(const c of CAB[TALL?1:0].cu)for(let i=0;i<=14;i++){c.getPointAt(i/14,v);L.push([v.x,v.y,v.z,.022])}v.set(0,.045,0).applyMatrix4(GC.matrixWorld);L.push([v.x,v.y,v.z,.075]);return L}
IM.mueve();
function augSync(on){if(on)CAL_.o.visible=CAL_.h.visible=true;sigue()}

/* ================= lo que se oye ================= */
SON.interruptor=p=>{SON.roce({f:[['bandpass',1900,1.1]],v:.42,a:.0006,d:.022,p});SON.golpe([[310,.12,.05],[820,.09,.04],[1650,.05,.02]],1.2,p);SON.roce({f:[['bandpass',2600,1.4]],v:.22,a:.0006,d:.014,p,t:.045})};
SON.clavija=p=>{SON.roce({f:[['bandpass',1200,1]],v:.10,a:.02,d:.05,p});SON.golpe([[520,.07,.04],[1320,.05,.03],[2700,.02,.02]],1.3,p,.055)};
SON.pitido=(p,v)=>SON.golpe([[4096,.055,.10],[8192,.010,.07]],v,p);
SON.capa('zum',{osc:[[100,1],[200,.45],[300,.26],[400,.10],[600,.05]],g:.0042,p:()=>V3(0,.07,-.12).applyMatrix4(GF.matrixWorld)});
let sT=9;function suena(dt){sT+=dt;if(sT<.09)return;sT=0;SON.pon('zum',S.on?.75+.5*Math.min(1,D.I*D.V/25):0)}
GOL.L.push(k=>SON.mesa(k));

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.03,.46],T:[.05,.62],P:[.03,.42]};
function coloca(){const i=TALL?1:0,o=LAY[i];for(const [g,k] of[[GF,'f'],[GP,'p'],[GC,'c'],[GD,'d'],[GR,'r']]){g.position.set(o[k][0],0,o[k][1]);g.rotation.y=o[k][2]}CAB.forEach((b,j)=>b.B.g.visible=j===i);cual()}
function layout(){ZCAL=null;coloca();SC.updateMatrixWorld(true);calorPos();wSync()}
const dbF=()=>[V3(0,.080,0).applyMatrix4(GF.matrixWorld),.42,LAY[TALL?1:0].f[2],.12],dbP=()=>[V3(0,.090,-.02).applyMatrix4(GP.matrixWorld),.36,LAY[TALL?1:0].p[2],.42],dbC=()=>[V3(.008,.045,0).applyMatrix4(GC.matrixWorld),.30,LAY[TALL?1:0].c[2]-.10,.52];
const KEYS={fue:{dbl:dbF},pol:{dbl:dbP,tap(){SON.goma(V3(0,.09,0).applyMatrix4(GP.matrixWorld),.4)}},cic:{dbl:dbC,tap(){SON.golpe(S.m?[[640,.09,.12],[1790,.05,.09]]:[[1510,.07,.34],[3980,.035,.24],[6200,.018,.12]],1,PCI())}},cid:{tap(){metal(1-S.m)},dbl:()=>[V3(0,.03,0).applyMatrix4(GD.matrixWorld),.28,.1,.5]},
 crd:{tap:cronoD,dbl:()=>[V3(0,.017,0).applyMatrix4(GR.matrixWorld),.26,LAY[TALL?1:0].r[2],1.05]},cri:{tap:cronoI},int:{tap(){enciende(!S.on)},dbl:dbF}};KEYS.cri.dbl=KEYS.crd.dbl;
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
tag(FUE.B,'fue');tag(POL.B,'pol');tag(CABZ,'cic');for(const m of[0,1]){tag(CIL[m][0],'cic');tag(CIL[m][1],'cid')}FUE.d.userData={k:'fue',pick:true,noFit:true};POL.d.userData={k:'pol',pick:true,noFit:true};
// mandos de la fuente: se giran arrastrando alrededor o a los lados, con la rueda o tocando un número de la escala
[['mi',0,()=>S.il,setI,0,IMX],['mf',1,()=>S.vf,setF,-.5,.5],['mv',2,()=>vSet(),setV,0,VMX]].forEach(([k,j,g,w,a,b])=>{const c=()=>scr(V3(FBK.kx[j],FBK.y0+FBK.ky,.018).applyMatrix4(GF.matrixWorld)),an=e=>{const [x,y]=c();return Math.atan2(e.clientX-x,-(e.clientY-y))},u=t=>cl((t/DEG+135)/270,0,1);
 KEYS[k]={wheel(q){w(g()+q*(b-a)*.02)},tap(h){},dbl:dbF,grab(h,e){let t0=an(e),v0=g(),t=0;return {move(q){const n=an(q);let d=n-t0;d=((d+3*Math.PI)%(2*Math.PI))-Math.PI;t0=n;t+=d;w(v0+t/(270*DEG)*(b-a))},end(){if(Math.abs(t)<.02){const [x,y]=c(),r=Math.hypot(e.clientX-x,e.clientY-y),R=Math.abs(scr(V3(FBK.kx[j]+.0125,FBK.y0+FBK.ky,.018).applyMatrix4(GF.matrixWorld))[0]-x);if(r>R*.95)w(a+u(an(e))*(b-a))}}}}};
 caja3(GF,mul(MX(FBK.kx[j],FBK.y0+FBK.ky,.0118),AZ),new THREE.CylinderGeometry(.0190,.0190,.0240,24),k)});
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
caja3(GF,MX(FBK.px,FBK.y0+FBK.py,.004),new THREE.BoxGeometry(.020,.020,.014),'int');caja3(GR,MX(.018,.010,0),new THREE.BoxGeometry(.036,.024,.086),'crd');caja3(GR,MX(-.018,.010,0),new THREE.BoxGeometry(.036,.024,.086),'cri');
const HLG={};{const q=new THREE.Mesh(G_MFB(1)[0],M.nik);q.applyMatrix4(MX(FBK.kx[2],FBK.y0+FBK.ky,.0002));q.visible=false;GF.add(q);HLG.mv=[q]}

/* ================= lecturas, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
PIN=mkPin('pinL','','Las pantallas de la fuente, del termómetro y del cronómetro, de cerca',{cls:'lect fix'});PIN.el.append(fig('Fuente: <i>I</i> y <i>V</i>',FBD.dom('dfu')),fig('Temperatura <i>T</i>',PGD.dom('dte')),fig('Cronómetro <i>t</i> (min:s)',CHR.dom('dcr')));

/* ================= panel ================= */
mcTabs([[0,'Aluminio'],[1,'Cobre']],()=>S.m,metal,'Cilindro conectado');
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.1,f:.1,g:vSet,w:setV,hl:'mv'}));
mcTabs([[0,'Pausa'],[1,'×1'],[5,'×5'],[15,'×15']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IGO='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 8 V5 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>';
mcActs([{go:true,h:()=>IGO+'<span>Empezar de cero</span>',on:empieza}]);
ventanitas(PIN);
const API={SON,GOL,IM,ZN,LUCES,D,GF,GP,GC,GD,GR,LAY,CAB,MV,FBD,PGD,CHR,setV,setF,setI,metal,empieza,enciende,cronoD,cronoI,setVel,fisica,wSync,scr,MAS};
