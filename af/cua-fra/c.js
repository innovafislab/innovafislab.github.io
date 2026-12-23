/* ================= estado ================= */
// Lo que cambia de un tubo a otro y se conserva durante la sesión: desplazamiento de la curva por los potenciales de contacto (V), separación de los primeros mínimos (V), corriente del tubo (nA), calibración del polímetro y tensión a la que el tubo se descarga a 175 °C (V)
function newLab(){const u=a=>(rnd()-.5)*a;return {uc:1.2+.9*rnd(),de:4.72+.06*rnd(),ki:4.6*(1+u(.3)),g:1+u(.006),ub:63+u(5)}}
let LAB=newLab();const SESV=2,TMIN=140,TMAX=200;
// al abrir, todo encendido y caliente: la estufa a 175 °C, el cátodo caldeado, la rampa de 0 a 60 V, la curva en el osciloscopio y el polímetro en el alcance de 200 V
const initState=()=>({uf:8,ug:0,um:0,ux:60,ue:1.5,pe:1,gn:1,man:0,ts:175,oh:1,xs:2,ys:2,oo:1,on:1,d:pdi('DCV200')});
let S=initState();
/* ================= física ================= */
// Corriente del colector según la tensión de aceleración. Cada vez que los electrones reúnen la energía de excitación del mercurio (unos 4,9 eV) la ceden en un choque y la corriente cae: los mínimos quedan en
// U_n = uc + de·n + 0,015·n(n+1) (la separación crece un poco con el orden, como en el tubo real). Entre dos mínimos la corriente sube despacio y cae deprisa.
// Más temperatura: más vapor, menos corriente y mínimos más hondos. Más tensión de frenado: menos corriente y mínimos más hondos. Por encima de cierta tensión, tanto menor cuanto más frío está el tubo, el vapor se ioniza y la corriente se dispara.
const nOf=u=>{const d=u-LAB.uc,b=LAB.de+.015;return d<=0?0:(-b+Math.sqrt(b*b+.06*d))/.03},UB=()=>LAB.ub+(D.tb-175);
function fhK(U,T,UE){const n=nOf(U),k=Math.floor(n),ph=n-k,sh=Math.pow(Math.sin(Math.PI*Math.pow(ph,1.5)),1.5),dens=Math.exp((T-175)*.045),base=Math.min(.8,Math.max(.03,(.27-.075*(UE-1.5))/Math.sqrt(dens)))*Math.min(1,.4+.08*k)*Math.min(1,n);
 return {dens,f:base+(1-base)*sh}} // dens: vapor que hay, respecto del que hay a 175 °C; f: parte de los electrones que llega a la rejilla con energía bastante para alcanzar el colector
function fhI(U,T,UF,UE){if(UF<3)return 0;const q=fhK(U,T,UE),env=LAB.ki*Math.exp(.8*(UF-8)-.12*(UE-1.5))*sst(3,3.6,UF)/q.dens*Math.pow(Math.max(0,U-UE-.8)/10,1.55),ub=LAB.ub+(T-175);return env*q.f+(U>ub?env*4*(Math.exp(Math.min(12,(U-ub)/2.2))-1):0)}
const YMAX=11.4,uY=I=>Math.min(YMAX,I/12*(.08+.92*S.gn)); // salida para el osciloscopio (V): 1 V por cada 12 nA con la amplificación al máximo; el amplificador no da más de unos 11 V
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd());
// tb: temperatura de la estufa; fc: caldeo del cátodo, que tarda un poco en seguir al mando; hot: el calentador está dando calor; des: descarga del tubo (0 a 1)
const D={tb:175,fc:8,hot:0,cy:0,des:0,fl:0,tm:0,td:0,tr:[],ver:0,key:'',s:'',A:{},pk:{mb:0,pb:0,mas:0,men:0},UA:0,I:0,L:-1,TB:-1};
const hiU=()=>Math.max(S.um,S.ux),UEf=()=>S.pe*S.ue;
function fis(dt){const q=(v,o,t)=>{const n=v+(o-v)*(1-Math.exp(-dt/t));return Math.abs(o-n)<.02?o:n};
 D.tb=S.oh?q(D.tb,S.ts,16):q(D.tb,23,90);D.fc=q(D.fc,S.uf,2.6);
 // el regulador: mientras falta calor, el calentador sigue encendido; ya en su temperatura, da un golpe de calor de vez en cuando
 D.cy=(D.cy+dt)%8.6;const h=S.oh&&(D.tb<S.ts-1.5||D.tb<S.ts+1.5&&D.cy<2.3)?1:0;if(h!==D.hot){D.hot=h;SON.rele(PSO.est(),.75)}
 D.UA=S.man?S.um:(S.um+hiU())/2;D.I=fhI(D.UA,D.tb,D.fc,UEf());const a=(S.man?S.um:hiU())-UB();D.des=D.fc>3.2&&a>0?1-Math.exp(-a/1.6):0}
