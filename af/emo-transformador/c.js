/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: calibración de los tres polímetros, juntas del núcleo y dispersión de flujo
function newLab(){const u=k=>1+(rnd()-.5)*k;return {g:[u(.012),u(.012),u(.010)],j:5.4e4*u(.26),d:3.6e6*u(.1)}}
let LAB=newLab();const SESV=2;
// al abrir: 6 V en la fuente, 84 espiras en cada bobina, los polímetros encendidos y en su alcance, y el voltímetro en el primario
const initState=()=>({part:0,tap:2,trip:0,rh:.30,n:[5,5],sw:0,d:['ACA10','ACV20','ACA10']});let S=initState();const D={};
const POL=[A1,VM,A2];
/* ================= física ================= */
// El transformador real: cada bobina tiene resistencia y flujo de dispersión, y el núcleo necesita una corriente para imanarse que depende de lo imanado que esté.
// Se resuelve con fasores (valores eficaces, 50 Hz) el circuito magnético: reluctancia del núcleo, con sus juntas, y reluctancia de dispersión de cada bobina
const MU0=4e-7*Math.PI,OM=2*Math.PI*50,ACORE=9e-4,LCORE=.36,DEL=.20;
const mur=B=>(900+4100*Math.pow(B/.9,2)*Math.exp(1-Math.pow(B/.9,3)))/(1+Math.pow(B/1.75,10)); // permeabilidad relativa de la chapa según la inducción máxima
const cad=(a,b)=>[a[0]+b[0],a[1]+b[1]],cmu=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cdi=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},cab=a=>Math.hypot(a[0],a[1]);
let RED=1; // la tensión de la red no es del todo constante
function solve(){const N1=TAPV[S.n[0]],N2=TAPV[S.n[1]],E=S.trip||SRC.sinRed?0:FTO[S.tap]*1.04*RED,RE1=.25+.05+10*S.rh+.01+.05,Zs=[RE1+.2*N1/140+.02,OM*N1*N1/LAB.d],ce=S.part===1,RL=.01+.07,Z2=ce?[.2*N2/140+.02+RL,OM*N2*N2/LAB.d]:null;
 let B=.3,F=[0,0],T=[1,0];for(let i=0;i<60;i++){const Rc=LCORE/(MU0*mur(B)*ACORE)+LAB.j;T=[Rc*Math.cos(DEL),Rc*Math.sin(DEL)];if(Z2)T=cad(T,cdi([0,OM*N2*N2],Z2));F=cdi([E,0],cad(cmu(T,[Zs[0]/N1,Zs[1]/N1]),[0,OM*N1]));const b=Math.SQRT2*cab(F)/ACORE;if(Math.abs(b-B)<1e-7){B=b;break}B+=.5*(b-B)}
 const I1=cmu(F,[T[0]/N1,T[1]/N1]),V1=cad([E,0],cmu(I1,[-RE1,0])),e2=OM*N2*cab(F),I2=Z2?e2/cab(Z2):0;return {I1:cab(I1),I2,V1:cab(V1),V2:Z2?I2*RL:e2,B}}
