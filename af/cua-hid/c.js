/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: qué milímetro de la regla queda tras el tubo, a qué distancia está la red (mm) y cuántas líneas por milímetro tiene de verdad, dentro de su tolerancia
function newLab(){return {xt:326+rnd()*8,D:496.5+rnd()*7,gk:600*(1+(rnd()-.5)*.005)}}
let LAB=newLab();const SESV=1,KV0=5,KVM=10;
// k: tubo que está en el soporte (0, mercurio; 1, hidrógeno); kv: tensión pedida con el mando; sp: entre qué dos bornes mide la pantalla de la fuente (2, los de fuera, donde está el tubo; 0 y 1, entre el del centro y uno de ellos, la mitad); c: dónde señala cada cursor (mm de la regla); lz: luz del laboratorio encendida; on: interruptor de la fuente, que está detrás
const initState=()=>({k:0,kv:KV0,sp:2,c:[88,572],lz:1,on:1});let S=initState();
/* ================= física ================= */
// Longitudes de onda (nm) y luz relativa de las rayas que se ven. El amarillo del mercurio son dos rayas muy juntas, que se ven como una en 578,0
const RAY=[[[690.7,.05],[623.4,.035],[579.07,.55],[576.96,.55],[546.07,1],[491.60,.07],[435.83,.85],[407.78,.06],[404.66,.20]],[[656.28,1],[486.13,.62],[434.05,.36],[410.17,.12]]],
 BRI=[[.56,.80,1],[1,.42,.62]]; // color con el que luce cada tubo
// D.m: tensión a la que está el mando; D.kv: la que da la fuente en este momento, cero si está apagada; D.i: luz del tubo; D.cam: cambio de tubo en marcha (el mando baja a cero, se cambia y vuelve a subir)
const D={m:KV0,kv:KV0,i:1,lz:1,cam:0,t:0,v:0};
const luce=v=>v<1.75?0:Math.min(1.12,Math.pow((v-1.2)/(KV0-1.2),.75)); // el tubo se enciende a partir de 1,75 kV y luce más cuanta más tensión
// posición en la regla, contada desde el tubo (mm), de la raya de longitud de onda l (nm) en el primer orden
const posR=l=>{const s=l*1e-6*LAB.gk;return LAB.D*s/Math.sqrt(1-s*s)};
function sitio(){RGL.position.x=-mm(LAB.xt);RED.position.z=ZS+mm(LAB.D)-PDX}
function luces(){const i=D.i,c=BRI[S.k],q=(m,a)=>m.color.setRGB(...c.map(v=>Math.min(1,v*a)));LUM.cap.color.setRGB(...c.map(v=>i>0?Math.min(1,.55+.45*v)*Math.min(1,.35+.65*i):.03));q(LUM.amp,.16*i*(.5+.5*(1-D.lz)));q(LUM.hal,.80*i);q(LUM.ha2,.34*i*(1-.75*D.lz));LUZ.visible=i>0;{const g=i*(.34-.26*D.lz);uGLR.value.set(c[0]*g,c[1]*g,c[2]*g,LAB.xt)}rayaU(1.25-.10*D.lz);FAT.charco(S.on?1-D.lz:0)}
// en cada fotograma: lo que se está moviendo
function paso(dt){let mv=false;const CB=CAMB.on&&CAMB.MOV();if(CB)mv=true;if(dt>0){if(Math.abs(D.lz-S.lz)>.002){D.lz+=(S.lz-D.lz)*(1-Math.exp(-dt/.11));if(Math.abs(D.lz-S.lz)<=.002)D.lz=S.lz;SALA(D.lz);mv=true}
  if(CB){CAMB.paso(dt);if(CAMB.MOV()){D.kv=S.on?D.m:0;D.i=luce(D.kv)}}else{
  // cambio de tubo sin las manos (aún no están, o el equipo no puede con ellas): 1, baja la tensión; 2, se quita uno y se pone el otro; 0, vuelve a subir
  if(D.cam===1&&D.m<.05){D.cam=2;D.t=0;S.k=1-S.k;monta(S.k);LUCES.a();sTubo()}else if(D.cam===2&&(D.t+=dt)>.55)D.cam=0;
  const m=D.cam?0:S.kv,d=m-D.m;if(Math.abs(d)>1e-4){const p=dt*(D.cam||d>0&&D.v?16:60);D.m=Math.abs(d)<=p?m:D.m+Math.sign(d)*p;D.v=D.m<S.kv-.01&&D.v;mv=true}if(D.cam)mv=true;D.kv=S.on?D.m:0;
  const i=luce(D.kv);if(i!==D.i){D.i=i;mv=true}}}
 if(!CB){const a=FAT.ang(D.cam||D.v?D.m:S.kv),d=a-FAT.k.g.rotation.z;if(Math.abs(d)>1e-3){FAT.k.g.rotation.z=dt>0?a-d*Math.exp(-dt*22):FAT.k.g.rotation.z;mv=true}}
 {const a=-FAT.sa(S.sp)*DEG,d=a-FAT.s.g.rotation.z;if(Math.abs(d)>1e-3){FAT.s.g.rotation.z=dt>0?a-d*Math.exp(-dt*26):FAT.s.g.rotation.z;mv=true}}
 if(!CB&&GOL.paso(dt)){mv=true;const t=GOL.y(6.1,1.6,.0050),r=GOL.y(9.3,2.6,.0035);for(const g of[FUN,TUB[0].g,TUB[1].g,LUZ])g.rotation.z=t*.6;RED.rotation.z=r;for(const [i,c] of CUR.entries())c.g.rotation.x=GOL.y(4.4+.3*i,1.2,.05)}
 if(mv)wSync();return mv}
