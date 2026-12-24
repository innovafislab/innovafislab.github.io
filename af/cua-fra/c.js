/* ================= estado ================= */
// Lo que cambia de un tubo a otro y se conserva durante la sesión: desplazamiento de la curva por los potenciales de contacto (V), separación de los primeros mínimos (V), corriente del tubo (nA), calibración del polímetro y tensión a la que el tubo se descarga a 175 °C (V)
function newLab(){const u=a=>(rnd()-.5)*a;return {uc:1.2+.9*rnd(),de:4.72+.06*rnd(),ki:4.6*(1+u(.3)),g:1+u(.006),ub:63+u(5)}}
let LAB=newLab();const SESV=2,TMIN=140,TMAX=200;
// al abrir, todo encendido y caliente: la estufa a 175 °C, el cátodo caldeado, la rampa de 0 a 60 V, la curva en el osciloscopio y el polímetro en el alcance de 200 V
// os: los demás mandos del osciloscopio, que se abren en X-Y, con los dos canales en continua y los mandos finos en su tope calibrado. Las perillas, de −1 a 1 (las finas, bv, v1 y v2, de 0 a 1): horizontal (ph), posición de cada canal (p1, p2), intensidad (in), foco (fo) y nivel (nv); t, tiempo por división (20, X-Y); md, modo de disparo; fu, su fuente; mv, modo vertical; a1, a2: alterna, masa o continua; y las teclas
const OSI={ph:.13,p1:-.21,p2:.15,in:.38,fo:-.17,nv:-.11,bv:1,v1:1,v2:1,t:20,md:0,fu:0,mv:2,a1:2,a2:2,x10:0,alt:0,pe:0,cho:0,inv:0};
const initState=()=>({uf:8,ug:0,um:0,ux:60,ue:1.5,pe:1,gn:1,man:0,uo:1,ts:175,oh:1,xs:2,ys:2,oo:1,on:1,d:pdi('DCV200'),os:Object.assign({},OSI)});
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
const D={tb:175,fc:8,hot:0,cy:0,des:0,fl:0,tm:0,td:0,tr:[],ver:0,key:'',s:'',A:{},pk:{mb:0,pb:0,mas:0,men:0},ov:0,lib:0,UA:0,I:0,L:-1,TB:-1};
const loU=()=>S.uo?S.um:0,hiU=()=>S.uo?Math.max(S.um,S.ux):0,UEf=()=>S.uo?S.pe*S.ue:0; // con el aparato de control apagado (uo: 0), no da ninguna tensión
function fis(dt){const q=(v,o,t)=>{const n=v+(o-v)*(1-Math.exp(-dt/t));return Math.abs(o-n)<.02?o:n};
 D.tb=S.oh?q(D.tb,S.ts,16):q(D.tb,23,90);D.fc=q(D.fc,S.uo?S.uf:0,2.6);
 // el regulador: mientras falta calor, el calentador sigue encendido; ya en su temperatura, da un golpe de calor de vez en cuando
 D.cy=(D.cy+dt)%8.6;const h=S.oh&&(D.tb<S.ts-1.5||D.tb<S.ts+1.5&&D.cy<2.3)?1:0;if(h!==D.hot){D.hot=h;SON.rele(PSO.est(),.75)}
 D.UA=S.man?loU():(loU()+hiU())/2;D.I=fhI(D.UA,D.tb,D.fc,UEf());const a=(S.man?loU():hiU())-UB();D.des=D.fc>3.2&&a>0?1-Math.exp(-a/1.6):0}
