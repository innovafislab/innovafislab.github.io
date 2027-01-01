/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: calibración de los aparatos, coeficiente de Hall de la hoja y punto en el que el potenciómetro de la placa compensa
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {gI:u(.004),gT:u(.012),gU:u(.008),RH:4.2e-11*u(.02),p0:(rnd()-.5)*.6,f:rnd()*6}}
let LAB=newLab();const SESV=1;
// al abrir, todo encendido y con corriente en la placa y en las bobinas. i: límite de corriente de la fuente de la placa; v: su tensión; b, w: lo mismo, de la fuente de las bobinas; on: esa fuente, encendida; p: potenciómetro de la placa, de −1 a 1; mo, ze, ga, tc: mandos del amplificador; di, du: selectores de los polímetros; x: histéresis del núcleo, de −1 a 1
const initState=()=>({i:10,v:6,b:3.5,w:15,on:1,p:null,mo:1,ze:0,ga:5,tc:2,di:'DCA10',du:'DCV2',x:1});let S=initState();
const D={Ib:3.5,b0:0,t0:-1e9,u0:0,tu:-1e9};
/* ================= física ================= */
const RPL=.074,RCO=1.75; // la placa, el amperímetro y sus cables; las dos bobinas y los suyos (ohmios)
const KB=.0720,BR=.0015,EZ=25e-6,KP=1.2e-6,KT=5e-10,TCS=[.05,.1,.3,1,3]; // KB: campo por amperio en el entrehierro (T/A); BR: campo remanente (T); EZ: grueso de la hoja (m); KP: lo que añade el potenciómetro (V por amperio y vuelta completa); KT: tensión térmica (V/A²)
const Ip=()=>SRP.sinRed?0:Math.min(S.i,S.v/RPL),Ibf=()=>S.on?Math.min(S.b,S.w/RCO):0;
// la corriente de las bobinas ha cambiado: el hierro va detrás, con un poco de histéresis
function actua(){const I=Ibf(),d=I-D.Ib;if(!d)return;const s=Math.sign(d);S.x=s+(S.x-s)*Math.exp(-Math.abs(d)/.8);D.Ib=I}
const Bent=()=>KB*D.Ib-BR*S.x,Bya=()=>{const b=Bent();return b+(D.b0-b)*Math.exp(-(performance.now()-D.t0)/190)};
// tensión entre los dos contactos de los bordes: la de Hall, la que queda por no estar uno justo enfrente del otro y la térmica
const Uh=B=>{const I=Ip();return LAB.RH*B*I/EZ+KP*I*(S.p-LAB.p0)+KT*I*(I-10)},GA=()=>Math.pow(10,S.ga);
const Usal=()=>AMP.sinRed?0:cl(S.mo?GA()*Uh(Bent())+S.ze*1e-3:.004,-10.6,10.6),Uya=()=>{const u=Usal();return u+(D.u0-u)*Math.exp(-(performance.now()-D.tu)/1000/Math.max(.19,TCS[S.tc]))};
const desde=()=>{D.b0=Bya();D.u0=Uya();D.t0=D.tu=performance.now()},quieta=()=>{D.t0=D.tu=-1e9};
/* ================= mover cosas ================= */
let tS=0;const sigue=()=>{clearTimeout(tS);let n=0;const f=()=>{mide();if(++n<9)tS=setTimeout(f,170)};tS=setTimeout(f,60)},sig=()=>{actua();mcSync();sigue();invalidate()};
function setI(v){v=cl(v,0,10);if(v===S.i)return;desde();S.i=v;SRP.A.pon(v);sig()}
function setV(v){v=cl(v,0,30);if(v===S.v)return;desde();S.v=v;SRP.V.pon(v);sig()}
function setB(v){v=cl(v,0,5);if(v===S.b)return;desde();S.b=v;SRB.A.pon(v);sig()}
function setW(v){v=cl(v,0,18);if(v===S.w)return;desde();S.w=v;SRB.V.pon(v);sig()}
// el interruptor de la fuente de las bobinas está detrás. mu: ya ha sonado
function setOn(v,mu){v=v?1:0;if(v===S.on)return;desde();S.on=v;SRB.led(v);vivPon(SRB.B,'red',v);if(!mu)SON.bascula(SRB.g.position);sig()}SRB.B.enc=v=>setOn(v,1);SRP.alRed=()=>{desde();sig()};AMP.alRed=()=>{desde();sig()};
function setP(v){v=cl(v,-1,1);if(v===S.p)return;desde();S.p=v;PLA.P.pon(v);sig()}
function setMo(v){v=v?1:0;if(v===S.mo)return;desde();S.mo=v;AMP.modo(v);SON.muesca(AMP.g.position,1);sig()}
function setZe(v){v=cl(v,-20,20);if(v===S.ze)return;desde();S.ze=v;AMP.Z.pon(v);sig()}
function setGa(v){v=cl(Math.round(v),0,5);if(v===S.ga)return;desde();S.ga=v;AMP.A.pon(v);SON.muesca(AMP.g.position,1);sig()}
function setTc(v){v=cl(Math.round(v),0,4);if(v===S.tc)return;desde();S.tc=v;AMP.T.pon(v);SON.muesca(AMP.g.position,1);sig()}
function setDi(id){if(id===S.di)return;S.di=id;MIP.set(id);SON.dial(MIP.g.position);sig()}
function setDu(id){if(id===S.du)return;S.du=id;MUV.set(id);SON.dial(MUV.g.position);sig()}
let tBo=0;const boton=()=>{AMP.pulsa(1);SON.boton(AMP.g.position,.9);clearTimeout(tBo);tBo=setTimeout(()=>{AMP.pulsa(0);invalidate()},160);invalidate()};
/* ================= disposición y cables ================= */
//@@FILE esq.js
// sitio de cada aparato: [x, z, giro, altura]; ho: los sitios de la hoja, con su tamaño (hojaA, emo_esq.js; en un móvil estrecho no cabe entre los aparatos: espera delante, y la enseña «Ver el esquema»); nu: el electroimán, con la placa y el soporte
const Y20=F2.y+F2.H-.0016,Y5=.0030+FF.H-.0016,YB=BAN.y; // altura de la tapa de cada fuente y de la plataforma
const LAY={S:{nu:[.020,.075,-.37],srp:[-.432,-.252,.03,YB],te:[-.137,-.285,.02,YB+.0004],srb:[.190,-.252,-.02,YB],amp:[.435,-.252,-.03,YB],mi:[-.268,.200,.06],mu:[.305,.200,-.06],ho:[[-.080,.200,.008,.88,'p']]},
 T:{nu:[.000,.130,-.37],srp:[-.195,-.255,.03,YB],srb:[.220,-.255,-.03,YB],te:[-.210,-.311,.03,YB+Y20+.0004],amp:[.220,-.277,-.03,YB+Y5],mi:[-.245,.250,.08],mu:[.255,.255,-.08],ho:[[0,.440,0,.60],[-.320,-.125,.05,.44]]}};