// k: 0 o 1, el tubo que está en los brazos; 2, ninguno, para la luz de mientras se cambian (cam.js)
function monta(k){for(let i=0;i<2;i++){TUB[i].g.visible=k===2||i===k;TUS[i].g.visible=k===2||i!==k}if(CAMB.on)CAMB.aire(k===2)}
function wSync(){FAT.red.pon(S.on);FAT.D.set(S.on?Math.max(0,D.kv*(S.sp===2?1:.5)).toFixed(1).padStart(4,'0'):'off');FAT.par(S.on?S.sp:-1);for(let i=0;i<2;i++){CUR[i].g.position.x=mm(S.c[i]-LAB.xt);CUR[i].luz((S.c[i]-CMN[i][0])/(CMN[i][1]-CMN[i][0]))}luces();if(AUGON)rayos()}
function layout(){if(CAMB.on)CAMB.acaba();sitio();monta(S.k);SC.updateMatrixWorld(true);wSync()}
/* ================= lo que se oye ================= */
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),man:()=>PSO.w(FAT.k.g),tub:()=>V3(0,YT,ZT)};
SON.capa('roz',{f:[['lowpass',1700]],g:.030,p:()=>PSO.w(CUR[D.ci||0].g)}); // el cursor de plástico, por el canto de la regla
SON.cada(dt=>{D.r=(D.r||0)*Math.exp(-dt/.06);SON.pon('roz',Math.min(1,Math.pow(D.r/40,.8)),.8+.5*Math.min(1,D.r/70),.03)});
// cambio de tubo: uno sale de sus brazos y se deja en la mesa; el otro se coge y entra
function sTubo(){const p=PSO.tub(),m=V3(MES[1-S.k][0],0,MES[1-S.k][1]);SON.metal(p,.34,1.15);SON.cristal(p,.26,.92,.05);SON.madera(m,.45,1.1,.34);SON.cristal(m,.30,1,.35);SON.cristal(m,.22,1.08,.56);SON.metal(p,.36,1,.86);SON.metal(p,.26,1.2,.95)}
//@@FILE cam.js
/* ================= mandos ================= */
const sig=()=>{wSync();mcSync();invalidate()};
function setKv(v){v=cl(Math.round(v*10)/10,0,KVM);if(v===S.kv)return;if(CAMB.on)CAMB.acaba();S.kv=v;sig()}
function setSp(i){i=cl(Math.round(i),0,2);if(i===S.sp)return;S.sp=i;SON.selector(PSO.w(FAT.s.g),.9);sig()}
function red_(){if(CAMB.on)CAMB.acaba();S.on=S.on?0:1;SON.interruptor(PSO.w(FAT.g,0,.06,-.20));D.kv=S.on?D.m:0;D.i=luce(D.kv);sig()} // el interruptor de la fuente está detrás
function setC(i,v){v=cl(v,...CMN[i]);if(v===S.c[i])return;D.r=(D.r||0)+Math.min(60,Math.abs(v-S.c[i])*3);D.ci=i;S.c[i]=v;sig()}
// las manos se preparan cuando ya está todo a la vista; si se pide antes, se espera a que estén
let ESPM=false;function setTubo(k){if(CAMB.on&&CAMB.MOV()){if(k!==CAMB.MOV().b){CAMB.acaba();setTubo(k)}return}if(D.cam||k===S.k)return;
 if(CAMB.on&&!MANOS.lista&&!navigator.webdriver){if(!ESPM){ESPM=true;const f=()=>{ESPM=false;setTubo(k)};MANOS.prepara().then(f,()=>{CAMB.on=false;f()})}return}
 if(CAMB.on&&MANOS.lista&&!WIN){CAMB.pon(k);sig();return}D.cam=1;D.v=1;sig()}
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;SON.interruptor(null,.9);sig()}
function applyState(){if(CAMB.on)CAMB.corta();D.cam=0;D.v=0;D.m=S.kv;D.kv=S.on?S.kv:0;D.i=luce(D.kv);D.lz=S.lz;FAT.k.g.rotation.z=FAT.ang(S.kv);FAT.s.g.rotation.z=-FAT.sa(S.sp)*DEG;sitio();SALA(D.lz);monta(S.k);wSync();invalidate()}
function reinicio(){const k=S.k;S=initState();if(k!==S.k)LUCES.a();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('xt',326,334)&&n('D',496,504)&&n('gk',595,605))||!Array.isArray(s.c))return;LAB={xt:+x.xt,D:+x.D,gk:+x.gk};const f=(v,a,b,d)=>isFinite(+v)?cl(+v,a,b):d;S={k:s.k?1:0,kv:f(s.kv,0,KVM,KV0),sp:[0,1].includes(s.sp)?s.sp:2,c:s.c.slice(0,2).map((v,i)=>f(v,...CMN[i],initState().c[i])),lz:s.lz?1:0,on:s.on===0?0:1}}
/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.42,.30],T:[.30,.42],P:[.42,.28]};
const UPZ=V3(0,0,1),fueV=()=>{const p=PSO.w(FAT.g,0,.095,0);return [p,.42,FAT.g.rotation.y,.16]};
const KEYS={fue:{dbl:fueV},frd:{tap:red_,dbl:false},sop:{dbl:()=>[V3(.14,YT,ZT),.72,.25,.16]},tub:{tap(){unToque(()=>MED.show())},dbl:()=>[V3(0,YT,ZT),.42,.20,.10]},red:{tap(){unToque(()=>MED.show())},tal:()=>box.clientWidth>1.1*box.clientHeight,dbl:()=>KEYS.red.tal()?[V3(0,YT,ZS+.477),.058,0,0]:[V3(0,YT-.02,ZS+.5),.36,.40,.16]},reg:{dbl:()=>[V3(.02,YR,ZS),.46,.30,.12]},mad:{dbl:()=>[V3(RMX,0,ZS+.44),.34,.05,.95]},mes:{tap(){setTubo(1-S.k)},dbl:false}};
for(const i of[0,1])KEYS['cu'+i]={grab(h){const c=h.point.clone(),p=planePt(UPZ,c);if(!p)return null;const o=S.c[i]-p.x*1000;return {move(){const q=planePt(UPZ,c);if(q)setC(i,Math.round((o+q.x*1000)*2)/2)}}},dbl:()=>[V3(mm(S.c[i]-LAB.xt),YR,ZS),.22,0,.06]};
mando('kv',FAT.k,'fue',()=>FAT.ang(S.kv),a=>setKv(FAT.val(a)),.0260,.0190,150);
mando('sp',FAT.s,'fue',()=>-FAT.sa(S.sp)*DEG,a=>setSp(cercaDe(a,3,FAT.sa)),.0165,.0090,60);
tag(FAT.B,'fue');basculaK(FAT.red,'frd');tag(SOB,'sop');tag(FNB,'tub');for(const i of[0,1]){tag(TUB[i].B,'tub');tag(TUS[i].B,'mes');tag(CUR[i].B,'cu'+i)}tag(REB,'red');// el tubo de la mesa se toca en cualquier punto, vidrio incluido
 for(const t of TUS){const m=new THREE.Mesh(new THREE.CylinderGeometry(.0150,.0150,TE.y1-TE.y0+.020,12).translate(0,(TE.y1+TE.y0)/2,0),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k:'mes',noFit:true};t.g.add(m)}