// la traza. En X-Y: en rampa, la curva entera entre la tensión mínima y la máxima; en manual, un punto. En la descarga, la corriente salta de un valor a otro
// Al canal 1 llega la décima parte de la tensión de aceleración y al 2, la salida del amplificador; la rampa se repite TRA veces por segundo. Con el tiempo en el eje horizontal, la imagen solo se queda quieta si hay disparo: si no, corre (en AUTO) o no hay traza (en NORM)
const TRA=50,haz=()=>{const o=S.os;return [Math.pow((o.in+1)/(OSI.in+1),1.6),1+5*Math.abs(o.fo-OSI.fo)]};
function traza(f){D.td=.07;const o=S.os,j=D.des>0?(D.fl=.55+.9*rnd()):(D.fl=1),key=[S.uo,S.um,S.ux,S.man,S.gn,S.xs,S.ys,S.oo,UEf(),D.fc.toFixed(2),D.tb.toFixed(1),j.toFixed(2),D.ov].join('|');if(key===D.key&&!f&&!D.lib)return false;D.key=key;
 const T=D.tb,ub=UB(),a=loU(),n=S.man||!S.uo?0:Math.max(1,Math.round((hiU()-a)*10)),V=[[],[]];for(let i=0;i<=n;i++){const u=n?a+(hiU()-a)*i/n:a;V[0].push(u/10);V[1].push(uY(fhI(u,T,D.fc,UEf())*(u>ub?j:1)))}
 // cada canal, en divisiones: alterna (sin su valor medio), masa o continua; con el mando fino, algo menos sensible
 const can=(v,m,k,g)=>{const c=m?0:v.reduce((p,q)=>p+q,0)/v.length;return v.map(q=>m===1?0:(q-c)/k*g)},Y1=can(V[0],o.a1,VDV[S.xs],.4+.6*o.v1),Y2=can(V[1],o.a2,VDV[S.ys],(.4+.6*o.v2)*(o.inv?-1:1)),dx=(o.ph-OSI.ph)*6.5,d1=(o.p1-OSI.p1)*6,d2=(o.p2-OSI.p2)*6;let Q=[];D.lib=0;
 if(o.t>19)Q=Y1.map((x,i)=>[o.x10?5+(x+dx-5)*10:x+dx,Y2[i]+d2]);
 else{const en=(Y,p)=>{if(!n)return Y[0];const q=(p-Math.floor(p))*n,i=Math.min(n-1,Math.floor(q));return Y[i]+(Y[i+1]-Y[i])*(q-i)},G=o.fu===0?Y1:o.fu===1?Y2:null,F=G&&G.map((m=>q=>q-m)(G.reduce((p,q)=>p+q,0)/G.length)),L=(o.nv-OSI.nv)*5,s=o.pe?-1:1; // el disparo va en alterna: el nivel se cuenta desde el valor medio de la señal
  let p0=o.fu===2?0:null;
  if(F&&n){for(let i=0;i<n&&p0===null;i++)if((F[i]-L)*s<=0&&(F[i+1]-L)*s>0)p0=(i+(L-F[i])/(F[i+1]-F[i]))/n;if(p0===null&&(F[n]-L)*s<=0&&(F[0]-L)*s>0)p0=0}
  if(p0===null&&o.md!==1){p0=n?rnd():0;D.lib=n?1:0}
  if(p0!==null){const m=TDV[o.t]*(2.5-1.5*o.bv)*TRA,N=460,una=(Y,d)=>{for(let i=0;i<=N;i++){const x=10*i/N;Q.push([x+dx,en(Y,p0+(o.x10?4.5+x/10:x)*m)+d,i&&i<N?1:0])}};if(o.mv===3)una(Y1.map((v,i)=>v+Y2[i]),d1+d2);else{if(o.mv!==1)una(Y1,d1);if(o.mv)una(Y2,d2)}}}
 D.tr=Q;D.ver++;OSC.tz.haz(...haz());OSC.tz.set(Q,!!S.oo&&Q.length>0);return true}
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
function wSync(){UNI.D.set(lcdU());EST.D.set(lcdE());M1.pon(S.d,!!S.on,D.s);EST.pon(S.oh,D.hot);UNI.red.pon(S.uo);if(D.oo!==S.oo){D.oo=S.oo;OSC.pon(S.oo)}if(D.ow!==D.ov){D.ow=D.ov;for(const k in OSC.c)OSC.c[k].pon(S.os[k]);for(const k in OSC.t)OSC.t[k].hun(S.os[k])}for(const [k,o] of[['mb',UNI],['pb',UNI],['mas',EST],['men',EST]])o.bt[k].g.position.z=-.0026*D.pk[k];
 [[EX,S.xs],[EY,S.ys]].forEach(([e,i])=>{const t=vdTx(i);if(e._t!==t){e._t=t;e.innerHTML=t.replace('/div','<small>/div</small>')}});const t='<i>U</i><sub>A</sub> ('+PDI[S.d].un+')';if(CAPM._t!==t)CAPM.innerHTML=CAPM._t=t;const h=zb&&zb.key==='osc'?'hidden':'';if(FGO.style.visibility!==h)FGO.style.visibility=h}

