//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: lo que se aparta cada resistencia del valor que lleva marcado (todas son del 5 %) y la escala del mando de la fuente
function newLab(){const u=k=>(rnd()-.5)*2*k;return {d:RDH.map(()=>RDV.map(()=>u(.042))),k:1+u(.03)}}
let LAB=newLab();const SESV=1;
// part: 0, los componentes por separado; 1, el circuito. m: lo que se mide en la 0 (R₁ a R₆, o 6, la fuente); q: lo que se mide en la 1 (V en vacío, I de cortocircuito, R sin la fuente). v: mando de la fuente (V); r: valor marcado de cada resistencia; pos: selector del polímetro; d: último alcance usado de cada función
const initState=()=>({part:0,m:0,q:0,v:10,r:[0,2,1,3,4,5],pos:'OHM2k',d:{OHM:'OHM2k',DCV:'DCV20',DCA:'DCA20m'}});let S=initState();
/* ================= física ================= */
const RSH=1,RVM=1e7,Rr=i=>RDV[S.r[i]]*(1+LAB.d[i][S.r[i]]); // resistencia del polímetro como amperímetro y como voltímetro
// La fuente: con su interruptor de detrás apagado no da nada. ILI: el límite de su mando de corriente (A); a cero, tampoco, y se enciende su piloto rojo. Los circuitos de esta práctica piden unos miliamperios: en cuanto se sube un poco, no limita
let ILI=1;const VF0=()=>SRC.sinRed||ILI<.004?0:S.v*LAB.k,fueL=()=>{SRC.lim(!SRC.sinRed&&ILI<.004&&S.v>0);mide();invalidate()};VIVO['src.mando']=v=>{ILI=v;fueL()};SRC.alRed=fueL;
let NOW={I:[0,0,0,0,0,0],I0:0,IL:0,E:0,Ri:Infinity},RUI=1;
const quieto=()=>!VL.n&&(CLA.u===0||CLA.u===1);
// el polímetro ve entre sus dos pinzas una fuente E con una resistencia Ri en serie
function mide(){const p=podP(S.pos),mA=CLA.u===1,vo=CLA.u===0,R=[0,1,2,3,4,5].map(Rr);let E=0,Ri=Infinity,I=[0,0,0,0,0,0],I0=0,IL=0;const it=vo&&p.fn==='OHM'?3e-4:0;
 if(quieto()){if(!S.part){if(S.m<6){Ri=R[S.m];I[S.m]=it;IL=-it}else{E=VF0();Ri=.05}}else if(S.q<2){const r=rdRes(R,VF0(),mA?RSH:RVM);E=rdRes(R,VF0(),1e12).A;Ri=rdTh(R);I=r.I;I0=r.I0;IL=mA?r.IL:0}else{const r=rdRes(R,0,1e12,it);Ri=rdTh(R);I=r.I;IL=-it}}
 NOW={I,I0,IL,E,Ri};const a=isFinite(Ri),v=p.fn==='DCV'?(vo&&a?E*RVM/(RVM+Ri)*RUI:0):p.fn==='DCA'?(mA&&a&&p.id!=='DCA10'?E/(Ri+RSH)*RUI:0):p.fn==='OHM'?(vo&&a&&!E?Ri*RUI:null):p.fn==='CAP'&&a?null:0;
 const k=.004;I.forEach((q,i)=>COR.set(String(i+1),q/k));COF.set('R',I0/k);COF.set('B',-I0/k);COM_.set('Y',-IL/k);COM_.set('K',IL/k);if(VM.lee(v)){refresca();return true}return false}
