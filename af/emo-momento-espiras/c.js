/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: calibración de los dos amperímetros, de las bobinas y de la balanza
function newLab(){const u=k=>1+(rnd()-.5)*2*k;return {v:2,gB:u(.004),gE:u(.004),kc:u(.008),kt:u(.010)}}
let LAB=newLab();const SESV=1;
// espiras que se comparan en cada parte (índices de ESP): en la III, por vueltas; en la IV, por diámetro
const PAR=[[0],[0],[2,1,0],[4,3,2]],REC=1.25; // resistencia del circuito de la espira, con sus cables (ohmios)
// al abrir, todo encendido y la barra equilibrada. e: espira colgada; a: ángulo (grados); T: par que hace el hilo, el que marca el índice (N·m); z: aro del cero; dz: desajuste del cero (N·m); on, vb, lb: fuente de las bobinas, encendida, tensión y límite de corriente; oe, ge: fuente de la espira, encendida y sus cuatro mandos [tensión, su ajuste fino, límite de corriente, su ajuste fino]; db, de: selectores de los polímetros
const initState=()=>({part:0,e:0,a:90,T:0,z:0,dz:0,on:1,vb:12,lb:2,oe:1,ge:[9,0,4,0],db:'DCA10',de:'DCA10',ini:1});let S=initState();
const D={f:0,w:0,a:90,q:0,Tq:null,tl:9,on:1};
/* ================= física ================= */
const RCB=4.31,CHB=MU0*HC.n*Math.pow(.8,1.5)/HC.R; // bobinas en serie con sus cables, en ohmios; campo en el centro por cada amperio
const Ib=()=>S.on?Math.min(S.lb,S.vb/RCB):0,ie=()=>{const V=S.oe?S.ge[0]+S.ge[1]:0,L=S.oe?S.ge[2]+S.ge[3]:0,ce=cu===S.e&&us[S.e]===1,I=ce?V/REC:0;return I>L?{I:L,V:L*REC,lim:1}:{I,V,lim:0}},Ie=()=>ie().I,area=i=>Math.PI*ESP[i].d*ESP[i].d/4;
// par que el campo hace sobre la espira cuando su normal forma el ángulo x (rad) con el eje de las bobinas; tira de ella hacia ángulos menores
const parM=x=>cu<0?0:CHB*LAB.kc*Ib()*Ie()*ESP[cu].n*area(cu)*Math.sin(x);
const TMX=3.1e-3*TB.br,TMI=-.15e-3*TB.br; // hasta dónde se puede girar el índice: la escala del canto, de 0 a 3 mN
// la barra: un péndulo de torsión con algo de amortiguamiento y dos topes. f: giro desde su señal; w: velocidad
const W0=2*Math.PI/2.1,ZET=.30;
const eqT=f=>(S.T*LAB.kt+S.z+S.dz-parM(D.a*DEG+f))/TBK-f;
function barra(dt){const n=Math.max(1,Math.ceil(dt/.005)),h=dt/n;let mv=false;for(let i=0;i<n;i++){const e=eqT(D.f);if(Math.abs(D.w)<.0008&&(Math.abs(e)<.0003||Math.abs(D.f)>=TB.fm&&e*D.f>0)){D.w=0;continue}D.w+=(W0*W0*e-2*ZET*W0*D.w)*h;D.f+=D.w*h;mv=true;if(Math.abs(D.f)>TB.fm){D.f=Math.sign(D.f)*TB.fm;if(D.w*D.f>0){if(Math.abs(D.w)>.12)SON.golpe([[1850,.030,.05],[3900,.016,.03],[620,.03,.03]],Math.min(1,Math.abs(D.w)),BAL.g.position);D.w*=-.12}}}if(mv){BAL.gira(D.f);cuelga();hilos()}return mv}
const quieta=()=>{for(let i=0;i<4000;i++)if(!barra(.02))break};
/* ================= mover cosas ================= */
const sig=()=>{mcSync();D.tl=9;zumba();invalidate()};
let gT=0;const girM=(p,v=1,f=1500)=>{const t=performance.now();if(t-gT<45)return;gT=t;SON.roce({f:[['bandpass',f+f/3*Math.random(),2.4]],v:.030*v,a:.004,d:.026,p})};
SON.capa('src',{osc:[[100,1],[200,.35],[300,.12]],g:.0055,p:()=>SRB.g.position});const zumba=()=>SON.pon('src',(S.on+S.oe)*.65);SON.alAbrir(()=>setTimeout(zumba,120));
function setT(v,k){v=cl(v,TMI,TMX);if(v===S.T)return;if(!k)D.Tq=null;S.T=v;BAL.lee(v);girM(BAL.g.position,1.1,900);sig()}
function setZ(v){v=cl(v,-1e-4,1e-4);if(v===S.z)return;S.z=v;BAL.cero(v/1e-4*3.2);girM(BAL.g.position,.9,1100);sig()}
function setVb(v){v=cl(v,0,12);if(v===S.vb)return;S.vb=v;SRB.V.pon(v);girM(SRB.g.position);sig()}
function setLb(v){v=cl(v,0,2);if(v===S.lb)return;S.lb=v;SRB.A.pon(v);girM(SRB.g.position);sig()}
const MF=[['V',18],['Vf',1],['A',5],['Af',.3]];function setGe(q,v){v=cl(v,0,MF[q][1]);if(v===S.ge[q])return;S.ge[q]=v;SRE[MF[q][0]].pon(v);girM(SRE.g.position,.8);sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;S.on=v;SRB.pon(v);SON.boton(SRB.g.position,1.1);sig()}
function setOe(v){v=v?1:0;if(v===S.oe)return;S.oe=v;SRE.pon(v);SON.boton(SRE.g.position,1.1);sig()}
function setDb(id){if(id===S.db)return;S.db=id;MIB.set(id);SON.muesca(MIB.g.position,1,.8);sig()}
function setDe(id){if(id===S.de)return;S.de=id;MIE.set(id);SON.muesca(MIE.g.position,1,.8);sig()}
// los hilos de la espira no quedan igual después de tocarla: el cero se mueve un poco
const desaj=()=>{S.dz=(Math.random()<.5?-1:1)*(6+13*Math.random())*1e-6};
function setAn(a){a=cl(Math.round(a/15)*15,0,90);if(a===S.a)return;S.a=a;desaj();SON.muesca(BAL.g.position,.55,1.5);sig()}
function setE(i){if(i===S.e)return;S.e=i;desaj();sig()}
function setPart(p){if(p===S.part)return;S.part=p;if(!PAR[p].includes(S.e))setE(PAR[p][0]);if(p>1)setAn(90);sig()}
// el índice vuelve solo al cero de la escala
function aCero(){if(S.T===0)return;D.Tq=0;invalidate()}
/* ----- el relevo de las espiras: la que está colgada baja, sale por dentro de la bobina de delante y va a su sitio; después entra la otra por el mismo camino ----- */
let cu=S.e;const us=ESP.map((_,i)=>+(i===cu)),QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),PA=V3(),PB=V3(),VS=V3(),ES=V3(1,1,1),MB=new THREE.Matrix4(),UP=V3(0,1,0);
const pon=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)},enH=()=>mul(BAL.W2(),MX(0,TB.yh,0,0,Math.PI/2+D.a*DEG));
// la espira que está puesta gira con la barra
function cuelga(){if(cu>=0)pon(ESQ[cu],enH())}
function pose(i,u){const o=ESQ[i];if(u>=1){pon(o,enH());return}const A=o.pie(...LAY[LK].es[i]),B=enH();if(u<=0){pon(o,A);return}
 const c=o.c,k1=sst(0,.18,u),k2=sst(.10,.86,u),k3=sst(.84,1,u);A.decompose(PA,QA,VS);B.decompose(PB,QB,VS);const a=V3(0,-c,0).applyQuaternion(QA).add(PA),b=V3(0,-c,0).applyQuaternion(QB).add(PB).addScaledVector(UP,-.034),t=LK==='T'?.092:0,C=new THREE.CatmullRomCurve3([a.clone().addScaledVector(UP,.050+t*.4),a.clone().lerp(hacia(HEL.W,-.250,HC.y-.030,.02),.55).addScaledVector(UP,.030+t),hacia(HEL.W,-.215,HC.y-.030,.01),hacia(HEL.W,-.080,b.y,0),b],false,'centripetal'),p=C.getPointAt(k2);p.addScaledVector(UP,.050*(k1-1)+.034*k3);QA.slerp(QB,sst(.10,.62,u));p.add(V3(0,c,0).applyQuaternion(QA));MB.compose(p,QA,ES);pon(o,MB)}
