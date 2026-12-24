/* ================= estado ================= */
const DMIN=.010,DMAX=.36; // separación en aire, sin planchas (m)
const newLab=()=>({});let LAB=newLab();const SESV=2;
const initState=()=>({n:0,d:DMAX,bm:{on:true,fn:'CAP'}});let S=initState(); // al abrir, el polímetro ya mide capacidad, con las placas separadas al máximo
const grosor=n=>SHT.slice(0,n).reduce((a,b)=>a+b,0),gapNow=()=>S.n?grosor(S.n):S.d;
let DN=DMAX; // separación que hay ahora mismo entre las placas
/* ================= física ================= */
// Capacidad que ve el polímetro: la de los cables y el montaje (CRES), la del condensador plano, con las planchas y el aire que quede entre las placas, y el efecto de borde, en aire
const EPS0=8.8541878e-12,EPSR=3.12,CRES=62.4e-12,SIDE=BO.PL,AREA=SIDE*SIDE;
function solve(){const g=PLA.reduce((a,p)=>a+(p.q>=1?p.t:0),0),d=Math.max(DN,g),Cp=EPS0*AREA/(d-g+g/EPSR),Ce=EPS0*(2*SIDE/Math.PI)*(1+Math.log(2*Math.PI*SIDE/d));return {d,C:CRES+Cp+Math.max(0,Ce)}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const fx=(v,dec)=>(v<0?'-':' ')+Math.abs(v).toFixed(dec);
let NOW=solve(),tM=0;
function mide(){tM=performance.now();NOW=solve();let d=null;if(S.bm.on){const f=S.bm.fn;
  if(f==='CAP'){const nF=NOW.C*1e9+gauss()*.00035;d=nF<1.9995?{s:fx(nF,3),un:'nF',auto:1,tag:''}:{s:fx(nF,2),un:'nF',auto:1,tag:''}}
  else if(f==='DCV')d={s:fx(gauss()*.00004,4),un:'V',auto:1,tag:'DC'};
  else if(f==='ACV')d={s:fx(Math.abs(.0021+gauss()*.0003),4),un:'V',auto:1,tag:'AC'};
  else if(f==='OHM')d={s:' -OL-',un:'MΩ',auto:1,tag:''};
  else if(f==='DIO')d={s:' -OL-',un:'V',auto:0,tag:''};
  else d={s:fx(0,4),un:'A',auto:1,tag:f==='DCA'?'DC':'AC'}}
 const ch=MM.pon(d);if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
const ponPlaca=()=>{MG.position.x=XI-DN-BO.HOLD;MG.updateMatrixWorld(true);if(AUGON)augSync()};
function setD(d){if(S.n)return;d=cl(d,DMIN,DMAX);if(d===S.d)return;SON.jinete(MG.getWorldPosition(V3()),d-DN);S.d=DN=d;ponPlaca();cable('V');if(performance.now()-tM>330)mide();sig()}
function setN(n){n=cl(Math.round(n),0,SHT.length);if(n===S.n)return;S.n=n;sig()}
const FNS=['DCV','ACV','OHM','DIO','DCA','ACA','CAP']; // teclas con función en esta práctica; el resto no cambia la medida
function tecla(id){SON.tecla(MM.g.position,1);if(S.bm.on&&FNS.includes(id)&&id!==S.bm.fn){S.bm.fn=id;mide()}sig()}
function enciende(){S.bm.on=!S.bm.on;MM.enc(S.bm.on);SON.boton(MM.g.position,1);mide();sig()}
/* ----- las planchas, de la pila al hueco: se levantan, se ponen de pie delante de las placas y entran entre ellas ----- */
const PIL=new THREE.Group();SC.add(PIL); // sitio de la pila: centro, en la mesa
const QX=new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),Math.PI/2),QY=a=>new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),a),FA=.56,suav=u=>u*u*(3-2*u);
// en la pila, la 1 arriba del todo y la 7 abajo; cada una, algo corrida y girada
const altura=i=>PLA.slice(i+1).reduce((a,p)=>a+p.t+.0002,0)+PLA[i].t/2+.0002,COR_P=[[.0012,-.0010,.012],[-.0024,.0016,-.010],[.0016,.0024,.006],[-.0008,-.0022,-.014],[.0026,.0004,.009],[-.0020,.0020,-.005],[0,0,0]];
function pone(i){const p=PLA[i],a=PIL.rotation.y,c=COR_P[i],A=V3(c[0],altura(i),c[1]).applyAxisAngle(V3(0,1,0),a).add(PIL.position),qa=QY(a+c[2]-Math.PI/2).multiply(QX),yb=BNC.g.rotation.y,x=XI-grosor(i)-p.t/2,z=rumbo(BNC.W,0,0,1),B=hacia(BNC.W,x,BO.yc,BO.dz),C=B.clone().addScaledVector(z,.345),qb=QY(yb);
 if(p.q<=0){p.g.position.copy(A);p.g.quaternion.copy(qa)}else if(p.q<FA){const e=suav(p.q/FA),s=Math.sin(Math.PI*e);p.g.position.copy(A).lerp(C,e).addScaledVector(z,.07*s);p.g.position.y+=.05*s;p.g.quaternion.copy(qa).slerp(qb,e)}
 else{const e=suav((p.q-FA)/(1-FA));p.g.position.copy(C).lerp(B,e);p.g.quaternion.copy(qb)}p.g.updateMatrixWorld(true)}