let LK='';const pzs=()=>[['srp',SRP],['srb',SRB],['amp',AMP],['te',TES],['mi',MIP],['mu',MUV]];
const K=k=>({P1:()=>[SRP.sal(SRP.cl.p),MIP.sal(MIP.cl['10A'])],P2:()=>[MIP.sal(MIP.cl.COM),PLA.sal(PLA.cl.ic)],P3:()=>[PLA.sal(PLA.cl.il),SRP.sal(SRP.cl.n)],C1:()=>[SRB.sal(SRB.cl.p),COB.sal(COB.cl.d2)],C2:()=>[COB.sal(COB.cl.d0),COB.sal(COB.cl.i0)],C3:()=>[COB.sal(COB.cl.i2),SRB.sal(SRB.cl.n)],H1:()=>[PLA.sal(PLA.cl.hr),AMP.sal(AMP.cl.ia)],H2:()=>[PLA.sal(PLA.cl.hb),AMP.sal(AMP.cl.ib)],U1:()=>[AMP.sal(AMP.cl.oa),MUV.sal(MUV.cl.V)],U2:()=>[AMP.sal(AMP.cl.ob),MUV.sal(MUV.cl.COM)]})[k]();
const enB=(x,z,y)=>{const p=hacia(IMA.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,y,p.z]};
// por dónde va cada cable: [x, z], tendido en la mesa; [x, y, z], en el aire o encima de otro aparato
const VIA={S:{P1:()=>[[-.456,.140,-.200],[-.466,.095,-.186],[-.468,.045,-.176],[-.460,-.142],[-.438,-.080],[-.414,-.005],[-.396,.075],[-.384,.155],[-.366,.218],[-.336,.245]],P2:()=>[[-.226,.244],[-.176,.272],[-.113,.278],[-.073,.256],[-.048,.034,.226]],P3:()=>[[.010,.122,-.055],[-.036,.078,-.078],[-.093,.030,-.092],[-.157,-.101],[-.220,-.124],[-.300,-.136],[-.362,-.146],[-.400,.030,-.170],[-.418,.085,-.186]],
  C1:()=>[[.148,.110,-.192],[.166,.052,-.178],[.190,-.140],[.217,-.073],[.235,.002],[.226,.055]],C2:()=>[[.192,.106],[.185,.147],[.139,.193],[.044,.205],[-.038,.175],[-.105,.139],[-.149,.115],[-.166,.082]],C3:()=>[[-.151,.027],[-.166,-.001],[-.160,-.047],[-.124,-.093],[-.061,-.122],[.010,-.126],[.048,-.124],[.078,-.124],[.108,-.130],[.128,-.146],[.137,.036,-.174],[.139,.092,-.190]],
  H1:()=>[[.100,.158,-.036],[.126,.124,-.081],[.148,.092,-.134],[.210,.074,-.162],[.280,.080,-.178],[.340,.108,-.190]],H2:()=>[[.100,.086,-.041],[.126,.066,-.081],[.149,.050,-.130],[.212,.042,-.156],[.286,.052,-.172],[.352,.086,-.184]],U1:()=>[[.504,.100,-.190],[.508,.045,-.178],[.504,-.142],[.486,-.060],[.460,.034],[.438,.110],[.424,.165],[.402,.206],[.370,.224]],U2:()=>[[.532,.100,-.190],[.538,.045,-.176],[.534,-.138],[.516,-.056],[.490,.044],[.466,.126],[.450,.190],[.422,.234],[.382,.250],[.342,.244]]},
 T:{P1:()=>[[-.214,.140,-.200],[-.224,.095,-.186],[-.228,.045,-.176],[-.232,-.140],[-.246,-.066],[-.284,.020],[-.314,.096],[-.330,.176],[-.324,.258],[-.300,.290]],P2:()=>[[-.202,.300],[-.153,.332],[-.102,.335],[-.065,.318],[-.051,.034,.290]],P3:()=>[[-.008,.124,.000],[-.049,.084,-.025],[-.100,.040,-.046],[-.150,.010,-.067],[-.168,-.106],[-.177,-.142],[-.181,.040,-.176],[-.185,.092,-.188]],
  C1:()=>[[.180,.108,-.194],[.188,.050,-.180],[.198,-.142],[.208,-.060],[.215,.025],[.213,.090],[.203,.122]],C2:()=>[[.172,.161],[.165,.202],[.119,.248],[.024,.260],[-.058,.230],[-.125,.194],[-.169,.170],[-.186,.137]],C3:()=>[[-.171,.082],[-.186,.054],[-.180,.008],[-.143,-.037],[-.081,-.064],[-.010,-.070],[.026,-.069],[.056,-.069],[.088,-.076],[.118,-.100],[.142,-.142],[.152,.036,-.178],[.156,.092,-.190]],
  H1:()=>[[.082,.160,.014],[.092,.166,-.040],[.082,.186,-.120],[.094,.226,-.178],[.102,.270,-.214],[.122,.301,-.232]],H2:()=>[[.082,.092,.014],[.092,.108,-.047],[.088,.146,-.124],[.102,.196,-.180],[.112,.240,-.212],[.134,.270,-.226],[.164,.281,-.231]],
  U1:()=>[[.290,.268,-.216],[.322,.222,-.200],[.343,.160,-.195],[.351,.090,-.188],[.354,.036,-.176],[.354,-.140],[.356,-.040],[.358,.060],[.358,.160],[.350,.240],[.330,.288],[.310,.300]],U2:()=>[[.318,.275,-.214],[.350,.226,-.198],[.369,.160,-.193],[.377,.090,-.186],[.380,.036,-.174],[.380,-.136],[.382,-.034],[.384,.070],[.384,.180],[.374,.272],[.344,.322],[.300,.336],[.278,.312]]}};
