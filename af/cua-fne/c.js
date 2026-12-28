/* ================= estado ================= */
// Lo que cambia de un tubo a otro y se conserva durante la sesión: desplazamiento de la curva por los potenciales de contacto (V), separación de los primeros mínimos (V), corriente del tubo (nA) y calibración del polímetro
function newLab(){const u=a=>(rnd()-.5)*a;return {uc:2.0+u(1.2),de:18.0+u(.12),ki:8.3*(1+u(.16)),g:1+u(.006)}}
let LAB=newLab();const SESV=1;
// al abrir, todo encendido y caliente: el cátodo caldeado, la rampa de 0 a 80 V, la curva en el osciloscopio y el polímetro en el alcance de 200 V
//@@FILE ../cua-fra/ana.js
const DIA=()=>S.d; // la posición del selector del polímetro (la pide tfe_polc.js)
const initState=()=>({uf:10,ug:5,um:0,ux:80,ue:7.5,pe:1,gn:1,man:0,uo:1,xs:2,ys:2,oo:1,on:1,d:pdi('DCV200'),os:Object.assign({},OSI)});
let S=initState();
//@@FILE ne.js
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
// fc: caldeo del cátodo, que tarda un poco en seguir al mando; des: descarga entre el cátodo y la rejilla de control, por exceso de caldeo (0 a 1). tb: no se usa; lo pide el osciloscopio, que es el de la práctica del mercurio
const D={tb:0,fc:10,des:0,fl:1,tm:0,td:0,tr:[],ver:0,key:'',s:'',A:{},pk:{mb:0,pb:0},ov:0,lib:0,UA:0,I:0,luz:''};
const loU=()=>S.uo?S.um:0,hiU=()=>S.uo?Math.max(S.um,S.ux):0,UEf=()=>S.uo?S.pe*S.ue:0; // con el aparato de control apagado (uo: 0), no da ninguna tensión
function fis(dt){const q=(v,o,t)=>{const n=v+(o-v)*(1-Math.exp(-dt/t));return Math.abs(o-n)<.02?o:n};D.fc=q(D.fc,S.uo?S.uf:0,2.6);
 D.UA=S.man?loU():(loU()+hiU())/2;const a=S.uo?D.fc+.35*(S.ug-5)-11.5:-1;D.des=a>0&&S.ug>.5?1-Math.exp(-a/.5):0;D.I=fhI(D.UA,0,D.fc,UEf())}
function lee(){const p=PDI[S.d],w=hiU()-loU(),v=p.fn==='OHM'?null:p.fn==='DCV'?(S.man?loU():D.UA+w*.003*gau())*LAB.g*(1+gau()*1.5e-4):p.fn==='ACV'&&!S.man?w/3.4641*LAB.g*(1+gau()*1e-3):0,s=pLee(v,p),c=s!==D.s;D.s=s;return c}
// lo que se ve encendido: el cátodo, rojo anaranjado según su caldeo, y el neón, que brilla en capas entre la rejilla de control y el ánodo; con demasiado caldeo, también entre el cátodo y la rejilla
function luces(f){const key=[S.uo,S.um,S.ux,S.man,S.ug,D.fc.toFixed(1),D.des.toFixed(2),D.des>0?D.fl.toFixed(2):0].join('|');if(key===D.luz&&!f)return false;D.luz=key;
 const L=sst(4,11,D.fc),e=emi(D.fc,S.uo?S.ug:0),k=1.15*Math.pow(Math.min(3,e),.55)*(D.des>0?D.fl:1),P=perfil();let s=0;for(const v of P)s+=v/64;
 NEO.cat.material.color.setRGB(.10+.90*Math.pow(L,.7),.06+.44*Math.pow(L,1.5),.04+.14*Math.pow(L,2.6));NEO.gas.pon(P,k*(S.man?1.7:3.2));NEO.des.pon(P.fill(1),D.des*2.6*D.fl);
 const q=Math.min(1,s*k*2.2)+.8*D.des;NEO.uG.value.set(.40*q+.05*L,.13*q+.014*L,.025*q+.003*L);return true}
