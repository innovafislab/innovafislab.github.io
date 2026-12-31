//@@FILE cua_sala.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: resistencia del filamento a 0 °C (Ω), la del cable de la lámpara, temperatura del laboratorio (°C, dato de la guía), radiación del filamento (W = cr·T^4,183), tensión de la termopila por vatio radiado (V/W), la resistencia de 100 Ω (al 2 %), la calibración de los polímetros, el desajuste del cero del amplificador (V de salida con amplificación 10³) y lo que da la termopila solo con la luz del laboratorio (V)
function newLab(){const u=a=>(rnd()-.5)*a;return {r0:.165*(1+u(.04)),rc:.015*(1+u(.6)),ta:Math.round((20.5+3.5*rnd())*2)/2,cr:Math.pow(10,-11.94)*(1+u(.06)),ka:.179e-3*(1+u(.08)),r1:100*(1+u(.02)),g1:1+u(.006),g2:1+u(.006),g3:1+u(.006),of:u(6e-4),am:1.1e-4*(1+u(.4))}}
let LAB=newLab();const SESV=4,ZR=.30; // recorrido del mando de cero: de −ZR a +ZR voltios de salida con amplificación 10⁴
// al abrir, todo encendido y como pide la ficha: primera parte (continua, con la resistencia de 100 Ω), amplificador en «low drift», 10³ y 1 s. Cada parte recuerda la posición del mando de la fuente y los alcances de los polímetros
const DIAL0=[['DCV2','DCA200','DCV200m'],['DCV20','ACA10','ACV20']].map(L=>L.map(pdi)),initState=()=>({p:0,k:[5.4,1],fe:1,ae:1,tr:0,mo:1,ze:0,ga:3,ta:3,lz:1,on:[1,1,1],d:DIAL0.map(q=>q.slice())});
let S=initState();
// mientras la mano pasa el montaje de una parte a la otra (cambio.js): MT.k, lo que marca el mando de la fuente; MT.d, los selectores; MT.c, en qué parte está cerrado el circuito (−1: abierto)
let MT=null;const KNB=()=>MT?MT.k:S.k[S.p],DIA=i=>MT?MT.d[i]:S.d[S.p][i],CIR=()=>MT?MT.c:S.p;
/* ================= física ================= */
// Filamento de wolframio: su resistencia crece con la temperatura, R = R0 (1 + α t + β t²), con t en °C. Se calienta con la potencia eléctrica y se enfría radiando (casi como T⁴) y, un poco, por el gas y los soportes.
// La termopila recibe una parte fija de lo que radia el filamento, y también la luz del laboratorio si está encendida (LAB.am; el profesor, 28 dic 2026, 20:05: «un botón de apagar luz, o de mucha menos luz, para que en el fotómetro no entre luz ambiente»), y da una tensión proporcional, de milivoltios, que el amplificador multiplica. El voltímetro mide en la caja de conexiones: ve también la pequeña resistencia del cable de la lámpara.
const ALF=4.82e-3,BET=6.76e-7,NRAD=4.183,KCON=.00344,CTH=.085,RSRC=.10,AMPG=[1,10,100,1e3,1e4,1e5],AMPT=[0,.1,.3,1,3]; // pérdidas por conducción (W/K), capacidad calorífica (J/K) y resistencia interna de la fuente
const gau=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*Math.PI*rnd()),TAK=()=>LAB.ta+273.15,rfil=T=>{const t=T-273.15;return LAB.r0*(1+ALF*t+BET*t*t)},prad=T=>LAB.cr*(Math.pow(T,NRAD)-Math.pow(TAK(),NRAD));
const D={T:293,vt:0,vo:null,dr:0,out:0,I:0,V:0,E:0,tm:0,ov:0,s:['','',''],A:{},pb:0,pf:0,f0:0,f1:0,L:-1,dT:0,lz:1};
function fis(dt){const ci=CIR(),p2=ci===1,k=S.tr||!S.fe||ci<0?0:KNB(),E=p2?k:Math.max(0,1.01*k-1.72),Rs=RSRC+LAB.rc+(p2?.012:LAB.r1+1.1),T0=D.T; // fuerza electromotriz (eficaz en alterna, media en continua) y resistencia en serie con el filamento: fuente, cable, amperímetro y, en la primera parte, los 100 Ω
 {let t=0;while(t<dt-1e-9){const h=Math.min(.01,dt-t),I=E/(rfil(D.T)+Rs);D.T=Math.max(TAK(),D.T+h*(I*I*rfil(D.T)-prad(D.T)-KCON*(D.T-TAK()))/CTH);t+=h}}D.dT=(D.T-T0)/Math.max(dt,1e-3);
 const R=rfil(D.T);D.E=E;D.I=E/(R+Rs);D.V=D.I*(R+LAB.rc);
 D.ov=p2&&D.I>6?D.ov+dt:0;if(D.ov>4&&!S.tr){S.tr=1;D.ov=0;SON.interruptor(PSO.fue(),1.2);mcSync()} // el fusible automático de la fuente, térmico, salta si se pasa de 6 A durante un rato (no con el pico de encender la lámpara en frío)
 const G=AMPG[S.ga],tau=AMPT[S.ta];D.vt+=(LAB.ka*prad(D.T)+LAB.am*D.lz-D.vt)*(1-Math.exp(-dt/2.2));D.dr+=gau()*4e-5*Math.sqrt(dt)-D.dr*dt/600;
 const ob=cl(G*(D.vt+(S.ze*.1+LAB.of+D.dr)*1e-3),-10.6,10.6);D.vo=!S.ae?0:D.vo===null?ob:D.vo+(ob-D.vo)*(tau?1-Math.exp(-dt/tau):1)}