function cable(k){const v=VIA[LK][k];HZ.set(k,...K(k),v&&v(),{k:.014})}
// el de la sonda sube desde el mango y cae hasta su aparato
const VIS={S:()=>[[-.003,.348,.091],[-.023,.336,.061],[-.039,.290,.021],[-.060,.214,-.029],[-.115,.150,-.070],[-.174,.116,-.116],[-.192,.122,-.178]],T:()=>[[-.004,.350,.120],[-.010,.356,.066],[-.014,.347,-.010],[-.026,.335,-.098],[-.038,.337,-.178],[-.060,.353,-.234],[-.098,.3574,-.257],[-.132,.362,-.2585],[-.160,.361,-.2585],[-.192,.3576,-.258],[-.228,.359,-.252],[-.258,.377,-.232],[-.264,.402,-.216]]};
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const o of[IMA,COB,SOP])o.sit(...L.nu);PLA.sit(L.nu[0],L.nu[1],L.nu[2],HA.yp);MIP.tumba(TALL);MUV.tumba(TALL);for(const [k,o] of pzs())o.sit(...L[k]);hojaA(L.ho);for(const k in HZ.r)cable(k);
 HS.set('S1',SOP.cab(),TES.son(),VIS[LK]&&VIS[LK](),{k:.018,r:.0024});
 // los de la red, a las tomas de detrás de la plataforma. ba: de la salida de un aparato a la tapa y, por ella, a la clavija k; v: por dónde pasa antes
 {const o={k2:.006,s:.010,R:.022},y=YB+.0034,ba=(n,A,k,v)=>{const e=BAN.red[k].p,z=e.z+.049;HR.set(n,A,BAN.red[k],[...(v||[[A.p.x,A.p.y-.012,A.p.z-.018],[A.p.x+(e.x-A.p.x)*.25,(A.p.y+y)/2,(A.p.z+z)/2-.006]]),...BAN.cae(k)],o)};
  const e=TES.ali();
  if(LK==='S'){const x=hacia(TES.W,.0980,0,0).x;ba('M1',SRP.red(),1);ba('M2',SRB.red(),3);ba('M3',AMP.red(),2);ba('M4',e,0,[[e.p.x+.004,y+.010,e.p.z+.012],[x-.006,y+.0008,e.p.z+.004],[x+.006,y,-.310],[x-.004,y,-.390],[x-.060,y,-.470],[-.215,y,-.545]])}
  // en vertical, el teslámetro y el amplificador van encima de las fuentes: sus cables bajan por detrás de ellas
  else{const a=AMP.red(),t=YB+Y20+.0034,x=hacia(TES.W,.0980,0,0).x,z=e.p.z,zf=SRP.g.position.z-F2.D-.018,zb=SRB.g.position.z-FF.D-.018;ba('M1',SRP.red(),0);ba('M2',SRB.red(),2);
   ba('M3',a,3,[[a.p.x+.002,a.p.y-.020,a.p.z-.030],[a.p.x+.006,YB+Y5-.040,zb-.010],[a.p.x+.016,YB+.060,zb-.018],[a.p.x+.040,y,zb-.036]]);
   ba('M4',e,1,[[e.p.x+.006,t+.0060,z+.007],[x-.010,t+.0022,z+.004],[x,t+.0008,z-.028],[x,t,z-.110],[x-.002,t-.004,zf+.004],[x-.006,YB+.120,zf-.012],[x-.030,YB+.030,zf-.022],[x-.080,y,zf-.036],[-.250,y,-.565]])}}
 COR.pon();hojaC();
 for(const [k,o] of[['mi',MIP],['mu',MUV]]){const [x,z,g]=L[k],q=RT[k],p=hacia(MX(x,0,z,0,g),k==='mu'?-.0140:0,0,k==='mu'?.0300:.0250);q.position.set(p.x,.0003,p.z);q.rotation.y=g;q.updateMatrixWorld(true);}}
