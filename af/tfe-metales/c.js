/* ================= estado y física ================= */
// Un cilindro de metal con un calefactor en la tapa. El calefactor se calienta con la potencia I·V y le cede el calor al cilindro; este pierde un poco hacia el aire, más cuanto más caliente está. La sonda lo sigue con algo de retraso
const NM=['Aluminio','Cobre'],MAS=[.2264,.7486],VMX=20,IMX=5,CH=3.5,KH=.75,TAUS=5; // masas (kg); tensión y corriente máximas de la fuente; capacidad del calefactor (J/K) y cómo cede el calor (W/K); retraso de la sonda (s)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: resistencia de cada calefactor a 20 °C (Ω), temperatura del laboratorio (°C), calor específico de cada pieza (J/kg·K, según la aleación), pérdidas (W/K) y calibración del termopar
function newLab(){const u=()=>rnd()*2-1;return {R:[11.15+.12*u(),11.15+.12*u()],Ta:20.6+1.6*rnd(),c:[866+3*u(),373.5+1.5*u()],g:.022+.0015*u(),kt:1+.002*u(),ot:.15*u()}}
let LAB=newLab();const SESV=2;
// m: cilindro conectado (0, aluminio; 1, cobre); on: fuente encendida; vc, vf: mandos de tensión, grueso y fino (V); il: límite de corriente (A); t, cro, pa: cronómetro (s), en marcha, y tiempo parcial si lo enseña; hora: enseña la hora; vel: a cuántas veces lo real va el tiempo; vt: el polímetro (en tfe_pol.js)
const initState=()=>({m:0,on:1,vc:12,vf:0,il:3,t:0,cro:1,pa:null,hora:0,vel:1,vt:[3,1,'',0,0,0,0]});
let S=initState();
// D: temperatura de los dos cilindros, del calefactor conectado y de la sonda (°C); corriente y tensión; relojes; giro de los mandos, que siguen a su valor; bt, bq: teclas del cronómetro, lo hundidas que están y lo que les queda
const D={T:[21,21],h:21,s:21,I:0,V:0,cc:0,tf:9,tt:9,tc:0,Tt:21,kv:12,kf:0,ki:3,po:1,ph:0,fl:0,bt:[0,0,0],bq:[0,0,0],k:0,sw:0}; // k: el cilindro que está conectado, a la vista (mientras se pesa uno, es el otro); sw: lo que le queda al cambio de uno por otro (s)
const vSet=()=>cl(S.vc+S.vf,0,VMX),Rh=()=>LAB.R[S.m]*(1+4e-4*(D.h-20))+.03;
function red(){const R=Rh(),v=S.on?vSet():0;D.cc=S.on&&v/R>S.il?1:0;D.I=D.cc?S.il:v/R;D.V=D.cc?S.il*R:v}
// pérdidas por convección natural: crecen algo más que la diferencia de temperatura
const perd=T=>{const d=T-LAB.Ta;return LAB.g*d*Math.pow(Math.max(Math.abs(d),.5)/13,.22)};
function fisica(dt){red();const m=S.m,q=KH*(D.h-D.T[m]);D.h+=(D.I*D.I*(Rh()-.03)-q)/CH*dt;D.T[m]+=(q-perd(D.T[m]))/(MAS[m]*LAB.c[m])*dt;const o=1-m;D.T[o]-=perd(D.T[o])/(MAS[o]*LAB.c[o])*dt;D.s+=(D.T[m]-D.s)*(1-Math.exp(-dt/TAUS))}
// pasan dt segundos de reloj, que en el montaje son dt·vel
function avanza(dt){const q=dt*S.vel,n=Math.ceil(q/.25);for(let i=0;i<n;i++)fisica(q/n);if(S.cro)S.t=Math.min(5999.99,S.t+q)}
/* ----- lo que marca cada aparato ----- */
const lT=()=>leeN(S.vt,{T:D.Tt,dT:1,V:0,I:0,b:'A'}),horaTxt=()=>{const d=new Date(),z=v=>String(v).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())+','+z(d.getSeconds())},cronoTxt=()=>S.hora?horaTxt():chrTxt(S.pa??S.t);
function pantallas(dt){let r=false;D.tf+=dt;D.tt+=dt;D.tc+=dt;
 if(D.tf>=.33){D.tf=0;const n=k=>(rnd()+rnd()-1)*k,c=(v,d)=>Math.max(0,v).toFixed(d);if(FBD.set(S.on?c(D.I+n(.003)*(D.I>0),2)+'|'+c(D.V+n(.02)*(D.V>0),1)+'|'+(D.cc?'cc':'cv'):'||'))r=true}
 if(D.tt>=.40){D.tt=0;D.Tt=LAB.Ta+(D.s-LAB.Ta)*LAB.kt+LAB.ot+(rnd()+rnd()-1)*.035;if(DTE.set(lT()))r=true}
 if(D.tc>=.030){D.tc=0;if(CHR.set(cronoTxt()))r=true}return r}
