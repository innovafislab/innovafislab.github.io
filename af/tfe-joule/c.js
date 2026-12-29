/* ================= estado y física ================= */
const PMX=100,GN=['CO₂','N₂'],TAUT=9,TAUP=1.3; // presión máxima (kPa); lo que tarda en estabilizarse la temperatura y la presión (s)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: coeficiente de cada gas con ese disco poroso (K/kPa), temperatura del laboratorio (°C), diferencia entre las dos sondas (K), calibración del manómetro y presión de cada botella (bar)
function newLab(){const u=()=>rnd()*2-1,T=21.2+rnd()*2.4,k=.975+u()*.012;return {mu:[.01112*k*(1-.0042*(T-20)),.00228*k*(1-.005*(T-20))],T,o:(rnd()<.5?-1:1)*(.02+.03*rnd()),k:1+u()*.012,pb:[57.3+1.32*(T-20)-1,130+rnd()*45]}}
let LAB=newLab();const SESV=2;
// g: gas elegido; p: presión pedida con el tornillo (kPa); c: 1 mientras se cambia de botella; m: pantallas del medidor; cada una, [sonda, sonda que se resta (−1: ninguna), kelvin, tara (o null)]; aj: ajuste de las sondas; re: qué pantalla va al registrador
const initState=()=>({g:0,p:100,c:0,m:[[0,-1,0,null],[1,0,1,null]],aj:null,re:0});
let S=initState();
// D: gc, botella a la que está enchufada la goma; b, o: volante y llave de cada botella (0, cerrada; 1, abierta); r: giro del tornillo del reductor; f: paso del cambio de botella (0, ninguno: se mide); fi: si ya ha empezado; ft: lo que queda de la pausa entre dos pasos (s); gm: por dónde va la goma (0, en su botella; 1, en la otra); P: presión en el aparato (kPa); Pr, Ph: las de los dos manómetros del reductor (bar); d: diferencia de temperatura que ven las sondas (K); dr, n: deriva y ruido; te, tq, sh, st: temblor de las agujas; tk, tz: pulsadores del medidor
const D={gc:0,b:[1,0],o:[1,0],r:[1,0],f:0,fi:0,ft:0,gm:0,P:100,Pr:[4.9,0],Ph:[0,0],w:0,d:0,dr:0,n:[0,0],tm:0,sh:0,st:0,ph:0,te:0,tq:0,tk:Array(10).fill(0),tz:Array(10).fill(0)};
// en el serpentín se pierde presión: la que hay que poner en el reductor es bastante mayor que la que llega al tubo de vidrio
const PRE=P=>{const a=1+P/100,G=a*a-1;return Math.sqrt(a*a+4.68*Math.pow(Math.max(G,0),1.75))-1},caudal=P=>{const a=1+P/100;return (a*a-1)/3};
const golpe=a=>{D.sh=Math.max(D.sh,a);D.st=0};
let uT=0; // cuándo se dio el último paso
function paso(dt){if(dt<=0)return true;let mv=false;for(let q=Math.min(dt,2);q>1e-6;q-=.1)mv=avanza(Math.min(q,.1))||mv;uT=performance.now();const t=teclas(dt),g=GOL.paso(dt),l=gasStep(Math.min(dt,.1));wSync();suena(dt);return !!(mv||t||g||l||GOL.t<2.2)}
// con todo quieto, la temperatura sigue cambiando: se cuenta sin dibujar, y solo se vuelve a dibujar cuando cambia una cifra
setInterval(()=>{const n=performance.now(),q=(n-uT)/1000;if(RUN||document.hidden||window.__frz||WIN||q<.25)return;uT=n;let c=false;for(let r=Math.min(q,1);r>1e-6;r-=.1)c=avanza(Math.min(r,.1))||c;if(c){wSync();VRS++;invalidate()}},300);
function teclas(dt){let m=false;for(let i=0;i<10;i++){D.tk[i]=Math.max(0,D.tk[i]-dt);const d=(D.tk[i]>0?1:0)-D.tz[i];if(Math.abs(d)>1e-6){D.tz[i]+=cl(d,-dt*14,dt*22);m=true}if(D.tk[i]>0)m=true}return m}
/* ----- el cambio de botella ----- */
// En el laboratorio lo hace el profesor, y el alumno no toca ni las botellas ni sus llaves. Aquí se hace solo al elegir el otro gas, a la vista y en su orden, para que sirva también de guía; la pieza que toca se ilumina.
// Para cerrar: el volante de la botella; se deja que el manorreductor se vacíe por el aparato, con su tornillo algo enroscado, porque aflojado del todo no deja pasar el gas; se afloja el tornillo, y la llave de salida. La goma pasa a la otra botella. Para abrir, el orden del guion: el volante, la llave de salida y el tornillo, hasta 100 kPa
// PAS: [qué se mueve, hasta dónde, lo que tarda (s), pausa después (s)]
const RVA=.30,PAS=[null,['b',0,1.3,0],['v',RVA,1.2,.25],['r',0,1,.25],['o',0,.8,.35],['g',1,2.4,.40],['b',1,1.3,.40],['o',1,.8,.35],['r',1,1.8,0]],PZA={b:'bo',o:'ll',r:'re'};
const luce=HL.show; // con la ayuda puesta (tfe_ayu.js), HL.show cambia de texto: aquí solo se ilumina la pieza
function cambio(dt){if(!D.f){if(S.g===D.gc)return false;D.f=S.c=1;D.fi=D.ft=0;mcSync()}
 if(D.ft>0){D.ft-=dt;return true}
 const g=D.gc,[k,q,t,w]=PAS[D.f],va=(o,i)=>{const e=q-o[i];o[i]=Math.abs(e)<=dt/t+1e-9?q:o[i]+Math.sign(e)*dt/t;return o[i]===q},em=()=>{if(D.fi)return false;D.fi=1;return true};let fin;
 if(k==='g'){if(em()){SON.tubo(PLL(g),1.12);muda(cual)}D.gm=Math.min(1,D.gm+dt/t);fin=D.gm>=1;if(fin){D.gm=0;D.fi=0;D.gc=1-g;D.P=0;SON.tubo(PLL(1-g),.94);muda(cual);golpe(.016)}}
 else if(k==='v'){if(D.r[g]<q){if(em())luce('re'+g);va(D.r,g)}fin=D.Pr[g]<.05&&D.Ph[g]<.1}
 else{if(em())luce(PZA[k]+g);fin=va(D[k],g);if(k==='r'){const p=D.r[g]*PMX;gira_(p);if(q||p<S.p){S.p=p;mcSync()}}}
 if(fin){D.fi=0;D.ft=w;D.f=D.f===4&&S.g===D.gc?6:D.f===5&&S.g!==D.gc?5:(D.f+1)%9;if(!D.f){S.c=0;mcSync()}} // si entretanto se ha vuelto a elegir el gas que había, la goma se queda donde está
 return true}
