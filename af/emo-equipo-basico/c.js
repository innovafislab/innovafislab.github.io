/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: base de tiempos y sensibilidad del osciloscopio, salida máxima y atenuadores del generador, y calibrado del polímetro y del medidor de la fuente
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {v:1,gT:u(.012),gV:u(.012),gA:u(.025),k1:u(.015),k2:u(.015),gM:u(.004),gF:u(.003)}}
let LAB=newLab();const SESV=1;
// los mandos que cada parte guarda para sí: al volver a ella están como se dejaron
const PK=['rg','fx','am','a1','a2','td','vd','px','py','dm'];
// rg, fx: frecuencia, fx × RFS[rg]; fu: forma (0 senoidal, 1 triangular, 2 cuadrada); am: mando de amplitud (0…1); a1, a2: atenuadores; of, on: nivel de continua y su tecla; td, vd, px, py: tiempo y voltios por cuadro y posición del trazo (cuadros); le, nt: nivel y modo de disparo (1, NORM); in, fo: brillo y enfoque; dm: selector del polímetro; ca, fa, cb, fb: mandos de la fuente; ma, mb: su pantalla, en voltios (0) o miliamperios (1); ou: salidas; ft, fv: ajustes finos del osciloscopio, de 1 (CAL) a 2,5
const PAR=()=>[{rg:2,fx:1,am:.5,a1:0,a2:0,td:5,vd:3,px:0,py:0,dm:'ACV20'},{rg:3,fx:.2,am:1,a1:0,a2:0,td:6,vd:2,px:0,py:0,dm:'ACV20'},{rg:3,fx:.2,am:1,a1:0,a2:0,td:6,vd:2,px:0,py:0,dm:'DCV20'}];
const initState=()=>{const q=PAR();return Object.assign({part:0,q,fu:0,of:0,on:0,le:0,nt:0,in:6,fo:5,ft:1,fv:1,ca:5,fa:0,cb:12,fb:0,ma:0,mb:0,ou:1},q[0])};let S=initState();
// D.g: lo que mide el polímetro (0, el generador; 1, la fuente B; nada, con las clavijas en la mano); D.v: mandos que van hacia el valor de la otra parte
const D={g:0,v:null,s:0};
/* ================= física ================= */
const RFS=[.5,5,50,500,5e3,5e4,5e5,5e6],fG=()=>RFS[S.rg]*S.fx;
// tensión de pico a la salida del generador, sin carga: de 20 V de pico a pico con el mando al máximo a la décima parte al mínimo
const aG=()=>BAS.off?0:10*LAB.gA*(.1+.9*S.am)*(S.a1?.1*LAB.k1:1)*(S.a2?.1*LAB.k2:1),oG=()=>S.on&&!BAS.off?S.of:0;
const ONDA=[p=>Math.sin(p),p=>Math.asin(Math.sin(p))*2/Math.PI,p=>Math.sin(p)>=0?1:-1];
const vF=i=>BAS.off?0:cl(i?S.cb+S.fb:S.ca+S.fa,0,20.5);
// lo que marca el polímetro: en alterna, el valor medio de la onda rectificada por 1,11 (el valor eficaz, si es senoidal), algo menos por encima de unos kilohercios
function vMul(fn){if(D.g===null||fn==='OHM'||fn==='CAP')return D.g===null&&fn!=='OHM'&&fn!=='CAP'?0:null;const f=fG(),A=aG()*LAB.gM;if(D.g===1)return fn==='DCV'?S.ou*vF(1)*LAB.gM:0;if(fn==='ACV')return A*[Math.SQRT1_2,.5554,1.1107][S.fu]/Math.hypot(1,f/3e4)/Math.hypot(1,1.5/f);if(fn==='DCV')return oG()*LAB.gM+(f<4?A*ONDA[S.fu](2*Math.PI*f*performance.now()/1000):0);return 0}
/* ----- lo que se ve en la pantalla del osciloscopio ----- */
// lo que le llega al canal I: con MASA pulsada, nada; en CA, sin la continua. kV: cuadros por voltio; kT: segundos por cuadro. Fuera de CAL, el ajuste fino descalibra la escala
const aO=()=>OSC.ma?0:aG(),oO=()=>OSC.ma||OSC.ca?0:oG(),kV=()=>(OSC.y5?5:1)*(OSC.inv?-1:1)/(HVD[S.vd]*LAB.gV*S.fv),kT=()=>HTD[S.td]*LAB.gT*S.ft*(OSC.x10?.1:1);
// disparo: fase de la onda en la que empieza el trazo, o nada si el nivel no la corta. En AT, el nivel se mueve entre los extremos de la onda; en NORM, recorre ±5 cuadros
function fase(){if(OSC.ext)return S.nt?null:0;const A=aO(),h=Math.abs(A*kV());if(S.nt&&h<.18)return null;const l=S.nt?S.le*5/h:S.le*.94;if(Math.abs(l)>=1)return null;const p=S.fu===2?0:S.fu?l*Math.PI/2:Math.asin(l);return OSC.pend?Math.PI-p:p}
// con DISP. EXT. pulsada, y sin nada en ENT. DISP., cada trazo empieza en un punto cualquiera de la onda: se ven varias a la vez, y no paran quietas. FS: por dónde empiezan las que se ven ahora
let FS=[.4,2.5,4.6];const suelta=()=>!!(OSC.ext&&!S.nt&&!OSC.off&&!OSC.xy&&!OSC.comp&&(OSC.canal||0)!==1);
setInterval(()=>{if(document.hidden||!suelta())return;FS=FS.map(()=>Math.random()*2*Math.PI);if(OSC.D.set(oscS()))refresca()},160);
// s lleva escrito todo lo que cambia el dibujo; la señal se calcula aquí mismo
function senal(x,X,Y,s,u){if(S.in<.4)return;
 // prueba de componentes, sin nada conectado: tensión, pero no corriente. Una línea horizontal, algo más corta que la pantalla
 if(OSC.comp){const P=[];for(let i=0;i<=80;i++)P.push([X(1+S.px+.1*i),Y(0)]);oxTrazo(x,P,u,null,{C:[120,250,196],N:[222,255,236],k:Math.pow(S.in/6.4,1.25),w:1});return}
 const p=fase();if(OSC.xy)onda(x,X,Y,u,0,1);else if(suelta())for(const q of FS)onda(x,X,Y,u,q,.62);else if(p!==null)onda(x,X,Y,u,p,1)}
