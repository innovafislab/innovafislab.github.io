/* ================= estado y física ================= */
const GR=9.80,DFI=15*DEG,TAU=2*Math.PI,FMN=45,FMX=230;
// las pesas: el portapesas y cada pesa, de 1 g, con su pequeña diferencia
const LAB=(()=>{const r=COD.r('pesas'),g=()=>.001*(1+(r()+r()+r()-1.5)*.0066);return {c:COD.c||'',p:Array.from({length:10},g)}})(),SESV=1;
// g: canal del hilo (0 pequeño, 1 mediano, 2 grande); n: pesas de 1 g sobre el portapesas; f: ángulo de la puerta (grados); t, d: lo que marcan el cronómetro y el contador (s)
const initState=()=>({g:2,n:9,f:90,t:0,d:0,q:104});let S=initState();
// e: 0, retenido; 1, girando; 2, parado contra el pasador tras una vuelta entera; 3, enrollando. th: ángulo girado; T: tiempo desde que se suelta
const D={e:0,th:0,T:0,w:0,a:0,pin:0,emb:0,ct:0,yt:GY[2],g:2,rb:0,ti:0,t1:0,mv:false};
const masa=n=>{let m=0;for(let i=0;i<=n;i++)m+=LAB.p[i];return m},acel=()=>{const r=RG[S.g],m=masa(S.n);return m*GR*r/(HP.I+m*r*r)},gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(6.2831853*rnd());
// el contador de la puerta, que la práctica usa en «un impulso», y el cronómetro
const GA=contador('pf',1),CR=cronoV(CRO,'cr',()=>D.e===1?[D.ct,!D.c2]:[S.t,false]);
function suelta(){CR.libre();GA.cero();D.e=1;D.T=0;D.th=0;D.w=0;D.a=acel();D.pin=1;D.rb=0;D.c1=D.c2=false;D.k0=cl(gau()*.026,-.07,.07);D.k1=cl(gau()*.026,-.07,.07);S.t=0;S.d=0;D.ct=0;SNM.toma('pestillo',.17,{r:.92});sig()}
function soltar(){SNM.abre();if(D.e===3){D.rb=1;return}if(D.th>1e-3||D.e){enrolla(1);return}suelta()}
// recoge el hilo: el plato vuelve atrás hasta el pasador; k: después, se suelta
function enrolla(k){D.e=3;D.rb=k;D.T=0;D.t0=D.th;D.Tr=.42+D.th/TAU*1.05;D.ti=0;sig()}
function paso(dt){if(dt<=0)return true;let mv=false;D.mv=false;if(TEC.paso(dt))mv=true;if(GA.paso(dt))mv=true;if(CR.paso(dt))mv=true;
 const dy=GY[S.g]-D.yt;if(dy){D.yt+=cl(dy,-dt*.030,dt*.030);mv=true}
 if(D.e===1){const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n&&D.e===1;i++){D.T+=h;const f0=S.f*DEG-DFI/2,f1=f0+DFI;
   if(!D.rt){D.th=.5*D.a*D.T*D.T;D.w=D.a*D.T;if(!D.c1&&D.th>=f0){D.c1=true;D.t1=Math.sqrt(2*f0/D.a);GA.corta()}if(!D.c2&&D.th>=f1){D.c2=true;const q=Math.sqrt(2*f1/D.a);S.t=Math.max(.01,Math.floor((D.t1+D.k1-D.k0)*100+.5)/100);S.d=Math.max(.001,Math.round((q-D.t1+gau()*.0004)*1000)/1000);GA.abre();if(GA.bien)GA.fin(S.d)}
     if(D.th>=TAU){D.th=TAU;D.w=-.30*D.w;D.rt=true;choque(Math.abs(D.w)/.6);D.vb=1}}
   else{D.w+=D.a*h;D.th+=D.w*h;if(D.th>=TAU){D.th=TAU;const w=D.w;D.w*=-.30;if(Math.abs(D.w)<.010){D.w=0;D.e=2;D.rt=false;D.vb=.3}else choque(w/2)}}
   if(D.th>19*DEG&&D.pin&&!D.rt){D.pin=0;SNM.toma('pestillo',.06,{r:1.25})}}
  D.ct=D.c2?S.t:D.c1?Math.max(0,D.t1+D.k1-D.k0):Math.max(0,D.T-D.k0);mv=true;D.mv=true}
 else if(D.e===3){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.th=D.t0*(1-ease(u));D.w=0;D.pin=D.th<46*DEG&&u<1&&D.t0>19*DEG?1:0;mv=true;D.mv=u<1;if(u>=1){D.th=0;D.pin=0;D.ti+=dt;if(!D.rb){D.e=0;sig()}else if(D.ti>.30)suelta()}}
 const pz=D.pin-(D.pz||0);if(Math.abs(pz)>1e-4){D.pz=(D.pz||0)+cl(pz,-dt*22,dt*22);mv=true}else D.pz=D.pin;
 if(D.vb>.004){D.vb*=Math.exp(-dt*9);D.vt=(D.vt||0)+dt;mv=true}else D.vb=0;
 wSync();return mv}