/* ================= lo que se oye ================= */
// zumba el transformador del aparato de control, y el relé del termostato enciende y apaga la estufa. La descarga del tubo no se oye
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),uni:()=>PSO.w(UNI.g,0,.07,0),est:()=>PSO.w(EST.g,0,.05,0),tub:()=>PSO.w(EST.g,0,.21,0),osc:()=>PSO.w(OSC.g,.06,.13,0),m:()=>PSO.w(M1.G,0,.08,0)};
SON.trafo('red',()=>PSO.uni());SON.cada(()=>SON.pon('red',S.uo?.6:0));
/* ================= mandos ================= */
const sig=()=>{mcSync();invalidate()};
function setU(k,v){v=cl(v,0,UMX[k]);v=k==='gn'?Math.round(v*200)/200:Math.round(v*10)/10;if(v===S[k])return;S[k]=v;D.tm=Math.min(D.tm,.12);sig()}
function setV(i,k){k=cl(Math.round(k),0,VDV.length-1);const q=i?'ys':'xs';if(k===S[q])return;S[q]=k;SON.selector(PSO.osc());sig()}
// los demás mandos del osciloscopio
function setO(k,v){const o=S.os;v=k==='t'?cl(Math.round(v),0,20):OSC.c[k]?cl(Math.round(v),0,OSC.c[k].n-1):OSC.t[k]?(v?1:0):cl(v,osF(k)?0:-1,1);if(v===o[k])return;o[k]=v;D.ov++;if(k==='t')SON.selector(PSO.osc());else if(OSC.c[k])SON.tecla(PSO.osc(),.9);else if(OSC.t[k])SON.boton(PSO.osc(),.6);sig()}
function setMan(v){v=v?1:0;D.pk.mb=1;SON.boton(PSO.uni());if(v===S.man){sig();return}S.man=v;D.tm=0;sig()}
function setPe(){S.pe=-S.pe;D.pk.pb=1;SON.boton(PSO.uni());sig()}
function setTs(v){v=cl(Math.round(v),TMIN,TMAX);if(v===S.ts)return;S.ts=v;sig()}
function pulT(d){D.pk[d>0?'mas':'men']=1;SON.tecla(PSO.est(),.8);setTs(S.ts+d);sig()}
function setUo(){S.uo=S.uo?0:1;SON.interruptor(PSO.uni());D.tm=0;D.key='';sig()}
function setOh(){S.oh=S.oh?0:1;SON.interruptor(PSO.est());sig()}
function setOo(){S.oo=S.oo?0:1;SON.interruptor(PSO.osc(),.6);D.key='';sig()}
function setM(v){if(v===S.d)return;S.d=v;SON.selector(PSO.m());D.tm=0;lee();sig()}
function applyState(){D.ov++;D.tb=S.oh?S.ts:23;D.fc=S.uo?S.uf:0;D.cy=4;D.hot=0;D.h0=0;D.A={};fis(1e-4);D.s='';lee();traza(true);giros(0);luces(true);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('uc',1.1,2.2)&&n('de',4.7,4.8)&&n('ki',3.8,5.4)&&n('g',.99,1.01)&&n('ub',60,66)))return;const f=(v,a,b,d)=>isFinite(+v)&&v!==null?cl(+v,a,b):d,e=(v,b,d)=>Math.round(f(v,0,b,d)),o=initState();LAB={};for(const k of['uc','de','ki','g','ub'])LAB[k]=+x[k];S={};for(const k of['uf','ug','um','ux','ue','gn'])S[k]=f(s[k],0,UMX[k],o[k]);S.pe=s.pe<0?-1:1;for(const k of['man','uo','oh','oo','on'])S[k]=s[k]===undefined?o[k]:s[k]?1:0;S.ts=Math.round(f(s.ts,TMIN,TMAX,o.ts));S.xs=e(s.xs,9,2);S.ys=e(s.ys,9,2);S.d=e(s.d,PDI.length-1,o.d);S.os={};const q=s.os||{};for(const k in OSI)S.os[k]=k==='t'?e(q[k],20,20):OSC.c[k]?e(q[k],OSC.c[k].n-1,OSI[k]):OSC.t[k]?(q[k]?1:0):f(q[k],osF(k)?0:-1,1,OSI[k])}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.0,.36],T:[-.10,.48],P:[.0,.36]};
const cerca=(g,x,y,z,d,a,e)=>()=>[PSO.w(g,x,y,z),d,g.rotation.y+a,e];
// el osciloscopio, de frente: la pantalla y los mandos de los dos canales, en el hueco que dejan las ventanitas
const vOsc=()=>{const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),R=[FGM,FGU,FGE].map(e=>e.getBoundingClientRect()).filter(q=>q.width),ar=46,mw=.318,mh=.152,L=(R.length?[[Math.max(...R.map(q=>q.right))-b.left+8,0],[0,b.bottom-Math.min(...R.map(q=>q.top))+6]]:[[0,0]]).map(([iz,ab])=>({iz,ab,m:Math.max(mw/Math.max(9,W-iz-10),mh/Math.max(9,H-ab-ar-6))})).sort((u,v)=>u.m-v.m)[0],m=L.m,dx=-L.iz/2*m,dy=(L.ab-ar)/2*m;return [ocX(dx,.0700-dy,0).premultiply(OSC.g.matrixWorld).elements.slice(12,15),m*H/(2*Math.tan(CAM.fov*DEG/2)),LY().osc[2],TALL?.46:.34]}; // desde un poco más arriba que la perpendicular, por encima del aparato de control
const KEYS={uni:{dbl:cerca(UNI.g,0,.080,0,.44,0,.16)},est:{dbl:cerca(EST.g,0,.158,0,.92,0,.12)},vt1:{dbl:cerca(EST.g,0,.214,HTX.z,.25,-Math.PI/2,.10)},vt2:{dbl:cerca(EST.g,0,.214,HTX.z,.27,Math.PI,.10)},osc:{dbl:vOsc},mb:{tap:()=>setMan(!S.man),dbl:false},pb:{tap:setPe,dbl:false},sw:{tap:setOh,dbl:false},usw:{tap:setUo,dbl:false},opw:{tap:setOo,dbl:false}};
for(const k in UKN)mando('u'+k,UNI.k[k],'uni',()=>UNI.ang(k,S[k]),a=>setU(k,(cl(a,-135,135)+135)/270*UMX[k]),(q,e)=>setU(k,S[k]+q*(e?ruedaGan(e,q,1.4,60):1)*(k==='gn'?.01:.1)),.0125,.0072);
[['ox',0],['oy',1]].forEach(([k,i])=>{mando(k,OSC.k[i],'osc',()=>-vdA(i?S.ys:S.xs)*DEG,a=>setV(i,cercaDe(a,10,vdA)),pasoR(q=>setV(i,(i?S.ys:S.xs)+q)),.0150,.0104)});
// los demás mandos del osciloscopio: perillas, cursores (se arrastran, o un toque los lleva a la posición siguiente) y teclas. Los finos de los voltios, en el centro de cada mando, se arrastran y solo de cerca: la rueda, o un toque de lejos, van al de los voltios, para no descalibrarlo sin querer
for(const k in OSC.m)if(k!=='t')mando('w'+k,OSC.m[k],'osc',()=>-osA(k)*DEG,a=>setO(k,osF(k)?(cl(a,-135,135)+135)/270:cl(a,-135,135)/135),(q,e)=>setO(k,S.os[k]+q*(e?ruedaGan(e,q,1.3,6):1)*(osF(k)?.025:.04)),k[0]==='v'?.0066:.0074,1,135);
mando('wt',OSC.m.t,'osc',()=>-osA('t')*DEG,a=>setO('t',cercaDe(a,21,tdA)),pasoR(q=>setO('t',S.os.t+q)),.0190,.0142,170);
['v1','v2'].forEach((k,i)=>{const f=KEYS['w'+k],g=KEYS['o'+'xy'[i]],lejos=()=>dist>.62;KEYS['w'+k]={wheel:g.wheel,grab:h=>(lejos()?g:f).grab(h),dbl:g.dbl}});
for(const k in OSC.c){const o=OSC.c[k],P=o.g.parent,z=new THREE.Mesh(new THREE.BoxGeometry(.0130,o.paso*(o.n-1)+.0090,.0100).translate(0,-o.paso*(o.n-1)/2,.0040),new THREE.MeshBasicMaterial({visible:false}));z.userData={pick:true,k:'w'+k,noFit:true};P.add(z);tag(o.B,'w'+k);
 KEYS['w'+k]={wheel:pasoR(q=>setO(k,S.os[k]-q)),grab(){const n=V3(0,0,1).transformDirection(P.matrixWorld),c=V3(0,0,.006).applyMatrix4(P.matrixWorld),y=()=>{const p=planePt(n,c);return p?P.worldToLocal(p.clone()).y:null},y0=y(),i0=S.os[k];let mv=false;if(y0===null)return null;return {move(){const b=y();if(b===null)return;if(Math.abs(b-y0)>.0012)mv=true;if(mv)setO(k,i0-(b-y0)/o.paso)},end(){if(!mv)unToque(()=>setO(k,(S.os[k]+1)%o.n))}}},dbl:KEYS.osc.dbl}}