// un trazo de la onda, que empieza en la fase p0; g: su brillo
function onda(x,X,Y,u,p0,g){const q=kV(),A=aO()*q,o=oO()*q+S.py,w=2*Math.PI*fG()*kT(),SW=10.5,P=[],B=[],yy=v=>Y(cl(v,-4.7,4.7)),fc=Math.abs(S.fo-5)/5,wd=1+2.6*fc*fc,k=g*Math.pow(S.in/6.4,1.25)/Math.sqrt(wd),va=a=>a<-.1||a>10.1,
  // dónde empieza el trazo y con qué fase. Con X × 10, la parte del centro se estira y ocupa toda la pantalla
  px=OSC.x10?-.3:S.px,f0=p0+(OSC.x10?w*(44.7-10*S.px):0);
 // en X-Y no hay base de tiempos: la señal solo mueve el punto de arriba abajo
 if(OSC.xy)for(let i=0;i<=360;i++)P.push([X(cl(5+S.px,-.1,10.1))+.6*(i&1),yy(o+A*ONDA[S.fu](2*Math.PI*i/360))]);
 else if(w*SW/(2*Math.PI)>85){const m=700;for(let i=0;i<m;i++){const a=(i+.5)/m*SW+px;if(!va(a))B.push([X(a)-u*SW/m*.55,yy(o+A),yy(o-A),.62,u*SW/m*1.1])}}
 else if(S.fu===2){const n=Math.PI/w,f1=((f0%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let d=0,g=f1<Math.PI-1e-9?1:-1,l=n-(f1%Math.PI)/w;if(l<1e-6)l=n;const pu=(a,v)=>P.push(va(a)?null:[X(a),yy(v)]);while(d<SW){const e=Math.min(SW,d+l),j=Math.max(2,Math.ceil((e-d)*24));for(let i=0;i<=j;i++)pu(d+(e-d)*i/j+px,o+g*A);if(e<SW){const a=e+px;for(let i=1;i<14;i++)pu(a+.0004*i,o+g*A*(1-2*i/14))}g=-g;d=e;l=n}}
 else{const n=Math.min(2600,Math.max(760,Math.ceil(w*SW*6)));for(let i=0;i<=n;i++){const d=i/n*SW,a=d+px;P.push(va(a)?null:[X(a),yy(o+A*ONDA[S.fu](f0+w*d))])}}
 oxTrazo(x,P,u,B,{C:[120,250,196],N:[222,255,236],k,w:wd})}
// lo que vale un cuadro, con ×10 y ×5 tenidos en cuenta; >, fuera de CAL
const uni=(v,L)=>{const [k,u]=L.find(q=>v>=q[0]*.0999)||L[L.length-1];return String(+(v/k).toPrecision(2)).replace('.',',')+' '+u},capT=()=>[(S.ft>1.0001?'&gt; ':'')+uni(HTD[S.td]*(OSC.x10?.1:1),[[1,'s'],[1e-3,'ms'],[1e-6,'µs'],[1e-9,'ns']]),(S.fv>1.0001?'&gt; ':'')+uni(HVD[S.vd]/(OSC.y5?5:1),[[1,'V'],[1e-3,'mV']])];
const oscS=()=>[fG(),aO(),oO(),S.fu,S.td,S.vd,S.px,S.py,S.le,S.nt,S.in,S.fo,S.ft,S.fv].concat(suelta()?FS:[]).map(v=>+v.toFixed(3)).join('|'),oscSync=()=>{if(OSC.D.set(oscS()))invalidate();OSC.tr(!OSC.off&&!OSC.ext&&!OSC.comp&&fase()!==null);
 // FUERA DE PANTALLA: por dónde se sale el trazo
 {const h=Math.abs(aO()*kV()),o=oO()*kV()+S.py,v=!OSC.off&&!OSC.comp&&(OSC.canal||0)!==1;OSC.fuera(v&&o+h>4,v&&o-h<-4)}
BAS.D.set(BAS.off?'off':geL(fG()));BAS.P.set(BAS.off?'off':fuL(S.ma?0:vF(0)*LAB.gF,S.ma)+'|'+fuL(S.mb?0:vF(1)*LAB.gF,S.mb)+'|'+S.ou);};
BAS.alRed=()=>{BAS.forma(S.fu);sig()};OSC.alRed=()=>sig();OSC.alMover=()=>{if(LK)oscSync()};
function mide(){const r=MUL.lee(vMul(podP(MUL.pos).fn));if(r)refresca();return r}
setInterval(()=>{if(!document.hidden)mide()},650); // solo cambia la pantalla: se rehace su trozo de imagen, no la escena
/* ================= mover cosas ================= */
let tS=0;const sigue=()=>{clearTimeout(tS);let n=0;const f=()=>{mide();if(++n<4)tS=setTimeout(f,170)};tS=setTimeout(f,60)},sig=()=>{mcSync();oscSync();sigue();invalidate()};
const ent=(v,n)=>cl(Math.round(v),0,n),pB=()=>BAS.g.position,pO=()=>OSC.g.position;
// mandos continuos y conmutadores: [aparato y mando, límites]
const MND={fx:[()=>BAS.f,.095,1.1,pB],am:[()=>BAS.a,0,1,pB],of:[()=>BAS.o,-5,5,pB],px:[()=>OSC.X,-5,5,pO],py:[()=>OSC.Y,-4,4,pO],le:[()=>OSC.L,-1,1,pO],in:[()=>OSC.I,0,10,pO],fo:[()=>OSC.E,0,10,pO],ft:[()=>OSC.AT,1,2.5,pO],fv:[()=>OSC.AV,1,2.5,pO],ca:[()=>BAS.ca,0,20,pB],fa:[()=>BAS.fa,-.5,.5,pB],cb:[()=>BAS.cb,0,20,pB],fb:[()=>BAS.fb,-.5,.5,pB]};
const suelta1=k=>{if(D.v)delete D.v.a[k]};
function setM(k,v){const [K,a,b,p]=MND[k];v=cl(v,a,b);if(k==='ft'||k==='fv'){if(v<1.03)v=1;if(v===1&&S[k]>1)SON.muesca(p(),.6)}if(v===S[k])return;suelta1(k);S[k]=v;K().pon(v);sig()}
function setTd(v){v=ent(v,19);if(v===S.td)return;suelta1('td');S.td=v;OSC.T.pon(v);SON.muesca(pO());sig()}
function setVd(v){v=ent(v,11);if(v===S.vd)return;suelta1('vd');S.vd=v;OSC.V.pon(v);SON.muesca(pO());sig()}
// teclas: las que se quedan metidas y las que vuelven solas
const TEC={a1:()=>BAS.at[0],a2:()=>BAS.at[1],on:()=>BAS.on,nt:()=>OSC.N,ma:()=>BAS.ma[0],mb:()=>BAS.ma[1],ou:()=>BAS.ou};
function setB(k,v=!S[k]){v=v?1:0;if(v===S[k])return;S[k]=v;TEC[k]().pon(v);SON.boton(k==='nt'?pO():pB(),.9);sig()}
const TB0={};function pulsa(k,K){K.pon(1);SON.boton(pB(),.9);clearTimeout(TB0[k]);TB0[k]=setTimeout(()=>{K.pon(0);invalidate()},150);invalidate()}
function setRg(d){const v=cl(S.rg+d,0,7);pulsa(d>0?'up':'dn',d>0?BAS.up:BAS.dn);if(v===S.rg)return;S.rg=v;sig()}
function setFu(v=(S.fu+1)%3){pulsa('fu',BAS.fu);S.fu=v;BAS.forma(v);sig()}
function setDm(id){if(id===MUL.pos)return;S.dm=id;MUL.set(id);SON.dial(MUL.g.position);sig()}
// al cambiar de parte, los aparatos quedan como se dejaron en ella: los mandos giran hasta su sitio, y las clavijas del polímetro pasan del generador a la fuente o al revés
function setPart(p){if(p===S.part)return;const a={},v=(S.part===2)!==(p===2);for(const k of PK){S.q[S.part][k]=S[k];if(k in MND||k==='td'||k==='vd')a[k]=S[k]}S.part=p;for(const k of PK)S[k]=S.q[p][k];D.v={a,t:0};BAS.at[0].pon(S.a1);BAS.at[1].pon(S.a2);if(MUL.pos!==S.dm){MUL.set(S.dm);SON.dial(MUL.g.position)}rotulos();if(v)MOV.forEach((q,i)=>q.sale(i*.14));SON.muesca(pO(),.7);sig()}
const rotulos=()=>RT.mul.pon(...S.part===2?['TENSIÓN CONTINUA','fuente B']:['TENSIÓN EFICAZ','salida del generador']);
/* ----- clavijas que cambian de sitio: salen de donde están, van por el aire y entran en el nuevo ----- */
const MOV=[],QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1),MB=new THREE.Matrix4();
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
// m(): matriz de su sitio, según el estado; h: lo que se separa; cab: el cable que lleva detrás; w: lo que espera antes de salir (s)
function traslada(O,m,o){const q=Object.assign({O,m,u:1,w:0,A:new THREE.Matrix4(),h:.050,T:1.0},o),n=V3(),w=V3();MOV.push(q);q.pon=()=>{pon(O,m());cable(q.cab)};q.sale=(t=0)=>{q.A.copy(O.W);q.C=null;q.u=0;q.w=t};
 q.paso=dt=>{if(q.u>=1)return false;if(q.w>0){q.w-=dt;return true}if(q.u===0){SON.saca(O.g.position.clone());D.g=null}const a=q.u;q.u=Math.min(1,a+dt/q.T);const B=m(),u=q.u,k1=sst(0,.26,u),k2=sst(.16,.80,u),k3=1-sst(.70,1,u);n.setFromMatrixColumn(q.A,2);w.setFromMatrixColumn(B,2);q.A.decompose(PA,QA,VS);B.decompose(PB,QB,VS);PA.addScaledVector(n,q.h);PB.addScaledVector(w,q.h);if(!q.C){const l=PA.distanceTo(PB);q.C=new THREE.CatmullRomCurve3([PA.clone(),PA.clone().lerp(PB,.5).add(V3(0,l*.14,l*.10)),PB.clone()],false,'centripetal')}q.C.getPointAt(k2,PA);PA.addScaledVector(n,q.h*(k1-1)).addScaledVector(w,q.h*(k3-1));QA.slerp(QB,k2);MB.compose(PA,QA,ES);pon(O,MB);cable(q.cab);
  if(a<.93&&u>=.93)SON.enchufa(O.g.position.clone());if(u>=1){q.pon();llega()}return true};return q}
function llega(){if(MOV.some(q=>q.u<1))return;D.g=S.part===2?1:0;sig()}
const Z4=MX(0,0,.0004),giro=a=>MX(0,0,0,0,0,a*DEG),AVP={S:[-100,-165],T:[-100,-165]},AVC=()=>S.part===2?AVP[LK||'S']:[-70,-18]; // hacia dónde sale el cable de cada clavija
VCL.forEach((O,i)=>traslada(O,()=>S.part===2?mul(BAS.bor(i?'bn':'bp'),giro(AVC()[i])):mul(BAS.W,BAS.cl[i?'m':'s'].m,Z4,giro(AVC()[i])),{cab:'V'+(i+1)}));
/* ================= disposición y cables ================= */
// ba: el bastidor, con el osciloscopio encima; mu: el polímetro. S: pantalla apaisada; T: móvil en vertical, más juntos
const LAY={S:{ba:[-.080,-.080,0],mu:[.145,.010,-.10]},T:{ba:[-.056,-.100,0],mu:[.150,.000,-.08]}};
let LK='';const KK=k=>({S1:()=>[BAS.sal(BAS.cl.s),OSC.sal(OSC.cl.s)],S2:()=>[BAS.sal(BAS.cl.m),OSC.sal(OSC.cl.m)],V1:()=>[VCL[0].cab(),MUL.sal(MUL.cl.V)],V2:()=>[VCL[1].cab(),MUL.sal(MUL.cl.COM)]})[k]();
// cable corto entre dos clavijas: sale recto de cada una y se curva como un hilo algo rígido, sin bajar de la mesa. f, g: cuánto tira cada extremo (respecto a la distancia); s: lo que además cede por su peso (m)
const curva2=(a,b,f=.42,s=.010,g=f,n=6)=>{const k=.014,A=a.p.clone().addScaledVector(a.d,k),D_=b.p.clone().addScaledVector(b.d,k),l=A.distanceTo(D_),B=A.clone().addScaledVector(a.d,l*f),C=D_.clone().addScaledVector(b.d,l*g),L=[],m=CABR+.0004;for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],e=c=>A[c]*q[0]+B[c]*q[1]+C[c]*q[2]+D_[c]*q[3],y=e('y')-s*4*t*u;L.push([e('x'),y>m+.02?y:m+.02*Math.exp((y-m)/.02-1),e('z')])}return L};
// TI3, los del polímetro cuando van a la fuente
const TI3={S:{V1:[.95,.01,.92],V2:[.85,.01,.85]},T:{V1:[.95,.01,.80],V2:[.85,.01,.85]}},TIR={S:{S1:[.55,0,.42],S2:[.50,0,.42],V1:[.40,.05,.45],V2:[.40,.05,.45]},T:{S1:[.55,0,.42],S2:[.50,0,.42],V1:[.40,.05,.45],V2:[.40,.05,.45]}};
function cable(k){const e=KK(k),V=k[0]==='V',q=V?MOV[k==='V1'?0:1].u:0,t=V?(S.part===2?sst(0,1,q):1-sst(0,1,q)):0,[f,s,g]=TIR[LK][k].map((v,i)=>t?v+(TI3[LK][k][i]-v)*t:v);(V?HV:HZ).set(k,...e,curva2(...e,f,s,g),{k:.014})}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];BAS.sit(...L.ba);OSC.sit(...L.ba);MUL.sit(...L.mu);for(const q of MOV){q.u=1;q.pon()}cable('S1');cable('S2');
 {const s=OSC.red(),t=BAS.red();HR.set('M1',...redC(s,s.p.x+.062,[[s.p.x+.026,s.p.z-.060]]));HR.set('M2',...redC(t,t.p.x-.030,[[t.p.x-.012,t.p.z-.060]]))}
 const p=hacia(MUL.W,0,0,.0260);const k=LK==='T'?.80:1;RT.mul.position.set(p.x-(LK==='T'?.010:0),.0003,p.z);RT.mul.scale.setScalar(k);RT.mul.rotation.y=MUL.g.rotation.y;RT.mul.updateMatrixWorld(true);rotulos()}