function relevo(dt){if(cu===S.e&&us[cu]===1)return false;const p0=BAL.g.position;let mv=false;
 for(let i=0;i<ESP.length;i++)if(i!==S.e&&us[i]>0){const a=us[i];if(a===1){SON.saca(p0,.7);cu=-1;sig()}us[i]=Math.max(0,a-dt/1.45);pose(i,us[i]);if(us[i]===0){SON.golpe([[2100,.020,.05],[3300,.012,.04],[900,.02,.03]],.8,ESQ[i].g.position);if(BAKE.done)BAKE.request(520)}mv=true}
 if(!mv&&us[S.e]<1){const a=us[S.e];us[S.e]=Math.min(1,a+dt/1.45);pose(S.e,us[S.e]);if(a<.95&&us[S.e]>=.95)SON.enchufa(p0,.7);if(us[S.e]===1){cu=S.e;if(BAKE.done)BAKE.request(520);sig()}mv=true}return mv}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]; hel: bobinas y, con ellas, la balanza; es: espiras que esperan, [x, z, hacia dónde apuntan las patas]. S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{hel:[0,-.020,.96],srb:[-.410,-.120,.22],mb:[-.252,.178,.06],sre:[.450,-.085,-.26],me:[.318,.170,-.12],es:[[.090,.330,.5],[.090,.330,.5],[.140,.315,.5],[.190,.298,.5],[.232,.282,.5]]},
 T:{hel:[0,-.150,.96],srb:[-.236,.240,.10],mb:[-.062,.300,.03],sre:[.200,.240,-.10],me:[.062,.300,-.03],es:[[-.080,.470,.4],[-.080,.470,.4],[-.020,.470,.4],[.040,.465,.4],[.090,.460,.4]]}};