/* ================= vistas ================= */
const VW={S:[.02,.44],T:[.0,.60],P:[.0,.52]};
function pMed(){if(S.p===null)S.p=LAB.p0+(Math.sin(LAB.f*7)<0?-1:1)*(.026+.022*(LAB.f/6))}
function applyState(){pMed();D.Ib=Ibf();SRP.V.pon(S.v);SRP.A.pon(S.i);SRB.V.pon(S.w);SRB.A.pon(S.b);SRB.led(S.on);vivPon(SRB.B,'red',S.on,1);PLA.P.pon(S.p);AMP.modo(S.mo);AMP.Z.pon(S.ze);AMP.A.pon(S.ga);AMP.T.pon(S.tc);MIP.set(S.di);MUV.set(S.du);quieta();TES.ya();mide();SRP.ya();esquema(0,1);invalidate()}
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
// lo que se cuela en la entrada del amplificador: ruido, menor cuanto más lento responde, y una deriva lenta
const deriva=()=>{const t=performance.now()/1000;return 1.6e-8*Math.sin(t/37+LAB.f)+1.4e-8*Math.sin(t/83+2.1*LAB.f)},ruido=()=>gauss()*1.7e-8*Math.sqrt(.3/Math.max(.1,TCS[S.tc]));
function mide(){const I=Ip(),lp=!SRP.sinRed&&S.v/RPL>S.i+1e-9,p=podP(MIP.pos),q=podP(MUV.pos),no=f=>f==='OHM'||f==='CAP',e=S.mo?1:5;
 const a=MIP.lee(no(p.fn)?null:p.id==='DCA10'?I*LAB.gI*(1+gauss()*.0003):0),b=MUV.lee(no(q.fn)?null:q.fn==='DCV'?(Uya()+(AMP.sinRed?0:GA()*e*(ruido()+deriva())))*LAB.gU:0),c=TES.lee(Bya()*LAB.gT+gauss()*3e-5);
 SRP.lim(lp);SRP.lvo(!lp&&!SRP.sinRed);SRB.lim(S.on&&S.w/RCO>S.b+1e-9);if(SRP.marca(I,SRP.sinRed?0:I*RPL+(lp?0:Math.max(0,S.v-I*RPL))))invalidate();if(a||b||c)refresca();return a||b||c}