const muda=f=>fundido(()=>{f();SC.updateMatrixWorld(true);gasPos();BAKE.request()});
// devuelve true si se ha movido algo que se ve o ha cambiado una cifra
function avanza(dt){const b0=D.b.slice(),o0=D.o.slice();let mv=cambio(dt);const g=D.gc;
 if(!D.f){const d=S.p/PMX-D.r[g];if(d){D.r[g]+=cl(d,-dt*1.6,dt*1.6);mv=true}} // el tornillo sigue a «Presión»
 for(const i of[0,1]){if(D.b[i]!==b0[i]&&(b0[i]===0||b0[i]===1)){SON.valvula(PVO(i));if(b0[i]===0)SON.roce({r:'r',f:[['bandpass',1500,.8]],v:.14,a:.05,s:.10,d:.42,p:PVO(i),t:.10})}if(D.b[i]!==b0[i]&&D.b[i]===0)SON.toca('tope',{v:.13,p:PVO(i)})||SON.metal(PVO(i),.12,.8);if(D.o[i]!==o0[i]&&(o0[i]===0||o0[i]===1))for(let k=0;k<6;k++)setTimeout(()=>SON.muesca(PLL(i),.8),k*75)}
 // presiones: con la botella cerrada, el manorreductor solo se vacía si su llave está abierta y su tornillo, algo enroscado
 for(const i of[0,1]){const a=D.b[i]>0,s=i===g&&D.o[i]>0&&D.r[i]>.02,q=a?LAB.pb[i]:s?0:D.Ph[i],l=a?PRE(D.r[i]*PMX):s?PRE(D.r[i]*PMX)*Math.min(1,D.Ph[i]/4):D.Pr[i];D.Ph[i]+=(q-D.Ph[i])*(1-Math.exp(-dt/(a?.25:.36)));D.Pr[i]+=(l-D.Pr[i])*(1-Math.exp(-dt/(a?.22:.30)));if(Math.abs(q-D.Ph[i])>.2||Math.abs(l-D.Pr[i])>.01)mv=true}
 const P0=D.P,q=D.o[g]*(D.b[g]>0?D.r[g]*PMX:Math.min(D.r[g]*PMX,Math.max(0,D.Pr[g]-.02)*20));D.P+=(q-D.P)*(1-Math.exp(-dt/TAUP));if(Math.abs(q-D.P)<.02)D.P=q;else mv=true;
 // temperatura: el gas se enfría al cruzar el disco, y las sondas y el vidrio tardan en seguirlo
 const T=-LAB.mu[g]*D.P;D.d+=(T-D.d)*(1-Math.exp(-dt/TAUT));D.dr+=-D.dr*dt/160+.0075*Math.sqrt(2*dt/160)*(rnd()+rnd()+rnd()-1.5)*2;
 // el medidor renueva las cifras dos veces por segundo
 D.tm+=dt;if(D.tm>=.499){D.tm=0;D.n=[(rnd()+rnd()-1)*.0052,(rnd()+rnd()-1)*.0052];mv=mide()||mv}
 if(D.sh>1e-4){D.sh*=Math.exp(-dt/.30);D.st+=dt;mv=true}else D.sh=0;
 {const a=Math.abs(D.P-P0)/Math.max(dt,.001);D.te+=(Math.min(1,a/60)-D.te)*(1-Math.exp(-dt/.16));if(D.te>.004){D.tq+=dt;mv=true}else D.te=0}
 D.ph+=dt;
 return mv}
