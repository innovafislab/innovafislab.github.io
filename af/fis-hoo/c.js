/* ================= estado y física ================= */
// El muelle cumple la ley de Hooke, mg = kx; suelto, oscila con ω² = k/(m + m0), porque también se mueve parte de su propia masa (m0)
const GR=9.80,LAB={c:COD.c||''},SESV=1,kM=k=>k?HP.kb:HP.kr,m0=k=>k?HP.m0b:HP.m0r,masa=(k,n)=>{let m=HP.mp;for(let i=0;i<n;i++)m+=(k?2:1)*HP.w[i];return m},alarga=(k,n)=>masa(k,n)*GR/kM(k),amp=(k,n)=>Math.min(.012,.75*alarga(k,n)),hPila=(k,n)=>POR.h+n*HPE[k];
// amp: lo que se baja la masa antes de soltarla, 12 mm; con poco peso, menos (tres cuartos de lo que alarga el muelle), para que al subir el muelle siga estirado: en reposo sus espiras ya se tocan. El periodo no depende de ella
// p: parte (0, alargamiento; 1, periodo); k: muelle (0, rojo; 1, azul); n: pesas; r: 0, en reposo; 1, la mano la coge y la baja; 2, oscilando; pa: parado; b: el portapesas con sus pesas, en la balanza (1) o colgado (0); ba: la balanza (bal_lab.js)
const initState=()=>({p:0,k:0,n:3,r:0,pa:0,b:0,ba:balE()});let S=initState();
// k: el tubo que cuelga; x: alargamiento; y: lo que se aparta del equilibrio al oscilar; tr: cambio de tubo en marcha (0…1); a[i]: por dónde va la pesa i (0, en la mesa; 1, en el portapesas); ct: cronómetro (s) y on: si corre; cnt: oscilaciones; lo: bajada de la mano; fi: lo que lleva abajo antes de soltar; st: la mano la para (0…1), desde y0 y con v0; cx: centro del recuadro de la escala; b: el paso del gancho a la balanza (0, colgado; 1, en el plato); w: lo que nota la balanza (g)
const D={k:0,x:0,v:0,y:0,tr:0,ok:0,a:[0,0,0,0,0,0,0,0],ct:0,on:false,cnt:0,lo:0,fi:0,st:0,y0:0,v0:0,cx:0,t:0,bo:0,b:0,w:0};
const BALM=balM(BAL,()=>S.ba);
// Los tres pulsadores del cronómetro: marcha y paro, parcial o a cero, y modo, que enseña la hora. Mide la oscilación hasta que se toca: desde entonces lo lleva quien lo pulsa, hasta la siguiente medida
const CR=cronoV(CRO,'cr',()=>[D.ct,D.on]);
// la mano: coge por abajo lo que cuelga, a la altura de la base del portapesas
const PMN=V3(),GMA=guion(MAN,D,()=>PMN.set(0,HA-HT.g-D.x-POR.L+.0060,0),MSA);
const enP=()=>D.a.reduce((s,v)=>s+(v>=1?1:0),0),quieto=()=>!D.tr&&D.k===S.k,pesOk=()=>D.a.every((v,i)=>v===(i<S.n?1:0));
function paso(dt){if(dt<=0)return true;let mv=false;D.t+=dt;if(D.bo>0){D.bo=Math.max(0,D.bo-dt/.16);mv=true}if(TEC.paso(dt))mv=true;
 if(S.pa){wSync();return mv}
 if(CR.paso(dt))mv=true;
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
  else if(D.st){const u=D.st=Math.min(1,D.st+dt/.30),c=1-u;D.x=xe+D.y0*c*c*(1+2*u)+D.v0*.30*u*c*c;D.v=0;mv=true;if(u>=1){D.st=0;if(S.r!==1)GMA.suelta()}}
  else if(S.r===1&&GMA.cogida){if(!D.lo)D.y0=D.x;D.lo=Math.min(1,D.lo+dt/.34);if(D.lo>=1)D.fi+=dt;D.x=D.y0+(xe+amp(D.k,enP())-D.y0)*ease(D.lo);D.v=0;mv=true;if(D.fi>=.08){S.r=2;D.y=amp(D.k,enP());D.v=0;D.cnt=0;D.ct=0;D.on=true;D.bo=1;GMA.suelta()}}
  else if(S.r===2){// de un extremo a otro sin perder amplitud; cuenta una oscilación cada vez que vuelve al punto más bajo
   for(let i=0;i<n;i++){const vn=D.v-om2*D.y*h,yn=D.y+vn*h;if(D.v>0&&vn<=0)D.cnt++;D.v=vn;D.y=yn}D.x=xe+D.y;if(D.on)D.ct+=dt;mv=true}
  else{if(S.r===1){D.fr=1;mv=true;if(pesOk()&&!D.b)GMA.coge()}const z=D.fr?.55:.13,c=2*z*Math.sqrt(K*me);for(let i=0;i<n;i++){D.v+=(m*GR-K*D.x-c*D.v)/me*h;D.x+=D.v*h;if(D.x<0){D.x=0;D.v=0}}if(Math.abs(D.v)<3e-4&&Math.abs(D.x-xe)<4e-6){D.x=xe;D.v=0;D.fr=0}else mv=true}
  const cx=S.r?xe:D.x;if(Math.abs(cx-D.cx)>1e-6){D.cx+=(cx-D.cx)*(S.r?1:Math.min(1,dt*9));if(Math.abs(cx-D.cx)<2e-5)D.cx=cx;mv=true}}
 if(GMA.paso(dt))mv=true;
 wSync();return mv}
