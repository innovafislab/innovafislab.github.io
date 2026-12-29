/* ================= estado y física ================= */
// Los ángulos van en divisiones de la escala, positivos a la derecha. θ'' = −ω0²(θ − θd) − 2ξθ', con ξ = x0 + kb·V². θd es lo que marca la flecha negra, que mueve el motor: θd = z0 − td·cos(ph). Con el motor parado, la flecha blanca queda en reposo donde marca la negra: en el cero si el disco del motor está girado hasta PH0, y ese es el ajuste que se hace a mano antes de medir
const TAU=2*Math.PI,W0=TAU/HP.T0,VB=[0,4,6,8,2,10,12,15],PSE=[1,1,2,3,0,4,5,6],FMX=16,TOP=18.75,PH0=Math.acos(HP.z0/HP.td),VEL=[.25,1,4],ZI=1.25,norA=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a};
const LAB={c:COD.c||''},SESV=1;
// p: parte; v: tensión del freno (0: el puente, fuera; 1, 2, 3: 4, 6 y 8 V, las de la práctica; de 4 a 7: 2, 10, 12 y 15 V); PSE: en qué hembrilla del selector queda el puente con cada una; u, i: mandos de tensión (V) y de corriente (A) de la continua de la fuente; o: si la fuente está encendida; f: divisiones que se desvía la rueda; g, h: mandos aproximado y fino del motor (0 a 10); m: motor en marcha; r: velocidad de la imagen; x: parar en los extremos; z: lo que está girado el disco del motor, desde el sitio en que la flecha marca cero (rad): ZI, al abrir
const initState=()=>({p:0,v:0,f:12,g:2.6,h:5,m:0,r:1,x:0,u:18,i:1,o:1,z:ZI});let S=initState();
// e: 0, la rueda sujeta con la mano; 1, suelta; 2, la mano la lleva a D.to. f, w: ángulo y velocidad de la rueda; ph, om: ángulo y velocidad del disco del motor; kv: mando de tensión de la fuente; V: tensión del freno; ia, iw: aguja del amperímetro; ct, con: cronómetro y si corre; pa: imagen parada; pi, pq, pu: el puente del selector: posición, sacado (0 a 1) y dejado en la mesa (0 a 1); aj: se está ajustando el cero, con la rueda en reposo; hm: el motor se está parando, al salir de la parte 3
const D={aj:0,e:0,f:0,w:0,T:0,to:0,f0:0,Tr:1,ph:PH0,om:0,hm:0,kv:0,V:0,ia:0,iw:0,ct:0,con:false,pa:false,pi:1,pq:1,pu:1,q:[],qt:0,q0:0,cr:{h:0,p:-1}};
const thd=ph=>HP.z0-HP.td*Math.cos(ph),IMO=.25,/* corriente que pide el motor (A): si el limitador no llega, la fuente baja la tensión */UM=()=>S.o?D.kv*Math.min(1,S.i/IMO):0,OMT=()=>S.m||D.kv>1?(1.35+.465*S.g)*(1+.01*(S.h-5))*sst(6,15,UM()):0,sig=()=>{mcSync();invalidate()};
// el puente y las clavijas, al entrar (en) y salir de sus hembrillas
const clavija=(d,k,en=1)=>SNM.toma(en?'entra':'sale',.14*k,{en:d});
// soltar la rueda desde donde la tiene la mano: arranca el cronómetro
function suelta(){D.e=1;D.w=0;if(S.p<2){D.ct=0;D.con=true}sig()}
function lleva(to,s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.to=to;D.sal=s;if(s)D.aj=0;D.pa=false;D.Tr=.22+.035*Math.abs(D.f-to);sig()}
function soltar(){SNM.abre();if(D.hm)return;if(D.e===0&&!D.aj&&!D.pa&&Math.abs(D.f-S.f)<.01){suelta();return}lleva(S.f,true)}
function seguir(){SNM.abre();D.pa=false;sig()}
function setF(v){v=cl(v,-FMX,FMX);S.f=v;D.aj=0;D.e=0;D.w=0;D.f=v;D.pa=false;D.ct=0;D.con=false;sig()}
// el cero: la mano deja la rueda en reposo, donde marca la flecha negra, y el disco del motor se gira hasta que las dos marcan cero. Al soltar la rueda, o con el mismo botón, se acaba
function ajusta(v=!D.aj){SNM.abre();if(D.hm||S.p>1)return;D.aj=v?1:0;if(v){D.con=false;D.ct=0;D.cr.p=-1;lleva(thd(D.ph),false)}sig()}
function setZ(v){S.z=norA(v);D.ph=PH0+S.z;const x=thd(D.ph);if(D.e===2)D.to=x;else{D.e=0;D.w=0;D.f=x}sig()}
// el cronómetro: cr.h, enseña la hora; cr.p, tiempo parcial en pantalla (−1, ninguno)
function crono(){SNM.abre();SNM.tecla();TEC.toca(CRO.t[0]);if(D.cr.h){D.cr.h=0;sig();return}D.con=!D.con;D.cr.p=-1;sig()}
function acero(){SNM.abre();SNM.tecla();TEC.toca(CRO.t[1]);D.cr.h=0;D.cr.p=-1;D.ct=0;sig()}
function tecla(i){if(i===0)crono();else if(i===2){SNM.abre();SNM.tecla();TEC.toca(CRO.t[2]);D.cr.h=D.cr.h?0:1;sig()}else if(D.con&&!D.cr.h){SNM.abre();SNM.tecla();TEC.toca(CRO.t[1]);D.cr.p=D.cr.p<0?D.ct:-1;sig()}else acero()}
function motor(v=!(S.m&&S.o)){SNM.abre();S.m=v?1:0;D.pa=false;if(v){S.u=18;if(S.i<IMO)S.i=1;if(!S.o)enciende(1)}sig()}
// los mandos y el interruptor de la fuente
function setU(v){v=cl(v,0,18);S.u=v;S.m=v>.4?1:0;D.kv=v;D.pa=false;sig()}
function setI(v){S.i=cl(v,0,5);D.pa=false;sig()}
function enciende(v=!S.o){SNM.abre();SNM.toma('bascula',.22);S.o=v?1:0;D.pa=false;sig()}
function setG(k,v){v=cl(v,0,10);if(S[k]===v)return;S[k]=v;sig()}
function setR(i){S.r=i;sig()}
function setX(){S.x=S.x?0:1;if(!S.x)D.pa=false;sig()}
/* ----- el puente del selector: se saca, se gira y se enchufa; para 0 V, se deja en la mesa ----- */
function setV(i){if(!S.o)enciende(1);if(i===S.v)return;SNM.abre();S.v=i;plan();sig()}
function plan(){const q=[];if(!S.v){if(D.pu<1)q.push(['pq',1,.18],['pu',1,.46])}else if(D.pu>0)q.push(['pi',PSE[S.v],0],['pu',0,.46],['pq',0,.17]);else q.push(['pq',1,.16],['pi',PSE[S.v],.10+.09*Math.abs(PSE[S.v]-D.pi)],['pq',0,.17]);D.q=q;D.qt=0;D.q0=q.length?D[q[0][0]]:0}
function puente(dt){let mv=false;while(D.q.length&&dt>=0){const [k,to,T]=D.q[0];if(D.qt===0&&T>0){if(k==='pq')to?clavija(0,1,0):clavija(T*.75,1);if(k==='pu'&&to)SNM.toma('suelo',.06,{r:2.4,en:T*.95})}const s=Math.min(dt,T-D.qt);D.qt+=s;dt-=s;const u=T>0?D.qt/T:1;D[k]=D.q0+(to-D.q0)*ease(u);mv=true;if(u>=1){D.q.shift();D.qt=0;D.q0=D.q.length?D[D.q[0][0]]:0}else break}
 const V=S.o&&D.pu===0&&D.pq<.30?FU.V[Math.round(D.pi)]:0;if(V!==D.V){D.V=V;mv=true}return mv}
