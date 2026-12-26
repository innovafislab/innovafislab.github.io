/* ================= estado ================= */
// Lo que cambia de un tubo a otro, dentro de sus tolerancias, y se conserva durante la sesión: la distancia L del grafito a la pantalla (mm), el punto de la pantalla donde da el haz sin desviar (mm, respecto del eje), el ajuste de la pantalla de la fuente y el reparto de luz de los anillos
function newLab(){return {L:130+(rnd()-.5)*3,ox:(rnd()-.5)*5,oy:(rnd()-.5)*5,gk:1+(rnd()-.5)*.006,sd:rnd()*6.283}}
let LAB=newLab();const SESV=1,KV0=4,KVM=5,CXR=[-60,12],CYR=[27,39],CSR=[6,115];
// on: la fuente, encendida; kv: tensión pedida con el mando; x, y: dónde está el calibre ante la pantalla (la cara de su pata fija y el canto de abajo de la regla, en mm desde el eje del tubo); s: su abertura; lz: luz del laboratorio encendida
const initState=()=>({on:1,kv:KV0,x:-35,y:34,s:70,lz:1});let S=initState();
/* ================= física ================= */
// Longitud de onda de de Broglie del electrón acelerado con U voltios, en picómetros (con la pequeña corrección relativista)
const lamPm=U=>1226.43/Math.sqrt(U*(1+.97848e-6*U)),
// planos del grafito que dan anillo (pm) y luz relativa de cada uno: los dos intensos y dos débiles, más abiertos (el segundo orden de 213 pm y otro de 80,5 pm)
 DHK=[213,123,106.5,80.5],AHK=[1,.86,.08,.045],
// Bragg: 2·d·sen θ = λ; el haz difractado sale desviado 2θ, en un cono alrededor del haz directo
 coneOf=(U,d)=>{const s=lamPm(U)/(2*d);return s<1?2*Math.asin(s):9},
// diámetro (mm) con que el cono de semiángulo a corta la pantalla, que es un trozo de esfera
 ringD=a=>{const R=TD.Ri*1000,b=LAB.L-R,t=b*Math.cos(a)+Math.sqrt(R*R-b*b*Math.sin(a)**2);return 2*t*Math.sin(a)},
// luz de la pantalla: nada por debajo de 1,2 kV y cada vez más con la tensión. Al ojo le llega comprimida (exponente .42), y así los anillos se distinguen igual de bien con todas las tensiones de la tabla
 lumOf=v=>v<=1.2?0:Math.pow((v-1.2)/(KV0-1.2),1.5);
// D.kv: tensión que da la fuente en este momento; D.fi: calor del filamento, de 0 a 1: en frío no salen electrones; D.lz: luz del laboratorio; D.t: reloj de los electrones dibujados
const D={kv:KV0,fi:1,lz:1,t:0},kvF=()=>S.on?S.kv:0,lumD=()=>lumOf(D.kv)*D.fi;
function electrones(){const U=Math.max(1,D.kv*1000*LAB.gk),l=lumD(),A=Math.pow(l,.42)*(1-.16*(1-D.lz)),G=EDU.uG.value.set(0,0,TD.Ri-mm(LAB.L)),P=V3(mm(LAB.ox),mm(LAB.oy),0);P.z=Math.sqrt(TD.Ri**2-P.x**2-P.y**2);EDU.uU.value.copy(P).sub(G).normalize();
 EDU.uAl.value.set(...DHK.map(d=>coneOf(U,d)));EDU.uAm.value.set(...AHK.map(a=>a*.95*A));EDU.uSp.value.set(.0078*Math.sqrt(KV0/Math.max(1,D.kv)),30*A,.42*A);EDU.uSd.value=LAB.sd;
 EDU.uCo.value=1-.86*Math.min(1,l*2.2);EDU.uCa.value=1.8*uL.uRoom.value;const q=(2.0+4.3*(1-D.lz))*A/uL.uRoom.value;FOCO.luz(.06*q,q,.24*q)}
