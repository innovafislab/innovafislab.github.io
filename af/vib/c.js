
/* ================= estado y física ================= */
const TMN=5,TMX2=40,LMN=.150,LMX=.640,XMX=.305,XMN=.0620,HIL=[{n:'Constantán',d:.40e-3,ro:8860,E:1.55e11},{n:'Cobre',d:.50e-3,ro:8800,E:1.20e11}];
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro real de cada hilo, calibración del dinamómetro y amortiguamiento
function newLab(){return {d:HIL.map(h=>h.d*(1+(rnd()-.5)*.012)),k:1+(rnd()-.5)*.024,z:.9+rnd()*.3}}
let LAB=newLab();const SESV=1;
// al abrir: constantán a 20 N, con las cuñas a 60 cm, ya vibrando
const initState=()=>({h:0,T:20,x1:-.300,x2:.300,f:0,td:3,vd:2,o:Object.assign({},OS0),a:{am:2,av:1,cp:0,on:1},c:{on:1,fn:2,un:3,tr:0,al:0,ho:0},n:0,pe:0}); // td, vd: mandos de tiempo y de voltios del osciloscopio; o: sus demás mandos (OS0, en mec_osc.js); a: los del amplificador (amplificación, amplitud, acoplo e interruptor); c: los del contador (interruptor, función, unidad, disparo, altavoz y, con ho, lectura parada); n: lo que cuenta en «Crono» (s) e «Imp.»; pe: periodo medido (s); hilo, tensión que marca el dinamómetro (N), posición de las cuñas (m), lo que enseña el contador (Hz)
let S=initState();const N0=HI[0].n,D={lu:0,pu:1,A:0,t:0,ph:0,tp:9,T:20,fe:1,cy:0,tc:0,y:new Float32Array(N0+1),am:new Float32Array(N0+1),p3:0,dir:1,g:-1,gx:-.12,gy:0,Y:new Float32Array(N0+1)}; // g: tiempo desde que el dedo aparece (s), o −1; gx: dónde pulsa (m); gy: lo que ha bajado el hilo; Y: la forma del hilo mientras lo aprieta
const lon=()=>S.x2-S.x1;let HZT=null; // HZT: la zona que recoge los toques en el hilo, de cuña a cuña
// frecuencia del modo fundamental, con la pequeña corrección por la rigidez del hilo en las cuñas
function frec(t=S.T){const h=S.h,d=LAB.d[h],T=t*LAB.k,mu=HIL[h].ro*Math.PI*d*d/4,l=lon(),I=Math.PI*d**4/64;return Math.sqrt(T/mu)/(2*l)*(1+.35*2/l*Math.sqrt(HIL[h].E*I/T))}
// la frecuencia a la que vibra en este momento: con la tensión y la longitud de ahora, y la pequeña diferencia de cada pulsación (D.fe). Si se gira el clavijero mientras vibra, cambia con ella
const fvib=()=>frec(D.T)*D.fe;
// gan: ganancia del amplificador respecto a la de partida; luz(): la lámpara luce, porque el contador está encendido; hay(): llega señal al contador y al osciloscopio
const gan=()=>Math.pow(10,S.a.am-2)*S.a.av,luz=()=>S.c.on,hay=()=>bajo()&&luz()&&S.a.on&&gan()>.002,bajo=()=>S.x1<=-XMN&&S.x2>=XMN,TAU=()=>1.5*LAB.z*Math.sqrt(lon()/.4);
// El dedo aparece ya apoyado en el hilo (GT[0], s), lo baja y lo suelta (GT[1]); después se desvanece (GT[2])
const GT=[.06,.24,.56];
function pulsa(){if(D.g>=0&&D.g<GT[1])return;D.g=0;D.gy=0;D.gx=cl(S.x1*.42,-.120,-.045);D.A=0;D.tp=9;sig()}
function dedo(dt){const t0=D.g,t=D.g+=dt,A=ABRE();if(t0<GT[1]&&t>=GT[1]){D.gy=0;suelta()}else if(t<GT[1])D.gy=A*sst(.03,GT[1]-.02,t);const f=sst(GT[1],GT[1]+.07,t),v=t<GT[1]?sst(-.02,GT[0],t):1-sst(GT[1]+.06,GT[2],t);if(t>=GT[2])D.g=-1;DEDO.G.position.set(D.gx,YC+HIL[S.h].d/2,0);DEDO.pon(D.g<0?0:v,f,t<GT[1]?D.gy:A*(1-1.5*f));SDE.position.set(D.gx-.012,.0007,0);SDE.visible=D.g>=0;SDE.material.uniforms.uA.value=.34*v}
function suelta(){D.A=ABRE();D.p3=.22+rnd()*.12;D.tp=0;D.ph=0;D.fe=1+(rnd()-.5)*.010;D.cy=D.tc=0;sig()}
function paso(dt){if(dt<=0)return true;let mv=false;if(D.g>=0){dedo(dt);mv=true}const l=AUGON&&!WIN;const v=l?dt*.012:dt;if(D.A>0&&S.o.on&&(S.o.fue||Math.abs(S.o.niv)>=.96)){D.lu=(D.lu+dt*(7+5*rnd()))%6.2832;mv=true}if(D.A>0){D.A*=Math.exp(-v/TAU());D.p3*=Math.exp(-v/.35);if(D.A<5e-5)D.A=0;mv=true}
 // el contador abre su puerta un segundo y cuenta las vibraciones que pasan (D.cy, en D.tc segundos); mientras la señal sea suficiente, renueva la lectura
 if(D.tp<9){const a=D.tp;D.tp+=dt;const k=Math.floor((D.tp-.15)/1),k0=Math.floor((a-.15)/1);D.cy+=fvib()*(1+.0016*Math.exp(-k))*dt;D.tc+=dt;if(k>k0&&k>=0){const ok=hay()&&(l||D.A*Math.min(gan(),4)>.00035);if(k>=1){if(ok&&!S.c.ho){S.f=Math.round(D.cy/D.tc+(rnd()-.5)*.8);S.pe=1/fvib()*(1+(rnd()-.5)*.0012)}else if(!ok)D.tp=9}D.cy=D.tc=0}mv=true;if(!bajo()&&!S.c.ho)S.f=S.pe=0}
 if(cuenta(dt))mv=true;
 if(l){D.ph+=dt*2*Math.PI*.40;if(D.A<.0012){D.A=ABRE();D.p3=.2}mv=true}
 const dT=S.T-D.T;if(dT){const T0=D.T;D.T+=cl(dT,-dt*30,dt*30);D.A*=Math.pow(T0/D.T,.25);mv=true}D.t+=dt;wSync();return mv}
