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
const Ip=()=>Math.min(S.i,S.v/RPL),Ibf=()=>S.on?Math.min(S.b,S.w/RCO):0;
// la corriente de las bobinas ha cambiado: el hierro va detrás, con un poco de histéresis
function actua(){const I=Ibf(),d=I-D.Ib;if(!d)return;const s=Math.sign(d);S.x=s+(S.x-s)*Math.exp(-Math.abs(d)/.8);D.Ib=I}
const Bent=()=>KB*D.Ib-BR*S.x,Bya=()=>{const b=Bent();return b+(D.b0-b)*Math.exp(-(performance.now()-D.t0)/190)};
// tensión entre los dos contactos de los bordes: la de Hall, la que queda por no estar uno justo enfrente del otro y la térmica
const Uh=B=>{const I=Ip();return LAB.RH*B*I/EZ+KP*I*(S.p-LAB.p0)+KT*I*(I-10)},GA=()=>Math.pow(10,S.ga);
const Usal=()=>cl(S.mo?GA()*Uh(Bent())+S.ze*1e-3:.004,-10.6,10.6),Uya=()=>{const u=Usal();return u+(D.u0-u)*Math.exp(-(performance.now()-D.tu)/1000/Math.max(.19,TCS[S.tc]))};
const desde=()=>{D.b0=Bya();D.u0=Uya();D.t0=D.tu=performance.now()},quieta=()=>{D.t0=D.tu=-1e9};
/* ================= mover cosas ================= */
let tS=0;const sigue=()=>{clearTimeout(tS);let n=0;const f=()=>{mide();if(++n<9)tS=setTimeout(f,170)};tS=setTimeout(f,60)},sig=()=>{actua();mcSync();zumba();sigue();invalidate()};
let gT=0;const girM=(p,v=1,f=1500)=>{const t=performance.now();if(t-gT<45)return;gT=t;SON.roce({f:[['bandpass',f+f/3*Math.random(),2.4]],v:.030*v,a:.004,d:.026,p})};
SON.capa('srp',{osc:[[100,1],[200,.40],[300,.14]],g:.0060,p:()=>SRP.g.position});SON.capa('srb',{osc:[[100,1],[200,.35],[300,.12]],g:.0045,p:()=>SRB.g.position});const zumba=()=>{SON.pon('srp',.55+.45*Ip()/10);SON.pon('srb',S.on?.6+.4*D.Ib/5:0)};SON.alAbrir(()=>setTimeout(zumba,120));
function setI(v){v=cl(v,0,10);if(v===S.i)return;desde();S.i=v;SRP.A.pon(v);girM(SRP.g.position);sig()}
function setV(v){v=cl(v,0,30);if(v===S.v)return;desde();S.v=v;SRP.V.pon(v);girM(SRP.g.position);sig()}
function setB(v){v=cl(v,0,5);if(v===S.b)return;desde();S.b=v;SRB.A.pon(v);girM(SRB.g.position);sig()}
function setW(v){v=cl(v,0,18);if(v===S.w)return;desde();S.w=v;SRB.V.pon(v);girM(SRB.g.position);sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;desde();S.on=v;SRB.led(v);SON.boton(SRB.g.position,1.1);if(v)SON.golpe([[118,.10,.06],[236,.05,.04]],.8,IMA.g.position,.03);sig()}
function setP(v){v=cl(v,-1,1);if(v===S.p)return;desde();S.p=v;PLA.P.pon(v);girM(IMA.g.position,.8,2300);sig()}
function setMo(v){v=v?1:0;if(v===S.mo)return;desde();S.mo=v;AMP.modo(v);SON.muesca(AMP.g.position,1);sig()}
function setZe(v){v=cl(v,-20,20);if(v===S.ze)return;desde();S.ze=v;AMP.Z.pon(v);girM(AMP.g.position,.8,1900);sig()}
function setGa(v){v=cl(Math.round(v),0,5);if(v===S.ga)return;desde();S.ga=v;AMP.A.pon(v);SON.muesca(AMP.g.position,1);sig()}
function setTc(v){v=cl(Math.round(v),0,4);if(v===S.tc)return;desde();S.tc=v;AMP.T.pon(v);SON.muesca(AMP.g.position,1);sig()}
function setDi(id){if(id===S.di)return;S.di=id;MIP.set(id);SON.muesca(MIP.g.position,1,.8);sig()}
function setDu(id){if(id===S.du)return;S.du=id;MUV.set(id);SON.muesca(MUV.g.position,1,.8);sig()}
let tBo=0;const boton=()=>{AMP.pulsa(1);SON.boton(AMP.g.position,.9);clearTimeout(tBo);tBo=setTimeout(()=>{AMP.pulsa(0);invalidate()},160);invalidate()};
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro, altura]; nu: el electroimán, con la placa y el soporte
const Y20=F2.y+F2.H-.0016,Y5=.0030+FF.H-.0016; // altura de la tapa de cada fuente
const LAY={S:{nu:[0,.150,-.50],srp:[-.215,-.150,0],srb:[.2025,-.150,0],te:[-.230,-.206,0,Y20+.0004],amp:[.2025,-.172,0,Y5],mi:[-.240,.225,.08],mu:[.245,.240,-.08]},
 T:{nu:[-.110,.070,-.75],srp:[0,-.200,0],te:[-.100,-.256,0,Y20+.0004],amp:[.091,-.222,0,Y20],srb:[.1345,.300,0],mi:[-.100,.394,0],mu:[.135,.268,0,Y5]}};