function lee(){const p2=CIR()===1,G=AMPG[S.ga],tau=AMPT[S.ta],[a,b,c]=[0,1,2].map(i=>PDI[DIA(i)]);D.out=S.ae?cl(D.vo+gau()*G*2.5e-7/Math.sqrt(1+tau/.05),-10.6,10.6):0;
 // el amperímetro solo mide con el alcance que corresponde al borne en el que está su cable; la continua rectificada, sin filtrar, también tiene alterna
 const s=[pLee(a.fn==='OHM'?null:a.fn==='DCV'?D.out*LAB.g1:0,a),pLee(b.fn==='OHM'?null:(p2?b.id==='ACA10':b.id==='DCA200'||b.id==='DCA20')?D.I*LAB.g2:0,b),pLee(c.fn==='OHM'?null:c.fn===(p2?'ACV':'DCV')?D.V*LAB.g3:!p2&&c.fn==='ACV'?D.V*.48*LAB.g3:0,c)];let ch=false;s.forEach((q,i)=>{if(q!==D.s[i]){D.s[i]=q;ch=true}});return ch}
// la luz de la lámpara: color y brillo del filamento, resplandor, vidrio y lo que alumbra a su alrededor. Devuelve true si se nota el cambio
function luzL(f){const T=D.T*1.42,L=cuBrillo(T,2100),d=Math.sqrt(L);if(!f&&Math.abs(d-D.L)<.0025*(1+4*d))return false;D.L=d;const c=cuIncan(T),q=v=>c.map(x=>x*v);const h=cuTj([.030,.030,.033].map((v,i)=>v+c[i]*240*L));FILM.color.setRGB(...h);FOCO.luz(...q(30*L*(1+1.5*(1-D.lz))));uGL.value.set(...q(1.1*Math.pow(L,.62)*(1+.4*(1-D.lz))));RES.pon(cuTj(q(1.1*Math.min(1,2.4*Math.pow(L,.40)))),L<2e-5?0:.020+.230*Math.pow(L,.30));return true}
drawView=(f=>function(cam,...a){if(cam===CAM)RES.mira();return f(cam,...a)})(drawView);
// en cada fotograma: lo que se está moviendo. Las lecturas se renuevan unas tres veces por segundo, como en los aparatos
// la luz del laboratorio: al apagarla queda mucha menos, la justa para leer los aparatos
function luzS(){SALA(.30+.70*D.lz);luzL(true)}
function paso(dt){let mv=false;if(dt>0){if(Math.abs(D.lz-S.lz)>.002){D.lz+=(S.lz-D.lz)*(1-Math.exp(-dt/.11));if(Math.abs(D.lz-S.lz)<=.002)D.lz=S.lz;luzS();mv=true}fis(dt);D.tm-=dt;tRel=performance.now();if(D.tm<=0){D.tm=.36;if(lee())mv=true}}
 if(luzL())mv=true;for(const k of['pf','pb','f0','f1'])if(D[k]>0){D[k]=Math.max(0,D[k]-dt/.16);mv=true}
 if(MT&&dt>0){MT.paso(dt);mv=true}if(giros(dt))mv=true;if(GOL.paso(dt)){mv=true;LAM.rotation.x=GOL.y(9.2,2.6,.011);LAM.rotation.z=GOL.y(8.1,2.8,.007,.6);TER.rotation.x=GOL.y(6.3,2.9,.007)}if(AUGON){augPaso(dt);mv=true}
 wSync();return mv}
