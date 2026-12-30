/* ================= estado y física ================= */
const IPM=55,VSAT=11.6,TMAX=170,DTHM=208,TAUM=180,TAUS=2.5,QE=1.602176634e-19,KBE=8.617333e-5,GLO=.020,GAR=1e-5; // corriente máxima del módulo (mA) y tensión máxima de su fuente de corriente (V); temperatura a la que se corta la calefacción (°C); lo que subiría la placa si no se cortara (°C), su constante de tiempo y el retraso de la muestra respecto de la sonda (s); carga elemental; constante de Boltzmann (eV/K); longitud (m) y sección (m²) de la muestra
// Lo que cambia de un montaje a otro y se conserva durante la sesión: temperatura del laboratorio (°C), impurezas residuales (cm⁻³), resistencia de los contactos (Ω), tolerancia de las medidas de la muestra, calibración de la fuente de corriente y del polímetro, desajuste de la sonda (°C), tensión de contacto (V) y calefacción
function newLab(){const u=a=>1+(rnd()-.5)*a;return {Ta:18.6+1.6*rnd(),N:(1.6+.8*rnd())*1e13,Rc:.5+.5*rnd(),g:u(.06),ki:u(.02),km:u(.006),dT:(rnd()-.5)*.8,of:(rnd()-.5)*3e-4,dh:DTHM*u(.08),tau:TAUM*u(.10)}}
let LAB=newLab();const SESV=1;
// al abrir: todo encendido, unos 4 mA en la muestra (hay que ajustarlos a 5), la calefacción apagada y el polímetro en el alcance de 20 V
const initState=()=>({ip:4,t:0,h:0,uc:0,pv:6,pa:1,on:1,mo:1,md:pdi('DCV20'),Tb:LAB.Ta,Ts:LAB.Ta}); // corriente pedida (mA), lo que enseña la pantalla del módulo (0 mA, 1 °C), calefacción, compensación, mandos de la fuente (V, A), interruptores de la fuente y del polímetro, selector, temperaturas de la placa y de la muestra (°C)
let S=initState();const D={I:0,V:0,ni:1,R:1e3,tm:0,sD:'',sM:'',pd:0,ph:0,pf:0,A:{},mv:0};
// Germanio casi intrínseco: los portadores los crea la agitación térmica, n_i = 1,76·10¹⁶ T^{3/2} exp(−0,785 eV / 2kT) cm⁻³, y su movilidad baja al calentar. A temperatura ambiente se nota además un resto de impurezas donadoras
function port(T){const ni=1.76e16*Math.pow(T,1.5)*Math.exp(-.785/(2*KBE*T)),N=LAB.N,n=N/2+Math.sqrt(N*N/4+ni*ni);return {n,p:ni*ni/n,ni}}
const sigG=T=>{const c=port(T);return 100*QE*(c.n*4.9e7*Math.pow(T,-1.66)+c.p*1.05e9*Math.pow(T,-2.33))}; // conductividad (S/m) a T kelvin
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
function electr(){const T=S.Ts+273.15,R=LAB.g*GLO/(sigG(T)*GAR)+LAB.Rc,Is=S.on?S.ip*LAB.ki*1e-3:0,I=Math.sign(Is)*Math.min(Math.abs(Is),VSAT/R);D.R=R;D.I=I;D.V=I*R+(S.on?LAB.of:0)+2e-6*(S.Ts-LAB.Ta);D.ni=port(T).ni}
// las dos pantallas se renuevan unas tres veces por segundo, como en los aparatos
function pant(){const p=PDI[S.md],a=S.on?(S.t?String(Math.round(S.Tb+LAB.dT)):String(Math.round(D.I*1e3)).replace('-0','0')):'off',b=pLee(p.fn==='OHM'?null:p.fn==='DCV'?D.V*LAB.km*(1+gau()*1.5e-4)+gau()*2e-5:0,p),ch=a!==D.sD||b!==D.sM;D.sD=a;D.sM=b;return ch}
function calor(dt){let t=0;while(t<dt-1e-9){const k=Math.min(.05,dt-t);S.Tb+=k*((S.h&&S.on?LAB.dh:0)-(S.Tb-LAB.Ta))/LAB.tau;S.Ts+=k*(S.Tb-S.Ts)/TAUS;t+=k;if(S.h&&S.Tb+LAB.dT>=TMAX+.4){S.h=0;SON.rele(PSO.mod());mcSync()}}}
function paso(dt){if(dt>0){calor(dt);electr();tRel=performance.now()}let mv=false;D.tm-=dt;if(D.tm<=0){D.tm=.34;if(pant())mv=true}
 // los pulsadores vuelven solos y los mandos llegan a su sitio
 for(const k of['pd','ph','pf'])if(D[k]>0){D[k]=Math.max(0,D[k]-dt/.16);mv=true}
 if(giros(dt))mv=true;if(GOL.paso(dt))mv=true;if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// Mientras la placa se calienta o se enfría solo cambian las dos pantallas y los pilotos: se redibuja nada más ese trozo, tres veces por segundo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;const a=D.sD+D.sM+S.h;calor(dt);electr();pant();if(a!==D.sD+D.sM+S.h){wSync();invalidate()}},340);
/* ================= todo en su sitio ================= */
// el mando de la corriente gana en finura cerca de cero: giro proporcional a la raíz de la corriente
const uDe=i=>Math.sign(i)*Math.sqrt(Math.abs(i)/IPM),iDe=u=>Math.sign(u)*u*u*IPM,ANG=()=>({ip:-uDe(S.ip)*135*DEG,uc:-S.uc*135*DEG,pv:-(S.pv/12*270-135)*DEG,pa:-(S.pa/2*270-135)*DEG}),KG={ip:KNI.g,uc:KNU.g,pv:FMD[0].g,pa:FMD[1].g};
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
function layout(){const l=LY();FUE.position.set(l.fue[0],0,l.fue[1]);FUE.rotation.y=l.fue[2];SOP.position.set(l.sop[0],0,l.sop[1]);NUZ.position.y=WOB.position.y=l.yc;POL.at(...l.pol);const [x,z,a]=l.pol;MESA_R.position.set(x+Math.sin(a)*l.rot,0,z+Math.cos(a)*l.rot);MESA_R.rotation.y=a;CBS.S.g.visible=!TALL;CBS.T.g.visible=TALL;wSync()}
function wSync(){const w=GOL.t<4;WOB.rotation.set(w?GOL.y(11,5,.010,.4):0,w?GOL.y(17,7,.004):0,w?GOL.y(8,3.2,.0085):0);
 MDD.set(D.sD||'off');const o=S.on;[o&&S.h,o&&!S.t,o&&S.t].forEach((v,i)=>{MLD[i][0].g.visible=!v;MLD[i][1].g.visible=!!v});FLD[0].g.visible=!o;FLD[1].g.visible=!!o;POL.pon(S.md,!!S.mo,D.sM);
 PDB.g.position.z=(S.t?0:-.0046)-.0014*D.pd;PHB.g.position.z=-.0024*D.ph;FBT.pon(o);const t=S.t?'Módulo (°C)':'Módulo (mA)';if(CAPM.textContent!==t)CAPM.textContent=t}

const CAPM=document.createElement('figcaption');
const sig=()=>{electr();pant();mcSync();invalidate()};
function setI(v){v=cl(Math.round(v*100)/100,-IPM,IPM);if(v===S.ip)return;S.ip=v;sig()}
function setP(k,v,a,b){v=cl(v,a,b);if(v===S[k])return;S[k]=v;sig()}
function pantalla(v){if(v===S.t)return;S.t=v;D.pd=1;SON.boton(PSO.pd());sig()}
function calef(){D.ph=1;const h=S.h;S.h=!S.h&&S.on&&S.Tb+LAB.dT<TMAX-.5?1:0;SON.boton(PSO.ph());if(h!==S.h)SON.rele(PSO.ph(),1,.05);sig()}
function red_(){D.pf=1;S.on=S.on?0:1;if(!S.on)S.h=0;SON.interruptor(PSO.fue());sig()}
function pOn(){S.mo=S.mo?0:1;SON.boton(PSO.pol(),.8);sig()}
function setM(i){if(i===S.md)return;S.md=i;SON.selector(PSO.pol());sig()}
/* ================= lo que se oye ================= */
// el transformador de la fuente zumba, más cuando alimenta el calefactor; el módulo chasca al calentarse y al enfriarse; y cada pulsador, interruptor o selector tiene su golpe
const PSO={w:(g,z=0)=>V3(0,0,z).applyMatrix4(g.matrixWorld),fue:()=>PSO.w(FUE).setY(.07),mod:()=>PSO.w(MOD),pd:()=>PSO.w(PDB.g.parent),ph:()=>PSO.w(PHB.g.parent),pol:()=>PSO.w(POL.P)};
function applyState(){electr();pant();D.A={};giros(0);wSync();invalidate()}
function reinicio(){S=initState();D.tm=0;applyState();mcSync()}
function sesLoad(s,x,f){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('Ta',15,25)&&n('N',1e13,3e13)&&n('Rc',.4,1.1)&&n('g',.9,1.1)&&n('ki',.95,1.05)&&n('km',.99,1.01)&&n('dT',-1,1)&&n('of',-1e-3,1e-3)&&n('dh',190,230)&&n('tau',150,210)))return;LAB={};for(const k of['Ta','N','Rc','g','ki','km','dT','of','dh','tau'])LAB[k]=+x[k];
 S={ip:f('ip',-IPM,IPM,4),t:s.t?1:0,h:s.h?1:0,uc:f('uc',-1,1,0),pv:f('pv',0,12,6),pa:f('pa',0,2,1),on:s.on?1:0,mo:s.mo?1:0,md:Math.round(f('md',0,PDI.length-1,2)),Tb:f('Tb',LAB.Ta-1,175,LAB.Ta),Ts:f('Ts',LAB.Ta-1,175,LAB.Ta)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.10,.36],T:[.06,.40],P:[.10,.30]};
