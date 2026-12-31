
/* ================= estado y física ================= */
const G=9.8,NU=1.002e-6,HMN=.045,HMX=.440,VMX=(.1420-.0022)*1000/VA.u,A2=Math.PI*RI*RI,QMX=160; // viscosidad cinemática a 20 °C; altura máxima (m); sección del depósito; caudal máximo del grifo (mL/s); lo que cabe en el vaso antes de rebosar por el pico (mL)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro interior (mm), distancia entre el primer tubo y el último (mm) y una pequeña desviación del factor de fricción
function newLab(){return {D:7+(rnd()-.5)*.16,L:400+(rnd()-.5)*2.4,e:(rnd()-.5)*.03}}
let LAB=newLab();const SESV=2;
// factor de fricción: 64/Re en régimen laminar, Blasius en el turbulento y un paso gradual entre los dos
const fric=Re=>{const l=64/Math.max(Re,1),t=.316/Math.pow(Math.max(Re,1),.25),k=sst(2100,4000,Re);return (l*(1-k)+t*k)*(1+LAB.e)};
// velocidad en la tubería con el agua del depósito a la altura H: la carga se reparte entre la velocidad, la entrada (0,5), el codo (KE) y el rozamiento. LC: longitud de la salida; xT(i): tubería que queda después del tubo i
const KE=.5,LC=.110,xT=i=>LAB.L/1000*(1-i/5)+XE-X6+LC,LTT=()=>X1-X0+xT(0);function vel(H){const h=H-HS;if(h<=0)return 0;const D=LAB.D/1000,l=LTT();let a=0,b=3;for(let i=0;i<34;i++){const u=(a+b)/2;if(u*u/(2*G)*(1.5+KE+fric(u*D/NU)*l/D)>h)b=u;else a=u}return (a+b)/2}
const QD=u=>u*Math.PI*(LAB.D/2000)**2*1e6; // mL/s
// al abrir: el agua a 25 cm, con el grifo abierto lo justo para que el nivel no se mueva
const H00=.250,initState=()=>({y:H00,h:H00,V:0,t:0,st:0,rx:-20,q:4.2,m:0}); // nivel y nivel que se quiere (m), volumen del vaso (mL), cronómetro (s; st: 0 a cero, 1 recogiendo, 2 parado), regla y calibre (mm), qué se mide (0, el diámetro; 1, la distancia)
let S=initState();const D={t:0,z:VZ0,gr:0,d0:0,d1:0,in:false,u:0,n:[0,0,0],as:0,y:H00,ga:0,vc:0,gm:0};const GIR=15; // gm: el giro del mando del grifo (rad); GIR: lo que giraría con el caudal máximo // as: la tubería está parada para medir su boca; mientras, y y ga son el nivel y el grifo que se ven, y vc, de 0 a 1, cuánto se ha vaciado el cuello de la salida
const hcol=i=>{const D1=LAB.D/1000,Re=D.u*D1/NU,k=D.u*D.u/(2*G);const y=D.as?D.y:S.y;return (D.vc?y:Math.min(y,HS))+KE*k+fric(Re)*xT(i)*k/D1};
// Para medir la boca de la tubería hay que dejar de echar agua: el grifo se cierra y el depósito baja hasta la altura de la boca; entonces entra aire y el cuello se vacía. Al acabar, el depósito vuelve a llenarse, el agua pasa por encima del cuello (HCR) y todo queda como estaba. A cámara rápida (un segundo y medio), con la práctica parada mientras tanto
const HCR=.0560;
function para(dt){const v=CM.on&&S.m===0;if(!v&&!D.as)return false;if(!D.as){D.as=1;D.y=S.y;D.ga=D.gr;D.vc=0}const a=Math.max(.02,S.y-HS)/1.5*dt,ob=v?HS:D.vc>0?Math.max(S.y,HCR):S.y;D.ga+=cl((v?0:D.y<ob-1e-6?QMX:D.gr)-D.ga,-dt*900,dt*900);if(D.y>ob?!v||D.ga<20:D.ga>60)D.y+=cl(ob-D.y,-a,a);
 D.vc=v?D.y<=HS+1e-6?Math.min(1,D.vc+dt/.22):D.vc:D.y>=HCR-1e-6?Math.max(0,D.vc-dt/.18):D.vc;D.u=D.vc>0?0:vel(D.y);D.z+=cl((S.st===1?VZ1:VZ0)-D.z,-dt*.55,dt*.55);if(!v&&!D.vc&&Math.abs(D.y-S.y)<1e-6&&Math.abs(D.ga-D.gr)<1)D.as=0;D.t+=dt;wSync(dt);return true}
