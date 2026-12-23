
/* ================= estado y física ================= */
const G=9.8,MAS=.0200,XVN=-.300,XV1=-.330,XV2=-.240,FMN=1,FMX=120; // masa que cuelga (kg), recorrido del vibrador (m) y de la frecuencia (Hz)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: densidad lineal de la cuerda (kg/m), rozamiento de la polea y anchura de las resonancias (Hz)
function newLab(){return {mu:.70e-3*(1+(rnd()-.5)*.10),p:1-rnd()*.006,w:.46+rnd()*.10}}
let LAB=newLab();const SESV=1;
// al abrir: la cuerda, de unos 58 cm, vibra con dos husos
const initState=()=>{const x=-.282,L=XP-x,c=Math.sqrt(MAS*G*LAB.p/LAB.mu);return {x,f:Math.round(c/L*10)/10,a:70,dg:0,rx:-20,W:0}}; // posición del vibrador (m), frecuencia (Hz), amplitud (%), cifra que cambian los botones, regla (mm)
let S=initState();const N0=CU.n,D={A:new Float32Array(N0+1),Y:new Float32Array(N0+1),t:0,ph:0,x:S.x,mx:0};
const cel=()=>Math.sqrt(MAS*G*LAB.p/LAB.mu),arm=n=>n*cel()/(2*(XP-S.x));
// amplitud de cada punto en régimen estacionario: un extremo se mueve con el vibrador y el otro está fijo en la polea
function amp(f){const L=XP-S.x,k=2*Math.PI*f/cel(),d=LAB.w/(2*f),a0=S.a/100*.00135/Math.sqrt(1+(f/95)**2),q=Math.sinh(k*d*L)**2+Math.sin(k*L)**2,o=new Float32Array(N0+1);for(let i=0;i<=N0;i++){const u=L*(1-i/N0),v=a0*Math.sqrt((Math.sin(k*u)**2+Math.sinh(k*d*u)**2)/q);o[i]=.032*Math.tanh(v/.032)}return o}
let AT=amp(S.f);const reA=()=>{AT=amp(S.f)};
function paso(dt){if(dt<=0)return true;let mv=false;const e=1-Math.exp(-dt/.30);let m=0,df=0;for(let i=0;i<=N0;i++){const d=AT[i]-D.A[i];if(Math.abs(d)>df)df=Math.abs(d);D.A[i]+=d*e;if(D.A[i]>m)m=D.A[i]}if(df>4e-5)mv=true;else D.A.set(AT);D.mx=m;const dx=S.x-D.x;if(dx){D.x+=cl(dx,-dt*.25,dt*.25);mv=true}
 D.t+=dt;if(AUGON){D.ph+=dt*2*Math.PI*.42;mv=true}wSync();if(D.mvx&&!dx)BAKE.request();D.mvx=!!dx;return mv}
function wSync(){const x0=D.x,sh=x0-XVN;VIB.position.x=x0;for(const {q,p,b,w} of CBW)if(q.userData.sh!==sh){for(let i=0;i<w.length;i++)p.array[3*i]=b[3*i]+w[i]*sh;p.needsUpdate=true}for(const {q} of CBW)q.userData.sh=sh;
 if(AUGON&&!WIN)lenta();else{CU.env(x0,XP,0,D.A,GAR);EJE.position.y=0;COL.pon(0,0,0)}
 DSG.set(S.f.toFixed(1).replace('.',',')+'|'+S.dg);KNG.rotation.z=(140-280*S.a/100)*Math.PI/180;BTB.forEach((b,i)=>b.g.position.z=D['b'+i]&&performance.now()-D['b'+i]<160?-.0018:0)}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(Math.round(v*10)/10,FMN,FMX);if(v===S.f)return;S.f=v;reA();sig()}
