
/* ================= estado y física ================= */
const G=9.8,NU=1.002e-6,HMN=.045,HMX=.440,VMX=(.1420-.0022)*1000/VA.u,A2=Math.PI*RI*RI,QMX=160; // viscosidad cinemática a 20 °C; altura máxima (m); sección del depósito; caudal máximo del grifo (mL/s); lo que cabe en el vaso antes de rebosar por el pico (mL)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro interior (mm), distancia entre el primer tubo y el último (mm) y una pequeña desviación del factor de fricción
function newLab(){return {D:7+(rnd()-.5)*.16,L:400+(rnd()-.5)*2.4,e:(rnd()-.5)*.03}}
let LAB=newLab();const SESV=1;
// factor de fricción: 64/Re en régimen laminar, Blasius en el turbulento y un paso gradual entre los dos
const fric=Re=>{const l=64/Math.max(Re,1),t=.316/Math.pow(Math.max(Re,1),.25),k=sst(2100,4000,Re);return (l*(1-k)+t*k)*(1+LAB.e)};
// velocidad en la tubería con el agua del depósito a la altura H: la carga se reparte entre la velocidad, la entrada (0,5), el codo (KE) y el rozamiento. LC: longitud de la salida; xT(i): tubería que queda después del tubo i
const KE=.5,LC=.110,xT=i=>LAB.L/1000*(1-i/5)+XE-X6+LC,LTT=()=>X1-X0+xT(0);function vel(H){const h=H-HS;if(h<=0)return 0;const D=LAB.D/1000,l=LTT();let a=0,b=3;for(let i=0;i<34;i++){const u=(a+b)/2;if(u*u/(2*G)*(1.5+KE+fric(u*D/NU)*l/D)>h)b=u;else a=u}return (a+b)/2}
const QD=u=>u*Math.PI*(LAB.D/2000)**2*1e6; // mL/s
// al abrir: el agua a 25 cm, con el grifo abierto lo justo para que el nivel no se mueva
const H00=.250,initState=()=>({y:H00,h:H00,V:0,t:0,st:0,rx:-20,q:4.2,md:'D'}); // nivel y nivel que se quiere (m), volumen del vaso (mL), cronómetro (s; st: 0 a cero, 1 recogiendo, 2 parado), regla y calibre (mm), qué se mide
let S=initState();const D={t:0,z:VZ0,gr:0,d0:0,d1:0,in:false,u:0,n:[0,0,0]};
const hcol=i=>{const D1=LAB.D/1000,Re=D.u*D1/NU,k=D.u*D.u/(2*G);return Math.min(S.y,HS)+KE*k+fric(Re)*xT(i)*k/D1};
function paso(dt){if(dt<=0)return true;const n=Math.max(1,Math.ceil(dt/.03)),h=dt/n;
 for(let i=0;i<n;i++){D.u=vel(S.y);const Q=QD(D.u);const gq=cl(Q+(S.h-S.y)*A2*1e6/.45,0,QMX);D.gr+=cl(gq-D.gr,-h*420,h*420);S.y=cl(S.y+(D.gr-Q)*1e-6/A2*h,0,HMX+.002);
  if(S.st===1){S.t+=h;if(D.d0>0)D.d0-=h;else{D.in=true;S.V=Math.min(VMX,S.V+Q*h)}}else if(D.in){D.d1-=h;if(D.d1<=0)D.in=false;else S.V=Math.min(VMX,S.V+Q*h)}
  D.z+=cl((S.st===1?VZ1:VZ0)-D.z,-h*.55,h*.55)}
 D.t+=dt;wSync(dt);return true}