LAY.S.rot=.158;LAY.T.rot=.150;
// de cerca: el módulo, de frente
const MCE=(k=1)=>{const l=LY();return [V3(l.mod[0],l.yc+YTOP-MH/2,l.mod[1]),.36*k,.10,.16]};
const KEYS={mod:{dbl:()=>MCE()},pla:{dbl:()=>{const l=LY();return [V3(l.mod[0],l.yc+YTOP-MH/2+PLA.GY,l.mod[1]),.15,.12,.14]}},pdb:{tap(){pantalla(1-S.t)},dbl:false},phb:{tap:calef,dbl:false},fue:{dbl:()=>{const l=LY().fue;return [V3(l[0],.095,l[1]),.56,l[2],.16]}},fbt:{tap:red_,dbl:false},sop:{dbl:()=>{const l=LY().sop;return [V3(l[0]+.02,.13,l[1]),.62,.10,.28]}}};
// mandos: se giran arrastrando alrededor de su eje
function mando(k,o,g,s){const c=V3(),n=V3(),x=V3(),y=V3(),pr=()=>{const m=o.g.parent.matrixWorld;n.set(0,0,1).transformDirection(m);c.setFromMatrixPosition(m).addScaledVector(n,o.h);x.set(1,0,0).transformDirection(m);y.set(0,1,0).transformDirection(m)},an=p=>{const v=p.clone().sub(c);return Math.atan2(v.dot(x),v.dot(y))};
 KEYS[k]={grab(){pr();const p=planePt(n,c);if(!p)return null;let a=an(p),u=g();return {move(){pr();const q=planePt(n,c);if(!q)return;const b=an(q);let d=b-a;d-=2*Math.PI*Math.round(d/(2*Math.PI));a=b;u=cl(u+d/(135*DEG),-1.15,1.15);s(cl(u,-1,1))}}}};tag(o.B,k);
 const m=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0085,.016,20).rotateX(Math.PI/2).translate(0,0,.008),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};o.g.parent.add(m)}