drawView=(f=>function(cam,...a){if(cam===CAM&&NEO.el)NEO.el.mira();return f(cam,...a)})(drawView);
// en cada fotograma: lo que se está moviendo. Las lecturas se renuevan unas tres veces por segundo, como en los aparatos
function paso(dt){let mv=false;if(dt>0){fis(dt);D.tm-=dt;D.td-=dt;tRel=performance.now();if(D.tm<=0){D.tm=.36;if(lee())mv=true}}
 if((D.des>0||D.lib?D.td<=0:true)&&traza())mv=true;if(luces())mv=true;if(D.des>0||D.lib)mv=true;
 for(const k in D.pk)if(D.pk[k]>0){D.pk[k]=Math.max(0,D.pk[k]-dt/.16);mv=true}
 if(giros(dt))mv=true;if(GOL.paso(dt)){mv=true;UNI.asa.rotation.x=GOL.y(8.4,3.0,.030)}if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// con todo quieto solo cambian las cifras: se redibuja nada más ese trozo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);if(dt<.3)return;tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;fis(dt);const c=lee(),l=traza(),k=luces();if(l||k||c||D.des>0||D.lib||UNI.D.s!==lcdU()){wSync();invalidate()}},120);
/* ================= todo en su sitio ================= */
const cm=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−'),lcdU=()=>[S.uo,cm(S.ug),cm(S.um),cm(S.ux),S.man?'manual':'rampa',cm(S.pe*S.ue),cm(S.uf)].join('|');
const ANG=()=>{const o={};for(const k in UKN)o['u'+k]=UNI.ang(k,S[k]);o.ox=-vdA(S.xs)*DEG;o.oy=-vdA(S.ys)*DEG;for(const k in OSC.m)o['w'+k]=-osA(k)*DEG;return o},KG={ox:OSC.k[0].g,oy:OSC.k[1].g},osF=k=>k==='bv'||k==='v1'||k==='v2',osA=k=>k==='t'?tdA(S.os.t):osF(k)?-135+270*S.os[k]:135*S.os[k];for(const k in OSC.m)KG['w'+k]=OSC.m[k].g;for(const k in UKN)KG['u'+k]=UNI.k[k].g;
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
function layout(){const l=LY(),p=(g,q)=>{g.position.set(q[0],0,q[1]);g.rotation.y=q[2]};p(UNI.g,l.uni);p(NEO.g,l.tub);p(OSC.g,l.osc);M1.at(...l.m1);for(const k in CBS)CBS[k].g.visible=(k==='T')===TALL;augVe();const [x,z,a]=l.m1,[u,r]=l.rot;ROT.position.set(x+Math.sin(a)*r+u,0,z+Math.cos(a)*r);ROT.rotation.y=a;SC.updateMatrixWorld(true);DESK.extra.length=0;for(const [g,m,X,Y,Z] of[[NEO.g,null,[-NE.W/2,NE.W/2],[0,NE.H],[-NE.D/2,NE.D/2]],[NEO.g,null,[-.02,.02],[NE.YC,NE.YC+.045],[-.02,.02]],[UNI.g,unM,[-.105,.105],[0,UN.H],[-UN.D,.004]],[OSC.g,OCM,[-OC.W/2,OC.W/2],[0,OC.H],[-OC.D,.004]]])for(const x of X)for(const y of Y)for(const z of Z){const v=V3(x,y,z);if(m)v.applyMatrix4(m);DESK.extra.push(v.applyMatrix4(g.matrixWorld))}wSync()}
function wSync(){UNI.D.set(lcdU());M1.pon(S.d,!!S.on,D.s);UNI.red.pon(S.uo);if(D.oo!==S.oo){D.oo=S.oo;OSC.pon(S.oo)}if(D.ow!==D.ov){D.ow=D.ov;for(const k in OSC.c)OSC.c[k].pon(S.os[k]);for(const k in OSC.t)OSC.t[k].hun(S.os[k])}for(const k of['mb','pb'])UNI.bt[k].g.position.z=-.0026*D.pk[k];}

/* ================= lo que se oye ================= */
// las perillas, las teclas y los interruptores. Ni el tubo ni los aparatos hacen ruido
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),uni:()=>PSO.w(UNI.g,0,.07,0),tub:()=>PSO.w(NEO.g,0,.10,0),osc:()=>PSO.w(OSC.g,.06,.13,0),m:()=>PSO.w(M1.G,0,.08,0)};
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
function setU(k,v){v=cl(v,0,UMX[k]);v=k==='gn'?Math.round(v*200)/200:Math.round(v*10)/10;if(v===S[k])return;S[k]=v;D.tm=Math.min(D.tm,.12);sig()}
function setMan(v){v=v?1:0;D.pk.mb=1;SON.boton(PSO.uni());if(v===S.man){sig();return}S.man=v;D.tm=0;sig()}
function setPe(){S.pe=-S.pe;D.pk.pb=1;SON.boton(PSO.uni());sig()}
function setUo(){S.uo=S.uo?0:1;SON.interruptor(PSO.uni());D.tm=0;D.key='';sig()}
function setM(v){if(v===S.d)return;S.d=v;SON.selector(PSO.m());D.tm=0;lee();sig()}
function applyState(){D.ov++;D.fc=S.uo?S.uf:0;D.A={};D.luz='';fis(1e-4);D.s='';lee();traza(true);giros(0);luces(true);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('uc',1.3,2.7)&&n('de',17.9,18.1)&&n('ki',7.4,9.2)&&n('g',.99,1.01)))return;const f=(v,a,b,d)=>isFinite(+v)&&v!==null?cl(+v,a,b):d,e=(v,b,d)=>Math.round(f(v,0,b,d)),o=initState();LAB={};for(const k of['uc','de','ki','g'])LAB[k]=+x[k];S={};for(const k of['uf','ug','um','ux','ue','gn'])S[k]=f(s[k],0,UMX[k],o[k]);S.pe=s.pe<0?-1:1;for(const k of['man','uo','oo','on'])S[k]=s[k]===undefined?o[k]:s[k]?1:0;S.xs=e(s.xs,9,2);S.ys=e(s.ys,9,2);S.d=e(s.d,PDI.length-1,o.d);S.os={};const q=s.os||{};for(const k in OSI)S.os[k]=k==='t'?e(q[k],20,20):OSC.c[k]?e(q[k],OSC.c[k].n-1,OSI[k]):OSC.t[k]?(q[k]?1:0):f(q[k],osF(k)?0:-1,1,OSI[k])}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.0,.38],T:[.0,.42],P:[.0,.36]};
const cerca=(g,x,y,z,d,a,e)=>()=>[PSO.w(g,x,y,z),d,g.rotation.y+a,e];
// el osciloscopio, de frente: la pantalla y los mandos de los dos canales, en el hueco que dejan las ventanitas
const vOsc=()=>{const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),R=[FGU].map(e=>e.getBoundingClientRect()).filter(q=>q.width),mw=.318,mh=.152,L=(!R.length?[[0,0,46]]:VEN.k==='vds'?[[0,0,Math.max(...R.map(q=>q.bottom))-b.top+6]]:[[Math.max(...R.map(q=>q.right))-b.left+8,0,46],[0,b.bottom-Math.min(...R.map(q=>q.top))+6,46]]).map(([iz,ab,ar])=>({iz,ab,ar,m:Math.max(mw/Math.max(9,W-iz-10),mh/Math.max(9,H-ab-ar-6))})).sort((u,v)=>u.m-v.m)[0],m=L.m,dx=-L.iz/2*m,dy=(L.ab-L.ar)/2*m;return [ocX(dx,.0700-dy,0).premultiply(OSC.g.matrixWorld).elements.slice(12,15),m*H/(2*Math.tan(CAM.fov*DEG/2)),LY().osc[2],TALL?.46:.34]}; // desde un poco más arriba que la perpendicular, por encima del aparato de control
const KEYS={uni:{dbl:cerca(UNI.g,0,.080,0,.44,0,.16)},ne:{dbl:cerca(NEO.g,0,.105,0,.52,0,.24)},nv:{dbl:()=>cerca(NEO.g,PM()?0:.20*.110*Math.tan(CAM.fov*DEG/2)*CAM.aspect,NE.YV-.001,NE.R,.110,0,.05)()},osc:{dbl:vOsc,tal:()=>true},mb:{tap:()=>setMan(!S.man),dbl:false},pb:{tap:setPe,dbl:false},usw:{tap:setUo,dbl:false},opw:{tap:setOo,dbl:false}};
for(const k in UKN)mando('u'+k,UNI.k[k],'uni',()=>UNI.ang(k,S[k]),a=>setU(k,(cl(a,-135,135)+135)/270*UMX[k]),.0125,.0072);
//@@FILE ../cua-fra/ana_k.js
pMando(M1,'p0',()=>S.d,setM,()=>{S.on=S.on?0:1;SON.boton(PSO.m(),.8);sig()});
tag(UNI.B,'uni');tag(UNI.Bb,'uni');tag(UNI.P,'uni');for(const b of[NEO.B,NEO.C,NEO.P])tag(b,'ne');tag(OSC.B,'osc');// la mirilla del cilindro: por ella se ve el tubo
{const q=new THREE.Mesh(new THREE.CircleGeometry(NE.RV+.004,24),new THREE.MeshBasicMaterial({visible:false}));q.position.set(0,NE.YV,NE.R+.0012);q.userData={pick:true,k:'nv',noFit:true};NEO.g.add(q)}
tag(OSC.btn.B,'opw');for(const k of['mb','pb']){tag(UNI.bt[k].B,k);tocable(UNI.bt[k].g.parent,k,.0078)}tag(UNI.red.B,'usw');tocable(UNI.red.g.parent,'usw',.0100);tocable(OSC.btn.g.parent,'opw',.0062);
for(const [p,k] of[[OSC.P,'osc'],[UNI.P,'uni']]){p.userData.k=k;p.userData.pick=true}
const HLG={uf:[UNI.k.uf.B],um:[UNI.k.um.B],ux:[UNI.k.ux.B],ue:[UNI.k.ue.B],ug:[UNI.k.ug.B]};