function wSync(dt=0){const t=D.t%1000,Q=QD(D.u),k=Math.min(1,D.u/1.4);LIQ.u.uHl.value=YA+S.y;CAU.upd(YA+S.y);LIQ.u.uRp.value.set(.0012*Math.min(1,D.gr/50),t*26,HX-TX,HZ);CHR.set(chrTxt(S.t));VA.set(S.V);
 if(VAS.position.z!==D.z)VAS.position.set(XC,YS+.0006,D.z);GR.M.rotation.y=-D.gr/QMX*6.5;
 // las columnas tiemblan un poco: el agua va en régimen turbulento
 const Re=D.u*LAB.D/1000/NU,kc=sst(2050,2500,Re)*(1-sst(3500,4200,Re)),ds=.0011*kc*(Math.sin(t*2.3)*Math.sin(t*.71+1)+.6*Math.sin(t*3.9+2)); // entre los dos regímenes, el flujo no es estacionario y las columnas oscilan más
 for(let i=0;i<6;i++){const h=Math.max(.0006,hcol(i)+ds*(1-i*.17)+.00035*k*(Math.sin(t*5.1+i*1.7)+.7*Math.sin(t*8.7+i*2.9)));D.n[i]=h;COL[i].c.scale.y=Math.max(.0006,h-.0040);COL[i].m.position.y=YA+h;COL[i].c.position.x=COL[i].m.position.x=COL[i].x}
 const inV=D.z<.02,ys=YS+.0006+VA.y(S.V),ye=inV?ys:FRG.y,v0=Math.max(D.u,.15),hf=YC-ye;JO.visible=Q>.4;if(JO.visible){const u=JO.u;u.uP0.value.set(XC,YC+.0005,0);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*Math.max(.002,hf)))/G;u.uTt.value=t;u.uR.value=Math.sqrt(Q*1e-6/v0/Math.PI)}
 VA.W.u.uRp.value.set(inV&&Q>1?.0016:.0006*Math.exp(-3*Math.max(0,D.z)/VZ0),t*28,0,0);FRG.P.u.uTt.value=t;
 // el vaso lleno rebosa por el pico
 D.re=inV&&S.V>=VMX-1e-6&&Q>.4?Q:0;{const z=D.z,h=VAP.p.y-FRG.y;VAP.p.z=z;VAP.set(D.re,[-.16,-.10,0],h,dt,t);if(VAP.q>0&&inV)FRG.P.u.uIm.value.set(VAP.x,z,VAP.jet?.45:.2*Math.max(0,1-VAP.A.f*2.2));else FRG.P.u.uIm.value.set(XC,0,inV?.0:.45*k+.15)}
 JI.visible=D.gr>.3;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YA+S.y)),v=.25+.4*D.gr/QMX;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v,0);u.uLt.value=(-v+Math.sqrt(v*v+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*Math.min(1,.45+D.gr/60)}
 if(AUGON)augStep(dt)}
const sig=()=>{mcSync();invalidate()};
// el grifo se regula solo: se abre o se cierra hasta que el nivel llega a la altura elegida, y entonces lo mantiene
function setH(v){v=cl(Math.round(v*1000)/1000,HMN,HMX);if(v===S.h)return;S.h=v;sig()}
// «Recoger agua»: el vaso, vacío, pasa bajo la salida y el cronómetro se pone en marcha a la vez, con el pequeño desfase de hacerlo a mano
function recoger(){if(S.st===1){S.st=2;D.d1=.06+.14*rnd()}else{S.st=1;S.t=0;S.V=0;D.in=false;D.d0=.06+.14*rnd()}sig()}
function applyState(){D.u=vel(S.y);D.gr=QD(D.u);D.z=S.st===1?VZ1:VZ0;VAS.position.z=9;VAP.fin();calUb();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>6.8&&x.D<7.2&&x.L>396&&x.L<404&&Math.abs(x.e)<.03))return;LAB={D:+x.D,L:+x.L,e:+x.e};S={y:f('h',HMN,HMX,H00),h:f('h',HMN,HMX,H00),V:f('V',0,VMX),t:f('t',0,1e5),st:s.st?2:0,rx:f('rx',-40,40),q:f('q',.5,LAB.D),md:s.md==='L'?'L':'D'};if(!S.st)S.t=S.V=0}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.12,.26],T:[-.30,.30],P:[-.12,.22]};
function layout(){}
const KEYS={gri:{grab(h,e){const x0=e.clientX,y0=e.clientY,g0=S.h;return {move(q){setH(g0+((q.clientX-x0)-(q.clientY-y0))*.0010)}}},dbl:()=>[V3(GX,.26,GZ+.02),.36,-.2,.35]},vas:{tap:recoger,des:1,dbl:()=>[V3(XC,-.02,D.z),.42,-.10,.60]},chr:{dbl:()=>[V3(.060,.015,.120),.26,.05,.95]},cal:{tap(){MED.show()},dbl:false},dep:{dbl:()=>[V3(TX,YA+S.y,.03),.34,-.12,.16]},tba:{dbl:()=>[V3(BX,YA+.16,0),.62,0,.06]}};
tag(GR.K,'gri');tag(DEP,'dep');tag(TBA,'tba');zonaV(SC,'dep',RO,YF,YT,TX);
const HLG={gri:[GR.K],vas:[VA.g.children.find(q=>q.isMesh)]};HLG.vas=[];