function setA(v){v=cl(Math.round(v),0,100);if(v===S.a)return;S.a=v;reA();sig()}
function setX(v){v=cl(Math.round(v*2e4)/2e4,XV1,XV2);if(v===S.x)return;S.x=v;reA();sig()}
function boton(i){D['b'+i]=performance.now();setTimeout(()=>{wSync();invalidate()},180);if(i===2)S.dg=(S.dg+1)%3;else setF(S.f+(i?-1:1)*Math.pow(10,S.dg-1));wSync();sig()}
function applyState(){reA();D.A.set(AT);D.x=S.x;wSync();invalidate()}
function reinicio(){S=initState();applyState();BAKE.request();mcSync()}
function sesLoad(s,x,f){if(!(x.mu>.6e-3&&x.mu<.8e-3&&x.p>.98&&x.p<=1&&x.w>.3&&x.w<.8))return;LAB={mu:+x.mu,p:+x.p,w:+x.w};S={x:f('x',XV1,XV2,-.282),f:Math.round(f('f',FMN,FMX,20)*10)/10,a:Math.round(f('a',0,100,70)),dg:Math.round(f('dg',0,2)),rx:f('rx',-60,60),W:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.10,.26],T:[-.14,.34],P:[-.08,.22]};
function layout(){}
const KEYS={dsp:{wheel(q){setF(S.f+q*.1)},dbl:()=>[V3(GX,.052,GZ+.05),.30,0,.12]},gen:{dbl:()=>[V3(GX,.052,GZ+.05),.30,0,.12]},amp:{wheel(q){setA(S.a+q*4)},grab(h,e){const x0=e.clientX,y0=e.clientY,a0=S.a;return {move(q){setA(a0+((q.clientX-x0)-(q.clientY-y0))*.6)}}},dbl:false},
 vib:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.x-p.x;return {move(){const q=planePt(n,h.point);if(q)setX(q.x+o)}}},dbl:()=>[V3(D.x,.10,0),.36,-.1,.25]},pol:{dbl:()=>[V3(XP,.12,0),.34,-.1,.2]}};
for(let i=0;i<3;i++){KEYS['b'+i]={tap(){boton(i)},dbl:false};tag(BTB[i],'b'+i)}tag(GEN,'gen');tag(BTB[3],'gen');DGM.userData={k:'dsp',pick:true,noFit:true};tag(KNB,'amp');tag(VBO,'vib');tag(EJB,'vib');tag(PSO,'pol');tag(POL,'pol');tag(PEB,'pol');
const HLG={amp:[KNB],vib:[VBO],dsp:[]};

/* ================= la cuerda de cerca y el generador ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('Un trozo de la cuerda, cerca de la polea, visto de frente'),PIN=mkPin('pinL','','La frecuencia del generador y un trozo de la cuerda, de cerca',{cls:'lect fix',draw(br){drawOrtho(rectIn(RZ1,br),V3(XP-(XP-D.x)*.11,YC,0),FZ,UPY,.112,{near:.028,far:.0300})}});
PIN.el.append(fig('Cuerda',RZ1),fig('Generador',DSG.dom()));

/* ================= a cámara lenta (vista añadida: en el laboratorio va demasiado deprisa para verla) ================= */
// La cuerda en cada instante, muy frenada: y = Re{ a0 e^(iwt) sen(K(L-x))/sen(KL) }, con K = k(1 - i d), que tiene en cuenta el rozamiento
function lenta(){const L=XP-D.x,k=2*Math.PI*S.f/cel(),d=LAB.w/(2*S.f),a0=S.a/100*.00135/Math.sqrt(1+(S.f/95)**2),b=k*d,sr=Math.sin(k*L)*Math.cosh(b*L),si=-Math.cos(k*L)*Math.sinh(b*L),mr=a0/Math.sqrt(sr*sr+si*si),c=Math.min(1,.032/Math.max(1e-6,mr)*Math.tanh(mr/.032))*mr/2,g=D.ph-Math.atan2(si,sr)-Math.PI/2;
 for(let i=0;i<=N0;i++){const u=L*(1-i/N0);D.Y[i]=c*(Math.exp(b*u)*Math.cos(g+k*u)-Math.exp(-b*u)*Math.cos(g-k*u))}
 // La cuerda llega recta y tangente a la garganta. s: su pendiente. Si viene de abajo, se ciñe a la polea antes de la vertical de su eje; si viene de arriba, después
 const s=-D.Y[N0-1]*N0/L,t=Math.atan(s),al=RGA*(1/Math.cos(t)-1),u0=RGA*Math.max(0,Math.sin(t));for(let i=N0;i>=0;i--){const u=L*(1-i/N0);if(u>.16)break;D.Y[i]=u<u0?GAR(u):D.Y[i]+al*Math.exp(-(((u-u0)/.05)**2))}
 {const q=N0*(1-.004/L),i=Math.floor(q);COL.pon(D.Y[i]+(D.Y[i+1]-D.Y[i])*(q-i),D.Y[N0],Math.max(0,-t))}
 CU.ins(D.x,XP,0,D.Y);EJE.position.y=D.Y[0]}