/* ================= vistas ================= */
const VW={S:[-.06,.36],T:[-.03,.40],P:[-.03,.38]};
function applyState(){D.v=null;for(const k in MND)MND[k][0]().pon(S[k]);OSC.T.pon(S.td);OSC.V.pon(S.vd);for(const k in TEC)TEC[k]().pon(S[k]);BAS.forma(S.fu);MUL.set(S.dm);for(const q of MOV)q.u=1;D.g=S.part===2?1:0;if(LK)for(const q of MOV)q.pon();rotulos();oscSync();mide();invalidate()}
function paso(dt){let mv=false;for(const q of MOV)if(q.paso(dt))mv=true;
 if(D.v){const v=D.v;v.t=Math.min(1,v.t+dt/.55);const e=sst(0,1,v.t);for(const k in v.a){const K=k==='td'?OSC.T:k==='vd'?OSC.V:MND[k][0]();K.pon(v.a[k]+(S[k]-v.a[k])*e)}if(v.t>=1)D.v=null;mv=true}
 return mv}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(x.v===1&&['gT','gV','gA','k1','k2','gM','gF'].every(k=>n(x[k],.95,1.05))))return;LAB={v:1,gT:x.gT,gV:x.gV,gA:x.gA,k1:x.k1,k2:x.k2,gM:x.gM,gF:x.gF};const o=initState(),LI={rg:[0,7,1],fx:[.095,1.1],am:[0,1],a1:[0,1,1],a2:[0,1,1],td:[0,19,1],vd:[0,11,1],px:[-5,5],py:[-4,4],fu:[0,2,1],of:[-5,5],on:[0,1,1],le:[-1,1],nt:[0,1,1],in:[0,10],fo:[0,10],ft:[1,2.5],fv:[1,2.5],ca:[0,20],fa:[-.5,.5],cb:[0,20],fb:[-.5,.5],ma:[0,1,1],mb:[0,1,1],ou:[0,1,1]},lee=(de,k,df)=>{if(k==='dm')return de&&podP(de[k])?de[k]:df;const [a,b,e]=LI[k],v=de&&n(de[k],a,b)?de[k]:df;return e?Math.round(v):v};
 S=o;S.part=Math.round(f('part',0,2,0));S.q=PAR().map((q,i)=>{const de=Array.isArray(s.q)?s.q[i]:null,r={};for(const k of PK)r[k]=lee(de,k,q[k]);return r});for(const k in LI)S[k]=lee(s,k,PK.includes(k)?S.q[S.part][k]:o[k]);S.dm=lee(s,'dm',S.q[S.part].dm)}
