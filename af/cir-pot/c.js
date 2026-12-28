//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: lo que se aparta cada resistencia de su valor marcado (son del 5 %), cada una de las 28 de la caja (del 1 %) y la escala del mando de la fuente
function newLab(){const u=k=>(rnd()-.5)*2*k;return {d:RDH.map(()=>u(.036)),c:Array.from({length:28},()=>u(.008)),k:1+u(.03)}}
let LAB=newLab();const SESV=1;
// los interruptores que dan v ohmios (de 0 a 9999), con los de las cuatro décadas de la derecha
const lisR=v=>{const o=Array(28).fill(0),d=String(v).padStart(4,'0');for(let i=0;i<4;i++)for(const k of CIF[+d[i]])o[CAJ.idx(k-1,i+3)]=1;return o};
// m: 0, circuito abierto (la clavija roja, fuera de la caja); 1, cortocircuito (la caja, a cero); 2, con carga. r: los 28 interruptores de la carga; v: mando de la fuente (V); pos: selector de cada polímetro
const initState=()=>({m:2,r:lisR(500),v:10,pos:['DCA20m','DCV20']});let S=initState();
/* ================= física ================= */
const RNO=[1000,2200,1500,3300,4700,6800],RSH=1,RVM=1e7,Rr=()=>RNO.map((r,i)=>r*(1+LAB.d[i]));
// La fuente: con su interruptor de detrás apagado no da nada. ILI: el límite de su mando de corriente (A); a cero, tampoco, y se enciende su piloto rojo. Los circuitos de esta práctica piden unos miliamperios: en cuanto se sube un poco, no limita
let ILI=1;const VF0=()=>SRC.sinRed||ILI<.004?0:S.v*LAB.k,fueL=()=>{SRC.lim(!SRC.sinRed&&ILI<.004&&S.v>0);mide();invalidate()};VIVO['src.mando']=v=>{ILI=v;fueL()};SRC.alRed=fueL;
const valN=r=>r.reduce((s,v,i)=>s+(v?(CAJ.J[i][0]+1)*DEC[CAJ.J[i][1]]:0),0),puesta=()=>S.m===1?CERO:S.r,CERO=Array(28).fill(0); // lo que marca la caja; los interruptores que están puestos
const valR=()=>.3+CAJ.on.reduce((s,v,i)=>s+(v?(CAJ.J[i][0]+1)*DEC[CAJ.J[i][1]]*(1+LAB.c[i]):0),0); // lo que vale de verdad, con sus 0,3 Ω internos
let NOW={},RUI=[1,1];const PM_=[AM,VM],quieto=()=>!VL.n;
function mide(){const R=Rr(),E=VF0(),on=S.m>0&&quieto(),Re=valR(),RL=on?1/(1/Re+1/RVM):RVM,n=rdRes(R,E,RSH+RL),I=n.IL,V=I*RL,Rt=rdTh(R),Vt=rdRes(R,E,1e12).A,P=on?V*V/Re:0;NOW={I,V,P,Re,Rt,Vt,k:P*4*Rt/(Vt*Vt||1),n};
 const p=S.pos.map(podP),a=p[0].fn==='DCA'?(p[0].id!=='DCA10'?I*RUI[0]:0):p[0].fn==='OHM'||p[0].fn==='CAP'?null:0,b=p[1].fn==='DCV'?V*RUI[1]:p[1].fn==='OHM'||p[1].fn==='CAP'?null:0;
 const k=.004;n.I.forEach((q,i)=>COR.set(String(i+1),q/k));COF.set('R',n.I0/k);COF.set('B',-n.I0/k);for(const c of['Y1','Y2','K'])COM_.set(c,on?I/k:0);let ch=AM.lee(a);ch=VM.lee(b)||ch;if(ch)refresca();return ch}