// lo que marca cada sonda (°C); la segunda, a la salida
const sonda_=i=>i>1?NaN:LAB.T+Math.sin(D.ph/170)*.06+(i?D.d+LAB.o+D.dr+D.n[1]+(S.aj??0):D.n[0]);
function mide(){let c=false;S.m.forEach(([a,b,k,t],i)=>{let v=sonda_(a);if(b>=0)v-=sonda_(b);else if(k)v+=273.15;const f=b>=0||t!==null;if(t!==null)v-=t;if(DS[i].set(isNaN(v)?'----':v.toFixed(f?2:1).replace('-0.00','0.00')))c=true});
 const L=new Set();S.m.forEach(([a,b,k,t],i)=>{L.add(2*a+i);if(b>=0)L.add(2*b+i);const o=8+4*i;L.add(k||b>=0||t!==null?o+1:o);if(b>=0)L.add(o+2);if(t!==null)L.add(o+3)});if(S.aj!==null)L.add(16);L.add(17+S.re);const s=[...L].join();if(s!==D.pi){D.pi=s;pilotos(L);c=true}return c}
// pulsadores del medidor. f: pantalla (0, 1); k: 0, sonda; 1, °C o K; 2, diferencia; 3, poner a cero
const hunde=i=>{D.tk[i]=.13;SON.toca('tecla',{v:.44,p:PME(),k:.94+.08*Math.random()})||SON.boton(PME(),1)};
function pulsaM(f,k){hunde(4*f+k);const m=S.m[f];if(k===0){if(m[1]>=0){let b=m[1];do b=(b+1)%4;while(b===m[0]);m[1]=b}else m[0]=(m[0]+1)%4;m[3]=null}else if(k===1){if(m[1]<0&&m[3]===null)m[2]=m[2]?0:1}else if(k===2){m[1]=m[1]>=0?-1:(m[0]?0:1);m[2]=m[1]>=0?1:0;m[3]=null}else if(m[3]!==null)m[3]=null;else{const a=sonda_(m[0]),v=m[1]>=0?a-sonda_(m[1]):a+(m[2]?273.15:0);if(!isNaN(v))m[3]=v}mide();sig()}
function ajuste(){hunde(8);if(S.aj!==null)S.aj=null;else{S.aj=0;S.aj=sonda_(0)-sonda_(1)}mide();sig()}
function registra(){hunde(9);S.re=1-S.re;mide();sig()}
/* ----- lo que se mueve ----- */
const tand=(u,n)=>{const q=Math.min(n-1,Math.floor(u*n)),f=u*n-q;return (q+f*f*(3-2*f))/n}; // un volante se gira en varias veces, cambiando la mano de sitio
const goV=()=>D.f===5&&D.fi>0; // la goma, de camino a la otra botella
function wSync(){const z=D.sh*Math.sin(2*Math.PI*13*D.st),f=D.te*.03*Math.sin(D.ph*31)*Math.sin(D.ph*7.3);aguja(0,D.P*LAB.k/100,z+f);
 for(const i of[0,1]){aguja(1+2*i,D.Ph[i]/250,z*.5);aguja(2+2*i,D.Pr[i]/16,z*.6+(i===D.gc?f*.7:0));MV.gira(5+i,-tand(D.b[i],3)*3.6*Math.PI);MV.gira(7+i,-D.r[i]*5*Math.PI,-D.r[i]*.0060);MV.gira(9+i,-tand(D.o[i],2)*1.5*Math.PI)}if(goV())GMV.pon(TALL?1:0,D.gc,D.gm);
 for(let i=0;i<10;i++)MV.gira(11+i,0,-.0024*D.tz[i]);
 JT.gom.userData.u.uTe.value.set(.0022*D.te,.0012*D.te,.0018*D.te,D.tq*5.2)}