mando('kip',KNI,()=>uDe(S.ip),u=>setI(Math.round(iDe(u)*10)/10));KEYS.kip.dbl=KEYS.mod.dbl;
mando('kuc',KNU,()=>S.uc,u=>setP('uc',u,-1,1),q=>setP('uc',S.uc+q*.05,-1,1));KEYS.kuc.dbl=KEYS.mod.dbl;
mando('kfv',FMD[0],()=>S.pv/6-1,u=>setP('pv',(u+1)*6,0,12),q=>setP('pv',S.pv+q*.25,0,12));KEYS.kfv.dbl=KEYS.fue.dbl;
mando('kfa',FMD[1],()=>S.pa-1,u=>setP('pa',u+1,0,2),q=>setP('pa',S.pa+q*.05,0,2));KEYS.kfa.dbl=KEYS.fue.dbl;
pMando(POL,'pol',()=>S.md,setM,pOn);
tag(MOB,'mod');MDP.userData={k:'mod',pick:true,noFit:true};tag(PLM,'mod');tag(PLA,'pla');tag(PDB.B,'pdb');tag(PHB.B,'phb');tag(FUB,'fue');tag(PLF,'fue');basculaK(FBT,'fbt');tag(SOB,'sop');tag(NUB,'sop');tag(PLP,'pol');
for(const [q,k,p] of[[F2(...MDB),'pdb',MOD],[B2(...MHB),'phb',MOD]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.0085,.0085,.010,20).rotateX(Math.PI/2).translate(0,0,.005),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(q);m.userData={pick:true,k,noFit:true};p.add(m)}
const HLG={ip:[KNI.B],pol:[POL.KB]};

