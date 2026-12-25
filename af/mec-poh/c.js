/* ================= estado y física ================= */
// Los ángulos van en divisiones de la escala, positivos a la derecha. θ'' = −ω0²(θ − θd) − 2ξθ', con ξ = x0 + kb·V². θd es lo que marca la flecha negra, que mueve el motor: θd = z0 − td·cos(ph). En reposo, el disco del motor está girado hasta que θd = 0 (PH0)
const TAU=2*Math.PI,W0=TAU/HP.T0,VB=[0,4,6,8,2,10,12,15],PSE=[1,1,2,3,0,4,5,6],FMX=16,TOP=18.75,PH0=Math.acos(HP.z0/HP.td),VEL=[.25,1,4];
const LAB={c:COD.c||''},SESV=1;
// p: parte; v: tensión del freno (0: el puente, fuera; 1, 2, 3: 4, 6 y 8 V, las de la práctica; de 4 a 7: 2, 10, 12 y 15 V); PSE: en qué hembrilla del selector queda el puente con cada una; u, i: mandos de tensión (V) y de corriente (A) de la continua de la fuente; o: si la fuente está encendida; f: divisiones que se desvía la rueda; g, h: mandos aproximado y fino del motor (0 a 10); m: motor en marcha; r: velocidad de la imagen; x: parar en los extremos
const initState=()=>({p:0,v:0,f:12,g:2.6,h:5,m:0,r:1,x:0,u:18,i:1,o:1});let S=initState();
// e: 0, la rueda sujeta con la mano; 1, suelta; 2, la mano la lleva a D.to. f, w: ángulo y velocidad de la rueda; ph, om: ángulo y velocidad del disco del motor; kv: mando de tensión de la fuente; V: tensión del freno; ia, iw: aguja del amperímetro; ct, con: cronómetro y si corre; pa: imagen parada; pi, pq, pu: el puente del selector: posición, sacado (0 a 1) y dejado en la mesa (0 a 1)
const D={e:0,f:0,w:0,T:0,to:0,f0:0,Tr:1,ph:PH0,om:0,hm:0,kv:0,V:0,ia:0,iw:0,ct:0,con:false,pa:false,pi:1,pq:1,pu:1,q:[],qt:0,q0:0,cr:{h:0,p:-1}};
const thd=ph=>HP.z0-HP.td*Math.cos(ph),IMO=.25,/* corriente que pide el motor (A): si el limitador no llega, la fuente baja la tensión */UM=()=>S.o?D.kv*Math.min(1,S.i/IMO):0,OMT=()=>S.m||D.kv>1?(1.35+.465*S.g)*(1+.01*(S.h-5))*sst(6,15,UM()):0,sig=()=>{mcSync();invalidate()};
// el puente y las clavijas, al entrar y salir de sus hembrillas
const clavija=(d=0,k=1)=>SNM.toma('pestillo',.10*k,{r:.95,en:d});
// soltar la rueda desde donde la tiene la mano: arranca el cronómetro
function suelta(){D.e=1;D.w=0;if(S.p<2){D.ct=0;D.con=true}sig()}
function lleva(to,s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.to=to;D.sal=s;D.pa=false;D.Tr=.22+.035*Math.abs(D.f-to);sig()}
function soltar(){SNM.abre();if(D.hm)return;if(D.e===0&&!D.pa&&Math.abs(D.f-S.f)<.01){suelta();return}lleva(S.f,true)}
function seguir(){SNM.abre();D.pa=false;sig()}
function setF(v){v=cl(v,-FMX,FMX);S.f=v;D.e=0;D.w=0;D.f=v;D.pa=false;D.ct=0;D.con=false;sig()}
// el cronómetro: cr.h, enseña la hora; cr.p, tiempo parcial en pantalla (−1, ninguno)
function crono(){SNM.abre();SNM.tecla();TEC.toca(CRO.t[0]);if(D.cr.h){D.cr.h=0;sig();return}D.con=!D.con;D.cr.p=-1;sig()}
function acero(){SNM.abre();SNM.tecla();TEC.toca(CRO.t[1]);D.cr.h=0;D.cr.p=-1;D.ct=0;sig()}
function tecla(i){if(i===0)crono();else if(i===2){SNM.abre();SNM.tecla();TEC.toca(CRO.t[2]);D.cr.h=D.cr.h?0:1;sig()}else if(D.con&&!D.cr.h){SNM.abre();SNM.tecla();TEC.toca(CRO.t[1]);D.cr.p=D.cr.p<0?D.ct:-1;sig()}else acero()}
function motor(v=!(S.m&&S.o)){SNM.abre();S.m=v?1:0;D.pa=false;if(v){S.u=18;if(S.i<IMO)S.i=1;if(!S.o)enciende(1)}sig()}
// los mandos y el interruptor de la fuente
function setU(v){v=cl(v,0,18);S.u=v;S.m=v>.4?1:0;D.kv=v;D.pa=false;sig()}
function setI(v){S.i=cl(v,0,5);D.pa=false;sig()}
function enciende(v=!S.o){SNM.abre();SNM.toma('pestillo',.16,{r:.72});S.o=v?1:0;D.pa=false;sig()}
function setG(k,v){v=cl(v,0,10);if(S[k]===v)return;S[k]=v;sig()}
function setR(i){S.r=i;sig()}
function setX(){S.x=S.x?0:1;if(!S.x)D.pa=false;sig()}
/* ----- el puente del selector: se saca, se gira y se enchufa; para 0 V, se deja en la mesa ----- */
function setV(i){if(!S.o)enciende(1);if(i===S.v)return;SNM.abre();S.v=i;plan();sig()}
function plan(){const q=[];if(!S.v){if(D.pu<1)q.push(['pq',1,.18],['pu',1,.46])}else if(D.pu>0)q.push(['pi',PSE[S.v],0],['pu',0,.46],['pq',0,.17]);else q.push(['pq',1,.16],['pi',PSE[S.v],.10+.09*Math.abs(PSE[S.v]-D.pi)],['pq',0,.17]);D.q=q;D.qt=0;D.q0=q.length?D[q[0][0]]:0}
function puente(dt){let mv=false;while(D.q.length&&dt>=0){const [k,to,T]=D.q[0];if(D.qt===0&&T>0){if(k==='pq')to?clavija(0,1.1):clavija(T*.75,.9);if(k==='pu'&&to)SNM.toma('suelo',.06,{r:2.4,en:T*.95})}const s=Math.min(dt,T-D.qt);D.qt+=s;dt-=s;const u=T>0?D.qt/T:1;D[k]=D.q0+(to-D.q0)*ease(u);mv=true;if(u>=1){D.q.shift();D.qt=0;D.q0=D.q.length?D[D.q[0][0]]:0}else break}
 const V=S.o&&D.pu===0&&D.pq<.30?FU.V[Math.round(D.pi)]:0;if(V!==D.V){D.V=V;mv=true}return mv}
