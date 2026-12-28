//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: lo que se aparta el caudal de la bomba del que marca su programa (q)
const u1=k=>1+(rnd()-.5)*k,gau=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return (s-3)*1.414};function newLab(){return {q:u1(.014)}}
let LAB=newLab();const SESV=1;
// T: periodo de retorno (0…5, en TRE); d: duración (min); f: 0, sin empezar; 1, lloviendo; 2, parado. s: tiempo que lleva lloviendo (s); m: agua en la cazoleta que se llena (mL); l: qué lado se llena; n: vuelcos; k: lo que se aparta este episodio de la curva; vel: paso del tiempo; on: encendido
const nuevo=()=>({T:3,d:30,f:0,s:0,m:4*rnd(),l:1,n:0,k:1,vel:1,on:1});
// al abrir, hay un episodio en marcha
const initState=()=>{const s=Object.assign(nuevo(),{f:1,k:1+.012*(rnd()+rnd()+rnd()-1.5)*2});S=s;for(let i=0;i<1440;i++)fisica(.5);s.t0=0;return s};
/* ================= física ================= */
// La bomba da el caudal que corresponde, sobre los 200 cm² de la boca, a la intensidad media de la curva IDF para ese periodo de retorno y esa duración. El balancín vuelca cada 4 mL, que son 0,2 mm de lluvia
const SMM=20,CAZ=4,D={q:0,I:0,vu:0};let S=null,FQ=0;
const inten=()=>iIDF(S.T,S.d)*LAB.q*S.k*(1+FQ),caudal=()=>inten()*SMM/3600; // mm/h; mL/s
function fisica(h){const s=S;if(s.f!==1||!s.on){D.q=0;return}const r=Math.min(h,s.d*60-s.s);D.I=inten();D.q=D.I*SMM/3600;s.s+=r;s.m+=D.q*r;while(s.m>=CAZ){s.m-=CAZ;s.n++;s.l=-s.l;D.vu++}if(s.s>=s.d*60-1e-6){s.s=s.d*60;s.f=2;D.q=0;D.fin=1}}
const lluvia=()=>s1(S.n*.2),s1=v=>v.toFixed(1).replace('.',','),mmss=t=>{t=Math.floor(t+1e-6);const m=Math.floor(t/60),s=t%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s};
/* ================= disposición ================= */
// t: pluviómetro, con su trípode, su vaso y su cabezal [x, z, giro]; c: bomba; g: lámina, en la pared [x, y, tamaño]; n: por dónde sale el cable de la red. v: por dónde van los tubos y los cables: w(x, y, z), un punto dado desde el pluviómetro (y = null: en la mesa); c(x, z), uno de la mesa dado desde la bomba, o c(x, z, y)
const sale=(e,l)=>[e.p.x+e.d.x*l,e.p.z+e.d.z*l],ZPA=TBL.z0-.11;
// el que sube por la varilla, sujeto con sus bridas, aparta la nuez y entra en el codo del cabezal
const VAR=w=>[w(-.0118,.150,-.1600),w(-.0110,.200,-.1600),w(-.0110,.265,-.1600),w(-.0110,.330,-.1600),w(-.0196,.440,-.1660),w(-.0230,.500,-.1590),w(-.0186,.5420,-.1230),w(-.0070,.5590,-.0720)],ENG=(w,l)=>[w(l*.0770,null,.0990),w(l*.0540,.0230,.0750),w(l*.0480,.0560,.0685)],CON=c=>[c(.1540,.074,.044),c(.1660,.090,.014)];
const LAY={S:{t:[.170,-.040,.0],l:-1,c:[-.182,.085,.10],g:[-.222,.348,1],n:-.300,
  v:{i:(A,Z,w,c)=>[c(.0740,.052),c(.106,.082),c(.166,.094),w(-.1120,null,.1120),...ENG(w,-1)],
   o:(A,Z,w,c)=>[c(.1290,.044),c(.156,.060),c(.192,.034),c(.202,-.030),w(-.142,null,-.120),w(-.078,.052,-.164),w(-.0330,.095,-.1610),...VAR(w)],
   p:(A,Z,w,c)=>[w(.0120,.120,-.1130),w(-.034,.034,-.1070),w(-.084,null,-.0930),w(-.120,null,-.0800),c(.187,-.040),c(.186,.040),...CON(c).reverse()],N:(A)=>[sale(A,.050)]}},
 T:{t:[.112,-.092,.0],l:1,c:[-.050,.318,.0],g:[-.196,.352,.90],n:-.110,
  v:{i:(A,Z,w,c)=>[c(.0720,.060),c(.112,.098),c(.186,.092),c(.205,.020),c(.205,-.150),w(.108,null,.114),...ENG(w,1)],
   o:(A,Z,w,c)=>[c(.1290,.050),c(.158,.072),c(.186,.030),c(.186,-.190),w(.146,null,-.050),w(.100,null,-.1030),w(.056,.045,-.1330),w(.016,.088,-.1430),w(-.0060,.120,-.1500),...VAR(w).slice(1)],
   p:(A,Z,w,c)=>[w(.0240,.120,-.1160),w(.058,.036,-.1060),w(.100,null,-.082),w(.130,null,-.010),c(.194,-.170),c(.186,-.020),c(.184,.050),...CON(c).reverse()],N:(A)=>[sale(A,.050)]}}};