const lin1=(a,b,o)=>{for(let i=0;i<=N0;i++)o[i]=a+(b-a)*i/N0;return o},YL=new Float32Array(N0+1);
// El hilo, el dinamómetro y el sedal cuelgan entre la cuña de la derecha y el tensor, como en el laboratorio: el dinamómetro pesa (WD, en N) y los comba un poco, tanto más cuanto menos tira el hilo. Al mover la cuña cambian las tres inclinaciones. CA: pendiente del hilo (h) y del dinamómetro (d), giro de este (r) y altura de su gancho (y); lD: del gancho a la anilla
const WD=1.5,CA={h:0,d:0,r:0,y:YE},XD=()=>XF+DT.g+D.T*.001,AXD=V3(1,0,0),enD=v=>V3(XF,CA.y,0).addScaledVector(AXD,v); // enD(v): el punto del eje del dinamómetro a v metros del gancho
DYT.rotation.order='ZYX';
function cadena(){const lD=XD()-XF,l1=XF-S.x2,l3=XT-.0060-XD(),w=WD/D.T;CA.h=(YE+.0036-YC-w*(lD/2+l3))/(l1+lD+l3);CA.d=CA.h+w/2;CA.y=YC+CA.h*l1;CA.r=Math.atan(CA.d);AXD.set(Math.cos(CA.r),Math.sin(CA.r),0);DYT.position.set(XF,CA.y,0);DYT.rotation.z=CA.r}
let UCO=null,S_CO=0; // el rótulo de la ventana del contador, con la unidad elegida en él
const PN1=V3(),PN2=V3(),PN3=V3();
function wSync(){cadena();const x=D.T*.001;DYN.g.position.x=XD()-XF;DYN.set(x);for(const q of SDY){q.position.x=x-TDY*.001;q.updateMatrixWorld()}NUD.rotation.x=CA.r-Math.atan(CA.h);DYT.updateMatrixWorld(true);EJE.rotation.z=-x/.0036;PAL.rotation.y=x/.0036*18+.5;
 PN1.copy(PDE.A).applyMatrix4(NUD.matrixWorld);SED.va(PN2.copy(PAR).applyMatrix4(DYN.g.matrixWorld),PN3.set(XT-.0060,YE+.0036,0));
 CUN[0].g.position.x=S.x1;CUN[1].g.position.x=S.x2;if(HZT){HZT.position.x=(S.x1+S.x2)/2;HZT.scale.x=lon()-.024;HZT.updateMatrixWorld()}HI.forEach((c,i)=>{const on=i===S.h,h=HS[i];c.G.visible=on;for(const q of h.n)q.visible=on;for(const q of h.r)q.visible=on;if(!on)return;h.r[0].va(PIZ.A,PN3.set(S.x1,YC,0));h.r[1].va(PN3.set(S.x2,YC,0),PN1);if(D.gy>0){const k=(D.gx-S.x1)/lon();for(let j=0;j<=N0;j++){const u=j/N0;D.Y[j]=-D.gy*(u<k?u/k:(1-u)/(1-k))}c.ins(S.x1,S.x2,YC,D.Y)}else if(AUGON&&!WIN){for(let j=0;j<=N0;j++){const u=j/N0*Math.PI;D.y[j]=D.A*Math.sin(u)*Math.cos(D.ph)-D.A*D.p3*Math.sin(3*u)*Math.cos(3*D.ph)}c.ins(S.x1,S.x2,YC,D.y)}else{for(let j=0;j<=N0;j++){const u=j/N0*Math.PI;D.am[j]=D.A*(Math.abs(Math.sin(u))+D.p3*Math.abs(Math.sin(3*u))*.6)}c.env(S.x1,S.x2,YC,D.am)}});
 MAN.material.uniforms.uA.value=bajo()?D.A*1000:0;MAN.visible=BOM_.F.visible=!!luz();DSC.set(lee());AMP.pon(S.a);CON.pon(Object.assign({pu:puerta()},S.c));if(UCO){const t='Contador'+(S.c.on&&S.c.un?' ('+['','ms','s','kHz','imp','imp/s'][S.c.un]+')':'');if(UCO.textContent!==t)UCO.textContent=t}osciSync()}
