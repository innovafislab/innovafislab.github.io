
/* ================= estado y física ================= */
const TPX=60,SEN=22,TOP=.036; // sensibilidad: radianes por g/cm³; tope del brazo (rad)
// densidades (g/cm³) con la temperatura (°C)
const roG=T=>1.27333-.000612*T,roA=T=>(999.83952+16.945176*T-7.9870401e-3*T*T-46.170461e-6*T**3+105.56302e-9*T**4-280.54253e-12*T**5)/(1+16.879850e-3*T)/1000;
// Lo que cambia de un montaje a otro y se conserva durante la sesión: pureza del glicerol, error del volumen del flotador y temperatura del laboratorio
function newLab(){return {g:1-rnd()*.0022,f:1+(rnd()-.5)*.0004,T0:18.0+rnd()*1.4}}
let LAB=newLab();const SESV=2;
const LQN=['Glicerol','Agua'],ro=(l,T)=>(l?roA(T):roG(T)*LAB.g)*LAB.f;
// al abrir: glicerol a 20 °C, casi equilibrado: falta mover un poco la pesa menor
const initState=()=>({l:0,P:20,T:20,Tb:20,A:12,B:Math.floor((ro(0,20)-1.2)*1000)/1000-.001,on:1,L:60}); // líquido, termostato (°C), temperatura del líquido y del baño, pesa mayor (décimas de g/cm³) y pesa menor (g/cm³), interruptor del termostato y su límite de seguridad (°C)
let S=initState();const D={th:0,v:0,t:0,lq:0,f:1,e:1,a:12,b:S.B,on:1,q:0,r:0};let DRG=-1; // lq y f: líquido que hay en el tubo y hasta dónde lo llena; e: parte del flotador que está dentro del líquido; a y b: por dónde van las pesas; DRG: la que se está arrastrando; on: lo que se mueve el agua (0 a 1); q y r: pilotos de calefacción y de límite
const lec=()=>S.A/10+S.B; // lo que marcan las dos pesas (g/cm³)
function paso(dt){if(dt<=0)return true;let mv=false;const n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;
 // el termostato calienta hasta lo que pide el mando o hasta el límite de seguridad, lo que llegue antes; apagado, o por debajo de la temperatura del laboratorio, el agua se enfría sola hasta ella. La bomba iguala el tubo con el baño: sin ella, tarda más
 {const o=S.on?Math.max(LAB.T0,Math.min(S.P,S.L)):LAB.T0,d=o-S.Tb,k=d>0?Math.min(1.8,.05+d*.6):-Math.min(1.2,.04-d*.3);if(Math.abs(d)>.002){S.Tb+=Math.abs(k*dt)>Math.abs(d)?d:k*dt;mv=true}else S.Tb=o;const e=S.Tb-S.T;if(Math.abs(e)>.004){S.T+=e*(1-Math.exp(-dt/(S.on?2.2:7)));mv=true}const q=S.on&&d>.05?1:0,r=S.on&&!q&&S.P>S.L&&S.Tb>S.L-.3?1:0;if(q!==D.q||r!==D.r){D.q=q;D.r=r;mv=true}if(D.on!==S.on){D.on=Math.abs(S.on-D.on)<.01?S.on:D.on+(S.on-D.on)*(1-Math.exp(-dt/.5));mv=true}}
 // al cambiar de líquido, el tubo se vacía y se llena del otro. Sin líquido no hay empuje, y el flotador cae hasta su tope
 if(D.lq!==S.l){D.f=Math.max(0,D.f-dt/.65);if(!D.f)D.lq=S.l;mv=true}else if(D.f<1){D.f=Math.min(1,D.f+dt/.65);mv=true}D.e=cl((TY0+.0024+D.f*(YL-TY0-.0024)-FLO.position.y+FHH)/(2*FHH),0,1);
 // las pesas corren hasta su sitio
 {const e=S.A-D.a,f=S.B-D.b;if(DRG!==0&&e){D.a+=Math.abs(e)<.02?e:e*(1-Math.exp(-dt*(D.a>14&&D.a<16?30:9)));mv=true}if(DRG!==1&&f){D.b+=Math.abs(f)<.00001?f:f*(1-Math.exp(-dt*11));mv=true}}
 const l=D.lq,dr=ro(l,S.T)*D.e-(D.a/10+D.b),eq=cl(-dr*SEN,-TOP,TOP),om=l?4.6:3.6,z=.08+(l?.14:.77)*D.e;for(let i=0;i<n;i++){D.v+=(-om*om*(D.th-eq)-2*z*om*D.v)*h;D.th+=D.v*h;if(D.th>TOP){D.th=TOP;D.v*=-.2}if(D.th<-TOP){D.th=-TOP;D.v*=-.2}}
 if(Math.abs(D.v)>2e-5||Math.abs(D.th-eq)>4e-5)mv=true;D.t+=dt;wSync();return mv||(S.on?'v':false)} // con el termostato en marcha, la bomba mueve el agua: si es lo único que se mueve, 'v'
