/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: g, calibración de los dos polímetros y del medidor de campo; s, campo parásito (kV/m) y cómo cambia al mover la placa
const newLab=()=>({g:[1+(rnd()-.5)*.006,1+(rnd()-.5)*.006,1+(rnd()-.5)*.02],s:[(rnd()-.5)*.05,rnd()*6.28]});let LAB=newLab();const SESV=2;
const DMIN=.02,DMAX=.22,RANGES=[1,10,100],VMED=12; // separación (m), escalas (kV/m) y tensión mínima con la que funciona el medidor de campo (V)
// p: parte de la práctica; u: los tres mandos de la fuente (V)
const initState=()=>({p:0,on:true,u:[FT.v1,0,150],d:.10,rng:1,zero:0,m:[{on:true,d:'DCV200'},{on:true,d:'DCV20'}]});let S=initState(); // al abrir, todo encendido y midiendo
const POL=[DV,DE];
/* ================= física ================= */
function solve(){const U=S.on?S.u[2]:0,fm=S.on&&S.u[0]>=VMED,E=U/S.d/1000/(1+.12*Math.pow(S.d/BO.PL,2)); // kV/m en el centro de la placa; los bordes lo reducen algo al separar las placas
 const par=LAB.s[0]+.012*Math.sin(S.d*90+LAB.s[1]);return {U,E,fm,out:fm?cl(10*(E*LAB.g[2]+par+S.zero*.0006)/RANGES[S.rng],-11.6,11.6):0}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
let NOW=solve();
function mide(){NOW=solve();const a=DV.p(),b=DE.p();let ch=DV.lee(a.fn==='DCV'?baila(NOW.U*LAB.g[0],a):0);ch=DE.lee(b.fn==='DCV'?baila(NOW.out*LAB.g[1],b):0)||ch;zumba();if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= la rueda de aspas y lo que suena ================= */
let WV=1,WA=0; // velocidad (1, la de trabajo) y ángulo
const PMO=()=>CMP.cen();
// el motorcillo de las aspas: un ronroneo grave, con el paso de las seis aspas y el soplo del aire. Es lo único que suena solo
SON.capa('mot',{osc:[[47,.22],[94,.50],[141,.18],[282,.42],[376,.16],[564,.13],[846,.05]],onda:'sine',g:.0135,p:PMO});SON.capa('air',{r:'r',f:[['bandpass',820,.6],['lowpass',2300]],g:.026,p:PMO});
function zumba(){const w=WV;SON.pon('mot',w>.02?w*w:0,.35+.65*w,.10);SON.pon('air',w>.02?w*w:0,.5+.5*w,.10)}
function rueda(dt){const o=solve().fm?1:0;if(WV===o)return false;WV=o?Math.min(1,WV+dt/.9):Math.max(0,WV-dt/1.6);WA+=dt*34*WV;CMP.gira(WA);CMP.vel(WV);zumba();return true}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
const ponPlaca=()=>{MG.position.x=XI-S.d-BO.HOLD;MG.updateMatrixWorld(true);refPlacas(BNC.W,XI-S.d,XI);if(AUGON)augSync()};
function setD(d){d=cl(d,DMIN,DMAX);if(d===S.d)return;SON.jinete(MG.getWorldPosition(V3()),d-S.d);S.d=d;ponPlaca();cable('C');mide();sig()}
function setU(i,v){v=cl(v,0,FTE.V[i].v1);if(v===S.u[i])return;SON.gira(FTE.cen(),(v-S.u[i])/FTE.V[i].v1);S.u[i]=v;FTE.V[i].pon(v);if(AUGON)augSync();mide();sig()}
function setZero(z){z=cl(z,-330,330);if(z===S.zero)return;SON.gira(PMO(),(z-S.zero)/660);S.zero=z;CMP.Z.pon(z);mide();sig()}
function setRng(i){i=cl(i,0,2);if(i===S.rng)return;S.rng=i;pilotos();SON.boton(PMO(),.8);CMP.pulsa(1);setTimeout(()=>{CMP.pulsa(0);invalidate()},130);mide();sig()}
const pilotos=()=>CMP.rng(solve().fm?S.rng:-1);
function enchufa(){S.on=!S.on;FTE.pon(S.on);SON.palanca(FTE.cen(),.8);pilotos();if(AUGON)augSync();mide();sig()}
function setDial(i,id){if(S.m[i].d===id)return;const dc=POL[i].p().i===podP(POL[i].mod,id).i;S.m[i].d=id;POL[i].set(id);if(dc)SON.tecla(POL[i].g.position,1.2);else SON.muesca(POL[i].g.position,.7,1.4);mide();sig()}
function enciende(i){S.m[i].on=!S.m[i].on;POL[i].enc(S.m[i].on);SON.boton(POL[i].g.position,.8);mide();sig()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical, la misma colocación más junta, para llenar el ancho; el recuadro de la regla va entonces arriba a la derecha, donde no hay nada
const LAY={S:{ban:[-.100,-.205,-.30],dv:[-.292,.138,.13],de:[-.118,.160,.04],fa:[.232,.150,-.17],red:[.420,[]]},T:{ban:[-.075,-.385,-.36],dv:[-.285,.330,.05],de:[-.128,.335,.02],fa:[.165,.320,-.05],red:[.300,[]]}};
let LK='';
const enB=(x,z,y)=>{const p=hacia(BNC.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,p.y,p.z]};
const K=k=>({A:()=>[FTE.sal(FTE.cl.p3),DV.sal(DV.cl.V)],B:()=>[FTE.sal(FTE.cl.n3),DV.sal(DV.cl.COM)],C:()=>[DV.sal(cR),enM(new THREE.Matrix4().copy(MG.matrixWorld),cM)],G:()=>[DV.sal(DV.cl.g),BNC.sal(CMP.cl.t)],E1:()=>[FTE.sal(FTE.cl.p1),BNC.sal(CMP.cl.pp)],E2:()=>[FTE.sal(FTE.cl.n1),BNC.sal(CMP.cl.pn)],F1:()=>[BNC.sal(CMP.cl.op),DE.sal(DE.cl.V)],F2:()=>[BNC.sal(CMP.cl.on),DE.sal(DE.cl.COM)]})[k]();
const enA=(o,x,z,y)=>{const p=hacia(o.W,x,y||0,z);return y===undefined?[p.x,p.z]:[p.x,p.y,p.z]};
// sitio de la clavija de la placa móvil, a lo largo del banco
const QP_=()=>XI-S.d-.037;
// el cable de la placa móvil (C): con la placa lejos, rodea por detrás la pata del polímetro
const sue=u=>{u=cl(u,0,1);return u*u*(3-2*u)},rodea=()=>sue((S.d-.11)/.06);
const VIA={S:{A:{f:()=>[enA(FTE,-.030,.062),enA(FTE,-.110,.066),[-.020,.226],enA(DE,-.010,.026),enA(DV,.072,.030)]},B:{f:()=>[enA(FTE,-.030,.052),enA(FTE,-.114,.056),[-.020,.216],enA(DE,-.010,.016),enA(DV,.064,.018)]},C:{f:()=>[enA(DV,.082,.056,.100),enA(DV,.080,.004,.052),enA(DV,.076,-.046,.014),enA(DV,.068,-.100-.070*rodea()),enB(QP_()-.004,.205),enB(QP_(),.128,.070),enB(QP_(),.058,.170)]},
  G:{f:()=>[enA(DV,.044,.034,.061),enA(DV,.070,.014,.038),enA(DV,.094,-.022,.010),enA(DV,.102,-.075),enA(DV,.110,-.124),[-.160,-.042],[-.115,-.058],enB(.110,.178),enB(.130,.136,.050)]},
  E1:{f:()=>[enA(FTE,-.106,.030),enA(FTE,-.134,.004),enA(FTE,-.134,-.100),enB(.272,.122),enB(.270,.084,.055),enB(.264,.048,.150)]},E2:{f:()=>[enA(FTE,-.108,.040),enA(FTE,-.143,.006),enA(FTE,-.143,-.095),enB(.261,.130),enB(.258,.090,.050),enB(.254,.052,.135)]},
  F1:{f:()=>[enB(.262,-.012,.214),enB(.260,.034,.140),enB(.252,.086,.052),enB(.252,.138),enA(DE,.098,-.070),enA(DE,.084,.008)]},F2:{f:()=>[enB(.240,.012,.185),enB(.236,.052,.120),enB(.232,.094,.045),enB(.234,.146),enA(DE,.084,-.070),enA(DE,.066,.012)]}},
 // en el móvil, lo mismo, más junto: cambian solo los puntos de la mesa
 T:{A:{f:()=>[enA(FTE,-.030,.062),enA(FTE,-.092,.074),enA(DE,.092,.062),enA(DE,.040,.046),enA(DE,-.010,.026),enA(DV,.072,.030)]},B:{f:()=>[enA(FTE,-.030,.052),enA(FTE,-.096,.064),enA(DE,.092,.052),enA(DE,.040,.036),enA(DE,-.010,.016),enA(DV,.064,.018)]},
  E1:{f:()=>[enA(FTE,-.106,.030),enA(FTE,-.134,.004),enA(FTE,-.134,-.100),enA(FTE,-.130,-.190),[.056,.060],[.082,-.030],enB(.262,.110),enB(.268,.084,.055),enB(.264,.048,.150)]},E2:{f:()=>[enA(FTE,-.108,.040),enA(FTE,-.143,.006),enA(FTE,-.143,-.100),enA(FTE,-.140,-.195),[.046,.055],[.070,-.034],enB(.250,.118),enB(.258,.090,.050),enB(.254,.052,.135)]},
  F1:{f:()=>[enB(.262,-.012,.214),enB(.260,.034,.140),enB(.252,.086,.052),enB(.236,.142),[.052,-.060],[.000,.080],[-.022,.190],enA(DE,.098,-.070),enA(DE,.084,.008)]},F2:{f:()=>[enB(.240,.012,.185),enB(.236,.052,.120),enB(.230,.094,.045),enB(.224,.146),[.040,-.066],[-.012,.070],[-.034,.180],enA(DE,.084,-.070),enA(DE,.066,.012)]},
  G:{f:()=>[enA(DV,.044,.034,.061),enA(DV,.066,.014,.038),enA(DV,.082,-.022,.010),enA(DV,.088,-.075),enA(DV,.086,-.124),[-.196,.150],[-.170,.030],[-.110,-.090],enB(.110,.178),enB(.130,.136,.050)]}}};
for(const k in VIA.S)if(!VIA.T[k])VIA.T[k]=VIA.S[k];
// los que no se mueven: donde dos se cruzan, el de después pasa por encima, y el de la placa, por encima de todos
const QUI=['E1','E2','A','B','F1','F2','G'].map(k=>[HZ,k]);
function cable(k){const [a,b]=K(k),v=VIA[LK][k]||{};(k==='C'?HC:HZ).set(k,a,b,v.f?v.f():v.v,{sobre:k==='C'?QUI:QUI.slice(0,QUI.findIndex(q=>q[1]===k))})}
const RTP={dv:[0,.022],de:[.006,.058]},RTT={dv:[-.002,.070],de:[-.014,.070]},RTW={dv:[[-.462,.052,1.3]],de:[[-.088,.270,1.3],[.032,.155,1.1]]}; // rótulos; RTW: en una ventana ancha, donde no los cruza ningún cable ni los tapa el recuadro
// en vertical, los dos rótulos cuentan para el encuadre
DESK.more=()=>LK==='T'?[RT.dv,RT.de].flatMap(q=>{q.updateMatrixWorld();return [-.040,.040].map(x=>V3(x,0,.0180).applyMatrix4(q.matrixWorld))}):[];
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['ban',BNC],['dv',DV],['de',DE],['fa',FTE]])o.sit(...L[k]);ponPlaca();for(const [,k] of QUI)cable(k);cable('C');HR.set('R',...redA(FTE.red(),L.red[0],L.red[1]));
 for(const [k,o] of[['dv',DV],['de',DE]]){const a=o.g.rotation.y,q=LK==='T'?RTT[k]:RTP[k],p=hacia(o.W,q[0],0,q[1]);rotula(RT[k],(LK==='S'&&ANCHA()?RTW[k].map(([x,z,e])=>[x,z,a,e]):[]).concat([[p.x,p.z,a,LK==='T'?1.25:1]],LK==='S'&&k==='de'?[[.032,.155,a,1]]:[]))}}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[.04,.46],T:[0,.60],P:[0,.42]};