/* ================= las dos columnas y el vaso, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=l=>{const d=document.createElement('div');d.className='rz';d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El agua del primer tubo, junto a su escala'),RZ2=rz('El agua del último tubo, junto a su escala'),RZ3=rz('El agua del vaso, de cerca'),PIN=mkPin('pinL','','Las dos columnas, el vaso y el cronómetro, de cerca',{cls:'lect fix',draw(br){const o={near:.03,far:.03,e:['y',YA]};AG.visible=false;
 drawOrtho(rectIn(RZ1,br),V3(X1-.0085,YA+Math.max(.012,hcol(0)),0),FZ,UPY,.033,o);drawOrtho(rectIn(RZ2,br),V3(X6+.0085,YA+Math.max(.012,hcol(5)),0),FZ,UPY,.033,o);
 TBA.g.visible=false;drawOrtho(rectIn(RZ3,br),V3(VAS.position.x,VAS.position.y+VA.y(cl(S.V,130,1010)),VAS.position.z),FZ,UPY,.066,{near:.060,far:.055,e:['y',VAS.position.y+VA.y(0),VA.u*.020]});TBA.g.visible=true;AG.visible=AUGON}});
PIN.el.append(fig('<i>h</i><sub>1</sub> (cm)',RZ1),fig('<i>h</i><sub>2</sub> (cm)',RZ2),fig('Vaso (mL)',RZ3),fig('Cronómetro',CHR.dom()));

/* ================= ventana de medida: el diámetro, con el calibre, y la distancia entre tubos, con una regla ================= */
const CAL_d=new THREE.Group();SC.add(CAL_d);const YJ=31.2;
function calUb(){const on=typeof MED!=='undefined'&&MED.on&&S.md==='D',par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:24);CAL_d.position.set(-mm(LAB.D/2),2.2-mm(YJ),.0008)}
function setQ(v){v=cl(v,.5,LAB.D);if(v===S.q)return;S.q=v;calUb();sig()}
const rgl=v=>{for(const q of RGL.casters)q.layers.mask=v?1:0};rgl(false);
const mv=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),2.2+mm(cy),0),FZ,UPY,mm(sx),{near:.05,far:.06,mk:9}),ml=(q,cx,cy,sx)=>drawOrtho(q,V3(X1+mm(cx),YA+mm(cy),0),FZ,UPY,mm(sx),{near:.05,far:.0135});
var MED=ventana({title:'La tubería',cls:'dw',html:'<div class="zg za"><div class="zi" role="img" aria-label="La boca de la tubería, suelta, con el calibre"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>'+
 '<div class="zg zb"><div class="zi" role="img" aria-label="La tubería con una regla apoyada en los tubos"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption>El primer tubo y el último, ampliados</figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure></div>',
 open(){cpt();calUb();V.home();VL.home()},close(){calUb()},resize(){V.clamp();VL.clamp()},
 draw(br){AG.visible=false;if(S.md==='D'){CALU.uFr.value=1;const g=V.geo(),vz=$('.za .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-LAB.D/2+r.x,Y=-YJ+r.y;mv(rectIn($('.za .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*r.sx,Y-(vz._py||0)*r.sy,r.sx/z);const [a,b]=V.px(X-r.sx/2,Y+r.sy/2);$('.za .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(r.sx*g.k).toFixed(1)+'px;height:'+(r.sy*g.k).toFixed(1)+'px';CALU.uFr.value=0;AG.visible=AUGON;return}
  rgl(true);RGG.position.set(X1+mm(S.rx),YA+.044,.0075);const sc=LAB.L/400;for(const q of TUB.children)if(q.geometry.type==='CylinderGeometry'){}TUB.scale.x=sc;TUB.position.x=X1*(1-sc);SC.updateMatrixWorld(true);const g=VL.geo(),mk=MED.el.querySelectorAll('.zb .mk');ml(rectIn($('.zb .zi'),br),VL.cx,VL.cy,g.sx);
  [['.v1',0],['.v2',LAB.L]].forEach(([k,x],i)=>{const el=$('.zb '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(20,22*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,cy=44-7;ml(q,x+(el._px||0)*sx,cy-(el._py||0)*sy,sx/z);const [a,b]=VL.px(x-sx/2,cy+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});
  AG.visible=AUGON;rgl(false);RGG.position.set(-.3,1.7,0);TUB.scale.x=1;TUB.position.x=0;SC.updateMatrixWorld(true)}});
const V=visor($('.za .zi'),{w:82,h:76,cx:12,cy:-17,lim:[-60,110,-80,40],zm:10,hit(m,tol,t){const u=m[0]+LAB.D/2,v=m[1]+YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-40,-8)||b(s-6,s,19,34)||t&&b(s-8,s+40,-45,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
const VL=visor($('.zb .zi'),{w:450,h:80,cx:200,cy:32,lim:[-60,500,-40,130],zm:20,hit(m,tol,t){const x=S.rx;if(m[1]<44+tol&&m[1]>18-tol*3&&m[0]>x-8-tol&&m[0]<x+506+tol){const o=x-m[0];return {cur:'ew-resize',move(q){setR(q[0]+o)}}}return null}});
for(const k of['.za .vnz','.v1','.v2'])zoomable($('.dw '+k),invalidate);
function setR(v){v=cl(v,-40,40);if(v===S.rx)return;S.rx=v;sig()}
const cpt=()=>MED.el.classList.toggle('w2',S.md==='L');
function medir(k){S.md=k;cpt();calUb();if(k==='D')V.home();else VL.home();sig()}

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
const R0=mcTabs([['D','Diámetro, <i>D</i>'],['L','Distancia, <i>L</i>']],()=>S.md,medir,'Qué se mide');
mcSl(()=>MED.on?S.md==='L'?{l:()=>'Regla',n:'Posición de la regla',a:-40,b:40,s:.1,f:.1,g:()=>S.rx,w:setR}:{l:()=>'Abertura',n:'Abertura del calibre',a:0,b:11,s:.05,f:.05,g:()=>S.q,w:setQ}:{l:()=>'Nivel',n:'Nivel del agua en el depósito',a:HMN*100,b:HMX*100,s:.5,f:.1,g:()=>S.h*100,w:v=>setH(v/100),hl:'gri'});
const R1=mcActs([{go:true,h:()=>S.st===1?IS+'<span>Parar</span>':IP+'<span>Recoger agua</span>',on:recoger}]);
mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>D</i> y <i>L</i></span>',on:()=>MED.on?MED.hide():MED.show()}]);
MC.push(()=>{const o=MED.on;if(R0._o===o)return;R0._o=o;R0.style.display=o?'':'none';R1.style.display=o?'none':''});
const API={VAP,D,MED,V,VL,setR,setQ,setH,medir,recoger,vel,fric,QD,hcol,wSync,VA,VAS};