for(const k in OSC.t){KEYS['w'+k]={tap(){setO(k,1-S.os[k])},dbl:false};tag(OSC.t[k].B,'w'+k);tocable(OSC.t[k].g.parent,'w'+k,.0052,.009)}
pMando(M1,'p0',()=>S.d,setM,()=>{S.on=S.on?0:1;SON.boton(PSO.m(),.8);sig()});
// los pulsadores de la temperatura: mientras se mantienen apretados, sigue cambiando
for(const [k,d] of[['mas',1],['men',-1]])KEYS[k]={grab(){pulT(d);let t=setTimeout(()=>{t=setInterval(()=>{D.pk[k]=1;setTs(S.ts+d)},90)},420);return {move(){},end(){clearTimeout(t);clearInterval(t)}}},dbl:false};
tag(UNI.B,'uni');tag(UNI.Bb,'uni');tag(UNI.P,'uni');tag(EST.B,'est');tag(OSC.B,'osc');// las ventanas de la estufa: por ellas se ve el tubo
for(const [k,m] of[['vt1',MX(-HO.W/2-.0006,HB+.138,-HO.D/2,0,-Math.PI/2)],['vt2',MX(0,HB+.138,-HO.D-.0010,0,Math.PI)]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.058,.110),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};EST.g.add(q)}
for(const b of EST.swB)tag(b,'sw');tag(OSC.btn.B,'opw');for(const k of['mb','pb']){tag(UNI.bt[k].B,k);tocable(UNI.bt[k].g.parent,k,.0078)}for(const k of['mas','men']){tag(EST.bt[k].B,k);tocable(EST.bt[k].g.parent,k,.0082)}tocable(EST.sw,'sw',.0095);tag(UNI.red.B,'usw');tocable(UNI.red.g.parent,'usw',.0100);tocable(OSC.btn.g.parent,'opw',.0062);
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
function pintaO(){const w=OCC.clientWidth,h=OCC.clientHeight;if(!w)return;const r=Math.min(2.5,window.devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r),Z=OCC._rz,q=[W,H,Z.z,Z.x,Z.y,D.ver,S.oo,D.ov].join();if(q===OSk)return;OSk=q;if(OCC.width!==W||OCC.height!==H){OCC.width=W;OCC.height=H}const x=OCC.getContext('2d'),k=W/10.4*Z.z,X=v=>(((v-5)/10.4-Z.x)*Z.z+.5)*W,Y=v=>((-(v-4)/8.32-Z.y)*Z.z+.5)*H;ocReti(x,W,H,X,Y,k);if(S.oo)ocLinea(x,D.tr,X,Y,k,...haz());else{x.fillStyle='rgba(6,14,22,.55)';x.fillRect(0,0,W,H)}}