/* ----- lo que se mueve ----- */
const ang=u=>-(-135+270*u)*DEG,hacia=(o,k,q,v,dt)=>{const d=q-o[k];if(Math.abs(d)<1e-6)return false;o[k]+=cl(d,-dt*v,dt*v);return true};
function mandos(dt){let m=false;for(const [k,q,v] of[['kv',S.vc,34],['kf',S.vf,1.8],['ki',S.il,8],['po',S.on,9]])if(hacia(D,k,q,v,dt))m=true;for(let i=0;i<3;i++){D.bq[i]=Math.max(0,D.bq[i]-dt);if(hacia(D.bt,i,D.bq[i]>0?1:0,22,dt)||D.bq[i]>0)m=true}if(POL.paso(S.vt,dt))m=true;return m}
function wSync(){const z=GOL.y(23,9,.012);MV.gira(0,ang(D.ki/IMX)+z);MV.gira(1,ang(D.kf+.5)-z);MV.gira(2,ang(D.kv/VMX)+z);MV.gira(3,0,-.0032*D.po);for(let i=0;i<3;i++)MV.gira(4+i,0,-.0014*D.bt[i])}
let uT=0;
function paso(dt){if(dt<=0)return true;const pe=pesaje(dt);if(!pesan())avanza(dt);D.ph+=dt;const mv=mandos(dt)||pe,g=GOL.paso(dt);wSync();uT=performance.now();const p=pantallas(dt);const a=calorStep(dt);return !!(mv||g||p||a||GOL.t<.6||S.cro&&S.vel>0&&S.pa===null&&!S.hora)}
// con el cronómetro parado, la temperatura sigue su curso: se cuenta sin dibujar, y se vuelve a dibujar cuando cambia una cifra
setInterval(()=>{const n=performance.now(),q=(n-uT)/1000;if(RUN||document.hidden||window.__frz||WIN||q<.25)return;uT=n;if(pesan())return;avanza(Math.min(q,1));if(pantallas(Math.min(q,1))){VRS++;invalidate()}},300);
const sig=()=>{mcSync();invalidate()};
/* ----- lo que se puede hacer ----- */
const enG=(g,x,y,z)=>V3(x,y,z).applyMatrix4(g.matrixWorld),PFU=j=>enG(GF,FBK.kx[j],FBK.y0+FBK.ky,.02),PCI=()=>enG(GC,0,.03,0),PCR=()=>enG(GR,0,.030,0),PPO=()=>enG(GP,0,.09,-.02);
let tuV=12;const tic=(j,d)=>{if(Math.abs(d-tuV)>=.25){tuV=d;SON.roce({f:[['bandpass',1400,2.2]],v:.012,a:.005,d:.022,p:PFU(j)})}};
function setV(v){v=Math.round(cl(v,0,VMX)*100)/100;S.vc=cl(v-S.vf,0,VMX);tic(2,v);D.tf=9;sig()}
function setF(v){S.vf=Math.round(cl(v,-.5,.5)*100)/100;tic(1,v*4);D.tf=9;sig()}
function setI(v){S.il=Math.round(cl(v,0,IMX)*20)/20;tic(0,v*2);D.tf=9;sig()}
function enciende(on){S.on=on?1:0;const p=enG(GF,FBK.px,FBK.y0+FBK.py,.01);SON.toca('pulsa',{v:.42,k:.86,p});SON.toca('suelta',{v:.26,k:.9,t:.10,p});D.tf=9;sig()}
const cual=()=>{for(const m of[0,1])for(const s of[0,1])CIL[m][s].g.visible=(s===0)===(m===D.k)};
const suelo=m=>SON.toca(m?'laton':'alum',{v:.34,k:m?.82:1,p:PCI()});
// se conecta el otro cilindro: el que estaba se queda al lado, enfriándose
function metal(m){if(m===S.m)return;S.m=m;D.h=D.T[m];D.s=D.T[m]+(D.s-D.T[1-m])*.4;if(!pesan())conecta(m);D.tf=D.tt=9;sig()}
// los cables y la sonda pasan al cilindro k, y el otro queda libre
function conecta(k){const m=D.k;SON.toca('clavija',{v:.24,p:PCI()});SON.toca(m?'laton':'alum',{v:.26,k:m?.82:1,t:.20,p:enG(GD,0,.02,0)});SON.toca(k?'laton':'alum',{v:.30,k:k?.82:1,t:.46,p:PCI()});SON.toca('clavija',{v:.26,k:1.06,t:.66,p:PCI()});D.k=k;D.sw=.62;fundido(()=>{cual();SC.updateMatrixWorld(true);BAKE.request()})}
/* ----- pesar los cilindros (pesc.js) ----- */
// Va a la balanza el metal elegido, que tiene que estar suelto: si es el conectado, los cables y la sonda pasan antes al otro, y al volver se conecta el elegido. Mientras se pesa, el tiempo de la medida no corre
const PSR=pesAqui({b:BAL,dur:1.25,espera:.12,cual:()=>S.m,W:()=>MAS[PSR.c]*1000,listo:()=>D.k===1-PSR.c&&!D.sw,llega(q){SON.toca(PSR.c?'laton':'alum',{v:.30,k:PSR.c?.82:1,p:enG(GD,0,.02,0)})},tecla(){SON.tecla(BAL.g.position,.7)},
 vista:()=>[BAL.plato().add(V3(0,.020,.018)),CAM.aspect>1?.40:.36/Math.min(1,CAM.aspect/.75),.06,.62]}),pesan=()=>PSR.on||PSR.u>0||D.k!==S.m||D.sw>0;