setInterval(()=>{if(!document.hidden)mide()},650); // solo cambian las pantallas: se rehace su trozo de imagen, no la escena
function paso(dt){let mv=SRP.paso(dt);if(AUGON||FLU.visible)mv=augPaso(dt)||mv;return mv}
/* ================= lo que no se ve ================= */
function augPaso(dt){const on=AUGON,I=Ip()/10;FLU.visible=CAH.visible=on;if(!on){COR.anda(false,0);COJ.anda(false,0);return true}for(const k of CIP)COR.set(k,I);for(const k of CIB)COR.set(k,D.Ib/4);for(const k of HJN)COJ.set(k,I);const a=COR.anda(true,dt),b=COJ.anda(true,dt);
 const B=Math.max(0,Bya())/.30,k=Math.sqrt(Math.min(1,B));for(const l of LFL)l.m.opacity=.92*k;FLB.material.opacity=k;const n=LAB.RH*Math.max(0,Bya())*Ip()/EZ/7e-7;for(const c of CAS)c.n(n);LTI.visible=I>.02;return a||b||Math.abs(Bya()-Bent())>1e-4}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(['gI','gT','gU'].every(k=>n(x[k],.98,1.02))&&n(x.RH,4e-11,4.4e-11)&&n(x.p0,-.5,.5)&&n(x.f,0,6)))return;LAB={gI:x.gI,gT:x.gT,gU:x.gU,RH:x.RH,p0:x.p0,f:x.f};
 const r=(k,a,b,d)=>Math.round(f(k,a,b,d));S={i:f('i',0,10,10),v:f('v',0,30,6),b:f('b',0,5,3.5),w:f('w',0,18,15),on:r('on',0,1,1),p:n(s.p,-1,1)?s.p:null,mo:r('mo',0,1,1),ze:f('ze',-20,20,0),ga:r('ga',0,5,5),tc:r('tc',0,4,2),di:podP(s.di)?s.di:'DCA10',du:podP(s.du)?s.du:'DCV2',x:f('x',-1,1,1)}}