let LK='';const K=k=>({B1:()=>[SRB.sal(SRB.cl.p),MIB.sal(MIB.cl['10A'])],B2:()=>[MIB.sal(MIB.cl.COM),HEL.j('d2')],B3:()=>[HEL.j('d1'),HEL.j('i1')],B4:()=>[HEL.j('i2'),SRB.sal(SRB.cl.n)],E1:()=>[SRE.sal(SRE.cl.p),BAL.sal(BAL.cl.b)],E2:()=>[BAL.sal(BAL.cl.a),MIE.sal(MIE.cl['10A'])],E3:()=>[MIE.sal(MIE.cl.COM),SRE.sal(SRE.cl.n)]})[k]();
const enB=(x,z)=>{const p=hacia(HEL.W,x,0,z);return [p.x,p.z]};
// cable corto entre dos clavijas: sale recto de cada una y se curva como un hilo algo rígido, sin bajar de la mesa
const curva2=(a,b,f=.42,s=.010,g=f,n=6)=>{const k=.014,A=a.p.clone().addScaledVector(a.d,k),B0=b.p.clone().addScaledVector(b.d,k),l=A.distanceTo(B0),B=A.clone().addScaledVector(a.d,l*f),C=B0.clone().addScaledVector(b.d,l*g),L=[],m=CABR+.0004;for(let i=1;i<=n;i++){const t=i/(n+1),u=1-t,q=[u*u*u,3*u*u*t,3*u*t*t,t*t*t],e=c=>A[c]*q[0]+B[c]*q[1]+C[c]*q[2]+B0[c]*q[3],y=e('y')-s*4*t*u;L.push([e('x'),y>m+.02?y:m+.02*Math.exp((y-m)/.02-1),e('z')])}return L};
// de la mesa al distribuidor: los dos cables pasan por dentro de la bobina de detrás y bajan por fuera de ella, delante de la varilla del soporte. l: 0, el del bloque de la izquierda; 1, el otro
const SUB=[[[.076,-.157],[.046,-.160],[.028,.060,-.162],[.023,.180,-.163],[.025,.280,-.146],[.030,.345,-.106],[.0355,.385,-.066]],[[.100,-.188],[.084,.060,-.180],[.080,.180,-.174],[.073,.280,-.150],[.066,.345,-.108],[.0605,.385,-.066]]],
 sube=l=>SUB[l].map(q=>{const p=hacia(BAL.W,q[0],q.length>2?q[1]:0,q[q.length-1]);return q.length>2?[p.x,p.y,p.z]:[p.x,p.z]});