setInterval(()=>{if(document.hidden)return;RUI=[0,0].map(()=>1+(Math.random()-.5)*3e-4);mide()},1100);
/* ================= dónde va cada pieza ================= */
// sitio de cada aparato: [x, z, giro]. he: tamaño de la hoja del esquema. gi: hacia dónde miran las dos clavijas verdes de la caja; gb, la negra y la amarilla (si no se dice, −160 y 150). rt: cuánto queda el rótulo por delante del polímetro (si no se dice, RTP). cf: dónde descansan las dos clavijas del borne rojo cuando se sacan [x, z, giro, cuánto ruedan]; d: hacia dónde sale el cable de cada pinza y cuánto sube. S: pantalla apaisada; W: ventana ancha y baja; T: móvil en vertical
const LAY={S:{src:[-.170,-.050,.06],pla:[-.070,.084,0],am:[.030,-.050,.03],vm:[.150,-.055,-.03],caj:[.165,.160,-.09],hoj:[-.174,.180,.03],gi:[95,80],cf:[.070,.078,3.0,-.45],d:{r:[-2.30,.32],b:[-2.15,.30],y:[2.05,.32],k:[1.30,.26]}},
 W:{src:[-.240,-.050,.07],pla:[-.062,.108,0],am:[-.052,-.045,.04],vm:[.062,-.050,-.03],caj:[.150,.090,-.09],hoj:[-.253,.106,.045],he:.94,gi:[110,150],cf:[.040,.058,3.3,-.45],d:{r:[-2.20,.32],b:[-2.05,.30],y:[-2.75,.34],k:[2.20,.28]}},
 // en vertical, la placa y la caja van en el centro, con un polímetro a cada lado y la fuente detrás; la hoja, al lado de la caja
 T:{src:[-.002,-.16,0],pla:[-.004,.05,0],caj:[.024,.285,0],am:[.138,.245,-.08],vm:[-.138,.150,.08],hoj:[-.107,.294,.02],he:.90,rt:.052,gi:[210,190],gb:[60,-12],cf:[.064,.170,2.9,.35],d:{r:[-3.0,.32],b:[-2.75,.32],y:[1.5,.30],k:[-.35,.26]}}};let LK='';