/* ================= electrones y corriente (vista añadida: en el laboratorio no se ve) ================= */
// Por los cables del filamento, la corriente que lo calienta, tanto más viva cuanto mayor es el caldeo; por los del ánodo y el colector, la pequeña corriente del tubo.
// Sobre el esquema del tubo, en la placa de la estufa: los electrones van del cátodo a la rejilla; cada vez que reúnen la energía de excitación del mercurio la ceden en un choque (franjas violetas, donde el vapor emite en el ultravioleta) y vuelven a empezar. Los que llegan a la rejilla con energía bastante para vencer la tensión de frenado alcanzan el colector. Con la rampa, se dibuja para la tensión máxima. Dentro del tubo, por las ventanas de la estufa, se ve lo mismo en su sitio, con los átomos del vapor (tfhElec, en cua_tfh.js)
const AUGR={ok:false,on:false,C:{},P:[]},TBZ=[-20,90,40,60]; // zona del esquema, en milímetros de la placa: x, y, ancho y alto
function augHaz(){const k=8,c=document.createElement('canvas');c.width=TBZ[2]*k;c.height=TBZ[3]*k;AUGR.x=c.getContext('2d');const t=AUGR.t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;const q=AUGR.pl=new THREE.Mesh(new THREE.PlaneGeometry(mm(TBZ[2]),mm(TBZ[3])),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));q.applyMatrix4(hoX(TBZ[0]+TBZ[2]/2,TBZ[1]+TBZ[3]/2,.0005));q.renderOrder=105;q.userData.noFit=true;q.raycast=()=>{};EST.g.add(q);
 for(let i=0;i<26;i++)AUGR.P.push({x:.12+.76*Math.random(),s:Math.random(),u:Math.random()});for(const k in CBC)AUGR.C[k]=COR.grupo(CBC[k],[['K','fi',1],['F','fi',-1],['A','an',-1],['E','co',-1]]);EST.el=tfhElec(EST.T);AUGR.ok=true}