const VIA={S:{B1:()=>[[-.376,-.030],[-.394,.060],[-.398,.150],[-.378,.220],[-.334,.242],[-.300,.224]],B2:()=>[[-.216,.220],[-.182,.216],[-.166,.156],[-.166,.060],[-.144,-.066],[-.072,-.168],[.005,-.196]],B3:()=>[enB(.185,.045),enB(.150,.122),enB(0,.155),enB(-.150,.130)],B4:()=>[enB(-.215,.030)],E1:e=>[[.440,-.012],[.352,-.006],[.262,-.070],...sube(1)],E2:e=>[...sube(0).reverse(),[.192,-.030],[.208,.060],[.222,.150],[.246,.208],[.278,.212]],E3:()=>[[.350,.222],[.396,.222],[.424,.168],[.434,.080],[.440,.006]]},
 T:{B1:e=>curva2(...e,.45,.010,.45),B2:()=>[[-.042,.352],[-.024,.374],[-.006,.352],[-.005,.310],[-.010,.200],[-.082,.045],[-.186,-.080],[-.150,-.205],[-.070,-.302],[.005,-.326]],B3:()=>[enB(.185,.045),enB(.150,.122),enB(0,.155),enB(-.150,.130)],B4:()=>[enB(-.200,.030),[-.090,.070],[-.106,.180],[-.112,.246],[-.136,.288],[-.172,.300]],E1:e=>[[.150,.290],[.128,.250],[.128,.160],[.158,.030],[.198,-.110],...sube(1)],E2:e=>[...sube(0).reverse(),[.160,-.130],[.118,.000],[.058,.095],[.012,.200],[.006,.310],[.006,.352],[.022,.382],[.046,.368],[.042,.334]],E3:e=>curva2(...e,.55,.010,.45)}};
function cable(k){const e=K(k);HZ.set(k,...e,VIA[LK][k](e),{k:.014})}
// los dos hilos finos: salen por arriba del distribuidor, pasan por encima de la bobina y cuelgan flojos, cada uno por su lado, hasta que entran por arriba en el portaespiras. Lo del final gira con la barra
const LAZ=[[[.0385,.5160,-.0560],[.0389,.5310,-.0538],[.0408,.5385,-.0452],[.0440,.5260,-.0355],[.0470,.4920,-.0320],[.0490,.4400,-.0330],[.0440,.3900,-.0340],[.0335,.3500,-.0300]],[[.0575,.5160,-.0560],[.0579,.5295,-.0535],[.0600,.5345,-.0442],[.0640,.5200,-.0350],[.0680,.4800,-.0320],[.0670,.4250,-.0330],[.0570,.3720,-.0320],[.0430,.3360,-.0270]]],
 LAF=[[[.0190,.3368,-.0220],[.0065,.3400,-.0090],[-.0020,.3412,-.0016],[-TB.hx,.3350,0],[-TB.hx,.3275,0]],[[.0270,.3225,-.0170],[.0150,.3318,-.0055],[.0072,.3392,-.0008],[TB.hx,.3345,0],[TB.hx,.3275,0]]];
const hilos=()=>{const c=Math.cos(D.f),s=Math.sin(D.f),W=(x,y,z)=>hacia(BAL.W,x,y,z);for(const q of[0,1])HF.pon('H'+(2-q),new THREE.CatmullRomCurve3(LAZ[q].map(p=>W(...p)).concat(LAF[q].map(([x,y,z])=>W(x*c+z*s,y,-x*s+z*c))),false,'centripetal'))};
function layout(){LK=TALL?'T':'S';const L=LAY[LK];HEL.sit(...L.hel);BAL.sit(L.hel[0],L.hel[1],L.hel[2]-Math.PI/2);for(const [k,o] of[['srb',SRB],['mb',MIB],['sre',SRE],['me',MIE]])o.sit(...L[k]);BAL.gira(D.f);ESP.forEach((_,i)=>pose(i,us[i]));for(const k of['B1','B2','B3','B4','E1','E2','E3'])cable(k);hilos();
 {const s=SRB.red(),t=SRE.red();HR.set('M1',...redC(s,s.p.x-.030,[[s.p.x-.012,s.p.z-.110]]));HR.set('M2',...redC(t,t.p.x+(TALL?.075:.030),[[t.p.x+(TALL?.030:.012),t.p.z-.110]]))}COR.pon();
 for(const [k,o] of[['mb',MIB],['me',MIE]]){const p=hacia(o.W,0,0,.0250);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y;RT[k].updateMatrixWorld(true)}}
