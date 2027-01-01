/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: g, calibración del amperímetro, del voltímetro y del campo de las bobinas
const newLab=()=>({g:[1+(rnd()-.5)*.008,1+(rnd()-.5)*.006,1+(rnd()-.5)*.016]});let LAB=newLab();const SESV=2;
// lz: la luz del laboratorio; luzA, por dónde va al encenderse o apagarse. L: fuente de las bobinas, con sus mandos de 0…18 V y 0…5 A; R: fuente del tubo, con los de 0…12, 0…50 y 0…300 V; m: polímetros de las bobinas y de la tensión de aceleración
const initState=()=>({L:{on:true,u:[18,1.12],t:0},R:{on:true,u:[0,50,100]},m:[{on:true,d:'DCA10'},{on:true,d:'DCV200'}],lz:1});let S=initState(),heat=1,luzA=1; // al abrir, todo encendido y midiendo; heat: lo caliente que está el cátodo
const POL=[DA,DV];
/* ================= física ================= */
const MU0=4e-7*Math.PI,NESP=154,RBOB=.2,KB=Math.pow(.8,1.5)*MU0*NESP/RBOB,EM=1.75882e11,RCOIL=4.3; // T/A; C/kg; resistencia de las dos bobinas en serie
function solve(){const I=S.L.on?Math.min(S.L.u[1],S.L.u[0]/RCOIL):0,V=S.R.on?S.R.u[2]:0,Uw=S.R.on?S.R.u[1]:0,B=KB*I*LAB.g[2],r=(V>1&&B>1e-7)?Math.sqrt(2*V/EM)/B:Infinity; // radio de la órbita, en metros
 // el haz empieza a verse hacia los 80 V y es nítido desde 100 V; el cilindro de Wehnelt lo enfoca: a 50 V es un hilo fino y, al bajar la tensión, se ensancha
 return {I,V,Uw,B,r,amp:heat*cl((V-72)/30,0,1),foc:1+2.2*Math.pow(1-Uw/50,1.5)}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
let NOW=solve();
// el cable del amperímetro está en el borne de 10 A: los alcances de mA no reciben corriente
function mide(){NOW=solve();const a=DA.p(),b=DV.p();let ch=DA.lee(a.id==='DCA10'?baila(NOW.I*LAB.g[0],a):a.fn==='OHM'?null:0);ch=DV.lee(b.fn==='DCV'?baila(NOW.V*LAB.g[1],b):b.fn==='OHM'?null:0)||ch;if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
const haceHaz=()=>{const s=solve();TUB.pon({r:s.r,amp:s.amp,foc:s.foc,heat});aroLuz(s)};
// a oscuras, lo único que alumbra es el haz: un aro con su centro y su radio (o el arco que le dé tiempo a hacer), más fuerte cuanto más vivo y más largo; y se ve reflejado en los bordes de la ampolla
function aroLuz(s=solve()){const P=TUB.P,G=TUB.G,a=s.amp,L=AMU.uAl.value;L.w=0;if(!P||a<.02)return SALA.aro(V3(),V3(0,0,1),.04,0);let x=0,y=0,r=0;const n=P.pts.length;for(const p of P.pts){x+=p[0]/n;y+=p[1]/n}for(const p of P.pts)r+=Math.hypot(p[0]-x,p[1]-y)/n;G.updateWorldMatrix(true,false);SALA.aro(V3(x,y,0).applyMatrix4(G.matrixWorld),V3(0,0,1).transformDirection(G.matrixWorld),Math.max(r,.008),.0105*a*Math.min(1.4,P.len/.25));if(s.r<.3)L.set(TB.XG-s.r,s.r,P.len/s.r,a*SALA.U.uOs.value)}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
// el piloto de la fuente que limita la corriente; true, si ha cambiado
let LIM=null;const luces=()=>{const l=S.L.on&&S.L.u[1]<S.L.u[0]/RCOIL-1e-6,c=l!==LIM;if(c)FL.lim(LIM=l);return c};
// Al girar un mando solo cambian él, lo que hay en la ampolla y las pantallas: se rehace eso y no la escena entera (parcial, en amp_fin.js). A oscuras cambia también la luz que da el haz. todo: ha cambiado algo más
const AMPO={k:'amp',so:1,r:1,p:()=>bolaP(TUB.cen(),TB.R)},girado=(K,todo)=>{if(todo||AUGON)return sig();mcSync();if(!S.lz)TLUZ=6;parcial(trzDe(K.B),AMPO)};
function setL(i,v){const K=[FL.V,FL.A][i];v=cl(v,0,K.v1);if(v===S.L.u[i])return;SON.gira(FL.cen(),(v-S.L.u[i])/K.v1);S.L.u[i]=v;K.pon(v);const l=luces();haceHaz();if(AUGON)augSync();mide();girado(K,l)}
function setR(i,v){const K=FR.V[i];v=cl(v,0,K.v1);if(v===S.R.u[i])return;SON.gira(FR.cen(),(v-S.R.u[i])/K.v1);S.R.u[i]=v;K.pon(v);haceHaz();mide();girado(K)}
function enchufa(k){const F=k==='L'?FL:FR,s=S[k];s.on=!s.on;F.pon(s.on);SON.palanca(F.cen(),.8);luces();haceHaz();if(AUGON)augSync();mide();sig()}
// a oscuras, las pantallas de los polímetros encienden su luz, la misma que da su tecla, para que se lean bien; al volver la del laboratorio, se apaga
const luzPol=()=>{for(const o of POL)if(o.on&&o.luz===!!S.lz)o.alumbra()};
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;luzPol();SON.palanca(null,.8);sig()}
function setDial(i,id){if(S.m[i].d===id)return;const dc=POL[i].p().i===podP(POL[i].mod,id).i;S.m[i].d=id;POL[i].set(id);if(dc)SON.tecla(POL[i].g.position,1.2);else SON.muesca(POL[i].g.position,.7,1.4);mide();sig()}
function enciende(i){S.m[i].on=!S.m[i].on;POL[i].enc(S.m[i].on);if(!S.lz)luzPol();SON.boton(POL[i].g.position,.8);mide();sig()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical: el tubo y las bobinas, de frente y en el centro; detrás, una fuente a cada lado, y delante, el polímetro de cada una
const LAY={S:{bob:[-.010,-.150,0],fl:[-.408,-.045,.14],fr:[.440,-.045,-.14],da:[-.165,.165,.08],dv:[.165,.165,-.08],rl:[-.47,[]],rr:[.50,[]]},T:{bob:[0,-.080,0],fl:[-.300,-.500,.10],fr:[.300,-.500,-.10],da:[-.165,.300,.04],dv:[.165,.300,-.04],rl:[-.335,[]],rr:[.335,[]]}};
let LK='';
const enA=(o,x,z,y)=>{const p=hacia(o.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,p.y,p.z]};
const K=k=>({c1:()=>[FL.sal(FL.cl.p),DA.sal(DA.cl['10A'])],c2:()=>[DA.sal(DA.cl.COM),BOB.sa('di')],c3:()=>[BOB.sa('dd'),BOB.sa('ti')],c4:()=>[BOB.sa('td'),FL.sal(FL.cl.n)],
 a:()=>[TUB.sal('A'),FR.sal(FR.cl.p3)],w:()=>[TUB.sal('W'),FR.sal(FR.cl.n2)],k:()=>[TUB.sal('K'),FR.sal(FR.cl.te)],h1:()=>[TUB.sal('H1'),FR.sal(FR.cl.h1)],h2:()=>[TUB.sal('H2'),FR.sal(FR.cl.h2)],
 j:()=>[FR.sal(FR.cl.p2),FR.sal(FR.cl.n3)],l:()=>[FR.sal(FR.cl.la),FR.sal(FR.cl.kk)],vr:()=>[FR.sal(FR.cl.vr),DV.sal(DV.cl.V)],vb:()=>[FR.sal(FR.cl.vb),DV.sal(DV.cl.COM)]})[k]();
const CAB=['c1','c2','c3','c4','a','w','k','h1','h2','j','l','vr','vb'];
const bo=(x,z,y)=>enA(BOB,x,z,y),C3={f:()=>[bo(.073,.172),bo(.098,.186),bo(.130,.167),bo(.144,.110),bo(.148,0),bo(.141,-.105),bo(.106,-.168),bo(.040,-.183),bo(-.030,-.181),bo(-.066,-.165)]};
const VIA={S:{c1:{v:[[-.499,.028],[-.496,.088],[-.446,.158],[-.360,.204],[-.280,.220],[-.222,.212]]},c2:{v:[[-.102,.214],[-.080,.186],[-.067,.122],[-.068,.056],[-.078,.018]]},c3:C3,
  c4:{f:()=>[bo(.066,-.161,.0030),bo(.046,-.180,.0072),bo(.016,-.196,.0050),[-.085,-.356],[-.190,-.330],[-.258,-.255],[-.283,-.150],[-.290,-.052],[-.306,.018],[-.346,.047],[-.410,.052],[-.456,.038]]},
  w:{v:[[.318,-.085],[.322,-.030],[.338,.017],[.364,.027]]},a:{v:[[.306,-.120],[.305,-.060],[.309,-.012],[.327,.034],[.360,.049],[.395,.038]]},k:{v:[[.295,-.105],[.293,-.050],[.296,.000],[.314,.050],[.353,.069],[.402,.056],[.430,.034]]},
  h2:{v:[[.284,-.110],[.281,-.045],[.284,.010],[.302,.064],[.347,.088],[.420,.085],[.472,.062],[.490,.040]]},h1:{v:[[.272,-.095],[.269,-.040],[.272,.018],[.291,.078],[.341,.106],[.420,.106],[.505,.101],[.551,.078],[.552,.044]]},
  vr:{v:[[.415,.0100,.060],[.398,.0092,.086],[.380,.0060,.114],[.344,.152],[.296,.190],[.250,.212],[.216,.208]]},vb:{v:[[.412,.0100,.082],[.402,.0092,.106],[.388,.0050,.134],[.360,.180],[.312,.220],[.248,.239],[.188,.238],[.162,.220]]}},
 T:{c1:{v:[[-.378,.042,-.442],[-.392,.010,-.405],[-.392,-.330],[-.383,-.200],[-.371,-.050],[-.356,.085],[-.332,.205],[-.296,.292],[-.258,.337],[-.223,.345]]},c2:{v:[[-.128,.336],[-.100,.326],[-.079,.296],[-.071,.230],[-.068,.160],[-.067,.110],[-.068,.085]]},c3:C3,
  c4:{f:()=>[bo(.066,-.161,.0030),bo(.046,-.180,.0072),bo(.016,-.196,.0050),[-.050,-.300],[-.130,-.318],[-.215,-.334],[-.290,-.358],[-.342,-.388],[-.368,.0100,-.420]]},
  w:{v:[[.330,.044,-.052],[.337,.006,-.083],[.340,-.170],[.341,-.265],[.335,-.335],[.312,-.370],[.270,-.380],[.235,-.396],[.223,-.420]]},a:{v:[[.334,.062,-.108],[.348,.010,-.134],[.353,-.200],[.355,-.300],[.349,-.362],[.330,-.388],[.309,-.397],[.290,-.400],[.285,-.406]]},
  k:{v:[[.338,.082,-.080],[.358,.014,-.106],[.366,-.170],[.369,-.295],[.365,-.365],[.347,-.399],[.315,-.412],[.291,-.428]]},h2:{v:[[.338,.070,-.094],[.364,.012,-.122],[.379,-.185],[.384,-.305],[.383,-.370],[.369,-.403],[.345,-.416],[.328,-.426]]},
  h1:{v:[[.338,.072,-.068],[.370,.012,-.080],[.391,-.130],[.399,-.205],[.404,-.295],[.408,-.370],[.406,-.412]]},
  vr:{v:[[.272,.0100,-.398],[.266,.0092,-.374],[.262,.0050,-.330],[.257,-.240],[.252,-.110],[.250,.030],[.246,.160],[.240,.251],[.231,.311],[.213,.332]]},vb:{v:[[.285,.0100,-.380],[.287,.0092,-.356],[.285,.0050,-.318],[.279,-.235],[.273,-.100],[.269,.040],[.265,.175],[.258,.272],[.242,.331],[.207,.360],[.169,.354],[.155,.334]]}}};
// donde dos se cruzan en la mesa, el que se tiende después pasa por encima
function cable(k){const [a,b]=K(k),v=VIA[LK][k]||{};HZ.set(k,a,b,v.f?v.f():v.v,{sobre:CAB.slice(0,CAB.indexOf(k)).map(q=>[HZ,q])})}
const RTP={da:[.030,.084],dv:[0,.100]},RTT={da:[0,.100],dv:[0,.100]};
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['bob',BOB],['fl',FL],['fr',FR],['da',DA],['dv',DV]])o.sit(...L[k]);for(const k of CAB)cable(k);HR.set('RL',...redA(FL.red(),L.rl[0],L.rl[1]));HR.set('RR',...redA(FR.red(),L.rr[0],L.rr[1]));
 for(const [k,o] of[['da',DA],['dv',DV]]){const q=(LK==='T'?RTT:RTP)[k],p=hacia(o.W,q[0],0,q[1]);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y}aroLuz()}