/* ================= el calibre ================= */
// Apoyado en la ampolla: la cara de atrás toca el vidrio en lo que pasa más cerca del eje, que es una de las patas (13 y 12 mm de ancho) o la regla
const calZ=()=>{const a=S.x,b=S.x+S.s,r=Math.min(a<0?-a:Math.max(0,a-13),b>0?b:Math.max(0,-b-12),S.y);return Math.sqrt(TD.R**2-mm(r)**2)+.0002};
function calUb(){const on=MED.on,p=on?CAL_D:CAL_T;if(CAL.parent!==p)p.add(CAL);CAL_D.position.set(mm(S.x),mm(S.y),calZ());calSet(on?S.s:18)}
/* ================= en cada fotograma: lo que se está moviendo ================= */
// la luz del laboratorio, también para el calibre, que lleva la suya
function luzS(){SALA(D.lz);CALU.uRoom.value=Math.min(1,2*uL.uRoom.value)}
function paso(dt){let mv=false;if(dt>0){if(Math.abs(D.lz-S.lz)>.002){D.lz+=(S.lz-D.lz)*(1-Math.exp(-dt/.11));if(Math.abs(D.lz-S.lz)<=.002)D.lz=S.lz;luzS();mv=true}
  const k=kvF(),d=k-D.kv;if(Math.abs(d)>1e-4){const n=Math.abs(d)<.003?k:D.kv+d*(1-Math.exp(-dt/.045));D.kv=n;mv=true}
  if(D.fi!==S.on){D.fi+=(S.on-D.fi)*(1-Math.exp(-dt/(S.on?.9:.35)));if(Math.abs(D.fi-S.on)<.004)D.fi=S.on;mv=true}
  if(AUGON&&lumD()>0){D.t=(D.t+dt*.55*Math.sqrt(D.kv/KV0))%1;mv=true}}
 {const a=FUE.ang(S.kv),d=a-FUE.k.g.rotation.z;if(Math.abs(d)>1e-3){FUE.k.g.rotation.z=dt>0?a-d*Math.exp(-dt*22):FUE.k.g.rotation.z;mv=true}}
 if(GOL.paso(dt)){mv=true;TUB.g.rotation.x=GOL.y(11,7,.0040);TUB.g.rotation.y=GOL.y(8.3,6,.0030)}
 if(mv)wSync();return mv}