function osciSync(){const u=-S.x1/lon()*Math.PI,l=AUGON&&!WIN,A=hay()?D.A:0;OSC.pon(S.td,S.vd);OSC.os(S.o);OSC.D.set(JSON.stringify([+(Math.round(A/3e-5)*3e-5).toFixed(5),+D.p3.toFixed(2),+fvib().toFixed(1),S.td,S.vd,+Math.sin(u).toFixed(3),+Math.sin(3*u).toFixed(3),l?+D.ph.toFixed(3):-1,+gan().toFixed(3),S.a.cp&&S.a.on&&luz()?+(3*Math.tanh(.45*gan())).toFixed(2):0,S.o,+D.lu.toFixed(2)]))}
/* ----- el contador ----- */
// «Función» recorre crono, tiempo, frecuencia e impulsos; «Pantalla», la unidad. En «Crono» e «Imp.» cuenta entre «Inicio» y «Paro»; en las otras dos, «Paro» deja la lectura quieta e «Inicio» la suelta
const UNI=[[2,1],[1,2],[3,5],[4]],puerta=()=>S.c.on&&!S.c.ho&&(S.c.fn===0||hay()&&D.A*Math.min(gan(),4)>.00035)?1:0;
function lee(){const c=S.c;if(!c.on)return ' ';if(c.fn===0)return c.un===1?String(Math.min(9999,Math.floor(S.n*1000))).padStart(4,'0'):(S.n%1000).toFixed(S.n<10?3:S.n<100?2:1);if(c.fn===1)return c.un===1?(S.pe*1000).toFixed(2):S.pe.toFixed(3);if(c.fn===2)return c.un===5?String(S.f).padStart(4,'0'):(S.f/1000).toFixed(3);return String(Math.floor(S.n)%10000).padStart(4,'0')}
function cuenta(dt){const c=S.c;if(!c.on||c.ho)return false;if(c.fn===0){S.n+=dt;return true}if(c.fn===3&&hay()&&D.A*Math.min(gan(),4)>.00035){S.n+=fvib()*dt;return true}return false}
function teclaC(i){const c=S.c;D.clic=(D.clic||0)+1;hunde(CON.bt[i]);if(c.on){if(i===0){c.ho=0;if(c.fn===1||c.fn===2)D.tp=Math.min(D.tp,.15)}if(i===1)c.ho=1;if(i===2){S.n=0;S.f=S.pe=0;if(c.fn===1||c.fn===2)D.tp=Math.min(D.tp,.15);D.cy=D.tc=0}if(i===3){const u=UNI[c.fn];c.un=u[(u.indexOf(c.un)+1)%u.length]}if(i===4){c.fn=(c.fn+1)%4;c.un=UNI[c.fn][0];c.ho=0;S.n=0}if(i===5)c.tr=(c.tr+1)%6;if(i===6)c.al=c.al?0:1}wSync();sig()}
// un pulsador cede y vuelve
function hunde(q){q.g.position.z=-q.d;invalidate();setTimeout(()=>{wSync();if(q.g.position.z===-q.d)q.g.position.z=0;invalidate()},140)}
function setA(k,v){if(S.a[k]===v)return;S.a[k]=v;D.clic=(D.clic||0)+(k==='av'?0:1);wSync();sig()}
function setC(k,v){if(S.c[k]===v)return;S.c[k]=v;D.clic=(D.clic||0)+1;if(!v&&k==='on'){S.f=S.pe=S.n=0}else D.tp=Math.min(D.tp,.15);wSync();sig()}
function setOs(k,v){if(S.o[k]===v)return;S.o[k]=v;if(k==='on'||k in OSD_||k==='v2')D.clic=(D.clic||0)+1;wSync();sig()}
function setO(k,v){v=cl(v,0,k==='td'?15:9);if(v===S[k])return;S[k]=v;wSync();sig()}
const sig=()=>{mcSync();invalidate()};
function setT(v){v=cl(Math.round(v*10)/10,TMN,TMX2);if(v===S.T)return;S.T=v;sig()}
// Al correr una cuña, el hilo sigue vibrando y su frecuencia cambia con la longitud. Si se hace despacio, la amplitud no cambia por eso (se conserva la energía dividida por la frecuencia); lo que se pierde es por el roce con la cuña: 1/e cada 40 cm. Un hilo más corto tampoco se abre tanto. ABRE: lo que se abre al pulsarlo (m)
const ABRE=()=>.0095*Math.pow(lon()/.6,.75),roce=l=>{D.A=Math.min(D.A*Math.exp(-l/.40),ABRE())};
function setL(v){v=cl(v,LMN,LMX);const l=Math.abs(v-lon());S.x1=-v/2;S.x2=v/2;roce(l);sig()}
function setX(i,v){if(i)v=cl(v,Math.max(XMN,S.x1+LMN),XMX);else v=cl(v,-XMX,Math.min(-XMN,S.x2-LMN));const x=i?S.x2:S.x1;if(v===x)return;if(i)S.x2=v;else S.x1=v;roce(Math.abs(v-x));sig()}
function hilo(h){if(h===S.h)return;S.h=h;D.A=0;S.f=0;D.tp=9;sig()}
function applyState(){D.T=S.T;wSync();invalidate()}
function reinicio(){S=initState();D.A=0;D.tp=9;applyState();pulsa();mcSync()}
function sesLoad(s,x,f){if(!(Array.isArray(x.d)&&x.d.length===2&&x.d.every((v,i)=>Math.abs(v/HIL[i].d-1)<.02)&&Math.abs(x.k-1)<.03&&x.z>.5&&x.z<2))return;LAB={d:x.d,k:+x.k,z:+x.z};S={h:s.h?1:0,T:f('T',TMN,TMX2,20),x1:f('x1',-XMX,-XMN,-.3),x2:f('x2',XMN,XMX,.3),f:Math.round(f('f',0,2000,0)),td:Math.round(f('td',0,15,3)),vd:Math.round(f('vd',0,9,2)),n:0,pe:0};{const b=initState();for(const k of['o','a','c']){S[k]=b[k];if(s[k])for(const q in b[k]){const v=+s[k][q];if(Number.isFinite(v)&&Math.abs(v)<=9)S[k][q]=v}}}if(S.f>0)S.pe=1/S.f;if(S.x2-S.x1<LMN){S.x1=-.3;S.x2=.3}}

