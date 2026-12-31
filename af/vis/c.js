
/* ================= estado y física ================= */
const G=9.8,RHO=997,YMX=.430,A2=Math.PI*RI*RI,VG=.085,YMN=VY-.0040-YO,VPR=(.1483-PR.yb)*1000/PR.u; // altura máxima (m); sección del depósito; volumen de una gota (mL); hasta dónde lo vacía la llave: el borde de abajo de su agujero, algo más bajo que el tubo fino; lo que cabe en la probeta (mL)
// caudal de la llave de vaciado (mL/s): el de un agujero de 5,3 mm de radio con una manguera que acaba 23 cm por debajo del tubo fino; cuando el agua no cubre del todo el agujero, entra aire y sale cada vez menos, hasta que no sale nada
const desag=y=>{const f=cl((y-YMN)/.008,0,1);return f<.04?0:88*Math.sqrt(2*G*(y+YO+.0585)/2.2)*Math.pow(f,1.5)};
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro interior (mm) y longitud (mm) del tubo, y viscosidad del agua a la temperatura de la sala (Pa·s)
function newLab(){return {D:1.4+(rnd()-.5)*.08,l:420+(rnd()-.5)*3,mu:1.002e-3*(1+(rnd()-.5)*.03)}}
let LAB=newLab();const SESV=2;
// al abrir: agua a unos 15 cm, el grifo cerrado y el tubo goteando en la bandeja
const initState=()=>({y:.1535,g:0,v:0,V:0,t:0,st:0,rx:-20}); // nivel (m), grifo (0 a 1), llave de vaciado, volumen de la probeta (mL), cronómetro (s; st: 0 a cero, 1 recogiendo, 2 parado), regla (mm)
let S=initState();const D={t:0,z:PZ0,jet:false,px:0,xt:0,gr:0,pa:0,d0:0,d1:0,in:false,qv:0,as:0,y:0,g0:.35};const GIR=3.4; // g0: por dónde se quedó abierto el grifo la última vez, para volver a abrirlo de un toque; GIR: lo que gira su mando de cerrado a abierto del todo (rad) // as: el tubo está fuera, para medirlo; mientras, y es el nivel que se ve
// Hagen-Poiseuille, con lo que cuesta además poner el agua en movimiento a la entrada (1,16·ro·u²), que solo se nota un poco en las alturas mayores
function caudal(y){if(y<=0)return 0;const r=LAB.D/2000,l=LAB.l/1000,a=8*LAB.mu*l/(Math.PI*r**4),b=1.16*RHO/(Math.PI**2*r**4);return (-a+Math.sqrt(a*a+4*b*RHO*G*y))/(2*b)} // m³/s
// Al salir, el agua gotea mientras la tensión superficial puede retenerla en la boca; cuando la velocidad pasa de medio metro por segundo ya no puede (número de Weber 4,6, con el diámetro interior y el exterior de este tubo) y sale en un hilo continuo, que cae más lejos. Para volver a gotear hace falta bajar un poco más
const uM=Q=>Q/(Math.PI*(LAB.D/2000)**2),PRY=.0032,PRH=.150; // velocidad media en el tubo (m/s, con Q en m³/s); base y altura de la probeta
function regimen(Q){if(S.st===1)return;const u=uM(Q);if(D.jet?u<.470:u>.492)D.jet=!D.jet;const x=D.jet?u*Math.sqrt(2*(PB.y-PRY-PRH)/G):0;if(Math.abs(x-D.xt)>.0015)D.xt=x}
// Para sacar el tubo hay que vaciar antes el depósito con su llave, que deja el agua por debajo del agujero; al acabar, el tubo vuelve a su sitio, se cierra la llave y la manguera lo llena hasta donde estaba. A cámara rápida (un segundo y medio), con la práctica parada mientras tanto
function saca(dt){const v=CM.on;if(!v&&!D.as)return false;if(!D.as){D.as=1;D.y=S.y}const a=Math.max(.02,S.y-YMN)/1.5*dt,ir=(k,x,s)=>{D[k]+=cl(x-D[k],-dt/s,dt/s)},fu=CM.u[0]>0;
 if(v||fu){ir('pa',1,.25);ir('gr',0,.3);if(D.pa>=1&&D.y>YMN){D.y=Math.max(YMN,D.y-a);if(v&&D.y<=YMN)CM.ME.va()}}else{const ll=D.y<S.y-1e-6;ir('pa',ll?0:S.v,.25);ir('gr',ll?D.pa<=0?1:0:S.g,.3);if(ll&&D.gr>.5)D.y=Math.min(S.y,D.y+a);if(!ll&&D.pa===S.v&&Math.abs(D.gr-S.g)<1e-6)D.as=0}
 D.qv=D.y>YMN+1e-6?desag(Math.max(D.y,YMN+.010))*sst(.2,.8,D.pa):0;D.z+=cl((S.st===1?PZ1:PZ0)-D.z,-dt*.55,dt*.55);D.t+=dt;wSync(dt,fu?0:caudal(D.y)*1e6);return true}