function wSync(){FUE.sw.pon(S.on);FUE.D.set(S.on?Math.max(0,D.kv).toFixed(2):'off');electrones();if(AUGON)haz()}
function layout(){const k=TALL?'T':'S',[x,z,g]=LD().cal;ponL(k);CBV=CBC[k];for(const q in CBS)CBS[q].g.visible=q===k;CAL_T.position.set(x,.0002,z);CAL_T.rotation.set(-Math.PI/2,0,g);calUb();SC.updateMatrixWorld(true);contorno();wSync()}
// el contorno de la base del soporte entra entero en el encuadre
function contorno(){const P=[[-23.6,-115.7],[23.6,-115.7],[95,-78],[95,-17.6],[29,17],[-29,17],[-95,-17.6],[-95,-78]];DESK.extra.length=0;P.forEach((a,i)=>{const b=P[(i+1)%8];for(let k=0;k<5;k++)for(const y of[8,33])DESK.extra.push(V3(mm(a[0]+(b[0]-a[0])*k/5),mm(y),-mm(a[1]+(b[1]-a[1])*k/5)).applyMatrix4(HOL.matrixWorld))})}
/* ================= lo que se oye ================= */
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),man:()=>PSO.w(FUE.k.g),amp:()=>PSO.w(TUG,0,0,.06)};
SON.capa('roz',{f:[['lowpass',1900]],g:.030,p:()=>PSO.amp()}); // la corredera del calibre
SON.cada(dt=>{D.r=(D.r||0)*Math.exp(-dt/.06);SON.pon('roz',Math.min(1,Math.pow(D.r/40,.8)),.8+.5*Math.min(1,D.r/70),.03)});
/* ================= mandos ================= */
const sig=()=>{wSync();mcSync();invalidate()};
function setKv(v){v=cl(Math.round(v*100)/100,0,KVM);if(v===S.kv)return;S.kv=v;sig()}
function setCal(x,y,s){x=cl(x,...CXR);y=cl(y,...CYR);s=cl(Math.round(s*100)/100,...CSR);D.r=(D.r||0)+Math.min(50,Math.abs(s-S.s)*5+Math.abs(x-S.x)*2);Object.assign(S,{x,y,s});calUb();mcSync();invalidate()}
function red_(){S.on=S.on?0:1;SON.interruptor(PSO.w(FUE.g,0,.06,-.20));sig()} // el interruptor de la fuente está detrás
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;SON.interruptor(null,.9);sig()}
function applyState(){D.kv=kvF();D.fi=S.on;D.lz=S.lz;FUE.k.g.rotation.z=FUE.ang(S.kv);luzS();calUb();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('L',128,132)&&n('ox',-3,3)&&n('oy',-3,3)&&n('gk',.99,1.01)))return;LAB={L:+x.L,ox:+x.ox,oy:+x.oy,gk:+x.gk,sd:+x.sd||0};const f=(v,a,b,d)=>isFinite(+v)?cl(+v,a,b):d,i=initState();S={on:s.on===0?0:1,kv:f(s.kv,0,KVM,KV0),x:f(s.x,...CXR,i.x),y:f(s.y,...CYR,i.y),s:f(s.s,...CSR,i.s),lz:s.lz?1:0}}
/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.125,.536],T:[.62,.42],P:[-.125,.42]}; // S: la vista que Rubén mandó en una foto (26 dic)
const cerT=()=>[PSO.w(TUG,0,0,.02),.42,LD().hol[2]+(TALL?-.10:.12),.38],KEYS={fue:{dbl:()=>[PSO.w(FUE.g,0,.06,0),.44,LD().fue[2],.16]},fbt:{tap:red_,dbl:false},hol:{dbl:cerT},cal:{tap(){unToque(()=>{if(!MED.on)MED.show()})},dbl:()=>[CAL_T.localToWorld(V3(.078,.004,.002)),.34,-.04,.85]}};
mando('kv',FUE.k,'fue',()=>FUE.ang(S.kv),a=>setKv(FUE.val(a)),.0230,.0140,150);
tag(FUE.B,'fue');basculaK(FUE.sw,'fbt');tag(HOB,'hol');tag(TUB.B,'hol');tag(TUB.F,'hol');tag(CAL,'cal');{const m=new THREE.Mesh(new THREE.BoxGeometry(.197,.040,.016).translate(.0795,.006,.007),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k:'cal',noFit:true};CAL.add(m)} // tumbado en la mesa es muy fino: una zona algo más ancha recoge los toques
// el tubo se toca en cualquier punto de la ampolla, vidrio incluido
{const m=new THREE.Mesh(new THREE.SphereGeometry(TD.R,24,16),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k:'hol',noFit:true};TUG.add(m)}
const HLG={};
/* ================= de frente: la pantalla y el nonio ================= */
// Se mira a lo largo del eje del tubo y sin perspectiva: así un milímetro mide lo mismo en toda la imagen. (x, y, z): milímetros en el marco del tubo
const EJT={x:V3(),y:V3(),z:V3(),m:V3(),c:V3()};function ejesT(){TUG.updateWorldMatrix(true,false);const e=TUG.matrixWorld.elements;EJT.x.set(e[0],e[1],e[2]).normalize();EJT.y.set(e[4],e[5],e[6]).normalize();EJT.z.set(e[8],e[9],e[10]).normalize();EJT.m.copy(EJT.z).negate();EJT.c.set(e[12],e[13],e[14])}
const enT=(x,y,z)=>EJT.c.clone().addScaledVector(EJT.x,mm(x)).addScaledVector(EJT.y,mm(y)).addScaledVector(EJT.z,mm(z));let AGG=null;
// con el laboratorio a oscuras, la luz que queda basta para ver el calibre; y el vidrio de delante refleja menos, que es como se mira
function frente(u,f){const ag=AGG&&AGG.visible,k=TUB.V.uniforms.uVa.value.w;if(ag)AGG.visible=false;TUB.V.uniforms.uVa.value.w=k*.17;CALU.uFr.value=1;const c=CALU.uRoom.value;CALU.uRoom.value=Math.max(c,u+.15);ejesT();SALA.con(u,f);CALU.uRoom.value=c;CALU.uFr.value=0;TUB.V.uniforms.uVa.value.w=k;if(ag)AGG.visible=true}
const FNP=new THREE.Color(),vPan=(q,cx,cy,sx)=>frente(.30,()=>drawOrtho(q,enT(cx,cy,TD.R*1000),EJT.m,EJT.y,mm(sx),{near:.020,far:1.60,bg:FNP.setRGB(...[.76,.75,.73].map(v=>v*(.05+.95*D.lz)))}));
// el nonio, de cerca; e: el elemento, que se puede ampliar
const vNon=(q,e={})=>{const z=e._z||1,r=nzRect(q.w,Math.max(1,q.h),S.s);frente(.80,()=>drawOrtho(q,enT(S.x+r.x+(e._px||0)*r.sx,S.y+r.y-(e._py||0)*r.sy,calZ()*1000),EJT.m,EJT.y,mm(r.sx/z),{near:.012,far:1.60,bg:FNP}))};
// los anillos se ven en la propia pantalla del tubo, también en el móvil: no hay ventanitas, y solo se busca sitio para el panel
ventanitas({el:document.createElement('div')});
// en el ordenador, la vista de inicio es la de su foto: algo más lejos de lo que cabría; en una ventana baja, un poco menos, para que no salga pequeño
fitV0=(f=>()=>{const r=f();if(r&&!PM()&&!TALL){r.dist*=1.13+.127*cl((box.clientHeight-560)/260,0,1);r.tg.x-=.0096;r.tg.z-=.0108}return r})(fitV0);
/* ================= ventana de medida: los anillos y el calibre ================= */
function lado(){const a=mcBox.getBoundingClientRect(),b=$('.left .card').getBoundingClientRect();MED.el.classList.toggle('pl',!PM()&&a.left+a.right<b.left+b.right)}
const VO={w:150,h:112,cx:0,cy:11,lim:[-78,78,-66,80],z0:1,zm:14,
 // la corredera se arrastra por su pata, por el nonio o por debajo de su punta; lo demás lleva el calibre entero
 hit(m,t){const u=m[0]-S.x,v=m[1]-S.y,s=S.s,d=(a,b,c,e)=>u>=a-t&&u<=b+t&&v>=c-t&&v<=e+t,b=t>4?14:0;
  if(d(s,s+12,-40-b,0)||d(s-2,s+41,-9,21)||d(s-6,s,15,33))return {cur:'ew-resize',move:(o=>p=>setCal(S.x,S.y,p[0]+o))(s-m[0])};
  if(d(-13,0,-40-b,33)||d(-13,Math.max(172,s+60),0,15))return {cur:'move',move:((a,c)=>p=>setCal(p[0]+a,p[1]+c,S.s))(S.x-m[0],S.y-m[1])};return null}};