// la traza: en rampa, la curva entera entre la tensión mínima y la máxima; en manual, un punto. En la descarga, la corriente salta de un valor a otro
function traza(f){D.td=.07;const j=D.des>0?(D.fl=.55+.9*rnd()):(D.fl=1),key=[S.um,S.ux,S.man,S.gn,S.xs,S.ys,S.oo,UEf(),D.fc.toFixed(2),D.tb.toFixed(1),j.toFixed(2)].join('|');if(key===D.key&&!f)return false;D.key=key;const xd=VDV[S.xs]*10,yd=VDV[S.ys],T=D.tb,ub=UB(),Q=[],p=u=>Q.push([u/xd,uY(fhI(u,T,D.fc,UEf())*(u>ub?j:1))/yd]);
 if(S.man)p(S.um);else{const a=S.um,b=hiU(),n=Math.max(1,Math.round((b-a)*10));for(let i=0;i<=n;i++)p(a+(b-a)*i/n)}
 D.tr=Q;D.ver++;OSC.tz.set(Q,!!S.oo);return true}
function lee(){const p=PDI[S.d],w=hiU()-S.um,v=p.fn==='OHM'?null:p.fn==='DCV'?(S.man?S.um:D.UA+w*.003*gau())*LAB.g*(1+gau()*1.5e-4):p.fn==='ACV'&&!S.man?w/3.4641*LAB.g*(1+gau()*1e-3):0,s=pLee(v,p),c=s!==D.s;D.s=s;return c}
// lo que se ve encendido: el cátodo, rojo anaranjado según su caldeo, y la descarga, azulada y temblorosa
function luces(f){const L=sst(3,9,D.fc),q=D.des*(S.man?1:.55)*(.55+.45*D.fl);if(!f&&Math.abs(L-D.L)<.004&&Math.abs(q-D.TB)<.004)return false;D.L=L;D.TB=q;EST.cat.material.color.setRGB(.07+.93*Math.pow(L,.7),.05+.50*Math.pow(L,1.5),.045+.16*Math.pow(L,2.6));EST.des.visible=q>.01;EST.des.material.uniforms.uC.value.setRGB(.42*q,.55*q,1.0*q);EST.uG.value.set(.10*q+.05*L,.14*q+.016*L,.30*q+.004*L);
 const k=q>.02;EST.res.pon(k?[.30*q,.40*q,.85*q]:[.50*L,.17*L,.04*L],k?.030+.060*q:L>.02?.016+.022*L:0);return true}
