/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: qué milímetro de la regla queda tras el tubo, a qué distancia está la red (mm) y cuántas líneas por milímetro tiene de verdad, dentro de su tolerancia
function newLab(){return {xt:326+rnd()*8,D:496.5+rnd()*7,gk:600*(1+(rnd()-.5)*.005)}}
let LAB=newLab();const SESV=1,KV0=5,KVM=10;
// k: tubo que está en el soporte (0, mercurio; 1, hidrógeno); kv: tensión pedida con el mando; c: dónde señala cada cursor (mm de la regla); lz: luz del laboratorio encendida
const initState=()=>({k:0,kv:KV0,c:[88,572],lz:1});let S=initState();
/* ================= física ================= */
// Longitudes de onda (nm) y luz relativa de las rayas que se ven. El amarillo del mercurio son dos rayas muy juntas, que se ven como una en 578,0
const RAY=[[[690.7,.05],[623.4,.035],[579.07,.55],[576.96,.55],[546.07,1],[491.60,.07],[435.83,.85],[407.78,.06],[404.66,.20]],[[656.28,1],[486.13,.62],[434.05,.36],[410.17,.12]]],
 BRI=[[.56,.80,1],[1,.42,.62]]; // color con el que luce cada tubo
// D.kv: tensión que da la fuente en este momento; D.i: luz del tubo; D.cam: cambio de tubo en marcha (la fuente baja a cero, se cambia y vuelve a subir)
const D={kv:KV0,i:1,lz:1,cam:0,t:0,v:0};
const luce=v=>v<1.75?0:Math.min(1.12,Math.pow((v-1.2)/(KV0-1.2),.75)); // el tubo se enciende a partir de 1,75 kV y luce más cuanta más tensión
// posición en la regla, contada desde el tubo (mm), de la raya de longitud de onda l (nm) en el primer orden
const posR=l=>{const s=l*1e-6*LAB.gk;return LAB.D*s/Math.sqrt(1-s*s)};
function sitio(){RGL.position.x=-mm(LAB.xt);RED.position.z=ZS+mm(LAB.D)-PDX}
function luces(){const i=D.i,c=BRI[S.k],q=(m,a)=>m.color.setRGB(...c.map(v=>Math.min(1,v*a)));LUM.cap.color.setRGB(...c.map(v=>i>0?Math.min(1,.55+.45*v)*Math.min(1,.35+.65*i):.03));q(LUM.amp,.16*i*(.5+.5*(1-D.lz)));q(LUM.hal,.80*i);LUZ.visible=i>0}
// en cada fotograma: lo que se está moviendo
function paso(dt){let mv=false;if(dt>0){if(Math.abs(D.lz-S.lz)>.002){D.lz+=(S.lz-D.lz)*(1-Math.exp(-dt/.11));if(Math.abs(D.lz-S.lz)<=.002)D.lz=S.lz;SALA(D.lz);mv=true}
  // cambio de tubo: 1, baja la tensión; 2, se quita uno y se pone el otro; 0, vuelve a subir
  if(D.cam===1&&D.kv<.05){D.cam=2;D.t=0;S.k=1-S.k;monta(S.k);LUCES.a();sTubo()}else if(D.cam===2&&(D.t+=dt)>.55)D.cam=0;
  const m=D.cam?0:S.kv,d=m-D.kv;if(Math.abs(d)>1e-4){const p=dt*(D.cam||d>0&&D.v?16:60);D.kv=Math.abs(d)<=p?m:D.kv+Math.sign(d)*p;D.v=D.kv<S.kv-.01&&D.v;mv=true}if(D.cam)mv=true;
  const i=luce(D.kv);if(i!==D.i){if((i>0)!==(D.i>0))sPrende(i>0);D.i=i;mv=true}}
 {const a=FAT.ang(D.cam||D.v?D.kv:S.kv),d=a-FAT.k.g.rotation.z;if(Math.abs(d)>1e-3){FAT.k.g.rotation.z=dt>0?a-d*Math.exp(-dt*22):FAT.k.g.rotation.z;mv=true}}
 if(GOL.paso(dt)){mv=true;const t=GOL.y(6.1,1.6,.0050),r=GOL.y(9.3,2.6,.0035);for(const g of[FUN,TUB[0].g,TUB[1].g,LUZ])g.rotation.z=t*.6;RED.rotation.z=r;for(const [i,c] of CUR.entries())c.g.rotation.x=GOL.y(4.4+.3*i,1.2,.05)}
 if(mv)wSync();return mv}