let NOW={I1:0,I2:0,V1:0,V2:0,B:0},tT=0;
function mide(){NOW=solve();const r=NOW,p=POL.map(o=>podP(o.pos)),am=(i,I)=>p[i].fn==='OHM'||p[i].fn==='CAP'?null:p[i].id==='ACA10'?I*LAB.g[i]:0;let ch=A1.lee(am(0,r.I1));ch=A2.lee(am(2,r.I2))||ch;ch=VM.lee(p[1].fn==='OHM'||p[1].fn==='CAP'?null:p[1].fn==='ACV'?(S.sw?r.V2:r.V1)*LAB.g[1]:0)||ch;const k=r.I1/3,k2=r.I2/3;for(const n of['P1','P2','P3','P4'])COR.set(n,k);COR.set('G1',-k2);COR.set('G2',-k2);if(ch)refresca();return ch}
// la red fluctúa un poco; si por la fuente pasan más de 5 A, el disyuntor salta al cabo de un momento
setInterval(()=>{if(document.hidden)return;RED=cl(RED+(Math.random()-.5)*.0012,.997,1.003);mide();if(NOW.I1>5.5){if(++tT>1){tT=0;S.trip=1;SRC.salta(1);SON.salto(SRC.g.position);mide();sig()}}else tT=0},1100);
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};SRC.alRed=()=>{tT=0;mide();sig()};
function setTap(i){i=cl(Math.round(i),0,6);if(i===S.tap)return;S.tap=i;SON.saca(SRC.g.position);mide();sig()}
function setRh(u){u=cl(u,0,1);if(u===S.rh)return;SON.cursor(RHE.g.position,(u-S.rh)*.27);S.rh=u;RHE.set(u);mide();sig()}
function setN(s,i){i=cl(Math.round(i),1,7);if(i===S.n[s])return;S.n[s]=i;CLB[s].pon(i);cablesB(s);SON.cambia(NUC.g.position);mide();sig()}
function setSw(v){if(v===S.sw)return;S.sw=v;SON.palanca(SWB.g.position);mide();sig()}
function setDial(i,id){if(S.d[i]===id)return;S.d[i]=id;POL[i].set(id);SON.dial(POL[i].g.position);mide();sig()}
// si no ha saltado, el botón solo se hunde un poco
function rearma(){if(!S.trip){SRC.aprieta();SON.boton(SRC.g.position,.6);return}S.trip=0;tT=0;SRC.salta(0);SON.boton(SRC.g.position,1.1);mide();sig()}
function setPart(p){if(p===S.part)return;const a=S.part===1,b=p===1;S.part=p;esquema(p);secu();COR.pon();if(a!==b)for(const q of[A2,NUC])b?SON.enchufa(q.g.position):SON.saca(q.g.position);mide();sig()}
// en la parte 2 el secundario se cierra con el amperímetro 2; en las otras sus dos cables no están puestos
function secu(){const on=S.part===1;CLB[1].G2.visible=CLB[1].Z2.visible=on;A2.cb.visible=on;if(on){cable('G1');cable('G2')}else{const p=hacia(NUC.W,0,.0001,0);HZ.quita('G1',p);HZ.quita('G2',p)}}
//@@FILE esq.js
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical, en profundidad; M: móvil en vertical con el recuadro casi cuadrado, más juntos. El transformador, en el centro; nada tapa nada (emo-banco/tapado.js). ho: los sitios de la hoja (hojaA, emo_esq.js); en S y en M, pegada en la pared, a la derecha de la fuente y detrás del transformador, aunque quede algo tapada
const LAY={S:{src:[-.200,-.265,.09],rhe:[-.390,-.075,.10],a1:[-.215,.145,.09],nuc:[.022,-.050,0],sw:[.012,.180,0],vm:[.172,.215,-.07],a2:[.412,-.045,-.26],ho:[[.345,.054,-.012,1.08,'p'],[.385,.108,-.012,1.02,'p'],[.330,.100,-.012,.92,'p'],[.300,.064,-.012,.92,'p'],[.244,.066,-.012,.98,'p'],[.165,.088,-.012,.86,'p'],[.150,.082,-.012,.74,'p'],[.098,.0785,-.012,.74,'p'],[-.235,.290,.05,.80]]},T:{rhe:[-.150,-.265,.03],src:[.118,-.340,-.04],nuc:[-.022,-.045,0],a1:[-.196,.100,.08],a2:[.204,-.010,-.12],sw:[-.045,.172,0],vm:[.100,.285,-.05],ho:[[-.200,.290,.05,.76],[-.203,.292,.06,.62],[-.143,.318,.05,.47],[.340,-.060,-.06,.48],[-.158,.305,.05,.36]]},M:{rhe:[-.252,-.100,.05],src:[-.080,-.300,.03],nuc:[.112,-.095,0],a1:[-.113,.094,.05],a2:[.268,-.172,-.12],sw:[.036,.140,0],vm:[.212,.202,-.07],ho:[[.264,.068,-.012,.82,'p'],[.250,.069,-.012,.74,'p'],[.236,.070,-.012,.68,'p'],[-.168,.232,.05,.60],[-.168,.234,.05,.52],[.192,.080,-.012,.68,'p']]}},cualD=()=>TALL?'T':PM()&&innerHeight>innerWidth?'M':'S';
const RTS={S:{a1:[[0,.026]],a2:[[.001,.022]],vm:[[0,.026],[-.030,.026]]},T:{a1:[[0,.026],[.018,.066,.88]],a2:[[.012,.022],[.009,.022,.88]],vm:[[0,.026],[-.024,.086]]},M:{a1:[[0,.026,.88]],a2:[[.001,.022,.88]],vm:[[-.038,.026,.88]]}};
let LK='';
const K=k=>({P1:()=>[SRC.sal(SRC.cl.a),RHE.sal(RHE.cl.w)],P2:()=>[RHE.sal(RHE.cl.e),A1.sal(A1.cl['10A'])],P3:()=>[A1.sal(A1.cl.COM),CLB[0].sal('ta')],P4:()=>[CLB[0].sal('ba'),SRC.sal(SRC.cl.b)],Y1:()=>[CLB[0].sal('tb'),SWB.sal(SWB.cl.i1)],K1:()=>[CLB[0].sal('bb'),SWB.sal(SWB.cl.i3)],Y2:()=>[CLB[1].sal('ta'),SWB.sal(SWB.cl.i2)],K2:()=>[CLB[1].sal('ba'),SWB.sal(SWB.cl.i4)],YV:()=>[SWB.sal(SWB.cl.ca),VM.sal(VM.cl.V)],KV:()=>[SWB.sal(SWB.cl.cb),VM.sal(VM.cl.COM)],G1:()=>[CLB[1].sal('tb'),A2.sal(A2.cl['10A'])],G2:()=>[CLB[1].sal('bb'),A2.sal(A2.cl.COM)]})[k]();
const VIA={S:{},T:{},M:{P1:{v:[[-.060,-.200],[-.105,-.130],[-.160,-.106],[-.184,-.058],[-.204,-.012]]},P3:{v:[[-.076,.140],[-.045,.122],[-.032,.064],[-.018,.004]]}}}; // por dónde pasa en la mesa un cable que, si no, rozaría algo
// los cuatro que van de las bobinas al conmutador son cortos: se curvan en el aire
const ARC={Y1:[.62,.004,.62],K1:[.62,.004,.62],Y2:[.62,.004,.62],K2:[.84,.004,.84]};
function cable(k){const [a,b]=K(k),v=VIA[LK][k]||{};HZ.set(k,a,b,ARC[k]?arcoC(a,b,...ARC[k]):v.v,v)}
function cablesB(s){for(const k of s?['Y2','K2','G1','G2']:['P3','Y1','P4','K1'])if(k[0]!=='G'||S.part===1)cable(k);COR.pon()}
function layout(){LK=cualD();const L=LAY[LK];for(const [k,o] of[['src',SRC],['rhe',RHE],['a1',A1],['nuc',NUC],['sw',SWB],['vm',VM],['a2',A2]])o.sit(...L[k]);hojaA(L.ho);CLB.forEach((c,i)=>c.pon(S.n[i]));for(const k of['P1','P2','P3','P4','Y1','K1','Y2','K2','YV','KV'])cable(k);secu();COR.pon();{const s=SRC.red();HR.set('R',...redC(s,s.p.x-.015,[[s.p.x-.006,s.p.z-.090]]))}
 rotSit([['a1',A1],['a2',A2],['vm',VM]].map(([k,o])=>RTS[LK][k].map(q=>[[RT[k],o,...q]])))}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[0,.58],T:[-.02,.60],P:[0,.58]};