function applyState(){FTE.V.forEach((v,i)=>v.pon(S.u[i]));FTE.pon(S.on);CMP.Z.pon(S.zero);pilotos();WV=solve().fm?1:0;CMP.vel(WV);POL.forEach((o,i)=>{o.set(S.m[i].d);o.enc(S.m[i].on)});ponPlaca();if(LK)cable('C');if(AUGON)augSync();mide();invalidate()}
function paso(dt){return rueda(dt)}
// más líneas, y más marcadas, cuanto mayor es el campo; la carga de las placas también crece con él
function augSync(){const E=AUGON?solve().E:0,v=E>.008;CEL.ver(v);QP.n(NQ*Math.min(1,E/7.5));QN.n(NQ*Math.min(1,E/7.5));if(v){CEG.position.x=XI-S.d;CEL.pon(S.d,cl(Math.round(2+2.4*Math.sqrt(E)),2,9));CEL.m.opacity=.36+.58*Math.min(1,E/3)}invalidate()}
function reinicio(){S=Object.assign(initState(),{p:S.p});applyState();mcSync()}
function sesLoad(s,x,f){const ok=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(isFinite);if(!(ok(x.g,3)&&ok(x.s,2)))return;LAB={g:x.g.map(Number),s:x.s.map(Number)};const i=initState();S={p:s.p?1:0,on:s.on!==false,u:[0,1,2].map(k=>ok(s.u,3)?cl(+s.u[k],0,FTE.V[k].v1):i.u[k]),d:f('d',DMIN,DMAX,i.d),rng:Math.round(f('rng',0,2,1)),zero:f('zero',-330,330,0),m:[0,1].map(k=>{const q=(s.m||[])[k]||{};return {on:q.on!==false,d:podP(POL[k].mod,q.d)?q.d:i.m[k].d}})}}
const vRegla=x=>()=>[hacia(BNC.W,x(),BO.e,.034),.40,BNC.g.rotation.y,.72];
const KEYS={ban:{dbl:vRegla(()=>XI-.012)},cam:{dbl:()=>CMP.vista()},fa:{dbl:()=>FTE.vista()},fas:{tap:enchufa,dbl:()=>FTE.detras(),des:1},fe:{tap(){setRng((S.rng+1)%3)},dbl:()=>CMP.vista(),des:1},
 mov:{grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const I=new THREE.Matrix4().copy(BNC.W),bx=q=>q.clone().applyMatrix4(I).x;if(I.invert)I.invert();else I.getInverse(BNC.W);const o=S.d+bx(p);return {move(){const q=planePt(n,h.point);if(q)setD(o-bx(q))},end(){mide()}}},dbl:vRegla(()=>XI-S.d)}};
