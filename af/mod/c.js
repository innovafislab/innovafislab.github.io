/* ================= estado y física ================= */
const G=9.8,MAS=.0200,XV1=-.330,XV2=-.240,FMN=1,FMX=120; // masa que cuelga (kg), recorrido del vibrador (m) y de la frecuencia (Hz)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: densidad lineal de la cuerda (kg/m), rozamiento de la polea y anchura de las resonancias (Hz)
function newLab(){return {mu:.70e-3*(1+(rnd()-.5)*.10),p:1-rnd()*.006,w:.62+rnd()*.12}}
let LAB=newLab();const SESV=2;
// Al abrir, la cuerda, de unos 58 cm, vibra con dos husos y los botones cambian las décimas. x: sitio del vibrador (m); f: frecuencia (Hz); a: amplitud (%); dg: cifra que cambian los botones, desde la derecha, o −1; du: la última que se eligió; on: interruptor; wv: forma de la señal; rx: regla (mm)
const initState=()=>{const x=-.282,L=XP-x,c=Math.sqrt(MAS*G*LAB.p/LAB.mu);return {x,f:Math.round(c/L*10)/10,a:70,dg:0,du:0,on:1,wv:0,rx:-20,W:0}};
let S=initState();const N0=CU.n,D={A:new Float32Array(N0+1),C:new Float32Array(N0+1),Y:new Float32Array(N0+1),Z:new Float32Array(N0+1),t:0,ph:0,x:S.x,mx:0,qt:0};
const cel=()=>Math.sqrt(MAS*G*LAB.p/LAB.mu),arm=n=>n*cel()/(2*(XP-S.x));
// Las cuatro formas de la señal, todas con la misma altura, como suma de senos: [orden, amplitud, fase]
const ONDA=[[[1,1,0]],[1,3,5,7].map((m,i)=>[m,8/(Math.PI*m)**2,i%2*Math.PI]),[1,2,3,4,5,6,7,8].map(m=>[m,2/(Math.PI*m),(m+1)%2*Math.PI]),[1,3,5,7,9].map(m=>[m,4/(Math.PI*m),0])],ONDN=['senoidal','triangular','diente de sierra','cuadrada'];
// El vástago sigue la señal, menos cuanto más deprisa va. Cada seno pone a la cuerda en régimen estacionario, con un extremo en el vástago y el otro fijo en la polea: y = Im{ X e^(imwt) sen(Ku)/sen(KL) }, con u la distancia a la polea y K = k(1 − id), que tiene en cuenta el rozamiento
const SAT=v=>.032*Math.tanh(v/.032);
function modos(){const L=XP-S.x;return ONDA[S.wv].map(([m,q,fa])=>{const f=m*S.f,k=2*Math.PI*f/cel(),d=LAB.w/(2*f),b=k*d,X=q*S.a/100*.0020/Math.hypot(1,f/95),sr=Math.sin(k*L)*Math.cosh(b*L),si=-Math.cos(k*L)*Math.sinh(b*L),n2=sr*sr+si*si,re=new Float32Array(N0+1),im=new Float32Array(N0+1);
 for(let i=0;i<=N0;i++){const u=L*(1-i/N0),a=Math.sin(k*u)*Math.cosh(b*u),c=-Math.cos(k*u)*Math.sinh(b*u);re[i]=X*(a*sr+c*si)/n2;im[i]=X*(c*sr-a*si)/n2}return {m,X,fa:fa-Math.atan(f/95),re,im,g:X/Math.sqrt(n2)}})}
// fase w·t: lo que sube el vástago y la forma de la cuerda
const vast=(M,t)=>{let y=0;for(const q of M)y+=q.X*Math.sin(q.m*t+q.fa);return y},forma=(M,t,o)=>{o.fill(0);for(const q of M){const s=Math.sin(q.m*t+q.fa),c=Math.cos(q.m*t+q.fa);for(let i=0;i<=N0;i++)o[i]+=q.re[i]*s+q.im[i]*c}for(let i=0;i<=N0;i++)o[i]=SAT(o[i]);return o};
// MO: los senos de ahora; AT y CT: entre qué alturas se mueve cada punto (la mitad de lo que recorre y su centro); SG: en qué sentido va cada huso; MT: lo que se abre la cuerda; NH: husos
let MO=[],AT=new Float32Array(N0+1),CT=new Float32Array(N0+1),SG=new Float32Array(N0+1),MT=0,NH=1;const NUL=new Float32Array(N0+1);
function reA(){if(!S.on){AT=NUL;CT=NUL;return}MO=modos();const A=new Float32Array(N0+1),C=new Float32Array(N0+1);if(MO.length===1){const q=MO[0];for(let i=0;i<=N0;i++)A[i]=SAT(Math.hypot(q.re[i],q.im[i]))}else{const hi=new Float32Array(N0+1).fill(-1),lo=new Float32Array(N0+1).fill(1),o=new Float32Array(N0+1);for(let j=0;j<72;j++){forma(MO,j/72*2*Math.PI,o);for(let i=0;i<=N0;i++){if(o[i]>hi[i])hi[i]=o[i];if(o[i]<lo[i])lo[i]=o[i]}}for(let i=0;i<=N0;i++){A[i]=(hi[i]-lo[i])/2;C[i]=(hi[i]+lo[i])/2}}
 AT=A;CT=C;MT=Math.max(...A);const q=MO.reduce((a,b)=>b.g>a.g?b:a);NH=Math.max(1,Math.round(q.m*S.f/arm(1)));for(let i=0;i<=N0;i++)SG[i]=Math.sin(NH*Math.PI*(1-i/N0))<0?-1:1}
