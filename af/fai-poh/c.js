/* ================= estado y física ================= */
// La posición de la flecha va en divisiones de la escala, positiva a la derecha. x'' = −ω0²(x − xe) − γx', con xe la posición de equilibrio, que se lleva a cero girando a mano el disco del motor (PH0, el giro con el que lo es: xe = z0 − td·cos(ph)), el periodo propio T0 y el ritmo de amortiguamiento γ de cada tensión del freno que da el código, los mismos que en la simulación con código
const TAU=2*Math.PI,W0=TAU/HP.T0,VB=[0,4,6,8,2,10,12,15],PSE=[1,1,2,3,0,4,5,6],GAM={0:HP.g0,4:HP.g4,6:HP.g6,8:HP.g8},IFR={0:0,4:HP.i4,6:HP.i6,8:HP.i8},FMX=16,TOP=18.75,PH0=Math.acos(HP.z0/HP.td),VEL=[.25,1,4],ZI=1.25,norA=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a};
// las otras tensiones del selector (2, 10, 12 y 15 V) no son de la práctica, pero también se pueden enchufar: la corriente, proporcional a la tensión, y el freno, al cuadrado de la corriente, como en las tres del código
{const a=(4*HP.i4+6*HP.i6+8*HP.i8)/116,Q=[[HP.i4,HP.g4],[HP.i6,HP.g6],[HP.i8,HP.g8]],k=Q.reduce((t,[i,g])=>t+(g-HP.g0)*i*i,0)/Q.reduce((t,[i])=>t+i**4,0);for(const v of[2,10,12,15]){IFR[v]=a*v;GAM[v]=HP.g0+k*IFR[v]**2}}
const LAB={c:COD.c||''},SESV=2;
// p: parte (0, A; 1, B); v: tensión del freno (0: el puente, fuera; 1, 2, 3: 4, 6 y 8 V; de 4 a 7: 2, 10, 12 y 15 V); PSE: en qué hembrilla del selector queda el puente con cada una; f: divisiones que se desvía la rueda; r: velocidad de la imagen; x: parar en los máximos. Lo que aquí no se conecta también se puede tocar: u, i, los mandos de la continua de la fuente; o, su interruptor; g, h, los mandos del motor. z: lo que está girado el disco del motor, desde el sitio en que la flecha marca cero (rad): ZI, al abrir
const initState=()=>({p:0,v:0,f:15,r:1,x:0,u:0,i:0,o:1,g:2.6,h:5,z:ZI});let S=initState();
// e: 0, la rueda sujeta con la mano; 1, suelta; 2, la mano la lleva a D.to. f, w: posición y velocidad de la rueda; V: tensión del freno; ia, iw: aguja del amperímetro; ct, con: cronómetro y si corre; pa: imagen parada; pi, pq, pu: el puente del selector: posición, sacado (0 a 1) y dejado en la mesa (0 a 1); aj: se está ajustando el cero, con la rueda en reposo
const D={aj:0,e:0,f:0,w:0,T:0,to:0,f0:0,Tr:1,V:0,ia:0,iw:0,ct:0,con:false,pa:false,pi:1,pq:1,pu:1,q:[],qt:0,q0:0};
const sig=()=>{mcSync();invalidate()},xeq=()=>HP.z0-HP.td*Math.cos(PH0+S.z);
// el puente, al entrar y salir de sus hembrillas
// los toques, blandos y sin agudos: una clavija que entra o sale, una tecla y el interruptor de la fuente
//@@FILE mue.js
const clavija=(d,k,en=1)=>SNM.toma(en?'entra':'sale',.14*k,{en:d});SNM.tecla=(k=1)=>SNM.toma('boton',.068*k);
// soltar la rueda desde donde la tiene la mano: arranca el cronómetro
function suelta(){D.e=1;D.w=0;D.ct=0;D.con=true;CR.libre();sig()}
function lleva(to,s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.to=to;D.sal=s;if(s)D.aj=0;D.pa=false;D.Tr=.22+.035*Math.abs(D.f-to);sig()}
function soltar(){SNM.abre();if(D.e===0&&!D.aj&&!D.pa&&Math.abs(D.f-S.f)<.01){suelta();return}lleva(S.f,true)}
function seguir(){SNM.abre();D.pa=false;sig()}
function setF(v){v=cl(v,-FMX,FMX);S.f=v;D.aj=0;D.e=0;D.w=0;D.f=v;D.pa=false;D.ct=0;D.con=false;sig()}
// el cero: la mano deja la rueda en reposo y el disco del motor se gira hasta que la flecha marca cero. Al soltar la rueda, o con el mismo botón, se acaba
function ajusta(v=!D.aj){SNM.abre();D.aj=v?1:0;if(v){D.con=false;D.ct=0;CR.libre();lleva(xeq(),false)}sig()}
function setZ(v){S.z=norA(v);const x=xeq();if(D.e===2)D.to=x;else{D.e=0;D.w=0;D.f=x}sig()}
// el cronómetro, con sus tres pulsadores vivos; se pone en marcha y se para también al tocarlo, con la barra espaciadora y con los botones del panel
const CR=cronoF(CRO,{t:()=>D.ct,run:()=>D.con,marcha(){D.con=!D.con},cero(){D.ct=0}}),crono=()=>CR.toca(0),acero=()=>CR.cero();
// los mandos y el interruptor de la fuente, y los mandos del motor
function setU(v){S.u=cl(v,0,18);sig()}
function setI(v){S.i=cl(v,0,5);sig()}
function setG(k,v){S[k]=cl(v,0,10);sig()}
function enciende(v=!S.o){SNM.abre();SNM.toma('bascula',.22);S.o=v?1:0;sig()}
function setR(i){S.r=i;sig()}
function setX(){S.x=S.x?0:1;if(!S.x)D.pa=false;sig()}
/* ----- el puente del selector: se saca, se gira y se enchufa; para 0 V, se deja en la mesa ----- */
function setV(i){if(!S.o)enciende(1);if(i===S.v)return;SNM.abre();S.v=i;plan();sig()}
function plan(){const q=[];if(!S.v){if(D.pu<1)q.push(['pq',1,.18],['pu',1,.46])}else if(D.pu>0)q.push(['pi',PSE[S.v],0],['pu',0,.46],['pq',0,.17]);else q.push(['pq',1,.16],['pi',PSE[S.v],.10+.09*Math.abs(PSE[S.v]-D.pi)],['pq',0,.17]);D.q=q;D.qt=0;D.q0=q.length?D[q[0][0]]:0}
function puente(dt){let mv=false;while(D.q.length&&dt>=0){const [k,to,T]=D.q[0];if(D.qt===0&&T>0){if(k==='pq')to?clavija(0,1,0):clavija(T*.75,1);if(k==='pu'&&to)SNM.toma('suelo',.06,{r:2.4,en:T*.95})}const s=Math.min(dt,T-D.qt);D.qt+=s;dt-=s;const u=T>0?D.qt/T:1;D[k]=D.q0+(to-D.q0)*ease(u);mv=true;if(u>=1){D.q.shift();D.qt=0;D.q0=D.q.length?D[D.q[0][0]]:0}else break}
 const V=S.o&&D.pu===0&&D.pq<.30?FU.V[Math.round(D.pi)]:0;if(V!==D.V){D.V=V;mv=true}return mv}