// en un móvil en horizontal sobra ancho y falta alto: la lámina va al lado, no encima
LAY.W=Object.assign({},LAY.S,{g:[-.655,.275,.92]});let LK='S';const cualL=()=>TALL?'T':box.clientHeight<460&&box.clientWidth>1.5*box.clientHeight?'W':'S';
const inv4=m=>{const q=new THREE.Matrix4();if(q.invert)q.copy(m).invert();else q.getInverse(m);return q};
function tiende(){const L=LAY[LK],W=TOR.matrixWorld,w=(x,y,z)=>{const p=V3(x,y||0,z).applyMatrix4(W);return y===null?[p.x,p.z]:[p.x,p.y,p.z]},c=(x,z,y)=>{const p=V3(x,y||0,z).applyMatrix4(BOM.g.matrixWorld);return y?[p.x,p.y,p.z]:[p.x,p.z]},pon=(H,n,A,Z)=>H.set(n,A,Z,L.v[n](A,Z,w,c));
 VAS.tubo(L.l);pon(HTU,'i',BOM.ent(),VAS.fuera());pon(HTU,'o',BOM.sale(),CAB_.ent());pon(HPL,'p',PLU.sal(),BOM.sal(BOM.plu));const N=BOM.red();HRE.set('N',...redA(N,L.n,L.v.N(N,null,w,c)));
 const Q=[[HRE,'N',.0032],[HTU,'o',.0042],[HTU,'i',.0042],[HPL,'p',.0019]],iT=inv4(W),iC=inv4(mul(BOM.W,BOM.F));peina(Q.map(([H,n,r])=>({c:H.c[n],r})),[{m:iT,a:[-.102,-.01,-.267],z:[.102,.0260,-.113],lado:1},{m:iC,a:[-BO.W/2,-.029,-BO.D],z:[BO.W/2,BO.H,.0026],lado:1}]).forEach((c,i)=>Q[i][0].pon(Q[i][1],c))}