/* ================= vistas ================= */
const VW={S:[.0,.30],T:[.0,.46],P:[.0,.34]};
function applyState(){D.a=S.a;D.on=1;cu=S.e;us.fill(0);us[cu]=1;if(S.ini){S.ini=0;S.T=parM(S.a*DEG)/LAB.kt}D.f=0;D.w=0;D.Tq=null;BAL.lee(S.T);BAL.cero(S.z/1e-4*3.2);BAL.orienta(S.a*DEG);SRB.V.pon(S.vb);SRB.A.pon(S.lb);SRB.pon(S.on);MF.forEach(([k],i)=>SRE[k].pon(S.ge[i]));SRE.pon(S.oe);MIB.set(S.db);MIE.set(S.de);if(LK){ESP.forEach((_,i)=>pose(i,us[i]));quieta();BAL.gira(D.f);cuelga();hilos()}mide();SRE.ya();zumba();invalidate()}
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)*1.414};
function mide(){const am=(o,I,g)=>{const p=podP(o.pos);return o.lee(p.fn==='OHM'||p.fn==='CAP'?null:p.id==='DCA10'?I*g*(1+gauss()*.0004):0)},a=am(MIB,Ib(),LAB.gB),b=am(MIE,Ie(),LAB.gE);SRB.lim(S.on&&S.vb/RCB>S.lb+1e-9);const g=ie();SRE.cv(S.oe&&!g.lim);SRE.cc(S.oe&&g.lim);const c=SRE.marca(g.I,g.V);if(a||b)refresca();if(c)invalidate();return a||b||c}
setInterval(()=>{if(!document.hidden)mide()},650); // solo cambian las pantallas: se rehace su trozo de imagen, no la escena
function paso(dt){let mv=relevo(dt);if(D.a!==S.a){const e=S.a-D.a,p=dt*110;D.a=Math.abs(e)<=p?S.a:D.a+Math.sign(e)*p;BAL.orienta(D.a*DEG);cuelga();mv=true}
 if(D.Tq!==null){const e=D.Tq-S.T,p=dt*2.6e-4;setT(Math.abs(e)<=p?D.Tq:S.T+Math.sign(e)*p,1);if(S.T===D.Tq)D.Tq=null;mv=true}
 if(barra(dt))mv=true;if(SRE.paso(dt))mv=true;D.tl+=dt;if(D.tl>.3){D.tl=0;mide()}if(AUGON||AUG.visible)mv=augPaso(dt)||mv;return mv}
/* ================= lo que no se ve: corriente, campo de las bobinas, momento de la espira y par ================= */
// Campo de las dos bobinas por cada amperio, en su plano vertical (x: su eje; y: arriba)
function cBob(x,y){const dy=y-HC.y,r=Math.abs(dy);let a=0,b=0;for(const s of[-1,1])for(const u of[-.0060,0,.0060])for(const v of[-.0080,0,.0080]){const q=espira(HC.R+u,x-s*HC.e-v,r,.003);a+=q[0];b+=q[1]}return [a,b*Math.sign(dy||1)]}
const CDE=[],COD=(()=>{const c={},R=HC.R+HC.t/2-.0011;for(const s of[-1,1])for(const v of[-.0070,0,.0070]){const n='B'+s+v,P=[];CDE.push(n);for(let i=0;i<=90;i++){const a=(.36+(2*Math.PI-.72)*i/90);P.push(V3(s*HC.e+v,HC.y-R*Math.cos(a),R*Math.sin(a)))}const q=new THREE.CatmullRomCurve3(P);q.L=q.getLength();c[n]=q}
 const o=corrientes({c},CDE);for(const n of CDE){SC.remove(o.L[n].q);HEL.g.add(o.L[n].q)}return o})();