const enSitio=()=>{PLA.forEach((p,i)=>{p.q=i<S.n?1:0;pone(i)});DN=gapNow();ponPlaca()};
function mueve(dt){let an=false,vj=0;const N=PLA.length,vel=Math.min(2.2,.75+.25*PLA.reduce((a,p,i)=>a+(p.q!==(i<S.n?1:0)?1:0),0));
 for(let k=0;k<N;k++){const i=k,p=PLA[i],o=i<S.n?1:0;if(p.q===o)continue;an=true;vj=Math.max(vj,i+1);
  if(o&&i>0&&PLA[i-1].q<.74||!o&&i<N-1&&PLA[i+1].q>.26)continue;const q0=p.q,q=cl(q0+(o?1:-1)*dt*vel,0,1); // una sale cuando la anterior ya está entrando, para que no se crucen
  if(o&&q>FA&&DN<grosor(i+1)+.004)continue; // hasta que el hueco no está abierto, espera delante
  p.q=q;pone(i);const w=p.g.position;if(q0===0||q0===1&&!o)SON.plancha(w,.6);if((q0<FA)!==(q<FA))SON.plancha(w,1);if(q===0)SON.apoya(w,.45)}
 const sal=PLA.filter(p=>p.q>0).length,ob=an?grosor(Math.max(S.n,sal,vj))+.009:gapNow(),g=ob-DN;if(g!==0){an=true;const v=g*(1-Math.exp(-dt/.13)),u=Math.abs(g)<.0004?g:Math.sign(g)*Math.max(Math.abs(v),Math.min(Math.abs(g),dt*.02));if(Math.abs(u)>.0012)SON.jinete(MG.getWorldPosition(V3()),u);DN+=u;if(Math.abs(ob-DN)<1e-6){DN=ob;if(!PLA.some((p,i)=>p.q!==(i<S.n?1:0))&&S.n)SON.golpea(MG.getWorldPosition(V3()))}ponPlaca();cable('V')}
 return an}
/* ================= disposición y cables ================= */
// sitio de cada cosa: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{ban:[-.125,-.170,-.34],mm:[.300,.140,-.10],pil:[-.205,.150,-.08],cal:[.036,.312,1.36],reg:[-.040,.374,1.49],red:[.480,[]],rot:[-.012,.026]},
 T:{ban:[0,-.330,-.90],mm:[.065,.392,-.06],pil:[-.126,-.062,-.05],cal:[-.155,.490,1.40],reg:[-.222,.525,1.50],red:[.330,[]],rot:[-.012,.026]}};
let LK='';
// por dónde pasan los cables. El de la placa móvil cae junto a ella, delante del banco, y sus puntos se corren con la placa
const enB=(x,z)=>{const p=hacia(BNC.W,x,0,z);return [p.x,p.z]},enP=(x,z)=>{const p=hacia(MM.W,x,0,z);return [p.x,p.z]};
const VIA={S:{V:{f(){const a=MG.position.x+.030,x=t=>a+.055+(.205-a-.055)*t;return [enB(a,.132),enB(x(.40),.139),enB(x(.74),.133),enB(.205,.139),enP(-.186,.010),enP(-.166,.100),enP(-.104,.147),enP(.010,.155)]}},G:{f:()=>[[.075,.045],enP(-.168,.020),enP(-.150,.094),enP(-.094,.132),enP(.024,.140)]}},
 T:{V:{f(){const u=cl((DN-.02)/(DMAX-.02),0,1);return [[-.300+.030*u,-.040-.320*u],[-.304,.030-.150*u],[-.272,.128],[-.150,.205],[-.040,.290],[.075,.410],[.125,.458]]}},G:{v:[[.205,.030],[.240,.200],[.243,.400],[.205,.512]]}}};