/* ----- una parte de la práctica ----- */
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;S.o=1;S.m=i===2?1:0;S.u=18;if(S.i<IMO)S.i=1;const v=i?1:0;if(S.v!==v){S.v=v;plan()}D.pa=false;D.ct=0;D.cr.p=-1;D.cr.h=0;D.con=i===2;if(i<2)D.hm=1;lleva(i<2?S.f:0,true);sig()}
// un paso de la rueda, con θd fija: solución exacta
function rot1(h,x0,G,w2){const wd=Math.sqrt(w2-G*G),c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),x=D.f-x0,v=D.w;D.f=x0+g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s)}
function paso(dt){if(dt<=0)return true;let mv=puente(dt);if(TEC.paso(dt))mv=true;if(D.cr.h&&HORA.tic())mv=true;
 // aguja del amperímetro: se pasa un poco y se asienta
 {const I=.075*D.V,n=Math.ceil(dt/.01),h=dt/n;for(let i=0;i<n;i++){D.iw+=h*(95*(I-D.ia)-11.5*D.iw);D.ia+=h*D.iw}if(Math.abs(I-D.ia)>2e-4||Math.abs(D.iw)>1e-3)mv=true;else{D.ia=I;D.iw=0}}
 {const k=S.m?S.u:0,d=k-D.kv;if(d){D.kv=Math.abs(d)<dt*45?k:D.kv+Math.sign(d)*dt*45;mv=true}}
 if(D.pa){SNM.pon('motor',0);wSync();return mv}
 const ds=dt*VEL[S.r];
 if(D.con){D.ct+=ds;if(D.ct>=5999.99)D.ct=5999.99;mv=true}
 // al salir de la parte 3, el disco del motor se queda donde se para
 if(D.hm&&Math.abs(D.om)<.02){D.om=0;D.hm=0;S.z=norA(D.ph-PH0);mv=true}
 if(D.e===2){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.f=D.f0+(D.to-D.f0)*ease(u);mv=true;if(u>=1&&(!D.sal||D.T>D.Tr+.16&&!D.hm)){D.f=D.to;D.e=0;D.T=0;if(D.sal)suelta();else sig()}}
 {const n=Math.max(1,Math.ceil(ds/.004)),h=ds/n,G=HP.x0+HP.kb*D.V*D.V,w2=W0*W0,ot=OMT(),ta=S.m?.45:.20;
  for(let i=0;i<n;i++){const e=Math.exp(-h/ta);if(D.om!==ot){D.om=ot+(D.om-ot)*e;if(Math.abs(D.om-ot)<1e-4)D.om=ot}const p1=D.ph+D.om*h;if(D.e===1){const f=D.f,w=D.w;rot1(h,(thd(D.ph)+thd(p1))/2,G,w2);
    // tope de alambre
    if(Math.abs(D.f)>TOP&&D.f*D.w>0){D.f=Math.sign(D.f)*TOP;if(Math.abs(D.w)>2)SNM.toma('pesa',.030*Math.min(1,Math.abs(D.w)/30),{r:1.7});D.w*=-.35}
    if(w*D.w<0){const u=w/(w-D.w);if(S.x&&S.p===1&&Math.abs(D.f)>.045){D.f=f+w*u*h*.5;D.w=0;D.ph+=D.om*u*h;if(D.con)D.ct-=(n-i-u)*h;D.pa=true;break}}}
   D.ph=p1}if(D.ph>1e4)D.ph-=Math.floor(D.ph/TAU)*TAU;if(D.om)mv=true;
  if(D.e===1){const x=thd(D.ph);if(!D.om&&Math.abs(D.f-x)<.012&&Math.abs(D.w)<.05){D.f=x;D.w=0}else mv=true}}
 SNM.pon('motor',Math.round(D.om*12)/72);if(D.pa)mcSync();wSync();return mv}