const AUX={L:[],m:flecha(AUG,'#8a3ff0',.0021),T:flecha(AUG,'#ee6c05',.0021)};AUX.lB=letra(AUG,'B',[.170,HC.y+.030,0],.040);AUX.lm=letra(AUG,'m',[0,0,0],.040,'#7a33dd');AUX.lT=letra(AUG,'T',[0,0,0],.040,'#d95f00');
function campos(){if(AUX.L.length)return;const lin1=(r,s)=>{const P=[];let x=0,y=HC.y+r;for(let i=0;i<420;i++){P.push([x,y,0]);const b=cBob(x,y),m=Math.hypot(...b)||1,h=.005*s,c=cBob(x+b[0]/m*h/2,y+b[1]/m*h/2),n=Math.hypot(...c)||1;x+=c[0]/n*h;y+=c[1]/n*h;if(Math.abs(x)>.225||y<.004||y>.45)break;if(s>0&&i>20&&x<0)break}return P};
 for(const r of[-.150,-.100,-.050,0,.050,.100,.150])AUX.L.push(lineaB(AUG,lin1(r,-1).reverse().concat(lin1(r,1).slice(1)),{n:150,r:.00085,flechas:[.22,.78]}))}
function augPaso(dt){const on=AUGON;if(on&&!AUG.visible){campos();AUG.visible=true}if(!on){AUG.visible=false;COR.anda(false,0);COD.anda(false,0);return true}
 const i=Ib(),e=Ie();for(const n of['B1','B2','B3','B4'])COR.set(n,i/2.4);for(const n of['E1','E2','E3'])COR.set(n,e/5);for(const n of CDE)COD.set(n,i/2.4);COR.anda(true,dt);COD.anda(true,dt);const kB=Math.sqrt(Math.min(1,i/2));for(const l of AUX.L)l.m.opacity=.72*kB;AUX.lB.material.opacity=kB;
 // m: perpendicular a la espira; T: par del campo, según el hilo; los dos, con su propia escala
 const a=D.a*DEG+D.f,c=V3(0,HC.y,0),m=e&&cu>=0?e*ESP[cu].n*area(cu):0,lm=m?.045+.080*Math.min(1,m/.17):0,T=parM(a),lT=T>1e-7?.030+.120*Math.min(1,T/2.4e-4):0,dm=V3(Math.cos(a),0,-Math.sin(a));AUX.m.pon(c,dm.clone().multiplyScalar(lm));AUX.T.pon(c,V3(0,-lT,0));AUX.lm.visible=lm>0;AUX.lT.visible=lT>0;AUX.lm.position.copy(c).addScaledVector(dm,lm+.020);AUX.lT.position.set(.022,HC.y-lT-.004,0);return i>0||e>0}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(x.v===2&&n(x.gB,.99,1.01)&&n(x.gE,.99,1.01)&&n(x.kc,.98,1.02)&&n(x.kt,.98,1.02)))return;LAB={v:2,gB:x.gB,gE:x.gE,kc:x.kc,kt:x.kt};const o=initState(),r=(k,a,b,d)=>Math.round(f(k,a,b,d)),g=s.ge;S={part:r('part',0,3,0),e:r('e',0,4,0),a:Math.round(f('a',0,90,90)/15)*15,T:f('T',TMI,TMX,0),z:f('z',-1e-4,1e-4,0),dz:f('dz',-3e-5,3e-5,0),on:r('on',0,1,1),vb:f('vb',0,12,12),lb:f('lb',0,2,2),oe:r('oe',0,1,1),ge:Array.isArray(g)&&g.length===4&&MF.every((m,i)=>n(g[i],0,m[1]))?g.slice():o.ge,db:podP(s.db)?s.db:'DCA10',de:podP(s.de)?s.de:'DCA10',ini:s.ini?1:0};if(!PAR[S.part].includes(S.e))S.e=PAR[S.part][0]}