// en el móvil en vertical, los rótulos cuentan para el encuadre: el recuadro del haz no los tapa
DESK.more=()=>TALL?[RT.da,RT.dv].flatMap(q=>{q.updateMatrixWorld();return [-.080,.080].map(x=>V3(x,0,.026).applyMatrix4(q.matrixWorld))}):[];
/* ================= vistas y piezas que se manejan ================= */
const VW={get S(){return [0,box.clientWidth>1.45*box.clientHeight?.35:.47]} /* en una ventana ancha, más bajo: el montaje sale más grande */,T:[0,.62],P:[0,.40]};
function applyState(){[FL.V,FL.A].forEach((v,i)=>v.pon(S.L.u[i]));FL.T.pon(S.L.t);FR.V.forEach((v,i)=>v.pon(S.R.u[i]));FL.pon(S.L.on);FR.pon(S.R.on);heat=S.R.on?1:0;SALA(luzA=S.lz);luces();POL.forEach((o,i)=>{o.set(S.m[i].d);o.enc(S.m[i].on)});luzPol();haceHaz();if(AUGON)augSync();mide();invalidate()}
// el cátodo tarda un par de segundos en calentarse y en enfriarse; con la vista añadida, avanza la corriente
function paso(dt){const h=S.R.on?1:0;let r=false;if(luzA!==S.lz){luzA+=(S.lz-luzA)*(1-Math.exp(-dt/.11));if(Math.abs(S.lz-luzA)<.002)luzA=S.lz;SALA(luzA);r=true}if(heat!==h){heat=h>heat?Math.min(1,heat+dt/2.2):Math.max(0,heat-dt/1.2);haceHaz();r=true}if(AUGON){const a=COR.anda(true,dt),b=CBO.anda(dt);if(a||b)r=true}return r}
const COR=corrientes(HZ,['c1','c2','c3','c4']),CBO=campoBob(BOB);HZ.on=()=>{if(AUGON)COR.pon()};
function augSync(){const k=AUGON?solve().I/2.5:0,v=k>.008;if(AUGON)COR.pon();for(const n of['c1','c2','c3','c4'])COR.set(n,k);if(!v)COR.anda(false,0);CBO.ver(v);if(v)CBO.pon(k);invalidate()}
function reinicio(){S=initState();heat=1;applyState();mcSync()}
function sesLoad(s,x,f){const ok=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(isFinite);if(!ok(x.g,3))return;LAB={g:x.g.map(Number)};const i=initState(),u=(k,V)=>{const q=(s[k]||{}).u;return i[k].u.map((d,j)=>ok(q,i[k].u.length)?cl(+q[j],0,V[j].v1):d)};S={L:{on:(s.L||{}).on!==false,u:u('L',[FL.V,FL.A]),t:cl(Math.round(+(s.L||{}).t||0),0,6)},R:{on:(s.R||{}).on!==false,u:u('R',FR.V)},m:[0,1].map(k=>{const q=(s.m||[])[k]||{};return {on:q.on!==false,d:podP(POL[k].mod,q.d)?q.d:i.m[k].d}}),lz:s.lz===0?0:1}}
const KEYS={bob:{dbl:()=>[BOB.cen(),.62,BOB.g.rotation.y+.42,.26]},tub:{dbl:()=>TUB.vista()},fl:{dbl:()=>FL.vista()},fls:{tap:()=>enchufa('L'),dbl:()=>FL.detras(),des:1},fr:{dbl:()=>FR.vista()},frs:{tap:()=>enchufa('R'),dbl:()=>FR.detras(),des:1}};
tag(BOB.B,'bob');tag(TUB.B,'tub');tag(FL.B,'fl');tag(FL.SW,'fls');tag(FR.B,'fr');tag(FR.SW,'frs');
{const pk=(g,m,r,k)=>{const e=new THREE.Mesh(new THREE.PlaneGeometry(...r),new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(m);e.userData={pick:true,k,noFit:true,noFis:true};g.add(e)};for(const [F,D,k] of[[FL,FF.D,'fls'],[FR,FT.D,'frs']])pk(F.g,mul(F.F,MX(0,0,-D,0,Math.PI),MX(F.SW.sit[0],F.SW.sit[1],.0060)),[.0280,.0200],k)}
mandoK('lt',FL.T,{get:()=>S.L.t,set:v=>{v=Math.round(v);if(v===S.L.t)return;S.L.t=v;FL.T.pon(v);SON.enchufa(FL.cen(),.6);sig()},p:1,r:1},()=>FL.vista());vivosK(FL,FR);
[['lv',FL.V,0,.1,1],['la',FL.A,1,.01,.25]].forEach(([k,V,i,p,r])=>mandoK(k,V,{get:()=>S.L.u[i],set:v=>setL(i,v),p,r},()=>FL.vista()));
['r1','r2','r3'].forEach((k,i)=>mandoK(k,FR.V[i],{get:()=>S.R.u[i],set:v=>setR(i,v),p:[.05,.2,.25][i],r:[1,1,10][i]},()=>FR.vista()));
POL.forEach((o,i)=>polK(o,id=>setDial(i,id),()=>enciende(i)));
const HLG={la:[FL.A.B],r3:[FR.V[2].B]};
/* ================= lectura: el haz visto de frente, a oscuras ================= */
// En una ventana ancha y baja, el recuadro es una franja (f) con los cuatro travesaños: el haz entero ya se ve en el tubo
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},RZ=document.createElement('div');RZ.className='rz';RZ.setAttribute('role','img');RZ.setAttribute('aria-label','El haz de electrones y los cuatro travesaños de la escalerilla, vistos de frente');
const NOCHE=new THREE.Color(0x0b0d11),IOJ=[Math.sin(15*DEG),Math.cos(15*DEG)],PIN=mkPin('pinL','','El haz visto de frente',{cls:'lect fix lcds',draw(br){const M=TUB.G.matrixWorld,l=uL.uRoom.value,os=SALA.U.uOs.value;for(const q of TUB.A)q.visible=false;uL.uRoom.value=.60;SALA.U.uOs.value=0;const q=rectIn(RZ,br,2),f=q.w>2*q.h;drawOrtho(q,hacia(M,f?.012:.005,.004,0),rumbo(M,0,-IOJ[0],-IOJ[1]),rumbo(M,0,IOJ[1],-IOJ[0]),f?.131:.146,{near:.09,far:.09,bg:NOCHE,mk:0});uL.uRoom.value=l;SALA.U.uOs.value=os;for(const q of TUB.A)q.visible=true}});
PIN.el.append(fig('Haz y travesaños',RZ));ventanitas(PIN,{port:['vfi','viz'],movil:['vfi']});
/* ================= panel ================= */
mcSl(()=>({l:()=>'<i>I</i><span class="lg"> bobinas</span>',n:'Intensidad de las bobinas',a:0,b:5,s:.01,f:.01,g:()=>S.L.u[1],w:v=>setL(1,v),hl:'la'}));
mcSl(()=>({l:()=>'<i>V</i><span class="lg"> aceleración</span>',n:'Tensión de aceleración',a:0,b:300,s:.5,f:.5,g:()=>S.R.u[2],w:v=>setR(2,v),hl:'r3'}));
polB([['Polím. <i>I</i>',DA,'<i>I</i>'],['Polím. <i>V</i>',DV,'<i>V</i>']]);
// los aros y los cuellos que se reflejan en la ampolla, con la luz que quede
{const a=AMU.uAr.value.clone(),b=AMU.uAz.value.clone();SALA.mas.push(()=>{const e=uL.uRoom.value;AMU.uAr.value.copy(a).multiplyScalar(e);AMU.uAz.value.copy(b).multiplyScalar(e);aroLuz()})}
SALA.engancha();luzBtn(()=>S.lz,setLz);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,K,CBO,BOB,TUB,FL,FR,DA,DV,HZ,solve,mide,setL,setR,setDial,setLz,SALA,enciende,enchufa,layout,LAY,VIA,cable,enA,COR,setHeat:h=>{heat=h;haceHaz();invalidate()},NOW:()=>NOW};
