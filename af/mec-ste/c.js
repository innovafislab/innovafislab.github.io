/* ================= estado y física ================= */
// El muelle hace girar el disco con un momento −D·φ; el rozamiento, pequeño, apaga la oscilación poco a poco
const TAU=2*Math.PI,I0=HP.k*.5*HP.m*RD*RD+2e-5,GAM=.011,AMN=10,AMX=90,ISZ=(n,h=0)=>I0+HP.m*(AH[n]+h)*(AH[n]+h);
const LAB={c:COD.c||''},SESV=1,gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(6.2831853*rnd());
// n: agujero por el que pasa el eje (0, el del centro); f: ángulo desde el que se suelta (grados); t: lo que marca el contador (s); q: lo que amplía la ventana de la regla (0 a 3, un agujero; 4, el borde); x: dónde está el cero de la regla (mm desde el centro)
const initState=()=>({n:0,f:60,t:0,q:0,x:0});let S=initState();
// e: 0, sujeto con la mano; 1, oscilando; 2, la mano lo lleva al ángulo de salida; 3, cambio de agujero. f, w: ángulo y velocidad (rad, rad/s); a: distancia del centro del disco al eje; al, su altura sobre el casquillo; k: lo que se ha sacado la tuerca, de 0 a 1; h: holgura con que ha quedado la espiga en el agujero (m)
const D={e:0,f:0,w:0,T:0,a:0,al:0,k:0,b:0,h:0,arm:false,n:0,t0:0,tt:0,n0:0,f0:0,q:null};
const dfl=()=>Math.asin(LW/2/(RD+AH[S.n]+FHZ)); // media anchura de la lengüeta, vista desde el eje
function corte(t){if(!D.arm)return;D.n++;if(D.n===1){D.t0=t;D.tt=0}else if(D.n===3){D.arm=false;S.t=Math.max(.001,Math.min(9.999,Math.round((t-D.t0+gau()*.0020)*1000)/1000));mcSync()}}
const suelta=()=>{D.e=1;D.w=0;SNM.golpe([[230,.05,.07]],{r:[800,.7,.05,.05]});sig()};
function soltar(){SNM.abre();if(D.e===3)return;if(D.e===0&&Math.abs(D.f-S.f*DEG)<.004){suelta();return}lleva(true)}
// lleva el disco con la mano al ángulo de salida; s: y lo suelta
function lleva(s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.sal=s;D.Tr=.26+.30*Math.abs(D.f-S.f*DEG);sig()}
function medT(){SNM.abre();if(D.e===3)return;D.b=1;D.arm=true;D.n=0;D.tt=0;S.t=0;SNM.golpe([[2350,.06,.03],[1150,.05,.03]],{r:[3000,1,.12,.012]});SNM.golpe([[1900,.03,.025]],{r:[2600,1,.06,.010],en:.13});sig()}
function setF(v){v=cl(v,AMN,AMX);if(D.e===3){S.f=v;sig();return}S.f=v;D.e=0;D.w=0;D.f=v*DEG;sig()}
/* ----- cambio de agujero: el disco se para, se afloja la tuerca, se levanta, se corre hasta el otro agujero mientras la puerta va detrás de la lengüeta, y se vuelve a apretar ----- */
const FT=[.34,.46,.86,.46,.42]; // duración de cada paso (s)
function agujero(i){if(D.e===3){D.q=i;return}if(i===S.n)return;SNM.abre();D.n0=S.n;S.n=i;S.t=0;D.arm=false;D.n=0;D.tt=0;D.e=3;D.T=0;D.f0=D.f;D.w=0;D.p=-1;D.q=null;simil();sig()}
function cambio(dt){D.T+=dt;let t=D.T,i=0;while(i<5&&t>=FT[i]){t-=FT[i];i++}const u=i<5?t/FT[i]:1,a0=AH[D.n0],a1=AH[S.n];
 if(i!==D.p){for(let j=D.p+1;j<=i;j++){if(j===1||j===3)for(let k=0;k<5;k++)SNM.golpe([[3300+k*90,.030,.035],[5100,.018,.03]],{r:[4200,1.2,.05,.012],en:.05+k*.075});if(j===2){SNM.golpe([[620,.05,.05]],{r:[1500,.8,.07,.03]});SNM.golpe([],{r:[520,.6,.11,.62],en:.12})}if(j===3)SNM.golpe([[172,.17,.16],[398,.11,.11],[905,.05,.07]],{r:[1300,.8,.16,.035]})}D.p=i}
 D.f=i===0?D.f0*(1-ease(u)):i===4?S.f*DEG*ease(u):i>4?S.f*DEG:0;D.k=i===1?ease(u):i===2?1:i===3?1-ease(u):0;D.al=i===2?.0135*Math.min(1,Math.min(u,1-u)/.20*(2-Math.min(1,Math.min(u,1-u)/.20))):0;D.a=i<2?a0:i>2?a1:a0+(a1-a0)*ease(cl((u-.16)/.68,0,1));
 if(i>4){D.e=0;D.a=a1;D.h=cl(gau()*.00012,-.00025,.00025);D.f=S.f*DEG;simil();LUZ.todo();if(D.q!==null&&D.q!==S.n)agujero(D.q);D.q=null;sig()}}