/* ================= piezas que se manejan ================= */
const KEYS={hel:{dbl:()=>[HEL.cen(),.80,HEL.g.rotation.y-.95,.30]},bal:{dbl:()=>[hacia(BAL.W,0,.555,0),TALL?.62:.50,BAL.g.rotation.y+.25,.30]},srb:{dbl:()=>SRB.vista()},sre:{dbl:()=>SRE.vista()}};
tag(HEL.B,'hel');tag(BAL.B,'bal');tag(BAL.B2,'bal');tag(SRB.B,'srb');tag(SRE.B,'sre');tag(SRB.S,'sbi');KEYS.sbi={tap(){setOn(!S.on)},dbl:KEYS.srb.dbl};tag(SRE.S,'sei');KEYS.sei={tap(){setOe(!S.oe)},dbl:KEYS.sre.dbl};polK(MIB,setDb);polK(MIE,setDe);
mandoK('bV',SRB.V,{get:()=>S.vb,set:setVb,p:.05,r:1},KEYS.srb.dbl);mandoK('bA',SRB.A,{get:()=>S.lb,set:setLb,p:.01,r:.2},KEYS.srb.dbl);MF.forEach(([k,m],q)=>mandoK('se'+k,SRE[k],{get:()=>S.ge[q],set:v=>setGe(q,v),p:m/900,r:m/36},KEYS.sre.dbl));
// el índice y el aro del cero giran alrededor del hilo: se arrastran y, en el disco, tocar una cifra lleva allí el índice
const alHilo=h=>{const q=h.point.clone().applyMatrix4(new THREE.Matrix4().copy(BAL.W).invert());return Math.atan2(q.x,q.z)},gira1=(get,set,k,p)=>({wheel(q,h,e){set(get()+q*p*ruedaGan(e,q,1.22,20))},grab(h){const n=V3(0,1,0),A=pt=>{const q=pt.clone().applyMatrix4(new THREE.Matrix4().copy(BAL.W).invert());return Math.atan2(q.x,q.z)};let a=null;const p0=planePt(n,h.point);if(!p0)return null;a=A(p0);return {move(){const r=planePt(n,h.point);if(!r)return;const b=A(r);let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));a=b;set(get()+d*k)}}},dbl:()=>KEYS.bal.dbl()});
KEYS.tam=Object.assign(gira1(()=>S.T,setT,TBK,1e-6),{tap(h){let v=alHilo(h)-TB.g0;v=Math.atan2(Math.sin(v),Math.cos(v));setT(Math.round(v/TB.ga*20)/20*1e-3*TB.br)}});KEYS.cer=gira1(()=>S.z,setZ,1e-4/3.2,1e-6);tag(BAL.D,'tam');tag(BAL.E,'tam');tag(BAL.C,'cer');
KEYS.por={wheel(q){setAn(S.a+15*Math.sign(q))},tap(){setAn(S.a>=90?0:S.a+15)},dbl:()=>[hacia(BAL.W,0,.285,0),.34,BAL.g.rotation.y+.35,.20]};tag(BAL.H,'por');
ESQ.forEach((o,i)=>{tag(o.B,'es'+i);KEYS['es'+i]={tap(){if(us[i]===0){const p=PAR[S.part].includes(i)?S.part:PAR.findIndex(q=>q.includes(i));if(p!==S.part){S.part=p;if(p>1)setAn(90)}setE(i)}},dbl:()=>us[i]===1?KEYS.por.dbl():[hacia(o.W,0,-o.c,0),.34,LAY[LK].es[i][2]-.6,.40]}});
const HLG={T:[BAL.D],z:[BAL.C],a:[BAL.H],ib:[SRB.A.B],ie:[SRE.A.B]};
/* ================= lecturas: la escala de la balanza y su señal, de frente, y los dos amperímetros ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(c,t)=>{const e=document.createElement('div');e.className='rz '+c;e.setAttribute('role','img');e.setAttribute('aria-label',t);return e},RZE=rz('esc','La escala del dinamómetro, junto a su índice'),RZM=rz('sen','La señal, vista desde arriba: la barra tiene que quedar entre las dos puntas');
const BGE=new THREE.Color(dk()?'#8d9397':'#c9cccb'),BGM=new THREE.Color(dk()?'#3a4442':'#51605d'),PIB_=mkPin('pinB','','La escala del dinamómetro y la señal de la barra, de cerca',{cls:'lect fix',draw(br){const v=AUG.visible;AUG.visible=false;{const q=BAL.ind();drawOrtho(rectIn(RZE,br,2),q.c.clone().addScaledVector(q.n,.0045),q.n.clone().negate(),UP,.0720,{near:.010,far:.022,bg:BGE})}{const q=BAL.sen();drawOrtho(rectIn(RZM,br,2),q.c.clone().addScaledVector(q.n,.0040),q.n.clone().negate(),q.u,.0240,{near:.014,far:.030,bg:BGM})}AUG.visible=v}}),PIN=mkPin('pinL','','Lecturas de los amperímetros',{cls:'lect fix lcds'});
PIB_.el.append(fig('Dinamómetro (mN)',RZE),fig('Señal',RZM));PIN.el.append(fig('Espira: <i>I</i>',MIE.L.dom()),fig('Bobinas: <i>I</i>′',MIB.L.dom()));
ventanitas([PIB_,PIN],{port:[['vfi','vsi','vsd'],['viz','vfi','vsi','vsd','vfd']],movil:[['vsi','vfi'],['vfi','vsd','vsi','viz']],tumb:[['vfi'],['vsi','viz','vsd']]});
DESK.more=()=>{const L=[];for(const q of[RT.mb,RT.me])for(const x of[-1,1])L.push(hacia(q.matrixWorld,x*.045,0,.0120));for(const [x,z] of LAY[LK].es)L.push(V3(x,.005,z+.055),V3(x,.115,z));return L};
/* ================= panel ================= */
partes([['I','ángulo'],['II','corriente'],['III','vueltas'],['IV','diámetro']],()=>S.part,setPart);
// en las partes I y II, el ángulo; en las otras dos, un botón por espira
{const r=mcSl(()=>S.part<2?{l:()=>'Ángulo <i>α</i>',n:'Ángulo entre la normal de la espira y el campo',a:0,b:90,s:15,f:15,g:()=>S.a,w:setAn,hl:'a'}:null).parentNode;MC.push(()=>{const v=S.part<2;if(r._v===v)return;r._v=v;r.style.display=v?'':'none'})}
{const row=mcRow('segs cob');row.setAttribute('role','group');row.setAttribute('aria-label','Espira que se cuelga');for(let j=0;j<3;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>setE(PAR[S.part][j]);row.appendChild(b);MC.push(()=>{if(S.part<2)return;const i=PAR[S.part][j],t='<span>'+(S.part===2?'<i>n</i> = '+ESP[i].n:'<i>d</i> = '+String(ESP[i].d*100).replace('.',',')+' cm')+'</span>',on=S.e===i;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}MC.push(()=>{const v=S.part>1;if(row._v===v)return;row._v=v;row.style.display=v?'':'none'})}
mcSl(()=>({l:()=>'Dinam<span class="pq">ómetro</span><span class="gq">.</span>',n:'Mando del dinamómetro, en milinewtons',a:-.15,b:3.1,s:.002,f:.01,g:()=>S.T/TB.br*1e3,w:v=>setT(v*1e-3*TB.br),hl:'T'}));
mcSl(()=>({l:()=>'Cero',n:'Aro del cero del dinamómetro',a:-.80,b:.80,s:.002,f:.005,g:()=>S.z/TB.br*1e3,w:v=>setZ(v*1e-3*TB.br),hl:'z'}));
mcSl(()=>({l:()=>'Espira <i>I</i>',n:'Corriente de la espira: límite de su fuente',a:0,b:5,s:.01,f:.01,g:()=>S.ge[2],w:v=>setGe(2,v),hl:'ie'}));
mcSl(()=>({l:()=>'Bobinas <i>I</i>′',n:'Corriente de las bobinas: límite de su fuente',a:0,b:2,s:.01,f:.01,g:()=>S.lb,w:setLb,hl:'ib'}));
mcActs([{go:true,h:()=>S.on?'<span class="two">Apagar<br>bobinas</span>':'<span class="two">Encender<br>bobinas</span>',on(){setOn(!S.on)}},{h:()=>'<span class="two">Dinam<span class="pq">ómetro</span><span class="gq">.</span><br>a cero</span>',on:aCero}]);
const API={CHB,mide,HEL,BAL,SRB,SRE,MIB,MIE,ESQ,HZ,HR,HF,COR,D,Ib,Ie,parM,eqT,barra,quieta,setT,setZ,setVb,setLb,setGe,setOn,setOe,setAn,setE,setPart,aCero,cable,VIA,LAY,layout,pose,hilos,us:()=>us,cu:()=>cu,salta(){cu=S.e;us.fill(0);us[cu]=1;D.a=S.a;BAL.orienta(D.a*DEG);ESP.forEach((_,i)=>pose(i,us[i]));if(D.Tq!==null){setT(D.Tq,1);D.Tq=null}quieta();mide();mcSync();invalidate()},pasa(t,h=.04){for(let q=0;q<t;q+=h)paso(h);invalidate()},paso};