function augVe(){for(const k in AUGR.C)AUGR.C[k].visible=!!AUGR.on&&(k==='T')===TALL}
function augPaso(dt){if(!AUGR.ok)return;const U=S.man?loU():hiU(),hot=D.fc>=3,I=fhI(U,D.tb,D.fc,UEf()),K=hot&&U>0?fhK(U,D.tb,UEf()):null,fr=K?K.f:0,u=COR.u,ki=Math.min(1,D.fc/9),kn=hot&&U>0?.15+.85*Math.min(1,I/70):0;
 COR.pon('fi',u.fi.uP.value+ki*dt*1.1,ki>.02?.35+.6*ki:0);COR.pon('an',u.an.uP.value+kn*dt*.8,kn?.25+.6*kn:0);COR.pon('co',u.co.uP.value+kn*dt*.8,kn?.25+.6*kn:0);
 const x=AUGR.x,k=8,X=v=>(v-TBZ[0])*k,Y=v=>(v-TBZ[1])*k,yK=141,yG=119,yE=107.4,nz=hot?Math.floor(nOf(U)+1e-6):0,Z=[];for(let i=1;i<=nz;i++)Z.push((LAB.uc+LAB.de*i+.015*i*(i+1))/U);EST.el.pon(dt,{n:hot?cl((D.fc-3)/5.5,.12,1):0,U,Z,fr,at:Math.exp((D.tb-175)*.045)});
 x.clearRect(0,0,TBZ[2]*k,TBZ[3]*k);const an=Math.max(3.4,Math.min(9,64/Math.max(1,nz)));for(const z of Z){const y=Y(yK-(yK-yG)*z),g=x.createLinearGradient(0,y-an,0,y+an);g.addColorStop(0,'rgba(140,80,255,0)');g.addColorStop(.5,'rgba(140,80,255,.62)');g.addColorStop(1,'rgba(140,80,255,0)');x.fillStyle=g;x.fillRect(X(-16),y-an,32*k,2*an)}
 if(hot&&U>0)for(const p of AUGR.P){ // cada electrón acelera desde el último choque: avanza despacio al salir y cada vez más deprisa
  const zl=[0,...Z,1.0001],j=Math.max(0,zl.findIndex(z=>z>p.s)-1),e=p.s<1?Math.sqrt(Math.max(.02,(p.s-zl[j])*U/5)):1;p.s+=(.10+.5*e)*dt*(p.s<1?1:.9);
  if(p.s>=1&&p.pass===undefined)p.pass=p.u<fr;if(p.s>(p.pass?1.9:1.06)){p.s=0;p.u=Math.random();p.x=.12+.76*Math.random();p.pass=undefined}
  const y=p.s<1?yK-(yK-yG)*p.s:yG-(yG-yE)*(p.s-1)/.9,a=Math.min(1,p.s*8,p.pass===false?(1.06-p.s)*16:(1.9-p.s)*8);x.globalAlpha=Math.max(0,a);x.fillStyle='#ff7a12';x.beginPath();x.arc(X(-16+32*p.x),Y(y),6.4,0,7);x.fill()}
 x.globalAlpha=1;AUGR.t.needsUpdate=true}