// el cronómetro: MARCHA/PARO recoge el agua, como el botón; con PARCIAL/A CERO, parado, vuelve a cero
const CR=cronoP(STW,{pos:V3(.060,.015,.120),run:()=>S.st===1,marcha:()=>recoger(),cero(){S.t=0}});
function paso(dt){if(dt<=0)return true;const cr=CR.paso(dt);CM.paso(dt);if(para(dt))return cr||!(CM.dentro()&&D.vc>=1&&D.z===VZ0);const n=Math.max(1,Math.ceil(dt/.03)),h=dt/n;
 for(let i=0;i<n;i++){D.u=vel(S.y);const Q=QD(D.u);const gq=cl(Q+(S.h-S.y)*A2*1e6/.45,0,QMX);D.gr+=cl(gq-D.gr,-h*420,h*420);S.y=cl(S.y+(D.gr-Q)*1e-6/A2*h,0,HMX+.002);
  if(S.st===1){S.t+=h;if(D.d0>0)D.d0-=h;else{D.in=true;S.V=Math.min(VMX,S.V+Q*h)}}else if(D.in){D.d1-=h;if(D.d1<=0)D.in=false;else S.V=Math.min(VMX,S.V+Q*h)}
  D.z+=cl((S.st===1?VZ1:VZ0)-D.z,-h*.55,h*.55)}
 D.t+=dt;wSync(dt);return true}
function wSync(dt=0){const t=D.t%1000,Q=QD(D.u),k=Math.min(1,D.u/1.4);const y=D.as?D.y:S.y,gr=D.as?D.ga:D.gr;LIQ.u.uHl.value=YA+y;CAU.upd(YA+y);NEC.pon(D.vc,y);LIQ.u.uRp.value.set(.0012*Math.min(1,gr/50),t*26,HX-TX,HZ);CHR.set(CR.txt);VA.set(S.V);
 if(VAS.position.z!==D.z)VAS.position.set(XC,YS+.0006,D.z);D.gm+=cl((D.as?gr/QMX*GIR:angH(S.h))-D.gm,-dt*7,dt*7);GR.M.rotation.y=D.gm;
 // las columnas tiemblan un poco: el agua va en régimen turbulento
 const Re=D.u*LAB.D/1000/NU,kc=sst(2050,2500,Re)*(1-sst(3500,4200,Re)),ds=.0011*kc*(Math.sin(t*2.3)*Math.sin(t*.71+1)+.6*Math.sin(t*3.9+2)); // entre los dos regímenes, el flujo no es estacionario y las columnas oscilan más
 for(let i=0;i<6;i++){const h=Math.max(.0006,hcol(i)+ds*(1-i*.17)+.00035*k*(Math.sin(t*5.1+i*1.7)+.7*Math.sin(t*8.7+i*2.9)));D.n[i]=h;uNV.value[i]=h*1000;COL[i].c.scale.y=Math.max(.0006,h-.0040);COL[i].m.position.y=YA+h;COL[i].c.position.x=COL[i].m.position.x=COL[i].x}
 const inV=D.z<.02,ys=YS+.0006+VA.y(S.V),ye=inV?ys:FRG.y,v0=Math.max(D.u,.15),hf=YC-ye;JO.visible=Q>.4;if(JO.visible){const u=JO.u;u.uP0.value.set(XC,YC+.0005,0);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*Math.max(.002,hf)))/G;u.uTt.value=t;u.uR.value=Math.sqrt(Q*1e-6/v0/Math.PI)}
 VA.W.u.uRp.value.set(inV&&Q>1?.0016:.0006*Math.exp(-3*Math.max(0,D.z)/VZ0),t*28,0,0);FRG.P.u.uTt.value=t;
 // el vaso lleno rebosa por el pico
 D.re=inV&&S.V>=VMX-1e-6&&Q>.4?Q:0;{const z=D.z,h=VAP.p.y-FRG.y;VAP.p.z=z;VAP.set(D.re,[-.16,-.10,0],h,dt,t);if(VAP.q>0&&inV)FRG.P.u.uIm.value.set(VAP.x,z,VAP.jet?.45:.2*Math.max(0,1-VAP.A.f*2.2));else FRG.P.u.uIm.value.set(XC,0,inV?.0:.45*k+.15)}
 JI.visible=gr>.3;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YA+y)),v=.25+.4*gr/QMX;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v,0);u.uLt.value=(-v+Math.sqrt(v*v+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*Math.min(1,.45+gr/60)}
 if(AUGON)augStep(dt)}