const choque=v=>{const k=cl(v,.15,1);SNM.toma('pestillo',.13*k,{r:.60,ag:2400})};
/* ================= todo en su sitio ================= */
const W1=V3(),W2=V3();
function wSync(){HILOS.pon();{const g=A0+D.th;ROT.rotation.y=-g;uGi.value.set(Math.cos(g),Math.sin(g))}DIS.p.position.y=-.0095*(D.pz||0);EMB.g.position.copy(EMB.o||(EMB.o=EMB.g.position.clone())).addScaledVector(EMB.d||(EMB.d=V3(0,1,0).applyQuaternion(EMB.g.quaternion)),-.0075*(D.pz||0));
 // dirección del hilo y altura de la polea, que siguen al canal elegido
 const u=(D.yt-GY[2])/(GY[0]-GY[2]),q=u<=.5?u*2:(u-.5)*2,g0=u<=.5?2:1,g1=u<=.5?1:0,r=RG[g0]+(RG[g1]-RG[g0])*q,be=QA+Math.asin(r/QD),yh=YD+D.yt,U=V3(Math.cos(be),0,Math.sin(be));POL.rotation.y=-be;POL.position.y=D.yt-GY[2];PLE.g.position.y=YD+GY[2]-PO.r;
 const quieto=D.yt===GY[S.g],s=RG[S.g]*D.th,q1=NVU-D.th/TAU,y1=yh-(quieto?.00105-.00060*q1:0);DEV.forEach((d,i)=>{const on=quieto&&i===S.g&&!(typeof MED!=='undefined'&&MED.on);d.m.visible=on;if(on){d.m.rotation.y=-(be-Math.PI/2-A0-NVU*TAU);d.m.geometry.setDrawRange(0,Math.ceil(q1/NVU*d.S)*36)}});
 const c=V3(XQ,0,ZP).addScaledVector(U,PO.v);W1.set(r*Math.sin(be),y1,-r*Math.cos(be));W2.set(c.x,yh+.0001,c.z);HL1.pon(W1,W2);PLE.set(-s);
 const px=c.x+U.x*PO.r,pz=c.z+U.z*PO.r,yp=yh-PO.r,L=.046+s+.0016*(D.vb||0)*Math.sin((D.vt||0)*70);PES.g.position.set(px,yp-L,pz);PES.g.rotation.y=-be+.4;HL2.pon(W1.set(px,yp-L-.0002,pz),W2.set(px,yp,pz));PES.set(S.n);
 const A=A0+S.f*DEG;if(D.fa!==A){D.fa=A;const p=pol(RH,A);PTA.position.set(p.x,YH,p.z);PTA.rotation.y=Math.PI-A;cables(A)}
 SNM.pon('giro',Math.round(cl(Math.abs(D.w)/3.2,0,1)*40)/40);CHR.set(CR.txt);LED.set(GA.txt);PV.modo(GA.e.m);if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(v,FMN,FMX);if(v===S.f)return;S.f=v;sig()}