function monta(k){for(let i=0;i<2;i++){TUB[i].g.visible=i===k;TUS[i].g.visible=i!==k}}
function wSync(){FAT.D.set(Math.max(0,D.kv).toFixed(1).padStart(4,'0'));for(let i=0;i<2;i++){CUR[i].g.position.x=mm(S.c[i]-LAB.xt);CUR[i].luz((S.c[i]-CMN[i][0])/(CMN[i][1]-CMN[i][0]))}luces();if(AUGON)rayos()}
function layout(){sitio();monta(S.k);SC.updateMatrixWorld(true);wSync()}
/* ================= lo que se oye ================= */
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),fue:()=>PSO.w(FAT.g,0,.08,-.1),man:()=>PSO.w(FAT.k.g),tub:()=>V3(0,YT,ZT)};
SON.trafo('red',()=>PSO.fue(),.022);SON.capa('gas',{r:'r',f:[['bandpass',2350,2.2],['highpass',900]],g:.10,t:.2,p:()=>PSO.tub()});SON.capa('roz',{r:'r',f:[['bandpass',1750,1.0],['highpass',500]],g:.40,t:.05,p:()=>PSO.w(CUR[D.ci||0].g)});
SON.cada(dt=>{SON.pon('red',.45+.55*Math.min(1,D.kv/6),1,.12);SON.pon('gas',D.i,1,.10);D.r=(D.r||0)*Math.exp(-dt/.06);SON.pon('roz',Math.min(1,Math.pow(D.r/40,.8)),.8+.5*Math.min(1,D.r/70),.03)});
function sPrende(v){if(v)SON.roce({f:[['bandpass',3600,1.6]],v:.14,a:.002,s:.02,d:.10,p:PSO.tub()})}
function sTubo(){const p=PSO.tub();SON.golpe([[2480,.034,.10],[4120,.020,.08],[930,.020,.03]],1,p);SON.golpe([[612,.030,.08],[1490,.024,.10],[2710,.012,.08]],.9,p,.30);SON.cristal(V3(MES[0],0,MES[1]),.5);SON.golpe([[2480,.030,.09],[930,.020,.03]],.8,V3(MES[0],0,MES[1]),.16)}
/* ================= mandos ================= */
const sig=()=>{wSync();mcSync();invalidate()};
function setKv(v){v=cl(Math.round(v*10)/10,0,KVM);if(v===S.kv)return;S.kv=v;SON.selector(PSO.man(),.25);sig()}
function setC(i,v){v=cl(v,...CMN[i]);if(v===S.c[i])return;D.r=(D.r||0)+Math.min(60,Math.abs(v-S.c[i])*3);D.ci=i;S.c[i]=v;sig()}
function setTubo(k){if(D.cam||k===S.k)return;D.cam=1;D.v=1;sig()}
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;SON.interruptor(null,.9);sig()}
function applyState(){D.cam=0;D.v=0;D.kv=S.kv;D.i=luce(D.kv);D.lz=S.lz;FAT.k.g.rotation.z=FAT.ang(S.kv);sitio();SALA(D.lz);monta(S.k);wSync();invalidate()}
function reinicio(){const k=S.k;S=initState();if(k!==S.k)LUCES.a();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('xt',326,334)&&n('D',496,504)&&n('gk',595,605))||!Array.isArray(s.c))return;LAB={xt:+x.xt,D:+x.D,gk:+x.gk};const f=(v,a,b,d)=>isFinite(+v)?cl(+v,a,b):d;S={k:s.k?1:0,kv:f(s.kv,0,KVM,KV0),c:s.c.slice(0,2).map((v,i)=>f(v,...CMN[i],initState().c[i])),lz:s.lz?1:0}}
/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.42,.30],T:[.62,.34],P:[.42,.28]};
pick=function(e){if(window.__draw===false)SC.updateMatrixWorld();setRay(e);const ve=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};for(const h of ray.intersectObjects(PICK,false))if(ve(h.object))return h;return null};
const UPZ=V3(0,0,1),fueV=()=>{const p=PSO.w(FAT.g,0,.095,0);return [p,.42,FAT.g.rotation.y,.16]};
const KEYS={fue:{dbl:fueV},sop:{dbl:()=>[V3(.14,YT,ZT),.72,.25,.16]},tub:{tap(){MED.show()},dbl:()=>[V3(0,YT,ZT),.42,.20,.10]},red:{tap(){MED.show()},dbl:()=>[V3(0,YT-.02,ZS+.5),.36,.40,.16]},reg:{dbl:()=>[V3(.02,YR,ZS),.46,.30,.12]},mad:{dbl:()=>[V3(RMX,0,ZS+.44),.34,.05,.95]},mes:{tap(){setTubo(1-S.k)},dbl:false}};
for(const i of[0,1])KEYS['cu'+i]={grab(h){const c=h.point.clone(),p=planePt(UPZ,c);if(!p)return null;const o=S.c[i]-p.x*1000;return {move(){const q=planePt(UPZ,c);if(q)setC(i,Math.round((o+q.x*1000)*2)/2)}}},dbl:()=>[V3(mm(S.c[i]-LAB.xt),YR,ZS),.22,0,.06]};
mando('kv',FAT.k,'fue',()=>FAT.ang(S.kv),a=>setKv(FAT.val(a)),finoR(n=>setKv(S.kv+n*.1),3),.0260,.0190,150);
tag(FAT.B,'fue');tag(SOB,'sop');tag(FNB,'tub');for(const i of[0,1]){tag(TUB[i].B,'tub');tag(TUS[i].B,'mes');tag(CUR[i].B,'cu'+i)}tag(REB,'red');// el tubo de la mesa se toca en cualquier punto, vidrio incluido
 for(const t of TUS){const m=new THREE.Mesh(new THREE.CylinderGeometry(.0150,.0150,TE.y1-TE.y0+.020,12).translate(0,(TE.y1+TE.y0)/2,0),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k:'mes',noFit:true};t.g.add(m)}