function paso(dt){if(dt<=0)return true;const cr=CR.paso(dt);CM.paso(dt);if(saca(dt))return cr||!(CM.dentro()&&D.y<=YMN+1e-6&&!JD.q&&D.z===PZ0&&POOL.u.uIm.value.z<.004);const n=Math.max(1,Math.ceil(dt/.03)),h=dt/n;let Q=0;
 for(let i=0;i<n;i++){Q=caudal(S.y);D.gr+=cl(S.g-D.gr,-h/.3,h/.3);D.pa+=cl(S.v-D.pa,-h/.25,h/.25);D.qv=desag(S.y)*sst(.2,.8,D.pa);S.y=cl(S.y+(-Q/A2+.0125*Math.pow(D.gr,1.6)-D.qv*1e-6/A2)*h,YMN,YMX);if(S.g&&S.y>=YMX){S.g=0;mcSync()}
  if(S.st===1){S.t+=h;if(D.d0>0)D.d0-=h;else{D.in=true;S.V=Math.min(VPR,S.V+Q*1e6*h)}}else if(D.in){D.d1-=h;if(D.d1<=0)D.in=false;else S.V=Math.min(VPR,S.V+Q*1e6*h)}
  D.z+=cl((S.st===1?PZ1:PZ0)-D.z,-h*.55,h*.55)}
 regimen(Q);if(S.st!==1)D.px+=cl(D.xt-D.px,-dt*.12,dt*.12);D.t+=dt;wSync(dt,Q*1e6);return true}
// el cronómetro: MARCHA/PARO recoge el agua, como el botón; con PARCIAL/A CERO, parado, vuelve a cero
const CR=cronoP(STW,{pos:V3(XE-.128,.015,.108),run:()=>S.st===1,marcha:()=>recoger(),cero(){S.t=0}});
// el tubo, de su sitio en el tapón y la pinza a la mesa, junto a la regla: sale recto, pasa por delante y por encima del soporte y baja
function tubo(){const l=mm(LAB.l),x=XE-l,u=CM.u[0];if(u<=0)TUB.position.set(x,YO,0);else TUB.position.copy(ruta([V3(x,YO,0),V3(x+.028,YO,0),V3(x+.040,YO+.020,.045),V3(x+.12,YO+.165,.020),V3(XT0-.01,YO+.150,-.150),V3(XT0,.060,ZRG-.0031),V3(XT0,.0029,ZRG-.0031)],ease(u)));const k=u>0?1-sst(.0030,.0200,TUB.position.y):0;TSO.visible=k>0;if(k>0){TSO.position.set(TUB.position.x,0,TUB.position.z);TSO.scale.x=l/TL;TSO.material.opacity=k}}
function wSync(dt,Q){const t=D.t%1000,y=D.as?D.y:S.y;tubo();LIQ.u.uHl.value=YO+y;CAU.upd(YO+y);LIQ.u.uRp.value.set(.0010*D.gr,t*26,.012,-.030);CHR.set(CR.txt);PR.set(S.V);if(PRG.position.z!==D.z||PRG.position.x!==PB.x+D.px){PRG.position.set(PB.x+D.px,PRY,D.z)}
 GR.M.rotation.y=D.gr*GIR;{const a=PAL.rotation.y=-(1+D.pa)*Math.PI/2,u=LIQ.material.uniforms;if(u.uQa){const x=Math.cos(a),z=-Math.sin(a);u.uQa.value[5].set(PAL.position.x-.006*x,PAL.position.y+.001,-.006*z,.0040);u.uQb.value[5].set(x,0,z,.0460)}}
 const inP=D.z<.004;GOT.set(Q,VG,PB.y-(inP?PRY+PR.y(S.V):.0072),dt,!D.jet);PBN.u.uTt.value=t;const k=inP?0:D.jet?1.2:Math.max(0,1-GOT.f*2.2);JO.visible=D.jet;JW.visible=false;let xc=PB.x;
 if(D.jet){const u=uM(Q*1e-6),j=JO.u,w=JW.u,yS=inP?PRY+PR.y(S.V):.0072,y0=YO-.0002;let tf=Math.sqrt(2*(y0-yS)/G);const xw=PB.x+D.px+.0095-.0009,tw=(xw-XE)/u;if(inP&&tw<tf){const yw=y0-.5*G*tw*tw,v0=.45;tf=tw;JW.visible=true;w.uP0.value.set(xw,yw,0);w.uV0.value.set(0,-v0,0);w.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*(yw-yS)))/G;w.uTt.value=t}j.uP0.value.set(XE-.0004,y0,0);j.uV0.value.set(u,0,0);j.uR.value=LAB.D/2000;j.uLt.value=tf;j.uTt.value=t;xc=XE+u*tf}
 if(inP&&S.V>=VPR-1e-6&&Q>0)PBN.u.uIm.value.set(PRG.position.x,PB.z+.030,.30);else PBN.u.uIm.value.set(xc,PB.z,.45*k); // si la probeta está llena, rebosa
 PR.W.u.uRp.value.set(inP?.0004:0,t*30,0,0);
 JI.visible=D.gr>.02;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YO+y)),v0=.25+.35*D.gr;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*Math.min(1,.4+D.gr*.7)}
 {const v=D.qv/88;JD.set(D.qv,[0,-v*.985,-v*.17],JD.p.y-YP0,dt,t);const a=POOL.u.uIm.value;if(JD.jet)a.set(JD.x,JD.z,.9*Math.min(1,.25+JD.q/70));else a.z=JD.q>0?.22*Math.max(0,1-JD.A.f*2.2):a.z*Math.exp(-dt*5)}POOL.u.uTt.value=t;
 if(AUGON)augStep(dt)}
