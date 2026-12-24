/* ================= estado y física: la misma que en la simulación con código ================= */
// Péndulo ideal: θ'' = −(g/ℓ) sen θ, sin rozamiento, con ℓ = L + dL. Se suelta desde la separación x, así que la amplitud cumple sen θ0 = x/L. El contador mide de una pasada por el haz a la siguiente en el mismo sentido: una oscilación completa
const GR=HP.g,LMIN=.2,LMAX=.8,XMIN=.02,XMAX=.25,LAB={c:COD.c||''},SESV=1,gauss=s=>{let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();return s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// l: longitud que se lee con la cinta (m); x: separación (m); r: 0, sujeta en su punto de partida; 1, suelta; pa: parado. Al abrir, ya oscila y el contador mide
const initState=()=>({l:LMAX,x:XMIN,r:1,pa:0});let S=initState();
// las dos lecturas van de medio en medio milímetro, lo que se aprecia en la cinta; con el hilo muy corto, la separación no puede pasar de 0,95 L
const med_=v=>Math.round(v*2000)/2000,xef=()=>Math.min(S.x,Math.floor(1900*S.l+1e-6)/2000),ange=()=>Math.asin(Math.min(.97,D.x/D.l));
// l, x: por dónde van la puerta y la esfera (siguen a los deslizadores); f: 0, la mano sujeta la esfera; 1, la lleva a su sitio; 2, oscila; th, w: ángulo y velocidad; t: tiempo desde que se suelta; lc: última pasada; T: los cinco primeros periodos; v: lo que marca el contador (s)
const D={l:LMAX,x:XMIN,f:0,th:0,w:0,u:0,a0:0,w0:0,h:0,t:0,lc:null,T:[],v:0};
const largo=()=>D.l,quieto=()=>D.f===0&&D.l===S.l&&D.x===xef();
function oscila(dt){const L=S.l+HP.dL,n=Math.max(1,Math.ceil(dt/.0025-1e-9)),h=dt/n,f=a=>-GR/L*Math.sin(a);
 for(let i=0;i<n;i++){const k1=D.w,l1=f(D.th),k2=D.w+h/2*l1,l2=f(D.th+h/2*k1),k3=D.w+h/2*l2,l3=f(D.th+h/2*k2),k4=D.w+h*l3,l4=f(D.th+h*k3),b=D.th+h/6*(k1+2*k2+2*k3+k4);D.w+=h/6*(l1+2*l2+2*l3+l4);D.t+=h;
  if(D.th<0&&b>=0){const tc=D.t-h*b/(b-D.th);if(D.lc!==null){const T=Math.round((tc-D.lc+gauss(.0008))*1000)/1000;D.v=T;if(D.T.length<5)D.T=[...D.T,T]}D.lc=tc}D.th=b}}
const TLL=.42; // lo que tarda la mano en llevar la esfera a su sitio (s)
function paso(dt){if(dt<=0)return true;let mv=false;
 for(const [k,t] of[['l',S.l],['x',xef()]])if(D[k]!==t){const d=t-D[k];D[k]=Math.abs(d)<=.0006?t:D[k]+Math.sign(d)*Math.min(Math.abs(d),Math.max(.0006,Math.min(1.6*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));mv=true}
 if(S.pa){wSync();return mv}
 if(D.f===1){D.u=Math.min(1,D.u+dt/TLL);const u=D.u,c=1-u,b=ange();D.th=b+(D.a0-b)*c*c*(1+2*u)+D.w0*TLL*u*c*c;mv=true;if(u>=1){D.f=0;D.w=0}}
 else if(D.f===2){oscila(dt);mv=true}
 if(D.f===0){D.th=ange();if(S.r){mv=true;if(quieto()&&(D.h+=dt)>=.14)suelta()}}
 wSync();return mv}
function suelta(){D.f=2;D.th=ange();D.w=0;D.t=0;D.lc=null;D.h=0}
/* ================= todo en su sitio ================= */
const O_=V3(0,0,0),P_=V3();
function wSync(){const L=largo(),y=PY-L;HILOS.pon();if(PUE._y!==y||PUE._t!==TALL){PUE._y=y;PUE._t=TALL;PUE.position.y=y;cables(y);SOB.pon(LMAX-L);uPu.value.set(0,y,0);BOL.position.y=-L;HI.pon(O_,P_.set(0,ENG-L,0))}PEN.rotation.x=-D.th;LED.set(D.v.toFixed(3));lista();haz();if(AUGON)augStep()}
const sig=()=>{mcSync();wSync();invalidate()};
// deja de oscilar: la mano coge la esfera y la lleva a su punto de partida; el contador y su memoria se borran
function para(){if(D.f===2){D.w0=D.w;D.a0=D.th;D.f=1;D.u=0}S.r=0;S.pa=0;D.T=[];D.v=0;D.lc=null;D.h=0}
function setL(v){v=med_(cl(v,LMIN,LMAX));if(v===S.l)return;para();S.l=v;sig()}
function setX(v){v=med_(cl(v,XMIN,Math.min(XMAX,Math.floor(1900*S.l+1e-6)/2000)));if(v===xef())return;para();S.x=v;sig()}
function soltar(){if(S.r)para();else{S.pa=0;S.r=1;D.h=0}sig()}
function pausa(){if(!S.r)return;S.pa=S.pa?0:1;sig()}
function applyState(){D.l=S.l;D.x=xef();S.pa=0;D.f=0;D.w=D.v=D.h=0;D.T=[];D.lc=null;D.th=ange();if(S.r)suelta();PUE._y=null;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={l:med_(f('l',LMIN,LMAX,LMAX)),x:med_(f('x',XMIN,XMAX,XMIN)),r:Math.round(f('r',0,1,0)),pa:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.66,.35],T:[-.60,.30],P:[-.62,.30]};
function layout(){const t=TALL;coloca(t);box.classList.toggle('alto',t);PUE._y=null;wSync()}
const KEYS={pue:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const y0=p.y,l0=S.l;return {move(){const q=planePt(n,h.point);if(q)setL(l0-(q.y-y0))}}},dbl:()=>[V3(0,PUE.position.y-.035,0),.44,-.42,.36]},
 // la esfera se aparta arrastrándola por el plano en el que oscila; con un toque se suelta
 bol:{des:1,tap:soltar,grab(h){const n=V3(1,0,0),p=planePt(n,V3(0,0,0));if(!p)return null;const z0=p.z,x0=Math.abs(D.f===2?D.l*Math.sin(D.th):xef());return {move(){const q=planePt(n,V3(0,0,0));if(q)setX(x0+q.z-z0)}}},dbl:()=>[V3(0,PUE.position.y+.004,0),.17,-.40,.20]},
 sop:{dbl:()=>[V3(.030,PY+.012,0),.36,-.55,.10]}};