function pesaje(dt){let mv=false;if(D.sw>0){D.sw=Math.max(0,D.sw-dt);mv=true}const k=PSR.on?1-S.m:S.m;if(!PSR.u&&!D.sw&&D.k!==k){conecta(k);mv=true}if(PSR.paso(dt))mv=true;ponD();return mv||D.sw>0}
// el cilindro suelto: en su sitio de la mesa, o camino de la balanza
function ponD(){const o=LY().d,u=PSR.u;if(!u){GD.position.set(o[0],0,o[1]);return}const a=V3(o[0],0,o[1]),b=BAL.plato(),h=.075;GD.position.copy(ruta([a,V3(a.x,.030,a.z),V3((a.x*2+b.x)/3,h,(a.z*2+b.z)/3),V3((a.x+b.x*2)/3,h,(a.z+b.z*2)/3),V3(b.x,b.y+.030,b.z),b],ease(u)))}
// empieza una medida: el cilindro conectado, frío; la fuente, encendida; el cronómetro, de cero
function empieza(){D.T[S.m]=D.h=D.s=LAB.Ta;S.t=0;S.pa=null;S.hora=0;S.cro=1;if(!S.on)enciende(1);if(S.vel===0)S.vel=1;D.tf=D.tt=D.tc=9;D.bq[0]=.13;SON.pitido(PCR(),1);sig()}
const teclaC=(i,v)=>{D.bq[i]=.13;D.tc=9;SON.toca('pulsa',{v:.14,k:1.55,p:PCR()});SON.pitido(PCR(),v);sig()};
function cronoD(){S.hora=0;S.cro=S.cro?0:1;S.pa=null;teclaC(0,1)}
function cronoI(){S.hora=0;if(S.pa!==null)S.pa=null;else if(S.cro)S.pa=S.t;else S.t=0;teclaC(1,.8)}
function cronoM(){S.hora=S.hora?0:1;teclaC(2,.8)}
function setVel(v){S.vel=v;SON.tecla(null,.35);sig()}
GOL.L.push(k=>{SON.toca('mesa',{v:.55*k})||SON.mesa(k);SON.toca('alum',{v:.05*k,k:.9,t:.015,p:enG(GD,0,.02,0)})});
/* ================= todo en su sitio ================= */
const VW={S:[.03,.40],T:[.05,.58],P:[.03,.38]},LY=()=>LAY[TALL?1:0];
function coloca(){const o=LY();for(const [g,k] of[[GF,'f'],[GP,'p'],[GC,'c'],[GD,'d'],[GR,'r'],[BAL.g,'w']]){g.position.set(o[k][0],0,o[k][1]);g.rotation.y=o[k][2]}CAB.forEach((b,j)=>b.B.g.visible=j===(TALL?1:0));BAL.g.updateMatrixWorld(true);ponD();cual()}
function layout(){coloca();SC.updateMatrixWorld(true);calorPos();wSync()}
// de pie, la balanza también cuenta en el encuadre: está delante de todo, y si no, se corta por abajo
DESK.more=()=>TALL?[-.054,.054].flatMap(x=>[-.064,.066].map(z=>V3(x,.004,z).applyMatrix4(BAL.g.matrixWorld))):[];
function applyState(){PSR.fuera();D.k=S.m;D.sw=0;ponD();D.kv=S.vc;D.kf=S.vf;D.ki=S.il;D.po=S.on;POL.pon(S.vt);cual();red();D.tf=D.tt=D.tc=9;pantallas(0);wSync();invalidate()}
function reinicio(){S=initState();D.T=[LAB.Ta,LAB.Ta];D.h=D.s=D.Tt=LAB.Ta;applyState();SC.updateMatrixWorld(true);BAKE.request();mcSync()}
D.T=[LAB.Ta,LAB.Ta];D.h=D.s=D.Tt=LAB.Ta;
function sesLoad(s,x,f){if(!(Array.isArray(x.R)&&x.R.every(v=>v>10&&v<13)&&x.Ta>19&&x.Ta<24&&Array.isArray(x.c)&&x.c[0]>850&&x.c[0]<920&&x.c[1]>365&&x.c[1]<395&&x.g>.015&&x.g<.05&&Math.abs(x.kt-1)<.01&&Math.abs(x.ot)<.5))return;LAB={R:x.R.map(Number),Ta:+x.Ta,c:x.c.map(Number),g:+x.g,kt:+x.kt,ot:+x.ot};
 const i=initState(),n=(q,d,M)=>Array.isArray(q)&&q.length===d.length?d.map((z,j)=>typeof z==='string'?(typeof q[j]==='string'?q[j].slice(0,8):z):isFinite(+q[j])?cl(+q[j],M[j][0],M[j][1]):z):d,b=[0,1];
 S=Object.assign(i,{m:s.m?1:0,on:s.on?1:0,vc:f('vc',0,VMX,12),vf:f('vf',-.5,.5,0),il:f('il',0,IMX,3),t:f('t',0,5999,0),cro:s.cro?1:0,vel:[0,1,5,15].includes(s.vel)?s.vel:1,vt:n(s.vt,i.vt,[[0,6],b,b,[-1e3,1e3],b,b,[0,4]])});S.vt[0]=Math.round(S.vt[0]);const T=Array.isArray(s.Z)&&s.Z.length===4&&s.Z.every(v=>v>15&&v<260)?s.Z:null;D.T=T?[T[0],T[1]]:[LAB.Ta,LAB.Ta];D.h=T?T[2]:LAB.Ta;D.s=T?T[3]:LAB.Ta}