function layout(){LK=cualL();const L=LAY[LK];TOR.position.set(L.t[0],0,L.t[1]);TOR.rotation.y=L.t[2];TOR.updateMatrixWorld(true);BOM.sit(L.c[0],L.c[1],L.c[2]);LAM.esc(L.g[2]);GLA.position.set(L.g[0],L.g[1],ZPA+(L.g[2]-1)*LAP);GLA.updateMatrixWorld(true);tiende()}
/* ================= lo que hace el alumno ================= */
const sig=()=>{mcSync();invalidate()},para=()=>{if(S.f===1){S.f=2;D.q=0}};
function setT(k){k=cl(Math.round(k),0,5);if(k===S.T)return;para();S.T=k;BOM.T.pon(k);lee();sig()}
function setD(d){d=cl(Math.round(d),5,60);if(d===S.d)return;para();S.d=d;BOM.D.pon(d);lee();sig()}
// empezar pone a cero el tiempo y la lluvia; lo que quedaba en la cazoleta, se queda
function marcha(){BOM.pulsa();if(!S.on){sig();return}if(S.f===1)para();else{S.f=1;S.s=0;S.n=0;S.k=1+.012*gau();if(!S.vel)S.vel=1}BOM.led(S.f===1);lee();sig()}
function setVel(v){S.vel=v;sig()}
// tecla de red: apagado, ni llueve ni se ve nada en la pantalla; al encenderlo, el tiempo y la lluvia están a cero
function setOn(v){v=v?1:0;if(S.on===v)return;S.on=v;S.f=S.s=S.n=0;D.q=0;BOM.R.pon(v);BOM.luz(v);BOM.led(0);lee();sig()}
const verLam=()=>{const a=KEYS.lam.dbl();zoomTo('lam',...a)};
/* ================= el tiempo ================= */
const HF=.1;let ac=0,CT=0,GI=0,PS=0,vuV=0;const rl=rnL(91),FI=AGU.map(()=>rl()),AZR=AGU.map(()=>[rl()-.5,rl()-.5]);
// agua que se ve. A más velocidad del tiempo, más gotas, hasta donde se pueden distinguir
const VGO=.0125,RGO=Math.cbrt(VGO*1e-6*3/(4*Math.PI)),yBo=e=>yEmb(Math.hypot(e.x,e.z)),FVE={0:0,1:1,10:4,60:8};let SO={go:0,ch:0,vu:0},AGT=0;
function agua(dt){const q=S.f===1?caudal():0,fv=FVE[S.vel]||0;if(!fv)return false;const R=q*fv/VGO/19;let mv=q>0;
 AGU.forEach(([x,z],i)=>{FI[i]+=R*dt*(1+.12*AZR[i][0]);let g=0;while(FI[i]>=1&&g<6){FI[i]-=1;g++;GOT.emite(x+.0004*AZR[i][1],LU.YF-RGO*1.6,z,RGO*(1+.10*(rl()-.5)),yBo,{re:rl()*dt,fin:()=>{SO.go++}})}if(FI[i]>=1)FI[i]%=1;GOT.cu(i,x,LU.YF,z,RGO*Math.cbrt(Math.max(.10,FI[i])))});
 // un vuelco: el agua cae de la cazoleta al desagüe y de ahí al vaso
 if(D.vu>vuV){const c=-S.l;SO.vu+=Math.min(3,D.vu-vuV);if(GOT.vivas<190){for(let i=0;i<9;i++)GOT.emite(c*.0470,LU.YT+LU.py-.0030,(rl()-.5)*.030,.0014+.0008*rl(),LU.YT+.0320,{vx:c*(.02+.10*rl()),vy:-.05,re:.05+.13*rl()});for(let i=0;i<13;i++)GOT.emite(c*.0470+(rl()-.5)*.002,LU.YT-.0405,(rl()-.5)*.003,.0015+.0007*rl(),LU.na,{vy:-.25,re:.20+.55*rl()*rl()+.02*i,fin:()=>{SO.ch++}})}vuV=D.vu;mv=true}
 if(GOT.paso(dt))mv=true;return mv}
function paso(dt){dt=Math.min(dt,.1);let mv=PAR.paso(dt),viv=false;const s=S;
 if(s.f===1&&s.vel){FQ+=-FQ*dt/2+.0035*gau()*Math.sqrt(dt);ac+=dt*s.vel;let n=0;while(ac>=HF&&n<200){fisica(HF);ac-=HF;n++;if(s.f!==1){ac=0;break}}if(n>=200)ac=0;viv=true;if(s.f!==1){BOM.led(0);mcSync()}}
 // balancín: tarda dos décimas en volcar
 {const a=PS,z=LU.TH*s.l;if(a!==z){const k=2*LU.TH*dt/.17;PS=Math.abs(z-a)<=k?z:a+Math.sign(z-a)*k;PLU.gira(PS);mv=true}}
 // las gotas se dibujan treinta veces por segundo: basta para verlas caer, y cuesta la mitad
 if(agua(dt)){AGT+=dt;if(AGT>.028){AGT=0;mv=true}else viv=true}
 if(AUGON){const q=D.q*1e-6,on=s.f===1;HIL.pon(0,LU.bo,LU.py-.0030+(PS===LU.TH*s.l?Math.sqrt(2*s.m*1e-6/.0386/1.733):0),0,on?Math.sqrt(q/(Math.PI*.75)):0);ABA.pon(s.l,LU.TH,PS===LU.TH*s.l?s.m:0)}else{HIL.visible=ABA.visible=false}
 // la bomba: lo que gira el rotor, el agua que avanza por los tubos
 // a cámara rápida no pasa de ocho décimas de vuelta por segundo: más deprisa, los rodillos parecerían girar al revés
 {const w=s.f===1&&s.vel?Math.min(.8,D.q/BOR.VR*(FVE[s.vel]||1)):0;if(w){GI+=dt*w*2*Math.PI;BOM.gira(GI);HTU.anda(dt*w*BOR.VR*1e-6/(Math.PI*TUI*TUI));viv=true}SO.w=w}
 if(tinta(dt))mv=true;
 if(BOM.paso(dt))mv=true;CT+=dt;if(CT>.12||s.vel>1){CT=0;if(lee())refresca()}return mv?true:viv?2:false}