/* ================= piezas que se manejan ================= */
//@@FILE dib.js
//@@FILE ayu.js
// lo que mueve el panel de mandos lo explica también la ayuda
setTd=avisa(setTd,()=>'oT');setVd=avisa(setVd,()=>'oV');setM=avisa(setM,k=>({fx:'gF',am:'gA',of:'gO',px:'oX',py:'oY',le:'oL',in:'oI',fo:'oE',ft:'oTf',fv:'oVf',ca:'fA',fa:'fa',cb:'fB',fb:'fb'})[k]);setB=avisa(setB,k=>'t'+k);setRg=avisa(setRg,d=>d>0?'tup':'tdn');setFu=avisa(setFu,()=>'tfu');setDm=avisa(setDm,()=>'muls');
// de cerca, cada aparato entero, sin que el panel ni los botones tapen sus mandos; en el móvil en vertical, del osciloscopio, los mandos (la pantalla tiene su propia vista). F: rectángulo del frente, en milímetros (ayu.js)
const frente=(a,[x0,y0,x1,y1],z=18)=>{const m=aP[a].m(),P=[];for(const x of[x0,x1])for(const y of[y0,y1])for(const q of[0,z])P.push(V3(x,y,q).applyMatrix4(m));return P},dir=(a,e)=>{const n=rumbo(aP[a].m(),0,0,1);return [Math.atan2(n.x,n.z),e]},
 vO=()=>cerca(frente('osc',TALL&&PM()?[141,7,284,124]:[0,0,285,125]),...dir('osc',.12)),vG=()=>cerca(frente('gen',[-2.6,-3.4,141,71.6]),...dir('gen',.16)),vF_=()=>cerca(frente('fue',[-10,-3.4,137.6,71.6]),...dir('fue',.16)),vM=()=>{const v=MUL.vista();return cerca(frente('mul',[0,0,90,190],14),v[2],v[3])||v};