drawView=(f=>function(cam,...a){if(cam===CAM)EST.res.mira();return f(cam,...a)})(drawView);
// en cada fotograma: lo que se está moviendo. Las lecturas se renuevan unas tres veces por segundo, como en los aparatos
function paso(dt){let mv=false;if(dt>0){fis(dt);D.tm-=dt;D.td-=dt;tRel=performance.now();if(D.tm<=0){D.tm=.36;if(lee())mv=true}}
 if((D.des>0?D.td<=0:true)&&traza())mv=true;if(luces())mv=true;if(D.des>0&&S.oo+D.des>0)mv=true;
 for(const k in D.pk)if(D.pk[k]>0){D.pk[k]=Math.max(0,D.pk[k]-dt/.16);mv=true}
 if(giros(dt))mv=true;if(GOL.paso(dt)){mv=true;UNI.asa.rotation.x=GOL.y(8.4,3.0,.030)}if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// con todo quieto solo cambian las cifras: se redibuja nada más ese trozo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);if(dt<.3)return;tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;fis(dt);const c=lee(),h=D.hot,l=traza(),k=luces();if(l||k||D.des>0){D.h0=h;wSync();invalidate();return}if(c||h!==D.h0||UNI.D.s!==lcdU()||EST.D.s!==lcdE()){D.h0=h;wSync();requestAnimationFrame(()=>{if(!dirty&&!CUM.parche(VIVAS))invalidate()})}},120);
/* ================= todo en su sitio ================= */
const cm=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−'),lcdU=()=>[1,cm(S.ug),cm(S.um),cm(S.ux),S.man?'manual':'rampa',cm(UEf()),cm(S.uf)].join('|'),lcdE=()=>[S.oh,Math.round(D.tb),S.ts].join('|');
const ANG=()=>{const o={};for(const k in UKN)o['u'+k]=UNI.ang(k,S[k]);o.ox=-vdA(S.xs)*DEG;o.oy=-vdA(S.ys)*DEG;return o},KG={ox:OSC.k[0].g,oy:OSC.k[1].g};for(const k in UKN)KG['u'+k]=UNI.k[k].g;
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
function layout(){const p=(g,q)=>{g.position.set(q[0],0,q[1]);g.rotation.y=q[2]};p(UNI.g,LAY.uni);p(EST.g,LAY.est);p(OSC.g,LAY.osc);M1.at(...LAY.m1);const [x,z,a]=LAY.m1,[u,r]=LAY.rot;ROT.position.set(x+Math.sin(a)*r+u,0,z+Math.cos(a)*r);ROT.rotation.y=a;SC.updateMatrixWorld(true);DESK.extra.length=0;for(const [g,m,X,Y,Z] of[[EST.g,null,[-.091,.091],[.004,HT],[-HO.D,.012]],[UNI.g,unM,[-.105,.105],[0,UN.H],[-UN.D,.004]],[OSC.g,OCM,[-OC.W/2,OC.W/2],[0,OC.H],[-OC.D,.004]]])for(const x of X)for(const y of Y)for(const z of Z){const v=V3(x,y,z);if(m)v.applyMatrix4(m);DESK.extra.push(v.applyMatrix4(g.matrixWorld))}wSync()}
function wSync(){UNI.D.set(lcdU());EST.D.set(lcdE());M1.pon(S.d,!!S.on,D.s);EST.pon(S.oh,D.hot);if(D.oo!==S.oo){D.oo=S.oo;OSC.pon(S.oo)}for(const [k,o] of[['mb',UNI],['pb',UNI],['mas',EST],['men',EST]])o.bt[k].g.position.z=-.0026*D.pk[k];
 [[EX,S.xs],[EY,S.ys]].forEach(([e,i])=>{const t=vdTx(i);if(e._t!==t){e._t=t;e.innerHTML=t.replace('/div','<small>/div</small>')}});const t='<i>U</i><sub>A</sub> ('+PDI[S.d].un+')';if(CAPM._t!==t)CAPM.innerHTML=CAPM._t=t;const h=zb&&zb.key==='osc'?'hidden':'';if(FGO.style.visibility!==h)FGO.style.visibility=h}
const VIVAS=[M1.P,UNI.P,EST.P,EST.led[0].casters[0]]; // lo que cambia con todo quieto: las pantallas y el piloto de la estufa
/* ================= lo que se oye ================= */
// los transformadores zumban; en rampa se oye además la tensión, que sube y baja cincuenta veces por segundo; el regulador de la estufa enciende y apaga el calentador con su relé; al descargarse, el tubo chisporrotea
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),uni:()=>PSO.w(UNI.g,0,.07,0),est:()=>PSO.w(EST.g,0,.05,0),tub:()=>PSO.w(EST.g,0,.21,0),osc:()=>PSO.w(OSC.g,.06,.13,0),m:()=>PSO.w(M1.G,0,.08,0)};
SON.trafo('red',()=>PSO.uni(),.030);SON.trafo('hor',()=>PSO.est(),.038);SON.capa('ram',{osc:[[50,.34],[100,.24],[150,.22],[200,.15],[250,.15],[350,.10],[450,.07],[550,.05]],g:.016,p:()=>PSO.uni()});SON.capa('osc',{osc:[[100,.42],[200,.30],[300,.10]],g:.013,p:()=>PSO.osc()});SON.capa('des',{r:'b',f:[['bandpass',3400,.8],['highpass',1100]],g:.26,t:.9,p:()=>PSO.tub()});
SON.cada(dt=>{SON.pon('red',.45);SON.pon('hor',D.hot?1:0,1,.05);SON.pon('ram',S.man||D.fc<3?0:.25+.75*Math.min(1,hiU()/60));SON.pon('osc',S.oo?1:0);SON.pon('des',D.des>0?D.des*(.35+.65*Math.random()):0,1,.03);if(D.des>0&&Math.random()<dt*7*D.des)SON.golpe([[2600+2200*Math.random(),.05,.012],[900,.04,.02]],.8*D.des,PSO.tub());if(Math.abs(S.oh?S.ts-D.tb:0)>2&&Math.random()<dt*.9)SON.crujido(PSO.est(),.5)});
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
function setU(k,v){v=cl(v,0,UMX[k]);v=k==='gn'?Math.round(v*200)/200:Math.round(v*10)/10;if(v===S[k])return;S[k]=v;D.tm=Math.min(D.tm,.12);sig()}
function setV(i,k){k=cl(Math.round(k),0,VDV.length-1);const q=i?'ys':'xs';if(k===S[q])return;S[q]=k;SON.selector(PSO.osc());sig()}
function setMan(v){v=v?1:0;D.pk.mb=1;SON.boton(PSO.uni());if(v===S.man){sig();return}S.man=v;D.tm=0;sig()}
function setPe(){S.pe=-S.pe;D.pk.pb=1;SON.boton(PSO.uni());sig()}
function setTs(v){v=cl(Math.round(v),TMIN,TMAX);if(v===S.ts)return;S.ts=v;sig()}
function pulT(d){D.pk[d>0?'mas':'men']=1;SON.tecla(PSO.est(),.8);setTs(S.ts+d);sig()}
function setOh(){S.oh=S.oh?0:1;SON.interruptor(PSO.est());sig()}
function setOo(){S.oo=S.oo?0:1;SON.interruptor(PSO.osc(),.6);D.key='';sig()}
function setM(v){if(v===S.d)return;S.d=v;SON.selector(PSO.m());D.tm=0;lee();sig()}
function applyState(){D.tb=S.oh?S.ts:23;D.fc=S.uf;D.cy=4;D.hot=0;D.h0=0;D.A={};fis(1e-4);D.s='';lee();traza(true);giros(0);luces(true);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('uc',1.1,2.2)&&n('de',4.7,4.8)&&n('ki',3.8,5.4)&&n('g',.99,1.01)&&n('ub',60,66)))return;const f=(v,a,b,d)=>isFinite(+v)&&v!==null?cl(+v,a,b):d,e=(v,b,d)=>Math.round(f(v,0,b,d)),o=initState();LAB={};for(const k of['uc','de','ki','g','ub'])LAB[k]=+x[k];S={};for(const k of['uf','ug','um','ux','ue','gn'])S[k]=f(s[k],0,UMX[k],o[k]);S.pe=s.pe<0?-1:1;for(const k of['man','oh','oo','on'])S[k]=s[k]===undefined?o[k]:s[k]?1:0;S.ts=Math.round(f(s.ts,TMIN,TMAX,o.ts));S.xs=e(s.xs,9,2);S.ys=e(s.ys,9,2);S.d=e(s.d,PDI.length-1,o.d)}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.12,.45],T:[-.10,.48],P:[-.12,.42]};
const cerca=(g,x,y,z,d,a,e)=>()=>[PSO.w(g,x,y,z),d*(CAM.aspect<1?1.25/Math.max(.62,CAM.aspect)*.9:1),g.rotation.y+a,e];
// el osciloscopio, de frente: la pantalla y los mandos de los dos canales, en el hueco que dejan las ventanitas
const vOsc=()=>{const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),R=[FGM,FGU,FGE].map(e=>e.getBoundingClientRect()),ar=46,mw=.262,mh=.150,L=[[Math.max(...R.map(q=>q.right))-b.left+8,0],[0,b.bottom-Math.min(...R.map(q=>q.top))+6]].map(([iz,ab])=>({iz,ab,m:Math.max(mw/Math.max(9,W-iz-10),mh/Math.max(9,H-ab-ar-6))})).sort((u,v)=>u.m-v.m)[0],m=L.m,dx=-L.iz/2*m,dy=(L.ab-ar)/2*m;return [ocX(-.0190+dx,.0760-dy,0).premultiply(OSC.g.matrixWorld).elements.slice(12,15),m*H/(2*Math.tan(CAM.fov*DEG/2)),LAY.osc[2],.42]}; // desde un poco más arriba que la perpendicular, por encima del aparato de control
const KEYS={uni:{dbl:cerca(UNI.g,0,.080,0,.44,0,.16)},est:{dbl:cerca(EST.g,0,.200,0,.80,0,.12)},osc:{dbl:vOsc},mb:{tap:()=>setMan(!S.man),dbl:false},pb:{tap:setPe,dbl:false},sw:{tap:setOh,dbl:false},opw:{tap:setOo,dbl:false}};
for(const k in UKN)mando('u'+k,UNI.k[k],'uni',()=>UNI.ang(k,S[k]),a=>setU(k,(cl(a,-135,135)+135)/270*UMX[k]),(q,e)=>setU(k,S[k]+q*(e?ruedaGan(e,q,1.4,60):1)*(k==='gn'?.01:.1)),.0125,.0072);
[['ox',0],['oy',1]].forEach(([k,i])=>mando(k,OSC.k[i],'osc',()=>-vdA(i?S.ys:S.xs)*DEG,a=>setV(i,cercaDe(a,10,vdA)),pasoR(q=>setV(i,(i?S.ys:S.xs)+q)),.0190,.0122));
pMando(M1,'p0',()=>S.d,setM,()=>{S.on=S.on?0:1;SON.boton(PSO.m(),.8);sig()});
// los pulsadores de la temperatura: mientras se mantienen apretados, sigue cambiando
for(const [k,d] of[['mas',1],['men',-1]])KEYS[k]={grab(){pulT(d);let t=setTimeout(()=>{t=setInterval(()=>{D.pk[k]=1;setTs(S.ts+d)},90)},420);return {move(){},end(){clearTimeout(t);clearInterval(t)}}},dbl:false};
tag(UNI.B,'uni');tag(UNI.Bb,'uni');tag(UNI.P,'uni');tag(EST.B,'est');tag(OSC.B,'osc');for(const b of EST.swB)tag(b,'sw');tag(OSC.btn.B,'opw');for(const k of['mb','pb']){tag(UNI.bt[k].B,k);tocable(UNI.bt[k].g.parent,k,.0078)}for(const k of['mas','men']){tag(EST.bt[k].B,k);tocable(EST.bt[k].g.parent,k,.0082)}tocable(EST.sw,'sw',.0095);tocable(OSC.btn.g.parent,'opw',.0062);
for(const [p,k] of[[OSC.P,'osc'],[UNI.P,'uni'],[EST.P,'est']]){p.userData.k=k;p.userData.pick=true}
const HLG={uf:[UNI.k.uf.B],um:[UNI.k.um.B],ux:[UNI.k.ux.B],ue:[UNI.k.ue.B],ts:[EST.bt.mas.B,EST.bt.men.B]};