tag(RGB_,'reg');tag(MAB,'mad');
// la red también se toca, y al acercarse con la rueda se llega hasta ella: a unos 4 cm, donde se pone el ojo
{const m=new THREE.Mesh(new THREE.PlaneGeometry(.044,.032),new THREE.MeshBasicMaterial({visible:false,side:THREE.DoubleSide}));m.position.set(0,YT,PDX-.0150);m.userData={pick:true,k:'red',noFit:true};RED.add(m)}
const HLG={c0:[CUR[0].B],c1:[CUR[1].B]};

/* ================= lo que se ve por la red ================= */
// A un lado y a otro del tubo se ve la imagen de la rendija en el color de cada raya. En cada punto de la red se busca de qué parte del tubo viene la luz que ese punto manda hacia el ojo: el seno del ángulo cambia en mλ/δ. Vale para la ventana «Por la red», con el ojo pegado a ella, y también en la propia escena, desde donde esté la cámara. Se mide en milímetros
const LMU=[[404.66,.45,.08,.80],[407.78,.45,.08,.82],[410.17,.44,.09,.86],[434.05,.34,.16,1],[435.83,.31,.18,1],[486.13,.10,.86,1],[491.6,.06,.85,.80],[546.07,.30,1,.17],[576.96,1,.87,.12],[579.07,1,.85,.12],[623.4,1,.32,.08],[656.28,1,.10,.11],[690.7,.80,.03,.04]],colR=l=>LMU.find(q=>q[0]===l).slice(1);
// bandas de la molécula de hidrógeno, tenues, entre las rayas del átomo: de 400 a 700 nm
const BAN=(()=>{const n=600,A=new Uint8Array(n*4),g=(l,c,s,a)=>a*Math.exp(-(((l-c)/s)**2)/2),f=l=>l<440?[(440-l)/60*.75,.04,1]:l<490?[0,(l-440)/50,1]:l<510?[0,1,(510-l)/20]:l<580?[(l-510)/70,1,0]:l<645?[1,(645-l)/65,0]:[1,0,0],rn=(()=>{let u=7;return()=>(u=(u*16807)%2147483647)/2147483647})();const P=[];for(let i=0;i<120;i++)P.push([405+235*rn(),.25+.5*rn(),.3+.9*rn()]);
 for(let i=0;i<n;i++){const l=400+i*.5,b=g(l,612,13,.30)+g(l,586,8,.26)+g(l,548,24,.16)+g(l,503,16,.11)+g(l,461,13,.24)+g(l,428,15,.22);let k=.72;for(const [c,s,a] of P)k+=.36*a*Math.exp(-(((l-c)/(1.6*s))**2)/2);const w=b*k*(l<404?0:1),c=f(l);for(let j=0;j<3;j++)A[4*i+j]=Math.round(255*Math.min(1,w*c[j]));A[4*i+3]=Math.round(255*Math.min(1,w))}
 const t=new THREE.DataTexture(A,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
const NR=9,UR={uQ:{value:new THREE.Vector4(0,0,560,370)},uDi:{value:new THREE.Vector4(500,454,600e-6,1)},uPx:{value:1},uV:{value:1},uB:{value:0},tB:{value:BAN},uCa:{value:V3()},uL:{value:Array.from({length:NR},()=>new THREE.Vector4())},uM:{value:new Float32Array(NR)}},
 QUA='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 // uDi: distancia a la regla y al tubo, líneas por nanómetro y luz del tubo. d: hacia dónde mira el ojo; P: punto de la red, desde el eje del tubo; px: lo que mide un punto de la pantalla en el plano del tubo
 GRA=`uniform vec4 uDi,uL[${NR}];uniform float uM[${NR}],uV,uB;uniform sampler2D tB;
float altu(float y){return smoothstep(32.4,30.6,abs(y));}
// cada raya: el capilar, vivo, y el resplandor que deja alrededor
vec3 rayas(vec3 d,vec2 P,float px){float q=1.-d.y*d.y,s=max(.95,.80*px),k=1./(s*s),o=d.x>0.?1.:-1.;vec3 C=vec3(0.);
 for(int i=0;i<${NR};i++){float m=uM[i];if(m>0.)for(int n=1;n<3;n++){float a=d.x-o*m*float(n);if(abs(a)<.10){float w=uDi.y/sqrt(q-a*a),x=P.x+a*w,b=altu(P.y+d.y*w);C+=uL[i].rgb*(uL[i].a*b*(n>1?.30:1.)*(exp(-x*x*k)+.075*exp(-abs(x)*.42)));}}}
 if(uB>0.){float a=-P.x/length(vec2(P.x,uDi.y)),l=abs(d.x-a)/uDi.z;if(l>400.&&l<700.){vec4 b=texture2D(tB,vec2((l-400.)/300.,.5));C+=b.rgb*(uB*altu(P.y+d.y*uDi.y/sqrt(q-a*a)));}}
 return min(C*(uDi.w*uV),1.);}`,
 // la luz se suma a lo que hay detrás, sin taparlo
 SUMA={transparent:true,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcColorFactor},
 RAM=new THREE.ShaderMaterial(Object.assign({depthTest:false,uniforms:UR,vertexShader:QUA,fragmentShader:'varying vec2 u;uniform vec4 uQ;uniform float uPx;'+GRA+'void main(){gl_FragColor=vec4(rayas(normalize(vec3(uQ.xy+(u-.5)*uQ.zw,-uDi.x)),vec2(0.),uPx),1.);}'},SUMA)),
 // la red de la escena, vista por su lado de atrás
 REM=new THREE.ShaderMaterial(Object.assign({uniforms:UR,vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:'varying vec3 w;uniform vec3 uCa;'+GRA+'void main(){vec3 d=normalize(w-cameraPosition);if(isOrthographic||d.z>-.05)discard;vec2 P=vec2(w.x,w.y-'+YT.toFixed(4)+')*1000.;float px=length(vec2(dFdx(d.x),dFdy(d.x)))*uDi.y,r=uDi.y/-d.z,x=P.x+d.x*r,s=max(.95,.8*px);vec3 C=min(rayas(d,P,px)+uCa*(uDi.w*altu(P.y+d.y*r)*exp(-x*x/(s*s))),1.);gl_FragColor=vec4(C,.40+.25*max(C.r,max(C.g,C.b)));}'},SUMA,{blendDst:THREE.OneMinusSrcAlphaFactor})), // la luz que desvía deja de pasar derecha: lo de detrás se ve más oscuro
 // el borde de la ventana de la red, desenfocado, porque está pegada al ojo: 36 × 24 mm a unos 35 del ojo
 MAR=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{uQ:UR.uQ},vertexShader:QUA,fragmentShader:'varying vec2 u;uniform vec4 uQ;void main(){vec2 p=abs(uQ.xy+(u-.5)*uQ.zw)-vec2(246.,158.);float s=length(max(p,0.))+min(max(p.x,p.y),0.)-16.;gl_FragColor=vec4(vec3(.018,.018,.022),smoothstep(-12.,13.,s));}'}),
 ERE=new THREE.Scene(),CQU=new THREE.Camera(),CRE=new THREE.PerspectiveCamera(40,1.5,.05,30);for(const [m,o] of[[RAM,1],[MAR,2]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;q.renderOrder=o;ERE.add(q)}
const REV=new THREE.Mesh(new THREE.PlaneGeometry(.0360,.0240),REM);REV.position.set(0,YT,PDX+.0002);REV.renderOrder=114;REV.userData.noFit=REV.userData.noFis=true;REV.raycast=()=>{};RED.add(REV);
// con el ojo junto a la red se abarca más: el campo de la cámara se abre al llegar a ella
const CAV=CAM.fov,rampa=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},campo=f=>{if(Math.abs(f-CAM.fov)>.01){CAM.fov=f;CAM.updateProjectionMatrix()}};fitDesk=(f=>v=>{campo(CAV);return f(v)})(fitDesk);
camSet=(f=>()=>{f();const z=(CAM.position.z-RED.position.z-PDX)*1000,r=Math.hypot(CAM.position.x,CAM.position.y-YT)*1000,k=z>0?(1-rampa(40,120,z))*(1-rampa(30,60,r)):0;campo(k>0?CAV+k*(cl(2*Math.atan(Math.tan(27*DEG)*box.clientHeight/Math.max(1,box.clientWidth))/DEG,CAV,66)-CAV):CAV)})(camSet);
// qué rayas da el tubo que está puesto. v: cuánto se ven; con el laboratorio a oscuras, más
function rayaU(v){const L=RAY[S.k];for(let i=0;i<NR;i++){const l=L[i];UR.uM.value[i]=l?l[0]*1e-6*LAB.gk:0;if(l)UR.uL.value[i].set(...colR(l[0]),l[1])}UR.uDi.value.set(LAB.D,LAB.D-(ZT-ZS)*1000,LAB.gk*1e-6,D.i);UR.uV.value=v;UR.uB.value=S.k?.30:0;UR.uCa.value.set(...BRI[S.k]).multiplyScalar(.42).addScalar(.30);REV.visible=D.i>0}
// VEN: medio ancho y medio alto de lo que deja ver la ventana (mm de la regla)
const VEX=262,VEY=174;
function vRed(q,cx,cy,sx){if(q.w<20||q.h<14)return;const d=mm(LAB.D),n=.06,k=n/d/1000,sy=sx*q.h/q.w,vy=box.clientHeight-q.y-q.h,ag=AGG&&AGG.visible;if(ag)AGG.visible=false;
 CRE.position.set(0,YT,ZS+d);CRE.projectionMatrix.makePerspective((cx-sx/2)*k,(cx+sx/2)*k,(cy+sy/2)*k,(cy-sy/2)*k,n,30);CRE.projectionMatrixInverse.copy(CRE.projectionMatrix).invert();CRE.fov=2*Math.atan(mm(sy)/2/d)/DEG;CRE.updateMatrixWorld();
 rayaU(1.45);UR.uQ.value.set(cx,cy,sx,sy);UR.uPx.value=sx/(q.w*R3.getPixelRatio());
 // el ojo, pegado a la red, solo recibe la luz que entra por su ventana: ve el laboratorio más oscuro y las rayas, vivas
 const ac=R3.autoClear,bg=SC.background;SC.background=null;R3.setScissorTest(true);R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.setClearColor(0x000000,1);R3.clear();R3.autoClear=false;if(PARED)PARED.mt.uniforms.uPk.value=.28;SALA.en(.19*D.lz,()=>drawView(CRE,q));if(PARED)PARED.mt.uniforms.uPk.value=1;R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.render(ERE,CQU);R3.autoClear=ac;SC.background=bg;R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight);if(ag)AGG.visible=true;rayaU(1.25-.10*D.lz)}
