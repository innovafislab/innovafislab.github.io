/* ================= estado ================= */
// Lo que cambia de un tubo a otro y se conserva durante la sesión: desplazamiento de la curva por los potenciales de contacto (V), separación de los primeros mínimos (V), corriente del tubo (nA), calibración del polímetro y tensión a la que el tubo se descarga a 175 °C (V)
function newLab(){const u=a=>(rnd()-.5)*a;return {uc:1.2+.9*rnd(),de:4.72+.06*rnd(),ki:4.6*(1+u(.3)),g:1+u(.006),ub:63+u(5)}}
let LAB=newLab();const SESV=2,TMIN=140,TMAX=200;
// al abrir, todo encendido y caliente: la estufa a 175 °C, el cátodo caldeado, la rampa de 0 a 60 V, la curva en el osciloscopio y el polímetro en el alcance de 200 V
//@@FILE ../cua-fra/ana.js
const DIA=()=>S.d; // la posición del selector del polímetro (la pide tfe_polc.js)
const initState=()=>({uf:8,ug:0,um:0,ux:60,ue:1.5,pe:1,gn:1,man:0,uo:1,ts:175,oh:1,xs:2,ys:2,oo:1,on:1,d:pdi('DCV200'),os:Object.assign({},OSI)});
let S=initState();
//@@FILE ../cua-fra/hg.js
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
// tb: temperatura de la estufa; fc: caldeo del cátodo, que tarda un poco en seguir al mando; hot: el calentador está dando calor; des: descarga del tubo (0 a 1)
const D={tb:175,fc:8,hot:0,cy:0,des:0,fl:0,tm:0,td:0,tr:[],ver:0,key:'',s:'',A:{},pk:{mb:0,pb:0,mas:0,men:0},ov:0,lib:0,UA:0,I:0,L:-1,TB:-1};
const loU=()=>S.uo?S.um:0,hiU=()=>S.uo?Math.max(S.um,S.ux):0,UEf=()=>S.uo?S.pe*S.ue:0; // con el aparato de control apagado (uo: 0), no da ninguna tensión
function fis(dt){const q=(v,o,t)=>{const n=v+(o-v)*(1-Math.exp(-dt/t));return Math.abs(o-n)<.02?o:n};
 D.tb=S.oh?q(D.tb,S.ts,16):q(D.tb,23,90);D.fc=q(D.fc,S.uo?S.uf:0,2.6);
 // el regulador: mientras falta calor, el calentador sigue encendido; ya en su temperatura, da un golpe de calor de vez en cuando
 D.cy=(D.cy+dt)%8.6;const h=S.oh&&(D.tb<S.ts-1.5||D.tb<S.ts+1.5&&D.cy<2.3)?1:0;D.hot=h;
 D.UA=S.man?loU():(loU()+hiU())/2;D.I=fhI(D.UA,D.tb,D.fc,UEf());const a=(S.man?loU():hiU())-UB();D.des=D.fc>3.2&&a>0?1-Math.exp(-a/1.6):0}
function lee(){const p=PDI[S.d],w=hiU()-loU(),v=p.fn==='OHM'?null:p.fn==='DCV'?(S.man?loU():D.UA+w*.003*gau())*LAB.g*(1+gau()*1.5e-4):p.fn==='ACV'&&!S.man?w/3.4641*LAB.g*(1+gau()*1e-3):0,s=pLee(v,p),c=s!==D.s;D.s=s;return c}
// lo que se ve encendido: el cátodo, rojo anaranjado según su caldeo, y la descarga, azulada y temblorosa
function luces(f){const L=sst(3,9,D.fc),q=D.des*(S.man?1:.55)*(.55+.45*D.fl);if(!f&&Math.abs(L-D.L)<.004&&Math.abs(q-D.TB)<.004)return false;D.L=L;D.TB=q;EST.cat.material.color.setRGB(.07+.93*Math.pow(L,.7),.05+.50*Math.pow(L,1.5),.045+.16*Math.pow(L,2.6));EST.des.visible=q>.01;EST.des.material.uniforms.uC.value.setRGB(.42*q,.55*q,1.0*q);EST.uG.value.set(.10*q+.05*L,.14*q+.016*L,.30*q+.004*L);
 const k=q>.02;EST.res.pon(k?[.30*q,.40*q,.85*q]:[.40*L,.13*L,.03*L],k?.030+.060*q:L>.02?.010+.012*L:0);return true}
