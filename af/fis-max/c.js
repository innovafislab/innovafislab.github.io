/* ================= estado y física ================= */
// La rueda baja con aceleración constante A = g/(1 + I/(m r²)) mientras se desenrolla el hilo; abajo da media vuelta alrededor de su extremo y vuelve a subir enrollándolo por el otro lado, con nueve décimas de la velocidad. Son las mismas cuentas de la versión anterior
const GR=9.80,ACE=GR/(1+HP.Iz/(HP.m*r*r)),FI=2*r,SMIN=.10,SMAX=.55,LAB={c:COD.c||''},SESV=1,gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// Tres asignaturas hacen la práctica con este montaje. En Física y en Física Aplicada, IOI (?lab=faioi), cada parte tiene su ficha. En Mecánica Clásica (?lab=mecanica) la ficha es una, sin partes: en cada caída se miden los dos tiempos, como en la segunda (MEC). TRES: cada caída se repite tres veces, y no cinco. Lo que cambia en la guía, en css.html
const DELAB=new URLSearchParams(location.search).get('lab'),MEC=DELAB==='mecanica',TRES=MEC||DELAB==='faioi';
// p: parte (0, tiempo; 1, velocidad); s: distancia del deslizador (m); r: 1, suelta; pa: parada; l: cámara lenta
const initState=()=>({p:MEC?1:0,s:.40,r:0,pa:0,l:0,m:0});let S=initState();
// f: 0, las dos manos la sujetan arriba; 1, suelta; 2, las manos la enrollan; 3, van a cogerla. s: por dónde va la puerta (sigue al deslizador); d, v: lo que ha bajado el eje y su velocidad; t: tiempo; nb: rebotes; ld: por qué lado del eje estaba enrollado el hilo al soltarla (0, por delante; 1, por detrás); rot: giro; ta: ángulo de la media vuelta de abajo (−1, no está en ella), con su velocidad, la de llegada y dónde acaba; pr: 1, aún no ha llegado abajo; tc: lo que marca el cronómetro; ma: si está en marcha; dt: lo que marca la puerta; re: se han tocado los mandos de la puerta; co: el eje corta el haz; mv, mk, mq, mt: las manos: cuánto se ven, cuánto cierran los dedos, a qué distancia están de los topes (m) y por qué vuelta van los dedos; kg: qué parte del giro de verdad se ve mientras la enrollan; oy, oz: el vaivén: lo que gira el eje en horizontal (rad) y lo que se va hacia delante (m), con sus velocidades, py y pz
const D={f:0,s:.40,d:0,v:0,t:0,nb:0,ld:0,rot:0,ta:-1,tw:0,tv:0,te:0,pr:1,tc:0,ec:0,ma:0,med:0,dt:0,u:0,d0:0,r0:0,a0:-1,vs:0,h:0,re:0,co:false,mv:1,mk:1,mq:0,mt:0,kg:1,oy:0,oz:0,py:0,pz:0},LENTO=.2;
// Los mandos de la puerta y del cronómetro. Sin tocarlos, marcan lo que mide la práctica (D.ec: el adelanto o el retraso con el que se pone en marcha y se para el cronómetro en esta caída); al tocarlos, la puerta mide lo que pase a partir de entonces, en el modo que tenga su conmutador, y el cronómetro lo lleva quien lo pulsa. Al volver a empezar, todo vuelve a estar como lo pide la práctica
const GA=contador('pf',1),CR=cronoV(CRO,'cr',()=>[D.ma?Math.max(0,D.tc+D.ec):D.tc,!!D.ma]),libres=()=>{GA.nuevo();CR.libre();D.re=0};
function aCero(){TEC.toca(PVG.t);SNM.tecla();D.re=1;GA.cero();sig()}
function modoP(i=(GA.e.m+1)%PVG.n){SNM.tecla();D.re=1;GA.modo(i);sig()}
const quieto=()=>D.f===0&&D.s===S.s;
// por qué lado del eje se enrolla ahora el hilo: 1, por delante; −1, por detrás. Cambia cada vez que la rueda llega abajo, porque sigue girando en el mismo sentido
const LADO=()=>(D.nb+D.ld)%2?-1:1;
// El vaivén. Por bien montada que esté, los dos topes no se sueltan a la vez, y la rueda baja meciéndose un poco: el eje gira en horizontal, atrás y adelante, colgado de sus dos hilos, y toda ella va y viene unas décimas. Cuanto más largos son los hilos, más despacio; se va apagando, y el tirón de abajo lo aviva. Es solo lo que se ve: los tiempos y las velocidades no cambian
// mece(k): un empujón; VBI: lo que vuelve el eje a su sitio, por metro de hilo (1/s²), g por las distancias entre los hilos, arriba y abajo, y entre el cuadrado del radio de giro
const VBI=GR*XN*.0505/(.5*HP.Iz/HP.m+.00012),LHI=()=>TOP-YS+D.d,mece=k=>{const q=a=>(Math.random()<.5?-1:1)*a*(.7+.5*Math.random())*k,L=LHI();D.py=cl(D.py+q(.026)*Math.sqrt(VBI/L),-.045*Math.sqrt(VBI/L),.045*Math.sqrt(VBI/L));D.pz=cl(D.pz+q(.0011)*Math.sqrt(GR/L),-.002*Math.sqrt(GR/L),.002*Math.sqrt(GR/L))};
function vaiven(dt){if(D.f!==1&&D.f!==3){if(!D.oy&&!D.oz)return false;const k=Math.exp(-dt/.03);D.oy*=k;D.oz*=k;D.py=D.pz=0;if(Math.abs(D.oy)<1e-4&&Math.abs(D.oz)<1e-5)D.oy=D.oz=0;return true}
 // las manos, al cogerla, lo paran
 const L=LHI(),c=.16+(D.f===3?60*D.mk:0),n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;for(let i=0;i<n;i++){D.py-=(VBI/L*D.oy+c*D.py)*h;D.oy+=D.py*h;D.pz-=(GR/L*D.oz+c*D.pz)*h;D.oz+=D.pz*h}
 if(D.ta>=0&&D.ta>=D.te&&Math.abs(D.oy)+Math.abs(D.py)/5<.0012&&Math.abs(D.oz)+Math.abs(D.pz)/4<.00008){D.oy=D.oz=D.py=D.pz=0;return false}return true}