// al tumbar o levantar el móvil, la disposición que toca
new ResizeObserver(()=>{if(LK&&LK!==cualD()){relayout();touched=false;camReset()}}).observe(box);
function applyState(){PU.a=ftA(S.tap);PU.z=0;SRC.puente(PU.a,0);SRC.salta(S.trip);RHE.set(S.rh);CLB.forEach((c,i)=>c.pon(S.n[i]));PX=S.sw?1:-1;SWB.gira(PX);POL.forEach((o,i)=>o.set(S.d[i]));if(LK){cablesB(0);cablesB(1);secu();COR.pon()}esquema(S.part,1);mide();invalidate()}
let PX=-1,FA=0;const PU={a:0,z:0};
function paso(dt){let mv=SRC.suelta(dt);if(HOJA.paso(dt))mv=true;const X=S.sw?1:-1;if(PX!==X){const d=X-PX,q=dt*14;PX=Math.abs(d)<=q?X:PX+Math.sign(d)*q;SWB.gira(PX);mv=true}
 // el puente de la fuente sale de sus hembrillas, gira hasta la toma elegida y vuelve a entrar
 {const A=ftA(S.tap),d=A-PU.a;if(d||PU.z){if(Math.abs(d)>.01){if(PU.z<.0100)PU.z=Math.min(.0100,PU.z+dt*.09);else{const q=dt*620;PU.a=Math.abs(d)<=q?A:PU.a+Math.sign(d)*q}}else{PU.a=A;PU.z=Math.max(0,PU.z-dt*.09);if(!PU.z)SON.enchufa(SRC.g.position,.8)}SRC.puente(PU.a,PU.z);mv=true}}
 const on=AUGON&&NOW.I1>1e-3;if(on){FA+=dt*2*Math.PI*.55;const s=Math.sin(FA);COR.anda(true,dt,Math.cos(FA-.5));FLU.visible=true;const k=Math.min(1,Math.sqrt(NOW.B/.5));for(const l of LFL){l.m.opacity=(.08+.85*k)*Math.abs(s);l.sen(s)}FLB.material.opacity=.25+.75*Math.abs(s);mv=true}else if(FLU.visible){FLU.visible=false;COR.anda(false,0,0);mv=true}return mv}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(Array.isArray(x.g)&&x.g.length===3&&x.g.every(v=>Math.abs(v-1)<.02)&&x.j>2e4&&x.j<8e4&&x.d>3e6&&x.d<4.2e6))return;LAB={g:x.g.map(Number),j:+x.j,d:+x.d};const r=(k,a,b,d)=>Math.round(f(k,a,b,d)),n=Array.isArray(s.n)?s.n:[5,5];S={part:r('part',0,2,0),tap:r('tap',0,6,2),trip:s.trip?1:0,rh:f('rh',0,1,.3),n:[0,1].map(i=>cl(Math.round(+n[i]||5),1,7)),sw:s.sw?1:0,d:initState().d.map((d,i)=>Array.isArray(s.d)&&podP(s.d[i])?s.d[i]:d)}}