// con todo quieto solo cambian las cifras: se redibuja nada más ese trozo
let tRel=performance.now();setInterval(()=>{const t=performance.now(),dt=Math.min(2,(t-tRel)/1000);if(dt<.3)return;tRel=t;if(document.hidden||RUN||window.__draw===false||window.__frz)return;fis(dt);const c=lee();if(luzL()){wSync();invalidate();return}if(c){wSync();invalidate()}},120);
/* ================= todo en su sitio ================= */
const ANG=()=>({kf:FUE.ang(KNB()),mode:-AAN.mode(S.mo)*DEG,zero:-S.ze/ZR*135*DEG,gain:-AAN.gain(S.ga)*DEG,tau:-AAN.tau(S.ta)*DEG}),KG={kf:FUE.k.g,mode:AMP.k.mode.g,zero:AMP.k.zero.g,gain:AMP.k.gain.g,tau:AMP.k.tau.g};
function giros(dt){const a=ANG();let mv=false;for(const k in KG){const d=a[k]-(D.A[k]??a[k]);if(Math.abs(d)>1e-4){D.A[k]=a[k]-d*Math.exp(-dt*26);mv=true}else D.A[k]=a[k];KG[k].rotation.z=D.A[k]}return mv}
// deja a la vista lo que hay en la parte p
// Lo de la otra parte no se dibuja ni da sombra, pero sí se calcula la luz que le llega: así, durante el cambio, cada pieza se ve bien en los dos sitios. (Al comprobar los choques, fis, se esconde del todo)
const capa=(g,on)=>{if(typeof PHSKIP!=='undefined'){g.visible=on;return}g.visible=true;g.traverse(o=>{if(o.isMesh){const u=o.userData;if(u.lm===undefined)u.lm=o.layers.mask;o.layers.mask=on?u.lm:0}})};
const monta=p=>{const t=MT&&p===MT.p?MT:null,e=n=>t?t.en[n]:p;for(const n in PZ)PZ[n].forEach((o,q)=>capa(o.g,e(n)===q));capa(REG,t?t.res:p===0);for(const k of['S','T']){const on=(k==='T')===TALL;CBS[k].c.visible=on;CBS[k].p.forEach((L,q)=>{for(const n in L)if(on)capa(L[n],e(n)===q);else L[n].visible=false});for(const g of PLK[k])g.visible=on}};
function layout(){if(MT)MT.fin();const l=LY(),p=(g,q)=>{g.position.set(q[0],0,q[1]);g.rotation.y=q[2]||0};p(FUE.g,l.fue);p(AMP.g,l.amp);p(BAN,l.ban);BAN.position.y=TALL?0:PEA;p(PEG,l.ban);PEG.visible=!TALL;LAM.rotation.y=LAR();p(CAJ,l.caj);HOJ.sit(...(PM()&&l.hp||l.ho));[[M1,l.m1],[M2,l.m2],[M3,l.m3]].forEach(([m,q],i)=>{m.at(...q);const a=q[2],[u,r]=l.rot?l.rot[i]:[0,0];ROT[i].visible=!!l.rot;ROT[i].position.set(q[0]+Math.sin(a)*r+u,0,q[1]+Math.cos(a)*r);ROT[i].rotation.y=a});monta(S.p);SC.updateMatrixWorld(true);luzL(true);wSync()}
function wSync(){FUE.pon(S.fe,S.tr);AMP.ent(S.ae?S.mo:-1);FUE.btn.g.position.z-=.0016*D.pf;FUE.fij.forEach((b,i)=>b.g.position.z=-.0016*D['f'+i]);AMP.btn.g.position.z=-.0024*D.pb;[M1,M2,M3].forEach((m,i)=>{m.pon(DIA(i),!!S.on[i],D.s[i]);if(MT&&MT.gd[i]!==undefined)m.K.rotation.z=MT.gd[i]});}
/* ================= lo que se oye ================= */
// solo los pulsadores, los conmutadores y las clavijas, que tienen su golpe; la fuente y los polímetros encendidos no hacen ruido
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),fue:()=>PSO.w(FUE.g,0,.08,0),amp:()=>PSO.w(AMP.g,0,.08,0),m:i=>PSO.w([M1,M2,M3][i].G,0,.08,0),lam:()=>PSO.w(LAM,0,YAX,0),caj:()=>PSO.w(CAJ,0,.05,0)};
SON.clavija=(p,t=0,sa)=>SON.toca('sel',sa?.30:.38,p,{i:0,t,k:sa?1.06:1});
/* ================= mandos ================= */
const sig=()=>{lee();mcSync();invalidate()};
const ya=()=>{if(MT)MT.fin()};
function setK(v){ya();v=cl(v,0,FUE.max);if(v===S.k[S.p])return;S.k[S.p]=v;fis(.001);sig()}
function setN(k,v,a,b){ya();v=cl(v,a,b);if(v===S[k])return;S[k]=v;sig()}
function setC(k,v,n){ya();v=((Math.round(v)%n)+n)%n;if(v===S[k])return;S[k]=v;if(k==='mo')D.vo=null;SON.selector(PSO.amp());sig()}
function setM(i,v){ya();if(v===S.d[S.p][i])return;S.d[S.p][i]=v;SON.selector(PSO.m(i));sig()}
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;SON.interruptor(null,.9);sig()}
function pOn(i){ya();S.on[i]=S.on[i]?0:1;SON.boton(PSO.m(i),.8);sig()}
function rearma(){ya();D.pf=1;if(S.tr){S.tr=0;S.k[1]=Math.min(S.k[1],6);SON.interruptor(PSO.fue())}else SON.boton(PSO.fue(),.5);sig()} // al rearmar, el mando vuelve como mucho a 6 V, para que no salte otra vez
const fijo=i=>()=>{ya();D['f'+i]=1;SON.boton(PSO.fue(),.5);sig()}; // los de las salidas fijas: sin carga, solo ceden
// los interruptores, detrás de cada aparato, junto a su cable
function redF(){ya();S.fe=S.fe?0:1;SON.interruptor(PSO.fue());sig()}
function redA(){ya();S.ae=S.ae?0:1;D.vo=null;SON.interruptor(PSO.amp());sig()}
function descarga(){ya();D.pb=1;SON.boton(PSO.amp());sig()}
// Cambiar de parte es cambiar el montaje: la fuente pasa de continua a alterna (o al revés), se quita o se pone la resistencia de 100 Ω y el amperímetro cambia de borne. Lo hace una mano (cambio.js); si no ha llegado, o si se pulsa otra vez, se cambia de golpe. Mientras tanto, la bombilla se enfría
function setP(p){if(p===S.p){ya();return}ya();if(!document.hidden&&window.__draw!==false){if(CUM.ya)MANO.carga();if(MANO.lista||MANO.viene){cambia(p);return}}deGolpe(p)}
function deGolpe(p){S.p=p;S.tr=0;D.ov=0;D.vo=null;D.T=TAK();D.vt=LAB.am*D.lz;for(const [g,t,s] of[[PSO.fue(),0,1],[PSO.fue(),.13,0],[PSO.caj(),.27,p],[PSO.m(1),.42,0]])SON.clavija(g,t,s);LUCES.a();fis(.02);D.tm=0;sig()}
//@@FILE cambio.js
function applyState(){D.lz=S.lz;luzS();D.T=TAK();D.vt=0;D.vo=null;fis(2.5);D.vt=LAB.ka*prad(D.T)+LAB.am*D.lz;D.vo=null;fis(.02);D.A={};lee();giros(0);luzL(true);wSync();ponTa();invalidate()}
function ponTa(){const e=$('#tamb');if(e)e.textContent=LAB.ta.toFixed(1).replace('.',LNGU.t(',','.'))} // la temperatura del laboratorio, en la guía
LNGU.guias.push(ponTa);
function reinicio(){ya();const p=S.p;S=initState();if(p!==S.p)LUCES.a();D.tm=0;applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('r0',.15,.18)&&n('rc',.005,.03)&&n('ta',20,25)&&n('cr',1e-12,1.3e-12)&&n('ka',1.6e-4,2e-4)&&n('r1',98,102)&&n('g1',.99,1.01)&&n('g2',.99,1.01)&&n('g3',.99,1.01)&&n('of',-1e-3,1e-3)&&n('am',5e-5,2e-4)))return;const f=(v,a,b,d)=>isFinite(+v)&&v!==null?cl(+v,a,b):d,e=(v,b,d)=>Math.round(f(v,0,b,d)),o=initState(),L=(a,g)=>Array.isArray(a)?a:g;
 LAB={};for(const k of['r0','rc','ta','cr','ka','r1','g1','g2','g3','of','am'])LAB[k]=+x[k];S={p:s.p?1:0,k:o.k.map((d,i)=>f(L(s.k,[])[i],0,FUE.max,d)),fe:s.fe===0?0:1,ae:s.ae===0?0:1,tr:0,mo:s.mo?1:0,ze:f(s.ze,-ZR,ZR,0),ga:e(s.ga,5,3),ta:e(s.ta,4,3),lz:s.lz===0?0:1,on:o.on.map((d,i)=>L(s.on,o.on)[i]?1:0),d:o.d.map((q,i)=>q.map((d,j)=>e(L(L(s.d,[])[i],[])[j],PDI.length-1,d)))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.03,.56],T:[0,.56],P:[.06,.35]};