const sig=()=>{mcSync();invalidate()};
function setG(v){if(D.as||CM.on)return;v=cl(Math.round(v*100)/100,0,S.y<YMX-.001?1:0);if(v===S.g)return;S.g=v;sig()}
function vaciar(){if(D.as||CM.on)return;S.v=S.v?0:1;sig()}
// con la mano: la palanca, hasta donde se deje (al soltarla casi en un tope, llega a él), y el grifo, que también se abre y se cierra de un toque
function setV(v){if(D.as||CM.on||v===S.v)return;S.v=D.pa=v;sig()}
function grifo(){if(S.g){D.g0=S.g;setG(0)}else setG(D.g0)}
// «Recoger agua»: la probeta, vacía, pasa bajo la boca del tubo y el cronómetro se pone en marcha a la vez, con el pequeño desfase de hacerlo a mano
function recoger(){if((D.as||CM.on)&&S.st!==1)return;CR.libre();if(S.st===1){S.st=2;D.d1=.08+.14*rnd()}else{S.st=1;S.t=0;S.V=0;D.in=false;D.d0=.08+.14*rnd()}sig()}
function applyState(){const Q0=caudal(S.y);D.jet=uM(Q0)>.48;regimen(Q0);D.px=D.xt;D.gr=S.g;D.pa=S.v;D.qv=0;JD.fin();D.z=S.st===1?PZ1:PZ0;PRG.position.z=9;D.as=0;TUB.scale.x=LAB.l/420;CM.sync();wSync(0,Q0*1e6);invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>1.3&&x.D<1.5&&x.l>415&&x.l<425&&x.mu>9e-4&&x.mu<1.1e-3))return;LAB={D:+x.D,l:+x.l,mu:+x.mu};S={y:f('y',YMN,YMX,.1535),g:0,v:0,V:f('V',0,VPR),t:f('t',0,1e5),st:s.st?2:0,rx:f('rx',-40,20,-20)};if(!S.st)S.t=S.V=0}