function paso(dt){if(dt<=0)return true;let mv=false;
 if(D.b>0){D.b=Math.max(0,D.b-dt/.16);mv=true}
 if(D.e===1){const G=GAM,w2=HP.D/ISZ(S.n,D.h),wd=Math.sqrt(w2-G*G),n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),d=dfl();
  for(let i=0;i<n;i++){const x=D.f,v=D.w;D.f=g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s);D.T+=h;const e=x>d&&D.f<=d?d:x<-d&&D.f>=-d?-d:null;if(e!==null)corte(D.T-h+h*(x-e)/(x-D.f));if(v*D.w<0)vuelta(Math.abs(D.f))}
  if(D.arm&&D.n>0)D.tt=Math.min(9.999,D.T-D.t0);if(D.f*D.f+D.w*D.w/w2<(.35*DEG)**2){D.e=0;D.f=0;D.w=0}mv=true}
 else if(D.e===2){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.f=D.f0+(S.f*DEG-D.f0)*ease(u);mv=true;if(u>=1&&(!D.sal||D.T>D.Tr+.16)){D.f=S.f*DEG;D.e=0;D.T=0;if(D.sal)suelta();else sig()}}
 else if(D.e===3){cambio(dt);mv=true}
 SNM.pon('giro',D.e===1||D.e===2?Math.round(Math.min(1,Math.abs(D.e===2?1.2:D.w)/3)*(1+D.a*5)*40)/40:0);wSync();return mv}
// al cambiar de sentido, el muelle da un crujido muy leve
const vuelta=a=>{if(a>25*DEG)SNM.golpe([[1720,.010,.05],[2950,.007,.04]],{r:[2300,1.6,.016*a,.03]})};
/* ================= todo en su sitio ================= */
function wSync(){const on=typeof MED!=='undefined'&&MED.on;ROT.rotation.y=D.f;DIS.position.set(-D.a,on?TD:YD+D.al,0);POM.position.y=YD+D.al*(D.k>0?1:0)+.0245*D.k;POM.rotation.y=D.k*5*Math.PI;MUE.uFi.value=D.f;LUZ.alza('P',on?TD:YD+D.al);BOT.position.z=-.0016*Math.sin(Math.PI*Math.min(1,D.b));
 const x=BX(D.a);if(D.x!==x){D.x=x;PTA.position.x=x;cables(x)}
 // en la ventana de la regla el disco está suelto, sobre la mesa despejada
 uPo.value=on?1:.0018+.0245*D.k;if(D.on!==on){D.on=on;for(const g of[POM,PTA,CA1.B.g,CA2.B.g,EST.g,MUE.g,EJE.g])g.visible=!on;if(!on){RGG.matrix.copy(MRG);RGG.matrix.decompose(RGG.position,RGG.quaternion,RGG.scale)}}if(on){RGG.position.set(AX-D.a+mm(S.x),TD+.00012,0);RGG.rotation.set(-Math.PI/2,0,0)}
 LED.set((D.arm?D.tt:S.t).toFixed(3));if(AUGON)augStep()}