let LK='';const pzs=()=>[['srp',SRP],['srb',SRB],['amp',AMP],['te',TES],['mi',MIP],['mu',MUV]];
const K=k=>({P1:()=>[SRP.sal(SRP.cl.p),MIP.sal(MIP.cl['10A'])],P2:()=>[MIP.sal(MIP.cl.COM),PLA.sal(PLA.cl.ic)],P3:()=>[PLA.sal(PLA.cl.il),SRP.sal(SRP.cl.n)],C1:()=>[SRB.sal(SRB.cl.p),COB.sal(COB.cl.d2)],C2:()=>[COB.sal(COB.cl.d0),COB.sal(COB.cl.i0)],C3:()=>[COB.sal(COB.cl.i2),SRB.sal(SRB.cl.n)],H1:()=>[PLA.sal(PLA.cl.hr),AMP.sal(AMP.cl.ia)],H2:()=>[PLA.sal(PLA.cl.hb),AMP.sal(AMP.cl.ib)],U1:()=>[AMP.sal(AMP.cl.oa),MUV.sal(MUV.cl.V)],U2:()=>[AMP.sal(AMP.cl.ob),MUV.sal(MUV.cl.COM)]})[k]();
const enB=(x,z,y)=>{const p=hacia(IMA.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,y,p.z]};
// por dónde va cada cable: [x, z], tendido en la mesa; [x, y, z], en el aire o encima de otro aparato
const VIA={S:{P1:()=>[[-.256,-.090],[-.318,-.030],[-.358,.060],[-.372,.160],[-.356,.238],[-.312,.266]],P2:()=>[[-.186,.276],[-.136,.292],[-.090,.280]],P3:()=>[[.012,.116,-.014],[-.022,.040,-.056],[-.066,-.080],[-.130,-.092],[-.184,-.092]],
  C1:()=>[[.150,-.070],[.176,.010],[.194,.095],[.198,.165],[.188,.222],[.160,.242]],C2:()=>[[.156,.252],[.132,.276],[.080,.266],[.024,.240],[-.084,.182],[-.136,.152],[-.164,.116]],C3:()=>[[-.178,.076],[-.204,.030],[-.186,-.026],[-.124,-.054],[-.040,-.058],[.030,-.054],[.084,-.048],[.122,-.050],[.136,-.078]],
  H1:()=>[[.088,.164,.044],[.102,.166,0],[.106,.176,-.070]],H2:()=>[[.080,.098,.046],[.094,.112,.006],[.096,.148,-.060],[.112,.176,-.112]],U1:()=>[[.330,.166,-.112],[.350,.080,-.084],[.350,-.020],[.348,.090],[.348,.176],[.336,.236],[.306,.262]],U2:()=>[[.336,.160,-.104],[.364,.070,-.070],[.374,.004],[.376,.100],[.376,.200],[.360,.272],[.316,.312],[.264,.300]]},
 T:{P1:()=>[[-.046,-.148],[-.104,-.150],[-.166,-.134],[-.204,-.086],[-.213,-.030],[-.214,.030],[-.210,.100],[-.202,.180],[-.196,.262],[-.190,.344],[-.168,.392]],P2:()=>[[-.066,.428],[-.106,.452],[-.160,.448],[-.206,.414],[-.226,.340],[-.220,.258]],P3:()=>[[-.056,.120,-.068],[-.046,.055,-.112],[-.016,.006,-.142]],
  C1:()=>[[.044,.348],[.010,.334],[-.002,.290],[.004,.232]],C2:()=>[[.008,.198],[-.016,.211],[-.060,.194],[-.112,.167],[-.160,.131],[-.212,.0072,.076],[-.246,.030],[-.254,-.024]],C3:()=>[[-.238,.030,-.064],[-.208,.0110,-.058],[-.160,-.044],[-.100,-.038],[-.052,-.028],[-.016,-.012],[.010,.010],[.0155,.050],[.012,.110],[.013,.180],[.012,.250],[.018,.306]],
  H1:()=>[[0,.166,-.004],[.032,.176,-.030],[.046,.214,-.092],[.034,.250,-.146]],H2:()=>[[0,.096,-.002],[.036,.112,-.020],[.058,.160,-.072],[.056,.220,-.132]],U1:()=>[[.190,.262,-.164],[.214,.232,-.080],[.224,.200,.010],[.222,.1735,.128],[.222,.1735,.212],[.212,.180,.270]],U2:()=>[[.206,.262,-.160],[.228,.228,-.078],[.236,.196,.012],[.2340,.1735,.128],[.2340,.1735,.226],[.222,.1755,.282],[.180,.1755,.290]]}};