const sig=()=>{mcSync();invalidate()};
// el grifo se regula solo: se abre o se cierra hasta que el nivel llega a la altura elegida, y entonces lo mantiene. Su mando se ve en la posición de ese nivel, la del caudal que repone lo que sale: más abierto, más alto. Por eso girándolo se elige el nivel. angH: esa posición (rad); nivA: el nivel de una posición
function angH(h){return QD(vel(h))/QMX*GIR}
function nivA(t){let a=HMN,b=HMX;for(let i=0;i<24;i++){const m=(a+b)/2;angH(m)<t?a=m:b=m}return (a+b)/2}
function setH(v){v=cl(Math.round(v*1000)/1000,HMN,HMX);if(v===S.h)return;S.h=v;sig()}
// «Recoger agua»: el vaso, vacío, pasa bajo la salida y el cronómetro se pone en marcha a la vez, con el pequeño desfase de hacerlo a mano
function recoger(){if((D.as||CM.on)&&S.st!==1)return;CR.libre();if(S.st===1){S.st=2;D.d1=.06+.14*rnd()}else{S.st=1;S.t=0;S.V=0;D.in=false;D.d0=.06+.14*rnd()}sig()}
function applyState(){D.gm=angH(S.h);D.u=vel(S.y);D.gr=QD(D.u);D.z=S.st===1?VZ1:VZ0;VAS.position.z=9;VAP.fin();D.as=D.vc=0;RGG.scale.x=400/LAB.L;CM.sync();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>6.8&&x.D<7.2&&x.L>396&&x.L<404&&Math.abs(x.e)<.03))return;LAB={D:+x.D,L:+x.L,e:+x.e};S={y:f('h',HMN,HMX,H00),h:f('h',HMN,HMX,H00),V:f('V',0,VMX),t:f('t',0,1e5),st:s.st?2:0,rx:f('rx',-40,40,-20),q:f('q',.5,LAB.D,4.2),m:s.m===1?1:0};if(!S.st)S.t=S.V=0}