function cae(dt){const n=10,h=dt/n;if(D.ma)D.tc+=dt;for(let i=0;i<n;i++){
  if(D.ta>=0){D.t+=h;if(D.ta<D.te){const g=LADO(),da=Math.min(D.tw*h,D.te-D.ta);D.ta+=da;D.rot-=g*da;D.d=LMAX+r*Math.sin(D.ta);if(D.ta>=D.te&&D.te>=Math.PI){D.ta=-1;D.nb++;D.d=LMAX;D.v=-.9*D.tv}}continue}
  D.v+=ACE*h;const a=D.d,g=LADO();D.d+=D.v*h;D.t+=h;
  // el eje corta el haz: se para el cronómetro y la puerta mide lo que tarda en cruzarlo
  if(D.pr&&!D.med&&D.d>=S.s){const T=Math.sqrt(2*S.s/ACE);D.med=1;D.dt=Math.round((FI/(ACE*T)+gauss(.0002))*1000)/1000;D.ma=0;D.tc=Math.round(Math.max(0,T+D.ec)*100)/100}
  if(D.d>=LMAX&&D.v>0){D.rot-=g*(LMAX-a)/r;D.d=LMAX;D.pr=0;D.ta=0;D.tw=D.v/r;D.tv=D.v;D.te=D.v<.012?Math.PI/2:Math.PI;mece(.8*D.v/Math.sqrt(2*ACE*LMAX));D.v=0;continue}
  if(!D.pr&&D.v>0&&D.d<.02){D.d=.02;D.v=0}D.rot-=g*(D.d-a)/r;
  if(D.re){const c=Math.abs(D.d-S.s)<r;if(c!==D.co){D.co=c;if(c)GA.corta();else{GA.abre();if(GA.e.m===1&&GA.e.f&&Math.abs(D.v)>.01)GA.fin(Math.round((FI/Math.abs(D.v)+gauss(.0002))*1000)/1000)}}GA.paso(h)}}}
