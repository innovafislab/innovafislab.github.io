/* ================= estado y física ================= */
const GR=9.80,DFI=15*DEG,TAU=2*Math.PI,FMN=45,FMX=230;
// las pesas: el portapesas y cada pesa, de 1 g, con su pequeña diferencia
const LAB=(()=>{const r=COD.r('pesas'),g=()=>.001*(1+(r()+r()+r()-1.5)*.0066);return {c:COD.c||'',p:Array.from({length:10},g)}})(),SESV=1;
// En Física Aplicada, IOI (?lab=faioi), son tres prácticas con el mismo montaje, cada una con su ficha: van en tres partes, con sus pestañas. En Mecánica Clásica es una sola, sin partes. PAR(): 0, sin partes; 1, 2 o 3
const IOI=new URLSearchParams(location.search).get('lab')==='faioi',PAR=()=>IOI?S.p+1:0;
// p: parte (0, 1 o 2). g: canal del hilo (0 pequeño, 1 mediano, 2 grande); n: pesas de 1 g sobre el portapesas; f: ángulo de la puerta (grados); t, d: lo que marcan el cronómetro y el contador (s); q: abertura del calibre (mm). Lo que se mide con él (S.m, en medc.js) es el canal elegido
const conM=o=>Object.defineProperty(o,'m',{get(){return this.g},set(v){this.g=v}}),initState=()=>conM({p:0,g:2,n:9,f:90,t:0,d:0,q:104});let S=initState();
// e: 0, retenido; 1, girando; 2, parado contra el pasador tras una vuelta entera; 3, enrollando. th: ángulo girado; T: tiempo desde que se suelta; fh: el hilo, quitado para medir, de 0 a 1, con el portapesas en la mesa; go: soltar en cuanto esté puesto
const D={e:0,th:0,T:0,w:0,a:0,pin:0,emb:0,ct:0,yt:GY[2],g:2,rb:0,ti:0,t1:0,mv:false,fh:0,go:0};
const masa=n=>{let m=0;for(let i=0;i<=n;i++)m+=LAB.p[i];return m},acel=()=>{const r=RG[S.g],m=masa(S.n);return m*GR*r/(HP.I+m*r*r)},gau=()=>Math.sqrt(-2*Math.log(1-rnd()*.99999))*Math.cos(6.2831853*rnd());
// el contador de la puerta, que la práctica usa en «un impulso», y el cronómetro
const GA=contador('pf',1),CR=cronoV(CRO,'cr',()=>D.e===1?[D.ct,!D.c2]:[S.t,false]);
// El vaivén del portapesas (pende.js): al soltar el plato y mientras baja, con el golpe contra el pasador, al enrollar el hilo y al colgarlo. vaM: estaba quitado, en la mesa o en la balanza
const VAI=pende(()=>.076+RG[S.g]*D.th,{c:.7});let vaM=false;
function cuelga(dt){const m=D.fh>0||PSR.u>0;if(vaM&&!m)VAI.mece(.0011);vaM=m;if(m){VAI.quieto();return false}return VAI.paso(dt,D.e===1?.0005:0)}
function suelta(){VAI.mece(.0016);CR.libre();GA.cero();D.e=1;D.T=0;D.th=0;D.w=0;D.a=acel();D.pin=1;D.rb=0;D.c1=D.c2=false;D.k0=cl(gau()*.026,-.07,.07);D.k1=cl(gau()*.026,-.07,.07);S.t=0;S.d=0;D.ct=0;SNM.toma('boton',.090);sig()}
function soltar(){SNM.abre();if(D.fh>0||PSR.on||PSR.u>0){if(PSR.on)PSR.hide();D.go=1;sig();return}if(D.e===3){D.rb=1;return}if(D.th>1e-3||D.e){enrolla(1);return}suelta()}
// recoge el hilo: el plato vuelve atrás hasta el pasador; k: después, se suelta
function enrolla(k){VAI.mece(.0009);D.e=3;D.rb=k;D.T=0;D.t0=D.th;D.Tr=.42+D.th/TAU*1.05;D.ti=0;sig()}
function paso(dt){if(dt<=0)return true;let mv=false;D.mv=false;if(TEC.paso(dt))mv=true;if(GA.paso(dt))mv=true;if(CR.paso(dt))mv=true;if(CM.paso(dt))mv=true;if(PSR.paso(dt))mv=true;
 {const t=CM.on&&D.e===0&&D.th<1e-3&&!PSR.u?1:0;if(D.fh!==t){D.fh=cl(D.fh+(t?dt:-dt)/.60,0,1);mv=true;if(D.fh===(t?1:0))SNM.toma('pesa',.045,{r:1.5})}else if(D.go&&!t&&!CM.on&&!PSR.on&&!PSR.u){D.go=0;suelta();mv=true}}
 const dy=GY[S.g]-D.yt;if(dy){D.yt+=cl(dy,-dt*.030,dt*.030);mv=true}
 if(D.e===1){const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n&&D.e===1;i++){D.T+=h;const f0=S.f*DEG-DFI/2,f1=f0+DFI;
   if(!D.rt){D.th=.5*D.a*D.T*D.T;D.w=D.a*D.T;if(!D.c1&&D.th>=f0){D.c1=true;D.t1=Math.sqrt(2*f0/D.a);GA.corta()}if(!D.c2&&D.th>=f1){D.c2=true;const q=Math.sqrt(2*f1/D.a);S.t=Math.max(.01,Math.floor((D.t1+D.k1-D.k0)*100+.5)/100);S.d=Math.max(.001,Math.round((q-D.t1+gau()*.0004)*1000)/1000);GA.abre();if(GA.bien)GA.fin(S.d)}
     if(D.th>=TAU){D.th=TAU;D.w=-.30*D.w;D.rt=true;choque(Math.abs(D.w)/.6);D.vb=1}}
   else{D.w+=D.a*h;D.th+=D.w*h;if(D.th>=TAU){D.th=TAU;const w=D.w;D.w*=-.30;if(Math.abs(D.w)<.010){D.w=0;D.e=2;D.rt=false;D.vb=.3}else choque(w/2)}}
   if(D.th>19*DEG&&D.pin&&!D.rt){D.pin=0;SNM.toma('boton',.035,{r:1.15})}}
  D.ct=D.c2?S.t:D.c1?Math.max(0,D.t1+D.k1-D.k0):Math.max(0,D.T-D.k0);mv=true;D.mv=true}
 else if(D.e===3){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.th=D.t0*(1-ease(u));D.w=0;D.pin=D.th<46*DEG&&u<1&&D.t0>19*DEG?1:0;mv=true;D.mv=u<1;if(u>=1){D.th=0;D.pin=0;D.ti+=dt;if(!D.rb){D.e=0;sig()}else if(D.ti>.30)suelta()}}
 const pz=D.pin-(D.pz||0);if(Math.abs(pz)>1e-4){D.pz=(D.pz||0)+cl(pz,-dt*22,dt*22);mv=true}else D.pz=D.pin;
 if(D.vb>.004){D.vb*=Math.exp(-dt*9);D.vt=(D.vt||0)+dt;mv=true}else D.vb=0;if(cuelga(dt))mv=true;
 wSync();return mv}