/* ================= la longitud del tubo, con la regla ================= */
// fue(): el depósito ya se ha vaciado y el tubo puede salir. Hasta entonces la cámara se queda mirando el montaje; después va con el tubo a la regla
const KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,fue=()=>!!D.as&&D.y<=YMN+1e-6,CM=calAqui({esp:1.0,open(){if(S.st===1)recoger()},listo:fue,P:[{rg:{g:RGG,rest:()=>RRE(-20),k:'reg',sal:V3(0,.003,0)},sal:V3(0,.003,0),m:()=>RRE(S.rx),v:()=>!fue()?!touched?[TG.clone(),dist,az,el]:CAM.aspect>1?[V3(-.09,.24,0),Math.max(1.15,.90/KV()),.10,.24]:[V3(-.07,.24,0),.78/KV(),.10,.24]:CAM.aspect>1?[V3(XT0+.21,0,ZRG-.040),Math.max(.60,.50/KV()),0,1.15]:[V3(XT0+.21,0,ZRG+.03),.475/KV(),0,1.46],
 sl:{l:()=>'Regla',n:'Posición de la regla',a:-40,b:20,s:.1,f:.1,g:()=>S.rx,w:setR},ex:[0,1].map(i=>({t:i?'Extremo derecho (cm)':'Extremo izquierdo (cm)',c:()=>V3(XT0+i*mm(LAB.l),.002,ZRG+.0062),ancho:.0285,near:.03,far:.006}))}]});