const TVU=[.70,1.50]; // lo que se tarda en volver a enrollar el hilo (s): algo fijo y, además, según lo que haya bajado
// Para recoger todo el hilo en ese tiempo la rueda tendría que dar más de diez vueltas por segundo, y a ese ritmo sus radios engañan al ojo, como las ruedas de los coches en el cine: parece quieta, o que gira al revés. Mientras la enrollan se ve girar a VGI vueltas por segundo, lo que hacen rodar los dedos en cada pasada, y así se distingue hacia qué lado la enroscan. eT: arranca y para poco a poco y, entre medias, va a ritmo constante
const VGI=1.25,RAM=.16,eT=u=>u<RAM?u*u/(2*RAM*(1-RAM)):u>1-RAM?1-(1-u)**2/(2*RAM*(1-RAM)):(u-RAM/2)/(1-RAM);
// Las manos sujetan la rueda mientras está arriba, la sueltan abriendo los dedos y vuelven para enrollarla. Se van también para medir el eje con el calibre
const MQF=.050,ha=(a,b,d)=>a<b?Math.min(b,a+d):Math.max(b,a-d);
function manos(dt){const q=D.f>1||D.f===0&&!CM.on&&!(S.r&&D.s===S.s),a=[D.mv,D.mk,D.mq].join();
 if(q){if(D.mv<.02){D.mk=0;D.mq=MQF}D.mv=ha(D.mv,1,dt/.13);D.mq=Math.max(0,D.mq-(.05+13*D.mq)*dt);if(D.mq<.012)D.mk=ha(D.mk,1,dt/.09)}
 else if(D.mv>0){D.mk=ha(D.mk,0,dt/.11);if(D.mk<.45)D.mq+=(.07+5*D.mq)*dt;if(D.mq>.015)D.mv=ha(D.mv,0,dt/.22)}
 return D.f===2||a!==[D.mv,D.mk,D.mq].join()}
function paso(dt){if(dt<=0)return true;let mv=false;D.vs=0;
 if(D.s!==S.s){const d=S.s-D.s,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.4*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.s=Math.abs(d)<=.0006?S.s:D.s+q;D.vs=q/dt;mv=true}
 if(manos(dt))mv=true;
 // las manos la alcanzan mientras aún se mueve, y la enrollan
 if(D.f===3){cae(dt);vaiven(dt);mv=true;if(D.mk>=1&&D.mq<=0)enrolla()}
 else if(D.f===2){D.u=Math.min(1,D.u+dt/(TVU[0]+TVU[1]*D.d0/LMAX));D.mt+=dt*2.5*Math.min(1,.25+D.u/RAM,.25+(1-D.u)/RAM);const e=eT(D.u);D.d=D.d0*(1-e);D.rot=-LADO()*D.kg*D.d/r+D.r0*(1-e);mv=true;if(D.u>=1){D.f=0;D.d=0;D.rot=0;D.r0=0;D.a0=-1}}
 // suelta: espera a que la puerta esté en su sitio y a que los dedos se abran
 else if(D.f===0&&S.r&&D.s===S.s){mv=true;if(D.mk<.35||D.mv<.05){D.f=1;D.d=D.v=D.t=D.rot=D.nb=0;D.ta=-1;D.pr=1;D.med=0;D.tc=0;D.ec=gauss(.012);D.ma=1;D.dt=0;D.oy=D.oz=D.py=D.pz=0;mece(1)}}
 if(TEC.paso(dt))mv=true;if(!S.pa&&CR.paso(dt*(S.l&&D.f===1?LENTO:1)))mv=true;
 if(D.f===1&&!S.pa){const h=dt*(S.l?LENTO:1);cae(h);if(vaiven(h)||!(D.ta>=0&&D.ta>=D.te))mv=true}else if(D.f!==1&&D.f!==3&&vaiven(dt))mv=true;
 if(CM.paso(dt))mv=true;
 wSync();return mv}