const sig=()=>{mcSync();invalidate()};
let tuP=100;const gira_=v=>{if(Math.abs(v-tuP)>=3){tuP=v;SON.muesca(PRE_(D.gc),.75);SON.roce({f:[['bandpass',1250,2.4]],v:.018,a:.006,d:.03,p:PRE_(D.gc)})}}; // lo que suena el tornillo al girar
function setP(v){v=cl(v,0,PMX);if(v===S.p||S.c)return;S.p=v;gira_(v);sig()}
function gas(g){if(g===S.g)return;S.g=g;sig()} // lo demás, en cambio()
const cual=()=>{const l=TALL?1:0,v=goV();GOM.forEach((r,i)=>r.forEach((b,j)=>b.g.visible=!v&&i===l&&j===D.gc));GMV.ver(v);if(v)GMV.pon(l,D.gc,D.gm)};
function quieto(){const g=D.gc=S.g;D.b=[0,0];D.o=[0,0];D.r=[0,0];D.b[g]=D.o[g]=1;D.r[g]=S.p/PMX;D.f=D.fi=D.ft=D.gm=S.c=0;D.P=tuP=S.p;D.Pr=[0,0];D.Ph=[0,0];D.Pr[g]=PRE(S.p);D.Ph[g]=LAB.pb[g];D.d=-LAB.mu[g]*D.P;D.sh=D.te=0;D.tk.fill(0);D.tz.fill(0)}
function applyState(){quieto();cual();mide();gasPos();wSync();BAKE.request();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const c=newLab();if(!(Array.isArray(x.mu)&&x.mu.length===2&&x.mu.every((v,i)=>v>c.mu[i]*.9&&v<c.mu[i]*1.1)&&x.T>20&&x.T<25&&Math.abs(x.o)<.06&&Math.abs(x.k-1)<.02&&Array.isArray(x.pb)&&x.pb.every(v=>v>20&&v<200)))return;LAB={mu:x.mu.map(Number),T:+x.T,o:+x.o,k:+x.k,pb:x.pb.map(Number)};S=Object.assign(initState(),{g:s.g?1:0,re:s.re?1:0,p:s.c?100:f('p',0,PMX,100)});if(Array.isArray(s.m)&&s.m.length===2&&s.m.every(q=>Array.isArray(q)&&q.length===4&&q[0]>=0&&q[0]<4&&q[1]>=-1&&q[1]<4))S.m=s.m.map(q=>[q[0]|0,q[1]|0,q[2]?1:0,typeof q[3]==='number'?q[3]:null]);S.aj=typeof s.aj==='number'&&Math.abs(s.aj)<2?s.aj:null}