tag(PB,'pue');tag(BB,'bol');tag(SOP,'sop');
{const q=new THREE.Mesh(new THREE.SphereGeometry(.021,12,8),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'bol',pick:true,noFit:true,noFis:true};BOL.add(q)}
const HLG={pue:[PB],bol:[BB]};
// el encuadre es el mismo con cualquier longitud y cualquier amplitud: cuenta con la puerta y la esfera en los extremos
for(const g of[PUE,PEN,...ALI.todo.map(o=>o.isObject3D?o:o.g)])g.userData.noFit=true;
DESK.more=()=>{const o=[];for(const l of[LMIN,LMAX]){const y=PY-l,a=Math.asin(Math.min(XMAX,.95*l)/l);for(const z of[-.013,.013])o.push(V3(-.087,y+.013,z),V3(-.087,y-.096,z),V3(.185,y+YV,z));for(const s of[-1,1])o.push(V3(0,PY-l*Math.cos(a)-RS,s*(l*Math.sin(a)+RS)))}for(const s of[-.018,.018])o.push(V3(RX+s,YRT+.004,RZ));return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q};
/* ================= el haz de la puerta ================= */
// En el laboratorio no se ve. En el recuadro se dibuja siempre; en el montaje, con el botón naranja. Cuando la esfera lo corta, no llega al otro brazo
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0).rotateZ(-Math.PI/2),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.x=-.0350;return [a,b]})();
function haz(){const z=largo()*Math.sin(D.th),y=largo()*(1-Math.cos(D.th)),r=RS*RS-z*z-y*y,x=r>0?.0350-Math.sqrt(r):.0700;HZ[0].scale.set(x,.00042,.00042);HZ[1].scale.set(x,.0013,.0013)}