// lo que enseña el cronómetro: el tiempo, un parcial o la hora
const crTx=()=>D.cr.h?HORA.txt:chrTxt(D.cr.p>=0?D.cr.p:D.ct);
/* ================= todo en su sitio ================= */
function wSync(){const f=D.f*DV,x=thd(D.ph),a=x*DV;ROT.rotation.z=-f;LEV.rotation.z=-a;MUE.set(f,a);DIC.rotation.z=D.ph;
 {const X=-BR*Math.sin(a),Y=-BR*Math.cos(a),P=MO.x+EX*Math.cos(D.ph),Q=MO.y+EX*Math.sin(D.ph);BIE.position.set(mm(X),mm(Y),BZ);BIE.rotation.z=Math.atan2(Q-Y,P-X)}
 MAN[0].set(S.h);MAN[1].set(S.g);FUE.set(D.kv,S.i);FUE.int(S.o);LUF.roj.value=S.o&&D.kv>2&&S.i<IMO?1:0;FUE.puente(D.pi,D.pq,PQM,D.pu,TALL?.12:.05);AMP.set(D.ia);CHR.set(crTx());if(AUGON)augStep()}
function applyState(){D.q=[];D.cr={h:0,p:-1};D.V=S.o?VB[S.v]:0;D.pi=PSE[S.v];D.pq=D.pu=S.v?0:1;D.ia=.075*D.V;D.iw=0;D.kv=S.m?S.u:0;D.hm=D.aj=0;D.ph=PH0+S.z;D.pa=false;D.ct=0;D.con=true;D.e=1;D.T=0;if(S.p<2){D.om=0;D.f=S.f;D.w=0}else{D.om=OMT();D.f=0;D.w=0}wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,2,0));S={p,v:Math.round(f('v',0,7,p?1:0)),f:f('f',-FMX,FMX,12),g:f('g',0,10,2.6),h:f('h',0,10,5),m:p===2?Math.round(f('m',0,1,1)):0,r:Math.round(f('r',0,2,1)),x:Math.round(f('x',0,1,0)),u:f('u',0,18,18),i:f('i',0,5,1),o:Math.round(f('o',0,1,1)),z:f('z',-Math.PI,Math.PI,ZI)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.40],T:[0,.50],P:[-.02,.50]};
// los cables, cortos y sin rodeos, con los aparatos donde los pone layout() (cablea, en a.js, los tiende en la disposición del móvil de pie). Los puntos de la mesa, en milímetros: [x, z] o [x, z, altura]
function tiende(){SC.updateMatrixWorld(true);const F=FUE.g.matrixWorld,E=EJ.matrixWorld,R=REC.g.matrixWorld,A=AMP.g.matrixWorld,x0=PEN.position.x,tb=[[x0+mm(TAB[0]),x0+mm(TAB[1]),YA-mm(HB),-.064,.076]],
 U=(c,a,b,L,ga,gb,s=.022)=>c.pon(a,b,L.map(([x,z,y])=>[mm(x),mm(y??1.9),mm(z)]),{cajas:tb,ga,gb,s,l2:.024,m2:.024}),f=k=>mul(F,FUE.mt(k)),r=k=>mul(R,REC.s[k]);
 // la continua, por delante de la fuente y por detrás de la tabla, hasta el motor
 U(CAB.mr,f('rj'),mul(E,PB.MOT[0]),[[-279,-160,21],[-262,-143,7],[-233,-134],[-185,-131],[-60,-131],[60,-131],[150,-122],[205,-105,3],[246,-86,14]],1,.62);
 U(CAB.ma,f('az'),mul(E,PB.MOT[1]),[[-283,-158,9],[-268,-135,3],[-236,-125],[-185,-122],[-60,-122],[60,-122],[150,-112],[203,-95,2.5],[243,-79,7]],.95,.72);
 // la alterna, al rectificador: pasa por encima de los otros
 U(CAB.a1,f('a2'),r('a1'),[[-220,-154,8],[-213,-126,6.4],[-205,-90,5],[-199,-55,6.6],[-194,-20,20]],-.5,3.10,.020);
 U(CAB.a2,f('a1'),r('a2'),[[-184,-152,14],[-172,-126,6.6],[-158,-92,5],[-144,-61,6.8],[-130,-22,20]],.55,3.35,.020);
 // del rectificador al freno, rodeando la tabla, y la vuelta por el amperímetro
 U(CAB.br,r('ma'),mul(E,PB.BRN[0]),[[-90,122,14],[-79,85],[-75,30],[-75,-30],[-66,-68],[-38,-86],[10,-91],[45,-93,4]],2.45,.70);
 U(CAB.bb,mul(A,AMP.s.a),mul(E,PB.BRN[1]),[[-318,-10,22],[-285,-40],[-225,-50],[-150,-58],[-85,-88],[-30,-104],[30,-108],[72,-105,4]],2.75,.34);
 U(CAB.ab,mul(A,AMP.s.c),r('me'),[[-236,112,38]],1.05,-2.25);
 PQM.copy(MX(.022,.0065,.028,0,.35)).multiply(MX(0,0,0,0,0,Math.PI/2));
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.066])[2]],...colaR(x)],{s:.013})}
// la sombra de los cables, en la mesa y, con el móvil de pie, también en la tabla
const SOC=somF(()=>{const x=PEN.position.x,z=PEN.position.z,m=SOMC.mesa,X0=TBL.x0+.001,X1=TBL.x1-.001,Z0=TBL.z0+.001,Z1=TBL.z1-.001,zm=z-.060;return [m(X0,X1,Z0,zm),m(X0,X1,zm,Z1),...(TALL?[m(x+mm(TAB[0]),x+mm(TAB[1]),z-.064,z+.076,YA-mm(HB),'#d6b48b')]:[])]},()=>[...Object.values(CAB).map(c=>c.c),CRE],{paso:COARSE?.0011:.0007});
function layout(){const p=(g,x,z,r=0)=>{g.position.set(x,0,z);g.rotation.y=r};if(TALL){p(PEN,-.098,-.045);p(FUE.g,.192,Math.max(-.325,TBL.z0+.275));p(REC.g,.242,.182,-Math.PI/2);p(AMP.g,.092,.210);p(CRG,-.165,.202,-.12)}else{p(PEN,.095,0);p(FUE.g,-.262,-.205);p(REC.g,-.156,.118);p(AMP.g,-.310,.128);p(CRG,.300,.172,-.16);tiende();SOC();wSync();return}cablea();SOC();wSync()}
const W3=(x,y,z=0)=>V3(PEN.position.x+mm(x),YA+mm(y),PEN.position.z+mm(z)),ZN=V3(0,0,1);
const KEYS={rue:{grab(h){const p=planePt(ZN,h.point),o=W3(0,0);if(!p||S.p>1||D.hm||Math.hypot(p.x-o.x,p.y-o.y)<.018)return null;const an=q=>Math.atan2(q.x-o.x,q.y-o.y);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(ZN,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.aj=0;D.e=0;D.w=0;D.pa=false;D.ct=0;D.con=false}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d/DV,-FMX,FMX);D.f=f;D.w=0;S.f=Math.round(f*10)/10;sig()},end(){if(!on)return;if(Math.abs(D.f)>.4){D.f=S.f;suelta()}else{D.f=0;sig()}}}},dbl:()=>[W3(0,60),.42,.02,.16]},
 aro:{dbl:()=>{const f=D.f*DV;return [W3(105*Math.sin(f),105*Math.cos(f)),.26,0,.06]}},sop:{dbl:()=>[W3(0,-70,15),.36,.30,.20]},mot:{dbl(){const h=ray.intersectObjects(PB.casters,false)[0],x=h&&(h.point.x-PEN.position.x)*1000;return h&&x<150?[h.point.clone(),.40,.05,.35]:[W3(240,-98,10),.36,.30,.50]}},mue:{dbl:()=>[W3(0,10,10),.26,.22,.18]},
 // el disco del motor, con el motor parado, se gira a mano para ajustar el cero
 dic:{grab(h){const p=planePt(ZN,h.point),o=W3(MO.x,MO.y);if(!p||S.p>1||D.hm||Math.hypot(p.x-o.x,p.y-o.y)<.006)return null;const an=q=>Math.atan2(q.y-o.y,q.x-o.x);let a=an(p);return {move(){const q=planePt(ZN,h.point);if(!q||!down||!down.moved)return;if(!D.aj)ajusta(1);const b=an(q);setZ(S.z+Math.atan2(Math.sin(b-a),Math.cos(b-a)));a=b}}},dbl:()=>[W3(240,-98,10),.36,.30,.50]},
 cr0:{tap(){tecla(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){tecla(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){tecla(2)},des:1,dbl:()=>KEYS.chr.dbl()},fsw:{tap(){enciende()},des:1,dbl:()=>[FUE.g.position.clone().add(V3(-.05,.10,-.235)),.34,Math.PI-.15,.20]},
 fue:{tap(h){const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert()),x=(p.x*1000+105)-FU.c[0],y=(p.y*1000-11.2)-FU.c[1],r=Math.hypot(x,y);if(p.z<-.004||r<12||r>31)return;const i=Math.round((Math.atan2(x,y)/DEG+135)/45);if(i>=0&&i<7)setV([4,1,2,3,5,6,7][i])},dbl:()=>[FUE.g.position.clone().add(V3(0,.115,0)),.50,.02,.18]},
 pue:{tap(){setV(S.v?0:1)},dbl:()=>D.pu>.5?[V3(0,0,0).setFromMatrixPosition(FUE.PR.matrixWorld),.20,.05,.55]:[FUE.g.position.clone().add(V3(.054,.13,0)),.26,.02,.14]},rec:{dbl:()=>[REC.g.position.clone().add(V3(0,.04,0)),.30,.05,.80]},amp:{dbl:()=>[AMP.g.position.clone().add(V3(0,.05,-.02)),.30,.02,.95]},chr:{tap:crono,des:1,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
tag(PB,'mot');tag(AB,'aro');tag(SB,'sop');tag(RB,'rue');tag(LB,'sop');tag(MUE.B,'mue');tag(DCB,'dic');tag(BIB,'mot');tag(FUE.B,'fue');tag(FUE.SWB,'fsw');tag(FUE.PB,'pue');tag(REC.B,'rec');tag(AMP.B,'amp');tag(AMP.N,'amp');
const HLG={dic:[DCB],rue:[RB],frn:[FUE.PB],mg:[MAN[1].B],mh:[MAN[0].B]};
// mandos del motor: se giran arrastrando alrededor o tocando su escala; la rueda del ratón solo acerca la vista
[['h',0],['g',1]].forEach(([s,i])=>{const K=MAN[i],k='m'+s,n=()=>V3(Math.sin(RAM),Math.cos(RAM),0),I=new THREE.Matrix4(),an=p=>{I.copy(K.g0.matrixWorld).invert();const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]},va=a=>cl((a+135)/27,0,10),di=new THREE.Mesh(new THREE.CircleGeometry(.0162,36),new THREE.MeshBasicMaterial({visible:false}));di.position.z=.0030;di.userData={k,pick:true,noFit:true,noFis:true};K.g0.add(di);tag(K.B,k);
 KEYS[k]={grab(h){const p=planePt(n(),h.point);if(!p)return null;let a=an(p)[0],u=-135+27*S[s];return {move(){const q=planePt(n(),h.point);if(!q)return;const b=an(q)[0],d=((b-a)%360+540)%360-180;a=b;u=cl(u+d,-135,135);setG(s,va(u))}}},tap(h){const [a,r]=an(h.point);if(r>.0110&&Math.abs(a)<147)setG(s,Math.round(va(cl(a,-135,135))*10)/10)},dbl:()=>[W3(288,-78,-11),.26,.55,.70]}});
const FUDB=x=>()=>[FUE.g.position.clone().add(V3(x,.095,0)),.24,.02,.14];
mandoV('fkv',FUE.kv,()=>D.kv,v=>setU(v),18,{red:1,dbl:FUDB(-.0735)});mandoV('fka',FUE.ka,()=>S.i,v=>setI(v),5,{red:.5,dbl:FUDB(-.0212)});
DESK.more=()=>[W3(TAB[1],YT-20,76),W3(-150,0),W3(0,150),W3(150,0)];

/* ================= la flecha blanca, de cerca, y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La punta de la flecha blanca, sobre la escala del aro','r1'),FND=new THREE.Color('#aebcc6');
const PIN=mkPin('pinL','','La flecha blanca sobre la escala y el cronómetro, de cerca',{cls:'lect fix',draw(br){const v=AG.visible;AG.visible=false;const f=D.f*DV,R=112.5;uWf.value.set(Math.cos(f),Math.sin(f));drawOrtho(rectIn(RZ1,br),W3(R*Math.sin(f),R*Math.cos(f),1.5),V3(0,0,-1),V3(Math.sin(f),Math.cos(f),0),.0520,{near:.0030,far:.0060,bg:FND});AG.visible=v}});
PIN.el.append(fig('Flecha <i>Φ</i> (div)',RZ1),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= lo que no se ve (vista añadida: en el laboratorio no se ve) ================= */
// En el plano de la rueda. Azul, desde la flecha blanca: el momento del muelle, que tira de la rueda hacia donde está la flecha negra. Violeta: la velocidad angular. En el freno, amarillo: las corrientes de Foucault, dos remolinos de sentidos contrarios; naranja: el momento con que frenan, a otra escala
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;EJ.add(AG);RF.hide.push(AG);AG.position.z=.0030;
const F_M=curV(AG,'#1f6fd0',.0845,.0017),F_W=curV(AG,TINTE.vel,.0640,.0017),F_B=curV(AG,TINTE.hilo,.1010,.0017),NR=7,F_E=(()=>{const n=3,k=8,I=[];for(let d=0;d<2*NR;d++)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(d*(n+1)+i)*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}return tubV(AG,'#ffc531',2*NR*(n+1)-1,k,I)})();let FAS=0,FTL=0;
function augStep(){const f=D.f*DV,w=D.e===1?D.w:0,G=HP.x0+HP.kb*D.V*D.V-HP.x0;F_M(f,-(D.f-thd(D.ph))*.052);F_W(f+(w>=0?.02:-.02),w*.0165);F_B(Math.PI,-G*2*w*.022);
 // remolinos: van tanto más deprisa cuanto mayores son la velocidad y la corriente del freno
 const v=w*D.V/8,now=performance.now(),dt=Math.min(.05,(now-FTL)/1000);FTL=now;if(!D.pa&&!window.__frz)FAS=(FAS+v*.020*dt*60/60*VEL[S.r]*2.4)%1;const o=Math.min(1,Math.abs(v)/6);F_E.m.visible=o>.02;F_E.alfa(o);
 if(F_E.m.visible)F_E.pon(i=>{const d=Math.floor(i/4),L=d<NR?-1:1,t=TAU*((d%NR)/NR+L*FAS+(i%4)/3*.62/NR),x=L*.0118+.0088*Math.cos(t),y=-.0845+.0088*Math.sin(t)*1.05;return [x,y,Math.atan2(Math.cos(t)*1.05,-Math.sin(t))]},()=>.00075)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IC='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IG='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>',IM='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 3.200 A5.300 5.300 0 1 0 10 3.200 M7 1.300 V6.300" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>';
partes([['1','libres'],['2','amortiguadas'],['3','forzadas']],()=>S.p,setPart);
{const row=mcTabs([[0,'0 V'],[1,'4 V'],[2,'6 V'],[3,'8 V']],()=>S.v,i=>{ayVe('fre');setV(i)},'Tensión del freno'),l=document.createElement('span');l.className='lab';l.textContent='Freno';row.prepend(l)}
const dv=v=>(v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',');
mcSl(()=>D.aj?{l:()=>'Disco',n:'Giro del disco del motor',a:-180,b:180,s:1,f:1,g:()=>Math.round(S.z/DEG),w:v=>setZ(v*DEG),hl:'dic'}:S.p<2?{l:()=>'Desviación',n:'Desviación de la rueda',a:-FMX,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF,hl:'rue'}:{l:()=>'Motor',n:'Mando aproximado del motor',a:0,b:10,s:.05,f:.05,g:()=>S.g,w:v=>setG('g',v),hl:'mg'});
{const l=mcSl(()=>S.p<2?null:{l:()=>'Motor fino',n:'Mando fino del motor',a:0,b:10,s:.1,f:.1,g:()=>S.h,w:v=>setG('h',v),hl:'mh'}),q=document.createElement('div'),bo=(x,f)=>{const b=document.createElement('button');b.type='button';b.className='mmbtn ext';b.textContent=x;b.onclick=f;q.appendChild(b);return b},c=bo('Ajustar el cero',()=>{ayVe('fbl');ajusta()}),b=bo('Parar en los extremos',()=>{ayVe('fbl');setX()});q.className='exw';l.parentNode.classList.add('dob');l.parentNode.appendChild(q);MC.push(()=>{q.style.display=S.p<2?'':'none';c.classList.toggle('act',!!D.aj);c.setAttribute('aria-pressed',!!D.aj);b.disabled=S.p!==1;const a=!!S.x&&S.p===1;b.classList.toggle('act',a);b.setAttribute('aria-pressed',a)})}
{const row=mcTabs([[0,'×¼'],[1,'×1'],[2,'×4']],()=>S.r,setR,'Velocidad de la imagen'),l=document.createElement('span');l.className='lab';l.textContent='Velocidad';row.prepend(l)}
mcActs([{go:true,h:()=>D.pa?IG+'<span>Continuar</span>':S.p<2?IS+'<span>Soltar</span>':IM+(S.m&&S.o?'<span>Apagar</span>':'<span>Encender</span>'),on(){if(D.pa){seguir();return}ayVe(S.p<2?'mue':'mot');if(S.p<2)soltar();else motor()}},{h:()=>IC+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on(){ayVe('cr');crono()}},{h:()=>'<span>A cero</span>',on(){ayVe('cr');acero()}}]);
addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.closest('input[type=text],input:not([type]),select,textarea,.gate')||WIN)return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
/* ================= sonidos ================= */
// La rueda y su muelle no se oyen. El motor, con su reductora, zumba de seguido, sin golpes: el tono del rotor, con sus armónicos, y el siseo de los engranajes, que suben un poco con la velocidad. La velocidad se mueve apenas, al azar, como en cualquier motor
SNM.voz('motor',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',620,.5,.15],['bandpass',1650,.9,.055],['lowpass',240,.5,.16]]),H=[[1,.044],[2,.030],[3,.019],[4,.013],[5,.009],[7,.006],[9,.003]].map(([k,a])=>[k,SNM.tono(c,N.g,80*k,a,'sine')]),f=SNM.ruido(c,c.createGain(),[['lowpass',2.2,.4,1]]);f.g.gain.value=26;for(const [k,h]of H){const q=c.createGain();q.gain.value=k;f.g.connect(q);q.connect(h.o.frequency)}
 return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(v>0?.055+.075*v:0,t,.12);for(const [k,h]of H)h.o.frequency.setTargetAtTime((62+96*v)*k,t,.15);N.L[0].b.frequency.setTargetAtTime(520+420*v,t,.15);N.L[1].b.frequency.setTargetAtTime(1350+800*v,t,.15)}});SNM.vol=1.8;SNM.ini();