drawView=(f=>function(cam,...a){if(cam===CAM){EST.res.mira();if(EST.el)EST.el.mira()}return f(cam,...a)})(drawView);
// en cada fotograma: lo que se está moviendo. Las lecturas se renuevan unas tres veces por segundo, como en los aparatos
function paso(dt){let mv=false;if(dt>0){fis(dt);D.tm-=dt;D.td-=dt;tRel=performance.now();if(D.tm<=0){D.tm=.36;if(lee())mv=true}}
 if((D.des>0||D.lib?D.td<=0:true)&&traza())mv=true;if(luces())mv=true;if(D.des>0||D.lib)mv=true;
 for(const k in D.pk)if(D.pk[k]>0){D.pk[k]=Math.max(0,D.pk[k]-dt/.16);mv=true}
 if(giros(dt))mv=true;if(GOL.paso(dt)){mv=true;UNI.asa.rotation.x=GOL.y(8.4,3.0,.030)}if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// con todo quieto solo cambian las cifras: se redibuja nada más ese trozo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);if(dt<.3)return;tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;fis(dt);const c=lee(),h=D.hot,l=traza(),k=luces();if(l||k||D.des>0||D.lib){D.h0=h;wSync();invalidate();return}if(c||h!==D.h0||UNI.D.s!==lcdU()||EST.D.s!==lcdE()){D.h0=h;wSync();invalidate()}},120);
/* ================= todo en su sitio ================= */
const cm=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−'),lcdU=()=>[S.uo,cm(S.ug),cm(S.um),cm(S.ux),S.man?'manual':'rampa',cm(S.pe*S.ue),cm(S.uf)].join('|'),lcdE=()=>[S.oh,Math.round(D.tb),S.ts].join('|');
const ANG=()=>{const o={};for(const k in UKN)o['u'+k]=UNI.ang(k,S[k]);o.ox=-vdA(S.xs)*DEG;o.oy=-vdA(S.ys)*DEG;for(const k in OSC.m)o['w'+k]=-osA(k)*DEG;return o},KG={ox:OSC.k[0].g,oy:OSC.k[1].g},osF=k=>k==='bv'||k==='v1'||k==='v2',osA=k=>k==='t'?tdA(S.os.t):osF(k)?-135+270*S.os[k]:135*S.os[k];for(const k in OSC.m)KG['w'+k]=OSC.m[k].g;for(const k in UKN)KG['u'+k]=UNI.k[k].g;
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
function layout(){const l=LY(),p=(g,q)=>{g.position.set(q[0],0,q[1]);g.rotation.y=q[2]};p(UNI.g,l.uni);p(EST.g,l.est);p(OSC.g,l.osc);M1.at(...l.m1);for(const k in CBS)CBS[k].g.visible=(k==='T')===TALL;augVe();const [x,z,a]=l.m1,[u,r]=l.rot;ROT.position.set(x+Math.sin(a)*r+u,0,z+Math.cos(a)*r);ROT.rotation.y=a;SC.updateMatrixWorld(true);DESK.extra.length=0;for(const [g,m,X,Y,Z] of[[EST.g,null,[-.091,.091],[.004,HT],[-HO.D,.012]],[UNI.g,unM,[-.105,.105],[0,UN.H],[-UN.D,.004]],[OSC.g,OCM,[-OC.W/2,OC.W/2],[0,OC.H],[-OC.D,.004]]])for(const x of X)for(const y of Y)for(const z of Z){const v=V3(x,y,z);if(m)v.applyMatrix4(m);DESK.extra.push(v.applyMatrix4(g.matrixWorld))}wSync()}
function wSync(){UNI.D.set(lcdU());EST.D.set(lcdE());M1.pon(S.d,!!S.on,D.s);EST.pon(S.oh,D.hot);UNI.red.pon(S.uo);if(D.oo!==S.oo){D.oo=S.oo;OSC.pon(S.oo)}if(D.ow!==D.ov){D.ow=D.ov;for(const k in OSC.c)OSC.c[k].pon(S.os[k]);for(const k in OSC.t)OSC.t[k].hun(S.os[k])}for(const [k,o] of[['mb',UNI],['pb',UNI],['mas',EST],['men',EST]])o.bt[k].g.position.z=-.0026*D.pk[k];}

/* ================= lo que se oye ================= */
// zumba el transformador del aparato de control, y el relé del termostato enciende y apaga la estufa. La descarga del tubo no se oye
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),uni:()=>PSO.w(UNI.g,0,.07,0),est:()=>PSO.w(EST.g,0,.05,0),tub:()=>PSO.w(EST.g,0,.21,0),osc:()=>PSO.w(OSC.g,.06,.13,0),m:()=>PSO.w(M1.G,0,.08,0)};
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
function setU(k,v){v=cl(v,0,UMX[k]);v=k==='gn'?Math.round(v*200)/200:Math.round(v*10)/10;if(v===S[k])return;S[k]=v;D.tm=Math.min(D.tm,.12);sig()}
function setMan(v){v=v?1:0;D.pk.mb=1;SON.boton(PSO.uni());if(v===S.man){sig();return}S.man=v;D.tm=0;sig()}
function setPe(){S.pe=-S.pe;D.pk.pb=1;SON.boton(PSO.uni());sig()}
function setTs(v){v=cl(Math.round(v),TMIN,TMAX);if(v===S.ts)return;S.ts=v;sig()}
function pulT(d){D.pk[d>0?'mas':'men']=1;SON.tecla(PSO.est(),.8);setTs(S.ts+d);sig()}
function setUo(){S.uo=S.uo?0:1;SON.interruptor(PSO.uni());D.tm=0;D.key='';sig()}
function setOh(){S.oh=S.oh?0:1;SON.interruptor(PSO.est());sig()}
function setM(v){if(v===S.d)return;S.d=v;SON.selector(PSO.m());D.tm=0;lee();sig()}
function applyState(){D.ov++;D.tb=S.oh?S.ts:23;D.fc=S.uo?S.uf:0;D.cy=4;D.hot=0;D.h0=0;D.A={};fis(1e-4);D.s='';lee();traza(true);giros(0);luces(true);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('uc',1.1,2.2)&&n('de',4.7,4.8)&&n('ki',3.8,5.4)&&n('g',.99,1.01)&&n('ub',60,66)))return;const f=(v,a,b,d)=>isFinite(+v)&&v!==null?cl(+v,a,b):d,e=(v,b,d)=>Math.round(f(v,0,b,d)),o=initState();LAB={};for(const k of['uc','de','ki','g','ub'])LAB[k]=+x[k];S={};for(const k of['uf','ug','um','ux','ue','gn'])S[k]=f(s[k],0,UMX[k],o[k]);S.pe=s.pe<0?-1:1;for(const k of['man','uo','oh','oo','on'])S[k]=s[k]===undefined?o[k]:s[k]?1:0;S.ts=Math.round(f(s.ts,TMIN,TMAX,o.ts));S.xs=e(s.xs,9,2);S.ys=e(s.ys,9,2);S.d=e(s.d,PDI.length-1,o.d);S.os={};const q=s.os||{};for(const k in OSI)S.os[k]=k==='t'?e(q[k],20,20):OSC.c[k]?e(q[k],OSC.c[k].n-1,OSI[k]):OSC.t[k]?(q[k]?1:0):f(q[k],osF(k)?0:-1,1,OSI[k])}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.0,.38],T:[-.06,.36],P:[.0,.36]};
const cerca=(g,x,y,z,d,a,e)=>()=>[PSO.w(g,x,y,z),d,g.rotation.y+a,e];
// con las ventanitas arriba (móvil de pie), lo que se mira se centra en lo que queda libre debajo
const bajo=f=>()=>{const v=f();if(PM()&&VEN.k==='vds'){const b=box.getBoundingClientRect();v[0].y+=(PIN.el.getBoundingClientRect().bottom-b.top)*v[1]*Math.tan(CAM.fov*Math.PI/360)/b.height}return v};
// el osciloscopio, de frente: la pantalla y los mandos de los dos canales, en el hueco que dejan las ventanitas
const vOsc=()=>{const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),R=[FGU,FGE].map(e=>e.getBoundingClientRect()).filter(q=>q.width),mw=.318,mh=.152,L=(!R.length?[[0,0,46]]:VEN.k==='vds'?[[0,0,Math.max(...R.map(q=>q.bottom))-b.top+6]]:[[Math.max(...R.map(q=>q.right))-b.left+8,0,46],[0,b.bottom-Math.min(...R.map(q=>q.top))+6,46]]).map(([iz,ab,ar])=>({iz,ab,ar,m:Math.max(mw/Math.max(9,W-iz-10),mh/Math.max(9,H-ab-ar-6))})).sort((u,v)=>u.m-v.m)[0],m=L.m,dx=-L.iz/2*m,dy=(L.ab-L.ar)/2*m;return [ocX(dx,.0700-dy,0).premultiply(OSC.g.matrixWorld).elements.slice(12,15),m*H/(2*Math.tan(CAM.fov*DEG/2)),LY().osc[2],TALL?.46:.34]}; // desde un poco más arriba que la perpendicular, por encima del aparato de control
const KEYS={uni:{dbl:cerca(UNI.g,0,.080,0,.44,0,.16)},est:{dbl:cerca(EST.g,0,.158,0,.92,0,.12)},vt1:{dbl:bajo(cerca(EST.g,0,.214,HTX.z,.25,-Math.PI/2,.10))},vt2:{dbl:bajo(cerca(EST.g,0,.214,HTX.z,.27,Math.PI,.10))},osc:{dbl:vOsc,tal:()=>true},mb:{tap:()=>setMan(!S.man),dbl:false},pb:{tap:setPe,dbl:false},sw:{tap:setOh,dbl:false},usw:{tap:setUo,dbl:false},opw:{tap:setOo,dbl:false}};
for(const k in UKN)mando('u'+k,UNI.k[k],'uni',()=>UNI.ang(k,S[k]),a=>setU(k,(cl(a,-135,135)+135)/270*UMX[k]),.0125,.0072);
//@@FILE ../cua-fra/ana_k.js
pMando(M1,'p0',()=>S.d,setM,()=>{S.on=S.on?0:1;SON.boton(PSO.m(),.8);sig()});
// los pulsadores de la temperatura: mientras se mantienen apretados, sigue cambiando
for(const [k,d] of[['mas',1],['men',-1]])KEYS[k]={grab(){pulT(d);let t=setTimeout(()=>{t=setInterval(()=>{D.pk[k]=1;setTs(S.ts+d)},90)},420);return {move(){},end(){clearTimeout(t);clearInterval(t)}}},dbl:false};
tag(UNI.B,'uni');tag(UNI.Bb,'uni');tag(UNI.P,'uni');tag(EST.B,'est');tag(OSC.B,'osc');// las ventanas de la estufa: por ellas se ve el tubo
for(const [k,m] of[['vt1',MX(-HO.W/2-.0006,HB+.138,-HO.D/2,0,-Math.PI/2)],['vt2',MX(0,HB+.138,-HO.D-.0010,0,Math.PI)]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.058,.110),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};EST.g.add(q)}
for(const b of EST.swB)tag(b,'sw');tag(OSC.btn.B,'opw');for(const k of['mb','pb']){tag(UNI.bt[k].B,k);tocable(UNI.bt[k].g.parent,k,.0078)}for(const k of['mas','men']){tag(EST.bt[k].B,k);tocable(EST.bt[k].g.parent,k,.0082)}tocable(EST.sw,'sw',.0095);tag(UNI.red.B,'usw');tocable(UNI.red.g.parent,'usw',.0100);tocable(OSC.btn.g.parent,'opw',.0062);
for(const [p,k] of[[OSC.P,'osc'],[UNI.P,'uni'],[EST.P,'est']]){p.userData.k=k;p.userData.pick=true}
const HLG={uf:[UNI.k.uf.B],um:[UNI.k.um.B],ux:[UNI.k.ux.B],ue:[UNI.k.ue.B],ts:[EST.bt.mas.B,EST.bt.men.B]};