function augSync(on){if(on&&!AUGR.ok)augHaz();if(!AUGR.ok)return;AUGR.pl.visible=AUGR.on=EST.el.g.visible=!!on;augVe();if(on)augPaso(0)}

/* ================= panel ================= */
const sl=(k,t,n,b,hl)=>mcSl(()=>({l:()=>t,n,a:0,b,s:.1,f:.1,g:()=>S[k],w:v=>setU(k,v),hl}));
sl('um','<i>U</i><sub>mín</sub>','Tensión de aceleración mínima',80,'um');sl('ux','<i>U</i><sub>máx</sub>','Tensión de aceleración máxima',80,'ux');sl('uf','Caldeo <i>U</i><sub>F</sub>','Tensión de caldeo',12,'uf');sl('ue','Frenado <i>U</i><sub>e</sub>','Tensión de frenado',12,'ue');mcSl(()=>({l:()=>'Estufa',n:'Temperatura de la estufa',a:TMIN,b:TMAX,s:1,f:1,g:()=>S.ts,w:setTs,hl:'ts'}));
{const IO='<span>Osciloscopio</span>';
 mcActs([{h:()=>IO,go:true,on:()=>{const v=vOsc();zoomTo('osc',V3(...v[0]),v[1],v[2],v[3]);mcSync()}},{h:()=>'<span>Modo: '+(S.man?'manual':'rampa')+'</span>',act:()=>!!S.man,on:()=>setMan(!S.man)},{h:()=>{const p=PDI[S.d];return '<span><i>V</i> <small>'+p.lab.replace(/[mk]/,'')+' '+(p.fn==='OHM'?(p.lab==='2k'?'kΩ':'Ω'):(p.lab.endsWith('m')?'m':'')+p.sym.replace('~','')+(p.fn[0]==='A'?' ∼':' ⎓'))+'</small></span>'},on:()=>{const a=M1.cerca(PM()&&TALL?1.02:1.12);zoomTo('met0',a[0],a[1],a[2],a[3])}}])}
const API={SON,CUM,CUB,CUV,D,M1,PDI,pdi,UNI,EST,OSC,setU,setV,setMan,setPe,setTs,setUo,setOh,setOo,setO,OSI,setM,fis,lee,traza,luces,wSync,GOL,CBC,CLV,lay:LAY,LAB:()=>LAB,nOf,fhI,vOsc,OCC,VEN,mide:()=>{fis(1e-4);lee();traza(true);wSync();pintaO()}};