/* ================= el gas, que no se ve (vista añadida) ================= */
// Puntos que siguen el camino del gas: goma, serpentín, manguera, primera cámara, disco poroso, segunda cámara y salida. Más juntos donde hay más presión; el color sigue a la temperatura
// Se ven a través de la pared de su propio tubo (aD: lo que hay del eje a la pared, y un poco más), pero lo que esté delante del tubo los tapa
const GAS=(()=>{const N={g:150,s:340,m:26,a:190,b:150,o:26},n=Object.values(N).reduce((a,b)=>a+b),P=new Float32Array(n*3),C=new Float32Array(n),A=new Float32Array(n),E=new Float32Array(n),PA={g:RGO+.0012,s:RC+.0014,m:.0010,a:.0006,b:.0006,o:.0006},Q=[];let k=0;for(const [t,c] of Object.entries(N))for(let i=0;i<c;i++){E[k]=PA[t];Q.push({t,u:(i+rnd()*.7)/c,r:Math.sqrt(rnd()),f:rnd()*2*Math.PI,v:.75+.5*rnd(),c,i:k++})}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aC',new THREE.BufferAttribute(C,1));g.setAttribute('aA',new THREE.BufferAttribute(A,1));g.setAttribute('aD',new THREE.BufferAttribute(E,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uH:{value:800},uA:{value:0}},vertexShader:'attribute float aC,aA,aD;uniform float uH;varying float vC,vA;void main(){vC=aC;vA=aA;vec4 p=modelViewMatrix*vec4(position,1.),q=projectionMatrix*vec4(p.xyz*(1.-aD/length(p.xyz)),1.);gl_Position=projectionMatrix*p;gl_Position.z=q.z/q.w*gl_Position.w;gl_PointSize=clamp(uH*.0044/-p.z,1.8,22.);}',fragmentShader:'varying float vC,vA;uniform float uA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r),l=.55+.45*clamp(dot(vec3(q.x,-q.y,z),vec3(-.4,.6,.7)),0.,1.);vec3 c=mix(vec3(1.,.55,.16),vec3(.16,.62,1.),vC);gl_FragColor=vec4(c*l+vec3(.25)*pow(max(0.,z-.75)*4.,2.)*step(q.x,.3),uA*vA*(1.-smoothstep(.72,1.,r)));}'});
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;o.layers.set(6);o.renderOrder=12;o.userData.noFit=o.userData.noFis=true;SC.add(o);return {o,g,m,P,C,A,Q,a:0}})();
const MNG=[[-XBA,YSH+.0050,ZBA],[-XBA-.0030,YSH+.0700,ZBA-.0040],[-XBA+.0060,YSH+.1440,ZBA-.0260],[-XOL-.0050,YSH+.1300,-.0020],[-XOL,YSH+.0900,0],[-XOL,YT+.004,0]].map(q=>V3(...q)),MNC=new THREE.CatmullRomCurve3(MNG,false,'centripetal'),VG=V3();
function gasPos(){if(!GAS.o.visible)return;GA.updateMatrixWorld();const M_=GA.matrixWorld,cu=GOM[TALL?1:0][D.gc].cu,fr=cl(-D.d/1.05,0,1),dens=(1+D.P/100)/2,F=Math.min(1,D.P/12);
 for(const q of GAS.Q){let c=0,a=1,w=false;const u=q.u;if(q.t==='g'){cu.getPointAt(1-(1-u)*.997,VG);w=true;a=.70*D.o[D.gc]}else if(q.t==='s'){const s=SERP(u);VG.set(s[0],s[1],s[2]);a=.50}else if(q.t==='m'){MNC.getPointAt(u,VG)}
  else if(q.t==='a'){const x=-.121+.1185*u,k=sst(.0,.10,u)*(1-sst(.86,1,u)),R=.0052+k*.0140+.0045*sst(.86,1,u),j=.0016*Math.sin(D.ph*3*q.v+q.f*5);VG.set(x,YT+(q.r*R)*Math.sin(q.f)+j,q.r*R*Math.cos(q.f)+j*.7);a=q.i%100<100*dens?1:0}
  else if(q.t==='b'){const x=.0030+.1200*u,k=sst(.27,.36,u)*(1-sst(.90,1,u)),R=.0086*(1-sst(.9,1,u)*.5)+k*.0100,j=.0020*Math.sin(D.ph*3.4*q.v+q.f*5);VG.set(x,YT+(q.r*R)*Math.sin(q.f)+j,q.r*R*Math.cos(q.f)+j*.7);c=fr;a=q.i%100<62?1:0}
  else{const x=u<.3?.123+(XOL-.123)*u/.3:XOL,y=u<.3?0:(u-.3)*.115,R=u<.45?.003:.003+(u-.45)*.030;VG.set(x+q.r*R*Math.cos(q.f),YT+y+(u<.3?q.r*.003*Math.sin(q.f):0),q.r*R*Math.sin(q.f));c=fr*(1-.4*u);a=(1-sst(.6,1,u))*F}
  if(!w)VG.applyMatrix4(M_);const i=q.i;GAS.P[3*i]=VG.x;GAS.P[3*i+1]=VG.y;GAS.P[3*i+2]=VG.z;GAS.C[i]=c;GAS.A[i]=a}
 for(const k of['position','aC','aA'])GAS.g.attributes[k].needsUpdate=true}