function cable(k){const v=VIA[LK][k]||{},a=k==='V'?enM(new THREE.Matrix4().copy(MG.matrixWorld),cM):BNC.sal(cF),b=MM.sal(MM.cl[k==='V'?'V':'COM']);(k==='V'?HV:HZ).set(k,a,b,v.f?v.f():v.v,v)}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];BNC.sit(...L.ban);MM.sit(...L.mm);PIL.position.set(L.pil[0],0,L.pil[1]);PIL.rotation.y=L.pil[2];ponPlaca();PLA.forEach((p,i)=>pone(i));CAL_T.position.set(L.cal[0],.0004,L.cal[1]);CAL_T.rotation.set(-Math.PI/2,L.cal[2],0,'YXZ');
 cable('V');cable('G');HR.set('R',...redA(MM.red(),L.red[0],L.red[1]));RGG.position.set(L.reg[0],.0010,L.reg[1]);RGG.rotation.set(-Math.PI/2,0,L.reg[2]);const p=hacia(MM.W,L.rot[0],0,L.rot[1]);RT.position.set(p.x,.0003,p.z);RT.rotation.y=MM.g.rotation.y}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[.04,.44],T:[.04,.60],P:[.04,.40]};
function applyState(){MM.enc(S.bm.on);enSitio();if(LK)cable('V');mide();invalidate()}
function paso(dt){return mueve(dt)}
// cargas y campo: la carga crece con la capacidad, porque el polímetro mide siempre con la misma tensión
function augSync(){CEL.ver(AUGON);const N=AUGON?130*Math.sqrt(Math.max(0,solve().C-CRES)/740e-12):0;QP.n(N);QN.n(N);if(AUGON){CEG.position.x=XI-DN;CEL.pon(Math.max(DN,.0008))}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const b=s.bm||{};S={n:Math.round(f('n',0,SHT.length,0)),d:f('d',DMIN,DMAX,DMAX),bm:{on:b.on!==false,fn:FNS.includes(b.fn)?b.fn:'CAP'}}}
const vRegla=x=>()=>[hacia(BNC.W,x(),BO.e,.034),.40,BNC.g.rotation.y,.72];
const KEYS={ban:{dbl:vRegla(()=>XI)},pln:{tap(h){const i=PLA.findIndex(p=>p.B.casters.includes(h.object));if(i<0)return;setN(PLA[i].q>=.5?S.n-1:S.n+1)},dbl:false}, // un toque en la pila mete la siguiente; en las ya puestas, saca la última; dos seguidos, dos planchas
 mov:{grab(h){if(S.n)return null;const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const I=new THREE.Matrix4().copy(BNC.W),bx=q=>q.clone().applyMatrix4(I).x;if(I.invert)I.invert();else I.getInverse(BNC.W);const o=DN+bx(p);return {move(){const q=planePt(n,h.point);if(q)setD(o-bx(q))},end(){mide()}}},dbl:vRegla(()=>XI-DN)}};