/* ================= la pantalla del osciloscopio y las lecturas, de cerca ================= */
const fig=(c,el,k)=>{const g=document.createElement('figure');if(k)g.className=k;g.append(el,c);return g},cap=t=>{const c=document.createElement('figcaption');c.innerHTML=t;return c},OCC=document.createElement('canvas'),EX=document.createElement('b'),EY=document.createElement('b');
OCC.className='oc';OCC.setAttribute('role','img');OCC.setAttribute('aria-label','Pantalla del osciloscopio en modo X-Y, de cerca: retícula de 10 por 8 divisiones con la curva de la corriente del colector frente a la tensión de aceleración');
// debajo, la sensibilidad de cada canal, con sus signos
const CAPV=(()=>{const c=cap('');c.className='vd';for(const [t,e,i] of[['X',EX,0],['Y',EY,1]]){const s=document.createElement('span'),b=(q,d)=>{const o=document.createElement('button');o.type='button';o.textContent=q;o.setAttribute('aria-label',(d>0?'Más':'Menos')+' voltios por división en el canal '+(i+1)+', '+t);o.onclick=()=>setV(i,(i?S.ys:S.xs)-d);return o},n=document.createElement('i');n.textContent=t;s.append(n,b('−',-1),e,b('+',1));c.append(s)}return c})(),CAPM=cap('');
const PIN=mkPin('pinL','','La pantalla del osciloscopio, la del polímetro, la del aparato de control y la de la estufa, de cerca',{cls:'lect fix',draw:()=>pintaO()}),FGO=fig(CAPV,OCC,'fo'),FGM=fig(CAPM,M1.D.dom(),'fm'),FGU=fig(cap('Control (V)'),UNI.D.dom(),'fu'),FGE=fig(cap('Estufa (°C)'),EST.D.dom(),'fe');const FCO=document.createElement('div');FCO.className='co';FCO.append(FGM,FGU,FGE);PIN.el.append(FGO,FCO);
const VEN=ventanitas(PIN,{movil:['vfi','viz']});detalle(OCC,PIN.el);let OSk='';
// al hacerse grande, su tamaño manda sobre el de la hoja de estilo
new MutationObserver(()=>{if(FGO.classList.contains('gra'))for(const k of['width','height'])OCC.style.setProperty(k,OCC.style[k],'important');invalidate()}).observe(FGO,{attributes:true,attributeFilter:['class']});
function pintaO(){const w=OCC.clientWidth,h=OCC.clientHeight;if(!w)return;const r=Math.min(2.5,window.devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r),Z=OCC._rz,q=[W,H,Z.z,Z.x,Z.y,D.ver,S.oo].join();if(q===OSk)return;OSk=q;if(OCC.width!==W||OCC.height!==H){OCC.width=W;OCC.height=H}const x=OCC.getContext('2d'),k=W/10.4*Z.z,X=v=>(((v-5)/10.4-Z.x)*Z.z+.5)*W,Y=v=>((-(v-4)/8.32-Z.y)*Z.z+.5)*H;ocReti(x,W,H,X,Y,k);if(S.oo)ocLinea(x,D.tr,X,Y,k);else{x.fillStyle='rgba(6,14,22,.55)';x.fillRect(0,0,W,H)}}