const choque=v=>{const k=cl(v,.15,1);SNM.toma('bascula',.16*k,{r:.85});VAI.mece(.0013*k)};
/* ================= todo en su sitio ================= */
const W1=V3(),W2=V3(),W3=V3(),TPE=V3(.345,.0424,.085); // TPE: dónde se deja el portapesas para medir, de pie
function wSync(){HILOS.pon();{const g=A0+D.th;ROT.rotation.y=-g;uGi.value.set(Math.cos(g),Math.sin(g))}DIS.p.position.y=-.0095*(D.pz||0);EMB.g.position.copy(EMB.o||(EMB.o=EMB.g.position.clone())).addScaledVector(EMB.d||(EMB.d=V3(0,1,0).applyQuaternion(EMB.g.quaternion)),-.0075*(D.pz||0));
 // dirección del hilo y altura de la polea, que siguen al canal elegido
 const u=(D.yt-GY[2])/(GY[0]-GY[2]),q=u<=.5?u*2:(u-.5)*2,g0=u<=.5?2:1,g1=u<=.5?1:0,r=RG[g0]+(RG[g1]-RG[g0])*q,be=QA+Math.asin(r/QD),yh=YD+D.yt,U=V3(Math.cos(be),0,Math.sin(be));POL.rotation.y=-be;POL.position.y=D.yt-GY[2];PLE.g.position.y=YD+GY[2]-PO.r;
 const quieto=D.yt===GY[S.g],s=RG[S.g]*D.th,q1=NVU-D.th/TAU,y1=yh-(quieto?.00105-.00060*q1:0);DEV.forEach((d,i)=>{const on=quieto&&i===S.g&&!D.fh;d.m.visible=on;if(on){d.m.rotation.y=-(be-Math.PI/2-A0-NVU*TAU);d.m.geometry.setDrawRange(0,Math.ceil(q1/NVU*d.S)*36)}});
 const c=V3(XQ,0,ZP).addScaledVector(U,PO.v);W1.set(r*Math.sin(be),y1,-r*Math.cos(be));W2.set(c.x,yh+.0001,c.z);HL1.pon(W1,W2);PLE.set(-s);
 const px=c.x+U.x*PO.r,pz=c.z+U.z*PO.r,yp=yh-PO.r,L=.046+s+.0016*(D.vb||0)*Math.sin((D.vt||0)*70),ax=VAI.ax(),az=VAI.az(),hx=px+ax*L,hz=pz+az*L;PES.g.position.set(hx,yp-L,hz);if(D.fh)PES.g.position.copy(ruta([W1.set(px,yp-L,pz),W2.set(px+.020,yp-L+.035,pz+.022),V3(.330,.170,.165),V3(TPE.x,.080,TPE.z),TPE],ease(D.fh)));if(PSR.u>0)PES.g.position.copy(ruta([W1.set(px,yp-L,pz),W2.set(px+.012,yp-L+.022,pz+.020),V3(.372,.200,.140),V3(.398,.215,-.060),V3(.345,.150,-.250),BAL.plato().add(W3.set(0,.0424,0))],ease(PSR.u)));LZO.visible=PSR.u>0;if(LZO.visible){LZO.position.set(px,yp-L-.0023,pz);LZO.rotation.y=-be+.4}PES.g.rotation.set(-az,-be+.4,ax,'ZXY');HL1.m.visible=HL2.m.visible=HAR.visible=!D.fh;HL2.pon(W1.set(hx,yp-L-.0002,hz),W2.set(px,yp,pz));PES.set(S.n);
 const A=A0+S.f*DEG;if(D.fa!==A){D.fa=A;const p=pol(RH,A);PTA.position.set(p.x,YH,p.z);PTA.rotation.y=Math.PI-A;cables(A)}
 SNM.pon('giro',Math.round(cl(Math.abs(D.w)/3.2,0,1)*40)/40);CHR.set(CR.txt);LED.set(GA.txt);PV.modo(GA.e.m);if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(v,FMN,FMX);if(v===S.f)return;S.f=v;sig()}
