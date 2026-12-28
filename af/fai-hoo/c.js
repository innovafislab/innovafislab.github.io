/* ================= estado y física: la misma que en la simulación con código ================= */
// Suelto, el muelle oscila con ω² = k/(m + m0): con la masa colgada m se mueven también la varilla y una parte del propio muelle (m0). En reposo, mg = kx
const GR=9.81,AMP=.010,LAB={c:COD.c||''},SESV=1,kM=k=>k?HP.kb:HP.kr,m0=k=>k?HP.m0b:HP.m0r,masa=(k,n)=>{let m=HP.mp;for(let i=0;i<n;i++)m+=(k?HP.wb:HP.wr)[i];return m},alarga=(k,n)=>masa(k,n)*GR/kM(k),amp=(k,n)=>Math.min(AMP,.75*alarga(k,n)),hPila=(k,n)=>POR.h+n*HPE[k],XMX=Math.max(alarga(0,NP),alarga(1,NP))+AMP;
// AMP: lo que se baja la masa antes de soltarla, un centímetro; con poco peso se baja menos (amp), tres cuartos de lo que alarga el muelle: al subir, el muelle sigue estirado, porque en reposo sus espiras ya se tocan
// k: muelle (0, rojo; 1, azul); n: pesas; b: el portapesas, en la balanza (1) o colgado (0); ba: lo que se ha pulsado en ella; r: 0, en reposo; 1, la mano coge la masa y la baja; 2, oscilando; pa: todo parado. Al abrir, ya oscila y el cronómetro corre
const initState=()=>({k:0,n:2,r:2,pa:0,b:0,ba:balE()});let S=initState();
// k: el tubo que cuelga; x: alargamiento; y: lo que se aparta del equilibrio al oscilar; tr: cambio de tubo en marcha (0…1); a[i]: por dónde va la pesa i (0, en la mesa; 1, en el portapesas); ct: cronómetro (s) y on: si corre; cnt: oscilaciones; b: camino del portapesas del muelle (0) a la balanza (1), y w, lo que pesa sobre ella (g); lo: bajada de la mano, desde xl; fi: lo que lleva abajo antes de soltar; st: la mano la para (0…1), desde y0 y con v0
const D={k:0,x:0,v:0,y:0,tr:0,ok:0,a:Array(NP).fill(0),ct:0,on:false,cnt:0,lo:0,xl:0,fi:0,st:0,y0:0,v0:0,t:0,b:0,w:0};
const BALM=balM(BAL,()=>S.ba);
// la mano: coge por abajo lo que cuelga, a la altura de la base del portapesas. Llega y se va por donde tiene los dedos abiertos: así no la cruza ninguno. Al soltarla se aparta deprisa (VMN), porque la masa sube y baja en tres décimas
const PMN=V3(),VMN=2,GMA=guion(MAN,D,()=>PMN.set(0,HA-HT.g-D.x-POR.L+.0060,0),V3(.70,.50,.52));
const enP=()=>D.a.reduce((s,v)=>s+(v>=1?1:0),0),quieto=()=>!D.tr&&D.k===S.k,pesOk=()=>D.a.every((v,i)=>v===(i<S.n?1:0));
function paso(dt){if(dt<=0)return true;let mv=false;D.t+=dt;if(CR.paso(dt))mv=true;
 if(S.pa){wSync();return mv}
 if(D.on){D.ct=Math.min(5999.99,D.ct+dt);mv=true}
 // a la balanza y de vuelta, con las pesas que lleve. Al descolgarlo, el muelle queda libre; al colgarlo, vuelve a estirarse
 {const q=S.b?1:0;if(D.b!==q&&!D.tr){if(D.b===1-q)camino(q?D.x:0);D.b=q?Math.min(1,D.b+dt/1.5):Math.max(0,D.b-dt/1.5);D.fr=1;mv=true;if(D.b===q)mcSync()}
  const w=D.b===1?masa(D.k,enP())*1000:0;if(D.w!==w){D.w+=(w-D.w)*Math.min(1,dt*9);if(Math.abs(D.w-w)<.012)D.w=w;mv=true}if(BALM.pon(D.w))mv=true}
 // cambio de tubo: primero se quitan las pesas; después, el portapesas a la mesa y los tubos se cambian el sitio
 const tn=D.tr||D.k!==S.k?0:S.n,vp=dt/(D.k!==S.k?.42:.62),so=D.k!==S.k?.72:.62;
 if(!D.tr)for(let i=0;i<NP;i++){const on=i<tn,v=D.a[i];if(on&&v<1&&(i===0||D.a[i-1]>=(v>0?0:1-so))){const w=Math.min(1,v+vp);D.a[i]=i>0&&w>=1&&D.a[i-1]<1?.9999:w;mv=true}else if(!on&&v>0&&(i===NP-1||D.a[i+1]<=(v<1?1:so))){D.a[i]=Math.max(0,v-vp);mv=true}}
 if(!D.tr&&D.k!==S.k&&D.a.every(v=>v===0)){D.tr=1e-6;D.ok=D.k}
 if(D.tr){D.tr+=dt/2.1;mv=true;if(D.tr>=.5&&D.k===D.ok)D.k=1-D.ok;if(D.tr>=1){D.tr=0;D.x=0;D.v=0;mcSync()}}
 else{const n=Math.max(1,Math.ceil(dt/.0025)),h=dt/n,m=D.b>0?0:masa(D.k,enP()),K=kM(D.k),xe=m*GR/K,me=m+m0(D.k),om2=K/me;
  if(D.ti){D.x+=(D.xt-D.x)*Math.min(1,dt*28);D.v=0;mv=true}
  else if(D.st){// la mano la para, sin tirones, en su sitio de reposo
   const u=D.st=Math.min(1,D.st+dt/.30),c=1-u;D.x=xe+D.y0*c*c*(1+2*u)+D.v0*.30*u*c*c;D.v=0;mv=true;if(u>=1){D.st=0;if(S.r!==1)GMA.suelta()}}
  else if(S.r===2){// de un extremo a otro sin perder amplitud; cuenta una oscilación cada vez que vuelve al punto más bajo
   for(let i=0;i<n;i++){const vn=D.v-om2*D.y*h,yn=D.y+vn*h;if(D.v>0&&vn<=0)D.cnt++;D.v=vn;D.y=yn}D.x=xe+D.y;mv=true}
  else if(S.r===1&&GMA.cogida){// la mano la baja y la suelta: el cronómetro arranca
   if(!D.lo)D.xl=D.x;D.lo=Math.min(1,D.lo+dt/.34);if(D.lo>=1)D.fi+=dt;const xb=xe+amp(D.k,enP());D.x=D.xl+(xb-D.xl)*ease(D.lo);D.v=0;mv=true;if(D.fi>=.08){S.r=2;D.x=xb;arranca();GMA.suelta();mcSync()}}
  else{if(S.r===1){D.fr=1;mv=true;if(quieto()&&pesOk()&&!D.b)GMA.coge()}const z=D.fr?.55:.13,c=2*z*Math.sqrt(K*me);for(let i=0;i<n;i++){D.v+=(m*GR-K*D.x-c*D.v)/me*h;D.x+=D.v*h;if(D.x<0){D.x=0;D.v=0}}if(Math.abs(D.v)<3e-4&&Math.abs(D.x-xe)<4e-6){D.x=xe;D.v=0;D.fr=0}else mv=true}}
 if(GMA.paso(D.mn[0]===2&&S.r?dt*VMN:dt))mv=true;
 wSync();return mv}