setInterval(()=>{if(document.hidden)return;RUI=1+(Math.random()-.5)*3e-4;mide()},1100);
/* ================= dónde va cada pieza ================= */
// sitio de cada aparato: [x, z, giro]. rf, bf y pu: dónde descansan en la mesa las pinzas de la fuente y el cable corto; d: hacia dónde sale el cable de cada pinza y cuánto sube. S: pantalla apaisada; W: ventana ancha y baja; T: móvil en vertical
const LAY={S:{src:[-.130,-.040,.06],vm:[.168,.050,-.10],pla:[.030,.112,0],hoj:[-.156,.118,.03],rf:[.020,.052,-2.3],bf:[-.030,.060,-2.2],pu:[-.012,.170,.25],d:{r:[-2.30,.32],b:[-2.15,.30],y:[1.50,.30],v:[1.62,.34],k:[1.48,.26]}},
 W:{src:[-.225,-.040,.07],vm:[.128,.022,-.10],pla:[-.006,.080,0],hoj:[-.010,-.045,0],he:1.15,rf:[-.106,.048,-2.3],bf:[-.142,.056,-2.2],pu:[-.112,.108,.25],d:{r:[-1.90,.30],b:[-1.72,.28],y:[1.50,.30],v:[1.62,.34],k:[1.48,.26]}},
 // en vertical, la placa va sola en el centro; delante, la hoja y el polímetro, con un cable a cada lado
 T:{src:[-.035,-.16,0],vm:[.110,.225,-.05],pla:[-.036,.05,0],hoj:[-.070,.238,0],rf:[.040,-.030,-2.6],bf:[-.085,-.035,2.4],pu:[-.080,.128,.1],d:{r:[-3.0,.32],b:[-2.75,.32],y:[1.55,.30],v:[1.9,.34],k:[.35,.26]}}};let LK='';
// por dónde pasa en la mesa el cable de cada pinza, si hace falta decirlo: puesta en su sitio y, con m, quitada; Yv: la del polímetro, en V₀; Yi, con su clavija en la hembrilla de los miliamperios
const VIA={W:{K:[[.140,.024,.070],[.148,.018,.095]]},S:{B:[[-.092,.030],[-.050,.066]],Bm:[[-.100,.018],[-.086,.022]],K:[[.182,.082],[.202,.106],[.192,.134]]},T:{Y:[[.152,.272],[.180,.235],[.176,.110],[.116,.030]],Yi:[[.126,.292],[.182,.250],[.176,.110],[.116,.030]],Yv:[[.152,.272],[.180,.235],[.176,.110],[.095,.010]],K:[[.104,.272],[.046,.245],[.048,.150]]}};
const VL=rdVu(),AH={};
const sitios=()=>{const L=LAY[LK],W=PLA.W,c=S.part===1,sf=c&&S.q===2,o={};
 for(let i=0;i<6;i++){const u=c?'c':S.m===i?'m':'h';o['r'+i]=[u,()=>u==='c'?rdEn(W,i):u==='m'?rdEn(W,5):HOJ.en(i,rdEn(W,i).s)]}
 const V=VIA[LK],pv=(P,v)=>{P.v=v;return P};o.y=[!c&&S.m===6?'v':'a',()=>!c&&S.m===6?pv(rdMu(W,'v',...L.d.v),V.Yv):pv(rdMu(W,'a',...L.d.y),V.Y)];o.k=['k',()=>pv(rdMu(W,'k',...L.d.k),V.K)];
 o.r=[sf?'m':'p',()=>sf?pv(rdMe(...L.rf),V.Rm):pv(rdMu(W,'r',...L.d.r),V.R)];o.b=[sf?'m':'p',()=>sf?pv(rdMe(...L.bf),V.Bm):pv(rdMu(W,'b',...L.d.b),V.B)];o.w=[sf?'p':'m',()=>sf?PUE.en(W):PUE.me(...L.pu)];return o};