// t: giro y altura en el móvil de pie, donde los polímetros quedan delante
const cerca=(g,x,y,z,d,a,e,t)=>()=>[PSO.w(g,x,y,z),TALL&&t&&t[2]||d,g.rotation.y+(TALL&&t?t[0]:a),TALL&&t?t[1]:e],enB=(x,y,d,a,e,t)=>()=>[PSO.w(BAN,TALL&&t?t[3]:x,y,0),TALL&&t?t[2]:d,BAN.rotation.y+(TALL&&t?t[0]:a),TALL&&t?t[1]:e];
const KEYS={fue:{dbl:cerca(FUE.g,0,.098,0,.52,0,.16,[0,.50,.57])},amp:{dbl:cerca(AMP.g,0,.10,0,.46,0,.20,[0,.50])},ban:{dbl:enB(.02,.165,.86,.12,.30,[0,.42,1.17,-.062])},ter:{dbl:enB(XT+.04,.225,.50,.30,.30,[0,.26,.80,XT+.055])},lam:{dbl:enB(XL,.225,.34,.10,.22)},caj:{dbl:cerca(CAJ,0,.045,0,.36,0,.78)},hoj:{dbl:()=>TALL?HOJ.cerca(0,.20):HOJ.cerca(.30,.62)},fbt:{tap:rearma,dbl:false},frk:{tap:redF,dbl:false},abk:{tap:redA,dbl:false},fi0:{tap:fijo(0),dbl:false},fi1:{tap:fijo(1),dbl:false},abt:{tap:descarga,dbl:false}};
mando('kf',FUE.k,'fue',()=>ANG().kf,a=>setK(Math.round(FUE.val(a)*20)/20),.0420,.0195,166);
mando('kmo',AMP.k.mode,'amp',()=>ANG().mode,a=>setC('mo',a>0?1:0,2));mando('kze',AMP.k.zero,'amp',()=>ANG().zero,a=>setN('ze',a/135*ZR,-ZR,ZR));
mando('kga',AMP.k.gain,'amp',()=>ANG().gain,a=>setC('ga',cercaDe(a,6,AAN.gain),6));mando('kta',AMP.k.tau,'amp',()=>ANG().tau,a=>setC('ta',cercaDe(a,5,AAN.tau),5));
[M1,M2,M3].forEach((m,i)=>pMando(m,'p'+i,()=>S.d[S.p][i],v=>setM(i,v),()=>pOn(i)));
tag(FUE.B,'fue');tag(AMP.B,'amp');tag(FUE.btn.B,'fbt');basculaK(FUE.red,'frk');basculaK(AMP.red,'abk');tag(AMP.btn.B,'abt');tag(BAB,'ban');tag(TEB,'ter');tag(LAB_,'lam');tag(CJB,'caj');tag(REG.B,'caj');tag(HOJ.B,'hoj');tocable(FUE.btn.g.parent,'fbt',.0080);FUE.fij.forEach((b,i)=>{tag(b.B,'fi'+i);tocable(b.g.parent,'fi'+i,.0080)});tag(PEB,'ban');tocable(AMP.btn.g.parent,'abt');
{const m=new THREE.Mesh(new THREE.SphereGeometry(RBU,16,12),new THREE.MeshBasicMaterial({visible:false}));m.position.y=YBU;m.userData={pick:true,k:'lam',noFit:true};LAM.add(m)}
const HLG={kf:[FUE.k.B]};