// lo que gira sobre su propio eje no cambia de sombra: con el eje en el centro, tampoco el disco
const SIM=new Set();for(const b of[DB,LEN,PMB,EJE])b.g.traverse(o=>{if(o.isMesh)SIM.add(o)});
function simil(){if(!LUZ.partes)return;for(const c of LUZ.partes.CAS)if(SIM.has(c.o))c.sim=D.e!==3&&(S.n===0||c.o.parent===PMB.g||c.o.parent===EJE.g)}
const sig=()=>{mcSync();invalidate()};
function applyState(){D.e=1;D.f=S.f*DEG;D.w=0;D.T=0;D.a=AH[S.n];D.al=D.k=D.b=0;D.x=null;D.q=null;D.arm=!S.t;D.n=0;D.tt=0;wSync();simil();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={n:Math.round(f('n',0,4,0)),f:f('f',AMN,AMX,60),t:f('t',0,9.999,0),q:Math.round(f('q',0,4,0)),x:f('x',-15,40,0)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.36,.42],T:[.40,.56],P:[-.10,.46]};
function layout(){}
const KEYS={dis:{grab(h){const n=V3(0,1,0),p=planePt(n,h.point),r=p&&Math.hypot(p.x-AX,p.z);if(!p||r<.02||D.e===3)return null;const an=q=>Math.atan2(-q.z,q.x-AX);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(n,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.e=0;D.w=0}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d,-AMX*DEG,AMX*DEG);D.f=f;D.w=0;S.f=Math.max(AMN,Math.abs(f)/DEG);sig()},end(){if(!on)return;if(Math.abs(D.f)>3*DEG)suelta();else{D.f=0;sig()}}}},dbl:()=>[V3(AX-D.a*Math.cos(D.f)*.5,YD,D.a*Math.sin(D.f)*.5),.52,-.10,.60]},
 pf:{tap:medT,dbl:()=>[V3(BX(D.a)-.030,YH+.015,.01),.40,-.12,.20]},mue:{dbl:()=>[V3(AX+.012,YM,0),.25,-.35,.30]},pom:{dbl:()=>[V3(AX,YD+.006,0),.19,-.2,.42]},reg:{tap(){MED.show()},dbl:false}};
tag(DB,'dis');DB.g.traverse(q=>{if(q.isMesh){q.userData.pick=true;q.userData.k='dis'}});tag(LEN,'dis');tag(PFB,'pf');tag(BOB,'pf');tag(MUE.B,'mue');tag(EST,'mue');tag(EJE,'mue');tag(PMB,'pom');tag(RGB,'reg');
const HLG={dis:[DB],pf:[PFB],reg:[RGB]};
// el disco oscila por delante y por detrás del eje: el encuadre lo tiene en cuenta
DESK.more=()=>{const o=[];for(const f of[-85,-60,-30,0,30,60,85]){const c=pol(AH[4],Math.PI+f*DEG,YD);for(let i=0;i<12;i++)o.push(V3(c.x+RD*Math.cos(i*Math.PI/6),YD,c.z+RD*Math.sin(i*Math.PI/6)))}for(const a of[AH[0],AH[4]]){const x=BX(a);o.push(V3(x-.095,YH+.085,0),V3(x+.012,YH+.085,.0125),V3(x-.112,0,.035),V3(x-.077,0,.045))}for(let i=0;i<16;i++)o.push(V3(AX+RD*Math.cos(i*Math.PI/8),YD,RD*Math.sin(i*Math.PI/8)));return o};