reA();
// amplitud del vástago (m), y si se nota
const vib=()=>S.on&&S.a>0?MO.reduce((a,q)=>a+q.X,0):0;
function paso(dt){if(dt<=0)return true;let mv=false;const e=1-Math.exp(-dt/.30);let m=0,df=0;for(let i=0;i<=N0;i++){const d=AT[i]-D.A[i],c=CT[i]-D.C[i];df=Math.max(df,Math.abs(d),Math.abs(c));D.A[i]+=d*e;D.C[i]+=c*e;if(D.A[i]>m)m=D.A[i]}if(df>4e-5)mv=true;else{D.A.set(AT);D.C.set(CT);m=0;for(const v of AT)if(v>m)m=v}D.mx=m;const dx=S.x-D.x;if(dx){D.x+=cl(dx,-dt*.25,dt*.25);D.qt=.4;mv=true}else if(D.qt>0){D.qt-=dt;if(D.qt<=0&&!WIN)BAKE.fija(CBL.g);mv=true} // al quedarse quietos, los cables vuelven a contar como fijos, que da una sombra más limpia
 if(REP.t){REP.t-=dt;if(REP.t<=0){REP.t=.075;pulsa(REP.i)}mv=true}
 D.t+=dt;if(AUGON&&(S.on||m>4e-5)){D.ph+=dt*2*Math.PI*.42;mv=true}wSync();return mv||(!AUGON&&!WIN&&vib()>3e-5?'v':false)} // 'v': lo único que se mueve es la vibración
function wSync(){const x0=D.x;VIB.position.x=x0;cables(x0);
 if(AUGON&&!WIN)lenta();else{CU.env(x0,XP,0,D.A,GAR,null,SG,D.C);if(WIN||window.__frz||!S.on)EJE.position.y=0;else vibra(Math.random());COL.pon(0,0,0)}
 uMb.value=EJE.position.y;GN.pon(S.f.toFixed(1).replace('.',',')+'|'+S.dg+'|'+S.wv+'|'+S.on);GN.ampl(S.a);GN.enc(S.on);for(let i=0;i<4;i++)GN.pul(i,REP.i===i&&REP.on||D['b'+i]&&performance.now()-D['b'+i]<160)}