/* ================= todo en su sitio ================= */
const arco=(a,b,t,al)=>{const s=ease(t);return a.clone().lerp(b,s).add(V3(0,al*Math.sin(Math.PI*s),0))},Q0=new THREE.Quaternion(),EJY=V3(0,1,0),sst2=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},C0=V3(0,HA,0);
// del gancho del muelle, que está x0 más abajo que en reposo, al plato de la balanza: sube lo justo para descolgarse, sale hacia delante y pasa por delante del soporte
let PBC=null;function camino(x0){BAL.g.updateMatrixWorld(true);const a=V3(0,HA-HT.g-x0-POR.L,0),b=BAL.plato(),s=Math.sign(b.x),y=Math.max(a.y+.012,.085);PBC=new THREE.CatmullRomCurve3([a,a.clone().add(V3(0,.007,.003)),V3(s*.012,y,.050),V3(b.x*.55,(y+b.y+.070)/2,Math.max(.075,b.z+.03)),V3(b.x-s*.006,b.y+.045,b.z+.008),b],false,'centripetal')}
function wSync(){const s=D.tr,xx=s?0:D.x;
 for(let k=0;k<2;k++){const g=TUB[k].g,r=REP[k];let t=1;if(s)t=k===D.ok?cl((s-.12)/.46,0,1):1-cl((s-.42)/.46,0,1);else if(k===D.k)t=0;
  // al descolgarlo sube un poco y se aparta de la nuez hacia delante; después baja a la mesa y se tumba
  if(t<=0){g.position.copy(C0);g.quaternion.copy(Q0)}else if(t>=1){g.position.copy(r.p);g.quaternion.copy(r.q)}else{const u=sst2(0,1,t),f=sst2(0,.30,t);g.position.copy(C0).lerp(r.p,sst2(.12,1,t)).add(V3(.012*Math.sin(Math.PI*t),.010*Math.sin(Math.PI*f*.5)*(1-u)+.05*Math.sin(Math.PI*u),.050*Math.sin(Math.PI*t)));g.quaternion.copy(Q0).slerp(r.q,sst2(.18,.98,t))}
  TUB[k].set(!s&&k===D.k?D.x:0);enG([TUB[k].S,TUB[k].MB],k===D.k)}
 {const C=V3(0,HA-HT.g-xx-POR.L,0),t=s?s<.5?cl(s/.22,0,1):1-cl((s-.80)/.20,0,1):0;if(D.b>0)PBC.getPointAt(ease(D.b),POS.position);else POS.position.copy(t<=0?C:t>=1?SPO:arco(C,SPO,t,.03))}
 for(let k=0;k<2;k++)for(let i=0;i<NP;i++){const g=PEW[k][i].g,v=k===D.k&&!s?D.a[i]:0,q=SPE[k][i];enG([PEW[k][i].B],v>0);if(v<=0){g.position.copy(q.p);g.rotation.y=q.a;continue}const c=POS.position.clone();c.y+=POR.h+i*(HPE[k]+.00002);if(v>=1){g.position.copy(c);g.rotation.y=GIR[i];continue}
  const e=V3(Math.cos(GIR[i]),0,-Math.sin(GIR[i])),up=.0060,c1=c.clone().addScaledVector(e,-.036);c1.y+=up;if(v<.60){const w=v/.60;g.position.copy(arco(q.p,c1,w,.045));g.rotation.y=q.a+(GIR[i]-q.a)*ease(w)}else{g.rotation.y=GIR[i];const w=(v-.60)/.40,a=ease(cl(w/.68,0,1)),b=cl((w-.68)/.32,0,1);g.position.copy(c1).addScaledVector(e,.036*a);g.position.y=c1.y-up*b*b}}
 GMA.pon();CHR.set(CR.txt);if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
// deja de oscilar y el cronómetro vuelve a cero. h: la para la mano; si no, al cambiar las pesas o el muelle, se queda quieta sola
function para(h){if(S.r===2){if(h){D.st=1e-6;D.y0=D.y;D.v0=D.v;GMA.coge(true)}else D.fr=1}else if(S.r===1){D.fr=1;GMA.suelta()}if(!h&&D.st){D.st=0;D.fr=1;GMA.suelta()}S.r=0;S.pa=0;D.y=0;D.lo=D.fi=0;D.cnt=0;D.ct=0;D.on=false;CR.libre()}
function setN(v){v=Math.round(cl(v,0,NP));if(v===S.n)return;para();S.n=v;sig()}
function setK(k){if(k===S.k)return;para();S.k=k;sig()}
function setP(i){if(i===S.p)return;para();S.p=i;USO.ev('parte-'+(i+1));sig()}
function soltar(){if(S.b||D.b)return;if(S.r)para(true);else{CR.libre();S.pa=0;S.r=1;D.lo=D.fi=0;USO.ev('soltar')}sig()}
// el portapesas, con lo que lleve, a la balanza; y de vuelta al muelle
function pesar(){if(D.tr||D.k!==S.k)return;if(S.r)para();S.b=S.b?0:1;USO.ev(S.b?'pesar':'colgar');sig()}
// tirar hacia abajo de lo que cuelga, con el dedo o el ratón, y soltarlo: lo mismo que hace la mano de «Bajar y soltar», y como mucho hasta donde llega ella. ti: lo tiene cogido; xt: hasta dónde lo lleva; en la parte 1, al soltarlo oscila hasta que se para
function tira(h){if(D.tr||D.k!==S.k||S.b||D.b||!pesOk())return null;const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;if(S.r)para();D.st=0;GMA.suelta();S.pa=0;const y0=p.y,xe=alarga(D.k,enP()),a=amp(D.k,enP());D.ti=1;D.xt=xe;sig();
 return {move(){const q=planePt(n,h.point);if(q){D.xt=xe+cl(y0-q.y,0,a);invalidate()}},end(){D.ti=0;D.v=0;D.fr=0;const y=D.x-xe;if(S.p&&y>.002){S.r=2;D.y=y;D.cnt=0;D.ct=0;D.on=true;D.bo=1;CR.libre();USO.ev('soltar')}sig()}}}
function pausa(){if(S.r!==2)return;S.pa=S.pa?0:1;sig()}
// el cronómetro se para y sigue al tocarlo, o con la barra espaciadora
function crono(){if(!S.p||S.r!==2||CR.e.a||CR.e.h){CR.toca(0);return}SNM.tecla();TEC.toca(CRO.t[0]);S.pa=0;D.on=!D.on;D.bo=1;sig()}
addEventListener('keydown',e=>{if(e.code!=='Space'||!S.p||e.target.closest&&e.target.closest('input,select,textarea,.gate.on'))return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
// lleva todo a su sitio de una vez
function applyState(){D.tr=0;D.k=S.k;S.r=0;S.pa=0;D.a=D.a.map((_,i)=>i<S.n?1:0);D.b=S.b;if(S.b)camino(0);D.x=D.cx=S.b?0:alarga(S.k,S.n);D.w=S.b?masa(S.k,S.n)*1000:0;BALM.pon(D.w);D.v=D.y=D.lo=D.fi=D.st=0;D.fr=0;D.cnt=0;D.ct=0;D.on=false;CR.libre();GMA.fuera();wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={p:Math.round(f('p',0,1,0)),k:Math.round(f('k',0,1,0)),n:Math.round(f('n',0,NP,3)),r:0,pa:0,b:s.b?1:0,ba:balS(s.ba)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.18,.20],T:[-.20,.24],P:[-.16,.16]};
function layout(){const t=TALL;coloca(t);if(D.b>0)camino(0);if(typeof PIN!=='undefined')PIN.zone=t?false:undefined;box.classList.toggle('alto',t);if(D.x)wSync()}
// se tira del gancho, del portapesas, de las pesas o de su alrededor (gesto.js); de lado, gira la vista
const TIR=porGesto({v:tira});zonaG(SC,'tir',()=>D.b||D.tr?null:[POS.position.y-.008,HA-HT.yb]);
const vBal=()=>[BAL.g.position.clone().add(V3(0,.03,.01)),.36,BAL.g.rotation.y,.75],KEYS={sop:{dbl:()=>[V3(-.02,HA,-.01),.26,-.35,.18]},tir:{grab:TIR,mar:1,dbl:()=>KEYS.por.dbl()},por:{tap:pesar,grab:TIR,mar:1,des:1,dbl:()=>[POS.position.clone().add(V3(0,.045,0)),.30,-.10,.16]},bal:{tap:pesar,des:1,dbl:vBal},chr:{tap:crono,des:1,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
for(let k=0;k<2;k++){tag(TUB[k].B,'t'+k);tag(TUB[k].S,'t'+k);KEYS['t'+k]={des:1,grab:(h,e)=>k===D.k?TIR(h,e):null,mar:()=>k===D.k,tap(){if(k!==S.k)setK(k)},dbl:()=>k===D.k&&!D.tr?[V3(0,HA-HT.z-D.x*.6,0),.30,-.05,.06]:[TUB[k].g.localToWorld(V3(0,-.16,0)),.34,-.05,.75]};
 for(let i=0;i<NP;i++){tag(PEW[k][i].B,'w'+k+i);KEYS['w'+k+i]={des:1,grab:(h,e)=>k===D.k&&D.a[i]>=1?TIR(h,e):null,mar:()=>k===D.k&&D.a[i]>=1,tap(){if(k===S.k)setN(i<S.n?S.n-1:S.n+1)},dbl:()=>[PEW[k][i].g.position.clone(),.24,-.12,.42]}}
 // el plástico no se señala: un cilindro invisible hace de tubo
 const q=new THREE.Mesh(new THREE.CylinderGeometry(HT.R+.001,HT.R+.001,.222,16,1).translate(0,-.160,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'t'+k,pick:true,noFit:true,noFis:true};TUB[k].g.add(q)}
for(let i=0;i<3;i++)teclaV('cr'+i,i?()=>CR.toca(i):crono,'chr');
tag(SOP,'sop');tag(PB,'por');tag(BAL.B,'bal');BAL.pl.userData={k:'bal',pick:true,noFit:true};BAL.T.forEach((q,i)=>{tag(q.B,'blt'+i);KEYS['blt'+i]={tap(){SON.golpe('tecla',{v:.05,r:1.3,pos:BAL.g.position});BALM.tecla(i);sig()},des:1,dbl:vBal}});
const HLG={bal:[BAL.B],t0:[TUB[0].B,TUB[0].S],t1:[TUB[1].B,TUB[1].S],por:[PB],chr:[CRO.B]};
// el encuadre es el mismo en las dos partes y con cualquier muelle: cuenta con lo más bajo que llega el portapesas
DESK.more=()=>[V3(RX-.016,YRT+.004,RZ),V3(RX+.016,YRT+.004,RZ),V3(.013,HA-HT.g-.125-POR.L,0),V3(-.013,HA-HT.g-.125-POR.L,0)];

/* ================= la escala, el cronómetro y las oscilaciones, a la izquierda ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La escala del tubo, junto al disco rojo','r1'),PIN=mkPin('pinL','','La escala y el cronómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;drawOrtho(rectIn(RZ1,br),V3(0,HA-HT.z-D.cx,0),FZ,UPY,.0268,{near:.016,far:.016,bg:CLARO,e:['y',HA-HT.z]});AG.visible=AUGON}});
const CNT_=document.createElement('div');CNT_.className='cnt';CNT_.setAttribute('role','status');const F2=fig('Cronómetro',CHR.dom(),'f2'),F3=fig('Oscilaciones',CNT_,'f3');const F4=fig('Balanza',BAL.D.dom(),'f4');F2.onclick=crono;F4.onclick=pesar;const FR2=document.createElement('div');FR2.className='fr2';FR2.append(F2,F3);PIN.el.append(fig('<i>x</i> (cm)',RZ1),FR2,F4);
MC.push(()=>{const p=S.p;if(PIN._p===p)return;PIN._p=p;F2.style.display=F3.style.display=p?'':'none';invalidate()});
{const f=()=>{const t=String(D.cnt);if(CNT_._t!==t)CNT_.textContent=CNT_._t=t},w=CHR.set.bind(CHR);CHR.set=s=>{f();return w(s)};f()}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Roja, el peso de lo que cuelga; naranja, la fuerza del muelle, kx. En equilibrio son iguales; al oscilar, la del muelle cambia y el peso no
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);
const A_W=flecha(AG,'peso'),A_T=flecha(AG,'hilo');
function augStep(){if(D.tr){A_W.visible=A_T.visible=false;return}const k=.075,q=V3(Math.cos(az),0,-Math.sin(az)),n=enP(),c=POS.position.clone().add(V3(0,hPila(D.k,n)/2,0)),P=masa(D.k,n)*GR;A_W.pon(c.clone().addScaledVector(q,-.0060),V3(0,-P*k,0),.0015);A_T.pon(c.clone().addScaledVector(q,.0060),V3(0,D.x*kM(D.k)*k,0),.0015)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IA='<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M2 1.600 H11 M6.500 3.800 V11.800 M3.200 8.700 L6.500 12.100 L9.800 8.700" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Parar"><path d="M2.800 1.500 V10.500 M8.200 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>',IC='<svg width="11" height="12" viewBox="0 0 11 12" role="img" aria-label="Continuar"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',IB='<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M2.500 5.500 H13.500 M8 5.500 V7.500 M2.700 7.500 H13.300 L14.300 12 H1.700 Z M6 9.800 H10" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',IG='<svg width="11" height="14" viewBox="0 0 11 14" aria-hidden="true"><path d="M5.500 1 V4.200 C5.500 5.600 8.900 6.300 8.900 9.100 A3.500 3.500 0 1 1 2 9.300" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>';
const FMU=mcTabs([[0,'Muelle rojo'],[1,'Muelle azul']],()=>S.k,k=>{if(k!==S.k)HL.show('t'+k);setK(k)},'Muelle');
const FNP=mcSl(()=>({l:()=>'Pesas de '+(S.k?20:10)+' g',n:'Pesas',a:0,b:NP,s:1,f:1,g:()=>S.n,w:setN})).parentNode;
const FAC=mcActs([{go:true,h:()=>S.r?'<span>Volver a empezar</span>':IA+'<span>Bajar y soltar</span>',on:soltar,off:()=>!S.r&&(D.tr>0||D.k!==S.k||S.b>0||D.b>0)},{h:()=>S.pa?IC:IP,on:pausa,off:()=>S.r!==2},{h:()=>S.b?IG+'<span>Colgar</span>':IB+'<span>Pesar</span>',on:pesar,off:()=>D.tr>0||D.k!==S.k}]);FAC.children[1].classList.add('ico');
MC.push(()=>{const p=S.p;if(FAC._p===p)return;FAC._p=p;FAC.children[0].style.display=FAC.children[1].style.display=p?'':'none';deskLayout()});
partes([['1','alargamiento'],['2','periodo']],()=>S.p,setP);
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira
// la pizarra: dónde se cuelga en cada ventana, sin meterse detrás del tubo ni de la varilla, y cómo se ve de cerca (fis_muro.js)
KEYS.piz={dbl:PIZA.cerca};tocaM(PIZA.g,'piz');viste(PIZA,{p:[[.66,.44],[-.62,.44,.03]],k:[1,.36],r:[.45,.36],li:()=>[[[RX-.008,0,RZ-.008],[RX+.008,YRT,RZ+.008]],[[-.030,.02,-.03],[.030,HA+.03,.03]],[[RX-.05,HA-.05,-.05],[.03,YRT,.05]],[[-.16,0,-.14],[.10,.07,.14]]]});
//@@FILE dib.js
//@@FILE ayu.js
const API={BAL,BALM,pesar,PBC:()=>PBC,PIZA,AYU,CR,TEC,HP,D,MAN,GMA,kM,m0,masa,alarga,setN,setK,setP,soltar,pausa,crono,para,wSync,applyState,TUB,PEW,POS,REP,SPE,SPO,CRG,CRO,quieto,pesOk,enP,HA,GR};
LNG.mas({'Parte':'Part','Pesas':'Weights','Muelle':'Spring','Montaje en 3D: de la nuez de un soporte de pie negro cuelga un tubo transparente con un muelle dentro y una escala en centímetros; un disco rojo marca lo que se alarga el muelle, y de su gancho cuelga un portapesas con pesas. En la mesa, una balanza de bolsillo, el otro tubo, el resto de las pesas y un cronómetro amarillo':'3D setup: from the clamp of a stand with a black base hangs a transparent tube with a spring inside and a scale in centimetres; a red disc shows how much the spring stretches, and from its hook hangs a weight hanger with weights. On the table, a pocket balance, the other tube, the rest of the weights and a yellow stopwatch','La escala del tubo, junto al disco rojo':'The scale of the tube, at the red disc','La escala y el cronómetro, de cerca':'The scale and the stopwatch, close up','Bajar: Pesas':'Down: Weights','Subir: Pesas':'Up: Weights','Ley de Hooke':'Hooke’s law',': alargamiento':': extension',': periodo':': period','Alargamiento':'Extension','Periodo':'Period','Muelle rojo':'Red spring','Muelle azul':'Blue spring','Pesas de 10 g':'10 g weights','Pesas de 20 g':'20 g weights','Bajar y soltar':'Pull and release','Volver a empezar':'Start again','Parar':'Pause','Continuar':'Continue','Pesar':'Weigh','Colgar':'Hang','Balanza':'Balance','(cm)':'(cm)','Oscilaciones':'Oscillations'});LNG.ini();USO.ini('hooke');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1,por:1,bal:1,t0:()=>S.k===0,t1:()=>S.k===1});