/* ================= la pantalla azul, de cerca ================= */
// Solo la del aparato de control, que no se lee a simple vista. La del osciloscopio y la del polímetro se ven en los propios aparatos
const fig=(t,el,k)=>{const g=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=t;g.className=k;g.append(el,c);return g},FGU=fig('Control (V)',UNI.D.dom(),'fu'),PIN=mkPin('pinL','','La pantalla del aparato de control, de cerca',{cls:'lect fix'});PIN.el.append(FGU);sobra(FGU.querySelector('canvas'),UNI.P);
const VEN=ventanitas(PIN,{port:['viz','vfi','vcs'],movil:['vis'],tumb:['viz']});

//@@FILE aug.js

const FHN=4.3,FHL=true,fhE=()=>{const e=emi(D.fc,S.ug);return e<.004?0:Math.sqrt(e)},fhA=()=>.78; // lo que cambia de un tubo a otro en el dibujo de la guía (fhz.js)
//@@FILE ../cua-fra/fhz.js

/* ================= panel ================= */
const sl=(k,t,n,b,hl)=>mcSl(()=>({l:()=>t,n,a:0,b,s:.1,f:.1,g:()=>S[k],w:v=>setU(k,v),hl}));
sl('um','<i>U</i><sub>mín</sub>','Tensión de aceleración mínima',80,'um');sl('ux','<i>U</i><sub>máx</sub>','Tensión de aceleración máxima',80,'ux');sl('uf','Caldeo <i>U</i><sub>F</sub>','Tensión de caldeo',12,'uf');sl('ug','Rejilla <i>U</i><sub>G</sub>','Tensión de la rejilla de control',12,'ug');sl('ue','Frenado <i>U</i><sub>e</sub>','Tensión de frenado',12,'ue');
{const IO='<span>Osciloscopio</span>';
 mcActs([{h:()=>IO,go:true,on:()=>{const v=vOsc();zoomTo('osc',V3(...v[0]),v[1],v[2],v[3]);mcSync()}},{h:()=>'<span>Tubo</span>',on:()=>{const v=KEYS.nv.dbl();zoomTo('nv',v[0],v[1],v[2],v[3]);mcSync()}},{h:()=>'<span>Modo: '+(S.man?'manual':'rampa')+'</span>',act:()=>!!S.man,on:()=>setMan(!S.man)},{h:()=>'<span><i>V</i> <small>'+PDI[S.d].al+'</small></span>',on:()=>{const a=M1.cerca(PM()&&TALL?1.02:1.12);zoomTo('p0',a[0],a[1],a[2],a[3])}}])}
//@@FILE ayu.js
const API={FHV:()=>FHV,fhzPaso,fhzLee,AYU:()=>AYU,SON,CUM,CUB,CUV,D,M1,PDI,pdi,UNI,NEO,OSC,setU,setV,setMan,setPe,setUo,setOo,setO,OSI,setM,fis,lee,traza,luces,wSync,GOL,CBC,CLV,lay:LAY,LAB:()=>LAB,nOf,uN,fhI,emi,capas,perfil,vOsc,VEN,mide:()=>{fis(1e-4);lee();traza(true);wSync()}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