/* ================= la pantalla del módulo, de cerca ================= */
// Las cifras del polímetro se leen en él también en el móvil; las del módulo son pequeñas
const fig=(c,el)=>{const g=document.createElement('figure');g.append(el,c);return g},PIN=mkPin('pinL','','La pantalla del módulo, de cerca',{cls:'lect fix'}),VEN=ventanitas(PIN);PIN.el.append(fig(CAPM,MDD.dom()));sobra(PIN.el.querySelector('canvas'),MDP);

/* ================= portadores y corriente (vista añadida: en el laboratorio no se ve) ================= */
// En el cristal, los portadores: electrones (puntos claros), que van hacia el extremo positivo, y huecos (aros anaranjados), hacia el negativo. Cuanto más caliente, más hay; como la corriente es la misma, avanzan más despacio. Por las pistas solo van electrones. Detrás, el calor del meandro; y por los cables negros, la corriente alterna de la fuente, que va y viene
const AUGR={ok:false,ph:0,q:0,P:[],n0:port(LAB.Ta+273.15).ni};
function augHaz(){const G=AUGR.G=new THREE.Group();MOD.add(G);const mk=(w,h,mt,x,y,z,o,back)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt);q.position.set(x,y,z);if(back)q.rotation.y=Math.PI;q.renderOrder=o;G.add(q);return q},bm=(t,o={})=>new THREE.MeshBasicMaterial(Object.assign({map:t,transparent:true,depthWrite:false,toneMapped:false},o));
 // calor: el meandro encendido y su resplandor
 const t=canvasTex(560,460,(x,w,h)=>{const k=10,c=w/2,m=h/2;const g=x.createRadialGradient(c,m,10,c,m,225);g.addColorStop(0,'rgba(255,96,28,.75)');g.addColorStop(.6,'rgba(255,80,20,.30)');g.addColorStop(1,'rgba(255,70,16,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.lineJoin=x.lineCap='round';for(const [l,q] of[[22,'rgba(255,120,40,.35)'],[11,'rgba(255,190,110,.95)']]){x.strokeStyle=q;x.lineWidth=l;x.beginPath();for(let i=0;i<9;i++){const y=m+(-13+i*3.2)*k,s=i%2?-1:1;x[i?'lineTo':'moveTo'](c-s*16*k,y);x.lineTo(c+s*16*k,y)}x.stroke()}});
 AUGR.h=bm(t,{opacity:0});mk(.056,.046,AUGR.h,0,PLA.GY,.00150,5);mk(.056,.046,AUGR.h,0,PLA.GY,-.00150,5,true);
 const c=document.createElement('canvas');c.width=1000;c.height=200;AUGR.x=c.getContext('2d');AUGR.t=new THREE.CanvasTexture(c);AUGR.t.encoding=THREE.sRGBEncoding;AUGR.t.anisotropy=ANI;AUGR.t.minFilter=THREE.LinearMipMapLinearFilter;mk(.060,.012,bm(AUGR.t),0,PLA.GY,GEZ+.0028,7);
 for(let i=0;i<46;i++)AUGR.P.push({x:rnd(),y:.10+.80*((i*.618)%1),e:i%2===0});
 // cables
 AUGR.u={uP:{value:0},uA:{value:0}};const m=new THREE.ShaderMaterial({uniforms:AUGR.u,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,vertexShader:'varying vec2 vU;varying vec3 vN,vP;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uP,uA;varying vec2 vU;varying vec3 vN,vP;void main(){float d=abs(fract(vU.x-uP)-.5),f=max(0.,dot(normalize(vN),normalize(-vP))),a=smoothstep(.17,.05,d)*smoothstep(.25,.85,f);gl_FragColor=vec4(1.,.90,.58,a*uA);}'});
 AUGR.C={};for(const k of['S','T']){const g=AUGR.C[k]=new THREE.Group();SC.add(g);CBP[k].forEach((cu,i)=>{const L=cu.getLength(),ge=new THREE.TubeGeometry(cu,Math.round(L/.004),CABR+.00035,12,false),u=ge.attributes.uv;for(let j=0;j<u.count;j++)u.setX(j,(i?-1:1)*u.getX(j)*L/.030);const q=new THREE.Mesh(ge,m);q.renderOrder=6;g.add(q)})}
 for(const g of[G,AUGR.C.S,AUGR.C.T])g.traverse(q=>{q.userData.noFit=true});AUGR.ok=true}
function augPaso(dt){if(!AUGR.ok)return;const f=cl(Math.log(Math.max(1,D.ni/AUGR.n0))/5.3,0,1),n=Math.round(6+38*f),I=D.I/5e-3,v=Math.sign(I)*Math.pow(Math.abs(I),.6)*.30/Math.sqrt(Math.max(1,D.ni/AUGR.n0)),x=AUGR.x,W=1000,H=200,k=W/60,X0=W/2-10*k,X1=W/2+10*k;
 AUGR.h.opacity=(S.h&&S.on?.55:0)+.40*cl((S.Tb-LAB.Ta)/150,0,1);if(!(S.h&&S.on))AUGR.h.opacity*=.8;AUGR.q+=dt*Math.sign(I)*Math.pow(Math.abs(I),.6)*9;
 x.clearRect(0,0,W,H);x.fillStyle='rgba(16,26,42,.72)';x.fillRect(X0+1.4*k,H/2-5*k,X1-X0-2.8*k,10*k);
 // pistas: electrones de uno en uno, a paso constante
 x.fillStyle='#e8f5ff';for(const [a,b] of[[1.6*k,X0-2.6*k],[X1+2.6*k,W-1.6*k]]){const P=3.4*k,o=((-AUGR.q*k)%P+P)%P;for(let u=a-P+o;u<b;u+=P){if(u<a)continue;x.globalAlpha=Math.min(1,(u-a)/12,(b-u)/12);x.beginPath();x.arc(u,H/2,10,0,7);x.fill()}}
 x.lineWidth=6;const A=X0+2.4*k,B=X1-2.4*k;for(let i=0;i<n;i++){const p=AUGR.P[i];p.x=((p.x+(p.e?-1:.5)*v*dt)%1+1)%1;const X=A+p.x*(B-A),Y=H/2+(p.y-.5)*9*k;x.globalAlpha=Math.min(1,p.x*9,(1-p.x)*9);x.beginPath();x.arc(X,Y,p.e?10:10.5,0,7);if(p.e){x.fillStyle='#e8f5ff';x.fill()}else{x.strokeStyle='#ffa64d';x.stroke()}}
 x.globalAlpha=1;AUGR.t.needsUpdate=true;AUGR.ph+=dt*2*Math.PI*.55;const i=!S.on?0:S.h?1:.28;AUGR.u.uP.value=.85*i*Math.cos(AUGR.ph);AUGR.u.uA.value=i?.25+.70*i:0;AUGR.C.S.visible=!TALL;AUGR.C.T.visible=TALL}
function augSync(on){if(on&&!AUGR.ok)augHaz();if(!AUGR.ok)return;AUGR.G.visible=AUGR.C.S.visible=AUGR.C.T.visible=on;if(on)augPaso(0)}

/* ================= panel ================= */
const IT='<svg width="16" height="15" viewBox="0 0 16 15" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"><path d="M4 9.500 C2.200 7.600 5.800 5.200 4 3M8 9.500 C6.200 7.600 9.800 5.200 8 3M12 9.500 C10.200 7.600 13.800 5.200 12 3M2 13.200H14"/></g></svg>';
mcSl(()=>({l:()=>'Corriente',n:'Corriente en el cristal',a:-1,b:1,s:.001,f:.002,g:()=>uDe(S.ip),w:u=>setI(Math.abs(u-uDe(S.ip))<.0025?S.ip+Math.sign(u-uDe(S.ip))*.1:iDe(u)),hl:'ip'}));
// el deslizador recorre las posiciones del selector en el orden en que están en su escala
const PDO=PDI.map((p,i)=>i).sort((a,b)=>PDI[a].an-PDI[b].an);
mcSl(()=>({l:()=>'Selector',n:'Selector del polímetro',a:0,b:PDI.length-1,s:1,f:1,g:()=>PDO.indexOf(S.md),w:v=>setM(PDO[Math.round(v)]),hl:'pol'}));
mcTabs([[0,'Ver mA'],[1,'Ver °C']],()=>S.t,pantalla,'Lo que enseña la pantalla del módulo');
mcActs([{go:true,h:()=>IT+'<span>'+(S.h?'Dejar de calentar':'Calentar la placa')+'</span>',on:calef}]);
//@@FILE gdb.js
//@@FILE ayu.js
const API={AYU:()=>AYU,fitDesk,SON,CUM,CUB,CUV,D,POL,PDI,setI,setM,pantalla,calef,red_,sigG,wSync,MOD,PLA,GOL,calor,electr,pant};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