const PIE={y:PZ.y,k:PZ.k,r:PZ.r,b:PZ.b,w:PUE};RR.forEach((r,i)=>PIE['r'+i]=r);
// las lleva a su sitio: de golpe (al abrir y al cambiar la ventana) o por el aire, cada una a su tiempo
function lleva(vuela){const o=sitios();if(!vuela)VL.L.clear();let n=0;const sale=[],entra=[];
 for(const k in o){if(vuela&&AH[k]===o[k][0])continue;const an=AH[k];AH[k]=o[k][0];if(!vuela){PIE[k].pon(o[k][1]());continue}const r=k[0]==='r'&&k.length>1;(r?(o[k][0]==='h'?sale:entra):k==='w'?(o[k][0]==='m'?sale:entra):(o[k][0]==='m'?sale:entra)).push([k,an])}
 if(!vuela)return;const P=PLA.g.position,ax=k=>{const g=PIE[k].g;return V3(0,0,.013).applyQuaternion(g.quaternion)};
 // primero sale lo que sobra y después entra lo que falta
 const paso_=sale.length+entra.length>4?.22:.12,t1=sale.length?.40+paso_*(sale.length-1):0;
 const va=(k,d)=>{const b=o[k][1](),pi=k.length===1&&k!=='w',f={d,fin(){if(pi&&o[k][0]!=='m')SON.tope(P,.8)}}; // una pinza que muerde un hilo
  if(pi){f.ea=ax(k).add(V3(0,.006,0));f.eb=V3(0,0,.013).applyQuaternion(b.q).add(V3(0,.006,0));f.h=.022}VL.va(k,PIE[k],b,f)};
 sale.forEach(([k],i)=>va(k,paso_*i));entra.sort((a,b)=>(a[1]==='m')-(b[1]==='m')?(b[1]==='m')-(a[1]==='m'):0).forEach(([k],i)=>va(k,t1*(sale.length?.8:0)+paso_*i));n=sale.length+entra.length;return n}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()},que=()=>S.part?['DCV','DCA','OHM'][S.q]:S.m<6?'OHM':'DCV';
// el selector va a la función que hace falta, en el último alcance que se usó en ella
function funcion(){const f=que();if(podP(S.pos).fn!==f)alcance(S.d[f])}
// sin pasar por VM.set, que enseñaría un instante la lectura anterior en el alcance nuevo
const sel=id=>{VM.pos=id;VM.gs.rotation.z=-podP(id).an*DEG};
function alcance(id){if(S.pos===id)return;S.pos=id;const f=podP(id).fn;if(S.d[f])S.d[f]=id;sel(id);SON.dial(VM.g.position)}
const cambio=()=>{funcion();rotM();lleva(true);mide();sig()};
function setPart(p){if(p===S.part)return;S.part=p;cambio()}
function setM(m){if(m===S.m&&!S.part)return;S.part=0;S.m=m;cambio()}
function setQ(q){if(q===S.q&&S.part)return;S.part=1;S.q=q;cambio()}
function setDial(id){if(S.pos===id)return;alcance(id);mide();sig()}
function setV(v){v=cl(Math.round(v*10)/10,0,18);if(v===S.v)return;S.v=v;SRC.V.pon(v);fueL();sig()}
// cambiar una resistencia por otra: se levanta de su sitio y vuelve otra a él
const SLT=RR.map(()=>0);
function setR(i,j){j=cl(Math.round(j),0,RDV.length-1);if(j===S.r[i])return;S.r[i]=j;if(!SLT[i])SLT[i]=1e-6;mide();sig()}
function salta(dt){let mv=false;SLT.forEach((u,i)=>{if(!u)return;mv=true;const k='r'+i,a=u;let b=Math.min(1,u+dt/.55);if(a<.5&&b>=.5){RES.pinta(i,RDV[S.r[i]])}if(VL.L.has(k)){if(b>=.5)RES.pinta(i,RDV[S.r[i]]);b=b>=1?0:b;SLT[i]=b;return}const P=sitios()[k][1]();P.p.y+=.034*Math.sin(Math.PI*b);if(b>=1){SLT[i]=0;if(RES.v[i]!==RDV[S.r[i]])SLT[i]=1e-6}else SLT[i]=b;RR[i].pon(P)});return mv}
/* ================= cables ================= */
const EX={R:()=>[SRC.sal(SRC.cl.p),PZ.r],B:()=>[SRC.sal(SRC.cl.n),PZ.b],Y:()=>[CLA.sal(),PZ.y],K:()=>[VM.sal(VM.cl.COM),PZ.k]};
const CO={h:.090,s:.024}; // los cables bajan poco a poco hasta la mesa y dan curvas amplias
function cable(k){if(!LK)return;const [a,z]=EX[k](),w=k==='Y'&&CLA.s&&VIA[LK].Yi;let v=z.cur.v;if(w&&v)v=v.map((p,i)=>p.map((x,j)=>x+(w[i][j]-x)*CLA.s));(k==='R'||k==='B'?HF:HM).set(k,a,z.sal(),v,CO)}
// rótulos en la mesa, delante del polímetro: lo que mide en cada caso
const RT=['OHM','DCV','DCA'].map((f,i)=>Object.assign(rotC(['RESISTENCIA','TENSIÓN','CORRIENTE'][i],[.095,.105,.100][i]),{f})),RTP={S:[-.014,.004],W:[-.014,.004],T:[0,.050]},rotM=()=>{const f=que();for(const r of RT)r.visible=r.f===f};
// el camino de la corriente por las patillas de cada resistencia
function caminos(){RR.forEach((r,i)=>{const m=r.g.matrixWorld,s=r.cur.s,q=piCod([[-s,-.0040,0],[-s,0,0],[s,0,0],[s,-.0040,0]].map(p=>V3(...p).applyMatrix4(m).toArray()),.0011);q.L=q.getLength();HR.c[String(i+1)]=q});COR.pon();for(const k in COR.L){const e=COR.L[k];if(e.c)e.m.uniforms.uL.value=e.c.L*5}COF.pon();COM_.pon()}
function layout(){LK=ciDis();const L=LAY[LK];HOJ.tam(L.he||1);for(const [k,o] of[['src',SRC],['vm',VM],['pla',PLA],['hoj',HOJ]])o.sit(...L[k]);CLA.pon(S.part===1&&S.q===1?1:0);lleva(false);for(const k in EX)cable(k);caminos();{const s=SRC.red();HN.set('N',...redS(s,s.p.x-.012,[[s.p.x-.004,s.p.z-.060]]))}
 for(const r of RT){const p=hacia(VM.W,RTP[LK][0],0,RTP[LK][1]);r.position.set(p.x,.0003,p.z);r.rotation.y=VM.g.rotation.y}}