function vibra(u){AGU.u.uRp.value.y=2*Math.PI*u}vibra.cic=1.25;
const enBra=(x,y,z=0)=>V3(x,y,z).applyMatrix4(BRA.matrixWorld);
function wSync(){const t=D.t%1000;BRA.rotation.z=D.th;BRA.updateMatrixWorld(true);const hk=enBra(-HKD,-.0236),yF=.0620,hw=PY-.0236-yF-FHH-.0052;
 FLO.position.set(hk.x,hk.y-hw-FHH-.0052,0);const ye=FLO.position.y+FHH+.0060;HIL.position.set(hk.x,ye,0);HIL.scale.y=hk.y-ye;const l=D.lq,f=Math.max(.001,D.f);LIQ.scale.y=f;LIQ.position.y=(1-f)*(TY0+.0024);LIQ.visible=D.f>0;LIC.value.set(l?'#a9d8f0':'#dcc68c');LIA.value=l?.20:.30;
 // la pesa mayor entra en su muesca; entre dos, va por encima de los dientes
 const u=Math.abs(D.a-Math.round(D.a));JI[0].g.position.copy(enBra(xv(D.a/10,2),.0058+.0024*sst(.04,.14,u)));JI[1].g.position.copy(enBra(xv(D.b,.2),YF+.0030));
 AGU.u.uRp.value.set(.00020*D.on,t/vibra.cic%1*2*Math.PI,0,0);TER.set(S.T);TEB.set(S.Tb);TKN.rotation.z=-(-135+2.7*S.P)*DEG;LKN.rotation.z=-(-90+2.25*(S.L-20))*DEG;TEC.pon(S.on);[[D.q,'#ff9a2e','#5a3410','#ff7a10'],[D.r,'#ff4030','#5a1512','#ff1a08']].forEach(([v,a,b,e],i)=>{const m=LEDS[i].material;m.color.copy(lin(v?a:b));m.emissive.copy(lin(v?e:'#000000'))});if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setA(v){v=cl(Math.round(v),0,20);if(v===S.A)return;S.A=v;sig()}
function setB(v){v=cl(Math.round(v*1e4)/1e4,0,.2);if(v===S.B)return;S.B=v;sig()}
function setP(v){v=cl(Math.round(v),0,TPX);if(v===S.P)return;S.P=v;sig()}
function setL(v){v=cl(Math.round(v),20,TPX);if(v===S.L)return;S.L=v;sig()} // la cuba es de plástico: el límite no pasa de 60 °C
function liq(l){if(l===S.l)return;S.l=l;sig()}
function applyState(){D.lq=S.l;D.f=D.e=1;D.v=0;D.a=S.A;D.b=S.B;D.th=cl(-(ro(S.l,S.T)-lec())*SEN,-TOP,TOP);D.on=S.on;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.g>.99&&x.g<=1&&x.f>.999&&x.f<1.001&&x.T0>15&&x.T0<25))return;LAB={g:+x.g,f:+x.f,T0:+x.T0};const i=initState();S={l:s.l?1:0,P:Math.round(f('P',0,TPX,20)),T:f('T',15,TPX,20),Tb:f('Tb',15,TPX,20),A:Math.round(f('A',0,20,i.A)),B:f('B',0,.2,i.B),on:s.on===0?0:1,L:Math.round(f('L',20,TPX,TPX))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.42,.34],T:[-.46,.40],P:[-.42,.30]};
function layout(){}
// las pesas se arrastran a lo largo de su regla. La mayor, al soltarla, cae en la muesca más cercana
const corre=i=>({grab(h){const nz=V3(0,0,1),p0=planePt(nz,h.point);if(!p0)return null;const a0=D.a,b0=D.b;return {move(){const p=planePt(nz,h.point);if(!p)return;const d=-(p.x-p0.x)/LSC;DRG=i;if(i){D.b=cl(b0+d*.2,0,.2);S.B=Math.round(D.b*1e4)/1e4}else{D.a=cl(a0+d*20,0,20);S.A=Math.round(D.a)}sig()},end(){DRG=-1;invalidate()}}},dbl:()=>[enBra(i?xv(S.B,.2):xv(S.A/10,2),.008),.15,0,.10]});
const yT=T=>TER.g.localToWorld(V3(0,TER.y(T),0)).y; // altura a la que queda la raya de T
const vT=(q,k)=>()=>[q.g.localToWorld(V3(0,q.y(S[k]),0)),.20,-.3,.25];
const KEYS={tmo:{dbl:()=>[V3(TMX,PNY,TMF),.30,-.1,.10]},tkn:mando('tkn',{m:MX(KX,KY,TMF+.0024),R:.0245,r:.0146,a0:-135,a1:135,v0:0,v1:100,mx:TPX,g:()=>S.P,s:setP,sn:5,vis:[.24,-.1,.10]}),lkn:mando('lkn',{m:MX(SX,SY,TMF+.0024),R:.0180,r:.0086,a0:-90,a1:90,v0:20,v1:100,mx:TPX,g:()=>S.L,s:setL,sn:10,vis:[.24,-.1,.10]}),son:{tap(){S.on=S.on?0:1;sig()},dbl:false},ter:{dbl:vT(TER,'T')},teb:{dbl:vT(TEB,'Tb')},cub:{dbl:()=>[V3(BCX,.085,BCZ),.55,-.45,.42]},bra:{dbl:()=>[V3(PX+.060,PY+.006,0),.30,0,.10]},bal:{dbl:()=>[V3(PX+.070,PY-.060,0),.50,-.15,.18]},flo:{dbl:()=>[V3(TX,.075,0),.26,-.25,.12]},j0:corre(0),j1:corre(1)};
for(let i=0;i<2;i++)tag(JI[i].B,'j'+i);tag(TMO,'tmo');tag(TKB,'tkn');tag(LKB,'lkn');tag(TEC.B,'son');tag(BRB,'bra');tag(BAL,'bal');tag(FLO.B,'flo');tag(TER.B,'ter');tag(TEB.B,'teb');zonaV(SC,'flo',TRO,TY0,TH1,TX);zonaV(SC,'cub',[2*(BHX+BT),2*(BHZ+BT)],.001,BH,BCX,BCZ);
const HLG={tkn:[TKB],j0:[JI[0].B],j1:[JI[1].B]};

