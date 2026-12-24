
/* ================= estado y física ================= */
const TMN=5,TMX2=40,LMN=.150,LMX=.640,XMX=.305,XMN=.0620,HIL=[{n:'Constantán',d:.40e-3,ro:8860,E:1.55e11},{n:'Cobre',d:.50e-3,ro:8800,E:1.20e11}];
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro real de cada hilo, calibración del dinamómetro y amortiguamiento
function newLab(){return {d:HIL.map(h=>h.d*(1+(rnd()-.5)*.012)),k:1+(rnd()-.5)*.024,z:.9+rnd()*.3}}
let LAB=newLab();const SESV=1;
// al abrir: constantán a 20 N, con las cuñas a 60 cm, ya vibrando
const initState=()=>({h:0,T:20,x1:-.300,x2:.300,f:0,td:3,vd:2}); // td, vd: mandos de tiempo y de voltios del osciloscopio; hilo, tensión que marca el dinamómetro (N), posición de las cuñas (m), lo que enseña el contador (Hz)
let S=initState();const N0=HI[0].n,D={A:0,t:0,ph:0,tp:9,T:20,fe:1,cy:0,tc:0,y:new Float32Array(N0+1),am:new Float32Array(N0+1),p3:0,dir:1,g:-1,gx:.12,gy:0,Y:new Float32Array(N0+1)}; // g: tiempo desde que el dedo aparece (s), o −1; gx: dónde pulsa (m); gy: lo que ha bajado el hilo; Y: la forma del hilo mientras lo aprieta
const lon=()=>S.x2-S.x1;
// frecuencia del modo fundamental, con la pequeña corrección por la rigidez del hilo en las cuñas
function frec(t=S.T){const h=S.h,d=LAB.d[h],T=t*LAB.k,mu=HIL[h].ro*Math.PI*d*d/4,l=lon(),I=Math.PI*d**4/64;return Math.sqrt(T/mu)/(2*l)*(1+.35*2/l*Math.sqrt(HIL[h].E*I/T))}
// la frecuencia a la que vibra en este momento: con la tensión y la longitud de ahora, y la pequeña diferencia de cada pulsación (D.fe). Si se gira la palomilla mientras vibra, cambia con ella
const fvib=()=>frec(D.T)*D.fe;
const bajo=()=>S.x1<=-XMN&&S.x2>=XMN,TAU=()=>1.5*LAB.z*Math.sqrt(lon()/.4);
// El dedo aparece ya apoyado en el hilo (GT[0], s), lo baja y lo suelta (GT[1]); después se desvanece (GT[2])
const GT=[.06,.24,.56];
function pulsa(){if(D.g>=0&&D.g<GT[1])return;D.g=0;D.gy=0;D.gx=cl(S.x2*.42,.045,.120);D.A=0;D.tp=9;sig()}
function dedo(dt){const t0=D.g,t=D.g+=dt,A=.0095*Math.pow(lon()/.6,.75);if(t0<GT[1]&&t>=GT[1]){D.gy=0;suelta()}else if(t<GT[1])D.gy=A*sst(.03,GT[1]-.02,t);const f=sst(GT[1],GT[1]+.07,t),v=t<GT[1]?sst(-.02,GT[0],t):1-sst(GT[1]+.06,GT[2],t);if(t>=GT[2])D.g=-1;DEDO.G.position.set(D.gx,YC+HIL[S.h].d/2,0);DEDO.pon(D.g<0?0:v,f,t<GT[1]?D.gy:A*(1-1.5*f));SDE.position.set(D.gx+.012,.0007,0);SDE.visible=D.g>=0;SDE.material.uniforms.uA.value=.34*v}
function suelta(){D.A=.0095*Math.pow(lon()/.6,.75);D.p3=.22+rnd()*.12;D.tp=0;D.ph=0;D.fe=1+(rnd()-.5)*.010;D.cy=D.tc=0;sig()}
function paso(dt){if(dt<=0)return true;let mv=false;if(D.g>=0){dedo(dt);mv=true}const l=AUGON&&!WIN;const v=l?dt*.012:dt;if(D.A>0){D.A*=Math.exp(-v/TAU());D.p3*=Math.exp(-v/.35);if(D.A<5e-5)D.A=0;mv=true}
 // el contador abre su puerta un segundo y cuenta las vibraciones que pasan (D.cy, en D.tc segundos); mientras la señal sea suficiente, renueva la lectura
 if(D.tp<9){const a=D.tp;D.tp+=dt;const k=Math.floor((D.tp-.15)/1),k0=Math.floor((a-.15)/1);D.cy+=fvib()*(1+.0016*Math.exp(-k))*dt;D.tc+=dt;if(k>k0&&k>=0){const ok=bajo()&&(l||D.A>.00035);if(k>=1){if(ok)S.f=Math.round(D.cy/D.tc+(rnd()-.5)*.8);else D.tp=9}D.cy=D.tc=0}mv=true;if(!bajo())S.f=0}
 if(l){D.ph+=dt*2*Math.PI*.40;if(D.A<.0012){D.A=.0095*Math.pow(lon()/.6,.75);D.p3=.2}mv=true}
 const dT=S.T-D.T;if(dT){const T0=D.T;D.T+=cl(dT,-dt*30,dt*30);D.A*=Math.pow(T0/D.T,.25);mv=true}D.t+=dt;wSync();return mv}