/* ================= la puerta de cerca, su contador y su memoria, a la izquierda ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La puerta fotoeléctrica de cerca, con el haz en rojo','r1'),OJO=V3(-.255,.170,.455),PIN=mkPin('pinL','','La puerta fotoeléctrica, su contador y los periodos que guarda, de cerca',{cls:'lect fix',draw(br){const y=PUE.position.y;drawPers(rectIn(RZ1,br),V3(OJO.x,y+OJO.y,OJO.z),V3(-.002,y-.034,0),20.5,{antes(){AG.visible=false;HAZ.visible=true},luego(){AG.visible=HAZ.visible=AUGON}})}});
const LST=document.createElement('div');LST.className='lst';LST.setAttribute('role','status');LST.innerHTML=[1,2,3,4,5].map(i=>'<div><span><i>T</i><sub>'+i+'</sub></span><b>–</b></div>').join('');const LSB=[...LST.querySelectorAll('b')];
function lista(){const e=LNG.en();if(LST._t===D.T&&LST._e===e)return;LST._t=D.T;LST._e=e;LSB.forEach((b,i)=>{const t=i<D.T.length?(e?D.T[i].toFixed(3):D.T[i].toFixed(3).replace('.',',')):'–';if(b.textContent!==t)b.textContent=t})}LNG.cambio.push(()=>lista());
PIN.el.append(fig('La puerta, de cerca',RZ1,'f1'),fig('Contador (s)',LED.dom(),'f2'),fig('Periodos <i>T</i> (s)',LST,'f3'));

/* ================= vista añadida: el ángulo y las fuerzas, que en el laboratorio no se ven ================= */
// Con la esfera sujeta, la figura de la ficha: la vertical, la separación x y el ángulo θ0. Al oscilar, las fuerzas: negra, el peso de la esfera; naranja, la tensión del hilo, m(g cos θ + ℓω²)
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);RF.hide.push(AG,HAZ);
const mAG=(c,o=1)=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:o}),G_FC=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),G_FP=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),mBL=mAG('#ffffff');
const mkA=c=>{const mt=mAG(c),g=new THREE.Group(),a=capa(g,G_FC,mt,12),b=capa(g,G_FP,mt,12),e=capa(g,G_FC,mBL,11),f=capa(g,G_FP,mBL,11);AG.add(g);return {g,a,b,e,f}},A_W=mkA('#1c2733'),A_T=mkA('#f0781c');
const setArr=(o,p,d,r,hm,w=.0008)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3);o.e.scale.set(r+w,l-h,r+w);o.f.position.y=l-h-w;o.f.scale.set(r*3+w*1.6,h+w*3.4,r*3+w*1.6)}; // con un filo blanco, para que se distinga también sobre lo negro
// la vertical, el arco del ángulo, la separación (una flecha con dos puntas) y sus letras
const GEOM=(()=>{const g=new THREE.Group(),m=mAG('#1c2733'),RA=.150,v=[mAG('#1c2733',.75)].map(t=>capa(g,G_FC,t,12))[0],X=[mkA('#1c2733'),mkA('#1c2733')];AG.add(g);for(const x of X){AG.remove(x.g);g.add(x.g)}
 const N=28,K=6,P=new Float32Array((N+1)*K*3),I=[];for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K,c=a+K,d=b+K;I.push(a,c,b,b,c,d)}const ga=new THREE.BufferGeometry();ga.setAttribute('position',new THREE.BufferAttribute(P,3));ga.setIndex(I);const ar=capa(g,ga,m,12);
 const letra=(t,sub)=>{const k=canvasTex(256,256,()=>{}),f=()=>{const x=k.image.getContext('2d');x.clearRect(0,0,256,256);x.textBaseline='alphabetic';x.lineJoin='round';x.strokeStyle='rgba(255,255,255,.95)';x.fillStyle='#1c2733';const L=[[t,'italic 400 176px "KaTeX_Math",Georgia,serif',sub?40:128-44,178,24]];if(sub)L.push([sub,'400 104px "KaTeX_Main",Georgia,serif',134,204,20]);for(const [s,o,a,b,w] of L){x.font=o;x.lineWidth=w;x.strokeText(s,a,b)}for(const [s,o,a,b] of L){x.font=o;x.fillText(s,a,b)}k.needsUpdate=true};f();FONTS.push(f);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:k,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));s.renderOrder=13;s.raycast=()=>{};g.add(s);return s},lx=letra('x'),lt=letra('θ','0');
 return {g,pon(L,th){const x=L*Math.sin(th),y=PY-L*Math.cos(th),r=.0011;v.position.set(0,PY-L-.045,0);v.scale.set(.0007,L+.045,.0007);
  // la flecha va de la vertical al centro de la esfera, a su altura
  const c=V3(0,y,x/2),h=Math.min(.017,x*.30);setArr(X[0],c,V3(0,0,x/2),r,h,.0006);setArr(X[1],c,V3(0,0,-x/2),r,h,.0006);
  ar.visible=th>.05;if(ar.visible){for(let i=0;i<=N;i++){const a=th*i/N,s=Math.sin(a),q=Math.cos(a);for(let j=0;j<K;j++){const b=j/K*2*Math.PI,o=3*(i*K+j),R=RA+.0010*Math.cos(b);P[o]=.0010*Math.sin(b);P[o+1]=PY-R*q;P[o+2]=R*s}}ga.attributes.position.needsUpdate=true}
  const e=cl(dist/2.4,.35,1.25);lx.scale.set(.062*e,.062*e,1);lx.position.set(0,y+.030*e,x/2);lt.scale.set(.066*e,.066*e,1);lt.position.set(0,PY-RA*.94,-.040*e)}}})();