/* ================= vistas de partida y piezas que se manejan ================= */
// De frente y desde arriba: el hilo, delante de todo; los aparatos, detrás, en alto
const VW={S:[0,.625],T:[0,.625],P:[0,.50]}; // siempre de frente, también de pie en el móvil (el profesor, 31 dic 2026)
function layout(){}
const KEYS={hil:{tap:pulsa,dbl:()=>[V3(0,YC,0),.32,0,.30]},pal:{grab(h,e){const y0=e.clientY,x0=e.clientX,T0=S.T;return {move(q){setT(T0+((q.clientX-x0)-(q.clientY-y0))*.12)}}},dbl:()=>[V3(XT-.008,YE+.008,0),.20,-.25,.42]},din:{dbl:()=>[enD(XD()-XF-.12),.32,0,.40]},con:{dbl:()=>Math.cos(az)<-.15?CON.detras():CON.vista()},amp:{dbl:()=>Math.cos(az)<-.15?AMP.detras():AMP.vista()},lam:{dbl:()=>[V3(0,YC+.008,-.030),.34,.55,.42]},osc:{dbl:()=>[V3(OXX+.017,.135,OXZ-.013),.46,0,.24]}};
// mandos del osciloscopio: se giran arrastrando o con la rueda; un toque en un número de la escala lleva el mando a él
for(const [k,o,c,a0,da,r] of[['td',OSC.T,OCT,-150,20,.0235],['vd',OSC.V,OCV[0],-135,30,.0158]]){KEYS['o'+k]={grab(h){const p=planePt(OSC.N,h.point);if(!p)return null;let a=OSC.ang(p,c)[0],s=0;const i=S[k];return {move(){const q=planePt(OSC.N,h.point);if(!q)return;const b=OSC.ang(q,c)[0];s+=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;setO(k,Math.round(i+s/(da*DEG)))}}},tap(h){const [a,d]=OSC.ang(h.point,c);if(d>.0095)setO(k,Math.round((a/DEG-a0)/da))},dbl:KEYS.osc.dbl};tag(o.b,'o'+k);
 const m=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(OSC.Q(c[0],c[1],.0010));m.userData={pick:true,k:'o'+k,noFit:true};SC.add(m)}