const lin1=(a,b,o)=>{for(let i=0;i<=N0;i++)o[i]=a+(b-a)*i/N0;return o},YL=new Float32Array(N0+1);
DYT.position.y=YE;const XD=()=>XF+DR.g+D.T*.001; // de dónde cuelga el dinamómetro: el tensor tira de él y la varilla del indicador sale lo que se estira el muelle
function wSync(){const x=D.T*.001,X=XD();DYN.g.position.x=X;DYN.set(x);SED.position.set(X+.0020,YE,0);LZ.position.set(X+.0008,YE,0);{const a=XT-.0060-SED.position.x,b=.0036;SED.scale.x=Math.hypot(a,b);SED.rotation.z=Math.atan2(b,a)}EJE.rotation.z=-x/.0036;PAL.rotation.y=x/.0036*18+.5;
 CUN[0].g.position.x=S.x1;CUN[1].g.position.x=S.x2;HI.forEach((c,i)=>{const on=i===S.h;c.G.visible=HS[i][0].G.visible=on;if(!on)return;HS[i][0].pon(XG+.0050,S.x1,0,lin1(YE-YC,0,YL));HS[i][1].pon(S.x2,XF-.0036,0,lin1(0,YE-YC,YL));if(D.gy>0){const k=(D.gx-S.x1)/lon();for(let j=0;j<=N0;j++){const u=j/N0;D.Y[j]=-D.gy*(u<k?u/k:(1-u)/(1-k))}c.ins(S.x1,S.x2,0,D.Y)}else if(AUGON&&!WIN){for(let j=0;j<=N0;j++){const u=j/N0*Math.PI;D.y[j]=D.A*Math.sin(u)*Math.cos(D.ph)-D.A*D.p3*Math.sin(3*u)*Math.cos(3*D.ph)}c.ins(S.x1,S.x2,0,D.y)}else{for(let j=0;j<=N0;j++){const u=j/N0*Math.PI;D.am[j]=D.A*(Math.abs(Math.sin(u))+D.p3*Math.abs(Math.sin(3*u))*.6)}c.env(S.x1,S.x2,0,D.am)}});
 MAN.material.uniforms.uA.value=bajo()?D.A*1000:0;DSC.set((S.f/1000).toFixed(3));osciSync()}