var MED=ventana({title:'La pantalla, de frente',cls:'pw',html:'<div class="zg"><div class="zi" role="img" aria-label="La pantalla del tubo vista de frente, con los anillos de difracción y el calibre apoyado en la ampolla"></div><div class="tiras"><figure class="nz"><figcaption>Nonio del calibre</figcaption><div class="vnz t0" role="img" aria-label="La regla y el nonio del calibre, de cerca"></div></figure></div></div>',
 open(){calUb();lado();VL.home();SON.metal(PSO.amp(),.20,1.3);SON.cristal(PSO.amp(),.22,.9,.02)},close(){calUb();const [x,z]=LD().cal;SON.metal(V3(x,0,z),.5);SON.madera(V3(x,0,z),.35)},resize(){lado();VL.clamp()},
 draw(br){const g=VL.geo();vPan(rectIn($('.pw .zi'),br),VL.cx,VL.cy,g.sx);const e=$('.pw .t0');vNon(rectIn(e,br),e)}});
const VL=visor($('.pw .zi'),VO);zoomable($('.pw .t0'),invalidate);
/* ================= el camino de los electrones (vista añadida) ================= */
// El haz, del cátodo a la lámina; de la lámina a la pantalla, el que sigue recto y los dos conos difractados. Quietos; por ellos avanzan los electrones, más deprisa cuanta más tensión
const HZ={};
function hazCrea(){AGG=new THREE.Group();TUG.add(AGG);const V=`uniform vec3 uG,uU;uniform float uAn,uR;varying vec2 q;varying float l,sn;void main(){float t=uv.y,f=uv.x*6.2831853;vec3 a=normalize(cross(uU,vec3(0.,1.,0.))),b=cross(uU,a),d=cos(uAn)*uU+sin(uAn)*(cos(f)*a+sin(f)*b);float h=dot(uG,d),T=-h+sqrt(max(0.,h*h-dot(uG,uG)+uR*uR));l=T;sn=sin(uAn);q=vec2(uv.x,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(uG+d*T*t,1.);}`,
 F=`uniform vec3 uC;uniform float uO,uT,uN;varying vec2 q;varying float l,sn;float h1(float n){return fract(sin(n*12.9898)*43758.5453);}void main(){float n=uN,i=floor(q.x*n),r=l*q.y,x=(fract(q.x*n)-.5)/n*6.2831853*sn*r,s=q.y*4.-uT*4.+h1(i)*4.,y=(fract(s)-.5)*l/4.,d=length(vec2(x,y)),o=smoothstep(.0011,.0006,d)*smoothstep(.02,.10,q.y);gl_FragColor=vec4(mix(uC,vec3(1.),o*.55),uO*(.16+.10*q.y)+o*.85*min(1.,uO*1.6));}`,
 mk=(c,n)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1,64,8),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uG:EDU.uG,uU:EDU.uU,uAn:{value:.1},uR:{value:TD.Ri-.0004},uC:{value:new THREE.Color(...c)},uO:{value:1},uT:{value:0},uN:{value:n}},vertexShader:V,fragmentShader:F}));m.frustumCulled=false;m.renderOrder=111;m.userData.noFit=true;m.raycast=()=>{};AGG.add(m);return m};
 HZ.C=[mk([.30,1,.62],26),mk([.42,.88,1],34)];
 // haces rectos: dos tubos finos con sus electrones en fila
 const W='varying float t;void main(){t=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',X='uniform float uT,uN,uO;varying float t;void main(){float s=fract(t*uN-uT*4.),o=smoothstep(.30,.16,abs(s-.5));gl_FragColor=vec4(mix(vec3(.55,1.,.80),vec3(1.),o),(.34+.62*o)*uO);}';
 HZ.B=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.0008,.0008,1,10,1,true).translate(0,.5,0).rotateX(Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uT:{value:0},uN:{value:i?18:7},uO:{value:1}},vertexShader:W,fragmentShader:X}));m.renderOrder=112;m.userData.noFit=true;m.raycast=()=>{};AGG.add(m);return m});
 // lo que queda detrás de la pantalla o del brazo se ve a través, más tenue
 HZ.X=[...HZ.C,...HZ.B].map(m=>{const u=m.material.uniforms,k=m.material.clone();k.uniforms=Object.assign({},u,{uO:{value:0}});k.depthFunc=THREE.GreaterDepth;const x=new THREE.Mesh(m.geometry,k);x.frustumCulled=false;x.renderOrder=m.renderOrder+3;x.userData.noFit=true;x.raycast=()=>{};m.add(x);return ()=>k.uniforms.uO.value=u.uO.value*.42})}