/* ================= la pantalla del contador ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','El contador de la puerta, de cerca',{cls:'lect fix',draw(){}});PIN.el.append(fig('Contador <i>T</i> (s)',LED.dom()));

/* ================= ventana de medida: el disco, con la regla ================= */
// Se saca el disco del eje, se deja en la mesa y se apoya la regla en él, a lo largo de la línea de los agujeros. xm: distancia al centro de lo que se amplía (mm)
const xm=q=>q<4?AH[q+1]*1000:RD*1000;
function setX(v){v=cl(v,-15,40);if(v===S.x)return;S.x=v;wSync();sig()}
function verQ(i){if(i===S.q)return;S.q=i;const z=$('.dre .v2');if(z){z._z=1;z._px=z._py=0}SNM.golpe([[900,.03,.03]],{r:[2000,1,.03,.01]});sig()}
const DWN=V3(0,-1,0),ATR=V3(0,0,-1),mv=(q,cx,cy,sx)=>drawOrtho(q,V3(AX-D.a+mm(cx),TD,-mm(cy)),DWN,ATR,mm(sx),{near:.030,far:.030});
var MED=ventana({title:'El disco, con la regla',cls:'dre',html:'<div class="zg"><div class="zi" role="img" aria-label="El disco visto desde arriba, con la regla sobre la línea de los agujeros"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption class="cp"></figcaption><div class="vv"><div class="vnz v1" role="img" aria-label="El agujero del centro, ampliado, con la regla"></div><div class="vnz v2" role="img" aria-label="El agujero elegido o el borde del disco, ampliado, con la regla"></div></div></figure></div>',
 open(){if(D.e===3){D.a=AH[S.n];D.al=0;D.q=null}D.e=0;D.f=0;D.w=0;D.k=0;D.arm=false;wSync();LUZ.todo();V.home();SNM.golpe([[880,.05,.05],[2150,.03,.04]],{r:[2300,.8,.09,.02]});sig()},close(){D.e=0;D.f=S.f*DEG;D.k=0;wSync();LUZ.todo();sig()},resize(){V.clamp()},
 draw(br){AG.visible=false;SC.updateMatrixWorld(true);const g=V.geo(),mk=MED.el.querySelectorAll('.mk');mv(rectIn($('.dre .zi'),br),V.cx,V.cy,g.sx);
  [['.v1',0],['.v2',xm(S.q)]].forEach(([k,x],i)=>{const el=$('.dre '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(24,17.5*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,cy=-3.7;mv(q,x+(el._px||0)*sx,cy-(el._py||0)*sy,sx/z);const [a,b]=V.px(x-sx/2,cy+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});AG.visible=AUGON}});
const V=visor($('.dre .zi'),{w:238,h:104,cx:93,cy:-6,lim:[-160,260,-160,160],zm:16,hit(m,tol){if(m[1]<2+tol&&m[1]>-29-tol&&m[0]>S.x-8-tol&&m[0]<S.x+208+tol){const o=S.x-m[0];return {cur:'ew-resize',move(q){setX(q[0]+o)}}}for(let i=0;i<5;i++)if(Math.abs(m[0]-xm(i))<5+tol&&Math.abs(m[1])<9+tol)return {cur:'pointer',tap(){verQ(i)}};return null}});
for(const k of['.v1','.v2'])zoomable($('.dre '+k),invalidate);

/* ================= los ejes y los momentos (vista añadida: en el laboratorio no se ven) ================= */
// Naranja, los dos ejes paralelos, el de giro y el que pasa por el centro del disco, y la distancia a entre ellos; azul, el momento del muelle; verde, el momento angular. Los dos vectores van en el eje de giro, hacia arriba o hacia abajo
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const mkB=(c,g,op=1)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:op}));m.renderOrder=40;m.frustumCulled=false;m.raycast=()=>{};return m},CYL=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),CON=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),mkA=c=>{const g=new THREE.Group(),a=mkB(c,CYL),b=mkB(c,CON);g.add(a,b);AG.add(g);return {g,a,b}};
const A_M=mkA('#1f6fd0'),A_L=mkA('#1f9d55'),RAY=(r,h,n)=>{const G=[],l=h/(n-.45);for(let i=0;i<n;i++)G.push(new THREE.CylinderGeometry(r,r,l*.55,10,1).translate(0,l*(i+.275),0));return G},EJZ=[0,1].map(()=>{const g=new THREE.Group();for(const q of RAY(.00085,.118,8))g.add(mkB('#f0781c',q));AG.add(g);return g}),A_A=mkB('#f0781c',CYL),A_P=[0,1].map(()=>mkB('#f0781c',new THREE.SphereGeometry(.0030,16,12)));AG.add(A_A,...A_P);
const setArr=(o,p,l,r,hm)=>{const s=Math.abs(l);o.g.visible=s>.0015;if(!o.g.visible)return;const h=Math.min(hm,s*.6);o.g.position.copy(p);o.g.rotation.x=l<0?Math.PI:0;o.a.scale.set(r,s-h,r);o.b.position.y=s-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const c=V3(Math.cos(az),0,-Math.sin(az)).multiplyScalar(.010),y=YD+.064,q=V3(AX-D.a*Math.cos(D.f),YD+D.al+.0008,D.a*Math.sin(D.f)),o=V3(AX,YD+D.al+.0008,0),u=q.clone().sub(o),l=u.length();
 setArr(A_M,V3(AX,y,0).add(c),-HP.D*D.f*1.65,.0017,.012);setArr(A_L,V3(AX,y,0).sub(c),ISZ(S.n)*D.w*2.8,.0017,.012);EJZ[0].position.copy(o);EJZ[1].position.copy(q);EJZ[1].visible=A_A.visible=l>.004;A_P[1].position.copy(q);A_P[0].position.copy(o);A_P[0].visible=l>.004;
 if(l>.004){A_A.position.copy(o);A_A.quaternion.setFromUnitVectors(V3(0,1,0),u.divideScalar(l));A_A.scale.set(.00085,l,.00085)}}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