/* ----- una parte de la práctica ----- */
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;S.o=1;const v=i?1:0;if(S.v!==v){S.v=v;plan()}D.pa=false;D.ct=0;D.con=false;CR.libre();lleva(S.f,true);sig()}
// un paso de la rueda, con la solución exacta; G, γ/2
function rot1(h,x0,G,w2){const wd=Math.sqrt(w2-G*G),c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),x=D.f-x0,v=D.w;D.f=x0+g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s)}
function paso(dt){if(dt<=0)return true;let mv=puente(dt);if(CR.paso(dt))mv=true;
 // aguja del amperímetro: se pasa un poco y se asienta
 {const I=IFR[D.V],n=Math.ceil(dt/.01),h=dt/n;for(let i=0;i<n;i++){D.iw+=h*(95*(I-D.ia)-11.5*D.iw);D.ia+=h*D.iw}if(Math.abs(I-D.ia)>2e-4||Math.abs(D.iw)>1e-3)mv=true;else{D.ia=I;D.iw=0}}
 if(D.pa){wSync();return mv}
 const ds=dt*VEL[S.r];
 if(D.con){D.ct+=ds;if(D.ct>=5999.99)D.ct=5999.99;mv=true}
 if(D.e===2){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.f=D.f0+(D.to-D.f0)*ease(u);mv=true;if(u>=1&&(!D.sal||D.T>D.Tr+.16)){D.f=D.to;D.e=0;D.T=0;if(D.sal)suelta();else sig()}}
 if(D.e===1){const n=Math.max(1,Math.ceil(ds/.004)),h=ds/n,G=GAM[D.V]/2,w2=W0*W0,xe=xeq();for(let i=0;i<n;i++){const f=D.f,w=D.w;rot1(h,xe,G,w2);
   // al cambiar de sentido: con «Parar en los máximos», la imagen se detiene en los de la derecha
   if(w*D.w<0){const u=w/(w-D.w);if(S.x&&S.p===1&&w>0&&D.f>.045){D.f=f+w*u*h*.5;D.w=0;if(D.con)D.ct-=(n-i-u)*h;D.pa=true;break}}}
  if(Math.abs(D.f-xe)<.012&&Math.abs(D.w)<.05){D.f=xe;D.w=0}else mv=true}
 if(D.pa)mcSync();wSync();return mv}