//@@FILE fai_voz.js
muebleMate();mesaLisa();revela();reflejoLigero();alcance();MQ.haya.color.copy(lin('#d6b48b'));RECU.on=true;
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,AYZ,TEC,setU,setI,enciende,tecla,tiende,OMT,AB,SB,LUZ,D,HP,S:()=>S,setF,setZ,ajusta,thd,PH0,setV,setG,setPart,soltar,seguir,crono,acero,motor,setR,setX,wSync,SNM,applyState,ROT,LEV,MUE,DIC,BIE,FUE,REC,AMP,CRO,MAN,CAB,PB,PEN,EJ,CRE,cablea,SOC,FNDC:FND};
LNG.mas({'Oscilaciones forzadas':'Forced oscillations','Tensión del freno':'Voltage of the brake','Desviación de la rueda':'Deflection of the wheel','Mando aproximado del motor':'Coarse knob of the motor','Mando fino del motor':'Fine knob of the motor','La punta de la flecha blanca, sobre la escala del aro':'The tip of the white pointer, on the scale of the ring','La flecha blanca sobre la escala y el cronómetro, de cerca':'The white pointer on the scale and the stopwatch, close up','fuerzas':'forces','Parte':'Part',': libres':': free',': amortiguadas':': damped',': forzadas':': forced','Freno':'Brake','Velocidad':'Speed','Desviación':'Deflection','Motor':'Motor','Motor fino':'Fine motor','Parar en los extremos':'Stop at the turning points','Ajustar el cero':'Set the zero','Disco':'Disc','Giro del disco del motor':'Rotation of the disc of the motor','Soltar':'Release','Continuar':'Continue','Marcha':'Start','Paro':'Stop','A cero':'Reset','Encender':'Switch on','Apagar':'Switch off','Flecha':'Pointer','Cronómetro':'Stopwatch','Montaje en 3D: un péndulo de torsión con una rueda de cobre que oscila dentro de un aro negro con escala, unida a un muelle espiral; abajo, un freno magnético entre cuyos polos pasa el borde de la rueda; a la derecha, un motor que mueve el otro extremo del muelle con una biela; a la izquierda, la fuente de alimentación, el rectificador y el amperímetro, y delante, el cronómetro':'3D setup: a torsion pendulum with a copper wheel that oscillates inside a black ring with a scale, attached to a spiral spring; below, a magnetic brake with the rim of the wheel passing between its poles; on the right, a motor that moves the other end of the spring with a connecting rod; on the left, the power supply, the rectifier and the ammeter, and in front, the stopwatch'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,fue:h=>{const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert());return p.z<-.004||Math.hypot(p.x*1000+105-FU.c[0],p.y*1000-11.2-FU.c[1])>31}});
