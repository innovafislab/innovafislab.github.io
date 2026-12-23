/* ================= estado y física ================= */
// Sin deslizar, el hilo hace que la rueda baje con a = m·g/(m + Iz/r²), constante. Al acabarse el hilo da la vuelta, lo enrolla por el otro lado y vuelve a subir, cada vez un poco menos
const GR=9.80,ACE=HP.m*GR/(HP.m+HP.Iz/(HP.r*HP.r)),TAU=2*Math.PI,REB=.915,FMN=8,FMX=66,LAB={c:COD.c||''},SESV=1,gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(6.2831853*rnd());
// f: lo que baja el eje hasta el haz (cm); t, d: lo que marcan el cronómetro y el contador (s); q: abertura del calibre (mm)
const initState=()=>({f:40,t:0,d:0,q:18});let S=initState();
// e: 0, retenida; 1, suelta; 3, enrollando el hilo. s, v: lo que ha bajado y su velocidad; th: ángulo girado; sg: por qué lado del eje sale el hilo (1 o −1); T: tiempo desde que se suelta; pin: pasador recogido
const D={e:0,s:0,v:0,th:0,sg:1,T:0,pin:0,pz:0,ct:0,cd:0,rb:0,dl:0,rz:0,c1:false,c2:false,fa:null};
function suelta(){D.e=1;D.T=0;D.s=0;D.v=0;D.th=0;D.sg=1;D.pin=1;D.rb=0;D.c1=D.c2=false;D.k0=cl(gau()*.026,-.07,.07);D.k1=cl(gau()*.026,-.07,.07);S.t=0;S.d=0;SNM.golpe([[2100,.10,.05],[3700,.06,.035],[640,.10,.06]],{r:[3200,1.2,.22,.03]});SNM.golpe([[4100,.05,.05]],{en:.05});sig()}
function soltar(){SNM.abre();if(D.e===3){D.rb=1;return}if(D.s>1e-5||D.e){enrolla(1);return}suelta()}
// enrolla el hilo y lleva la rueda arriba, hasta que el pasador entra en su taladro; k: después, se suelta
function enrolla(k){D.e=3;D.rb=k;D.T=0;D.s0=D.s;D.t0=D.th;D.g0=D.sg*Math.min(1,(SM-D.s)/HP.r/1.57);D.t1_=TAU*Math.round((D.th-D.sg*D.s/HP.r)/TAU);D.Tr=.45+1.15*Math.sqrt(D.s/SM);D.ti=0;D.v=0;sig()}
function paso(dt){if(dt<=0)return true;let mv=false;
 if(D.e===1){const r=HP.r,f=S.f/100,h0=D.s;D.T+=dt;let v=D.v,s=D.s+v*dt+.5*ACE*dt*dt;v+=ACE*dt;
   if(!D.c1&&D.T>=Math.sqrt(2*f/ACE)){D.c1=true;const t1=Math.sqrt(2*(f-r)/ACE),t2=Math.sqrt(2*(f+r)/ACE);S.t=Math.max(.01,Math.floor((Math.sqrt(2*f/ACE)+D.k1-D.k0)*100+.5)/100);S.d=Math.max(.001,Math.round((t2-t1+gau()*.0003)*1000)/1000);SNM.golpe([[2900,.05,.05]],{});mcSync()}
   if(s>SM&&v>0){const u=Math.sqrt(Math.max(0,v*v-2*ACE*(s-SM)));D.th+=D.sg*(SM-h0)/r;v=-REB*u;s=SM-(s-SM);D.sg=-D.sg;D.th+=D.sg*(s-SM)/r;tiron(u/.21);if(u<.030){D.e=0;v=0;s=SM;sig()}}else D.th+=D.sg*(s-h0)/r;
   D.s=Math.max(0,s);D.v=v;D.ct=D.c1?S.t:Math.max(0,D.T-D.k0);if(D.pin&&D.s>.030){D.pin=0;SNM.golpe([[2500,.05,.04],[900,.05,.05]],{r:[2600,1,.10,.02]})}mv=true}
 else if(D.e===3){D.T+=dt;const u=Math.min(1,D.T/D.Tr),k=ease(u),s=D.s0*(1-k);D.v=(s-D.s)/dt;D.s=s;D.th=D.t0+(D.t1_-D.t0)*k;D.pin=D.s<.02&&u<1?1:0;mv=true;if(u>=1){if(!D.ti)SNM.golpe([[1500,.09,.05],[2700,.06,.04],[420,.10,.06]],{r:[2400,1,.14,.025]});D.s=0;D.v=0;D.th=0;D.sg=1;D.ti+=dt;if(!D.rb){D.e=0;sig()}else if(D.ti>.35)suelta()}}
 const pz=D.pin-D.pz;if(Math.abs(pz)>1e-4){D.pz+=cl(pz,-dt*22,dt*22);mv=true}else D.pz=D.pin;
 if(D.rz>0){D.rz=Math.max(0,D.rz-dt*7);mv=true}SNM.pon('roce',Math.round(D.rz*12)/12);
 const w=Math.abs(D.v)/HP.r;D.dl=D.e?Math.min(2.4,w*.020):0;SNM.pon('giro',D.e?Math.round(Math.min(1.6,w/80)*50)/50:0);wSync();return mv}