// el vástago, en un punto de su recorrido: u, de 0 (abajo) a 1 (arriba)
function vibra(u){uMb.value=EJE.position.y=MO.length?vast(MO,-MO[0].fa+Math.PI*(u-.5)):0}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(Math.round(v*10)/10,FMN,FMX);if(v===S.f)return;S.f=v;reA();sig()}
function setA(v){v=cl(Math.round(v),0,100);if(v===S.a)return;S.a=v;reA();sig()}
function setX(v){v=cl(Math.round(v*2e4)/2e4,XV1,XV2);if(v===S.x)return;S.x=v;reA();sig()}
/* ----- los botones del generador ----- */
// Subir y Bajar cambian la cifra elegida, y siguen mientras se mantienen pulsados (REP). Cifra: la primera vez enciende las cinco y elige la de la izquierda; luego va pasando a la derecha y, tras la última, la pantalla vuelve a su modo normal. Onda: la forma de la señal, que se ve en el piloto del modo normal
const REP={i:-1,t:0,on:false};
function pulsa(i){if(S.dg<0)S.dg=S.du;setF(S.f+(i?-1:1)*Math.pow(10,S.dg-1))}
function boton(i){D['b'+i]=performance.now();setTimeout(()=>{wSync();invalidate()},180);if(S.on){if(i<2)pulsa(i);else if(i===2){S.dg=S.dg<0?4:S.dg-1;if(S.dg>=0)S.du=S.dg}else{S.dg=-1;S.wv=(S.wv+1)%4;reA()}}wSync();sig()}
function red(v){if(S.on===v)return;S.on=v;if(v)S.dg=-1;reA();wSync();sig()}
function applyState(){reA();D.A.set(AT);D.C.set(CT);D.x=S.x;wSync();invalidate()}
function reinicio(){S=initState();applyState();D.qt=.1;mcSync()}
function sesLoad(s,x,f){if(!(x.mu>.6e-3&&x.mu<.8e-3&&x.p>.98&&x.p<=1&&x.w>.6&&x.w<.8))return;LAB={mu:+x.mu,p:+x.p,w:+x.w};const e=(k,a,b,d)=>Math.round(f(k,a,b,d));S={x:f('x',XV1,XV2,-.282),f:Math.round(f('f',FMN,FMX,20)*10)/10,a:e('a',0,100,70),dg:e('dg',-1,4,0),du:e('du',0,4,0),on:e('on',0,1,1),wv:e('wv',0,3,0),rx:f('rx',-60,60),W:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.13,.27],T:[.16,.36],P:[.12,.24]};
function layout(){}
// el generador, de cerca: por delante o, si se está mirando desde atrás, por detrás
const cerG=()=>Math.cos(az)<-.15?[V3(GX-.012,.045,GZ-.06),.30,Math.PI+.12,.20]:[V3(GX,.046,GZ+.05),.30,0,.12];
const KEYS={dsp:{dbl:cerG},gen:{dbl:cerG},amp:{grab(h,e){const x0=e.clientX,y0=e.clientY,a0=S.a;return {move(q){setA(a0+((q.clientX-x0)-(q.clientY-y0))*.6)}}},dbl:false},sw:{tap(){red(S.on?0:1)},dbl:false},
 vib:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.x-p.x;return {move(){const q=planePt(n,h.point);if(q)setX(q.x+o)}}},dbl:()=>[V3(D.x,.085,0),.34,-.1,.25]},pol:{dbl:()=>[V3(XP-.006,.078,0),.335,-.30,.20]}};
for(let i=0;i<4;i++){KEYS['b'+i]=i<2?{grab(){REP.i=i;REP.on=true;REP.t=S.on?.45:0;boton(i);return {move(){},end(){REP.i=-1;REP.on=false;REP.t=0;wSync();invalidate()}}},dbl:false}:{tap(){boton(i)},dbl:false};tag(BTB[i],'b'+i)}tag(GEN,'gen');DGM.userData={k:'dsp',pick:true,noFit:true};tag(KNB,'amp');tag(GN.sb,'sw');tag(VBO,'vib');tag(EJB,'vib');tag(MBR,'vib');tag(PSO,'pol');tag(POL,'pol');tag(PEB,'pol');
DESK.more=()=>{const p=[];for(let i=1;i<12;i++)for(const y of[-.024,.024])p.push(V3(XV1+(XP-XV1)*i/12,YC+y,0));return p}; // al encuadrar se cuenta con lo que se abre la cuerda, para que no quede debajo de los botones
const HLG={amp:[KNB],vib:[VBO],dsp:[],sw:[GN.sb]};

/* ================= la cuerda de cerca y el generador ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('Un trozo de la cuerda, cerca de la polea, visto de frente'),PIN=mkPin('pinL','','La frecuencia del generador y un trozo de la cuerda, de cerca',{cls:'lect fix',draw(br){drawOrtho(rectIn(RZ1,br),V3(XP-.127,YC,0),FZ,UPY,.112,{near:.0160,far:.0160})}});
PIN.el.append(fig('Cuerda',RZ1),fig('Generador',GN.Dc.dom()));

/* ================= a cámara lenta (vista añadida: en el laboratorio va demasiado deprisa para verla) ================= */
// La cuerda en cada instante, muy frenada. Su amplitud va cambiando poco a poco, como en el modo normal. Cuando se abre bastante, cada punto recorre una elipse estrecha: el movimiento hacia los lados va un cuarto de vuelta por detrás
function lenta(){const L=XP-D.x,g=MT>1e-7?D.mx/MT:0,yv=S.on?vast(MO,D.ph):0,q=MO.length?MO.reduce((a,b)=>b.g>a.g?b:a):null;forma(MO,D.ph,D.Y);for(let i=0;i<=N0;i++)D.Y[i]*=g;
 {const d=yv-D.Y[0];for(let i=0;i<=N0;i++){const e=Math.exp(-(((L*i/N0)/.05)**2));if(e<.002)break;D.Y[i]+=d*e}} // el extremo va siempre con el vástago
 // La cuerda llega recta y tangente a la garganta. s: su pendiente. Si viene de abajo, se ciñe a la polea antes de la vertical de su eje; si viene de arriba, después
 const s=-D.Y[N0-1]*N0/L,t=Math.atan(s),al=RGA*(1/Math.cos(t)-1),u0=RGA*Math.max(0,Math.sin(t));for(let i=N0;i>=0;i--){const u=L*(1-i/N0);if(u>.16)break;D.Y[i]=u<u0?GAR(u):D.Y[i]+al*Math.exp(-(((u-u0)/.05)**2))}
 {const q=N0*(1-.004/L),i=Math.floor(q);COL.pon(D.Y[i]+(D.Y[i+1]-D.Y[i])*(q-i),D.Y[N0],Math.max(0,-t))}
 if(q){const b=ELI(D.mx)*D.mx,c=Math.atan2(q.im[N0>>2]*Math.sign(SG[N0>>2]),q.re[N0>>2]*Math.sign(SG[N0>>2])),z=b*Math.sin(q.m*D.ph+q.fa+c-Math.PI/2);for(let i=0;i<=N0;i++)D.Z[i]=z*Math.sin(NH*Math.PI*(1-i/N0))}
 CU.ins(D.x,XP,0,D.Y,D.Z);EJE.position.y=yv}