// las cifras se leen en los propios polímetros, también en el móvil: no hay ventanitas, y solo se busca sitio para el panel
ventanitas({el:document.createElement('div')});
// en apaisado, la hoja de la pared se corre lo justo para que la bombilla, desde la vista de partida, caiga en el hueco que hay entre los dos circuitos
{const f=fitV0;fitV0=()=>{const v=f();if(!TALL){const e=v.dist*Math.cos(v.el),a=v.tg.x+e*Math.sin(v.az),b=v.tg.z+e*Math.cos(v.az),l=PSO.lam(),g=HOJ.g.position,x=a+(l.x-a)*(g.z-b)/(l.z-b)+.0025;if(Math.abs(x-g.x)>.0015){HOJ.sit(x,g.y,HOJ.s);BAKE.request();invalidate()}}return v}}

/* ================= radiación y corriente (vista añadida: en el laboratorio no se ve) ================= */
// El filamento radia hacia todos los lados: unos rayos quietos, que se notan más cuanto más radia. De todos, solo los que entran por el tubo negro y llegan hasta el cono de la termopila la calientan: es el haz que se dibuja entero.
// Por los cables, puntos claros que avanzan como lo hacen los electrones: en un solo sentido en continua, y yendo y viniendo en alterna. De la termopila al amplificador, una corriente pequeñísima
const AUGR={ok:false,ph:0};
function augHaz(){const G=AUGR.G=new THREE.Group();BAN.add(G);const mt=AUGR.m=new THREE.MeshBasicMaterial({color:0xff7a3c,transparent:true,opacity:.3,depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}),haz=(xa,xb,ra,rb)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(rb,ra,xb-xa,30,1,true).rotateZ(-Math.PI/2),mt);b.position.set((xa+xb)/2,YAX,0);b.renderOrder=109;G.add(b)},xs=XT+.022;
 haz(xs,XL,.0150,.0010);haz(XT+.004,xs,.0052,.0150);
 // rayos: finos, desde el vidrio hacia fuera, cada vez más tenues
 AUGR.r=new THREE.ShaderMaterial({uniforms:{uC:{value:new THREE.Color()},uA:{value:0}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false,vertexShader:'varying float vL;void main(){vL=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 uC;uniform float uA;varying float vL;void main(){gl_FragColor=vec4(uC,uA*smoothstep(0.,.12,vL)*pow(1.-vL,1.4));}'});
 const g=[],N=46;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),f=i*2.399963,d=V3(r*Math.cos(f),y,r*Math.sin(f));if(d.y<-.55||d.x<-.94)continue;g.push(new THREE.CylinderGeometry(.0004,.0009,.095,5,1,true).translate(0,.0255+.0475,0).applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d))))}
 for(const q of g){const m=new THREE.Mesh(q,AUGR.r);m.position.set(XL,YAX,0);m.renderOrder=109;G.add(m)}G.traverse(q=>{q.userData.noFit=true;q.raycast=()=>{}});
 const D_=[['P2','la',1],['L2','la',-1],['L1','la',1],['A1','la',-1],['P1','la',-1],['T1','te',-1],['T2','te',1]];AUGR.C={};for(const k of['S','T'])AUGR.C[k]=[0,1].map(p=>COR.grupo(CBC[k][p],D_));AUGR.ok=true}