/* ----- una parte de la práctica ----- */
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;S.o=1;S.m=i===2?1:0;S.u=18;if(S.i<IMO)S.i=1;const v=i?1:0;if(S.v!==v){S.v=v;plan()}D.pa=false;D.ct=0;D.cr.p=-1;D.cr.h=0;D.con=i===2;if(i<2){D.hm=1;D.h0=null}lleva(i<2?S.f:0,true);sig()}
// un paso de la rueda, con θd fija: solución exacta
function rot1(h,x0,G,w2){const wd=Math.sqrt(w2-G*G),c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),x=D.f-x0,v=D.w;D.f=x0+g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s)}
function paso(dt){if(dt<=0)return true;let mv=puente(dt);if(TEC.paso(dt))mv=true;if(D.cr.h&&HORA.tic())mv=true;
 // aguja del amperímetro: se pasa un poco y se asienta
 {const I=.075*D.V,n=Math.ceil(dt/.01),h=dt/n;for(let i=0;i<n;i++){D.iw+=h*(95*(I-D.ia)-11.5*D.iw);D.ia+=h*D.iw}if(Math.abs(I-D.ia)>2e-4||Math.abs(D.iw)>1e-3)mv=true;else{D.ia=I;D.iw=0}}
 {const k=S.m?S.u:0,d=k-D.kv;if(d){D.kv=Math.abs(d)<dt*45?k:D.kv+Math.sign(d)*dt*45;mv=true}}
 if(D.pa){SNM.pon('motor',0);wSync();return mv}
 const ds=dt*VEL[S.r];
 if(D.con){D.ct+=ds;if(D.ct>=5999.99)D.ct=5999.99;mv=true}
 // al salir de la parte III, se gira a mano el disco del motor hasta que la flecha en reposo marca cero
 if(D.hm){if(Math.abs(D.om)<.02){if(D.h0===null){D.h0=D.ph;let d=(PH0-D.ph)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;D.hd=d;D.ht=0;D.om=0}D.ht+=dt;const u=Math.min(1,D.ht/(.15+.22*Math.abs(D.hd)));D.ph=D.h0+D.hd*ease(u);if(u>=1){D.ph=PH0;D.hm=0}}mv=true}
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
function applyState(){D.q=[];D.cr={h:0,p:-1};D.V=S.o?VB[S.v]:0;D.pi=PSE[S.v];D.pq=D.pu=S.v?0:1;D.ia=.075*D.V;D.iw=0;D.kv=S.m?S.u:0;D.hm=0;D.ph=PH0;D.pa=false;D.ct=0;D.con=true;D.e=1;D.T=0;if(S.p<2){D.om=0;D.f=S.f;D.w=0}else{D.om=OMT();D.f=0;D.w=0}wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,2,0));S={p,v:Math.round(f('v',0,7,p?1:0)),f:f('f',-FMX,FMX,12),g:f('g',0,10,2.6),h:f('h',0,10,5),m:p===2?Math.round(f('m',0,1,1)):0,r:Math.round(f('r',0,2,1)),x:Math.round(f('x',0,1,0)),u:f('u',0,18,18),i:f('i',0,5,1),o:Math.round(f('o',0,1,1))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.40],T:[.10,.50],P:[-.02,.50]};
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
 const m=mul(F,FUE.B.RED),e=p=>enM(m,p),z0=SCN.tbl.z0,q=e([0,0,0]),x=q[0]-.030;CRE.pon([e([0,0,.038]),e([0,-.001,.050]),[q[0]-.004,.030,e([0,0,.066])[2]],[x,.0010,z0-.0020],[x,-.0150,z0-.0115],[x,-.0700,z0-.0130],[x,-.3000,z0-.0135]],{s:.013})}