// por dónde pasa en la mesa un cable que, si no, rozaría algo. [x, z] o [x, y, z]
const VIA={W:{B:[[-.232,.018],[-.180,.040]]},S:{B:[[-.214,.028],[-.176,.054]]},T:{Y1:[[.092,.15],[.090,.25]],Y2:[[.100,.305]],G1:[[-.062,.200]],G2:[[-.076,.218]]}};
// rótulos en la mesa, delante de cada polímetro: [x, z] desde el centro de su borde de abajo
const RT={am:rotC('CORRIENTE',.120),vm:rotC('TENSIÓN',.120)},RTP=[0,.022];
const VL=rdVu();let FU=null; // FU: si las dos clavijas están fuera de la caja
const GB=[-160,150],enT=f=>{const L=LAY[LK];return f?rdPo(mul(ciEje([L.cf[0],.0063,L.cf[1]],[Math.sin(L.cf[2]),0,Math.cos(L.cf[2])]),MX(0,0,0,0,0,L.cf[3]))):rdPo(mul(CAJ.W,CAJ.bn.r,MX(0,0,0,0,0,((L.gb||GB)[1]-150)*DEG)))};
function lleva(vuela){const f=S.m===0;if(!vuela){VL.L.clear();FU=f;TOR.pon(enT(f));return}if(f===FU)return;FU=f;const p=()=>CAJ.g.position;VL.va('t',TOR,enT(f),{T:1.05,h:.030,ea:f?V3(0,.030,0):V3(0,.012,0),eb:f?V3(0,.012,0):V3(0,.030,0),l:LK==='T'?null:V3(0,0,.050),g:f?[.6,1]:[0,.4],ini(){if(f)SON.saca(p)},fin(){if(!f)SON.enchufa(p)}})}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
function setM(m){if(m===S.m)return;S.m=m;CAJ.pon(puesta());lleva(true);mide();sig()}
function setR(v){v=cl(Math.round(v),0,9999);const n=lisR(v);if(S.m!==1&&valN(S.r)===v)return;S.r=n;if(S.m===1)S.m=2;CAJ.pon(S.r);mide();sig()}
function pasa(i){const r=puesta().slice();r[i]=r[i]?0:1;S.r=r;if(S.m===1)S.m=2;CAJ.pon(r);mide();sig()}
function setV(v){v=cl(Math.round(v*10)/10,0,18);if(v===S.v)return;S.v=v;SRC.V.pon(v);fueL();sig()}
// sin pasar por set, que enseñaría un instante la lectura anterior en el alcance nuevo
const sel=(i,id)=>{const o=PM_[i];o.pos=id;o.gs.rotation.z=-podP(id).an*DEG};
function setDial(i,id){if(S.pos[i]===id)return;S.pos[i]=id;sel(i,id);SON.dial(PM_[i].g.position);mide();sig()}
/* ================= cables ================= */
const CB={R:[HF,()=>SRC.sal(SRC.cl.p),()=>PZ.r.sal()],B:[HF,()=>SRC.sal(SRC.cl.n),()=>PZ.b.sal()],Y1:[HM,()=>PZ.y.sal(),()=>AM.sal(AM.cl.mA)],Y2:[HM,()=>AM.sal(AM.cl.COM),()=>TOR.y()],K:[HM,GK.sal,()=>PZ.k.sal()],G1:[HM,TOR.G.sal,()=>VM.sal(VM.cl.V)],G2:[HM,GN.sal,()=>VM.sal(VM.cl.COM)]};
const CO={h:.095,s:.026}; // los cables bajan poco a poco hasta la mesa y dan curvas amplias
function cable(k){if(!LK)return;const [H,a,b]=CB[k];H.set(k,a(),b(),VIA[LK][k],CO)}
// el camino de la corriente por las patillas de cada resistencia
function caminos(){RR.forEach((r,i)=>{const m=r.g.matrixWorld,s=r.cur.s,q=piCod([[-s,-.0040,0],[-s,0,0],[s,0,0],[s,-.0040,0]].map(p=>V3(...p).applyMatrix4(m).toArray()),.0011);q.L=q.getLength();HR.c[String(i+1)]=q});COR.pon();for(const k in COR.L){const e=COR.L[k];if(e.c)e.m.uniforms.uL.value=e.c.L*5}COF.pon();COM_.pon()}
function layout(){LK=ciDis();const L=LAY[LK];HOJ.tam(L.he||1);for(const [k,o] of[['src',SRC],['am',AM],['vm',VM],['pla',PLA],['caj',CAJ],['hoj',HOJ]])o.sit(...L[k]);const W=PLA.W;RR.forEach((r,i)=>r.pon(rdEn(W,i)));PZ.r.pon(rdMu(W,'r',...L.d.r));PZ.b.pon(rdMu(W,'b',...L.d.b));PZ.y.pon(rdMu(W,'a',...L.d.y));PZ.k.pon(rdMu(W,'k',...L.d.k));{const m=mul(CAJ.W,CAJ.bn.n);GK.pon(m,(L.gb||GB)[0]);GN.pon(mul(m,GK.m),L.gi[0])}lleva(false);for(const k in CB)cable(k);caminos();
 for(const [k,o] of[['am',AM],['vm',VM]]){const p=hacia(o.W,RTP[0],0,L.rt||RTP[1]);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y}
 const s=SRC.red();HN.set('N',...redS(s,s.p.x-.012,[[s.p.x-.004,s.p.z-.060]]))}