/* ================= todo en su sitio ================= */
const P1=V3(),P2=V3();
// un punto de la rueda, en el montaje: x, a lo largo del eje; y, z, desde él
const deW=(v,x,y,z)=>{const c=Math.cos(D.oy),s=Math.sin(D.oy);return v.set(x*c+z*s,W.position.y+y,D.oz+z*c-x*s)};
function wSync(){const y=YS-D.d,ne=Math.min(NVT,Math.max(0,LMAX-D.d)/(2*Math.PI*r)),lado=LADO(),a1=lado>0?0:Math.PI,a=D.ta>=0?(lado>0?D.ta:Math.PI-D.ta):D.f===2&&D.a0>=0?a1+(D.a0-a1)*(1-Math.min(1,D.u*9)):a1,xb=XA-ne*HPS,ys=ZT*Math.sin(a),zs=ZT*Math.cos(a);HILOS.pon();
 // las vueltas giran con el eje, y la última queda justo donde el hilo lo deja, en el ángulo a
 W.position.set(0,y,D.oz);W.rotation.y=D.oy;WR.rotation.x=D.rot;WH.rotation.x=lado*2*Math.PI*ne-a;for(const v of VUE)v.pon(ne,lado);
 HL1.pon(P1.set(-XN,TOP-.0061,ZB),deW(P2,-xb,ys,zs));HI1.userData.u.uLg.value=P1.distanceTo(P2);HL2.pon(P1.set(XN,TOP-TNS,ZB),deW(P2,xb,ys,zs));HI2.userData.u.uLg.value=P1.distanceTo(P2);
 VUE.ne=ne;VUE.z=ZT*Math.cos(a);
 const yp=YS-D.s;if(PUE._y!==yp||PUE._t!==TALL){PUE._y=yp;PUE._t=TALL;PUE.position.y=yp;CU2.position.y=yp;MO.updateMatrixWorld(true);ALI.pon(mul(PUE.matrixWorld,MP_))}
 ponManos();PVG.modo(GA.e.m);LED.set(D.re?GA.txt:D.dt.toFixed(3));CHR.set(CR.txt);haz();if(AUGON)augStep()}
// el pulgar, por delante, y el índice, por detrás, hacen rodar el tope: uno baja mientras el otro sube, o al revés si el hilo se enrolla por el otro lado; se abren un poco y vuelven a por él, primero los de una mano y luego los de la otra; la derecha se aparta hacia delante al pasar por la puerta
const PM_=V3(),PMX=V3(),PMY=V3(),MAP=[[MIZ,-1,0],[MDE,1,.5]];
function ponManos(){if(D.mv<=.004){MIZ.pon(PM_,1,0);MDE.pon(PM_,1,0);return}
 // sol: la rueda no ha bajado mucho más que la puerta y la izquierda empieza sola. g: cuánto se aparta la derecha al pasar por la puerta: abre los dedos, saca la mano hacia fuera (t), que el índice va por detrás del tope, y luego hacia delante; al volver, al revés. Lo mismo (d) al llegar y al irse; sale lo justo, para no dar con la varilla ni con la regla. ar: junto al soporte de arriba, las pasadas son más cortas; fi: cuánto baja el antebrazo (grados): más, cuanto más arriba está la rueda; el derecho, casi nada justo encima de la puerta
 const y=W.position.y,yp=PUE.position.y,e=y-yp,sol=YS-D.d0-yp>-.35,u=D.f===2?Math.min(1,D.u*9,(1-D.u)*9):0,g=e>0?1-cl((e-.070)/.080,0,1):sol?1:1-cl((-e-.176)/.090,0,1),ar=sst(.015,.130,D.d),fi=28+22*cl((y-.20)/.66,0,1),d=D.mq,hac=Math.max(0,d-.016);
 for(const [M,l,f] of MAP){const h=(D.mt+f)%1,q=h<.62?0:(h-.62)/.38,s=q?1-2*ease(q):-1+2*h/.62,z=l>0?cl((g-.24)/.76,0,1):0,t=cl(Math.max(d/.018,z/.45),0,1),k=D.mk*(1-.45*u*Math.sin(Math.PI*q))*(l>0?1-ease(cl(g/.24,0,1)):1),a=(l>0&&e>0?fi*sst(.090,.230,e):fi)*Math.PI/180+.105*u*s*ar*LADO(),sf=Math.sin(a),cf=Math.cos(a);M.ejes(PMX.set(l,0,0),PMY.set(0,-sf,cf));M.pon(PM_.set(l*(.0695+.0195*ease(t)+.25*Math.max(0,d-.034)),y-.75*sf*hac,(.0062+.0030*t)*ease(cl((t-.09)/.36,0,1))+cf*hac+.136*ease(cl((z-.21)/.79,0,1))),k,l>0&&sol?D.mv*sst(.030,.075,e):D.mv,u*s*(.45+.55*ar)*LADO())}}