/* ================= vistas ================= */
const VW={S:[-.02,.56],T:[0,.62],P:[-.02,.56]};
function applyState(){rotM();SLT.fill(0);SRC.V.pon(S.v);sel(S.pos);S.r.forEach((j,i)=>RES.pinta(i,RDV[j]));CLA.pon(S.part===1&&S.q===1?1:0);if(LK){lleva(false);cable('Y');caminos()}mide();invalidate()}
function paso(dt){let mv=VL.anda(dt);if(salta(dt))mv=true;const z=S.part===1&&S.q===1?1:0;
 if(CLA.u!==z){const d=z-CLA.u,q=dt/1.3;if(CLA.u===0||CLA.u===1)SON.saca(VM.g.position);CLA.pon(Math.abs(d)<=q?z:CLA.u+Math.sign(d)*q);cable('Y');if(CLA.u===z)SON.enchufa(VM.g.position);mv=true}
 if(mv){caminos();mide()}
 if(AUGON){NUD.ver(box.clientHeight/(2*dist*Math.tan(CAM.fov*DEG/2)));const q=!mv||quieto(),a=COR.anda(q,dt),b=COF.anda(q,dt),c=COM_.anda(q,dt);if(a||b||c)mv=true}else if(AN){COR.anda(false,0);COF.anda(false,0);COM_.anda(false,0);mv=true}AN=AUGON;return mv}