function canal(i){if(CM.on){CM.ir(i);return}if(i===S.g)return;S.g=i;if(D.th>1e-3||D.e)enrolla(0);D.mv=true;sig()}
function setN(v){v=Math.round(cl(v,0,9));if(v===S.n)return;S.n=v;if(D.e===1||D.e===3)enrolla(0);SNM.toma('pesa',.05,{r:1.5});sig()}
function applyState(){PSR.fuera();VAI.quieto();vaM=false;D.fh=D.go=0;D.e=0;D.th=0;D.T=0;D.w=0;D.pin=D.pz=0;D.rt=false;D.yt=GY[S.g];D.fa=null;GA.nuevo();GA.fin(S.d);CR.libre();D.cr.h=0;wSync();CM.sync();invalidate()}
function reinicio(){if(CM.on)CM.hide();if(PSR.on)PSR.hide();const p=S.p;S=initState();S.p=p;applyState();mcSync()}
// cada parte es otra ficha del mismo montaje: al pasar de una a otra no se mueve nada
function setP(i){if(i===S.p)return;S.p=i;sig()}
// #parte1, #parte2 y #parte3, en la dirección, abren cada parte
const parteH=()=>{const m=/^#parte([123])$/.exec(location.hash);return m?+m[1]-1:-1};
// (al entrar con otro código, el montaje es nuevo, pero la parte sigue siendo la misma)
function sesLoad(s,x,f){const h=parteH(),p=h<0?Math.round(f('p',0,2,0)):h;if((x.c||'')!==LAB.c){S.p=p;return}S=conM({p,g:Math.round(f('g',0,2,2)),n:Math.round(f('n',0,9,9)),f:f('f',FMN,FMX,90),t:f('t',0,99,0),d:f('d',0,9.99,0),q:f('q',30,112,104)})}

/* ================= medir el diámetro de cada canal, con el calibre (medc.js) ================= */
// El hilo se quita y el portapesas se deja en la mesa (D.fh; wSync). El calibre pasa por fuera del plato, entra en el canal por detrás del eje y ahí se cierra
const DCM=i=>2000*RG[i],YJ=PATA-9,KV=()=>2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,CM=calAqui({esp:.55,open(){if(D.th>1e-3||D.e)enrolla(0)},listo:()=>D.fh>=1,P:[0,1,2].map(i=>({q0:Math.min(112,Math.round(DCM(i))+14),a:28,b:112,lo:()=>DCM(i),sal:V3(0,0,-.066),
 m:()=>MX(-mm(DCM(i)/2),YD+GY[i]-.0014,-mm(YJ),-Math.PI/2),via:()=>[V3(.16,.060,.140),V3(.31,.150,.060),V3(.25,.320,-.050),V3(.05,.310,-.120)],
 v:()=>CAM.aspect>1.9?[V3(-.034,YD+.010,-.036),.43,0,1.10]:CAM.aspect>1?[V3(.018,YD+.010,-.062),Math.max(.40,.30/KV()),0,1.08]:[V3(.026,YD+.010,-.010),.225/KV(),0,1.22]}))});

/* ================= pesar lo que cuelga, en la balanza (pesc.js) ================= */
// El portapesas se descuelga del lazo del hilo, con las pesas que lleve, y vuelve a él al cerrar. El plato, mientras, lo sujeta el disparador. En la balanza se pueden poner y quitar pesas
const PSR=pesAqui({b:BAL,d:1,dur:1.35,W:()=>masa(S.n)*1000,listo:()=>D.e===0&&D.th<1e-3&&D.fh===0&&D.yt===GY[S.g],open(){if(D.th>1e-3||D.e)enrolla(0)},llega(q){SNM.toma('pesa',q?.05:.02,{r:q?1.7:2})},
 vista:()=>[BAL.plato().add(V3(-.006,.022,.024)),CAM.aspect>1?.37:.35/Math.min(1,CAM.aspect/.75),.32,.62]});

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.08,.62],T:[0,.62],P:[-.08,.56]};
function layout(){}
const KEYS={pf:{grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;let a=Math.atan2(p.z,p.x),f=S.f;return {move(){const q=planePt(n,h.point);if(!q)return;const b=Math.atan2(q.z,q.x),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f+=d/DEG;setF(f)},end(){}}},dbl:()=>[pol(RH+.02,A0+S.f*DEG,YH-.01),.42,Math.PI/2-(A0+S.f*DEG)+Math.PI-.75,.25]},
 pfr:{tap(){SNM.abre();SNM.tecla();TEC.toca(PV.t);GA.cero();if(D.e!==1)S.d=0;sig()},des:1,dbl:()=>KEYS.pf.dbl()},pfm:{...puertaK(PV,PTA,MPF,()=>GA.e.m,i=>{SNM.abre();SNM.tecla(1.2);GA.modo(i);if(GA.bien&&D.e!==1)GA.fin(S.d);sig()}),des:1,dbl:()=>KEYS.pf.dbl()},cr0:{tap(){CR.toca(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){CR.toca(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){CR.toca(2)},des:1,dbl:()=>KEYS.chr.dbl()},
 pla:{tap(){},dbl:()=>[V3(0,YD,0),.46,-.12,.62]},eje:{dbl:()=>[V3(0,YD+.008,0),.24,-.12,.40]},dis:{tap:soltar,des:1,dbl:()=>[V3(XDS,YDS+.01,ZP),.30,-.30,.30]},pol:{dbl:()=>[V3(XQ+PO.v*Math.cos(BET(S.g)),YD-.03,ZP+PO.v*Math.sin(BET(S.g))),.30,-.35,.14]},pes:{tap(){setN(S.n<9?S.n+1:0)},dbl:()=>[PES.g.position.clone().add(V3(0,-.03,0)),.20,-.30,.20]},chr:{dbl:()=>[V3(.272,.01,.074),.24,0,.85]},...CM.keys,...PSR.keys};
tag(PFB,'pf');tag(DB,'pla');tag(MSK,'pla');for(const h of HU)tag(h,'eje');for(const h of PLT)tag(h,'pla');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(EMB.P,'dis');tag(PLE.B,'pol');tag(PLE.W,'pol');for(const b of[PES.B,...PES.P])tag(b,'pes');
{const q=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.052,12,1).translate(0,-.022,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'pes',pick:true,noFit:true,noFis:true};PES.g.add(q)}
const HLG={pf:[PFB],pes:[PES.B,...PES.P],eje:HU,bal:[BAL.B]};
// la puerta da la vuelta por detrás del plato y las pesas bajan por delante de la mesa: el encuadre lo tiene en cuenta
DESK.more=()=>{const o=[];for(let f=FMN;f<=FMX;f+=22){const a=A0+f*DEG;o.push(pol(RB+.018,a,YH+.086),pol(RB+.036,a,0))}const p=PES.g.position;o.push(V3(p.x,-.118,p.z));return o};