function augVe(on){AUGR.G.visible=on;for(const k of['S','T'])AUGR.C[k].forEach((g,p)=>g.visible=on&&(k==='T')===TALL&&p===CIR())}
function augPaso(dt){if(!AUGR.ok)return;augVe(true);const q=Math.max(0,prad(D.T))/25,kr=Math.min(1,Math.sqrt(q)),tc=cl((D.T-600)/900,0,1),c=[1,.20+.52*tc,.07+.30*tc*tc],kt=Math.min(1,Math.pow(Math.max(0,D.vt)/4.5e-3,.4)),ki=Math.min(1,Math.sqrt(D.I/(CIR()===1?4.5:.14)));AUGR.m.color.setRGB(...c);AUGR.m.opacity=.44*kr;AUGR.r.uniforms.uC.value.setRGB(...c);AUGR.r.uniforms.uA.value=.95*kr;
 AUGR.ph+=dt*2*Math.PI*.55;const u=COR.u;COR.pon('la',CIR()===1?.85*ki*Math.cos(AUGR.ph):u.la.uP.value+ki*dt*1.5,ki<1e-3?0:.35+.6*ki);COR.pon('te',u.te.uP.value+kt*dt*.7,kt<.02?0:.2+.6*kt)}
function augSync(on){if(on&&!AUGR.ok)augHaz();if(!AUGR.ok)return;augVe(on);if(on)augPaso(0)}