function layout(){const p=(g,x,z,r=0)=>{g.position.set(x,0,z);g.rotation.y=r};if(TALL){p(PEN,-.083,0);p(FUE.g,.150,-.170);p(REC.g,.183,.158,-Math.PI/2);p(AMP.g,.034,.187);p(CRG,-.130,.165,-.12)}else{p(PEN,.095,0);p(FUE.g,-.262,-.205);p(REC.g,-.156,.118);p(AMP.g,-.310,.128);p(CRG,.300,.172,-.16);tiende();wSync();return}cablea();wSync()}
const W3=(x,y,z=0)=>V3(PEN.position.x+mm(x),YA+mm(y),PEN.position.z+mm(z)),ZN=V3(0,0,1);
const KEYS={rue:{grab(h){const p=planePt(ZN,h.point),o=W3(0,0);if(!p||S.p>1||D.hm||Math.hypot(p.x-o.x,p.y-o.y)<.018)return null;const an=q=>Math.atan2(q.x-o.x,q.y-o.y);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(ZN,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.e=0;D.w=0;D.pa=false;D.ct=0;D.con=false}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d/DV,-FMX,FMX);D.f=f;D.w=0;S.f=Math.round(f*10)/10;sig()},end(){if(!on)return;if(Math.abs(D.f)>.4){D.f=S.f;suelta()}else{D.f=0;sig()}}}},dbl:()=>[W3(0,60),.42,.02,.16]},
 aro:{dbl:()=>{const f=D.f*DV;return [W3(105*Math.sin(f),105*Math.cos(f)),.26,0,.06]}},sop:{dbl:()=>[W3(0,-70,15),.36,.30,.20]},mot:{dbl(){const h=ray.intersectObjects(PB.casters,false)[0],x=h&&(h.point.x-PEN.position.x)*1000;return h&&x<150?[h.point.clone(),.40,.05,.35]:[W3(240,-98,10),.36,.30,.50]}},mue:{dbl:()=>[W3(0,10,10),.26,.22,.18]},
 cr0:{tap(){tecla(0)},des:1,dbl:()=>KEYS.chr.dbl()},cr1:{tap(){tecla(1)},des:1,dbl:()=>KEYS.chr.dbl()},cr2:{tap(){tecla(2)},des:1,dbl:()=>KEYS.chr.dbl()},fsw:{tap(){enciende()},des:1,dbl:()=>[FUE.g.position.clone().add(V3(-.05,.10,-.235)),.34,Math.PI-.15,.20]},
 fue:{tap(h){const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert()),x=(p.x*1000+105)-FU.c[0],y=(p.y*1000-11.2)-FU.c[1],r=Math.hypot(x,y);if(p.z<-.004||r<12||r>31)return;const i=Math.round((Math.atan2(x,y)/DEG+135)/45);if(i>=0&&i<7)setV([4,1,2,3,5,6,7][i])},dbl:()=>[FUE.g.position.clone().add(V3(0,.115,0)),.50,.02,.18]},
 pue:{tap(){setV(S.v?0:1)},dbl:()=>D.pu>.5?[V3(0,0,0).setFromMatrixPosition(FUE.PR.matrixWorld),.20,.05,.55]:[FUE.g.position.clone().add(V3(.054,.13,0)),.26,.02,.14]},rec:{dbl:()=>[REC.g.position.clone().add(V3(0,.04,0)),.30,.05,.80]},amp:{dbl:()=>[AMP.g.position.clone().add(V3(0,.05,-.02)),.30,.02,.95]},chr:{tap:crono,des:1,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
tag(PB,'mot');tag(AB,'aro');tag(SB,'sop');tag(RB,'rue');tag(LB,'sop');tag(MUE.B,'mue');tag(DCB,'mot');tag(BIB,'mot');tag(FUE.B,'fue');tag(FUE.SWB,'fsw');tag(FUE.PB,'pue');tag(REC.B,'rec');tag(AMP.B,'amp');tag(AMP.N,'amp');
const HLG={rue:[RB],frn:[FUE.PB],mg:[MAN[1].B],mh:[MAN[0].B]};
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
// En el plano de la rueda. Azul, desde la flecha blanca: el momento del muelle, que tira de la rueda hacia donde está la flecha negra. Verde: la velocidad angular. Amarillo, en el freno: las corrientes de Foucault, dos remolinos de sentidos contrarios, y el momento con que frenan, a otra escala
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;EJ.add(AG);RF.hide.push(AG);AG.position.z=.0030;
const mkB=(c,g,op=1)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:op}));m.renderOrder=40;m.frustumCulled=false;m.raycast=()=>{};AG.add(m);return m};
// tubo que se redibuja: n anillos de k lados; pon(f, w): f(i) → [x, y, dirección]; w(i): su radio
const tubF=(c,n,k,I0)=>{const P=new Float32Array(3*(n+1)*(k+1)),I=I0||[];if(!I0)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(I);const m=mkB(c,g);return {m,n,k,pon(f,w){let e=0;for(let i=0;i<=n;i++){const [x,y,a]=f(i),r=w(i),s=Math.sin(a),q=Math.cos(a);for(let j=0;j<=k;j++){const t=j/k*TAU,u=r*Math.cos(t);P[e++]=x-s*u;P[e++]=y+q*u;P[e++]=r*Math.sin(t)}}g.attributes.position.needsUpdate=true}}};
// flecha curva de radio R (m) y grueso r, desde el ángulo a (de la vertical, en el sentido de las agujas) y de largo l (rad, con signo)
const curva=(c,R,r)=>{const T=tubF(c,34,8);return Object.assign((a,l)=>{const s=Math.abs(l)*R;T.m.visible=s>.0025;if(!T.m.visible)return;const h=Math.min(.0125,s*.62),n=T.n,q=Math.sign(l);T.pon(i=>{const u=i<=n-4?(s-h)*i/(n-4):s-h+h*(i-n+3)/3-(i===n-3?h/3:0),f=a+q*u/R;return [R*Math.sin(f),R*Math.cos(f),q>0?-f:Math.PI-f]},i=>i<=n-4?r:Math.max(1e-5,r*2.9*(n-i)/3))},{T})};
const F_M=curva('#1f6fd0',.0845,.0017),F_W=curva('#1f9d55',.0640,.0017),F_B=curva('#ffb81c',.1010,.0017),NR=7,F_E=(()=>{const n=3,k=5,I=[];for(let d=0;d<2*NR;d++)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(d*(n+1)+i)*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}return tubF('#ffc531',2*NR*(n+1)-1,k,I)})();let FAS=0,FTL=0;
function augStep(){const f=D.f*DV,w=D.e===1?D.w:0,G=HP.x0+HP.kb*D.V*D.V-HP.x0;F_M(f,-(D.f-thd(D.ph))*.052);F_W(f+(w>=0?.02:-.02),w*.0165);F_B(Math.PI,-G*2*w*.022);
 // remolinos: van tanto más deprisa cuanto mayores son la velocidad y la corriente del freno
 const v=w*D.V/8,now=performance.now(),dt=Math.min(.05,(now-FTL)/1000);FTL=now;if(!D.pa&&!window.__frz)FAS=(FAS+v*.020*dt*60/60*VEL[S.r]*2.4)%1;const o=Math.min(1,Math.abs(v)/6);F_E.m.visible=o>.02;F_E.m.material.opacity=o;
 if(F_E.m.visible)F_E.pon(i=>{const d=Math.floor(i/4),L=d<NR?-1:1,t=TAU*((d%NR)/NR+L*FAS+(i%4)/3*.62/NR),x=L*.0118+.0088*Math.cos(t),y=-.0845+.0088*Math.sin(t)*1.05;return [x,y,Math.atan2(Math.cos(t)*1.05,-Math.sin(t))]},()=>.00075)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IC='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IG='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>',IM='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 3.200 A5.300 5.300 0 1 0 10 3.200 M7 1.300 V6.300" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>';
partes([['I','libres'],['II','amortiguadas'],['III','forzadas']],()=>S.p,setPart);
{const row=mcTabs([[0,'0 V'],[1,'4 V'],[2,'6 V'],[3,'8 V']],()=>S.v,i=>{ayVe('fre');setV(i)},'Tensión del freno'),l=document.createElement('span');l.className='lab';l.textContent='Freno';row.prepend(l)}
const dv=v=>(v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',');
mcSl(()=>S.p<2?{l:()=>'Desviación',n:'Desviación de la rueda',a:-FMX,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF,hl:'rue'}:{l:()=>'Motor',n:'Mando aproximado del motor',a:0,b:10,s:.05,f:.05,g:()=>S.g,w:v=>setG('g',v),hl:'mg'});
{const l=mcSl(()=>S.p<2?null:{l:()=>'Motor fino',n:'Mando fino del motor',a:0,b:10,s:.1,f:.1,g:()=>S.h,w:v=>setG('h',v),hl:'mh'}),b=document.createElement('button');b.type='button';b.className='mmbtn ext';b.textContent='Parar en los extremos';b.onclick=()=>{ayVe('fbl');setX()};l.parentNode.classList.add('dob');l.parentNode.appendChild(b);MC.push(()=>{b.style.display=S.p<2?'':'none';b.disabled=S.p!==1;const a=!!S.x&&S.p===1;b.classList.toggle('act',a);b.setAttribute('aria-pressed',a)})}
{const row=mcTabs([[0,'×¼'],[1,'×1'],[2,'×4']],()=>S.r,setR,'Velocidad de la imagen'),l=document.createElement('span');l.className='lab';l.textContent='Velocidad';row.prepend(l)}
mcActs([{go:true,h:()=>D.pa?IG+'<span>Continuar</span>':S.p<2?IS+'<span>Soltar</span>':IM+(S.m&&S.o?'<span>Apagar</span>':'<span>Encender</span>'),on(){if(D.pa){seguir();return}ayVe(S.p<2?'mue':'mot');if(S.p<2)soltar();else motor()}},{h:()=>IC+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on(){ayVe('cr.mar');crono()}},{h:()=>'<span>A cero</span>',on(){ayVe('cr.par');acero()}}]);
/* ================= sonidos ================= */
// La rueda y su muelle no se oyen. El motor, con su reductora, zumba de seguido, sin golpes: el tono del rotor, con sus armónicos, y el siseo de los engranajes, que suben un poco con la velocidad. La velocidad se mueve apenas, al azar, como en cualquier motor
SNM.voz('motor',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',620,.5,.15],['bandpass',1650,.9,.055],['lowpass',240,.5,.16]]),H=[[1,.044],[2,.030],[3,.019],[4,.013],[5,.009],[7,.006],[9,.003]].map(([k,a])=>[k,SNM.tono(c,N.g,80*k,a,'sine')]),f=SNM.ruido(c,c.createGain(),[['lowpass',2.2,.4,1]]);f.g.gain.value=26;for(const [k,h]of H){const q=c.createGain();q.gain.value=k;f.g.connect(q);q.connect(h.o.frequency)}
 return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(v>0?.055+.075*v:0,t,.12);for(const [k,h]of H)h.o.frequency.setTargetAtTime((62+96*v)*k,t,.15);N.L[0].b.frequency.setTargetAtTime(520+420*v,t,.15);N.L[1].b.frequency.setTargetAtTime(1350+800*v,t,.15)}});SNM.vol=1.8;SNM.ini();