addEventListener('pagehide',()=>{S.Z=[...D.T,D.h,D.s]},{capture:true});document.addEventListener('visibilitychange',()=>{S.Z=[...D.T,D.h,D.s]},{capture:true});

/* ================= el calor, a la vista ================= */
// La carga que circula por los cables, el transistor que se calienta y el calor que sale de él, se reparte por el metal y, en pequeña parte, se escapa al aire
// Lo que va por dentro del metal se ve a través del cilindro, pero no a través de lo que haya delante: cada punto se compara con la escena a la altura de la cara del cilindro por la que se mira
const CAL_=(()=>{const nc=[0,1].map(k=>Math.round((CAB[0].cu[k].getLength()+CAB[1].cu[k].getLength())/2/.0088)),N={r:nc[1],b:nc[0],h:330,a:110},Q=[];let i=0;for(const t in N)for(let k=0;k<N[t];k++){const e={t,i:i++,k,n:N[t],u:rnd(),v:.75+.5*rnd(),a:6.2832*rnd(),y:rnd(),r:rnd(),f:6.2832*rnd()};if(t==='h'){const y=.0030+.0440*e.y,q=(y>.006&&y<.034?.0205:.0222)*Math.sqrt(e.r);e.p=[q*Math.cos(e.a),y,q*Math.sin(e.a)];e.s=[XCH+(rnd()-.5)*.0094,CYH-.0006,.0025+(rnd()-.5)*.0086]}Q.push(e)}
 const n=Q.length,P=new Float32Array(3*n),C=new Float32Array(n),A=new Float32Array(n),T=new Float32Array(n),g=new THREE.BufferGeometry();for(const e of Q)T[e.i]=e.t==='h'?1:0;for(const [k,a,c] of[['position',P,3],['aC',C,1],['aA',A,1],['aT',T,1]])g.setAttribute(k,new THREE.BufferAttribute(a,c));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uH:{value:800},uA:{value:0},uMi:{value:new THREE.Matrix4()}},vertexShader:'attribute float aC,aA,aT;uniform float uH;uniform mat4 uMi;varying float vC,vA;void main(){vC=aC;vA=aA;vec4 p=modelViewMatrix*vec4(position,1.);float b=.0030;if(aT>.5){vec3 l=(uMi*vec4(position,1.)).xyz,d=normalize((uMi*vec4(cameraPosition,1.)).xyz-l);float a=dot(d.xz,d.xz),k=dot(l.xz,d.xz),c=dot(l.xz,l.xz)-'+(CYR*CYR).toExponential(5)+',t=(-k+sqrt(max(k*k-a*c,0.)))/max(a,1e-5);if(d.y>1e-4)t=min(t,('+CYH.toFixed(4)+'-l.y)/d.y);b=max(t,0.)+.0016;}vec4 q=projectionMatrix*vec4(p.xyz*(1.-b/length(p.xyz)),1.);gl_Position=projectionMatrix*p;gl_Position.z=q.z/q.w*gl_Position.w;gl_PointSize=clamp(uH*mix(.0018,.0030,step(.5,aC))/-p.z,1.8,20.);}',
  fragmentShader:'varying float vC,vA;uniform float uA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r),l=.55+.45*clamp(dot(vec3(q.x,-q.y,z),vec3(-.4,.6,.7)),0.,1.);vec3 c=vC>.5?vec3(1.,.93,.45):mix(vec3(1.,.18,.03),vec3(1.,.66,.14),vC*2.2);gl_FragColor=vec4(c*l+vec3(.25)*pow(max(0.,z-.75)*4.,2.)*step(q.x,.3),uA*vA*(1.-smoothstep(.72,1.,r)));}'});
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=14;o.userData.noFit=o.userData.noFis=true;SC.add(o);
 // el transistor, al rojo según la potencia
 const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:m.uniforms.uA,uQ:{value:0}},vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;uniform float uA,uQ;void main(){float l=.50+.50*max(vN.z,0.);gl_FragColor=vec4(mix(vec3(.50,.10,.03),vec3(1.,.42,.08)+vec3(.20,.26,.12)*l,uQ)*l,uA*(.10+.74*uQ));}'}),h=new THREE.Mesh(juntaG([rbox(.0106,.0050,.0098,.0006,.005,2).translate(XCH,CYH+.0025,.0025),rbox(.0104,.0018,.0072,.0004,.005,1).translate(XCH,CYH+.0007,.0104)]),hm);h.renderOrder=13;h.visible=false;h.userData.noFit=h.userData.noFis=true;GC.add(h);
 return {o,g,m,P,C,A,Q,h,hm}})();