/* ================= el diámetro interior, con el calibre, y la distancia entre los tubos, con la regla ================= */
// El diámetro se mide en la boca de la salida, con las orejas del calibre metidas desde abajo. La regla se acerca a los seis tubos; su escala (RGG.scale.x) lleva la pequeña diferencia de esa distancia de un montaje a otro
const KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,AN=()=>CAM.aspect>1,YRG=YA+.044,CM=calAqui({esp:.12,open(){if(S.m===0&&S.st===1)recoger()},ir(){if(S.m===0&&S.st===1)recoger()},listo:i=>i===1||D.as&&D.vc>=1&&D.ga<1,P:[
 {in:1,q0:4,a:2.5,b:11,sal:V3(0,-.030,.045),lo:()=>LAB.D,m:()=>MX(XC-LAB.D/2000,YC-.0285,-.0015),v:()=>AN()?[V3(XC+.008,YC+.006,0),Math.max(.205,.165/KV()),-.06,.07]:[V3(XC+.022,YC-.028,0),.108/KV(),-.06,.07]},
 {rg:{g:RGG,rest:()=>RRE,k:'reg'},sal:V3(0,.0,.05),m:()=>MX(X1+mm(S.rx),YRG,.0078),v:()=>AN()?[V3(BX-.030,YA+.050,0),Math.max(.58,.520/KV()),-.05,.13]:[V3(BX,YA+.075,0),.450/KV(),-.05,.13],
  sl:{l:()=>'Regla',n:'Posición de la regla',a:-40,b:40,s:.1,f:.1,g:()=>S.rx,w:setR},ex:[0,1].map(i=>({t:i?'Tubo 6 (cm)':'Tubo 1 (cm)',c:()=>V3(i?X6:X1,YRG-.0062,.0078),ancho:.0285,near:.02,far:.024}))}]});
function setR(v){v=cl(v,-40,40);if(v===S.rx)return;S.rx=v;CM.sync();sig()}
const medir=i=>CM.ir(i);

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.12,.26],T:[-.30,.30],P:[-.12,.22]};
function layout(){}
const KEYS={gri:{grab:(h,e)=>agarra({k:'gri',c:()=>GR.M.localToWorld(V3(0,.032,0)),n:()=>V3(0,1,0).transformDirection(GR.M.matrixWorld),R:.022,g:()=>angH(S.h),s:t=>{setH(nivA(t));if(!D.as)D.gm=angH(S.h)},a0:angH(HMN),a1:angH(HMX)})(h,e),mar:1,dcl:0,dbl:()=>[V3(GX+.004,.265,GZ+.02),TALL?.50:.40,-.35,.30]},vas:{tap:recoger,des:1,dbl:()=>[V3(XC,-.02,D.z),.42,-.10,.60]},...CR.keys(()=>[V3(.060,.015,.120),.26,.05,.95]),...CM.keys,dep:{dbl:()=>[V3(TX,YA+S.y,.03),.34,-.12,.16]},tba:{dbl:()=>{const c=PIN.el.classList.contains('col'),w=c?.60:.50;return [V3(BX-(c?.075*w:0),YA+.16,0),w/KV(),0,.06]}}};
tag(GR.K,'gri');tag(DEP,'dep');tag(RGL,'reg');tag(TBA,'tba');zonaV(SC,'dep',RO,YF,YT,TX);
const HLG={gri:[GR.K],vas:[VA.g.children.find(q=>q.isMesh)]};HLG.vas=[];