function gasStep(dt){const on=AUGON&&!WIN,A=GAS.m.uniforms.uA;A.value=cl(A.value+(on?dt*3:-dt*4),0,.92);GAS.o.visible=A.value>0;if(!GAS.o.visible)return false;GAS.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const G=caudal(D.P),d=1+D.P/100,V={g:.30*G,s:.0085*G,m:.95*G,a:.30*G/d*1.6,b:.50*G,o:1.6*G};for(const q of GAS.Q){q.u=(q.u+V[q.t]*q.v*dt)%1}gasPos();return on||A.value>0}
function augSync(on){if(on)GAS.o.visible=true;invalidate()}

/* ================= lo que se oye ================= */
//@@FILE grab.js
// El gas silba muy bajo al cruzar el disco y salir por la boca del tubo, más cuanto más pasa; en el manorreductor se oye más grave, sobre todo al mover su tornillo
const enB=(i,m)=>V3().setFromMatrixPosition(GC.matrixWorld.clone().multiply(mul(BOT[i].v,m))),PVO=i=>enB(i,MX(0,.042,0)),PLL=i=>enB(i,MX(.185,0,0)),PRE_=i=>enB(i,MX(.125,-.10,0)),PME=()=>V3(0,.10,0).applyMatrix4(GT.matrixWorld),PBO=()=>V3(XOL,YT+.02,0).applyMatrix4(GA.matrixWorld);
SON.valvula=p=>SON.toca('valv',{v:.34,p})||SON.volante(p,.62,1);SON.tubo=(p,k)=>SON.toca('goma',{v:.42,k,p})||SON.goma(p,1);
{const m0=SON.muesca.bind(SON);SON.muesca=(p,v=1)=>{const t=performance.now();if(t-(SON.tn||0)<24)return;SON.tn=t;SON.toca('muesca',{v:.20*v,p,k:.95+.1*Math.random()})||m0(p,v)}}
SON.capa('gas',{r:'b',f:[['highpass',1900,.6],['peaking',5200,.8,7],['lowpass',9500,.5]],g:.014,t:.16,p:PBO});SON.capa('red',{r:'r',f:[['bandpass',760,.9]],g:.05,t:.22,p:()=>PRE_(D.gc)});
let sT=9;function suena(dt){sT+=dt;if(sT<.07)return;sT=0;const G=caudal(D.P),e=D.te;SON.pon('gas',Math.pow(G,.85),.72+.34*Math.sqrt(G));SON.pon('red',Math.min(1.2,.10*G+e*.9),1+.5*e)}
GOL.L.push(k=>{golpe(.028*k);D.te=Math.max(D.te,.55*k);SON.toca('mesa',{v:.55*k})||SON.mesa(k)});

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.03,.38],T:[.08,.56],P:[.02,.36]};
DESK.more=()=>[-1,1].map(s=>V3(s*.1310,.2900,-.5750).applyMatrix4(GC.matrixWorld)); // las puntas del manillar del carro: que no las tape el panel
function coloca(){const i=TALL?1:0,o=LAY[i];for(const [g,q] of[[GA,o.a],[GT,o.t],[GC,o.b]]){g.position.set(q[0],0,q[1]);g.rotation.y=q[2]}CAS.forEach((b,j)=>b.g.visible=j===i);RED.forEach((b,j)=>b.g.visible=j===i);cual()}
function layout(){coloca();SC.updateMatrixWorld(true);gasPos();wSync()}
const W3=(o,m)=>V3().setFromMatrixPosition(o.matrixWorld.clone().multiply(m)),LYO=()=>LAY[TALL?1:0];
const KEYS={man:{tap(){golpe(.05);SON.cristal(PBO(),.8)},dbl:()=>[W3(GA,MX(XM,YM,ZM+.013)),.22,LYO().a[2],.06]},apa:{dbl:()=>[W3(GA,MX(0,.110,0)),.62,LYO().a[2],.30]},med:{dbl:()=>[W3(GT,mul(PMT,MX(0,.084,0))),.44,LYO().t[2],.12]}};
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
tag(APA,'apa');tag(SER,'apa');tag(TME,'med');for(const q of DSM)q.userData={k:'med',pick:true,noFit:true};caja3(GA,MX(XM,YM,ZM-.002,Math.PI/2),new THREE.CylinderGeometry(.0318,.0318,.038,24),'man');
// las botellas y sus llaves no se manejan: solo se miran de cerca. El tornillo del manorreductor que da el gas es «Presión», y se gira arrastrando a los lados
BOT.forEach((b,i)=>{const c=MX(.1250,.0200,0),z=()=>[enB(i,c),.46,.02,.16],mio=()=>D.gc===i&&!S.c,coge=(h,e)=>{const x=e.clientX,p=S.p;return {move(q){setP(p+(q.clientX-x)*.28)}}};
 KEYS['bo'+i]={dbl:z};KEYS['ll'+i]={dbl:z};KEYS['re'+i]={get grab(){return mio()?coge:undefined},dbl:z,dcl:()=>!mio()};
 KEYS['mh'+i]={tap(){golpe(.05);SON.cristal(PLL(i),.8)},dbl:()=>[enB(i,MX(.1250,.0660,0)),.24,.10,.06]};
 tag(MV.L[5+i],'bo'+i);tag(MV.L[7+i],'re'+i);tag(MV.L[9+i],'ll'+i);
 caja3(GC,mul(b.v,MX(0,.0425,0)),new THREE.CylinderGeometry(.0305,.0270,.0340,20),'bo'+i);caja3(GC,mul(b.v,MX(.1845,0,0,0,0,Math.PI/2)),new THREE.CylinderGeometry(.0140,.0140,.0300,18),'ll'+i);caja3(GC,mul(b.v,MX(.1250,-.1080,0)),new THREE.CylinderGeometry(.0200,.0160,.0460,18),'re'+i);
 for(const s of[-1,1])caja3(GC,mul(b.v,MX(.1250+s*.0400,.0660,0),MX(0,0,0,-.10,-b.a+.10),MX(0,0,-.0080,Math.PI/2)),new THREE.CylinderGeometry(.0302,.0302,.0320,22),'mh'+i)});