const VG=V3();
function calorPos(){const F=GC.matrixWorld,cu=CAB[TALL?1:0].cu,I=Math.min(1,D.I/1.4),q=Math.min(1,D.I*D.V/22),w=Math.min(1,Math.max(0,D.T[D.k]-LAB.Ta)/30);CAL_.m.uniforms.uMi.value.copy(F).invert();
 for(const e of CAL_.Q){let c=0,a=1,wd=false;const u=e.u,j=e.i;if(e.t==='r'||e.t==='b'){const s=(e.k/e.n+(D.fl||0)/cu[e.t==='r'?1:0].L)%1;(e.t==='r'?cu[1]:cu[0]).getPointAt(e.t==='r'?s:1-s,VG);wd=true;c=.9;a=I>0?.95:.25}
  else if(e.t==='h'){const k=Math.pow(u,.65),t=Math.sin(e.f+D.ph*2.2*e.v)*.0009;VG.set(e.s[0]+(e.p[0]-e.s[0])*k+t,e.s[1]+(e.p[1]-e.s[1])*k-Math.abs(t)*.5,e.s[2]+(e.p[2]-e.s[2])*k+t*.6);c=.02+.40*(1-u);a=e.k<e.n*(.10+.55*w+.35*q)?(1-.35*u)*Math.min(1,u*12):0}
  else{const r=.0250+.004*u+.010*u*e.r,y=.010+.036*e.y+.055*u*u+.012*u;VG.set(r*Math.cos(e.a)*(1-.35*u*u),y,r*Math.sin(e.a)*(1-.35*u*u));c=.10;a=e.k<e.n*w?(1-u)*.75*Math.min(1,u*8):0}
  if(!wd)VG.applyMatrix4(F);CAL_.P[3*j]=VG.x;CAL_.P[3*j+1]=VG.y;CAL_.P[3*j+2]=VG.z;CAL_.C[j]=c;CAL_.A[j]=a}
 for(const k of['position','aC','aA'])CAL_.g.attributes[k].needsUpdate=true;CAL_.hm.uniforms.uQ.value=Math.pow(q,.5)}