function canal(i){if(MED.on){medC(i);return}if(i===S.g)return;S.g=i;if(D.th>1e-3||D.e)enrolla(0);D.mv=true;sig()}
function setN(v){v=Math.round(cl(v,0,9));if(v===S.n)return;S.n=v;if(D.e===1||D.e===3)enrolla(0);SNM.toma('pesa',.05,{r:1.5});sig()}
function applyState(){D.e=0;D.th=0;D.T=0;D.w=0;D.pin=D.pz=0;D.rt=false;D.yt=GY[S.g];D.fa=null;GA.nuevo();GA.fin(S.d);CR.libre();D.cr.h=0;wSync();calUb();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={g:Math.round(f('g',0,2,2)),n:Math.round(f('n',0,9,9)),f:f('f',FMN,FMX,90),t:f('t',0,99,0),d:f('d',0,9.99,0),q:f('q',30,112,104)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.08,.35],T:[.95,.42],P:[-.08,.35]};
function layout(){}
const KEYS={pf:{grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;let a=Math.atan2(p.z,p.x),f=S.f;return {move(){const q=planePt(n,h.point);if(!q)return;const b=Math.atan2(q.z,q.x),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f+=d/DEG;setF(f)},end(){}}},dbl:()=>[pol(RH+.02,A0+S.f*DEG,YH-.01),.42,Math.PI/2-(A0+S.f*DEG)+Math.PI-.75,.25]},
 pfr:{tap(){SNM.abre();SNM.tecla();TEC.toca(PV.t);GA.cero();if(D.e!==1)S.d=0;sig()},des:1,dbl:()=>KEYS.pf.dbl()},pfm:{tap(){SNM.abre();SNM.tecla(1.2);GA.modo((GA.e.m+1)%PV.n);if(GA.bien&&D.e!==1)GA.fin(S.d);sig()},des:1,dbl:()=>KEYS.pf.dbl()},cr0:{tap(){CR.toca(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){CR.toca(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){CR.toca(2)},des:1,dbl:()=>KEYS.chr.dbl()},
 pla:{tap(){},dbl:()=>[V3(0,YD,0),.46,-.12,.62]},eje:{dbl:()=>[V3(0,YD+.008,0),.24,-.12,.40]},dis:{tap:soltar,des:1,dbl:()=>[V3(XDS,YDS+.01,ZP),.30,-.30,.30]},pol:{dbl:()=>[V3(XQ+PO.v*Math.cos(BET(S.g)),YD-.03,ZP+PO.v*Math.sin(BET(S.g))),.30,-.35,.14]},pes:{tap(){setN(S.n<9?S.n+1:0)},dbl:()=>[PES.g.position.clone().add(V3(0,-.03,0)),.20,-.30,.20]},chr:{dbl:()=>[V3(.272,.01,.074),.24,0,.85]},cal:{tap(){MED.show()},dbl:false}};
tag(PFB,'pf');tag(DB,'pla');tag(MSK,'pla');for(const h of HU)tag(h,'eje');for(const h of PLT)tag(h,'pla');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(EMB.P,'dis');tag(PLE.B,'pol');tag(PLE.W,'pol');for(const b of[PES.B,...PES.P])tag(b,'pes');
{const q=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.052,12,1).translate(0,-.022,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'pes',pick:true,noFit:true,noFis:true};PES.g.add(q)}
const HLG={pf:[PFB],pes:[PES.B,...PES.P],eje:HU};
// la puerta da la vuelta por detrás del plato y las pesas bajan por delante de la mesa: el encuadre lo tiene en cuenta
DESK.more=()=>{const o=[];for(let f=FMN;f<=FMX;f+=22){const a=A0+f*DEG;o.push(pol(RB+.018,a,YH+.086),pol(RB+.036,a,0))}const p=PES.g.position;o.push(V3(p.x,-.118,p.z));return o};