/* ================= electrones y corriente (vista añadida: en el laboratorio no se ve) ================= */
// Por los cables del filamento, la corriente que lo calienta, tanto más viva cuanto mayor es el caldeo; por los del ánodo y el colector, la pequeña corriente del tubo.
// Sobre el esquema del tubo, en la placa de la estufa: los electrones van del cátodo a la rejilla; cada vez que reúnen la energía de excitación del mercurio la ceden en un choque (franjas violetas, donde el vapor emite en el ultravioleta) y vuelven a empezar. Los que llegan a la rejilla con energía bastante para vencer la tensión de frenado alcanzan el colector. Con la rampa, se dibuja para la tensión máxima
const AUGR={ok:false,P:[]},TBZ=[-20,90,40,60]; // zona del esquema, en milímetros de la placa: x, y, ancho y alto
function augHaz(){const k=8,c=document.createElement('canvas');c.width=TBZ[2]*k;c.height=TBZ[3]*k;AUGR.x=c.getContext('2d');const t=AUGR.t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;const q=AUGR.pl=new THREE.Mesh(new THREE.PlaneGeometry(mm(TBZ[2]),mm(TBZ[3])),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));q.applyMatrix4(hoX(TBZ[0]+TBZ[2]/2,TBZ[1]+TBZ[3]/2,.0005));q.renderOrder=105;q.userData.noFit=true;q.raycast=()=>{};EST.g.add(q);
 for(let i=0;i<26;i++)AUGR.P.push({x:.12+.76*Math.random(),s:Math.random(),u:Math.random()});AUGR.C=COR.grupo(CBC,[['K','fi',1],['F','fi',-1],['A','an',-1],['E','co',-1]]);AUGR.ok=true}