/* ================= la escala, de cerca, y las pantallas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La escala del plato vista desde arriba; la línea roja marca el haz de la puerta','r1'),PIN=mkPin('pinL','','El ángulo de la puerta, el contador y el cronómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;HAZ.visible=true;const A=A0+S.f*DEG;drawOrtho(rectIn(RZ1,br),pol(.1768,A,YD),V3(0,-1,0),pol(-1,A),.0372,{near:.030,far:.026});HAZ.visible=false;AG.visible=AUGON}});
PIN.el.append(fig('Ángulo <i>φ</i> (°)',RZ1),fig('Contador Δ<i>t</i> (s)',LED.dom()),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= los vectores (vista añadida: en el laboratorio no se ven) ================= */
// Naranja, la fuerza con que el hilo tira del canal; roja, el peso; azul, el momento de esa fuerza, que no cambia; verde, el momento angular, que crece mientras el plato gira. Los dos últimos van en el eje, hacia abajo
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const A_F=flecha(AG,'hilo'),A_P=flecha(AG,'peso'),A_M=flecha(AG,'#1f6fd0'),A_L=flecha(AG,'#1f9d55');
function augStep(){if(D.fh||CM.on||PSR.on||PSR.u){for(const a of[A_F,A_P,A_M,A_L])a.visible=false;return}const m=masa(S.n),r=RG[S.g],a=D.e===1&&!D.rt?acel():0,F=m*(GR-a*r),be=BET(S.g),k=.80,U=V3(Math.cos(be),0,Math.sin(be));A_F.pon(V3(r*Math.sin(be),YD+D.yt,-r*Math.cos(be)),U.multiplyScalar(F*k),.0014);A_P.pon(PES.g.position.clone().add(V3(0,-.034,0)),V3(0,-m*GR*k,0),.0014);
 A_M.pon(V3(0,YD+.019,0),V3(0,-F*r*16,0));const c=V3(Math.cos(az),0,-Math.sin(az)).multiplyScalar(.012);A_L.pon(V3(0,YD+.019,0).add(c),V3(0,-HP.I*Math.abs(D.w)*3.1,0))}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M7.500 1 V6.500 M12 4.200 A5.300 5.300 0 1 1 3 4.200" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>';