function cable(k){const v=VIA[LK][k];HZ.set(k,...K(k),v&&v(),{k:.014})}
// el de la sonda sube desde el mango y cae hasta su aparato
const VIS={S:()=>[[-.006,.352,.136],[-.036,.350,.076],[-.080,.298,-.034],[-.122,.256,-.116],[-.176,.2450,-.1385],[-.234,.2455,-.1375],[-.276,.264,-.114]],T:()=>[[-.110,.352,.058],[-.118,.362,.008],[-.137,.328,-.072],[-.152,.292,-.140]]};
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const o of[IMA,COB,SOP])o.sit(...L.nu);PLA.sit(L.nu[0],L.nu[1],L.nu[2],HA.yp);MIP.tumba(TALL);MUV.tumba(TALL);for(const [k,o] of pzs())o.sit(...L[k]);for(const k in HZ.r)cable(k);
 HS.set('S1',SOP.cab(),TES.son(),VIS[LK]&&VIS[LK](),{k:.018,r:.0024});
 // los de la red caen por detrás de la mesa; el del teslámetro pasa antes por encima de la fuente
 {const canto=q=>{q[2][q[2].length-3][1]+=.0007;return q},s=SRP.red(),b=SRB.red(),a=AMP.red(),e=TES.ali(),y=Y20+.0034,x=TALL?-.0100:hacia(TES.W,.0980,0,0).x,z=e.p.z;HR.set('M1',...redC(s,s.p.x-.030,[[s.p.x-.012,s.p.z-.030]]));HR.set('M2',...canto(redA(b,TALL?.220:b.p.x+.026,TALL?[[b.p.x+.008,b.p.z-.040],[.214,-.090],[.220,-.300],[.220,-.500]]:[[b.p.x+.010,b.p.z-.030]])));const zb=(TALL?SRP.g.position.z-F2.D:SRB.g.position.z-FF.D)-.010,ya=TALL?Y20:Y5;HR.set('M3',...redC(a,a.p.x-.020,[...(TALL?[[a.p.x-.002,ya+.0090,zb+.022],[a.p.x-.002,ya+.0040,zb+.004]]:[]),[a.p.x-.004,ya-.040,zb-.010],[a.p.x-.006,.080,zb-.016],[a.p.x-.010,zb-.030]]));
  HR.set('M4',...(q=>{q[3].R=0;return q})(redA(e,x-.012,[[e.p.x+.005,y+.0050,z+.013],[x-.010,y+.0022,z+.010],[x,y+.0008,z-.026],[x,y,z-.110],[x-.002,y-.004,SRP.g.position.z-F2.D-.014],[x-.004,.120,SRP.g.position.z-F2.D-.026]])))}
 COR.pon();hojaC();
 for(const [k,o] of[['mi',MIP],['mu',MUV]]){const [x,z,g]=L[k],q=RT[k],p=hacia(MX(x,0,z,0,g),0,0,.0250);q.position.set(p.x,.0003,p.z);q.rotation.y=g;q.updateMatrixWorld(true);q.visible=!L[k][3]}} // en vertical, uno va encima de una fuente, sin rótulo