const sig=()=>{mcSync();wSync();invalidate()};
// Las manos vuelven a enrollar el hilo y la rueda sube; el cronómetro y el contador se ponen a cero. No siempre se gira hacia el mismo lado: hay que seguir enrollándolo por donde ya venga, y eso se invierte cada vez que la rueda llega abajo. Si la cogen justo en la media vuelta de abajo, sin hilo enrollado, por el lado que tenga más cerca. a0: por dónde salía el hilo del eje al cogerla
function enrolla(){D.a0=D.ta>=0?(LADO()>0?D.ta:Math.PI-D.ta):-1;if(D.ta>Math.PI/2)D.nb++;D.ld=(D.nb+D.ld)%2;D.nb=0;D.ta=-1;D.d0=D.d;D.kg=Math.min(1,2*Math.PI*VGI*(TVU[0]+TVU[1]*D.d0/LMAX)*(1-RAM)*r/Math.max(D.d0,1e-6));D.r0=(()=>{let a=(D.rot+LADO()*D.kg*D.d0/r)%(2*Math.PI);if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;return a})();D.f=2;D.u=0;D.v=0;D.med=0;D.mt=0}
function sube(){if(D.f===1)D.f=3;S.r=0;S.pa=0;D.ma=0;D.tc=0;D.dt=0;D.med=D.f===3?1:0;libres()}
function setS(v){v=cl(v,SMIN,SMAX);if(v===S.s)return;sube();S.s=v;sig()}
function soltar(){if(CM.on)return;if(S.r)sube();else{libres();S.r=1;S.pa=0;S.m=0;USO.ev('soltar')}sig()}
// leer s en la regla: los recuadros de la derecha dejan sitio a la regla, ampliada, en sus dos cursores. Si la rueda estaba bajando, se vuelve a enrollar
function medir(){if(S.r)sube();S.m=S.m?0:1;if(S.m)USO.ev('regla');sig()}
function pausa(){if(!S.r)return;S.pa=S.pa?0:1;sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
function setP(i){if(i===S.p)return;S.p=i;sube();USO.ev('parte-'+(i+1));sig()}
function applyState(){Object.assign(D,{f:0,s:S.s,d:0,v:0,t:0,nb:0,ld:0,rot:0,ta:-1,pr:1,tc:0,ec:0,ma:0,med:0,dt:0,u:0,d0:0,r0:0,a0:-1,mv:1,mk:1,mq:0,mt:0,kg:1,oy:0,oz:0,py:0,pz:0});libres();S.r=0;S.pa=0;PUE._y=null;wSync();invalidate()}
function reinicio(){const p=S.p;S=initState();S.p=p;applyState();mcSync()}
// los enlaces de la lista de prácticas abren cada parte: #parte1 y #parte2
const parteH=()=>{const m=/^#parte([12])$/.exec(location.hash);return m?+m[1]-1:-1};
// (al entrar con otro código, el montaje es nuevo, pero la parte sigue siendo la misma)
function sesLoad(s,x,f){const h=parteH(),p=MEC?1:h<0?Math.round(f('p',0,1,0)):h;if((x.c||'')!==LAB.c){S.p=p;return}S={p,s:f('s',SMIN,SMAX,.40),r:0,pa:0,l:Math.round(f('l',0,1,0)),m:s.m?1:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.80,.29],T:[.80,.29],P:[.80,.29]},CRA=.66; // CRA: hacia dónde mira el cronómetro
// el cronómetro, a la derecha, derecho para quien mira (en el móvil en vertical, algo más atrás, para que no lo corte el borde); el calibre, a la izquierda y, en el móvil en vertical, delante
function layout(){const t=TALL;CRG.position.set(t?.296:.342,0,t?-.126:-.050);CRG.rotation.y=CRA;CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=t?.06:-.16;CAL_T.position.set(t?.005:-.330,.0004,t?.128:.075);box.classList.toggle('alto',t);{const p=PINS.find(p=>p.el.id==='pinN');if(p){p.zone=t?false:undefined;if(t)p.el.classList.remove('col','dos')}}PUE._y=null;CM.sync();wSync()}
// de cerca, el aparato queda en medio del hueco que dejan los recuadros, que van en una columna a la derecha. v: [punto al que se mira, distancia, giro, elevación]
const alLado=v=>{const b=box.getBoundingClientRect(),p=PIN.el.getBoundingClientRect(),x=p.left-b.left;if(p.width<20||x<b.width*.5||p.height<b.height*.4)return v;const s=(b.width-x)*v[1]*Math.tan(CAM.fov*Math.PI/360)/b.height;v[0].x+=Math.cos(v[2])*s;v[0].z-=Math.sin(v[2])*s;return v};
const KEYS={pue:{mar:1,grab:porGesto({v(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.s;return {move(){const q=planePt(n,h.point);if(q)setS(l0-(q.y-y0))}}}}),dbl:()=>alLado([PUE.localToWorld(V3(XH+.034,.010,-.002)),.46,.62,.50])},rue:{tap:soltar,des:1,dbl:()=>alLado([W.getWorldPosition(V3()),.36,.74,.20])},sop:{dbl:()=>alLado([MO.localToWorld(V3(XM,TOP-.01,ZB)),.44,.62,.10])},chr:{dbl:()=>alLado([CRG.position.clone().add(V3(0,.010,0)),.24,CRA,1.0])}};
for(const k of['pfr','pfm']){teclaV(k,k==='pfr'?aCero:modoP,'pue');KEYS[k].grab=KEYS.pue.grab}Object.assign(KEYS.pfm,puertaK(PVG,PUE,MP_,()=>GA.e.m,modoP,KEYS.pue.grab));for(let i=0;i<3;i++)teclaV('cr'+i,()=>CR.toca(i),'chr');
tag(PB,'pue');tag(CUB,'pue');tag(RUB,'rue');tag(BAR,'sop');
const HLG={pue:[PB,CUB],rue:[RUB]};
// el encuadre es el mismo con cualquier distancia: cuenta con la puerta en los dos extremos, con los brazos de quien la sujeta y, salvo en el móvil en vertical, con el cronómetro y el calibre: ahí quedan debajo de los recuadros, y contar con ellos achicaba el montaje
for(const g of[PUE,CU2,W,CAL_T,CRG])g.userData.noFit=true;
DESK.more=()=>{const o=[],q=(x,y,z)=>o.push(MO.localToWorld(V3(x,y,z)));for(const s of[-.087,.083])for(const x of[XH-.012,XH+.096])q(x,YS-SMIN,s),q(x,YS-SMAX,s);q(-.0755,YS,0);q(.0755,YS,0);for(const z of[-.066,.066])q(0,YS,z);for(const s of[-1,1])q(s*.200,.655,.165),q(s*.165,.625,.190);if(!TALL){const p=CRG.position,t=CAL_T.position;for(const x of[-.045,.070])for(const z of[-.045,.060])o.push(V3(p.x+x*Math.cos(CRA)+z*Math.sin(CRA),.012,p.z-x*Math.sin(CRA)+z*Math.cos(CRA)));for(const x of[-.055,.055])o.push(V3(t.x+x,.006,t.z))}return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
/* ================= el haz de la puerta (vista añadida: en el laboratorio no se ve) ================= */
// Cuando el eje de la rueda lo corta, no llega al otro brazo
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0).rotateX(-Math.PI/2),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.set(XH,0,ZP+.0338);return [a,b]})();
function haz(){const y=W.position.y-PUE.position.y,q=r*r-y*y,x=q>0?ZP+.0338-Math.sqrt(q)-D.oz+XH*Math.sin(D.oy):.0676;HZ[0].scale.set(.00042,.00042,x);HZ[1].scale.set(.0013,.0013,x)}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// En rojo, el peso de la rueda; en naranja, las tensiones de los dos hilos, que juntas valen m(g − a): casi el peso mientras baja o sube, y más al dar la vuelta abajo
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG,HAZ);
const A_W=flecha(AG,'peso'),A_1=flecha(AG,'hilo'),A_2=flecha(AG,'hilo');
function augStep(){const k=.110,T=D.f===1?(D.ta>=0?1+(D.ta<D.te?r*D.tw*D.tw*Math.sin(D.ta)/GR:0):1-ACE/GR):1,x=XA-VUE.ne*HPS;A_W.pon(deW(V3(),0,0,0),V3(0,-k,0),.0021);for(const [o,s] of[[A_1,-1],[A_2,1]])o.pon(deW(V3(),s*x,.0010,VUE.z),V3(0,k*T/2,0),.0021)}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}