// al acabarse el hilo, la rueda da un tirón al soporte
const tiron=v=>{const k=cl(v,.1,1);SNM.golpe([[88,.24*k,.20],[171,.15*k,.15],[342,.07*k,.10],[1180,.035*k,.09],[2260,.018*k,.07]],{r:[700,.7,.20*k,.05]})};
/* ================= todo en su sitio ================= */
const W1=V3(),W2=V3(),LET=RUB.g.children.filter(o=>o.isMesh&&o.material.map),GR0=MX_.nar.userData.u.uGr.value.clone();let nit=null;
// de girar despacio a deprisa: el alma pasa a verse emborronada, y los rótulos, el grano y los roces de la pintura desaparecen
function borra(d){const b=d>.045;uDl.value=Math.max(.001,d);if(b!==nit){nit=b;ALB.g.visible=b;for(const o of ALM.g.children)if(o.isMesh){if(b)o.layers.disable(0);else o.layers.enable(0)}}const k=1-sstm(.03,.40,d);MX_.nar.userData.u.uGr.value.set(GR0.x*k,GR0.y,GR0.z*k,GR0.w*k);for(const o of LET){o.material.opacity=1-sstm(.02,.22,d);o.visible=o.material.opacity>.01}for(const o of TAL.g.children)if(o.isMesh)o.visible=d<.5}
function wSync(){HILOS.pon();const s=D.s,r=HP.r+RC,g=D.e===3?D.g0+(1-D.g0)*ease(Math.min(1,D.T/D.Tr)):D.sg*Math.min(1,(SM-s)/HP.r/1.57),y=Y0-s;ROT.position.set(0,y,-g*r);ROT.rotation.x=-D.th;borra(D.dl);
 const x=arrolla((SM-s)/(TAU*HP.r)+3);for(const k of[0,1]){const q=k?1:-1;HLm[k].pon(W1.set(q*x,y+Math.sqrt(Math.max(0,r*r*(1-g*g))),0),W2.set(q*XH,YR-.0160,0))}
 DIS.p.position.y=-.0095*D.pz;EMB.g.position.copy(EMB.o||(EMB.o=EMB.g.position.clone())).addScaledVector(EMB.d||(EMB.d=V3(0,1,0).applyQuaternion(EMB.g.quaternion)),-.0075*D.pz);
 const yb=Y0-S.f/100;if(D.fa!==yb){D.fa=yb;PTA.position.y=yb;cables(yb)}
 CHR.set(chrTxt(D.e===1?D.ct:S.t));LED.set(S.d.toFixed(3));if(AUGON)augStep()}
const sstm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(v,FMN,FMX);if(v===S.f)return;S.f=v;D.rz=Math.min(1,D.rz+.5);if(D.e!==1||!D.c1){S.t=S.t;}sig()}
function applyState(){D.e=0;D.s=D.v=D.th=0;D.sg=1;D.pin=D.pz=0;D.dl=0;D.fa=null;wSync();calUb();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={f:f('f',FMN,FMX,40),t:f('t',0,99,0),d:f('d',0,9.99,0),q:f('q',4,60,18)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.02,.30],T:[-.02,.30],P:[-.02,.28]};
function layout(){CRG.position.set(TALL?.150:.205,0,TALL?.165:.105);CRG.rotation.y=TALL?-.1:-.22;const m=TALL?MX(-.150,.0004,.235,0,.10):MX(.300,.0004,.060,0,.14);mul(m,MX(0,0,0,-Math.PI/2)).decompose(CAL_T.position,CAL_T.quaternion,CAL_T.scale)}
const KEYS={pf:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.f/100+p.y;return {move(){const q=planePt(n,h.point);if(q)setF((o-q.y)*100)}}},dbl:()=>[LOC(.070,Y0-S.f/100+.012,-.01),.42,-.10,.55]},
 rue:{tap(){},dbl:()=>[LOC(0,Y0-D.s,0),.36,-.10,.22]},dis:{tap:soltar,dbl:()=>[LOC(0,Y0,-.10),.30,-.75,.26]},reg:{dbl:()=>[LOC(XG,Y0-S.f/100,ZG),.28,-GIR+GIR*1.2,.22]},nue:{dbl:()=>[LOC(0,YR-.01,0),.46,-.05,.22]},chr:{dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,.85]},cal:{tap(){MED.show()},dbl:false}};