/* ================= de cerca: por la red y la distancia a la que está ================= */
const DWN=V3(0,-1,0),DER=V3(1,0,0),FRE=V3(0,0,-1),ARR=V3(0,1,0),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};let AGG=null;
// la regla de madera, desde arriba, donde la corta el canto del disco que mira al tubo
const vDis=q=>{const h=32;SALA.con(.62,()=>drawOrtho(q,V3(RMX,.0060,ZS+mm(LAB.D)),DWN,DER,mm(h*q.w/Math.max(1,q.h)),{near:.374,far:.02}))},
// la regla del tubo, de frente, junto al cursor i. e: el elemento, que se puede ampliar
 vCur=(q,i,e={})=>{const z=e._z||1,h=30,w=h*q.w/Math.max(1,q.h);SALA.con(.62,()=>drawOrtho(q,V3(mm(S.c[i]-LAB.xt+(e._px||0)*w),YR+mm(13.6-(e._py||0)*h),ZS),FRE,ARR,mm(w/z),{near:.018,far:.02}))};
const RZ1=rz('Lo que se ve mirando el tubo por la red: la regla y, sobre ella, las rayas de colores','r1'),RZ2=rz('La regla de madera, en centímetros, donde la corta el disco de la red','r2'),PIN=mkPin('pinL','','Lo que se ve por la red y la distancia a la que está',{cls:'lect fix',draw(br){const q=rectIn(RZ1,br);vRed(q,0,0,Math.max(556,372*q.w/Math.max(1,q.h)));vDis(rectIn(RZ2,br))}}),VEN=ventanitas(PIN,{tumb:['viz','vfi']});
PIN.el.append(fig('Por la red',RZ1),fig('Distancia <i>d</i>, en la regla',RZ2));sobra(RZ1,()=>[V3(0,YT,ZS+mm(LAB.D)),V3(0,0,1),.011]);sobra(RZ2,()=>[V3(RMX,.0060,ZS+mm(LAB.D)),ARR,mm(32*RZ2.clientWidth/Math.max(1,RZ2.clientHeight))]);
/* ================= ventana de medida: mirar por la red ================= */
// las reglas de abajo quedan al lado del panel de mandos, esté a la derecha o a la izquierda
function lado(){const a=mcBox.getBoundingClientRect(),b=$('.left .card').getBoundingClientRect();MED.el.classList.toggle('pl',!PM()&&a.left+a.right<b.left+b.right)}
const VO={w:556,h:366,cx:0,cy:0,lim:[-VEX-14,VEX+14,-VEY-10,VEY+10],z0:1,zm:34,
 // los cursores se arrastran también aquí: por la pieza o por su banderín
 hit(m,t){for(const i of[1,0]){const s=i?-1:1,x=(m[0]-(S.c[i]-LAB.xt))*s,y=m[1]-(YR-YT)*1000;if(x>-t&&x<47+t&&(y>-t&&y<29+t||y<=0&&y>-76-t&&x<47*(1+y/77)+t))return {cur:'ew-resize',move:(o=>p=>setC(i,Math.round((p[0]+o)*2)/2))(S.c[i]-m[0])}}return null}};