/* ================= vistas ================= */
const VW={S:[.06,.40],T:[.0,.50],P:[.0,.46]};
function pMed(){if(S.p===null)S.p=LAB.p0+(Math.sin(LAB.f*7)<0?-1:1)*(.026+.022*(LAB.f/6))}
function applyState(){pMed();D.Ib=Ibf();SRP.V.pon(S.v);SRP.A.pon(S.i);SRB.V.pon(S.w);SRB.A.pon(S.b);SRB.led(S.on);PLA.P.pon(S.p);AMP.modo(S.mo);AMP.Z.pon(S.ze);AMP.A.pon(S.ga);AMP.T.pon(S.tc);MIP.set(S.di);MUV.set(S.du);quieta();TES.ya();mide();SRP.ya();zumba();invalidate()}
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
// lo que se cuela en la entrada del amplificador: ruido, menor cuanto más lento responde, y una deriva lenta
const deriva=()=>{const t=performance.now()/1000;return 1.6e-8*Math.sin(t/37+LAB.f)+1.4e-8*Math.sin(t/83+2.1*LAB.f)},ruido=()=>gauss()*1.7e-8*Math.sqrt(.3/Math.max(.1,TCS[S.tc]));
function mide(){const I=Ip(),lp=S.v/RPL>S.i+1e-9,p=podP(MIP.pos),q=podP(MUV.pos),no=f=>f==='OHM'||f==='CAP',e=S.mo?1:5;
 const a=MIP.lee(no(p.fn)?null:p.id==='DCA10'?I*LAB.gI*(1+gauss()*.0003):0),b=MUV.lee(no(q.fn)?null:q.fn==='DCV'?(Uya()+GA()*e*(ruido()+deriva()))*LAB.gU:0),c=TES.lee(Bya()*LAB.gT+gauss()*3e-5);
 SRP.lim(lp);SRP.lvo(!lp);SRB.lim(S.on&&S.w/RCO>S.b+1e-9);if(SRP.marca(I,I*RPL+(lp?0:Math.max(0,S.v-I*RPL))))invalidate();if(a||b||c)refresca();return a||b||c}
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
const KEYS={ima:{dbl:()=>[hacia(IMA.W,.010,.130,0),TALL?.46:.40,IMA.g.rotation.y+.62,.50]},pla:{dbl:()=>[hacia(IMA.W,0,.135,.010),.30,IMA.g.rotation.y+.95,.40]},sop:{dbl:()=>KEYS.pla.dbl()},te:{dbl:()=>ladea(TES.vista(),TALL?-.18:.18)},srp:{dbl:()=>ladea(SRP.vista(),.18,TALL?.43:.25)},srb:{dbl:()=>ladea(SRB.vista?SRB.vista():[SRB.cen(),.5,0,.2],TALL?0:-.18)},amp:{dbl:()=>AMP.vista()},abo:{tap:boton,dbl:()=>AMP.vista()}};
tag(IMA.B,'ima');tag(COB.B,'ima');tag(PLA.B,'pla');tag(SOP.B,'sop');tag(SOP.N,'sop');tag(TES.B,'te');tag(SRP.B,'srp');tag(SRB.B,'srb');tag(AMP.B,'amp');tag(AMP.P,'abo');polK(MIP,setDi);polK(MUV,setDu);
mandoK('pV',SRP.V,{get:()=>S.v,set:setV,p:.2,r:1},KEYS.srp.dbl);mandoK('pA',SRP.A,{get:()=>S.i,set:setI,p:.1,r:1},KEYS.srp.dbl);
mandoK('bV',SRB.V,{get:()=>S.w,set:setW,p:.1,r:1},KEYS.srb.dbl);mandoK('bA',SRB.A,{get:()=>S.b,set:setB,p:.05,r:.5},KEYS.srb.dbl);
for(const [k,m,g,s,p] of[['aM',AMP.M,()=>S.mo,setMo,1],['aZ',AMP.Z,()=>S.ze,setZe,.2],['aA',AMP.A,()=>S.ga,setGa,1],['aT',AMP.T,()=>S.tc,setTc,1]])mandoK(k,m,{get:g,set:s,p,r:1},KEYS.amp.dbl);
mandoK('po',PLA.P,{get:()=>S.p,set:setP,p:.002,r:.1},KEYS.pla.dbl);
const HLG={I:[SRP.A.B],B:[SRB.A.B],P:[PLA.P.B]};
/* ================= lectura ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','Lo que marcan los tres aparatos de medida',{cls:'lect fix lcds'});PIN.el.append(fig('Placa, <i>I</i>',MIP.L.dom()),fig('Campo <i>B</i> (mT)',TES.L.dom()),fig('Amplificador, <i>U</i>',MUV.L.dom()));
ventanitas(PIN,{port:['vfi','viz','vsd','vde'],movil:['vsi','vfi','viz','vsd'],tumb:['vfi','vsi','viz','vsd']});
DESK.more=()=>{const L=[];for(const [q,w] of[[RT.mi,.115],[RT.mu,.130]])if(q.visible)for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*w*.42,0,.0130));return L};
/* ================= panel ================= */
mcSl(()=>({l:()=>'<span class="pq">Corriente placa</span><span class="gq">Placa</span>',n:'Corriente de la placa',a:0,b:10,s:.05,f:.5,g:()=>S.i,w:setI,hl:'I'}));
mcSl(()=>({l:()=>'<span class="pq">Corriente bobinas</span><span class="gq">Bobinas</span>',n:'Corriente de las bobinas',a:0,b:5,s:.01,f:.05,g:()=>S.b,w:setB,hl:'B'}));
mcSl(()=>({l:()=>'Comp<span class="pq">ensación</span><span class="gq">.</span>',n:'Potenciómetro de la placa',a:-1,b:1,s:.0005,f:.001,g:()=>S.p,w:setP,hl:'P'}));
mcActs([{go:true,h:()=>S.on?'Quitar campo':'Poner campo',on(){setOn(!S.on)}}]);
const API={IMA,COB,PLA,SOP,SRP,SRB,AMP,TES,MIP,MUV,HZ,HR,HS,COR,COJ,D,Ip,Ibf,Bent,Bya,Uh,Usal,Uya,quieta,actua,setI,setV,setB,setW,setOn,setP,setMo,setZe,setGa,setTc,setDi,setDu,boton,cable,VIA,LAY,layout,mide,salta(){actua();quieta();TES.ya();mide();SRP.ya();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