/* ================= la potencia de la carga (vista añadida) ================= */
// Las resistencias puestas de la caja se calientan: bajo cada interruptor de los de dentro, un resplandor según la potencia que recibe esa resistencia, respecto de la mayor que puede dar el circuito
const PTC=(()=>{const P=[],Q=[],K=[],I=[],R=.0170,y=mm(CD.yp+.35);CAJ.J.forEach(([f,c],i)=>{const x=mm(CDu(CD.u[c])),z=mm(CDv(CD.v[f]+9.6));for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(x+a*R,y,z+b*R);Q.push(a,b);K.push(0)}const q=4*i;I.push(q,q+2,q+1,q,q+3,q+2)});
 const g=new THREE.BufferGeometry(),A=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',A(P,3));g.setAttribute('of',A(Q,2));g.setAttribute('al',A(K,1));g.setIndex(I);
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,vertexShader:'attribute vec2 of;attribute float al;varying vec2 vO;varying float vA;void main(){vO=of;vA=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vO;varying float vA;void main(){float r=length(vO),h=max(0.,1.-r);h*=h;float k=h*vA;gl_FragColor=vec4(mix(vec3(.80,.03,.0),mix(vec3(1.,.42,.04),vec3(1.,.96,.70),smoothstep(.45,.85,k)),smoothstep(.06,.45,k)),clamp(k*3.4,0.,.97)*step(.001,vA));}'}),q=augN(new THREE.Mesh(g,m));q.renderOrder=7;q.frustumCulled=false;CAJ.g.add(q);q.visible=false;
 return {q,pon(I2,Pm){const a=g.attributes.al;for(let i=0;i<28;i++){const r=CAJ.on[i]?(CAJ.J[i][0]+1)*DEC[CAJ.J[i][1]]:0,v=Pm>0?Math.pow(Math.min(1,I2*r/Pm),.55):0;for(let k=0;k<4;k++)a.array[4*i+k]=v}a.needsUpdate=true}}})();
/* ================= vistas ================= */
const VW={S:[-.02,.56],T:[0,.66],P:[-.02,.56]};
function applyState(){SRC.V.pon(S.v);S.pos.forEach((id,i)=>sel(i,id));CAJ.pon(puesta(),true);if(LK){lleva(false);caminos()}mide();invalidate()}
let AN=false;
function paso(dt){let mv=VL.anda(dt);if(mv){COM_.pon();mide()}if(CAJ.anda(dt))mv=true;
 if(AUGON){NUD.ver(box.clientHeight/(2*dist*Math.tan(CAM.fov*DEG/2)));{const n=NOW,Pm=n.Vt*n.Vt/(4*n.Rt);PTC.pon(S.m>0&&quieto()?n.I*n.I:0,Pm)}const a=COR.anda(true,dt),b=COF.anda(true,dt),c=COM_.anda(quieto(),dt);if(a||b||c)mv=true}else if(AN){COR.anda(false,0);COF.anda(false,0);COM_.anda(false,0);mv=true}AN=AUGON;return mv}