/* ================= la puerta de cerca, el cronómetro y el contador, a la derecha, bajo el panel ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// La puerta, vista de cerca y algo desde arriba: la rueda entra por arriba y se ve cómo su eje cruza el haz entre los dos brazos. VP: dónde está la cámara y a dónde mira, desde el centro del haz, en los ejes del montaje; fov: su ángulo. En esta vista el haz se ve siempre
const VP={o:V3(.146,.135,.159),t:V3(-.008,.006,.010),f:31.5},RZ1=rz('La puerta de cerca: el eje de la rueda pasa entre sus dos brazos y corta el haz','r1'),CR_=V3(),OJ_=V3(),PIN=mkPin('pinL','','La puerta de cerca, el cronómetro y el contador',{cls:'lect fix',draw(br){if(S.m){regla(br);return}const q=rectIn(RZ1,br),y=W.position.y-PUE.position.y;if((y>.180||y<-.245)&&otraVez(q,[Math.round(D.d*80),D.s,D.f,HAZ.visible]))return; // con la rueda lejos, aquí solo cambia un poco la luz: se rehace cada 12 mm de bajada
 PUE.localToWorld(CR_.set(XH,0,ZP).add(VP.t));PUE.localToWorld(OJ_.set(XH,0,ZP).add(VP.o));const h=HAZ.visible,mi=MIZ.g.visible,md=MDE.g.visible;drawPers(q,OJ_,CR_,VP.f,{antes(){HAZ.visible=true;MIZ.g.visible=MDE.g.visible=false;uL.uRoom.value=1.16},luego(){HAZ.visible=h;MIZ.g.visible=mi;MDE.g.visible=md;uL.uRoom.value=1}})}});
const F3=fig('Contador Δ<i>t</i> (s)',LED.dom(),'f3');PIN.el.append(fig('<span class="cl">El eje, al cruzar la puerta</span><span class="cs">El eje, en la puerta</span>',RZ1,'f1'),fig('Cronómetro <i>t</i>',CHR.dom(),'f2'),F3);MC.push(()=>{const p=S.p;if(PIN._p===p)return;PIN._p=p;F3.classList.toggle('no',!p);invalidate()});
// La regla, de frente, en los dos cursores: el de arriba señala de dónde sale el eje, y el de abajo, la puerta. Cada tira llega 11 cm más allá del cursor, por el lado que deja libre, para que se vea siempre algún centenar de la regla
const RSA=rz('La regla en el cursor de arriba, de donde sale el eje'),RPU=rz('La regla en el cursor de abajo, a la altura de la puerta'),MED=document.createElement('div');MED.className='med';MED.append(fig('<span>Salida</span> (mm)',RSA),fig('<span>Puerta</span> (mm)',RPU));PIN.el.append(MED);
function regla(br){const o=MO.localToWorld(V3()),z=MO.localToWorld(V3(0,0,-1)).sub(o);for(const [e,y,k] of[[RSA,YS,-1],[RPU,YS-D.s,1]]){const q=rectIn(e,br);if(q.w<8)continue;const h=Math.max(114,28*q.h/q.w),w=h*q.w/q.h;drawOrtho(q,MO.localToWorld(V3(RX+mm(16.4-w/2),y+mm(k*(h/2-7)),RZ)),z,UPY,mm(w),{near:.0060,far:.0040,bg:CLARO})}}
{const c=$('.left .card');MC.push(()=>{if(MED._m===S.m)return;MED._m=S.m;c.classList.toggle('meds',!!S.m);invalidate()})}

/* ================= medir el diámetro del eje, con el calibre ================= */
// El calibre abraza el eje por la izquierda, entre la rueda y el hilo, con la cara rotulada hacia quien mira. Con la rueda arriba: si está bajando, antes se vuelve a enrollar
const FIL=Math.round(FI*1e3/.05)*.05,YJ=33,XK=.0205,EJM=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)),EN_=(x,y,z)=>MO.localToWorld(V3(x,y,z)),CM=calFis({lo:()=>FIL,sal:V3(0,.036,0),
 m:()=>mul(MO.matrixWorld,MX(-XK,YS+mm(YJ),-mm(FIL/2)),EJM),via:()=>[EN_(-.030,.42,.44),EN_(-XK-.002,YS+.050,.26)],listo:()=>D.f===0,
 v(){const K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect;return CAM.aspect>1?[EN_(-XK-.012,YS+.019,.023),Math.max(.25,.20/K),-.52,.24]:[EN_(-XK,YS-.008,.020),.135/K,-.52,.24]},
 open(){if(S.r)sube();S.m=0;USO.ev('calibre');sig()},close(){sig()}});