/* ================= panel ================= */
partes([['1','<i>R</i><sub>0</sub>'],['2','radiación']],()=>S.p,setP);LUCES.def(()=>[0,1],()=>MT?MT.p:S.p,monta);
mcSl(()=>({l:()=>'Fuente',n:'Mando de la fuente',a:0,b:FUE.max,s:.01,f:.01,g:KNB,w:setK,hl:'kf'}));mcMet([['Salida',M1,()=>DIA(0)],['<i>I</i>',M2,()=>DIA(1)],['<i>V</i>',M3,()=>DIA(2)]]);
//@@FILE luz_btn.js
luzBtn(()=>S.lz,setLz);SALA.engancha();
{const b=$('#brkBtn');b.onclick=rearma;MC.push(()=>{if(b.hidden!==!S.tr)b.hidden=!S.tr})}
//@@FILE sdb.js
//@@FILE ayu.js
const API={AYU:()=>AYU,fitDesk,SON,CUM,CUB,CUV,FOCO,LUCES,D,M1,M2,M3,PDI,pdi,FUE,AMP,BAN,TER,LAM,CAJ,HOJ,RES,setK,setN,setC,setM,setP,setLz,SALA,rearma,fis,lee,luzL,wSync,GOL,CBC,CLV,lay:LAY,XT,XL,YAX,LAB:()=>LAB,S:()=>S,rfil,MANO,MT:()=>MT,DIAL0,AG};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)