tag(BNC.B,'ban');for(const q of BNC.B.casters)if(Object.values(EMM).includes(q.material))q.userData.k='cam';tag(MB,'mov');tag(FTE.B,'fa');tag(FTE.SW,'fas');tag(CMP.Bt,'fe');tag(RB,'dv');
{const pk=(g,m,r,k)=>{const e=new THREE.Mesh(typeof r==='number'?new THREE.CircleGeometry(r,28):new THREE.PlaneGeometry(...r),new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(m);e.userData={pick:true,k,noFit:true,noFis:true};g.add(e)};pk(BNC.g,mul(CMP.F,MX(...EM.btn,.0040)),.0090,'fe');pk(FTE.g,mul(FTE.F,MX(0,0,-FT.D,0,Math.PI),MX(FTE.SW.sit[0],FTE.SW.sit[1],.0060)),[.0280,.0200],'fas')}
['v1','v2','v3'].forEach((k,i)=>mandoK(k,FTE.V[i],{get:()=>S.u[i],set:v=>setU(i,v),p:[.1,.1,.5][i],r:[1,1,10][i]},()=>FTE.vista()));mandoK('fz',CMP.Z,{get:()=>S.zero,set:setZero,p:1},()=>CMP.vista());
POL.forEach((o,i)=>polK(o,id=>setDial(i,id),()=>enciende(i)));
vivosK(FTE);
const HLG={mov:[MB],v3:[FTE.V[2].B],fz:[CMP.Z.B]};
/* ================= lecturas: la regla, con el ojo en el plano de la placa móvil, y las dos pantallas ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},RZ=document.createElement('div');RZ.className='rz';RZ.setAttribute('role','img');RZ.setAttribute('aria-label','La regla del banco bajo la placa móvil: su cara interior marca la separación');
const TR=62*DEG,PIN=mkPin('pinL','','La regla, de cerca',{cls:'lect fix lcds',draw(br){const v=CEL.q.visible,a=QP.q.visible,b=QN.q.visible;HG.visible=CEL.q.visible=QP.q.visible=QN.q.visible=false;const c=hacia(BNC.W,XI-S.d+.0040,BO.e+.0006,BO.zr-.0062),d=rumbo(BNC.W,0,-Math.sin(TR),-Math.cos(TR)),u=rumbo(BNC.W,0,Math.cos(TR),-Math.sin(TR));drawOrtho(rectIn(RZ,br,2),c,d,u,.0400,{near:.18,far:.03,e:['x',hacia(BNC.W,XI,0,0)]});HG.visible=true;CEL.q.visible=v;QP.q.visible=a;QN.q.visible=b}});
PIN.el.append(fig('Separación <i>d</i>',RZ));ventanitas(PIN,{port:['vfi','viz'],movil:['vfi']});
/* ================= panel ================= */
partes([['1','tensión'],['2','separación']],()=>S.p,i=>{if(S.p===i)return;S.p=i;SON.tic();sig()});
mcSl(()=>({l:()=>'<span class="lg">Tensión </span>Δ<i>V</i>',n:'Tensión entre las placas',a:0,b:300,s:.5,f:.5,g:()=>S.u[2],w:v=>setU(2,v),hl:'v3'}));
mcSl(()=>({l:()=>'<span class="lg">Separación </span><i>d</i>',n:'Separación de las placas',a:DMIN,b:DMAX,s:.0005,f:.0005,g:()=>S.d,w:setD,hl:'mov'}));
mcSl(()=>({l:()=>'Cero',n:'Cero del medidor de campo',a:-330,b:330,s:1,f:1,g:()=>S.zero,w:setZero,hl:'fz'}));
polB([['Polím. Δ<i>V</i>',DV,'Δ<i>V</i>'],['Polím. <i>E</i>',DE,'<i>E</i>']],{h:()=>'<span>Escala <b class="lv">'+RANGES[S.rng]+' kV/m</b></span>',on(){setRng((S.rng+1)%3)}});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,BNC,CMP,FTE,DV,DE,MG,HZ,HC,solve,mide,setD,setU,setZero,setRng,setDial,enciende,enchufa,layout,LAY,VIA,cable,CEL,enB,NOW:()=>NOW,WV:()=>WV};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({fz:0});