tag(BNC.B,'ban');tag(MB,'mov');for(const p of PLA)tag(p.B,'pln');bmmK(MM,tecla,enciende);
const HLG={mov:[MB]};
/* ================= lectura ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},PIN=mkPin('pinL','','Pantalla del polímetro',{cls:'lect fix lcds'});
PIN.el.append(fig('Capacidad <i>C</i><sub>m</sub>',MM.L2.dom()));ventanitas(PIN,{port:['vfi','viz'],movil:['vfi']});
/* ================= ventanas de medida: el lado L, con la regla, y el grosor de cada plancha, con el calibre ================= */
const FZ=V3(0,0,-1),UPY=V3(0,1,0),YM=2.2,CAL_d=new THREE.Group();SC.add(CAL_d);CAL_d.position.set(0,YM,-.0015);let SHM=0; // plancha que está en el calibre
const mvw=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),YM+mm(cy),0),FZ,UPY,mm(sx),{near:.08,far:.08}),marca=(e,V,g,x,y,sx,sy)=>{const [a,b]=V.px(x-sx/2,y+sy/2);e.style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'};
// p: la plancha pasa a la ventana mientras se dibuja, y después vuelve a su sitio
const enVent=(p,x,y,z,q,f)=>{const g=p.g,a=g.position.clone(),b=g.quaternion.clone();g.position.set(x,y,z);g.quaternion.copy(q);SC.updateMatrixWorld(true);f();g.position.copy(a);g.quaternion.copy(b)};
var MED_L=ventana({title:'Lado <i>L</i> de una plancha, con la regla',cls:'lw',html:'<div class="zg"><div class="zi" role="img" aria-label="Una plancha apoyada en el canto graduado de la regla"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption>Los dos extremos, ampliados</figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure></div>',
 open(){VL.home()},resize(){VL.clamp()},
 draw(br){const p=PLA[0],a=RGG.position.clone(),b=RGG.quaternion.clone(),l=SL*1000;RGG.position.set(-SL/2,YM,0);RGG.quaternion.identity();enVent(p,0,YM+SL/2+.0001,-p.t/2,QY(-Math.PI/2),()=>{const g=VL.geo(),mk=MED_L.el.querySelectorAll('.mk');mvw(rectIn($('.lw .zi'),br),VL.cx,VL.cy,g.sx);
  [['.v1',-l/2],['.v2',l/2]].forEach(([k,x],i)=>{const el=$('.lw '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(24,22*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,y=-6.5;mvw(q,x+(el._px||0)*sx,y-(el._py||0)*sy,sx/z);marca(mk[i],VL,g,x,y,sx,sy)})});RGG.position.copy(a);RGG.quaternion.copy(b);SC.updateMatrixWorld(true)}});
const VL=visor($('.lw .zi'),{w:338,h:120,cx:8,cy:20,lim:[-190,200,-60,300],zm:14});for(const k of['.v1','.v2'])zoomable($('.lw '+k),invalidate);
var MED_G=ventana({title:'Grosor de cada plancha, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el canto de una plancha entre sus patas"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){CAL_d.add(CAL);VG.home()},close(){CAL_T.add(CAL);calSet(0)},resize(){VG.clamp()},
 draw(br){const p=PLA[SHM],s=p.t*1000;calSet(s);CALU.uFr.value=1;enVent(p,p.t/2,YM-.0135-SL/2,.0095-SL/2,QY(0),()=>{const g=VG.geo(),vz=$('.cw .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,s);mvw(rectIn($('.cw .zi'),br),VG.cx,VG.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mvw(q,r.x+(vz._px||0)*r.sx,r.y-(vz._py||0)*r.sy,r.sx/z);marca($('.cw .mk'),VG,g,r.x,r.y,r.sx,r.sy)});CALU.uFr.value=0;SC.updateMatrixWorld(true)}});
const VG=visor($('.cw .zi'),{w:104,h:84,cx:24,cy:-6,lim:[-60,190,-110,60],zm:14});zoomable($('.cw .vnz'),invalidate);
// qué plancha se mide
{const d=document.createElement('div');d.className='npl shs';d.innerHTML='<span>Plancha</span><div class="tabs"></div>';const t=d.querySelector('.tabs');SHT.forEach((_,i)=>{const q=document.createElement('button');q.type='button';q.className='tab';q.textContent=i+1;q.setAttribute('aria-label','Plancha '+(i+1));q.onclick=()=>{if(SHM===i)return;SHM=i;SON.metal&&SON.goma(null,.25);sig()};t.appendChild(q);MC.push(()=>q.classList.toggle('on',SHM===i))});MED_G.el.querySelector('.ch h3').after(d)}
$('#mL').onclick=()=>MED_L.on?MED_L.hide():MED_L.show();$('#mG').onclick=()=>MED_G.on?MED_G.hide():MED_G.show();
tag(RGL,'reg');KEYS.reg={tap(){MED_L.show()},dbl:false};KEYS.cal={tap(){MED_G.show()},dbl:false};
/* ================= panel ================= */
{const n=document.createElement('div');n.className='npl';n.innerHTML='<span>Planchas entre las placas</span><div class="tabs" id="ntabs" role="tablist"></div>';const t=n.querySelector('.tabs');for(let i=0;i<=SHT.length;i++){const q=document.createElement('button');q.type='button';q.className='tab';q.setAttribute('role','tab');q.setAttribute('aria-label',i+(i===1?' plancha':' planchas'));q.textContent=i;q.onclick=()=>setN(i);t.appendChild(q);MC.push(()=>{const on=S.n===i;if(q._on!==on){q._on=on;q.classList.toggle('on',on);q.setAttribute('aria-selected',on)}})}document.querySelector('header h1').after(n)}
MC.push(()=>mcBox.classList.toggle('vac',S.n>0));mcSl(()=>S.n?null:{l:()=>'Separación',n:'Separación de las placas',a:DMIN,b:DMAX,s:.001,f:.005,g:()=>S.d,w:setD,hl:'mov'});
const API={mueve,pone,BNC,MM,MG,PLA,HZ,HV,solve,mide,setD,setN,tecla,enciende,layout,LAY,VIA,cable,DN:()=>DN,enSitio,PIL,MED_L,MED_G,CEL,sh:i=>{SHM=i;sig()}};