/* ================= la escala, de cerca, y las pantallas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La escala del plato vista desde arriba; la línea roja marca el haz de la puerta','r1'),PIN=mkPin('pinL','','El ángulo de la puerta, el contador y el cronómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;HAZ.visible=true;const A=A0+S.f*DEG;drawOrtho(rectIn(RZ1,br),pol(.1768,A,YD),V3(0,-1,0),pol(-1,A),.0372,{near:.030,far:.026});HAZ.visible=false;AG.visible=AUGON}});
PIN.el.append(fig('Ángulo <i>φ</i> (°)',RZ1),fig('Contador Δ<i>t</i> (s)',LED.dom()),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= ventana de medida: el diámetro de cada canal, con el calibre ================= */
const CAL_d=new THREE.Group(),YJ=PATA-9;SC.add(CAL_d);const DCM=i=>2000*RG[i];
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:24);CAL_d.quaternion.setFromAxisAngle(V3(1,0,0),-Math.PI/2);CAL_d.position.set(-mm(DCM(S.g)/2),YD+GY[S.g]-.0014,-mm(YJ))}
function setQ(v){v=cl(v,DCM(S.g),112);if(v===S.q)return;S.q=v;calUb();sig()}
function medC(i){if(i===S.g)return;S.g=i;S.q=Math.min(112,DCM(i)+14);D.yt=GY[i];D.th=0;D.e=0;calUb();wSync();sig()}
const DWN=V3(0,-1,0),ATR=V3(0,0,-1),mv=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),YD+GY[S.g],-mm(cy)),DWN,ATR,mm(sx),{near:.012,far:.05});
var MED=ventana({title:'El diámetro del canal, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el canal entre sus patas"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){if(D.th>1e-3||D.e){D.e=0;D.th=0;D.pin=D.pz=0;D.rt=false}D.yt=GY[S.g];S.q=Math.min(112,DCM(S.g)+14);calUb();wSync();V.home();sig()},close(){calUb();wSync()},resize(){V.clamp()},
 draw(br){BAKE.mueve();AG.visible=false;CALU.uFr.value=1;HU.forEach((h,i)=>h.g.visible=i<=2-S.g);const hid=[HL1.m,HL2.m,PTA],vs=hid.map(o=>o.visible);hid.forEach(o=>o.visible=false);SC.updateMatrixWorld(true);const g=V.geo(),vz=$('.cw .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-DCM(S.g)/2+r.x,Y=YJ+r.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*r.sx,Y-(vz._py||0)*r.sy,r.sx/z);const [a,b]=V.px(X-r.sx/2,Y+r.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(r.sx*g.k).toFixed(1)+'px;height:'+(r.sy*g.k).toFixed(1)+'px';HU.forEach(h=>h.g.visible=true);hid.forEach((o,i)=>o.visible=vs[i]);CALU.uFr.value=0;AG.visible=AUGON;SC.updateMatrixWorld(true)}});
const V=visor($('.cw .zi'),{w:176,h:140,cx:24,cy:22,lim:[-80,190,-70,115],zm:14,hit(m,tol,t){const u=m[0]+DCM(S.g)/2,v=m[1]-YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-PATA,-8)||b(s-6,s,19,34)||t&&b(s-2,s+40,-PATA-5,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);

/* ================= los vectores (vista añadida: en el laboratorio no se ven) ================= */
// Naranja, la fuerza con que el hilo tira del canal; negra, el peso; azul, el momento de esa fuerza, que no cambia; verde, el momento angular, que crece mientras el plato gira. Los dos últimos van en el eje, hacia abajo
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=new THREE.Mesh(sh,mt),b=new THREE.Mesh(hd,mt);for(const q of[a,b]){q.renderOrder=40;q.frustumCulled=false;q.raycast=()=>{};g.add(q)}AG.add(g);return {g,a,b}}})();
const A_F=mkA('#f0781c'),A_P=mkA(dk()?'#e8edf2':'#1c2733'),A_M=mkA('#1f6fd0'),A_L=mkA('#1f9d55');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const m=masa(S.n),r=RG[S.g],a=D.e===1&&!D.rt?acel():0,F=m*(GR-a*r),be=BET(S.g),k=.80,U=V3(Math.cos(be),0,Math.sin(be));setArr(A_F,V3(r*Math.sin(be),YD+D.yt,-r*Math.cos(be)),U.multiplyScalar(F*k),.0014,.013);setArr(A_P,PES.g.position.clone().add(V3(0,-.034,0)),V3(0,-m*GR*k,0),.0014,.013);
 setArr(A_M,V3(0,YD+.019,0),V3(0,-F*r*16,0),.0017,.015);const c=V3(Math.cos(az),0,-Math.sin(az)).multiplyScalar(.012);setArr(A_L,V3(0,YD+.019,0).add(c),V3(0,-HP.I*Math.abs(D.w)*3.1,0),.0017,.015)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M7.500 1 V6.500 M12 4.200 A5.300 5.300 0 1 1 3 4.200" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>';
mcTabs([[0,'Pequeño'],[1,'Mediano'],[2,'Grande']],()=>S.g,i=>{if(!MED.on&&i!==S.g)HL.show('eje');canal(i)},'Canal del hilo');
mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre',a:28,b:112,s:.05,f:.05,g:()=>S.q,w:setQ}:{l:()=>'Puerta',n:'Posición de la puerta fotoeléctrica',a:FMN,b:FMX,s:.1,f:.5,g:()=>S.f,w:setF,hl:'pf'});
mcSl(()=>MED.on?null:{l:()=>'Pesas: '+S.n,n:'Pesas de un gramo en el portapesas',a:0,b:9,s:1,f:1,g:()=>S.n,w:setN,hl:'pes'});
mcActs([{go:true,h:()=>MED.on?IB+'<span>Ver el montaje</span>':IS+'<span>Soltar</span>',on(){if(MED.on)MED.hide();else{ayVe('dis.emb');soltar()}}},{h:()=>'<span>Medir canal</span>',on:()=>MED.show(),off:()=>MED.on}]);
SNM.voz('giro',vozSoplo(.8,1100));SNM.vol=1.7;SNM.ini();
//@@FILE ayu.js
const API={AYU,AYZ,GA,CR,PV,TEC,LUZ,CAL_T,CRO,D,MED,V,HP,RG,setF,setN,setQ,canal,soltar,enrolla,acel,masa,wSync,LED,SNM,medC,applyState};
LNG.mas({'Momento y momento angular':'Torque and angular momentum','momentos':'torques','Pequeño':'Small','Mediano':'Medium','Grande':'Large','Soltar':'Release','Medir canal':'Measure groove','Puerta':'Gate','Contador Δ':'Counter Δ','Ángulo':'Angle','El diámetro del canal, con el calibre':'Diameter of the groove, with the caliper','(s)':'(s)'});for(let i=0;i<10;i++)LNG.mas({['Pesas: '+i]:'Weights: '+i});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({pla:1,dis:1});