tag(PFB,'pf');tag(PFN,'pf');tag(RUB,'rue');tag(ALM,'rue');tag(EJF,'rue');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(PLD,'dis');tag(EMB.P,'dis');tag(RGL,'reg');tag(CUA,'reg');tag(NUE,'nue');
const HLG={pf:[PFB,PFN]};
DESK.more=()=>{const o=[];for(const q of[P0,P1,P2])o.push(LOC(q[0],1.018,q[1]));o.push(LOC(XG,1.023,ZG),LOC(-.234,YR,0),LOC(XB+.095,.80,ZB+.085),LOC(XB+.095,.20,ZB+.085),LOC(-.010,.80,ZB+.085));return o};

/* ================= la regla, de cerca, y las pantallas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La regla junto al cursor de arriba, que señala la altura del eje de la rueda al salir'),RZ2=rz('La regla junto al cursor de abajo, que señala la altura del haz de la puerta'),DFR=V3(0,0,-1).transformDirection(ST.matrixWorld),UP=V3(0,1,0),
 PIN=mkPin('pinL','','La regla en los dos cursores, el cronómetro y el contador, de cerca',{cls:'lect fix',draw(br){AG.visible=false;for(const [e,y] of[[RZ1,Y0],[RZ2,Y0-S.f/100]]){const q=rectIn(e,br),k=cl(q.w/6300,.028,.036);drawOrtho(q,LOC(XG-.0010,y-.0050,ZG),DFR,UP,k,{near:.0050,far:.012})}AG.visible=AUGON}});
PIN.el.append(fig('Salida (cm)',RZ1),fig('Puerta (cm)',RZ2),fig('Cronómetro <i>t</i>',CHR.dom()),fig('Contador Δ<i>t</i> (s)',LED.dom()));

/* ================= ventana de medida: el diámetro del eje, con el calibre ================= */
// Se mira la rueda por su cara de la izquierda, a lo largo del eje, con el tope y el hilo de ese lado apartados. u, v: milímetros desde el centro del eje
const CAL_d=new THREE.Group(),YJ=PATA-10,DEJ=2000*HP.r,XCA=-.0215,XCO=-.0312;ST.add(CAL_d);CAL_d.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)));
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:24);CAL_d.position.set(XCA,Y0+mm(YJ),-(HP.r+RC)-HP.r)}
function setQ(v){v=cl(v,DEJ,60);if(v===S.q)return;S.q=v;calUb();sig()}
const FDO=dk()?CLARO:new THREE.Color('#f4f2ec'),DLA=V3(1,0,0).transformDirection(ST.matrixWorld),mv=(q,u,v,sx)=>drawOrtho(q,LOC(XCO,Y0+mm(v),-(HP.r+RC)+mm(u)),DLA,UP,mm(sx),{near:.0010,far:.060,bg:FDO});
var MED=ventana({title:'El diámetro del eje, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el eje de la rueda entre sus patas"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){D.e=0;D.s=D.v=D.th=0;D.sg=1;D.pin=D.pz=0;D.dl=0;S.q=18;calUb();wSync();V.home();SNM.golpe([[1900,.04,.05],[3300,.03,.04]],{r:[2600,1,.06,.02]});sig()},close(){calUb();wSync()},resize(){V.clamp()},
 draw(br){AG.visible=false;CALU.uFr.value=1;const hid=[EJF.g,PTA,HLm[0].m,HLm[1].m],vs=hid.map(o=>o.visible);hid.forEach(o=>o.visible=false);for(const b of BOB)if(b.s<0)b.B.g.visible=false;SC.updateMatrixWorld(true);const g=V.geo(),vz=$('.cw .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-DEJ/2+r.x,Y=YJ+r.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*r.sx,Y-(vz._py||0)*r.sy,r.sx/z);const [a,b]=V.px(X-r.sx/2,Y+r.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(r.sx*g.k).toFixed(1)+'px;height:'+(r.sy*g.k).toFixed(1)+'px';hid.forEach((o,i)=>o.visible=vs[i]);for(const b of BOB)b.B.g.visible=true;CALU.uFr.value=0;AG.visible=AUGON;SC.updateMatrixWorld(true)}});
const V=visor($('.cw .zi'),{w:120,h:96,cx:20,cy:15,lim:[-90,190,-80,120],zm:16,hit(m,tol,t){const u=m[0]+DEJ/2,v=m[1]-YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-PATA,-8)||b(s-6,s,19,34)||t&&b(s-2,s+40,-PATA-5,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);

/* ================= las fuerzas y las velocidades (vista añadida: en el laboratorio no se ven) ================= */
// Negra, el peso; naranja, la fuerza de cada hilo; verde, las velocidades: la de bajada, por delante de la rueda, y la angular, a lo largo del eje
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;ST.add(AG);RF.hide.push(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=new THREE.Mesh(sh,mt),b=new THREE.Mesh(hd,mt);for(const q of[a,b]){q.renderOrder=40;q.frustumCulled=false;q.raycast=()=>{};g.add(q)}AG.add(g);return {g,a,b}}})();
const A_P=mkA(dk()?'#e8edf2':'#1c2733'),A_T=[mkA('#f0781c'),mkA('#f0781c')],A_V=mkA('#1f9d55'),A_W=mkA('#1f9d55');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0025;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(UP,d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const y=Y0-D.s,m=HP.m,P=m*GR,T=D.e===1?m*(GR-ACE):P,k=.030,x=arrolla((SM-D.s)/(TAU*HP.r)+3);setArr(A_P,V3(0,y,0),V3(0,-P*k,0),.0026,.022);if(D.e===0&&D.s===0||D.e===3)for(const a of A_T)a.g.visible=false;else for(const i of[0,1])setArr(A_T[i],V3((i?1:-1)*x,y,0),V3(0,T*k/2,0),.0026,.020);
 const v=D.e===1?D.v:0;setArr(A_V,V3(0,y,.082),V3(0,-v*.62,0),.0026,.020);setArr(A_W,V3((D.sg*v>0?-1:1)*.068,y,-(HP.r)),V3(-D.sg*v*.62,0,0),.0026,.020)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M6.500 1.500 V12.300 M2.200 8.300 L6.500 12.700 L10.800 8.300" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre',a:4,b:40,s:.05,f:.05,g:()=>S.q,w:setQ}:{l:()=>'Puerta',n:'Posición de la puerta fotoeléctrica en su varilla',a:FMN,b:FMX,s:.05,f:.1,g:()=>S.f,w:setF,hl:'pf'});
mcActs([{go:true,h:()=>MED.on?IB+'<span>Ver el montaje</span>':IS+'<span>Soltar</span>',on:()=>MED.on?MED.hide():soltar()},{h:()=>'<span>Medir eje</span>',on:()=>MED.show(),off:()=>MED.on}]);
/* ================= sonidos: la rueda que gira y corta el aire con sus agujeros, el hilo que se desenrolla y la nuez que corre por la varilla ================= */
SNM.voz('giro',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',620,.8,.60],['bandpass',2600,1.1,.16],['lowpass',150,.6,.55]]),l=c.createOscillator(),lg=c.createGain();l.frequency.value=5;lg.gain.value=0;l.connect(lg);lg.connect(N.L[0].h.gain);l.start();return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(.115*Math.pow(v,1.25),t,.05);l.frequency.setTargetAtTime(1+64*v,t,.04);lg.gain.setTargetAtTime(.34*Math.min(1,v*2),t,.05);N.L[0].b.frequency.setTargetAtTime(340+520*v,t,.06);N.L[1].b.frequency.setTargetAtTime(1900+1500*v,t,.06)}});
SNM.voz('roce',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',1350,1.4,.5],['bandpass',3900,2,.22]]);return v=>N.g.gain.setTargetAtTime(.075*v,c.currentTime,.03)});SNM.ini();
const API={LUZ,MOT,CAL_T,CRO,D,MED,V,HP,ACE,setF,setQ,soltar,suelta,enrolla,wSync,LED,SNM,applyState,ST,ROT,PTA,borra,LOC,ALM,ALB,RUB,PFB,PFN,NUE,VAR,BAS,RGL,CAR,CAZ,CA1,CA2,paso_:paso};
LNG.mas({'Rueda de Maxwell':'Maxwell’s wheel','fuerzas':'forces','Soltar':'Release','Medir eje':'Measure axle','Puerta':'Gate','Salida (cm)':'Start (cm)','Puerta (cm)':'Gate (cm)','Contador Δ':'Counter Δ','El diámetro del eje, con el calibre':'Diameter of the axle, with the caliper','(s)':'(s)'});LNG.ini();