function augSync(){wSync()}

/* ================= ventana de medida: la longitud de la cuerda ================= */
const rgl=v=>{for(const q of RGL.casters)q.layers.mask=v?1:0};rgl(false);
const X00=-.300,ZRG=.0108,ml=(q,cx,cy,sx)=>drawOrtho(q,V3(X00+mm(cx),YC,-mm(cy)),V3(0,-1,0),V3(0,0,-1),mm(sx),{near:.0550,far:.1350});
var MED=ventana({title:'La longitud de la cuerda',cls:'lw',html:'<div class="zg"><div class="zi" role="img" aria-label="La cuerda, del vibrador a la polea, vista desde arriba, con una regla al lado"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption>El vástago del vibrador y el eje de la polea, desde arriba, ampliados</figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure></div>',
 open(){VL.home()},close(){D.qt=0;BAKE.fija(CBL.g)},resize(){VL.clamp()},
 draw(br){rgl(true);RGG.position.set(X00+mm(S.rx),YC-.0006,ZRG);CU.env(D.x,XP,0,NUL);SC.updateMatrixWorld(true);const g=VL.geo(),mk=MED.el.querySelectorAll('.mk');ml(rectIn($('.lw .zi'),br),VL.cx,VL.cy,g.sx);
  [['.v1',(D.x-X00)*1000],['.v2',(XP-X00)*1000]].forEach(([k,x],i)=>{const el=$('.lw '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(30,36*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,cy=-9.0;ml(q,x+(el._px||0)*sx,cy-(el._py||0)*sy,sx/z);const [a,b]=VL.px(x-sx/2,cy+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});
  rgl(false);RGG.position.set(-.35,1.6,0);SC.updateMatrixWorld(true)}});
const VL=visor($('.lw .zi'),{w:690,h:110,cx:300,cy:0,lim:[-90,720,-90,100],zm:26,hit(m,tol,t){const x=S.rx,xv=(D.x-X00)*1000,y0=-1000*ZRG;if(m[1]<y0+tol&&m[1]>y0-28-tol*3&&m[0]>x-8-tol&&m[0]<x+706+tol){const o=x-m[0];return {cur:'ew-resize',move(q){setR(q[0]+o)}}}if(Math.abs(m[0]-xv)<50+tol&&(m[1]<y0-29+tol||m[1]>2)){const o=xv-m[0];return {cur:'ew-resize',move(q){setX(X00+mm(q[0]+o))}}}return null}});
for(const k of['.v1','.v2'])zoomable($('.lw '+k),invalidate);
function setR(v){v=cl(v,-60,60);if(v===S.rx)return;S.rx=v;sig()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>MED.on?{l:()=>'Vibrador',n:'Posición del vibrador',a:XV1*1000,b:XV2*1000,s:.5,f:.5,g:()=>S.x*1000,w:v=>setX(v/1000)}:{l:()=>'Frecuencia',n:'Frecuencia del generador',a:FMN,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF});
mcSl(()=>MED.on?{l:()=>'Regla',n:'Posición de la regla',a:-60,b:60,s:.5,f:.5,g:()=>S.rx,w:setR}:{l:()=>'Amplitud',n:'Amplitud del generador',a:0,b:100,s:1,f:2,g:()=>S.a,w:setA,hl:'amp'});
mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':S.on?'<span>Medir <i>L</i></span>':'<span>Encender el generador</span>',on:()=>MED.on?MED.hide():S.on?MED.show():red(1)}]);
const API={D,MED,VL,setF,setA,setX,setR,boton,red,arm,modos,wSync,cel,CU,GN,EJE,uMb};