function setR(v){v=cl(v,-40,20);if(v===S.rx)return;S.rx=v;CM.sync();sig()}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.26,.36],T:[-.42,.42],P:[-.24,.32]};
function layout(){}
const KEYS={gri:{grab:agarra({k:'gri',c:()=>GR.M.localToWorld(V3(0,.032,0)),n:()=>V3(0,1,0).transformDirection(GR.M.matrixWorld),R:.022,g:()=>S.g*GIR,s:t=>{setG(t/GIR);D.gr=S.g},a0:0,a1:GIR,tap:grifo}),tap:grifo,mar:1,dbl:()=>[V3(GX-.008,.265,GZ+.01),TALL?.46:.40,-.25,.30]},pal:{grab:agarra({k:'pal',c:()=>PAL.position.clone(),n:()=>V3(0,1,0),R:.034,g:()=>-(1+S.v)*Math.PI/2,s:t=>setV(cl(-t*2/Math.PI-1,0,1)),a0:-Math.PI,a1:-Math.PI/2,d:()=>V3(Math.cos(PAL.rotation.y),0,-Math.sin(PAL.rotation.y)),tap:vaciar,fin(){S.v=S.v<.1?0:S.v>.9?1:S.v;sig()}}),tap:vaciar,mar:1,dbl:()=>KEYS.vlv.dbl()},vlv:{tap:vaciar,dbl:()=>[V3(VX-.02,VY-.01,-.01),.34,-.55,.38]},prb:{tap:recoger,des:1,dbl:()=>[V3(XE,.09,D.z),.34,-.10,.16]},...CR.keys(()=>[V3(XE-.128,.015,.108),.26,.05,.95]),tub:{tap(){if(!CM.on)CM.show()},dbl:false},...CM.keys,dep:{dbl:()=>[V3(TX,YO+S.y,.03),.34,-.12,.16]}};
tag(GR.K,'gri');tag(VLV,'vlv');tag(PAB,'pal');tag(PR.B,'prb');tag(DEP,'dep');tag(RGL,'reg');zonaV(SC,'dep',RO,YF,YT,TX);zonaV(PRG,'prb',.0107,.008,.150);
{const c=new THREE.Mesh(new THREE.BoxGeometry(.040,.150,.040).translate(0,.075,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'prb',noFit:true};PRG.add(c);const d=new THREE.Mesh(new THREE.BoxGeometry(TL-.03,.016,.016).translate(TL/2,0,0),c.material);d.userData={pick:true,k:'tub',noFit:true};TUB.add(d)}
const HLG={gri:[GR.K],vlv:[PAB],prb:[PR.B]};

/* ================= el nivel y la probeta, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=l=>{const d=document.createElement('div');d.className='rz';d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El nivel del agua del depósito, de frente y de cerca'),RZ2=rz('El agua de la probeta, de frente y de cerca'),PIN=mkPin('pinL','','El nivel del depósito, la probeta y el cronómetro, de cerca',{cls:'lect fix',draw(br){
 drawOrtho(rectIn(RZ1,br),V3(TX+.012,YO+cl(D.as?D.y:S.y,.004,.42),0),FZ,UPY,.050,{near:.10,far:.10,e:['y',YO]});const y=PRG.position.y+PR.y(cl(S.V,3.5,35.5));drawOrtho(rectIn(RZ2,br),V3(PRG.position.x,y,PRG.position.z),FZ,UPY,.030,{near:.026,far:.020,e:['y',PRG.position.y+PR.yb,PR.u*.0005]})}});
PIN.el.append(fig('Altura <i>h</i> (cm)',RZ1),fig('Probeta (mL)',RZ2),fig('Cronómetro',CHR.dom()));
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= la velocidad del agua dentro del tubo (vista añadida: en el laboratorio no se ve) ================= */
// Un trozo del tubo, muy ampliado: la flecha de cada capa de agua es su velocidad, máxima en el centro y nula en la pared; los puntos se mueven con ella
const AG=new THREE.Group();AG.visible=false;SC.add(AG);const AR=.030,AL=.170,AX=TX+RI+.215,AY=YO+.105,ARR=[],PNT=[];AG.position.set(AX,AY,0);
{const nf=q=>{q.userData.noFit=true;q.frustumCulled=false;return q},c1=lin('#1f6fd0'),sh=new THREE.CylinderGeometry(1,1,1,12,1).translate(0,.5,0).rotateZ(-Math.PI/2),hd=new THREE.ConeGeometry(1,1,16,1).translate(0,.5,0).rotateZ(-Math.PI/2),mt=new THREE.MeshBasicMaterial({color:lin('#f0781c'),toneMapped:false,depthTest:false,transparent:true});
 nf(wetMesh(AG,new THREE.CylinderGeometry(AR,AR,AL,48,1,true).rotateZ(Math.PI/2),glassMat({a:.14,e:.5,col:'#4b93c4',side:THREE.DoubleSide}),6));for(const s of[-1,1])nf(wetMesh(AG,new THREE.TorusGeometry(AR,.0006,8,60).rotateY(Math.PI/2).translate(s*AL/2,0,0),edgeMat({a:.6}),7));
 // del tubo al trozo ampliado
 const ln=new THREE.MeshBasicMaterial({color:lin('#f0781c'),toneMapped:false,transparent:true,opacity:.55});for(const s of[-1,1]){const a=V3(s*.006,-(AY-YO)+.003,0),b=V3(s*AL/2,-AR,0);nf(wetMesh(AG,new THREE.TubeGeometry(new THREE.LineCurve3(a,b),2,.0005,6,false),ln,6))}
 for(let i=-4;i<=4;i++){const a=nf(wetMesh(AG,sh,mt,9)),b=nf(wetMesh(AG,hd,mt,9));ARR.push({a,b,y:i/4.6})}const dm=new THREE.MeshBasicMaterial({color:c1,toneMapped:false,depthTest:false,transparent:true,opacity:.75}),sp=new THREE.SphereGeometry(.0013,10,8);for(const o of ARR)for(let k=0;k<4;k++){const q=nf(wetMesh(AG,sp,dm,8));PNT.push({q,y:o.y,x:k/4+.13*Math.abs(o.y)})}}
function augStep(dt=0){AG.visible=CM.u[0]<=0;const r=LAB.D/2000,um=2*caudal(D.as?D.y:S.y)/(Math.PI*r*r),K=.135;for(const o of ARR){const l=um*(1-o.y*o.y)*K,h=Math.min(.010,l*.5),x=-AL/2+.012;o.a.visible=o.b.visible=l>.001;o.a.position.set(x,o.y*AR,0);o.a.scale.set(Math.max(1e-4,l-h),.0009,.0009);o.b.position.set(x+l-h,o.y*AR,0);o.b.scale.set(h,.0028,.0028)}
 for(const p of PNT){p.x=(p.x+um*(1-p.y*p.y)*.10*dt/AL)%1;p.q.position.set((p.x-.5)*AL,p.y*AR,0)}}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>CM.on?CM.sl():{l:()=>'Grifo',n:'Abertura del grifo',a:0,b:1,s:.01,f:.02,g:()=>S.g,w:setG,hl:'gri'});
mcActs([{go:true,h:()=>S.st===1?IS+'<span>Parar</span>':IP+'<span>Recoger agua</span>',on(){HL.show('prb');recoger()},off:()=>CM.on}]);
mcActs([{h:()=>S.v?'<span>Cerrar llave</span>':'<span>Vaciar</span>',on(){HL.show('vlv');vaciar()},act:()=>S.v,off:()=>CM.on},{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i class="ele">l</i></span>',on:()=>CM.on?CM.hide():CM.show()}]).classList.add('dosb');
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,PAL,A2,JD,POOL,PBN,D,CM,RGG,TUB,XT0,YMN,setR,setG,recoger,vaciar,caudal,wSync,PR,PRG,GOT};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({prb:1,chr:1});