const nucC=()=>hacia(NUC.W,0,.095,0);
const KEYS={ho:{dbl:hojaV},src:{dbl:()=>[hacia(SRC.W,0,.11,0),.46,SRC.g.rotation.y+(TALL?0:.18),.24]},nuc:{dbl:()=>[nucC(),.46,NUC.g.rotation.y-(TALL?0:.18),TALL?.44:.34]},sw:{dcl:h=>{const p=h.point.clone().applyMatrix4((I=>I.invert?I.copy(SWB.W).invert():I.getInverse(SWB.W))(new THREE.Matrix4()));return Math.min(Math.abs(p.x-CM.ca),Math.abs(p.x-CM.cb))>.018||Math.abs(p.z-CM.zk)>.018},tap(){setSw(S.sw?0:1)},dbl:()=>[hacia(SWB.W,0,.045,0),.36,SWB.g.rotation.y,.85]}};KEYS.swp={tap:KEYS.sw.tap,dbl:KEYS.sw.dbl};
POL.forEach((o,i)=>polK(o,id=>setDial(i,id)));reoK(RHE,()=>S.rh,setRh);tag(HOJA.B,'ho');tag(SRC.B,'src');for(const q of[SRC.V,SRC.A]){tag(q.B,'src');q.d.userData.k='src'}tag(NUC.B,'nuc');tag(SWB.B,'sw');SWB.P.forEach(q=>tag(q,'swp'));
// puente de la fuente: se cambia de toma arrastrándolo, con la rueda o tocando un número; el disyuntor se rearma pulsándolo
{const tA=a=>{let b=0,d=1e9;for(let i=0;i<7;i++){const q=Math.abs(((a-ftA(i))%360+540)%360-180);if(q<d){d=q;b=i}}return b};KEYS.sel={grab(h){const n=SRC.N(),p=planePt(n,h.point);if(!p)return null;let a=SRC.ang(p)[0],s=ftA(S.tap);return {move(){const q=planePt(n,h.point);if(!q)return;const b=SRC.ang(q)[0],d=((b-a)%360+540)%360-180;a=b;s=cl(s+d,-150,150);setTap(tA(s))}}},tap(h){const [a,d]=SRC.ang(h.point);if(d>.0095)setTap(tA(a))},dbl:KEYS.src.dbl};tag(SRC.S,'sel');const m=new THREE.Mesh(new THREE.CircleGeometry(.0330,40),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(mul(SRC.F,MX(...FF.ac,.0050)));m.userData={pick:true,k:'sel',noFit:true};SRC.g.add(m);
 KEYS.dis={tap:rearma,dbl:KEYS.src.dbl};tag(SRC.T,'dis')}
// tocar una hembrilla de una bobina lleva allí las clavijas de arriba, con las otras en la de abajo del todo
for(const s of[0,1]){const k='bo'+s;for(const b of CLB[s].B)tag(b,k);const m=new THREE.Mesh(new THREE.PlaneGeometry(.036,.084),new THREE.MeshBasicMaterial({visible:false}));m.position.set((s?1:-1)*NU.ex,NU.bh+.043,NU.cd/2+.0040);m.userData={pick:true,k,noFit:true};NUC.g.add(m);
 const cer=h=>{const q=h.point.clone().applyMatrix4((I=>I.invert?I.copy(NUC.W).invert():I.getInverse(NUC.W))(new THREE.Matrix4()));let b=0,d=1e9;for(let i=1;i<6;i++){const [u,v]=socXY(i),e=Math.hypot(q.x-(s?1:-1)*NU.ex-u,q.y-NU.bh-v);if(e<d){d=e;b=i}}return d<.0085?[0,1,3,5,6,7][b]:0};
 KEYS[k]={dcl:h=>!cer(h),tap(h){const i=cer(h);if(i)setN(s,i)},grab(h){return {move(){const q=planePt(rumbo(NUC.W,0,0,1),h.point);if(q){const i=cer({point:q});if(i)setN(s,i)}}}},dbl:KEYS.nuc.dbl}}
const HLG={rhe:[RHE.C],sel:[SRC.S],n0:CLB[0].B.slice(0,1),n1:CLB[1].B.slice(0,1)};
/* ================= lecturas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},PIN=mkPin('pinL','','Pantallas de los polímetros',{cls:'lect fix lcds'});
const FG=[repite(fig('<i>I</i><sub>1</sub>',A1.L.dom()),A1.L),repite(fig('Voltímetro',VM.L.dom()),VM.L),repite(fig('<i>I</i><sub>2</sub>',A2.L.dom()),A2.L)];PIN.el.append(...FG);MC.push(()=>{const v=S.part===1?'':'hidden';if(FG[2].style.visibility!==v)FG[2].style.visibility=v;const t=S.sw?'<i>V</i><sub>2</sub>':'<i>V</i><sub>1</sub>';if(FG[1]._t!==t){FG[1]._t=t;FG[1].lastChild.innerHTML=t}});
ventanitas(PIN,{movil:['vfi']});hojaFit(()=>LAY[LK].ho);
/* ================= panel ================= */
partes([['1','tensiones'],['2','corrientes'],['3','espiras']],()=>S.part,setPart);
mcTabs([[0,'Medir <i>V</i><sub>1</sub>'],[1,'Medir <i>V</i><sub>2</sub>']],()=>S.sw,setSw,'Conmutador del voltímetro');
mcSl(()=>({l:()=>'Fuente',n:'Tensión de la fuente',a:0,b:6,s:1,f:1,g:()=>S.tap,w:setTap,hl:'sel'}));
mcSl(()=>({l:()=>'Reóstato',n:'Cursor del reóstato',a:0,b:1,s:.001,f:.004,g:()=>S.rh,w:setRh,hl:'rhe'}));
mcSl(()=>({l:()=>'<i>N</i><sub>1</sub> = '+TAPV[S.n[0]],n:'Espiras del primario',a:1,b:7,s:1,f:1,g:()=>S.n[0],w:v=>setN(0,v),hl:'n0'}));
mcSl(()=>({l:()=>'<i>N</i><sub>2</sub> = '+TAPV[S.n[1]],n:'Espiras del secundario',a:1,b:7,s:1,f:1,g:()=>S.n[1],w:v=>setN(1,v),hl:'n1'}));
// el último botón enseña el esquema; si ha saltado el disyuntor, rearma
const BRE={h:()=>S.trip?'Rearmar':zb&&zb.key==='ho'?'<span class="two">Volver al<br>montaje</span>':'<span class="two">Ver el<br>esquema</span>',on(){if(S.trip)return rearma();zoomTo('ho',...hojaV());mcSync()}};polB([['A<sub>1</sub>',A1],['V',VM],['A<sub>2</sub>',A2]],BRE);MC.push(()=>{const t=!!S.trip;if(BRE._t!==t){BRE._t=t;BRE.el.classList.toggle('go',t)}});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HOJA,SRC,RHE,A1,A2,VM,NUC,SWB,CLB,HZ,COR,solve,mide,setTap,setRh,setN,setSw,setDial,setPart,rearma,NOW:()=>NOW,cable,VIA,LAY,layout};