function arranca(y=amp(D.k,enP())){D.y=y;D.v=0;D.cnt=0;D.ct=0;D.on=true;CR.libre()}
/* ================= todo en su sitio ================= */
const arco=(a,b,t,al)=>{const s=ease(t);return a.clone().lerp(b,s).add(V3(0,al*Math.sin(Math.PI*s),0))},Q0=new THREE.Quaternion(),sst2=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},C0=V3(0,HA,0);
// del gancho del muelle, que está x0 más abajo que en reposo, al plato de la balanza: sube lo justo para descolgarse, sale hacia delante y pasa por delante del soporte
let PBC=null;function camino(x0){BAL.g.updateMatrixWorld(true);const a=V3(0,HA-HT.g-x0-POR.L,0),b=BAL.plato(),s=Math.sign(b.x),y=Math.max(a.y+.012,.085);PBC=new THREE.CatmullRomCurve3([a,a.clone().add(V3(0,.007,.003)),V3(s*.012,y,.050),V3(b.x*.55,(y+b.y+.070)/2,Math.max(.075,b.z+.03)),V3(b.x-s*.006,b.y+.045,b.z+.008),b],false,'centripetal')}
function wSync(){const s=D.tr,xx=s?0:D.x;
 for(let k=0;k<2;k++){const g=TUB[k].g,r=REP[k];let t=1;if(s)t=k===D.ok?cl((s-.12)/.46,0,1):1-cl((s-.42)/.46,0,1);else if(k===D.k)t=0;
  // al descolgarlo sube un poco y se aparta de la nuez hacia delante; después baja a la mesa y se tumba
  if(t<=0){g.position.copy(C0);g.quaternion.copy(Q0)}else if(t>=1){g.position.copy(r.p);g.quaternion.copy(r.q)}else{const u=sst2(0,1,t),f=sst2(0,.30,t);g.position.copy(C0).lerp(r.p,sst2(.12,1,t)).add(V3(.012*Math.sin(Math.PI*t),.010*Math.sin(Math.PI*f*.5)*(1-u)+.05*Math.sin(Math.PI*u),.050*Math.sin(Math.PI*t)));g.quaternion.copy(Q0).slerp(r.q,sst2(.18,.98,t))}
  TUB[k].set(!s&&k===D.k?D.x:0)}
 {const C=V3(0,HA-HT.g-xx-POR.L,0),t=s?s<.5?cl(s/.22,0,1):1-cl((s-.80)/.20,0,1):0;if(D.b>0)PBC.getPointAt(ease(D.b),POS.position);else POS.position.copy(t<=0?C:t>=1?SPO:arco(C,SPO,t,.03))}
 for(let k=0;k<2;k++)for(let i=0;i<NP;i++){const g=PEW[k][i].g,v=k===D.k&&!s?D.a[i]:0,q=SPE[k][i];if(v<=0){g.position.copy(q.p);g.rotation.y=q.a;continue}const c=POS.position.clone();c.y+=POR.h+i*(HPE[k]+.00002);if(v>=1){g.position.copy(c);g.rotation.y=GIR[i];continue}
  const e=V3(Math.cos(GIR[i]),0,-Math.sin(GIR[i])),up=.0060,c1=c.clone().addScaledVector(e,-.036);c1.y+=up;if(v<.60){const w=v/.60;g.position.copy(arco(q.p,c1,w,.045));g.rotation.y=q.a+(GIR[i]-q.a)*ease(w)}else{g.rotation.y=GIR[i];const w=(v-.60)/.40,a=ease(cl(w/.68,0,1)),b=cl((w-.68)/.32,0,1);g.position.copy(c1).addScaledVector(e,.036*a);g.position.y=c1.y-up*b*b}}
 GMA.pon();CHR.set(CR.txt);cuenta();if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
// deja de oscilar y el cronómetro vuelve a cero. h: la para la mano; si no, al cambiar las pesas o el muelle, se queda quieta sola
function para(h){if(S.r===2){if(h){D.st=1e-6;D.y0=D.y;D.v0=D.v;GMA.coge(true)}else D.fr=1}else if(S.r===1){D.fr=1;GMA.suelta()}if(!h&&D.st){D.st=0;D.fr=1;GMA.suelta()}S.r=0;S.pa=0;D.y=0;D.lo=D.fi=0;D.cnt=0;D.ct=0;D.on=false;CR.libre()}
function setN(v){v=Math.round(cl(v,0,NP));if(v===S.n)return;para();S.n=v;sig()}
function setK(k){if(k===S.k)return;para();S.k=k;sig()}
// el portapesas, con lo que lleve, a la balanza; y de vuelta al muelle
function pesar(){if(D.tr||D.k!==S.k)return;if(S.r)para();S.b=S.b?0:1;sig()}
function soltar(){if(S.b||D.b)return;if(S.r)para(true);else{S.pa=0;S.r=1;D.lo=D.fi=0;D.cnt=0;D.ct=0;D.on=false;CR.libre()}sig()}
// tirar hacia abajo de lo que cuelga, con el dedo o el ratón, y soltarlo: lo mismo que hace la mano de «Bajar y soltar», y como mucho hasta donde llega ella. ti: lo tiene cogido; xt: hasta dónde lo lleva
function tira(h){if(D.tr||D.k!==S.k||S.b||D.b||!pesOk())return null;const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;if(S.r)para();D.st=0;GMA.suelta();S.pa=0;const y0=p.y,xe=alarga(D.k,enP()),a=amp(D.k,enP());D.ti=1;D.xt=xe;sig();
 return {move(){const q=planePt(n,h.point);if(q){D.xt=xe+cl(y0-q.y,0,a);invalidate()}},end(){D.ti=0;D.v=0;D.fr=0;const y=D.x-xe;if(y>.002){S.r=2;arranca(y)}sig()}}}
function pausa(){if(!S.pa&&!S.r&&!D.on)return;S.pa=S.pa?0:1;sig()}
// el cronómetro se pone en marcha y se para con sus pulsadores, tocándolo, con los botones del panel o con la barra espaciadora
const CR=cronoF(CRO,{t:()=>D.ct,run:()=>D.on,marcha(){S.pa=0;D.on=!D.on},cero(){D.on=false;D.ct=0}}),crono=()=>CR.toca(0),acero=()=>CR.cero();
addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.closest&&e.target.closest('input[type=text],input:not([type]),select,textarea,.gate.on'))return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
// lleva todo a su sitio de una vez
function applyState(){D.tr=0;D.k=S.k;S.pa=0;D.a=D.a.map((_,i)=>i<S.n?1:0);D.b=S.b;if(S.b)camino(0);D.x=S.b?0:alarga(S.k,S.n);D.w=S.b?masa(S.k,S.n)*1000:0;BALM.pon(D.w);D.v=D.y=D.lo=D.fi=D.st=0;D.fr=0;D.cnt=0;D.ct=0;D.on=false;CR.libre();GMA.fuera();if(S.r){S.r=2;arranca();D.x+=D.y}wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const b=s.b?1:0;S={k:Math.round(f('k',0,1,0)),n:Math.round(f('n',0,NP,2)),r:!b&&Math.round(f('r',0,2,0))?2:0,pa:0,b,ba:balS(s.ba)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.18,.20],T:[-.20,.24],P:[-.16,.16]};
function layout(){const t=TALL;coloca(t);if(D.b>0)camino(0);if(typeof PIN!=='undefined')PIN.zone=t&&innerWidth<=820?false:undefined;box.classList.toggle('alto',t);if(D.x)wSync()}
// se tira del gancho, del portapesas, de las pesas o de su alrededor (gesto.js); de lado, gira la vista
const TIR=porGesto({v:tira});zonaG(SC,'tir',()=>D.b||D.tr?null:[POS.position.y-.008,HA-HT.yb]);
const vBal=()=>[BAL.g.position.clone().add(V3(0,.03,.01)),.36,BAL.g.rotation.y,.75],KEYS={sop:{dbl:()=>[V3(-.02,HA,-.01),.26,-.35,.18]},tir:{grab:TIR,mar:1,dbl:()=>KEYS.por.dbl()},por:{tap:pesar,grab:TIR,mar:1,dbl:()=>[POS.position.clone().add(V3(0,.045,0)),.30,-.10,.16]},bal:{tap:pesar,dbl:vBal},chr:{des:1,tap:crono,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.205,0,1.0]}};
for(let k=0;k<2;k++){tag(TUB[k].B,'t'+k);tag(TUB[k].S,'t'+k);KEYS['t'+k]={grab:(h,e)=>k===D.k?TIR(h,e):null,mar:()=>k===D.k,tap(){if(k!==S.k)setK(k)},dbl:()=>k===D.k&&!D.tr?[V3(0,HA-HT.z-D.x*.6,0),.30,-.05,.06]:[TUB[k].g.localToWorld(V3(0,-.16,0)),.34,-.05,.75]};
 for(let i=0;i<NP;i++){tag(PEW[k][i].B,'w'+k+i);KEYS['w'+k+i]={grab:(h,e)=>k===D.k&&D.a[i]>=1?TIR(h,e):null,mar:()=>k===D.k&&D.a[i]>=1,tap(){if(k===S.k)setN(i<S.n?S.n-1:S.n+1)},dbl:()=>[PEW[k][i].g.position.clone(),.24,-.12,.42]}}
 // el plástico no se señala: un cilindro invisible hace de tubo
 const q=new THREE.Mesh(new THREE.CylinderGeometry(HT.R+.001,HT.R+.001,HT.yb-HT.T0-.010,16,1).translate(0,-(HT.yb+HT.T0)/2,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'t'+k,pick:true,noFit:true,noFis:true};TUB[k].g.add(q)}
tag(SOP,'sop');tag(PB,'por');tag(BAL.B,'bal');BAL.pl.userData={k:'bal',pick:true,noFit:true};BAL.T.forEach((q,i)=>{tag(q.B,'blt'+i);KEYS['blt'+i]={tap(){SON.golpe('tecla',{v:.05,r:1.3,pos:BAL.g.position});BALM.tecla(i);sig()},des:1,dbl:vBal}});
CR.teclas();
// con doble clic, cualquier pieza solo se acerca: lo que haya hecho al tocarla se deshace
for(const k in KEYS)if(KEYS[k].tap)KEYS[k].des=1;
// dos pesas vecinas dan la misma vista de cerca: el segundo doble clic vuelve a la de antes aunque caiga en la de al lado, que al oscilar es fácil
zoomTo=(z=>(k,t,d,a,e)=>z(zb&&zb.d===d&&zb.tg.distanceTo(t)<.03?zb.key:k,t,d,a,e))(zoomTo);
const HLG={bal:[BAL.B],t0:[TUB[0].B,TUB[0].S],t1:[TUB[1].B,TUB[1].S],por:[PB],chr:[CRO.B]};
// el encuadre es el mismo con cualquier muelle y cualquier número de pesas: cuenta con lo más bajo que llega el portapesas
DESK.more=()=>[V3(RX-.016,YRT+.004,RZ),V3(RX+.016,YRT+.004,RZ),V3(.013,HA-HT.g-XMX-POR.L,0),V3(-.013,HA-HT.g-XMX-POR.L,0)];

/* ================= el cronómetro y las oscilaciones, abajo a la izquierda ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g};
const PIN=mkPin('pinL','','El cronómetro, el número de oscilaciones y la balanza',{cls:'lect fix'}),CNT_=document.createElement('div');CNT_.className='cnt';CNT_.setAttribute('role','status');const F2=fig('Cronómetro <i>t</i>',CHR.dom(),'f2');F2.onclick=crono;const F4=fig('Balanza',BAL.D.dom(),'f4');F4.onclick=pesar;PIN.el.append(F2,fig('Oscilaciones',CNT_,'f3'),F4);
function cuenta(){const t=String(D.cnt);if(CNT_._t!==t)CNT_.textContent=CNT_._t=t}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Roja, el peso de lo que cuelga; naranja, la fuerza del muelle, kx. En equilibrio son iguales; al oscilar, la del muelle cambia y el peso no. Con el muelle azul, a la mitad de escala, para que no lleguen a la mesa
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG);
const A_W=flecha(AG,'peso'),A_T=flecha(AG,'hilo'),fz=(o,p,d)=>o.pon(p,d,.0021*cl(d.length()/.042,.42,1)); // las cortas, más finas (flecha: fis_real.js)
function augStep(){if(D.tr){A_W.visible=A_T.visible=false;return}const k=D.k?.0425:.085,q=V3(Math.cos(az),0,-Math.sin(az)),n=enP(),c=POS.position.clone().add(V3(0,hPila(D.k,n)/2,0)),P=masa(D.k,n)*GR;fz(A_W,c.clone().addScaledVector(q,-.0075),V3(0,-P*k,0));fz(A_T,c.clone().addScaledVector(q,.0075),V3(0,D.x*kM(D.k)*k,0))}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
$('header h1').innerHTML='Ley de Hooke<span class="lgt">: periodo de oscilación</span>'; // en el móvil, el título corto
const IA='<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M2 1.600 H11 M6.500 3.800 V11.800 M3.200 8.700 L6.500 12.100 L9.800 8.700" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP_='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Parar"><path d="M2.700 1.500 V10.500 M8.300 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',IG_='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Continuar"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>',IB='<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M2.500 5.500 H13.500 M8 5.500 V7.500 M2.700 7.500 H13.300 L14.300 12 H1.700 Z M6 9.800 H10" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',IG='<svg width="11" height="14" viewBox="0 0 11 14" aria-hidden="true"><path d="M5.500 1 V4.200 C5.500 5.600 8.900 6.300 8.900 9.100 A3.500 3.500 0 1 1 2 9.300" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>',IC_='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
mcTabs([[0,'Muelle rojo'],[1,'Muelle azul']],()=>S.k,k=>{if(k!==S.k)HL.show('t'+k);setK(k)},'Muelle');
mcSl(()=>({l:()=>'<span>Pesas</span>: '+S.n+' × '+(S.k?20:10)+' g',n:'Pesas',a:0,b:NP,s:1,f:1,g:()=>S.n,w:setN}));
const FAC=mcActs([{h:()=>S.b?IG+'<span>Colgar</span>':IB+'<span>Pesar</span>',on:pesar,off:()=>D.tr>0||D.k!==S.k},{go:true,h:()=>S.r?'<span>Volver a empezar</span>':IA+'<span>Bajar y soltar</span>',on:soltar,off:()=>!S.r&&(D.tr>0||D.k!==S.k||S.b>0||D.b>0)},{h:()=>S.pa?IG_:IP_,on:pausa,off:()=>!S.pa&&!S.r&&!D.on},{h:()=>IC_+(D.on?'<span>Paro</span>':'<span>Marcha</span>'),on:crono},{h:()=>'<span>A cero</span>',on:acero}]);['pe','bs','ico','cr','cr'].forEach((c,i)=>FAC.children[i].classList.add(c));
limpio();RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
const API={BAL,BALM,pesar,CR,TEC,MAN,GMA,HP,D,S:()=>S,kM,m0,masa,alarga,amp,setN,setK,soltar,pausa,crono,acero,para,wSync,applyState,TUB,PEW,POS,REP,SPE,SPO,CRG,CRO,quieto,pesOk,enP,HA,GR,HT,XMX,POR,PAR:COD.PAR};
LNG.mas({'Ley de Hooke: periodo de oscilación':'Hooke’s law: period of oscillation','Ley de Hooke':'Hooke’s law',': periodo de oscilación':': period of oscillation','Muelle':'Spring','Muelle rojo':'Red spring','Muelle azul':'Blue spring','Pesas':'Weights','Bajar y soltar':'Pull and release','Volver a empezar':'Start again','Pesar':'Weigh','Colgar':'Hang','Balanza':'Balance','Oscilaciones':'Oscillations','El cronómetro, el número de oscilaciones y la balanza':'The stopwatch, the number of oscillations and the balance','Montaje en 3D: de la nuez de un soporte de pie negro cuelga un tubo transparente con un muelle dentro y una escala en centímetros; del gancho del muelle cuelga un portapesas con pesas, que oscila arriba y abajo. En la mesa, una balanza de bolsillo, el otro tubo, el resto de las pesas y un cronómetro amarillo':'3D setup: a transparent tube with a spring inside and a scale in centimetres hangs from the clamp of a stand with a black base; a hanger with weights hangs from the hook of the spring and oscillates up and down. On the table, a pocket balance, the other tube, the rest of the weights and a yellow stopwatch'});LNG.ini();
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,por:1,bal:1,t0:()=>S.k===0,t1:()=>S.k===1});for(let i=0;i<NP;i++)dclPon({['w0'+i]:()=>S.k===1,['w1'+i]:()=>S.k===0}); // las pesas del muelle que no cuelga no se ponen al tocarlas
//@@FILE dib.js
//@@FILE ayu.js
API.AYU=AYU;
