/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: calibración de los polímetros, valores reales de los reóstatos (tolerancia de fabricación), resistencia de los cables y las dos pilas, [fuerza electromotriz, resistencia interna]
const newLab=()=>({g:[1+(rnd()-.5)*.012,1+(rnd()-.5)*.008],R:[100*(.96+rnd()*.08),10*(.96+rnd()*.08)],w:.05+rnd()*.03,p:[[4.58+rnd()*.16,.42+rnd()*.30],[9.32+rnd()*.24,1.45+rnd()*.75]]});
let LAB=newLab();const SESV=2;
const initState=()=>({bat:0,u:[.10,.5],m:[{on:true,d:'DCA10'},{on:true,d:'DCV20'}]});let S=initState();
const POL=[AM,VM],RHO=[RA,RB];
/* ================= física ================= */
function solve(){const [e,Ri]=LAB.p[S.bat],Re=LAB.R[0]*S.u[0]+LAB.R[1]*S.u[1]+LAB.w,I=e/(Ri+Re);return {I,V:e-I*Ri,Re}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
let NOW=solve();
function mide(){NOW=solve();const a=AM.p(),v=VM.p();let ch=AM.lee(a.id==='DCA10'?baila(NOW.I*LAB.g[0],a):0);ch=VM.lee(v.fn==='DCV'?baila(NOW.V*LAB.g[1],v):0)||ch;for(const n of['C1','C2','C3','C4'])COR.set(n,NOW.I/.6);if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
function setBat(k){if(k===S.bat)return;S.bat=k;pilas();cablesP();const p=PIL[k].g.position;SON.apoya(p,.5);for(const t of[.10,.19,.30,.38])setTimeout(()=>SON.pinza(p,.7),t*1000);mide();sig()}
function setU(k,u){u=cl(u,0,1);if(u===S.u[k])return;SON.cursor(RHO[k].g.position,(u-S.u[k])*RHO[k].rec,2.2);S.u[k]=u;RHO[k].set(u);mide();sig()}
function setDial(i,id){if(S.m[i].d===id)return;const dc=POL[i].p().i===podP(POL[i].mod,id).i;S.m[i].d=id;POL[i].set(id);if(dc)SON.tecla(POL[i].g.position,1.2);else SON.muesca(POL[i].g.position,.7,1.4);mide();sig()}
function enciende(i){S.m[i].on=!S.m[i].on;POL[i].enc(S.m[i].on);SON.boton(POL[i].g.position,.8);mide();sig()}
// la que no se usa ni se ve ni se puede pinchar
const CAPA=new Map();function pilas(){PIL.forEach((p,i)=>{const on=i===S.bat;p.g.visible=on;p.g.traverse(q=>{if(!q.isMesh)return;if(!CAPA.has(q))CAPA.set(q,q.layers.mask);q.layers.mask=on?CAPA.get(q):0})})}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; W: la misma, en una ventana ancha y baja; T: móvil en vertical: la pila, en el centro; a su izquierda, el voltímetro y sus dos cables; a su derecha, el amperímetro; detrás, los dos reóstatos. La pila va girada media vuelta, con las pinzas del voltímetro hacia delante
const LAY={S:{vm:[-.262,-.120,.10],pil:[-.236,.085,.10],ra:[-.078,.105,.04],rb:[.070,.135,-.03],am:[.236,-.045,-.12]},W:{vm:[-.360,-.060,.10],pil:[-.305,.118,.10],ra:[-.110,.110,.04],rb:[.062,.135,-.03],am:[.300,.010,-.12]},T:{vm:[-.205,.285,.03],pil:[0,.165,Math.PI],ra:[-.135,-.045,0],rb:[.135,-.045,0],am:[.205,.285,-.03]}};
let LK='';
const K=k=>({C1:()=>[PIL[S.bat].sal(PIL[S.bat].cl.cp),RA.sal(RA.cl.c)],C2:()=>[RA.sal(RA.cl.e),RB.sal(RB.cl.c)],C3:()=>[RB.sal(RB.cl.e),AM.sal(AM.cl['10A'])],C4:()=>[AM.sal(AM.cl.COM),PIL[S.bat].sal(PIL[S.bat].cl.cn)],V1:()=>[VM.sal(VM.cl.V),PIL[S.bat].sal(PIL[S.bat].cl.vp)],V2:()=>[VM.sal(VM.cl.COM),PIL[S.bat].sal(PIL[S.bat].cl.vn)]})[k]();
// los dos del voltímetro, que está al lado de la pila: bajan casi hasta la mesa y suben a la pinza en un arco; u: hacia qué lado se abren
const arcoV=u=>(a,b)=>{const q=(t,y,x)=>[a.p.x+(b.p.x-a.p.x)*t+u*x,y,a.p.z+(b.p.z-a.p.z)*t];return {v:[q(.30,.010,.007),q(.66,.006+b.p.y*.36,.010)],k2:.018}};
const VIA={S:{V1:arcoV(1),V2:arcoV(-1),C1:{v:[[-.150,.205],[-.095,.220]]},C2:{v:[[-.045,.212],[.005,.222]]},C3:{v:[[.104,.238],[.160,.205],[.182,.080]]},C4:{v:[[.262,.060],[.236,.190],[.120,.282],[-.080,.292],[-.215,.225]]}},W:{V1:arcoV(1),V2:arcoV(-1),C1:{v:[[-.200,.226],[-.132,.232]]},C2:{v:[[-.077,.217],[-.012,.226]]},C3:{v:[[.096,.236],[.168,.222],[.232,.135]]},C4:{v:[[.330,.112],[.306,.205],[.200,.274],[.020,.296],[-.170,.292],[-.296,.240]]}},T:{V1:{v:[[-.166,.012,.328],[-.143,.350],[-.103,.350],[-.064,.325],[-.040,.014,.282],[-.031,.048,.240]]},V2:{v:[[-.204,.012,.330],[-.196,.362],[-.160,.386],[-.100,.390],[-.040,.372],[.002,.330],[.016,.018,.280],[.021,.056,.240]]},
  C1:a=>{const {x,y}=a.p;return {v:[[x-.021,y*.86,.103],[x*.69-.0515,y*.30+.022,.073],[x*.27-.0800,.038,.043],[-.098,.050,.013]]}},C2:{v:[[-.112,.013],[-.068,.038],[.000,.049],[.066,.040],[.106,.022,.012]]},C3:{v:[[.154,.004],[.149,.050],[.139,.110],[.135,.200],[.137,.285],[.144,.318],[.158,.334]]},
  C4:{v:[[.222,.012,.328],[.214,.354],[.186,.367],[.148,.362],[.119,.335],[.109,.280],[.105,.210],[.099,.135],[.088,.020,.100],[.067,.060,.093]]}}};
function cable(k){const [a,b]=K(k),w=VIA[LK][k]||{},v=typeof w==='function'?w(a,b):w;HZ.set(k,a,b,v.v,v)}
function cablesP(){for(const k of['C1','C4','V1','V2'])cable(k);COR.pon()}
const RTP={S:{vm:[0,.030],am:[0,.030]},W:{vm:[.107,-.016],am:[-.105,-.006]},T:{vm:[0,.132],am:[0,.132]}}; // rótulos: delante de cada polímetro; en W, al lado, y en T, más abajo, donde no los tapan los cables
function layout(){LK=disp();const L=LAY[LK];for(const [k,o] of[['vm',VM],['pil',PT],['pil',P9V],['ra',RA],['rb',RB],['am',AM]])o.sit(...L[k]);for(const p of PIL)p.vuelta(LK==='T');pilas();for(const k of['C2','C3'])cable(k);cablesP();
 for(const [k,o] of[['vm',VM],['am',AM]]){const [x,z]=(RTP[LK]||RTP.S)[k],p=hacia(o.W,x,0,z);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y;RT[k].scale.setScalar(LK==='W'?1.18:1)}}
// en vertical, los rótulos cuentan para el encuadre
DESK.more=()=>LK==='T'?[RT.vm,RT.am].flatMap(q=>{q.updateMatrixWorld();return [-.058,.058].map(x=>V3(x,0,.0180).applyMatrix4(q.matrixWorld))}):[];
/* ================= vistas y piezas que se manejan ================= */
const VW={get S(){return [.02,LK==='W'?.54:.60]},T:[0,.74],P:[0,.52]};
function applyState(){RHO.forEach((r,i)=>r.set(S.u[i]));POL.forEach((o,i)=>{o.set(S.m[i].d);o.enc(S.m[i].on)});pilas();if(LK)cablesP();mide();invalidate()}
function paso(dt){if(!AUGON||NOW.I<1e-4)return COR.anda(false,0);return COR.anda(true,dt)}
function augSync(){COR.anda(AUGON,0);invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const ok=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(isFinite);if(!(ok(x.g,2)&&ok(x.R,2)&&isFinite(x.w)&&Array.isArray(x.p)&&x.p.length===2&&x.p.every(q=>ok(q,2))))return;LAB={g:x.g.map(Number),R:x.R.map(Number),w:+x.w,p:x.p.map(q=>q.map(Number))};const i=initState();S={bat:s.bat?1:0,u:[0,1].map(k=>ok(s.u,2)?cl(+s.u[k],0,1):i.u[k]),m:[0,1].map(k=>{const q=(s.m||[])[k]||{};return {on:q.on!==false,d:podP('az',q.d)?q.d:i.m[k].d}})}}
const KEYS={pil:{dbl:()=>[hacia(PIL[S.bat].W,0,.045,0),.30,PIL[S.bat].g.rotation.y,.42]}};
POL.forEach((o,i)=>polK(o,id=>setDial(i,id),()=>enciende(i)));RHO.forEach((o,i)=>reoK(o,()=>S.u[i],u=>setU(i,u)));for(const p of PIL)tag(p.B,'pil');
const HLG={ra:[RA.C],rb:[RB.C]};
/* ================= lecturas ================= */
/* ================= panel ================= */
{const n=document.createElement('div');n.className='tabs';n.id='ptabs';n.setAttribute('role','tablist');[['Pila de petaca','Petaca',' (4,5 V)'],['Pila de 9 V','Pila 9 V','']].forEach(([a,b,c],i)=>{const q=document.createElement('button');q.type='button';q.className='tab';q.setAttribute('role','tab');q.innerHTML='<span class="tl">'+a+'</span><span class="tc">'+b+'</span>'+(c?'<span class="pr">'+c+'</span>':'');q.onclick=()=>setBat(i);n.appendChild(q);MC.push(()=>{const on=S.bat===i;if(q._on!==on){q._on=on;q.classList.toggle('on',on);q.setAttribute('aria-selected',on)}})});document.querySelector('header h1').after(n);MC.push(()=>{const k=String(S.bat+1);if(document.body.dataset.part!==k)document.body.dataset.part=k})}
mcSl(()=>({l:()=>'<span class="lg">Reóstato </span>100 Ω',n:'Cursor del reóstato de 100 Ω',a:0,b:1,s:.002,f:.005,g:()=>S.u[0],w:v=>setU(0,v),hl:'ra'}));
mcSl(()=>({l:()=>'<span class="lg">Reóstato </span>10 Ω',n:'Cursor del reóstato de 10 Ω',a:0,b:1,s:.002,f:.005,g:()=>S.u[1],w:v=>setU(1,v),hl:'rb'}));
polB([['Voltímetro',VM,'V'],['Amperímetro',AM,'A']]);
//@@FILE ayu.js
const API={AYU,VM,AM,RA,RB,PT,P9V,PIL,HZ,COR,solve,mide,setBat,setU,setDial,enciende,NOW:()=>NOW,cable,VIA,LAY,layout};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({rac:0,rbc:0});