tag(RGB_,'reg');tag(MAB,'mad');
const HLG={c0:[CUR[0].B],c1:[CUR[1].B]};

/* ================= lo que se ve por la red ================= */
// El ojo, pegado a la red, ve de frente el tubo y la regla; y, sobre ellos, a un lado y a otro, la imagen de la rendija en el color de cada raya. En cada punto se busca de qué parte del tubo viene la luz que la red manda hacia el ojo en esa dirección: el seno del ángulo cambia en λ/δ. Se mide en milímetros sobre la cara de la regla, desde el tubo
const LMU=[[404.66,.45,.08,.80],[407.78,.45,.08,.82],[410.17,.44,.09,.86],[434.05,.34,.16,1],[435.83,.31,.18,1],[486.13,.10,.86,1],[491.6,.06,.85,.80],[546.07,.30,1,.17],[576.96,1,.87,.12],[579.07,1,.85,.12],[623.4,1,.32,.08],[656.28,1,.10,.11],[690.7,.80,.03,.04]],colR=l=>LMU.find(q=>q[0]===l).slice(1);
// bandas de la molécula de hidrógeno, tenues, entre las rayas del átomo: de 400 a 700 nm
const BAN=(()=>{const n=600,A=new Uint8Array(n*4),g=(l,c,s,a)=>a*Math.exp(-(((l-c)/s)**2)/2),f=l=>l<440?[(440-l)/60*.75,.04,1]:l<490?[0,(l-440)/50,1]:l<510?[0,1,(510-l)/20]:l<580?[(l-510)/70,1,0]:l<645?[1,(645-l)/65,0]:[1,0,0],rn=(()=>{let u=7;return()=>(u=(u*16807)%2147483647)/2147483647})();const P=[];for(let i=0;i<120;i++)P.push([405+235*rn(),.25+.5*rn(),.3+.9*rn()]);
 for(let i=0;i<n;i++){const l=400+i*.5,b=g(l,612,13,.30)+g(l,584,8,.26)+g(l,548,24,.13)+g(l,503,16,.09)+g(l,463,9,.17)+g(l,425,15,.15);let k=.55;for(const [c,s,a] of P)k+=a*Math.exp(-(((l-c)/s)**2)/2);const w=b*k*(l<404?0:1),c=f(l);for(let j=0;j<3;j++)A[4*i+j]=Math.round(255*Math.min(1,w*c[j]));A[4*i+3]=Math.round(255*Math.min(1,w))}
 const t=new THREE.DataTexture(A,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
const NR=9,UR={uQ:{value:new THREE.Vector4(0,0,560,370)},uDi:{value:new THREE.Vector4(500,454,600e-6,1)},uPx:{value:1},uV:{value:2},uB:{value:0},tB:{value:BAN},uL:{value:Array.from({length:NR},()=>new THREE.Vector4())},uM:{value:new Float32Array(NR)}},
 QUA='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 // uDi: distancia a la regla y al tubo, líneas por nanómetro y luz del tubo
 RAM=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:UR,vertexShader:QUA,fragmentShader:`varying vec2 u;uniform vec4 uQ,uDi,uL[${NR}];uniform float uM[${NR}],uPx,uV,uB;uniform sampler2D tB;
float altu(float y){return smoothstep(32.2,30.9,abs(y));}
// la luz que sale del tubo hacia la red desde el punto p de su plano: el capilar, el vidrio de la rendija y el cerco de la muesca de abajo
float tubo(vec2 p){float x=abs(p.x),h=max(1.05,.80*uPx),e=max(.35,.55*uPx),b=altu(p.y)*(smoothstep(h+e,h-e*.6,x)+.055*smoothstep(2.6,2.0,x)+.05*exp(-x/2.2));vec2 q=vec2(p.x,p.y+88.);float r=length(q);return b+.50*exp(-pow((r-3.7)/max(.75,.6*uPx),2.))+.32*exp(-r*r/2.2);}
void main(){vec3 r=normalize(vec3(uQ.xy+(u-.5)*uQ.zw,-uDi.x));vec3 C=vec3(0.);float I=0.;for(int i=0;i<${NR};i++){float m=uM[i];if(m>0.){float a=r.x-(r.x>0.?m:-m),w=sqrt(max(1e-4,1.-a*a-r.y*r.y)),e=tubo(vec2(a,r.y)/w*uDi.y)*uL[i].a;C+=uL[i].rgb*e;I+=e;}}
 if(uB>0.){float l=abs(r.x)/uDi.z,w=sqrt(max(1e-4,1.-r.y*r.y));vec4 b=texture2D(tB,vec2((l-400.)/300.,.5))*uB*altu(r.y/w*uDi.y)*step(400.,l)*step(l,700.);C+=b.rgb;I+=b.a;}
 I*=uDi.w;if(I<.0004)discard;C*=uDi.w;float a=1.-exp(-uV*I);vec3 c=C/max(I,1e-4);c=mix(c,vec3(1.),.42*smoothstep(1.2,4.2,uV*I));gl_FragColor=vec4(c*a,a*.96);}`}),
 // el borde de la ventana de la red, desenfocado, porque está pegada al ojo: 36 × 24 mm a unos 35 del ojo
 MAR=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,uniforms:{uQ:UR.uQ},vertexShader:QUA,fragmentShader:'varying vec2 u;uniform vec4 uQ;void main(){vec2 p=abs(uQ.xy+(u-.5)*uQ.zw)-vec2(246.,158.);float s=length(max(p,0.))+min(max(p.x,p.y),0.)-16.;gl_FragColor=vec4(vec3(.018,.018,.022),smoothstep(-12.,13.,s));}'}),
 ERE=new THREE.Scene(),CQU=new THREE.Camera(),CRE=new THREE.PerspectiveCamera(40,1.5,.05,30);for(const [m,o] of[[RAM,1],[MAR,2]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;q.renderOrder=o;ERE.add(q)}
// VEN: medio ancho y medio alto de lo que deja ver la ventana (mm de la regla)
const VEX=262,VEY=174;
function vRed(q,cx,cy,sx){if(q.w<20||q.h<14)return;const d=mm(LAB.D),n=.06,k=n/d/1000,sy=sx*q.h/q.w,vy=box.clientHeight-q.y-q.h,ag=AGG&&AGG.visible;if(ag)AGG.visible=false;
 CRE.position.set(0,YT,ZS+d);CRE.projectionMatrix.makePerspective((cx-sx/2)*k,(cx+sx/2)*k,(cy+sy/2)*k,(cy-sy/2)*k,n,30);CRE.projectionMatrixInverse.copy(CRE.projectionMatrix).invert();CRE.fov=2*Math.atan(mm(sy)/2/d)/DEG;CRE.updateMatrixWorld();
 const L=RAY[S.k];for(let i=0;i<NR;i++){const l=L[i];UR.uM.value[i]=l?l[0]*1e-6*LAB.gk:0;if(l)UR.uL.value[i].set(...colR(l[0]),l[1])}UR.uQ.value.set(cx,cy,sx,sy);UR.uDi.value.set(LAB.D,LAB.D-(ZT-ZS)*1000,LAB.gk*1e-6,D.i);UR.uPx.value=sx/(q.w*R3.getPixelRatio());UR.uV.value=1.5+4.0*(1-D.lz);UR.uB.value=S.k?.40:0;
 const ac=R3.autoClear,bg=SC.background;SC.background=null;R3.setScissorTest(true);R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.setClearColor(0x000000,1);R3.clear();R3.autoClear=false;SALA.con(.30,()=>drawView(CRE,q));R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.render(ERE,CQU);R3.autoClear=ac;SC.background=bg;R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight);if(ag)AGG.visible=true}