MC.push(()=>{const c=$('.dre .cp'),t=S.q<4?'El agujero del centro y el agujero '+(S.q+1)+', ampliados':'El agujero del centro y el borde, ampliados';if(c._t!==t){c._t=t;c.textContent=t}});
{const T=[['Centro','1'],['1','2'],['2','3'],['3','4'],['4','Borde']],row=mcTabs(T.map((t,i)=>[i,t[0]]),()=>MED.on?S.q:S.n,i=>MED.on?verQ(i):agujero(i),'Agujero por el que pasa el eje'),b=[...row.children],l=document.createElement('span');l.className='lab';row.prepend(l);let was=null;MC.push(()=>{if(was===MED.on)return;was=MED.on;l.textContent=was?'Ampliar':'Agujero';b.forEach((q,i)=>q.textContent=T[i][was?1:0]);row.setAttribute('aria-label',was?'Lo que se amplía':'Agujero por el que pasa el eje')})}
mcSl(()=>MED.on?{l:()=>'Regla',n:'Posición de la regla',a:-15,b:40,s:.1,f:.1,g:()=>S.x,w:setX}:{l:()=>'Ángulo: '+Math.round(S.f)+'°',n:'Ángulo desde el que se suelta el disco',a:AMN,b:AMX,s:.5,f:1,g:()=>S.f,w:setF});
mcActs([{go:true,h:()=>MED.on?IB+'<span>Volver</span>':IS+'<span>Soltar</span>',on:()=>MED.on?MED.hide():soltar()},{h:()=>'<span>Medir <i>T</i></span>',on:medT,off:()=>MED.on},{h:()=>'<span>Medir disco</span>',on:()=>MED.show(),off:()=>MED.on}]);
/* ================= sonido del giro: el rodamiento, el roce del muelle y el aire que mueve el disco ================= */
SNM.voz('giro',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',540,.9,.55],['bandpass',2350,1.3,.13],['lowpass',170,.5,.60]]),l=c.createOscillator(),lg=c.createGain();l.frequency.value=3;lg.gain.value=0;l.connect(lg);lg.connect(N.L[0].h.gain);l.start();return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(.130*Math.pow(v,1.35),t,.05);l.frequency.setTargetAtTime(2+9*v,t,.05);lg.gain.setTargetAtTime(.22*v,t,.05);N.L[0].b.frequency.setTargetAtTime(400+260*v,t,.06)}});SNM.ini();
const API={LUZ,MOT,D,MED,V,HP,AH,RD,setF,setX,agujero,verQ,soltar,medT,lleva,wSync,LED,SNM,ISZ,applyState,DIS,ROT,POM,PTA,RGG,MUE,EST,CA1,CA2};
LNG.guias.push(()=>{for(const e of document.querySelectorAll('.mdat'))e.textContent=Math.round(HP.m*1000)});
LNG.mas({'Teorema de Steiner':'Steiner’s theorem','ejes':'axes','Centro':'Centre','Borde':'Rim','Agujero':'Hole','Ampliar':'Zoom','Volver':'Back','Medir':'Measure','Soltar':'Release','Medir disco':'Measure disc','Regla':'Ruler','Contador':'Counter','El disco, con la regla':'The disc, with the ruler','El agujero del centro y el borde, ampliados':'The centre hole and the rim, enlarged'});for(let i=1;i<5;i++)LNG.mas({['El agujero del centro y el agujero '+i+', ampliados']:'The centre hole and hole '+i+', enlarged'});for(let i=AMN;i<=AMX;i++)LNG.mas({['Ángulo: '+i+'°']:'Angle: '+i+'°'});LNG.ini();