function augPaso(dt){if(!AUGR.ok)return;const U=S.man?S.um:hiU(),hot=D.fc>=3,I=fhI(U,D.tb,D.fc,UEf()),K=hot&&U>0?fhK(U,D.tb,UEf()):null,fr=K?K.f:0,u=COR.u,ki=Math.min(1,D.fc/9),kn=hot&&U>0?.15+.85*Math.min(1,I/70):0;
 COR.pon('fi',u.fi.uP.value+ki*dt*1.1,ki>.02?.35+.6*ki:0);COR.pon('an',u.an.uP.value+kn*dt*.8,kn?.25+.6*kn:0);COR.pon('co',u.co.uP.value+kn*dt*.8,kn?.25+.6*kn:0);
 const x=AUGR.x,k=8,X=v=>(v-TBZ[0])*k,Y=v=>(v-TBZ[1])*k,yK=145,yG=119,yE=94.6,nz=hot?Math.floor(nOf(U)+1e-6):0,Z=[];for(let i=1;i<=nz;i++)Z.push((LAB.uc+LAB.de*i+.015*i*(i+1))/U);
 x.clearRect(0,0,TBZ[2]*k,TBZ[3]*k);const an=Math.max(3.4,Math.min(9,64/Math.max(1,nz)));for(const z of Z){const y=Y(yK-(yK-yG)*z),g=x.createLinearGradient(0,y-an,0,y+an);g.addColorStop(0,'rgba(140,80,255,0)');g.addColorStop(.5,'rgba(140,80,255,.62)');g.addColorStop(1,'rgba(140,80,255,0)');x.fillStyle=g;x.fillRect(X(-16),y-an,32*k,2*an)}
 if(hot&&U>0)for(const p of AUGR.P){ // cada electrón acelera desde el último choque: avanza despacio al salir y cada vez más deprisa
  const zl=[0,...Z,1.0001],j=Math.max(0,zl.findIndex(z=>z>p.s)-1),e=p.s<1?Math.sqrt(Math.max(.02,(p.s-zl[j])*U/5)):1;p.s+=(.10+.5*e)*dt*(p.s<1?1:.9);
  if(p.s>=1&&p.pass===undefined)p.pass=p.u<fr;if(p.s>(p.pass?1.9:1.06)){p.s=0;p.u=Math.random();p.x=.12+.76*Math.random();p.pass=undefined}
  const y=p.s<1?yK-(yK-yG)*p.s:yG-(yG-yE)*(p.s-1)/.9,a=Math.min(1,p.s*8,p.pass===false?(1.06-p.s)*16:(1.9-p.s)*8);x.globalAlpha=Math.max(0,a);x.fillStyle='#ff7a12';x.beginPath();x.arc(X(-16+32*p.x),Y(y),6.4,0,7);x.fill()}
 x.globalAlpha=1;AUGR.t.needsUpdate=true}