var MED=ventana({title:'Por la red',cls:'pw',html:'<div class="zg"><div class="zi" role="img" aria-label="Lo que se ve mirando el tubo por la red: la regla y, sobre ella, las rayas de colores"></div><div class="tiras"><figure class="nz"><figcaption>Regla en el cursor izquierdo</figcaption><div class="vnz t0" role="img" aria-label="La regla del tubo, en milímetros, junto al cursor izquierdo"></div></figure><figure class="nz"><figcaption>Regla en el cursor derecho</figcaption><div class="vnz t1" role="img" aria-label="La regla del tubo, en milímetros, junto al cursor derecho"></div></figure></div></div>',
 open(){lado();VL.home()},resize(){lado();VL.clamp()},
 draw(br){const g=VL.geo();vRed(rectIn($('.pw .zi'),br),VL.cx,VL.cy,g.sx);for(const i of[0,1]){const e=$('.pw .t'+i);vCur(rectIn(e,br),i,e)}}});
const VL=visor($('.pw .zi'),VO);for(const i of[0,1])zoomable($('.pw .t'+i),invalidate);
/* ================= el camino de la luz (vista añadida) ================= */
// Quieto: del tubo a la red, la luz con todos los colores; de la red al ojo, la que sigue recta y la que se desvía a cada lado; y hacia atrás, más tenue, la dirección en la que se ve cada raya, hasta la regla
const HZ={};
function hazCrea(){AGG=new THREE.Group();SC.add(AGG);const mt=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uO:{value:.4},uC:{value:new THREE.Color()}},vertexShader:'varying vec3 n,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float uO;uniform vec3 uC;varying vec3 n,p;void main(){float c=abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(uC,uO*(.40+.60*c));}'}),g=new THREE.CylinderGeometry(1,1,1,18,1,true).translate(0,.5,0).rotateX(Math.PI/2),add=()=>{const m=new THREE.Mesh(g,mt());m.renderOrder=115;m.userData.noFit=true;m.raycast=()=>{};AGG.add(m);return m};
 HZ.in=add();HZ.out=add();HZ.R=Array.from({length:6},()=>[add(),add()]);const q=new THREE.PlaneGeometry(.0024,.0630);HZ.M=HZ.R.map(()=>{const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,toneMapped:false}));m.renderOrder=114;m.userData.noFit=true;m.raycast=()=>{};AGG.add(m);return m})}