function augSync(){wSync()}

/* ================= ventana de medida: la longitud de la cuerda ================= */
const rgl=v=>{for(const q of RGL.casters)q.layers.mask=v?1:0};rgl(false);
const X00=-.300,ml=(q,cx,cy,sx)=>drawOrtho(q,V3(X00+mm(cx),YC,-mm(cy)),V3(0,-1,0),V3(0,0,-1),mm(sx),{near:.0550,far:.1600});
var MED=ventana({title:'La longitud de la cuerda',cls:'lw',html:'<div class="zg"><div class="zi" role="img" aria-label="La cuerda, del vibrador a la polea, vista desde arriba, con una regla al lado"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption>El eje del vibrador y el de la polea, desde arriba, ampliados</figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure></div>',
 open(){VL.home()},close(){},resize(){VL.clamp()},
 draw(br){rgl(true);RGG.position.set(X00+mm(S.rx),YC-.0006,.0058);CU.env(D.x,XP,0,NUL);SC.updateMatrixWorld(true);const g=VL.geo(),mk=MED.el.querySelectorAll('.mk');ml(rectIn($('.lw .zi'),br),VL.cx,VL.cy,g.sx);
  [['.v1',(D.x-X00)*1000],['.v2',(XP-X00)*1000]].forEach(([k,x],i)=>{const el=$('.lw '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(30,31*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,cy=-8.0;ml(q,x+(el._px||0)*sx,cy-(el._py||0)*sy,sx/z);const [a,b]=VL.px(x-sx/2,cy+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});
  rgl(false);RGG.position.set(-.35,1.6,0);SC.updateMatrixWorld(true)}});
const NUL=new Float32Array(N0+1);
const VL=visor($('.lw .zi'),{w:690,h:110,cx:300,cy:0,lim:[-90,720,-90,100],zm:26,hit(m,tol,t){const x=S.rx,xv=(D.x-X00)*1000;if(m[1]<-6+tol&&m[1]>-34-tol*3&&m[0]>x-8-tol&&m[0]<x+706+tol){const o=x-m[0];return {cur:'ew-resize',move(q){setR(q[0]+o)}}}if(Math.abs(m[0]-xv)<50+tol&&(m[1]<-35+tol||m[1]>2)){const o=xv-m[0];return {cur:'ew-resize',move(q){setX(X00+mm(q[0]+o))}}}return null}});
for(const k of['.v1','.v2'])zoomable($('.lw '+k),invalidate);
function setR(v){v=cl(v,-60,60);if(v===S.rx)return;S.rx=v;sig()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>MED.on?{l:()=>'Vibrador',n:'Posición del vibrador',a:XV1*1000,b:XV2*1000,s:.5,f:.5,g:()=>S.x*1000,w:v=>setX(v/1000)}:{l:()=>'Frecuencia',n:'Frecuencia del generador',a:FMN,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF});
mcSl(()=>MED.on?{l:()=>'Regla',n:'Posición de la regla',a:-60,b:60,s:.5,f:.5,g:()=>S.rx,w:setR}:{l:()=>'Amplitud',n:'Amplitud del generador',a:0,b:100,s:1,f:2,g:()=>S.a,w:setA,hl:'amp'});
mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>L</i></span>',on:()=>MED.on?MED.hide():MED.show()}]);
const API={D,MED,VL,setF,setA,setX,setR,boton,arm,amp,wSync,cel,CU};