function haz(){if(!AGG)return;const l=lumD();AGG.visible=AUGON&&l>0;if(!AGG.visible)return;const G=EDU.uG.value,U=EDU.uU.value,o=Math.min(1,.35+.65*l);HZ.C.forEach((m,i)=>{const u=m.material.uniforms;u.uAn.value=i?EDU.uAl.value.y:EDU.uAl.value.x;u.uO.value=o*(i?.8:1);u.uT.value=D.t});
 const Z=V3(0,0,1),h=G.dot(U),T=-h+Math.sqrt(h*h-G.lengthSq()+(TD.Ri-.0004)**2),P=V3(0,0,-.1090);[[P,G.clone().sub(P)],[G,U.clone().multiplyScalar(T)]].forEach(([p,v],i)=>{const m=HZ.B[i],L=v.length();m.position.copy(p);m.quaternion.setFromUnitVectors(Z,v.divideScalar(L));m.scale.set(1,1,L);m.material.uniforms.uT.value=D.t;m.material.uniforms.uO.value=o});for(const f of HZ.X)f()}
function augSync(on){if(on&&!AGG)hazCrea();if(!AGG)return;AGG.visible=on;if(on)haz()}
/* ================= panel ================= */
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:KVM,s:.01,f:.01,g:()=>S.kv,w:setKv}));
const conV=f=>v=>{if(!MED.on)MED.show();f(v)};
mcSl(()=>({l:()=>'Calibre',n:'Posición del calibre',a:CXR[0],b:CXR[1],s:.1,f:.1,g:()=>S.x,w:conV(v=>setCal(v,S.y,S.s))}));
mcSl(()=>({l:()=>'Abertura',n:'Abertura del calibre',a:CSR[0],b:CSR[1],s:.05,f:.05,g:()=>S.s,w:conV(v=>setCal(S.x,S.y,v))}));
const ICA='<svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M1 1.500h13M1 4.500h13M3 4.500v7.500M9 4.500v7.500" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 IL='<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M4.500 9.600c0-1.300-1.900-2.200-1.900-4.700a3.900 3.900 0 0 1 7.800 0c0 2.500-1.900 3.400-1.900 4.700z" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linejoin="round"/><path d="M4.700 11.400h3.600M5.300 13h2.400" stroke="currentColor" stroke-width="1.200" stroke-linecap="round"/></svg>';
mcActs([{go:1,h:()=>MED.on?IB+'<span>Ver el montaje</span>':ICA+'<span>Medir anillos</span>',on:()=>MED.on?MED.hide():MED.show()},{h:()=>IL+'<span>'+(S.lz?'Apagar la luz':'Encender la luz')+'</span>',on:()=>setLz(!S.lz)}]);
SALA.engancha();
//@@FILE ayu.js
const API={AYU:()=>AYU,fitDesk,SON,CUM,CUB,GOL,SALA,FOCO,D,MED,VL,FUE,HOL,TUG,TUB,CAL,EDU,HZ,setKv,setCal,setLz,ringD,coneOf,lumOf,lamPm,DHK,wSync,calZ,nzRect,LAB:()=>LAB};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({cal:1});for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