const lee=()=>BOM.L.set(S.on?[TRE[S.T],S.d,mmss(S.s),lluvia()].join('|'):'off');
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[.02,.30],T:[.0,.42],P:[.02,.30]};
function applyState(){BOM.T.pon(S.T);BOM.D.pon(S.d);BOM.R.pon(S.on);BOM.luz(S.on);BOM.led(S.f===1);PS=LU.TH*S.l;PLU.gira(PS);vuV=D.vu;GOT.limpia();lee();mcSync()}
function reinicio(){S=null;S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.q>.98&&x.q<1.02))return;LAB={q:+x.q};S=Object.assign(nuevo(),{T:Math.round(f('T',0,5,3)),d:Math.round(f('d',5,60,30)),f:Math.round(f('f',0,2,0)),s:f('s',0,3600,0),m:f('m',0,3.999,1),l:s.l<0?-1:1,n:Math.round(f('n',0,1000,0)),k:f('k',.93,1.07,1),vel:[0,1,10,60].includes(s.vel)?s.vel:1,on:s.on===0?0:1});if(S.s>S.d*60)S.s=S.d*60}
const enT=(x,y,z)=>V3(x,y,z).applyMatrix4(TOR.matrixWorld),enC=(x,y,z)=>hacia(mul(BOM.W,BOM.F),x,y,z),yC=()=>BOM.g.rotation.y,yT=()=>TOR.rotation.y;
const vMan=()=>[enC(-.040,.075,0),.42,yC(),.14],KEYS={bom:{dbl:()=>[enC(0,.100,0),.58,yC(),.14]},plu:{dbl:()=>AUGON?[enT(0,.268,0),.44,yT()+.08,.40]:[enT(0,.300,0),.58,yT()+.10,.24]},cab:{dbl:()=>[enT(0,.530,0),.42,yT()+.2,.12]},cbz:{dbl:()=>[enC(BO.c[0]/1000,BO.c[1]/1000-.003,.018),.27,yC()+.10,.12]},vas:{dbl:()=>[enT(0,.090,0),.46,yT()-.1,.18]},bot:{tap:marcha,dbl:vMan,des:1},red:{tap:()=>setOn(!S.on),dbl:vMan,des:1},
 // la lámina, de frente; en apaisado, algo a la derecha de los botones y por debajo del panel
 lam:{dbl:()=>{const a=box.clientWidth/box.clientHeight,t=Math.tan(CAM.fov*Math.PI/360),k=LAM.k,ap=a>1,d=Math.max(.40*k/2/t/(ap?.86:1),.53*k/2/(t*a)),c=LAM.cen();if(ap)c.y+=.030*k;return [c,d,0,0]}}};