BOTM.forEach(([x,y],i)=>{const k='t'+i;KEYS[k]={tap:i<8?()=>pulsaM(i>>2,i&3):i===8?ajuste:registra,dbl:KEYS.med.dbl,des:1};tag(MV.L[11+i],k);caja3(GT,mul(PMT,TX(x,y,.0050)),new THREE.BoxGeometry(.0170,.0170,.0100),k)});
const HLG=Object.fromEntries(['bo','re','ll'].flatMap((k,n)=>[0,1].map(i=>[k+i,[MV.L[5+2*n+i]]])));

/* ================= el manómetro del aparato, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La esfera del manómetro del aparato, de frente','cir'),PIN=mkPin('pinL','','El manómetro del aparato, de cerca',{cls:'lect',draw(br){const q=GA.matrixWorld,c=V3(XM,YM,ZM+.0130).applyMatrix4(q),d=V3(0,0,-1).transformDirection(q);drawOrtho(rectIn(RZ1,br),c,d,V3(0,1,0),.0640,{near:.020,far:.0170})}});
PIN.el.append(fig('Manómetro (bar)',RZ1));sobra(RZ1,()=>[V3(XM,YM,ZM+.0130).applyMatrix4(GA.matrixWorld),V3(0,0,1).transformDirection(GA.matrixWorld),.0640]);

/* ================= panel ================= */
mcTabs([[0,'CO₂'],[1,'N₂']],()=>S.g,gas,'Gas');
apaga(mcSl(()=>({l:()=>'Presión',n:'Presión, con el tornillo del manorreductor',a:0,b:PMX,s:.1,f:1,g:()=>S.p,w:setP,hl:'re'+D.gc})).parentNode,()=>S.c); // mientras se cambia de botella, espera
/* ================= la hoja de la pared (common/tfe_hoja.js) ================= */
// Se pone sola en el hueco que queda en la pared, junto al manómetro, donde no la tape nada. De cerca se mira algo desde arriba: a su altura, la cámara quedaría dentro del medidor
KEYS.hoj={dbl(){const v=HOJ.cerca();v[3]=.30;return v}};tocaM(HOJ.g,'hoj');
{const cj=(g,m,x0,x1,y0,y1,z0,z1)=>{g.updateWorldMatrix(true,false);const b=new THREE.Box3(),M=m?g.matrixWorld.clone().multiply(m):g.matrixWorld;for(let i=0;i<8;i++)b.expandByPoint(V3(i&1?x0:x1,i&2?y0:y1,i&4?z0:z1).applyMatrix4(M));return [b.min.toArray(),b.max.toArray()]};
 viste(HOJ,{p:()=>TALL?[-.36,.42]:[-.365,.140],k:[1,.5],r:[.60,.30],yb:-.16,li:()=>[TME,cj(GA,0,XM-.040,XM+.036,YT,YM+.040,ZM-.030,ZM+.030),cj(GA,0,-XPL,XPL,0,YT+.030,-.05,.05),...BOT.flatMap(b=>[cj(GC,0,b.x-.075,b.x+.075,YF+.05,b.h+.140,ZBO-.075,ZBO+.075),cj(GC,b.v,-.032,.205,-.135,.104,-.038,.044)]),cj(GC,0,-.145,.145,.270,.310,-.60,-.55)]})}
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJ,SON,GOL,D,GA,GT,GC,GOM,CAS,SER,LAY,DSM,GMV,setP,gas,pulsaM,ajuste,registra,wSync,quieto,avanza,mide,PRE,GAS,DS,MV,BOT,BOTM};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({man:1,mh0:1,mh1:1});