/* ================= las dos columnas y el vaso, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=l=>{const d=document.createElement('div');d.className='rz';d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El agua del primer tubo, junto a su escala'),RZ2=rz('El agua del último tubo, junto a su escala'),RZ3=rz('El agua del vaso, de cerca'),PIN=mkPin('pinL','','Las dos columnas, el vaso y el cronómetro, de cerca',{cls:'lect fix',draw(br){const o={near:.03,far:.03,e:['y',YA]};AG.visible=false;
 drawOrtho(rectIn(RZ1,br),V3(X1-.0085,YA+Math.max(.012,hcol(0)),0),FZ,UPY,.033,o);drawOrtho(rectIn(RZ2,br),V3(X6+.0085,YA+Math.max(.012,hcol(5)),0),FZ,UPY,.033,o);
 TBA.g.visible=false;drawOrtho(rectIn(RZ3,br),V3(VAS.position.x,VAS.position.y+VA.y(cl(S.V,130,1010)),VAS.position.z),FZ,UPY,.066,{near:.060,far:.055,e:['y',VAS.position.y+VA.y(0),VA.u*.020]});TBA.g.visible=true;AG.visible=AUGON}});
PIN.el.append(fig('<i>h</i><sub>1</sub> (cm)',RZ1),fig('<i>h</i><sub>2</sub> (cm)',RZ2),fig('Vaso (mL)',RZ3),fig('Cronómetro',CHR.dom()));
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= en qué se va la energía del agua (vista añadida: en el laboratorio no se ve) ================= */
// Línea naranja: une lo que subiría el agua en cada punto de la tubería (la presión). Línea azul: esa altura más u²/2g, la energía total por unidad de peso. Lo que baja la azul entre dos puntos es la pérdida de carga. Los puntos del agua se mueven con su velocidad
// Desde detrás del tablero, que es opaco, no se ve nada de esto
const AG=new THREE.Group();AG.visible=false;SC.add(AG);const nf=q=>{q.userData.noFit=true;q.frustumCulled=false;const o=q.material.opacity;q.onBeforeRender=(r,s,c)=>{q.material.opacity=c.position.z>-.006?o:0};return q},LN=(c,r,p)=>nf(wetMesh(AG,new THREE.CylinderGeometry(1,1,1,10,1).rotateZ(Math.PI/2),new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:p}),9)),
 LP=LN('#f0781c',1,.95),LE=LN('#1f6fd0',1,.95),L0=LN('#1f6fd0',1,.40),DOT=[],put=(q,a,b,r)=>{const d=b.clone().sub(a),l=d.length();q.position.copy(a).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(V3(1,0,0),d.divideScalar(l));q.scale.set(l,r,r)};
{const sp=new THREE.SphereGeometry(.0016,10,8),m=new THREE.MeshBasicMaterial({color:lin('#ffffff'),toneMapped:false,depthTest:false,transparent:true,opacity:.9});for(let i=0;i<16;i++){const q=nf(wetMesh(AG,sp,m,8));DOT.push(q)}}
const XD=TX+RO+.017; // los puntos, a partir del racor, que es opaco
function augStep(dt=0){const k=D.u*D.u/(2*G),D1=LAB.D/1000,h0=HS+KE*k+fric(D.u*D1/NU)*LTT()*k/D1,h9=HS+KE*k+fric(D.u*D1/NU)*(XE-X6+LC)*k/D1,z=.0045,p=(x,y)=>V3(x,YA+Math.max(0,y),z);put(LP,p(X0,h0),p(X6,h9),.0009);put(LE,p(X0,h0+k),p(X6,h9+k),.0009);put(L0,p(TX,S.y),p(XE,S.y),.0005);D.ph=((D.ph||0)+D.u*.12*dt)%(1/16*(XE-XD));DOT.forEach((q,i)=>q.position.set(XD+i/16*(XE-XD)+D.ph,YA,0))}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const R0=mcTabs([[0,'Diámetro, <i>D</i>'],[1,'Distancia, <i>L</i>']],()=>S.m,medir,'Qué se mide');
mcSl(()=>CM.on?CM.sl():{l:()=>'Nivel',n:'Nivel del agua en el depósito',a:HMN*100,b:HMX*100,s:.5,f:.1,g:()=>S.h*100,w:v=>setH(v/100),hl:'gri'});
const R1=mcActs([{go:true,h:()=>S.st===1?IS+'<span>Parar</span>':IP+'<span>Recoger agua</span>',on:recoger}]);
mcActs([{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>D</i> y <i>L</i></span>',on:()=>CM.on?CM.hide():CM.show()}]);
MC.push(()=>{const o=CM.on;if(R0._o===o)return;R0._o=o;R0.style.display=o?'':'none';R1.style.display=o?'none':''});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,VAP,D,CM,CMV,HS,RGG,X1,X6,setR,setH,medir,recoger,vel,fric,QD,hcol,wSync,VA,VAS};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({vas:1,chr:1});