/* ================= piezas que se manejan ================= */
const KEYS={ho:{dbl:hojaV},ima:{dbl:()=>[hacia(IMA.W,.010,.130,0),TALL?.46:.40,IMA.g.rotation.y+.62,.50]},pla:{dbl:()=>[hacia(IMA.W,0,.135,.010),.30,IMA.g.rotation.y+.95,.40]},sop:{dbl:()=>KEYS.pla.dbl()},te:{dbl:()=>ladea(TES.vista(),-.34)},srp:{dbl:()=>ladea(SRP.vista(),.18,TALL?.43:.25)},srb:{dbl:()=>ladea(SRB.vista?SRB.vista():[SRB.cen(),.5,0,.2],TALL?0:-.18)},amp:{dbl:()=>AMP.vista()},abo:{tap:boton,dbl:()=>AMP.vista()}};
tag(HOJA.B,'ho');tag(IMA.B,'ima');tag(COB.B,'ima');tag(PLA.B,'pla');tag(SOP.B,'sop');tag(SOP.N,'sop');tag(TES.B,'te');tag(SRP.B,'srp');tag(SRB.B,'srb');tag(AMP.B,'amp');tag(AMP.P,'abo');polK(MIP,setDi);polK(MUV,setDu);
mandoK('pV',SRP.V,{get:()=>S.v,set:setV,p:.2,r:1},KEYS.srp.dbl);mandoK('pA',SRP.A,{get:()=>S.i,set:setI,p:.1,r:1},KEYS.srp.dbl);
mandoK('bV',SRB.V,{get:()=>S.w,set:setW,p:.1,r:1},KEYS.srb.dbl);mandoK('bA',SRB.A,{get:()=>S.b,set:setB,p:.05,r:.5},KEYS.srb.dbl);
for(const [k,m,g,s,p] of[['aM',AMP.M,()=>S.mo,setMo,1],['aZ',AMP.Z,()=>S.ze,setZe,.2],['aA',AMP.A,()=>S.ga,setGa,1],['aT',AMP.T,()=>S.tc,setTc,1]])mandoK(k,m,{get:g,set:s,p,r:1},KEYS.amp.dbl);
mandoK('po',PLA.P,{get:()=>S.p,set:setP,p:.002,r:.1},KEYS.pla.dbl);
const HLG={I:[SRP.A.B],B:[SRB.A.B],P:[PLA.P.B]};
/* ================= lectura ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','Lo que marcan los tres aparatos de medida',{cls:'lect fix lcds'});PIN.el.append(repite(fig('Hoja, <i>I</i>',MIP.L.dom()),MIP.L),repite(fig('Campo <i>B</i> (mT)',TES.L.dom()),TES.L),repite(fig('Amplificador, <i>U</i>',MUV.L.dom()),MUV.L));
ventanitas(PIN,{port:['vfi','viz','vsd','vde'],movil:['vsi','vfi','viz','vsd'],tumb:['vfi','vsi','viz','vsd']});hojaFit(()=>LAY[LK].ho);
DESK.more=()=>{const L=[];if(!TALL)for(const x of[TBL.x0+.010,TBL.x1-.010])for(const [y,z] of[[.02,BAN.f],[BAN.y,BAN.f-.01]])L.push(V3(x,y,z));for(const [q,w] of[[RT.mi,.115],[RT.mu,.130]])if(q.visible)for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.42,0,.0130));return L};
/* ================= panel ================= */
mcSl(()=>({l:()=>'<span class="pq">Corriente hoja</span><span class="gq">Hoja</span>',n:'Corriente de la hoja',a:0,b:10,s:.05,f:.5,g:()=>S.i,w:setI,hl:'I'}));
mcSl(()=>({l:()=>'<span class="pq">Corriente bobinas</span><span class="gq">Bobinas</span>',n:'Corriente de las bobinas',a:0,b:5,s:.01,f:.05,g:()=>S.b,w:setB,hl:'B'}));
mcSl(()=>({l:()=>'Comp<span class="pq">ensación</span><span class="gq">.</span>',n:'Potenciómetro de compensación',a:-1,b:1,s:.0005,f:.001,g:()=>S.p,w:setP,hl:'P'}));
mcActs([{go:true,h:()=>S.on?'Quitar campo':'Poner campo',on(){setOn(!S.on)}},{h:()=>zb&&zb.key==='ho'?'Volver al montaje':'Ver el esquema',on(){zoomTo('ho',...hojaV());mcSync()}}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJA,IMA,COB,PLA,SOP,SRP,SRB,AMP,TES,MIP,MUV,HZ,HR,HS,COR,COJ,D,Ip,Ibf,Bent,Bya,Uh,Usal,Uya,quieta,actua,setI,setV,setB,setW,setOn,setP,setMo,setZe,setGa,setTc,setDi,setDu,boton,cable,VIA,LAY,layout,mide,salta(){actua();quieta();TES.ya();mide();SRP.ya();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