for(const b of CAB)for(const c of b.cu)c.L=c.getLength();
function calorStep(dt){const on=AUGON&&!WIN,A=CAL_.m.uniforms.uA,a0=A.value;A.value=cl(a0+(on?dt*3:-dt*4),0,.94);CAL_.o.visible=CAL_.h.visible=A.value>0;if(!CAL_.o.visible)return a0>0;CAL_.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const k=S.vel===0?0:Math.min(3,Math.sqrt(S.vel)),q=Math.min(1.6,D.I*D.V/13);D.fl=(D.fl||0)+dt*k*D.I*.020;for(const e of CAL_.Q)if(e.t==='h')e.u=(e.u+dt*e.v*k*(.06+.22*q))%1;else if(e.t==='a')e.u=(e.u+dt*e.v*.32*Math.max(k,.3))%1;calorPos();return true}
function augSync(on){if(on)CAL_.o.visible=CAL_.h.visible=true;invalidate()}

/* ================= lo que se oye ================= */
//@@FILE grab.js
// las teclas de los aparatos, con su grabación
{const t0=SON.tecla.bind(SON);SON.tecla=(p,v=1)=>{SON.toca('tecla',{v:.34*v,p,k:.96+.08*Math.random()})||t0(p,v)}}
SON.pitido=(p,v)=>SON.golpe([[4096,.055,.10],[8192,.010,.07]],v,p);

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const dbF=()=>[enG(GF,0,.080,0),.42,LY().f[2],.12],dbC=()=>[enG(GC,.004,.062,0),.34,LY().c[2]-.10,.42],dbR=()=>[enG(GR,0,.022,.004),.27,LY().r[2],1.02];
const KEYS={fue:{dbl:dbF},son:{dbl:dbC,tap(){SON.toca('pulsa',{v:.10,k:.8,p:enG(GC,0,.1,0)})}},tko:{dbl:()=>[enG(GP,0,.045,.02),.26,LY().p[2],.55]},cic:{dbl:dbC,tap(){suelo(S.m)}},cid:{tap(){PSR.on?PSR.hide():metal(1-S.m)},dbl:()=>PSR.on?false:[enG(GD,0,.03,0),.28,.1,.5],des:1},...PSR.keys,
 cro:{dbl:dbR},crd:{tap:cronoD,dbl:dbR,des:1},cri:{tap:cronoI,dbl:dbR,des:1},crm:{tap:cronoM,dbl:dbR,des:1},int:{tap(){enciende(!S.on)},dbl:dbF,des:1}};
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
tag(FUE.B,'fue');tag(SONB,'son');tag(CLA,'cic');tag(CRO.B,'cro');for(const m of[0,1]){tag(CIL[m][0],'cic');tag(CIL[m][1],'cid')}[['mi',0],['mf',1],['mv',2],['int',3],['crd',4],['cri',5],['crm',6]].forEach(([k,i])=>tag(MV.L[i],k));FUE.d.userData={k:'fue',pick:true,noFit:true};CRO.d.userData={k:'cro',pick:true,noFit:true};
caja3(GF,MX(FBK.px,FBK.y0+FBK.py,.004),new THREE.BoxGeometry(.020,.020,.014),'int');
// mandos de la fuente: corriente, ajuste fino y tensión. Sus escalas tienen diez divisiones
[['mi',0,0,IMX,.5,()=>S.il,setI],['mf',1,-.5,.5,.1,()=>S.vf,setF],['mv',2,0,VMX,1,vSet,setV]].forEach(([k,j,a,b,sn,g,s])=>{KEYS[k]=mando(k,{par:GF,m:MX(FBK.kx[j],FBK.y0+FBK.ky,.0120),R:.0215,r:.0135,a0:-135,a1:135,v0:a,v1:b,sn,g,s,vis:[.24,0,.06]})});
polClaves(POL,{k:'pol',st:()=>S.vt,sig(){DTE.set(lT());sig()},lee:lT,p:PPO,cerca:.42});tag(TKB,'tko');
const HLG={mv:[MV.L[2]],bal:[BAL.B]};

/* ================= panel ================= */
mcTabs([[0,'Aluminio'],[1,'Cobre']],()=>S.m,metal,'Cilindro conectado');
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.1,f:.1,g:vSet,w:setV,hl:'mv'}));
mcTabs([[0,'Pausa'],[1,'×1'],[5,'×5'],[15,'×15']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IGO='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 8 V5 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>';
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcActs([{go:true,h:()=>IGO+'<span>Empezar de cero</span>',on:empieza,off:()=>PSR.on},{h:()=>PSR.on?IB+'<span>Volver</span>':'<span>Pesar</span>',on:()=>PSR.on?PSR.hide():PSR.show()}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,SON,GOL,D,PSR,BAL,pesan,GF,GP,GC,GD,GR,LAY,CAB,CIL,MV,FBD,DTE,POL,CHR,setV,setF,setI,metal,empieza,enciende,cronoD,cronoI,cronoM,setVel,fisica,avanza,wSync,scr,MAS};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({son:1,cic:1});