function augStep(){const L=largo(),s=Math.sin(D.th),c=Math.cos(D.th),p=V3(0,PY-L*c,L*s),k=.100,os=D.f===2;GEOM.g.visible=!os;A_W.g.visible=A_T.g.visible=false;if(os){setArr(A_W,p,V3(0,-k,0),.0017,.015);setArr(A_T,p,V3(0,c,-s).multiplyScalar(k*(c+(S.l+HP.dL)*D.w*D.w/GR)),.0017,.015)}else GEOM.pon(L,D.th)}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}

/* ================= panel ================= */
$('header h1').innerHTML='Péndulo simple<span class="lgt">: periodo y amplitud</span>'; // en el móvil, el título corto
const IS_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',IP_='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2.700 1.500 V10.500 M8.300 1.500 V10.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
const num=(v,d)=>{const t=v.toFixed(d);return LNG.en()?t:t.replace('.',',')},cmt=v=>num(v*100,2)+' ± '+num(.05,2)+' cm',dato=(h,f)=>{const r=mcRow('dat'),q=()=>{const t=f().replace(/ /g,'\u202f');if(b._t!==t)b.textContent=b._t=t};r.innerHTML='<span>'+h+'</span><b></b>';const b=r.lastChild;MC.push(q);LNG.cambio.push(q);return r};
dato('<span>Longitud</span> <i>L</i>',()=>cmt(S.l));mcSl(()=>({l:()=>'',n:'Longitud L',a:LMIN,b:LMAX,s:.0005,f:.001,g:()=>S.l,w:setL,hl:'pue'}));
dato('<span>Separación</span> <i>x</i>',()=>cmt(xef()));mcSl(()=>({l:()=>'',n:'Separación x',a:XMIN,b:XMAX,s:.0005,f:.001,g:xef,w:setX,hl:'bol'}));
dato('<span>Amplitud</span> <i>θ</i><sub>0</sub>',()=>num(Math.asin(xef()/S.l)*180/Math.PI,1)+'°');
mcActs([{go:true,h:()=>S.r?'<span>Volver a empezar</span>':IS_+'<span>Soltar</span>',on:soltar},{h:()=>S.pa?IS_+'<span>Continuar</span>':IP_+'<span>Pausa</span>',on:pausa,off:()=>!S.r}]);
const API={HP,D,S:()=>S,GR,RS,PY,LMIN,LMAX,XMIN,XMAX,largo,xef,ange,quieto,setL,setX,soltar,pausa,para,wSync,applyState,PUE,PEN,BOL,PB,BB,SOP,SOB,ALI,ADPS,LED,HAZ,GEOM,cables};
LNG.mas({'Péndulo simple: periodo y amplitud':'Simple pendulum: period and amplitude','Péndulo simple':'Simple pendulum',': periodo y amplitud':': period and amplitude','ángulo y fuerzas':'angle and forces','Longitud':'Length','Separación':'Displacement','Amplitud':'Amplitude','Longitud L':'Length L','Separación x':'Displacement x','Soltar':'Release','Volver a empezar':'Start again','La puerta, de cerca':'The gate, close up','Contador (s)':'Counter (s)','Periodos':'Periods','La puerta fotoeléctrica de cerca, con el haz en rojo':'The light gate close up, with its beam in red','La puerta fotoeléctrica, su contador y los periodos que guarda, de cerca':'The light gate, its counter and the periods it stores, close up','Montaje en 3D: de un portaplacas sujeto a un soporte alto cuelga de un hilo una esfera de acero, separada de su posición de reposo; al soltarla oscila entre los brazos de una puerta fotoeléctrica negra, en forma de U, con un contador de cifras rojas, sujeta a la misma varilla y enchufada a su adaptador':'3D setup: a steel sphere hangs by a thread from a plate holder fixed to a tall stand, displaced from its rest position; when released it swings between the arms of a black U-shaped light gate, with a counter with red digits, fixed to the same rod and plugged into its adapter'});LNG.ini();