/* ================= de cerca: por la red y la distancia a la que está ================= */
const DWN=V3(0,-1,0),DER=V3(1,0,0),FRE=V3(0,0,-1),ARR=V3(0,1,0),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};let AGG=null;
// la regla de madera, desde arriba, donde la corta el canto del disco que mira al tubo
const vDis=q=>{const h=32;SALA.con(.62,()=>drawOrtho(q,V3(RMX,.0060,ZS+mm(LAB.D)),DWN,DER,mm(h*q.w/Math.max(1,q.h)),{near:.374,far:.02}))},
// la regla del tubo, de frente, junto al cursor i. e: el elemento, que se puede ampliar
 vCur=(q,i,e={})=>{const z=e._z||1,h=30,w=h*q.w/Math.max(1,q.h);SALA.con(.62,()=>drawOrtho(q,V3(mm(S.c[i]-LAB.xt+(e._px||0)*w),YR+mm(13.6-(e._py||0)*h),ZS),FRE,ARR,mm(w/z),{near:.018,far:.02}))};
const RZ1=rz('Lo que se ve mirando el tubo por la red: la regla y, sobre ella, las rayas de colores','r1'),RZ2=rz('La regla de madera, en centímetros, donde la corta el disco de la red','r2'),PIN=mkPin('pinL','','Lo que se ve por la red y la distancia a la que está',{cls:'lect fix',draw(br){const q=rectIn(RZ1,br);vRed(q,0,0,Math.max(556,372*q.w/Math.max(1,q.h)));vDis(rectIn(RZ2,br))}}),VEN=ventanitas(PIN);
PIN.el.append(fig('Por la red',RZ1),fig('Distancia <i>d</i>, en la regla',RZ2));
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
partes([['1','mercurio'],['2','hidrógeno']],()=>D.cam===1?1-S.k:S.k,setTubo);LUCES.def(()=>[0,1],()=>S.k,monta);
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:KVM,s:.1,f:.1,g:()=>S.kv,w:setKv}));
for(const i of[0,1])mcSl(()=>({l:()=>i?'Cursor der.':'Cursor izq.',n:i?'Cursor derecho':'Cursor izquierdo',a:CMN[i][0],b:CMN[i][1],s:.5,f:.5,g:()=>S.c[i],w:v=>setC(i,v),hl:'c'+i}));
const IO='<svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true"><path d="M1 5.500C3 2.200 5.100 1 7.500 1s4.500 1.200 6.500 4.500C12 8.800 9.900 10 7.500 10S3 8.800 1 5.500Z" fill="none" stroke="currentColor" stroke-width="1.400"/><circle cx="7.500" cy="5.500" r="2" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 IL='<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M4.500 9.600c0-1.300-1.900-2.200-1.900-4.700a3.900 3.900 0 0 1 7.800 0c0 2.500-1.900 3.400-1.900 4.700z" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linejoin="round"/><path d="M4.700 11.400h3.600M5.300 13h2.400" stroke="currentColor" stroke-width="1.200" stroke-linecap="round"/></svg>';
mcActs([{go:1,h:()=>MED.on?IB+'<span>Ver el montaje</span>':IO+'<span>Mirar por la red</span>',on:()=>MED.on?MED.hide():MED.show()},{h:()=>IL+'<span>'+(S.lz?'Apagar la luz':'Encender la luz')+'</span>',on:()=>setLz(!S.lz)}]);
SALA.engancha();
const API={fitDesk,SON,CUM,CUB,LUCES,GOL,SALA,D,MED,VL,FAT,TUB,TUS,CUR,RED,RGL,LUZ,HZ,UR,RAY,setKv,setC,setTubo,setLz,posR,luce,wSync,monta,ZS,ZT,YT,YR,CMN,LAB:()=>LAB};