/* ================= todo en su sitio ================= */
function wSync(){const f=D.f*DV,a=xeq()*DV,ph=PH0+S.z;ROT.rotation.z=-f;LEV.rotation.z=-a;MUE.set(f,a);DIC.rotation.z=ph;
 {const X=-BR*Math.sin(a),Y=-BR*Math.cos(a),P=MO.x+EX*Math.cos(ph),Q=MO.y+EX*Math.sin(ph);BIE.position.set(mm(X),mm(Y),BZ);BIE.rotation.z=Math.atan2(Q-Y,P-X)}
 MAN[0].set(S.h);MAN[1].set(S.g);FUE.set(S.u,S.i);FUE.int(S.o);FUE.puente(D.pi,D.pq,PQM,D.pu,TALL?.12:.05);AMP.set(D.ia);CHR.set(CR.txt);if(AUGON)augStep()}
function applyState(){D.q=[];D.aj=0;CR.libre();D.V=S.o?VB[S.v]:0;D.pi=PSE[S.v];D.pq=D.pu=S.v?0:1;D.ia=IFR[D.V];D.iw=0;D.pa=false;D.ct=0;D.con=true;D.e=1;D.T=0;D.f=S.f;D.w=0;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,1,0));S={p,v:Math.round(f('v',0,7,p)),f:f('f',-FMX,FMX,15),r:Math.round(f('r',0,2,1)),x:Math.round(f('x',0,1,0)),u:f('u',0,18,0),i:f('i',0,5,0),o:Math.round(f('o',0,1,1)),g:f('g',0,10,2.6),h:f('h',0,10,5),z:f('z',-Math.PI,Math.PI,ZI)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.40],T:[0,.50],P:[-.02,.50]};
// los cables con los aparatos separados (cablea, en a.js, los tiende en la disposición del móvil)
function tiende(){SC.updateMatrixWorld(true);const r=.0019,F=FUE.g.matrixWorld,E=EJ.matrixWorld,R=REC.g.matrixWorld,A=AMP.g.matrixWorld,X=v=>PEN.position.x+mm(v),Z=v=>PEN.position.z+mm(v),fx=FUE.g.position.x,fz=FUE.g.position.z,ax=AMP.g.position.x,az=AMP.g.position.z,rx=REC.g.position.x,rz=REC.g.position.z,zb=Z(-64),zf=Z(76),xi=X(TAB[0]),xd=X(TAB[1]),tb=[[xi,xd,YA-mm(HB),zb,zf]],
 U=(c,a,b,L,o)=>c.pon(a,b,L.map(([x,z,y])=>[x,y??r,z]),{cajas:tb,...o}),rj=mul(F,FUE.mt('rj')),nz=mul(F,FUE.mt('az')),t1=mul(F,FUE.mt('a1')),t2=mul(F,FUE.mt('a2')),fr=mul(E,PB.BRN[0]),fa=mul(E,PB.BRN[1]),mr=mul(E,PB.MOT[0]),ma=mul(E,PB.MOT[1]),
 zr=[[X(-86),zb-.0060],[X(-52),zb-.0170],[X(-30),zb-.0300,.0055]],za=[[X(-90),zb-.0130],[X(-54),zb-.0310],[X(-22),zb-.0440],[X(-2),zb-.0400,.0065]];
 // la continua, por delante de la fuente y por detrás de la tabla, hasta el motor
 U(CAB.mr,rj,mr,[[fx-.036,fz+.060,.012],[fx+.004,fz+.0700],[fx+.070,fz+.0560],[X(-150),zb-.0640],[X(-70),zb-.0660],[X(-10),zb-.0660],[X(50),zb-.0600],[X(112),zb-.0400],[X(152),zb-.0250,.006]],{ga:.62,gb:1.15});
 U(CAB.ma,nz,ma,[[fx-.042,fz+.068,.008],[fx+.004,fz+.0790],[fx+.070,fz+.0650],[X(-150),zb-.0550],[X(-70),zb-.0570],[X(-10),zb-.0570],[X(50),zb-.0510],[X(114),zb-.0325],[X(160),zb-.0195,.004]],{ga:.35,gb:.60});
 // la alterna, al rectificador
 U(CAB.a1,t2,mul(R,REC.s.a1),[[fx+.0490,fz+.0660,.0095],[fx+.0510,fz+.1020],[rx-.0470,(fz+rz)/2+.0100]],{ga:-.12,gb:3.14,s:.02});
 U(CAB.a2,t1,mul(R,REC.s.a2),[[fx+.0720,fz+.0640,.0095],[fx+.0830,fz+.1020],[rx+.0180,(fz+rz)/2+.0140]],{ga:.30,gb:3.14,s:.02});
 // del rectificador al freno, rodeando la tabla, y la vuelta por el amperímetro
 U(CAB.br,mul(R,REC.s.ma),fr,[[xi-.0170,Z(100),.012],[xi-.0160,Z(60)],[xi-.0160,Z(0)],[xi-.0150,Z(-44)],[xi-.0090,zb-.0050],[xi+.0070,zb-.0092],[xi+.028,zb-.0070],...zr],{ga:1.75,gb:-.20});
 U(CAB.bb,mul(A,AMP.s.a),fa,[[ax-.020,az-.1040,.016],[ax+.022,az-.1200],[ax+.0800,az-.1240],[rx-.0450,(fz+rz)/2+.0250,.0070],[rx+.0040,(fz+rz)/2-.0085,.0070],[rx+.0440,zb-.0060],[xi+.002,zb-.0170],[xi+.030,zb-.0150],...za],{ga:3.05,gb:-.20});
 U(CAB.ab,mul(A,AMP.s.c),mul(R,REC.s.me),[[ax+.0690,az-.0520],[ax+.0830,az-.0100],[ax+.0880,rz+.0520]],{ga:2.35,gb:-.95,s:.012});
 PQM.copy(MX(.018,.0065,.031,0,.35)).multiply(MX(0,0,0,0,0,Math.PI/2));
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),z0=SCN.tbl.z0,q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.066])[2]],...colaR(x)],{s:.013})}
// En vertical, los del freno son los de Mecánica (cablea). La alterna y la red van aquí: el cable de la hembrilla de abajo, por dentro, al borne de atrás del rectificador; el de la de arriba, por fuera, al de delante. Así no se cruzan ni pasan por encima de la caja
function tiendeT(){const r=.0019,F=FUE.g.matrixWorld,R=REC.g.matrixWorld,z0=TBL.z0,fx=FUE.g.position.x,fz=FUE.g.position.z,rx=REC.g.position.x,rz=REC.g.position.z,zm=(fz+rz)/2,U=(c,a,b,L,o)=>c.pon(a,b,L.map(([x,z,y])=>[x,y??r,z]),o);
 U(CAB.a1,mul(F,FUE.mt('a2')),mul(R,REC.s.a1),[[fx+.0580,fz+.0640,.0090],[fx+.0660,fz+.1040],[fx+.0800,zm-.0800],[rx+.0340,zm],[rx+.0390,zm+.0850],[rx+.0450,rz-.1080,.0110]],{ga:.10,gb:-1.62});
 U(CAB.a2,mul(F,FUE.mt('a1')),mul(R,REC.s.a2),[[fx+.0960,fz+.0560,.0090],[fx+.1030,fz+.1000],[fx+.1080,zm-.0800],[rx+.0600,zm],[rx+.0640,zm+.0800],[rx+.0715,rz-.0560],[rx+.0750,rz-.0100,.0110]],{ga:1.15,gb:-2.85});
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.066])[2]],...colaR(x)],{s:.013})}
function layout(){const p=(g,x,z,r=0)=>{g.position.set(x,0,z);g.rotation.y=r};if(TALL){p(PEN,-.098,-.045);p(FUE.g,.192,Math.max(-.325,TBL.z0+.275));p(REC.g,.242,.182,-Math.PI/2);p(AMP.g,.092,.210);p(CRG,-.165,.202,-.12)}else{p(PEN,.095,0);p(FUE.g,-.262,-.205);p(REC.g,-.156,.118);p(AMP.g,-.310,.128);p(CRG,.300,.172,-.16);tiende();wSync();return}cablea();tiendeT();wSync()}
const W3=(x,y,z=0)=>V3(PEN.position.x+mm(x),YA+mm(y),PEN.position.z+mm(z)),ZN=V3(0,0,1);
// hembrilla del selector que hay en un punto de la fuente (−1, ninguna)
const henS=h=>{const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert()),x=(p.x*1000+105)-FU.c[0],y=(p.y*1000-11.2)-FU.c[1],r=Math.hypot(x,y);if(p.z<-.004||r<12||r>31)return -1;const i=Math.round((Math.atan2(x,y)/DEG+135)/45);return i>=0&&i<7?i:-1};
const KEYS={rue:{grab(h){const p=planePt(ZN,h.point),o=W3(0,0);if(!p||Math.hypot(p.x-o.x,p.y-o.y)<.018)return null;const an=q=>Math.atan2(q.x-o.x,q.y-o.y);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(ZN,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.aj=0;D.e=0;D.w=0;D.pa=false;D.ct=0;D.con=false}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d/DV,-FMX,FMX);D.f=f;D.w=0;S.f=Math.round(f*10)/10;sig()},end(){if(!on)return;if(Math.abs(D.f)>.4){D.f=S.f;suelta()}else{D.f=0;sig()}}}},dbl:()=>[W3(0,60),.42,.02,.16]},
 aro:{dbl:()=>{const f=D.f*DV;return [W3(105*Math.sin(f),105*Math.cos(f)),.26,0,.06]}},sop:{dbl:()=>[W3(0,-70,15),.36,.30,.20]},mot:{dbl(){const h=ray.intersectObjects(PB.casters,false)[0],x=h&&(h.point.x-PEN.position.x)*1000;return h&&x<150?[h.point.clone(),.40,.05,.35]:[W3(240,-98,10),.36,.30,.50]}},mue:{dbl:()=>[W3(0,10,10),.26,.22,.18]},
 // el disco del motor se gira a mano para ajustar el cero
 dic:{grab(h){const p=planePt(ZN,h.point),o=W3(MO.x,MO.y);if(!p||Math.hypot(p.x-o.x,p.y-o.y)<.006)return null;const an=q=>Math.atan2(q.y-o.y,q.x-o.x);let a=an(p);return {move(){const q=planePt(ZN,h.point);if(!q||!down||!down.moved)return;if(!D.aj)ajusta(1);const b=an(q);setZ(S.z+Math.atan2(Math.sin(b-a),Math.cos(b-a)));a=b}}},dbl:()=>[W3(240,-98,10),.36,.30,.50]},
 fsw:{tap(){enciende()},des:1,dbl:()=>[FUE.g.position.clone().add(V3(-.05,.10,-.235)),.34,Math.PI-.15,.20]},
 fue:{des:1,tap(h){const i=henS(h);if(i>=0)setV([4,1,2,3,5,6,7][i])},dbl:()=>[FUE.g.position.clone().add(V3(0,.115,0)),.50,.02,.18]},
 pue:{des:1,tap(){setV(S.v?0:1)},dbl:()=>D.pu>.5?[V3(0,0,0).setFromMatrixPosition(FUE.PR.matrixWorld),.20,.05,.55]:[FUE.g.position.clone().add(V3(.054,.13,0)),.26,.02,.14]},rec:{dbl:()=>[REC.g.position.clone().add(V3(0,.04,0)),.30,.05,.80]},amp:{dbl:()=>[AMP.g.position.clone().add(V3(0,.05,-.02)),.30,.02,.95]},chr:{des:1,tap:crono,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
tag(PB,'mot');tag(AB,'aro');tag(SB,'sop');tag(RB,'rue');tag(LB,'sop');tag(MUE.B,'mue');tag(DCB,'dic');tag(BIB,'mot');tag(FUE.B,'fue');tag(FUE.SWB,'fsw');tag(FUE.PB,'pue');tag(REC.B,'rec');tag(AMP.B,'amp');tag(AMP.N,'amp');
CR.teclas();
const HLG={dic:[DCB],rue:[RB]};
// mandos del motor: se giran arrastrando alrededor o tocando su escala; la rueda del ratón solo acerca la vista
[['h',0],['g',1]].forEach(([s,i])=>{const K=MAN[i],k='m'+s,n=()=>V3(Math.sin(RAM),Math.cos(RAM),0),I=new THREE.Matrix4(),an=p=>{I.copy(K.g0.matrixWorld).invert();const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]},va=a=>cl((a+135)/27,0,10),di=new THREE.Mesh(new THREE.CircleGeometry(.0162,36),new THREE.MeshBasicMaterial({visible:false}));di.position.z=.0030;di.userData={k,pick:true,noFit:true,noFis:true};K.g0.add(di);tag(K.B,k);
 KEYS[k]={grab(h){const p=planePt(n(),h.point);if(!p)return null;let a=an(p)[0],u=-135+27*S[s];return {move(){const q=planePt(n(),h.point);if(!q)return;const b=an(q)[0],d=((b-a)%360+540)%360-180;a=b;u=cl(u+d,-135,135);setG(s,va(u))}}},tap(h){const [a,r]=an(h.point);if(r>.0110&&Math.abs(a)<147)setG(s,Math.round(va(cl(a,-135,135))*10)/10)},dbl:()=>[W3(288,-78,-11),.26,.55,.70]}});