// los demás mandos: osciloscopio, amplificador y contador
oscMandos(OSC,()=>S.o,setOs,KEYS.osc.dbl);mandoK('aam',AMP.sel,{get:()=>S.a.am,set:v=>setA('am',Math.round(v)),p:1,r:1},()=>AMP.vista());mandoK('aav',AMP.amp,{get:()=>S.a.av,set:v=>setA('av',Math.round(v*100)/100),p:.05,r:.1},()=>AMP.vista());
// la cara de detrás; en el móvil en vertical, centrada en su interruptor
const detrasV=A=>{const v=A.detras();if(TALL){const b=new THREE.Box3();for(const q of A.SW.casters)b.expandByObject(q);v[0]=b.getCenter(V3()).lerp(v[0],.2)}return v};
AMP.ac.e.userData.k='aac';tag(AMP.ac.B,'aac');KEYS.aac={tap(){setA('cp',S.a.cp?0:1)},des:1,dbl:()=>AMP.vista()};tag(AMP.SW,'asw');KEYS.asw={tap(){setA('on',S.a.on?0:1)},des:1,dbl:()=>detrasV(AMP)};tag(CON.SW,'csw');KEYS.csw={tap(){setC('on',S.c.on?0:1)},des:1,dbl:()=>detrasV(CON)};
CON.bt.forEach((q,i)=>{q.e.userData.k='cb'+i;tag(q.B,'cb'+i);KEYS['cb'+i]={tap(){teclaC(i)},des:1,dbl:()=>CON.vista()}});
for(const i of[0,1]){tag(CUN[i].B,'c'+i);KEYS['c'+i]={grab(h){const p=planePt(V3(0,1,0),h.point);if(!p)return null;const o=(i?S.x2:S.x1)-p.x;return {move(){const q=planePt(V3(0,1,0),h.point);if(q)setX(i,q.x+o)}}},dbl:()=>[V3(i?S.x2:S.x1,.02,.01),.20,0,.9]}}
tag(PAB,'pal');tag(EJB,'pal');tag(DYN.B,'din');tag(DYN.S,'din');tag(CON.B,'con');DCM.userData={k:'con',pick:true,noFit:true};tag(AMP.B,'amp');tag(OSC.B,'osc');OSC.P.userData={k:'osc',pick:true,noFit:true};tag(LAM,'lam');tag(FOT,'lam');DIS.pick.userData.k='lam';
const caj=(sx,sy,sz,x,y,z,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};m.position.set(x,y,z);SC.add(m)};
caj(.13,.022,.020,0,YC,0,'hil');caj(1,COARSE?.034:.016,.014,0,YC,0,'hil');HZT=SC.children[SC.children.length-1];caj(.030,.050,.030,XT-.0090,YE+.012,.008,'pal');
const HLG={pal:[PAB,EJB],cun:[CUN[0].B,CUN[1].B]};