KEYS.par={tap(){PAR.toca();invalidate()},dbl:()=>[PAR.cen(),.78,0,.06]};tocaM(PAR.g,'par');
mandoK('mT',BOM.T,{get:()=>S.T,set:setT,p:1,r:1},vMan);mandoK('mD',BOM.D,{get:()=>S.d,set:setD,p:1,r:5},vMan);
tag(BOM.B,'bom');for(const q of[BOM.rotor,...BOM.rds,...BOM.jau])tag(q,'cbz');tag(BOM.K,'bot');tag(BOM.R.B,'red');BOM.R.z.userData.k='red';BOM.R.B.mov=false;for(const b of[PLU.S,PLU.S0,PLU.S1,PLU.A,PLU.E,PLU.P,PLU.N,PLU.K,PLU.B])tag(b,'plu');tag(CAB_.B,'cab');tag(LAM.B,'lam');tag(VAS.K,'vas');
{const z=new THREE.Mesh(new THREE.CylinderGeometry(LU.rv,LU.rv,LU.hv,20,1).translate(0,LU.hv/2,0),new THREE.MeshBasicMaterial({visible:false}));z.userData={k:'vas',pick:true,noFit:true,noFis:true};TOR.add(z)}
// y para tocar la cabeza de la bomba, una caja que no se ve
{const z=new THREE.Mesh(new THREE.BoxGeometry(.0880,.1000,.0400).translate(BO.c[0]/1000,BO.c[1]/1000-.0050,.0200),new THREE.MeshBasicMaterial({visible:false}));z.userData={k:'cbz',pick:true,noFit:true,noFis:true};z.applyMatrix4(BOM.F);BOM.g.add(z)}
const HLG={mT:[BOM.T.B],mD:[BOM.D.B]};
/* ================= interior del pluviómetro (vista añadida) ================= */
// Al cuerpo se le abre una ventana por delante: por ella se ven y se iluminan el embudo, el balancín y los desagües
function augSync(on){if(PLU.abre(on))BAKE.re=BAKE.want=BAKE.sucio=true;sig()}
// y el agua se tiñe de azul en todo el recorrido, también donde no se ve: por dentro del tubo de acero y del codo del cabezal
function tinta(dt){const u=TIN.uAz,z=AUGON?1:0;if(u.value===z)return false;u.value=z>u.value?Math.min(1,u.value+dt*3):Math.max(0,u.value-dt*4);tine(VAS.W,u.value);tine(CAB_.W,u.value,2);VAS.och.visible=CAB_.och.visible=u.value>0;return true}
/* ================= panel ================= */
mcSl(()=>({l:()=>'Retorno <i>T</i>',n:'Periodo de retorno',a:0,b:5,s:1,f:1,g:()=>S.T,w:setT,hl:'mT'}));
mcSl(()=>({l:()=>'Duración <i>t</i>',n:'Duración del episodio',a:5,b:60,s:1,f:1,g:()=>S.d,w:setD,hl:'mD'}));
mcTabs([[0,'Pausa'],[1,'×1'],[10,'×10'],[60,'×60']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IC={go:'<svg width="12" height="13" viewBox="0 0 12 13" aria-hidden="true"><path d="M2.500 1.500 L10.500 6.500 L2.500 11.500 Z" fill="currentColor"/></svg>',st:'<svg width="12" height="13" viewBox="0 0 12 13" aria-hidden="true"><rect x="2" y="2.500" width="8" height="8" rx="1" fill="currentColor"/></svg>',la:'<svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M1.500 1 V11.500 H14" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 2 C4.600 6.500 7.500 8.600 13 9.200" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>'};
mcActs([{go:true,h:()=>S.f===1?IC.st+'<span>Parar</span>':IC.go+'<span>Empezar</span>',on:marcha},{h:()=>IC.la+'<span>Lámina</span>',on:verLam}]);
S=initState();
new ResizeObserver(()=>{if(box.clientWidth>50&&cualL()!==LK&&typeof BAKE!=='undefined'&&BAKE.done){relayout();if(!touched)camReset()}}).observe(box);
viste(PAR,{p:()=>[.54,.47],k:[1,1],r:[.16,.12],li:()=>altosM(.14)});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,PAR,BO,TIN,setOn,vMan,LM,LV,LU,GOT,reini:reinicio,layout,D,LAY,LABF:()=>LAB,fisica,setT,setD,marcha,setVel,verLam,paso,lee,inten,caudal,TOR,PLU,VAS,CAB_,BOM,LAM,GLA,HTU,HPL,HRE,HIL,ABA,VW,iIDF,TRE,SO:()=>SO,PS:()=>PS,avanza(t){for(let i=0;i<t/HF&&S.f===1;i++)fisica(HF)}};
// el doble clic acerca la vista también al paraguas, que además responde a un toque (motor/core.js, KEYS[k].dcl)
dclPon({par:1});