function augSync(){NUD.visible=PTC.q.visible=AUGON;invalidate()}
function reinicio(){ILI=1;S=initState();applyState();fueL();mcSync()}
function sesLoad(s,x,f){const v=(a,n,m)=>Array.isArray(a)&&a.length===n&&a.every(q=>Math.abs(q)<=m);if(!(v(x.d,6,.05)&&v(x.c,28,.011)&&Math.abs(x.k-1)<.04))return;LAB={d:x.d.map(Number),c:x.c.map(Number),k:+x.k};const D=initState();S=D;S.m=Math.round(f('m',0,2,2));S.v=Math.round(f('v',0,18,10)*10)/10;if(Array.isArray(s.r)&&s.r.length===28)S.r=s.r.map(q=>q?1:0);S.pos=D.pos.map((d,i)=>Array.isArray(s.pos)&&podP(s.pos[i])?s.pos[i]:d)}
/* ================= piezas que se manejan ================= */
// la caja, de cerca, con las dos clavijas dentro del cuadro
const vCaja=()=>{const v=CAJ.vista();v[0]=hacia(CAJ.W,0,.030,.004);v[1]*=.99;v[3]=1.08;return v};
const KEYS={src:{dbl:()=>[hacia(SRC.W,0,.100,0),.46,SRC.g.rotation.y,.26]},pla:{dbl:()=>[hacia(PLA.W,.036,.012,.004),.200,PLA.g.rotation.y,.80]},hoj:{dbl:()=>HOJ.vista()},caj:{tap(h){const i=CAJ.cual(h.point);if(i>=0)pasa(i)},dbl:()=>vCaja()},tor:{tap(){setM(S.m===0?2:0)},dbl:()=>vCaja()}},HLG={sv:[SRC.V.B],re:[CAJ.S]};
PM_.forEach((o,i)=>polK(o,id=>setDial(i,id)));tag(SRC.B,'src');for(const q of[SRC.V,SRC.A]){tag(q.B,'src');q.d.userData.k='src'}mandoK('sv',SRC.V,{get:()=>S.v,set:setV,p:.1,r:.5},KEYS.src.dbl);tag(PLA.B,'pla');tag(HOJ.B,'hoj');for(const k in PZ)tag(PZ[k].B,'pla');for(const r of RR)tag(r.B,'pla');tag(CAJ.B,'caj');tag(CAJ.S,'caj');tag(GK.B,'caj');tag(GN.B,'caj');tag(TOR.B,'tor');tag(TOR.G.B,'tor');
/* ================= lecturas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},PIN=mkPin('pinL','','Pantallas de los polímetros',{cls:'lect fix lcds'});PIN.el.append(repite(fig('<i>I</i>',AM.L.dom()),AM.L),repite(fig('<i>V</i><sub>AB</sub>',VM.L.dom()),VM.L));ventanitas(PIN,{movil:['vfi','vfd']});
/* ================= panel ================= */
mcTabs([[0,'Abierto'],[1,'Corto'],[2,'Carga']],()=>S.m,setM,'Qué hay entre A y B');
const kO=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,v>9999?' ':'')+' Ω',esc=(v,n)=>Math.pow(10,Math.max(0,Math.floor(Math.log10(Math.max(1,v))+1e-9)+1-n)); // esc: una unidad de la cifra n de v
// deslizador en escala logarítmica: al arrastrar, valores de dos cifras; con − y +, de uno en uno en la tercera
mcSl(()=>({l:()=>'<i>R</i><sub>e</sub> <span class="ll">= </span><b>'+kO(valN(puesta()))+'</b>',n:'Resistencia de la caja de décadas',a:1,b:4,s:.002,f:.002,g:()=>cl(Math.log10(Math.max(1,valN(puesta()))),1,4),w(u){const c=valN(puesta()),d=u-this.g();let v;if(Math.abs(Math.abs(d)-.002)<1e-7)v=c+Math.sign(d)*esc(c,3);else{v=Math.pow(10,u);const e=esc(v,2);v=Math.round(v/e)*e}setR(v)},hl:'re'}));
mcSl(()=>({l:()=>'Fuente',n:'Tensión de la fuente',a:0,b:18,s:.1,f:.1,g:()=>S.v,w:setV,hl:'sv'}));
polB([['<i>I</i>',AM],['<i>V</i><sub>AB</sub>',VM]],{h:()=>'<span>Caja</span>',on(){zoomTo('caj',...vCaja())}});ponEsq('hoj');
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HN,SRC,AM,VM,PLA,HOJ,CAJ,RR,PZ,TOR,GK,NUD,PTC,HF,HM,COR,COF,COM_,VL,LAY,VIA,layout,cable,setM,setR,setV,setDial,pasa,mide,NOW:()=>NOW,valN,valR,lisR,Rr,VF0,rdTh,rdRes,quieto,mov:()=>!quieto()||CAJ.S&&CAJ.anda(0),lcd:()=>[AM.L.s,VM.L.s],nuevo(){LAB=newLab();applyState()}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({caj:h=>CAJ.cual(h.point)<0});