function osciSync(){const u=-S.x1/lon()*Math.PI,l=AUGON&&!WIN,A=bajo()?D.A:0;OSC.pon(S.td,S.vd);OSC.D.set([(Math.round(A/3e-5)*3e-5).toFixed(5),D.p3.toFixed(2),fvib().toFixed(1),S.td,S.vd,Math.sin(u).toFixed(3),Math.sin(3*u).toFixed(3),l?D.ph.toFixed(3):-1].join('|'));const t=tdTxt(S.td)+'/div';if(CAPO.lastChild.textContent!==t)CAPO.lastChild.textContent=t}
const CAPO=document.createElement('figcaption');CAPO.innerHTML='<span class="lg">Osciloscopio, </span><span></span>';
function setO(k,v){v=cl(v,0,k==='td'?15:9);if(v===S[k])return;S[k]=v;wSync();sig()}
const sig=()=>{mcSync();invalidate()};
function setT(v){v=cl(Math.round(v*10)/10,TMN,TMX2);if(v===S.T)return;S.T=v;sig()}
function setL(v){v=cl(v,LMN,LMX);const c=0;S.x1=c-v/2;S.x2=c+v/2;D.A=Math.min(D.A,.0004);sig()}
function setX(i,v){if(i)v=cl(v,Math.max(XMN,S.x1+LMN),XMX);else v=cl(v,-XMX,Math.min(-XMN,S.x2-LMN));if(v===(i?S.x2:S.x1))return;if(i)S.x2=v;else S.x1=v;D.A=Math.min(D.A,.0004);sig()}
function hilo(h){if(h===S.h)return;S.h=h;D.A=0;S.f=0;D.tp=9;sig()}
function applyState(){D.T=S.T;wSync();invalidate()}
function reinicio(){S=initState();D.A=0;D.tp=9;applyState();pulsa();mcSync()}
function sesLoad(s,x,f){if(!(Array.isArray(x.d)&&x.d.length===2&&x.d.every((v,i)=>Math.abs(v/HIL[i].d-1)<.02)&&Math.abs(x.k-1)<.03&&x.z>.5&&x.z<2))return;LAB={d:x.d,k:+x.k,z:+x.z};S={h:s.h?1:0,T:f('T',TMN,TMX2,20),x1:f('x1',-XMX,-XMN,-.3),x2:f('x2',XMN,XMX,.3),f:Math.round(f('f',0,2000,0)),td:Math.round(f('td',0,15,3)),vd:Math.round(f('vd',0,9,2))};if(S.x2-S.x1<LMN){S.x1=-.3;S.x2=.3}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.06,.36],T:[.98,.58],P:[.62,.50]};
function layout(){}
const KEYS={hil:{tap:pulsa,dbl:()=>[V3(0,YC,0),.32,0,.30]},pal:{grab(h,e){const y0=e.clientY,x0=e.clientX,T0=S.T;return {move(q){setT(T0+((q.clientX-x0)-(q.clientY-y0))*.12)}}},dbl:()=>[V3(XT-.008,YE+.008,0),.20,-.25,.42]},din:{dbl:()=>[V3(XD()-.12,YE,0),.32,0,.40]},con:{dbl:()=>[V3(COX,.105,AMZ),.42,0,.14]},amp:{dbl:()=>[V3(AMX,.105,AMZ),.42,0,.14]},lam:{dbl:()=>[V3(0,YC+.012,-.010),.34,.50,.42]},osc:{dbl:()=>[V3(-.190,.135,-.225),.46,0,.24]}};
// mandos del osciloscopio: se giran arrastrando o con la rueda; un toque en un número de la escala lleva el mando a él
for(const [k,o,c,a0,da,r] of[['td',OSC.T,OCT,-150,20,.0235],['vd',OSC.V,OCV[0],-135,30,.0158]]){KEYS['o'+k]={grab(h){const p=planePt(OSC.N,h.point);if(!p)return null;let a=OSC.ang(p,c)[0],s=0;const i=S[k];return {move(){const q=planePt(OSC.N,h.point);if(!q)return;const b=OSC.ang(q,c)[0];s+=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;setO(k,Math.round(i+s/(da*DEG)))}}},tap(h){const [a,d]=OSC.ang(h.point,c);if(d>.0095)setO(k,Math.round((a/DEG-a0)/da))},dbl:KEYS.osc.dbl};tag(o.b,'o'+k);
 const m=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(OSC.Q(c[0],c[1],.0010));m.userData={pick:true,k:'o'+k,noFit:true};SC.add(m)}