if(IOI){partes([['1','ángulo'],['2','velocidad'],['3','aceleración']],()=>S.p,setP);const f=()=>{const h=parteH();if(h>=0)setP(h)};f();addEventListener('hashchange',f)}else delete document.body.dataset.part; // la plantilla abre en la parte 1
mcTabs([[0,'Pequeño'],[1,'Mediano'],[2,'Grande']],()=>S.g,i=>{if(!CM.on&&i!==S.g)HL.show('eje');canal(i)},'Canal del hilo');
mcSl(()=>CM.on?CM.sl():PSR.on?null:{l:()=>'Puerta',n:'Posición de la puerta fotoeléctrica',a:FMN,b:FMX,s:.1,f:.5,g:()=>S.f,w:setF,hl:'pf'});
mcSl(()=>CM.on?null:{l:()=>'Pesas: '+S.n,n:'Pesas de un gramo en el portapesas',a:0,b:9,s:1,f:1,g:()=>S.n,w:setN,hl:'pes'});
mcActs([{go:true,h:()=>CM.on||PSR.on?IB+'<span>Volver</span>':IS+'<span>Soltar</span>',on(){if(CM.on)CM.hide();else if(PSR.on)PSR.hide();else{ayVe('dis');soltar()}}},{h:()=>'<span>Medir canal</span>',on:()=>CM.show(),off:()=>CM.on},{h:()=>'<span>Pesar</span>',on:()=>PSR.show(),off:()=>PSR.on}]);
SNM.voz('giro',vozSoplo(.8,1100));SNM.vol=1.7;SNM.ini();
//@@FILE fai_voz.js
RECU.on=true;
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
//@@FILE dib.js
//@@FILE ayu.js
const API={PAR,setP,AYU,VAI,AYZ,GA,CR,PV,TEC,LUZ,CAL_T,CRO,ALI,D,CM,PSR,BAL,HP,RG,setF,setN,canal,soltar,enrolla,acel,masa,wSync,LED,SNM,applyState};
LNG.mas({'Parte':'Part',': ángulo':': angle',': velocidad':': velocity',': aceleración':': acceleration','Momento y momento angular':'Torque and angular momentum','momentos':'torques','Pequeño':'Small','Mediano':'Medium','Grande':'Large','Soltar':'Release','Medir canal':'Measure groove','Pesar':'Weigh','Volver':'Back','Puerta':'Gate','Contador Δ':'Counter Δ','Ángulo':'Angle','Nonio (0,05 mm)':'Vernier (0.05 mm)','Canal del hilo':'Groove of the thread','Abertura del calibre':'Opening of the caliper','Posición de la puerta fotoeléctrica':'Position of the light gate','Pesas de un gramo en el portapesas':'One-gram weights on the hanger','El nonio del calibre, ampliado':'The vernier of the caliper, enlarged','El nonio del calibre, de cerca':'The vernier of the caliper, close up','La escala del plato vista desde arriba; la línea roja marca el haz de la puerta':'The scale of the turntable seen from above; the red line marks the beam of the gate','El ángulo de la puerta, el contador y el cronómetro, de cerca':'The angle of the gate, the counter and the stopwatch, close up','Montaje en 3D: un plato blanco con sectores azules y escala en grados gira sobre unos rodamientos, en un trípode; un hilo enrollado en su eje pasa por una polea negra sujeta al canto de la mesa y sostiene un portapesas; un disparador con cable retiene la pantalla del borde del plato y, alrededor, se mueve una puerta fotoeléctrica con contador':'3D setup: a white turntable with blue sectors and a scale in degrees turns on ball bearings, on a tripod; a thread wound around its axle goes over a black pulley clamped to the edge of the table and holds a weight hanger; a cable release holds the screen on the rim of the turntable and, around it, a light gate with a counter can be moved'});for(let i=0;i<10;i++)LNG.mas({['Pesas: '+i]:'Weights: '+i});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({pla:1,dis:1});