/* ================= las dos reglas, el fiel y el termómetro, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// La regla de abajo lleva un número cada dos muescas: en su recuadro caben los dos vecinos, y la pesa mayor se dibuja translúcida (velo) para que su gancho no los tape
const MPM=[...new Set(JI[0].B.casters.flatMap(q=>q.material))],velo=v=>{for(const m of MPM){m.transparent=v;m.opacity=v?.40:1}};
const RZ1=rz('La regla de arriba, de 0 a 0,2 gramos por centímetro cúbico, junto a la pesa menor','r1'),RZ2=rz('La regla de abajo, de 0 a 2 gramos por centímetro cúbico, junto a la pesa mayor','r1'),RZ3=rz('La punta del brazo frente a la punta fija','r2'),RZ4=rz('La columna del termómetro del tubo, junto a su escala','r3'),PIN=mkPin('pinL','','Las dos reglas de la balanza, el fiel y el termómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;BAL.g.visible=false;const o={near:.0088,far:.0036};drawOrtho(rectIn(RZ1,br),enBra(cl(xv(D.b,.2),-.040,.143),YF-.0008),FZ,UPY,.026,o);velo(true);drawOrtho(rectIn(RZ2,br),enBra(cl(xv(D.a/10,2),-.040,.143),.0010),FZ,UPY,.0315,o);velo(false);BAL.g.visible=true;
 drawOrtho(rectIn(RZ3,br),V3(PX+XF-.0010,PY+YF,0),FZ,UPY,.0170,{near:.0128,far:.0200});drawOrtho(rectIn(RZ4,br),TER.g.localToWorld(V3(0,TER.y(S.T),0)),FZ,UPY,.0125,{near:.012,far:.0055,bg:CLARO,e:['y',yT(10),yT(10.5)-yT(10)]});AG.visible=AUGON}});
PIN.el.append(fig('Regla de arriba (g/cm³)',RZ1),fig('Regla de abajo (g/cm³)',RZ2),fig('Fiel',RZ3),fig('T (°C)',RZ4));
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= las fuerzas (vista añadida: en el laboratorio no se ve) ================= */
// Azul, el empuje del líquido sobre el flotador, que levanta el extremo del brazo; naranjas, los pesos de las dos pesas, a la misma escala. Al correr una pesa hacia el flotador compensa el empuje
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);const ARR=[];
{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),mk=c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}};ARR.push(mk('#1f6fd0'));for(let i=0;i<2;i++)ARR.push(mk('#f0781c'))}
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0008;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const k=.046,w=2*HKD/LSC;setArr(ARR[0],FLO.position.clone(),V3(0,ro(D.lq,S.T)*D.e*k,0),.0013,.010);for(let i=0;i<2;i++)setArr(ARR[i+1],JI[i].g.position.clone().add(V3(0,i?-.0100:-.0060,.0085)),V3(0,-(i?.1:1)*w*k,0),i?.0004:.0011,i?.0016:.008)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
mcTabs(LQN.map((n,i)=>[i,n]),()=>S.l,liq,'Líquido');
mcSl(()=>({l:()=>'Pesa mayor',n:'Pesa mayor, en la regla de abajo: décimas de gramo por centímetro cúbico',a:0,b:20,s:1,f:1,g:()=>S.A,w:setA,hl:'j0'}));
mcSl(()=>({l:()=>'Pesa menor',n:'Pesa menor, en la regla de arriba: gramos por centímetro cúbico',a:0,b:.2,s:.0002,f:.0002,g:()=>S.B,w:setB,hl:'j1'}));
mcSl(()=>({l:()=>'Termostato',n:'Temperatura del termostato',a:0,b:TPX,s:1,f:1,g:()=>S.P,w:setP,hl:'tkn'}));
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,D,LAB:()=>LAB,LKN,setL,setP,setA,setB,liq,lec,ro,JI,BRA,xv,wSync,PX,PY,TX,YF,AGU,TER,TKN};