/* ================= lecturas, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La cuña de la izquierda sobre la regla, vista desde arriba'),RZ2=rz('La cuña de la derecha sobre la regla, vista desde arriba'),RZ3=rz('La escala del dinamómetro, junto al indicador rojo','r3 ap'),RZ4=rz('El hilo delante de la rendija de la fotocélula, vistos desde la lámpara'),PIN=mkPin('pinL','','Las dos cuñas, el dinamómetro y el contador, de cerca',{cls:'lect fix',draw(br){const dn=V3(0,-1,0),up=V3(0,0,-1),t=DYT.rotation.x,dD=V3(-Math.sin(CA.r)*Math.sin(t),Math.cos(CA.r)*Math.sin(t),-Math.cos(t)),z0=XD()-XF-DT.z;for(const [el,x] of[[RZ1,S.x1],[RZ2,S.x2]])drawOrtho(rectIn(el,br),V3(x,.030,.0128),dn,up,.0340,{near:.030,far:.032,rep:(v,on)=>v.y<-.40&&Math.abs(v.x)<(on?.13:.11),e:['x',RG0,.001,1.06]});drawOrtho(rectIn(RZ4,br),V3(0,YC,0),V3(0,0,1),UPY,.0300,{near:.0100,far:.0300});drawOrtho(rectIn(RZ3,br),enD(z0-D.T*.001),dD,AXD.clone().cross(dD),.0400,{near:.03,far:.16,e:['x',enD(z0)]})}});
const FCO=fig('Contador (kHz)',DSC.dom());const FI4=fig('Hilo&nbsp;y rendija',RZ4);FI4.className='f4';PIN.el.append(fig('Cuña&nbsp;izq. (cm)',RZ1),FI4,fig('Cuña&nbsp;der. (cm)',RZ2),fig('Tensión (N)',RZ3),FCO);UCO=FCO.querySelector('figcaption');wSync();
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira
// el contador se lee en su propia pantalla: su recuadro solo sale si ahí, en la vista de partida, las cifras quedan demasiado pequeñas, como en un móvil. Se decide al encuadrar; durante la práctica nada aparece ni desaparece
{const f0=fitV0,G=DCM.geometry;G.computeBoundingBox();const hc=(G.boundingBox.max.y-G.boundingBox.min.y)*.62,ve=v=>{FCO.style.display=v?'':'none'};fitV0=()=>{ve(false);let r=f0();const d=V3(Math.cos(r.el)*Math.sin(r.az),Math.sin(r.el),Math.cos(r.el)*Math.cos(r.az)),z=r.tg.clone().addScaledVector(d,r.dist).sub(DCM.getWorldPosition(V3())).dot(d);
 S_CO=hc*Math.cos(r.el)*box.clientHeight/(2*Math.tan(CAM.fov*Math.PI/360)*z);if(S_CO<(PM()?8.5:8)){ve(true);r=f0()}return r}}

/* ================= a cámara lenta (vista añadida) ================= */
function augSync(on){if(on&&D.A<.002)pulsa();wSync()}

/* ================= panel ================= */
const IP='<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6 C4 -.500 12 -.500 15 6 C12 12.500 4 12.500 1 6Z" fill="none" stroke="currentColor" stroke-width="1.600"/></svg>';
mcTabs(HIL.map((h,i)=>[i,h.n]),()=>S.h,hilo,'Hilo');
mcSl(()=>({l:()=>'Tensión',n:'Tensión del hilo, con el clavijero',a:TMN,b:TMX2,s:.5,f:.5,g:()=>S.T,w:setT,hl:'pal'}));
mcSl(()=>({l:()=>'Cuñas',n:'Separación de las cuñas',a:LMN*1000,b:LMX*1000,s:1,f:1,g:()=>lon()*1000,w:v=>setL(v/1000),hl:'cun'}));
mcActs([{go:true,h:()=>IP+'<span>Pulsar el hilo</span>',on:pulsa}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,DSC,CA,BOM_,FOT,LAM,HS,PIZ,PDE,CGI,AMP,CON,DEDO,SDE,GT,dedo,suelta,D,OSC,setO,setT,setL,setX,hilo,pulsa,frec,lon,wSync,HIL,HI};
setTimeout(()=>{if(D.A===0&&window.__draw!==false)pulsa()},900);
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({pal:0});for(const k in KEYS)if(k.startsWith('o_')&&KEYS[k].grab&&!KEYS[k].tap)KEYS[k].dcl=0;