mesaLisa();revela();reflejoLigero();alcance();MQ.haya.color.copy(lin('#d6b48b'));
//@@FILE ayu.js
const API={AYU,AYZ,TEC,setU,setI,enciende,tecla,tiende,OMT,AB,SB,LUZ,D,HP,S:()=>S,setF,setV,setG,setPart,soltar,seguir,crono,acero,motor,setR,setX,wSync,SNM,applyState,ROT,LEV,MUE,DIC,BIE,FUE,REC,AMP,CRO,MAN,CAB,PB,PEN,EJ,CRE,cablea,FNDC:FND};
LNG.mas({'Oscilaciones forzadas':'Forced oscillations','fuerzas':'forces','Parte':'Part',': libres':': free',': amortiguadas':': damped',': forzadas':': forced','Freno':'Brake','Velocidad':'Speed','Desviación':'Deflection','Motor':'Motor','Motor fino':'Fine motor','Parar en los extremos':'Stop at the turning points','Soltar':'Release','Continuar':'Continue','Marcha':'Start','Paro':'Stop','A cero':'Reset','Encender':'Switch on','Apagar':'Switch off','Flecha':'Pointer','Cronómetro':'Stopwatch'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,fue:h=>{const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert());return p.z<-.004||Math.hypot(p.x*1000+105-FU.c[0],p.y*1000-11.2-FU.c[1])>31}});