Object.assign(KEYS,CM.keys);

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Parar"><path d="M2.800 1.500 V10.500 M8.200 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>',IC='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Continuar"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>({l:()=>'<span>Distancia</span> <i>s</i>',n:'Distancia s',a:SMIN,b:SMAX,s:.0005,f:.001,g:()=>S.s,w:setS,hl:'pue'}));
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a enrollar</span>':'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar,off:()=>CM.on},{h:()=>S.pa?IC:IP,on:pausa,off:()=>!S.r||CM.on},{h:()=>'<span>0,2×</span>',on:lenta,act:()=>S.l,off:()=>CM.on}]);FAC.classList.add('a1');FAC.children[1].classList.add('ico');FAC.children[2].classList.add('len');{const b=FAC.children[2].querySelector('button');b.title='Cámara lenta: la rueda va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real'}
const FA2=mcActs([{h:()=>CM.on?IB+'<span>Volver</span>':'<span>Medir φ</span>',on:()=>CM.on?CM.hide():CM.show()},{h:()=>S.m?IB+'<span>Volver</span>':'<span>Medir</span> <i>s</i>',on:medir,off:()=>CM.on}]);FA2.classList.add('a2');
if(!MEC){partes([['1','tiempo'],['2','velocidad']],()=>S.p,setP);const f=()=>{const h=parteH();if(h>=0)setP(h)};f();addEventListener('hashchange',f)}
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,ALI,LADO,MIZ,MDE,PMA,GA,CR,TEC,PVG,aCero,modoP,VP,MF,MQ,lin,HP,D,W,WR,WH,PUE,CU2,MO,RUB,VUE,CM,GR,ACE,FI,FIL,LMAX,SMIN,SMAX,YS,TOP,r,setS,setP,soltar,pausa,lenta,wSync,applyState,quieto,cae,sube,SOP,BAR,REG,REA,CUB,PB,CRO,CRG,CAL_T,HAZ,LED,CHR,medir};
LNG.mas({'Parte':'Part','Montaje en 3D: una rueda de Maxwell naranja, de seis brazos, cuelga de una barra por dos hilos enrollados en su eje. Al soltarla baja desenrollando los hilos y su eje cruza el haz de una puerta fotoeléctrica negra, en forma de U, con un contador de cifras rojas. Una regla de un metro con dos cursores rojos señala la distancia de caída; en la mesa hay un cronómetro amarillo':'3D setup: an orange Maxwell wheel with six spokes hangs from a bar by two threads wound on its axle. When released it descends, unwinding the threads, and its axle crosses the beam of a black U-shaped light gate with a counter with red digits. A one-metre ruler with two red sliders marks the distance of fall; on the table there is a yellow stopwatch','El nonio del calibre, ampliado':'The caliper’s vernier, enlarged','El nonio del calibre, de cerca':'The caliper’s vernier, close up','Nonio (0,05 mm)':'Vernier (0.05 mm)','Distancia s':'Distance s','Bajar: Distancia s':'Down: Distance s','Subir: Distancia s':'Up: Distance s','La puerta de cerca: el eje de la rueda pasa entre sus dos brazos y corta el haz':'The light gate close up: the axle of the wheel passes between its two arms and cuts the beam','La puerta de cerca, el cronómetro y el contador':'The gate close up, the stopwatch and the counter','Rueda de Maxwell':'Maxwell wheel','haz y fuerzas':'beam and forces',': tiempo':': time',': velocidad':': velocity','Tiempo':'Time','Velocidad':'Velocity','Distancia':'Distance','Medir':'Measure','Volver':'Back','Salida':'Start','Puerta':'Gate','La regla en el cursor de arriba, de donde sale el eje':'The ruler at the upper slider, where the axle starts','La regla en el cursor de abajo, a la altura de la puerta':'The ruler at the lower slider, level with the gate','Soltar':'Release','Volver a enrollar':'Wind up again','Parar':'Pause','Continuar':'Continue','Medir φ':'Measure φ','0,2×':'0.2×','El eje, al cruzar la puerta':'The axle crossing the gate','El eje, en la puerta':'The axle at the gate','Contador Δ':'Counter Δ','Cámara lenta: la rueda va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real':'Slow motion: the wheel moves at one fifth of the speed and the stopwatch still measures the real time'});LNG.ini();USO.ini('rueda-maxwell');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({rue:1});