function rayos(){if(!AGG)return;AGG.visible=AUGON&&D.i>0;if(!AGG.visible)return;const Z=V3(0,0,1),G=V3(0,YT,ZS+mm(LAB.D)),va=(o,a,b,r,c,op)=>{const v=b.clone().sub(a),l=v.length();o.position.copy(a);o.quaternion.setFromUnitVectors(Z,v.divideScalar(l));o.scale.set(r,r,l);o.material.uniforms.uC.value.setRGB(...c);o.material.uniforms.uO.value=op},b=BRI[S.k];
 va(HZ.in,V3(0,YT,ZT+.0150),G,.0014,b,.60);va(HZ.out,G,G.clone().add(V3(0,0,.150)),.0014,b,.55);const L=S.k?[656.28,486.13,434.05]:[576.96,546.07,435.83];L.forEach((l,j)=>[-1,1].forEach((s,i)=>{const n=2*j+i,c=colR(l),x=mm(posR(l)),P=V3(s*x,YT,ZS+.0010),u=G.clone().sub(P).normalize();va(HZ.R[n][0],G,G.clone().addScaledVector(u,.160),.0011,c,.80);va(HZ.R[n][1],P,G,.0007,c,.34);HZ.M[n].position.copy(P);HZ.M[n].material.color.setRGB(...c)}))}