for(const i of[0,1]){tag(CUN[i].B,'c'+i);KEYS['c'+i]={grab(h){const p=planePt(V3(0,1,0),h.point);if(!p)return null;const o=(i?S.x2:S.x1)-p.x;return {move(){const q=planePt(V3(0,1,0),h.point);if(q)setX(i,q.x+o)}}},dbl:()=>[V3(i?S.x2:S.x1,.02,.01),.20,0,.9]}}
tag(PAB,'pal');tag(EJB,'pal');tag(DYN.B,'din');tag(DYN.S,'din');tag(CON,'con');DCM.userData={k:'con',pick:true,noFit:true};tag(AMP,'amp');tag(OSC.B,'osc');OSC.P.userData={k:'osc',pick:true,noFit:true};tag(LAM,'lam');tag(FOT,'lam');
const caj=(sx,sy,sz,x,y,z,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};m.position.set(x,y,z);SC.add(m)};
caj(.13,.022,.020,0,YC,0,'hil');caj(.030,.050,.030,XT-.0090,YE+.012,.008,'pal');
const HLG={pal:[PAB,EJB],cun:[CUN[0].B,CUN[1].B]};

/* ================= lecturas, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La cuña de la izquierda sobre la regla, vista desde arriba'),RZ2=rz('La cuña de la derecha sobre la regla, vista desde arriba'),RZ3=rz('La escala del dinamómetro, junto al indicador rojo','r3'),RZ4=rz('El hilo delante de la rendija de la fotocélula, vistos desde la lámpara'),PIN=mkPin('pinL','','Las dos cuñas, el dinamómetro y el contador, de cerca',{cls:'lect fix',draw(br){const dn=V3(0,-1,0),up=V3(0,0,-1),t=DYT.rotation.x;for(const [el,x] of[[RZ1,S.x1],[RZ2,S.x2]])drawOrtho(rectIn(el,br),V3(x,.030,.0128),dn,up,.0340,{near:.030,far:.032,e:['x',RG0,.001,1.06]});drawOrtho(rectIn(RZ4,br),V3(0,YC,0),V3(0,0,1),UPY,.0300,{near:.0100,far:.0300});drawOrtho(rectIn(RZ3,br),V3(XD()-DR.z-D.T*.001,YE,0),V3(0,Math.sin(t),-Math.cos(t)),V3(1,0,0),.0235,{near:.03,far:.16,e:['y',XD()-DR.z]})}});
const FI4=fig('Hilo y rendija',RZ4);FI4.className='f4';PIN.el.append(fig('Cuña izq. (cm)',RZ1),fig('Cuña der. (cm)',RZ2),fig('Tensión (N)',RZ3),FI4,(()=>{const g=document.createElement('figure'),c=document.createElement('div');g.className='fo';c.className='co';g.append(OSC.D.dom(),CAPO);c.append(fig('Contador',DSC.dom()),g);return c})());

/* ================= a cámara lenta (vista añadida) ================= */
function augSync(on){if(on&&D.A<.002)pulsa();wSync()}

/* ================= panel ================= */
const IP='<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6 C4 -.500 12 -.500 15 6 C12 12.500 4 12.500 1 6Z" fill="none" stroke="currentColor" stroke-width="1.600"/></svg>';
mcTabs(HIL.map((h,i)=>[i,h.n]),()=>S.h,hilo,'Hilo');
mcSl(()=>({l:()=>'Tensión',n:'Tensión del hilo, con la palomilla',a:TMN,b:TMX2,s:.5,f:.5,g:()=>S.T,w:setT,hl:'pal'}));
mcSl(()=>({l:()=>'Cuñas',n:'Separación de las cuñas',a:LMN*1000,b:LMX*1000,s:1,f:1,g:()=>lon()*1000,w:v=>setL(v/1000),hl:'cun'}));
mcActs([{go:true,h:()=>IP+'<span>Pulsar el hilo</span>',on:pulsa}]);
const API={DEDO,SDE,GT,dedo,suelta,D,OSC,setO,setT,setL,setX,hilo,pulsa,frec,lon,wSync,HIL,HI};
setTimeout(()=>{if(D.A===0&&window.__draw!==false)pulsa()},900);