const FUDB=x=>()=>[FUE.g.position.clone().add(V3(x,.095,0)),.24,.02,.14];
mandoV('fkv',FUE.kv,()=>S.u,v=>setU(v),18,{red:1,dbl:FUDB(-.0735)});mandoV('fka',FUE.ka,()=>S.i,v=>setI(v),5,{red:.5,dbl:FUDB(-.0212)});
DESK.more=()=>[W3(TAB[1],YT-20,76),W3(-150,0),W3(0,150),W3(150,0)];

/* ================= la flecha blanca, de cerca, y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La punta de la flecha blanca, sobre la escala del aro','r1'),FND=new THREE.Color('#aebcc6');
const PIN=mkPin('pinL','','La flecha blanca sobre la escala y el cronómetro, de cerca',{cls:'lect fix',draw(br){const v=AG.visible;AG.visible=false;const f=D.f*DV,R=112.5;uWf.value.set(Math.cos(f),Math.sin(f));drawOrtho(rectIn(RZ1,br),W3(R*Math.sin(f),R*Math.cos(f),1.5),V3(0,0,-1),V3(Math.sin(f),Math.cos(f),0),.0520,{near:.0030,far:.0060,bg:FND});AG.visible=v}});
PIN.el.append(fig('Flecha <i>x</i> (div)',RZ1),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= lo que no se ve (vista añadida: en el laboratorio no se ve) ================= */
// En el plano de la rueda. Verde, desde la flecha blanca: el momento del muelle, que tira de la rueda hacia el cero de la escala. Violeta: la velocidad angular. En el freno, amarillo: las corrientes de Foucault, dos remolinos de sentidos contrarios; naranja: el momento con que frenan, a otra escala
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;EJ.add(AG);RF.hide.push(AG);AG.position.z=.0030;
const mkB=(c,g,op=1)=>{const u={c:{value:lin(c)},a:{value:op}},m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'attribute float aH;varying vec3 n,v;varying float h;void main(){h=aH;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'uniform vec3 c;uniform float a;varying vec3 n,v;varying float h;void main(){vec3 N=normalize(n),V=normalize(v),L=normalize(vec3(-.45,.75,.55));float d=dot(N,L),f=1.-max(dot(N,V),0.),s=pow(max(dot(N,normalize(L+V)),0.),46.);vec3 k=c*(.80+.34*d)+c*c*.10+vec3(1.)*(.05*f*f+.30*s);gl_FragColor=vec4(k,a*mix(.18,1.,smoothstep(0.,.42,h)));\n#include <encodings_fragment>\n}'}));m.userData.u=u;m.renderOrder=40;m.frustumCulled=false;m.raycast=()=>{};AG.add(m);return m};
// tubo que se redibuja: n tramos de k lados; pon(f, w, h): f(i) → [x, y, dirección]; w(i): su radio; h(i): lo avanzado, de 0 (se desvanece) a 1; e(i): a qué distancia del origen está cada anillo, para la inclinación de la superficie
const tubF=(c,n,k,I0)=>{const nv=(n+1)*(k+1),P=new Float32Array(3*nv),M=new Float32Array(3*nv),H=new Float32Array(nv).fill(1),I=I0||[];if(!I0)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(M,3));g.setAttribute('aH',new THREE.BufferAttribute(H,1));g.setIndex(I);const m=mkB(c,g);
 return {m,n,k,pon(f,w,h,e){let o=0;for(let i=0;i<=n;i++){const [x,y,a]=f(i),r=w(i),s=Math.sin(a),q=Math.cos(a),p0=Math.max(0,i-1),p1=Math.min(n,i+1),z=e?(w(p1)-w(p0))/Math.max(1e-5,e(p1)-e(p0)):0,l=1/Math.hypot(1,z);for(let j=0;j<=k;j++,o++){const t=j/k*TAU,u=Math.cos(t),v=Math.sin(t);P[3*o]=x-s*r*u;P[3*o+1]=y+q*r*u;P[3*o+2]=r*v;M[3*o]=(-s*u-z*q)*l;M[3*o+1]=(q*u-z*s)*l;M[3*o+2]=v*l;if(h)H[o]=h(i)}}for(const n of['position','normal','aH'])g.attributes[n].needsUpdate=true}}};
// flecha curva de radio R (m) y grueso r, desde el ángulo a (de la vertical, en el sentido de las agujas) y de largo l (rad, con signo). PTA: el perfil de la punta, [radio, avance], en gruesos y en largos de punta
const PTA=[[2.2,-.075],[2.75,-.055],[2.82,-.01],[2.70,.05],[1.45,.52],[.42,.93],[.001,1]],curva=(c,R,r)=>{const N=30,T=tubF(c,N+PTA.length,16);return Object.assign((a,l)=>{const s=Math.abs(l)*R;T.m.visible=s>.0025;if(!T.m.visible)return;const h=Math.min(.0145,s*.62),z=h/.0145,q=Math.sign(l),L=s-h,e=i=>i<=N?L*i/N:L+h*PTA[i-N-1][1],w=i=>i<=N?r*(.55+.45*z)*Math.min(1,.55+i/3):r*z*PTA[i-N-1][0];
 T.pon(i=>{const f=a+q*e(i)/R;return [R*Math.sin(f),R*Math.cos(f),q>0?-f:Math.PI-f]},w,i=>e(i)/s,e)},{m:T.m})};
const F_M=curva('#27a567',.0845,.0017),F_W=curva('#7a5be0',.0640,.0017),F_B=curva('#f2a01e',.1010,.0017),NR=7,F_E=(()=>{const n=3,k=8,I=[];for(let d=0;d<2*NR;d++)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(d*(n+1)+i)*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}return tubF('#ffc531',2*NR*(n+1)-1,k,I)})();let FAS=0,FTL=0;
function augStep(){const f=D.f*DV,w=D.e===1?D.w:0,G=(GAM[D.V]-GAM[0])/2;F_M(f,-(D.f-xeq())*.052);F_W(f+(w>=0?.02:-.02),w*.0165);F_B(Math.PI,-G*2*w*.022);
 // remolinos: van tanto más deprisa cuanto mayores son la velocidad y la corriente del freno
 const v=w*D.V/8,now=performance.now(),dt=Math.min(.05,(now-FTL)/1000);FTL=now;if(!D.pa&&!window.__frz)FAS=(FAS+v*.020*dt*60/60*VEL[S.r]*2.4)%1;const o=Math.min(1,Math.abs(v)/6);F_E.m.visible=o>.02;F_E.m.userData.u.a.value=o;
 if(F_E.m.visible)F_E.pon(i=>{const d=Math.floor(i/4),L=d<NR?-1:1,t=TAU*((d%NR)/NR+L*FAS+(i%4)/3*.62/NR),x=L*.0118+.0088*Math.cos(t),y=-.0845+.0088*Math.sin(t)*1.05;return [x,y,Math.atan2(Math.cos(t)*1.05,-Math.sin(t))]},()=>.00075)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IC='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IG='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>';
$('header h1').innerHTML='Péndulo de Pohl<span class="lgt">: oscilaciones amortiguadas</span>';
partes([['A','periodo propio'],['B','con freno']],()=>S.p,setPart);
{const row=mcTabs([[0,'0 V'],[1,'4 V'],[2,'6 V'],[3,'8 V']],()=>S.v,setV,'Tensión del freno'),l=document.createElement('span');l.className='lab';l.textContent='Freno';row.prepend(l)}
mcSl(()=>D.aj?{l:()=>'Disco',n:'Giro del disco del motor',a:-180,b:180,s:1,f:1,g:()=>Math.round(S.z/DEG),w:v=>setZ(v*DEG),hl:'dic'}:{l:()=>'Desviación',n:'Desviación de la rueda, en divisiones',a:-FMX,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF,hl:'rue'});
{const r=mcRow('pmx'),bo=(x,f)=>{const b=document.createElement('button');b.type='button';b.className='mmbtn';b.textContent=x;b.onclick=f;r.appendChild(b);return b},c=bo('Ajustar el cero',()=>ajusta()),b=bo('Parar en los máximos',setX);MC.push(()=>{c.classList.toggle('act',!!D.aj);c.setAttribute('aria-pressed',!!D.aj);b.disabled=S.p!==1;const a=!!S.x&&S.p===1;b.classList.toggle('act',a);b.setAttribute('aria-pressed',a)})}
{const row=mcTabs([[0,'×¼'],[1,'×1'],[2,'×4']],()=>S.r,setR,'Velocidad de la imagen'),l=document.createElement('span');l.className='lab';l.textContent='Velocidad';row.prepend(l)}
mcActs([{go:true,h:()=>D.pa?IG+'<span>Continuar</span>':IS+'<span>Soltar</span>',on:()=>D.pa?seguir():soltar()},{h:()=>IC+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on:crono},{h:()=>'<span>A cero</span>',on:acero}]);
addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.closest('input[type=text],input:not([type]),select,textarea,.gate')||WIN)return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
/* ================= sonidos y acabado ================= */
// La rueda, sobre rodamientos, no se oye, y la fuente tampoco: solo suenan las teclas, el interruptor y el puente al enchufarlo
SNM.vol=1.8;SNM.ini();
//@@FILE fai_voz.js
mesaLisa();revela();reflejoLigero();alcance();MQ.haya.color.copy(lin('#d6b48b'));RECU.on=true;
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
const API={TEC,setU,setI,setG,enciende,CR,tiende,AB,SB,LUZ,D,HP,W0,GAM,IFR,S:()=>S,setF,setZ,ajusta,xeq,setV,setPart,soltar,seguir,crono,acero,setR,setX,wSync,SNM,applyState,ROT,LEV,MUE,DIC,BIE,FUE,REC,AMP,CRO,MAN,CAB,PB,PEN,EJ,CRE,cablea,FNDC:FND};
LNG.mas({'Péndulo de Pohl: oscilaciones amortiguadas':'Pohl’s pendulum: damped oscillations','Péndulo de Pohl':'Pohl’s pendulum',': oscilaciones amortiguadas':': damped oscillations','Parte':'Part',': periodo propio':': natural period',': con freno':': with the brake','Parte A':'Part A','Parte B':'Part B','Freno':'Brake','Tensión del freno':'Voltage of the brake','Desviación':'Deflection','Desviación de la rueda, en divisiones':'Deflection of the wheel, in divisions','Parar en los máximos':'Stop at the maxima','Ajustar el cero':'Set the zero','Disco':'Disc','Giro del disco del motor':'Rotation of the disc of the motor','Velocidad de la imagen':'Speed of the image','Flecha':'Pointer','La punta de la flecha blanca, sobre la escala del aro':'The tip of the white pointer, on the scale of the ring','La flecha blanca sobre la escala y el cronómetro, de cerca':'The white pointer on the scale and the stopwatch, close up','Montaje en 3D: un péndulo de torsión con una rueda de cobre que oscila dentro de un aro negro con escala, unida a un muelle espiral; abajo, un freno magnético entre cuyos polos pasa el borde de la rueda; a la izquierda, la fuente de alimentación, el rectificador y el amperímetro que alimentan el freno, y delante, el cronómetro. El motor, a la derecha, no se usa':'3D setup: a torsion pendulum with a copper wheel that oscillates inside a black ring with a scale, attached to a spiral spring; below, a magnetic brake with the rim of the wheel passing between its poles; on the left, the power supply, the rectifier and the ammeter that feed the brake, and in front, the stopwatch. The motor, on the right, is not used'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,fue:h=>henS(h)<0});
//@@FILE dib.js
//@@FILE ayu.js
API.AYU=AYU;