/* ================= las dos pantallas azules, de cerca ================= */
// Solo las que no se leen a simple vista: la del aparato de control y la de la estufa. La del osciloscopio y la del polímetro se ven en los propios aparatos
const fig=(t,el,k)=>{const g=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=t;g.className=k;g.append(el,c);return g},FGU=fig('Control (V)',UNI.D.dom(),'fu'),FGE=fig('Estufa (°C)',EST.D.dom(),'fe'),PIN=mkPin('pinL','','Las pantallas del aparato de control y de la estufa, de cerca',{cls:'lect fix'});PIN.el.append(FGU,FGE);for(const [g,o] of[[FGU,UNI],[FGE,EST]])sobra(g.querySelector('canvas'),o.P);
const VEN=ventanitas(PIN,{port:['viz','vfi'],movil:['vds'],tumb:['viz']});

//@@FILE ../cua-fra/aug.js

const FHN=3.76,FHL=false,fhE=()=>D.fc<3?0:Math.exp(.45*(D.fc-8)),fhA=()=>cl(.78*Math.exp((D.tb-175)*.022),.25,1); // lo que cambia de un tubo a otro en el dibujo de la guía (fhz.js)
//@@FILE ../cua-fra/fhz.js

/* ================= panel ================= */
const sl=(k,t,n,b,hl)=>mcSl(()=>({l:()=>t,n,a:0,b,s:.1,f:.1,g:()=>S[k],w:v=>setU(k,v),hl}));
sl('um','<i>U</i><sub>mín</sub>','Tensión de aceleración mínima',80,'um');sl('ux','<i>U</i><sub>máx</sub>','Tensión de aceleración máxima',80,'ux');sl('uf','Caldeo <i>U</i><sub>F</sub>','Tensión de caldeo',12,'uf');sl('ue','Frenado <i>U</i><sub>e</sub>','Tensión de frenado',12,'ue');mcSl(()=>({l:()=>'Estufa',n:'Temperatura de la estufa',a:TMIN,b:TMAX,s:1,f:1,g:()=>S.ts,w:setTs,hl:'ts'}));
{const IO='<span>Osciloscopio</span>';
 mcActs([{h:()=>IO,go:true,on:()=>{const v=vOsc();zoomTo('osc',V3(...v[0]),v[1],v[2],v[3]);mcSync()}},{h:()=>'<span>Modo: '+(S.man?'manual':'rampa')+'</span>',act:()=>!!S.man,on:()=>setMan(!S.man)},{h:()=>'<span><i>V</i> <small>'+PDI[S.d].al+'</small></span>',on:()=>{const a=M1.cerca(PM()&&TALL?1.02:1.12);zoomTo('p0',a[0],a[1],a[2],a[3])}}])}
//@@FILE ayu.js
const API={FHV:()=>FHV,fhzPaso,fhzLee,AYU:()=>AYU,SON,CUM,CUB,CUV,D,M1,PDI,pdi,UNI,EST,OSC,setU,setV,setMan,setPe,setTs,setUo,setOh,setOo,setO,OSI,setM,fis,lee,traza,luces,wSync,GOL,CBC,CLV,lay:LAY,LAB:()=>LAB,nOf,fhI,vOsc,VEN,mide:()=>{fis(1e-4);lee();traza(true);wSync()}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