const vP=()=>deFrente(OSC.pan(),HS.sw,HS.sh),KEYS={osc:{dbl:vO},pan:{dbl:vP,rec:1},bas:{dbl:vG},gen:{dbl:vG},fue:{dbl:vF_}};tag(OSC.B,'osc');tag(BAS.B,'bas');
// el frente del bastidor, en dos mitades: doble clic en cada una acerca a su módulo
for(const [k,m] of[['gen',HB.g],['fue',HB.f]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(HB.w/1000,HB.h/1000),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(mul(BAS.F,hbP(m,HB.w/2,HB.h/2,.0004)));q.userData={pick:true,noFit:true,k};BAS.g.add(q)}
{const p=OSC.pan(),q=new THREE.Mesh(new THREE.PlaneGeometry(HS.sw,HS.sh),new THREE.MeshBasicMaterial({visible:false})),r=p.u.clone().cross(p.n);q.applyMatrix4(new THREE.Matrix4().copy(OSC.W).invert().multiply(new THREE.Matrix4().makeBasis(r,p.u,p.n).setPosition(p.c.clone().addScaledVector(p.n,.0012))));q.userData={pick:true,noFit:true,k:'pan'};OSC.g.add(q)}
VCL.forEach(o=>tag(o.B,'mul'));polK(MUL,setDm);KEYS.mul.dbl=KEYS.muls.dbl=vM;
const mK=(k,id,p,r,v)=>mandoK(k,MND[id][0](),{get:()=>S[id],set:w=>setM(id,w),p,r},v);
mandoK('oT',OSC.T,{get:()=>S.td,set:setTd,p:1,r:1,mx:1},vO);mandoK('oV',OSC.V,{get:()=>S.vd,set:setVd,p:1,r:1,mx:1},vO);mK('oX','px',.05,.5,vO);mK('oY','py',.05,.5,vO);mK('oL','le',.02,.1,vO);mK('oI','in',.2,.5,vO);mK('oE','fo',.2,.5,vO);mK('oTf','ft',.02,.05,vO);mK('oVf','fv',.02,.05,vO);
mK('gF','fx',.005,.005,vG);delete KEYS.gF.tap;KEYS.gF.dcl=0;mK('gO','of',.1,.5,vG);mK('gA','am',.01,.05,vG);mK('fA','ca',.2,.5,vF_);mK('fa','fa',.02,.05,vF_);mK('fB','cb',.2,.5,vF_);mK('fb','fb',.02,.05,vF_);
const tK=(k,K,on,dbl)=>{tag(K.B,k);K.d.userData.k=k;KEYS[k]={tap:on,dbl}};
for(const [k,j] of[['a1','a1'],['a2','a2'],['on','on']])tK('t'+k,TEC[j](),()=>setB(j),vG);for(const j of['ma','mb','ou'])tK('t'+j,TEC[j](),()=>setB(j),vF_);tK('tnt',OSC.N,()=>setB('nt'),vO);tK('tdn',BAS.dn,()=>setRg(-1),vG);tK('tup',BAS.up,()=>setRg(1),vG);tK('tfu',BAS.fu,()=>setFu(),vG);
const HLG={fx:[BAS.f.B],am:[BAS.a.B],td:[OSC.T.B,OSC.AT.B],vd:[OSC.V.B,OSC.AV.B],px:[OSC.X.B],py:[OSC.Y.B],ca:[BAS.ca.B],fa:[BAS.fa.B],cb:[BAS.cb.B],fb:[BAS.fb.B]};
/* ================= lecturas de los otros aparatos, donde no se distinguen en ellos ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIC=mkPin('pinL','','Lo que marcan los otros aparatos',{cls:'lect fix lcds'}),FGG=repite(fig('Generador',BAS.D.dom()),BAS.D),FGF=repite(fig('Fuente <i>A</i> y fuente <i>B</i>',BAS.P.dom()),BAS.P),FGM=repite(fig('Polímetro',MUL.L.dom()),MUL.L);PIC.el.append(FGG,FGF,FGM);// en cada parte, solo los del aparato que se usa
const vent=f=>{FGG.hidden=f;FGF.hidden=!f};MC.push(()=>vent(S.part===2));
ventanitas(PIC,{port:['vfi','vsi','vfd','viz'],movil:['vfd','vfi','vsd','vsi'],tumb:['vfi','vsi','vfd','vde']});{const f0=fitV0;fitV0=()=>{const p=S.part===2;if(p)vent(false);const r=f0();if(p)vent(true);return r}} // el encuadre, el mismo en las tres partes
soloLejos();
/* ================= panel ================= */
partes([['1','frecuencia'],['2','tensión'],['3','fuente']],()=>S.part,setPart);
// cuatro deslizadores, distintos en cada parte
const porD=i=>capT()[i].replace(' ','&nbsp;')+'<small>/div</small>',sl=(l,n,k,a,b,s,f)=>({l:()=>l,n,a,b,s,f,g:()=>S[k],w:k==='td'?setTd:k==='vd'?setVd:v=>setM(k,v),hl:k}),pq=(a,b,g='')=>a+(g?'<span class="gq">'+g+'</span>':'')+'<span class="pq">'+b+'</span>',
 SLS=[[sl(pq('Frec','uencia','.'),'Rueda de la frecuencia del generador','fx',.095,1.1,.005,.001),Object.assign(sl('','Base de tiempos del osciloscopio','td',0,19,1,1),{l:()=>porD(0)}),sl(pq('Pos','ición','.')+' ↔','Posición horizontal del trazo','px',-5,5,.02,.02),sl(pq('Pos','ición','.')+' ↕','Posición vertical del trazo','py',-4,4,.02,.02)],
 [sl('Amplitud','Amplitud del generador','am',0,1,.005,.01),Object.assign(sl('','Sensibilidad del canal I','vd',0,11,1,1),{l:()=>porD(1)}),sl(pq('Pos','ición','.')+' ↔','Posición horizontal del trazo','px',-5,5,.02,.02),sl(pq('Pos','ición','.')+' ↕','Posición vertical del trazo','py',-4,4,.02,.02)],
 [sl('<i>A</i> grueso','Fuente A, ajuste grueso','ca',0,20,.05,.1),sl('<i>A</i> fino','Fuente A, ajuste fino','fa',-.5,.5,.005,.01),sl('<i>B</i> grueso','Fuente B, ajuste grueso','cb',0,20,.05,.1),sl('<i>B</i> fino','Fuente B, ajuste fino','fb',-.5,.5,.005,.01)]];
for(let i=0;i<4;i++)mcSl(()=>SLS[S.part][i]);
const dos=(a,b)=>'<span class="two">'+a+'<br>'+b+'</span>',polT=()=>{const p=podP(MUL.pos);return '<span>V <small>'+p.sy+' '+p.lab+'</small></span>'},verP=()=>{if(WIN)WIN.hide();zoomTo('mul',...vM())},amp=()=>{if(WIN)WIN.hide();zoomTo('pan',...vP());mcSync()};
mcActs([{go:true,h:()=>S.part===2?dos(S.ou?'Apagar':'Encender','salidas'):zb&&zb.key==='pan'?dos('Volver al','montaje'):dos('Ampliar','pantalla'),on(){S.part===2?setB('ou'):amp()}},
 {h:()=>S.part===0?'<span><i>f</i> ÷ 10</span>':S.part===1?'−20 dB':dos('Fuente A','en '+(S.ma?'V':'mA')),on(){S.part===0?setRg(-1):setB(S.part===1?'a1':'ma')},act:()=>S.part===1&&S.a1},
 {h:()=>S.part===0?'<span><i>f</i> × 10</span>':S.part===1?'−20 dB':dos('Fuente B','en '+(S.mb?'V':'mA')),on(){S.part===0?setRg(1):setB(S.part===1?'a2':'mb')},act:()=>S.part===1&&S.a2},
 {h:polT,on:verP}]);
const API={AYU,BAS,OSC,MUL,VCL,HZ,HV,HR,D,MOV,LAY,TIR,TI3,AVP,RT,RFS,HTD,HVD,fG,aG,oG,vF,vMul,fase,geL,fuL,setM,setTd,setVd,setB,setRg,setFu,setDm,setPart,cable,layout,mide,salta(){for(const q of MOV)if(q.u<1){q.u=1;q.pon()}D.v=null;applyState();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