function augSync(on){if(on&&!AGG)hazCrea();if(!AGG)return;AGG.visible=on;if(on)rayos()}
/* ================= panel ================= */
partes([['1','mercurio'],['2','hidrógeno']],()=>CAMB.on&&CAMB.MOV()?CAMB.MOV().b:D.cam===1?1-S.k:S.k,setTubo);LUCES.def(()=>CAMB.on?[0,1,2]:[0,1],()=>S.k,monta);LUCES.para=()=>!!(CAMB.on&&CAMB.MOV());
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:KVM,s:.1,f:.1,g:()=>S.kv,w:setKv}));
for(const i of[0,1])mcSl(()=>({l:()=>i?'Cursor der.':'Cursor izq.',n:i?'Cursor derecho':'Cursor izquierdo',a:CMN[i][0],b:CMN[i][1],s:.5,f:.5,g:()=>S.c[i],w:v=>setC(i,v),hl:'c'+i}));
const IO='<svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true"><path d="M1 5.500C3 2.200 5.100 1 7.500 1s4.500 1.200 6.500 4.500C12 8.800 9.900 10 7.500 10S3 8.800 1 5.500Z" fill="none" stroke="currentColor" stroke-width="1.400"/><circle cx="7.500" cy="5.500" r="2" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcActs([{go:1,h:()=>MED.on?IB+'<span>Ver el montaje</span>':IO+'<span>Mirar por la red</span>',on:()=>MED.on?MED.hide():MED.show()}]);
//@@FILE luz_btn.js
luzBtn(()=>S.lz,setLz);
SALA.engancha();
{const f=()=>{if(!CAMB.on)return;if(!CUM.ya||!BAKE.done||document.hidden){setTimeout(f,400);return}MANOS.prepara()};if(!navigator.webdriver)setTimeout(f,900)}
//@@FILE hdb.js
//@@FILE ayu.js
const API={CAMB,MANOS,PLCE,FUN,AYU:()=>AYU,fitDesk,SON,CUM,CUB,LUCES,GOL,SALA,D,MED,VL,FAT,TUB,TUS,CUR,RED,RGL,LUZ,HZ,UR,RAY,setKv,setSp,setC,setTubo,setLz,red_,posR,luce,wSync,monta,ZS,ZT,YT,YR,CMN,LAB:()=>LAB};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({tub:1,red:1});for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