let AN=false;
function augSync(){NUD.visible=AUGON;invalidate()}
MC.push(()=>{const k=S.part+':'+S.m;if(NUD._k===k)return;NUD._k=k;NUD.parte(S.part,S.m)});
function reinicio(){ILI=1;S=initState();applyState();fueL();mcSync()}
function sesLoad(s,x,f){if(!(Array.isArray(x.d)&&x.d.length===6&&x.d.every(q=>Array.isArray(q)&&q.length===RDV.length&&q.every(v=>Math.abs(v)<=.05))&&Math.abs(x.k-1)<.04))return;LAB={d:x.d.map(q=>q.map(Number)),k:+x.k};const n=(k,a,b,d)=>Math.round(f(k,a,b,d)),D=initState(),r=Array.isArray(s.r)?s.r:[];S=D;S.part=n('part',0,1,0);S.m=n('m',0,6,0);S.q=n('q',0,2,0);S.v=Math.round(f('v',0,18,10)*10)/10;S.r=D.r.map((d,i)=>{const v=Math.round(+r[i]);return v>=0&&v<RDV.length?v:d});for(const k in D.d)if(s.d&&podP(s.d[k])&&podP(s.d[k]).fn===k)S.d[k]=s.d[k];S.pos=podP(s.pos)?s.pos:S.d[que()]}
/* ================= piezas que se manejan ================= */
const KEYS={src:{dbl:()=>[hacia(SRC.W,0,.100,0),.46,SRC.g.rotation.y,.26]},pla:{dbl:()=>[hacia(PLA.W,.036,.012,.004),.200,PLA.g.rotation.y,.80]},hoj:{dbl:()=>HOJ.vista()}},HLG={sv:[SRC.V.B]};
polK(VM,setDial);tag(SRC.B,'src');for(const q of[SRC.V,SRC.A]){tag(q.B,'src');q.d.userData.k='src'}mandoK('sv',SRC.V,{get:()=>S.v,set:setV,p:.1,r:.5},KEYS.src.dbl);tag(PLA.B,'pla');tag(HOJ.B,'hoj');tag(PUE.B,'pla');for(const k in PZ)tag(PZ[k].B,'pla');
RR.forEach((r,i)=>{const k='r'+i;KEYS[k]={tap(){if(!S.part)setM(i)},dbl:()=>[r.g.position.clone(),.105,0,.90]};tag(r.B,k);HLG[k]=[r.B]});
KEYS.cla={tap(){if(S.part===1&&S.q<2)setQ(S.q?0:1)},dbl:()=>VM.vista()};tag(CLA.B,'cla');
/* ================= lectura ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},PIN=mkPin('pinL','','Pantalla del polímetro',{cls:'lect fix lcds'}),FGL=repite(fig('',VM.L.dom()),VM.L);PIN.el.append(FGL); // solo sale donde la pantalla del polímetro queda demasiado pequeña para leerla

const ROT=['<i>V</i><sub>AB</sub>','<i>I</i><sub>cc</sub>','<i>R</i><sub>AB</sub>'],RI=i=>'<i>R</i><sub>'+(i+1)+'</sub>',QUE=()=>S.part?ROT[S.q]:S.m<6?RI(S.m):'<i>V</i><sub>0</sub>';
MC.push(()=>{const t=QUE();if(FGL._t!==t){FGL._t=t;FGL.lastChild.innerHTML=t}});ventanitas(PIN,{movil:['vfi','vfd']});
/* ================= panel ================= */
partes([['1','componentes'],['2','circuito']],()=>S.part,setPart);
const C1=[0,1,2,3,4,5].map(i=>[i,RI(i)]).concat([[6,'<i>V</i><sub>0</sub>']]),C2=ROT.map((t,i)=>[i,t]);
mcCx(()=>S.part?{L:C2,cur:()=>S.q,go:setQ,lab:'Qué mide el polímetro en el circuito'}:{L:C1,cur:()=>S.m,go:setM,lab:'Qué mide el polímetro'},7);
const kO=v=>String(v/1000).replace('.',',')+' kΩ';
mcSl(()=>!S.part&&S.m<6?{l:()=>RI(S.m)+' = <b>'+kO(RDV[S.r[S.m]])+'</b>',n:'Valor marcado de R'+(S.m+1),a:0,b:RDV.length-1,s:1,f:1,g:()=>S.r[S.m],w:v=>setR(S.m,v),hl:'r'+S.m}:{l:()=>'Fuente',n:'Tensión de la fuente',a:0,b:18,s:.1,f:.1,g:()=>S.v,w:setV,hl:'sv'});
polB([['Polímetro',VM]],{h:()=>'<span>Placa</span>',on(){zoomTo('pla',...KEYS.pla.dbl())}});ponEsq('hoj');
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,HN,SRC,VM,PLA,HOJ,NUD,RR,PZ,PUE,CLA,HF,HM,COR,COF,COM_,VL,LAY,VIA,layout,cable,setPart,setM,setQ,setR,setV,setDial,mide,NOW:()=>NOW,Rr,VF0,rdTh,rdRes,quieto,mov:()=>!quieto()||SLT.some(u=>u),lcd:()=>VM.L.s,nuevo(){LAB=newLab();applyState()}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({cla:()=>!(S.part===1&&S.q<2)});RR.forEach((r,i)=>dclPon({['r'+i]:()=>!!S.part||S.m===i}));