function augSync(on){if(on&&!AUGR.ok)augHaz();if(!AUGR.ok)return;AUGR.pl.visible=AUGR.C.visible=on;if(on)augPaso(0)}

/* ================= panel ================= */
const sl=(k,t,n,b,hl)=>mcSl(()=>({l:()=>t,n,a:0,b,s:.1,f:.1,g:()=>S[k],w:v=>setU(k,v),hl}));
sl('um','<i>U</i><sub>mín</sub>','Tensión de aceleración mínima',80,'um');sl('ux','<i>U</i><sub>máx</sub>','Tensión de aceleración máxima',80,'ux');sl('uf','Caldeo <i>U</i><sub>F</sub>','Tensión de caldeo',12,'uf');sl('ue','Frenado <i>U</i><sub>e</sub>','Tensión de frenado',12,'ue');mcSl(()=>({l:()=>'Estufa',n:'Temperatura de la estufa',a:TMIN,b:TMAX,s:1,f:1,g:()=>S.ts,w:setTs,hl:'ts'}));
{const IO='<span>Osciloscopio</span>';
 mcActs([{h:()=>IO,go:true,on:()=>{const v=vOsc();zoomTo('osc',V3(...v[0]),v[1],v[2],v[3]);mcSync()}},{h:()=>'<span>Modo: '+(S.man?'manual':'rampa')+'</span>',act:()=>!!S.man,on:()=>setMan(!S.man)},{h:()=>{const p=PDI[S.d];return '<span><i>V</i> <small>'+p.lab.replace(/[mk]/,'')+' '+(p.fn==='OHM'?(p.lab==='2k'?'kΩ':'Ω'):(p.lab.endsWith('m')?'m':'')+p.sym.replace('~','')+(p.fn[0]==='A'?' ∼':' ⎓'))+'</small></span>'},on:()=>{const a=M1.cerca(PM()&&TALL?1.02:1.12);zoomTo('met0',a[0],a[1],a[2],a[3])}}])}
const API={SON,CUM,CUB,CUV,D,M1,PDI,pdi,UNI,EST,OSC,setU,setV,setMan,setPe,setTs,setOh,setOo,setM,fis,lee,traza,luces,wSync,GOL,CBC,CLV,lay:LAY,LAB:()=>LAB,nOf,fhI,vOsc,OCC,VEN,mide:()=>{fis(1e-4);lee();traza(true);wSync();pintaO()}};
