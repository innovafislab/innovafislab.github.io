
/* ================= estado y física ================= */
const G=9.8,VMX=12;
// Lo que cambia de un montaje a otro y se conserva durante la sesión: motor (rad/s por voltio y tensión de arranque), semianchura real de la celda y altura del agua en reposo respecto de la línea (m)
function newLab(){return {k:3.07*(1+.02*(rnd()-.5)),v0:.90+.15*rnd(),a:A0*(1+.0014*(rnd()-.5)),y0:(rnd()-.5)*.0007}}
let LAB=newLab();const SESV=3;
// al abrir: la fuente encendida y la celda girando, con el agua ya hundida en el centro
// on: interruptor de la fuente; im: tope de intensidad (A); pm: conmutador de la barrera (0, cuenta los cortes del haz; 1, mide lo que dura uno; 2, de un corte al siguiente; 3, del primero al tercero); pv: lo que ha medido (s), o −1
const initState=()=>({v:6.2,on:1,im:2,pm:0,pv:-1,t:0,n:0,st:0,rx:-.0,md:'c'}); // tensión (V); cronómetro (s) y vueltas; 0 a cero, 1 a la espera de la banderita, 2 en marcha, 3 parado; posición de la regla (mm); qué se mide de frente
let S=initState();
// lo que pide el motor (A) sube con la tensión; si pasa del tope, la fuente limita la corriente, baja ella sola la tensión y enciende su piloto rojo
const IMO=v=>v>0?.14+.022*v:0,lim=()=>S.on&&S.im<IMO(S.v),vef=()=>!S.on||D.par?0:lim()?Math.max(0,(S.im-.14)/.022):S.v,wT=()=>Math.max(0,LAB.k*(vef()-LAB.v0));
const D={df:.0167,phi:0,w:0,u:0,du:0,dr:0,t:0,cut:false,vis:false,cv:0,cs:false,pk:0,pt:0,ps:0,p0:1,w0:6,par:0,rg:-1}; // ps: lo que le falta a la celda para verse de frente («Medir c»); par: el motor, desconectado para medir 2a; rg: la regla, −1 en la mesa, de 0 a 1 mientras se apoya en la celda; // pk, pt: cortes desde que la barrera está a cero e instante del primero; cut: la banderita está ahora en el haz; vis: lo ha estado en este fotograma; ángulo, velocidad angular, ω² con el que está el líquido y su ritmo de cambio, deriva del motor, reloj, vueltas de la barrera
const cOf=u=>-u*LAB.a*LAB.a/(6*G);
function liqSync(){const k=D.u/(2*G),v=D.w/30,sl=D.du*.000012;LQU.uPk.value=k;LQU.uPc.value=YL-.0007+LAB.y0+cOf(D.u)+.00010*v*Math.sin(D.t*31)+.00007*v*Math.sin(D.t*47+1);LQU.uRz.value.set(.00014*v,190,D.t*23,0)}
// altura del punto más bajo respecto de la línea (mm); D.cv: la que se ve en «Medir c»
const cMed=()=>cl((LAB.y0-.0007+cOf(D.u))*1000,-97,0);
function steady(){D.w=wT();D.u=D.w*D.w;D.du=0;D.cv=cMed();D.cs=false;liqSync()}
const vt=()=>S.pm?Math.min(9.999,S.pv>=0?S.pv:D.pk?D.t-D.pt:0).toFixed(3):String(S.n%10000).padStart(4,'0');
// el cronómetro: MARCHA/PARO cuenta las vueltas, como el botón; con PARCIAL/A CERO, parado, vuelve a cero
const CR=cronoP(STW,{pos:V3(-.052,.015,-.158),run:()=>S.st===2,marcha:()=>crono(),cero(){S.st=0;S.t=0}});
function paso(dt){const cr=CR.paso(dt);if(dt>0)D.df+=(Math.min(dt,.05)-D.df)*.08;if(dt<=0){return cr||D.w>.02||vef()>LAB.v0||AUGON||enC()&&(D.ps!==0||D.cs)||D.par&&D.rg<1} // también si solo falta poner de frente la celda parada, o apoyar en ella la regla
 const n=Math.max(1,Math.ceil(dt/.01)),h=dt/n;for(let i=0;i<n;i++){D.dr+=(-D.dr/6)*h+.0011*Math.sqrt(h)*(rnd()+rnd()+rnd()-1.5)*2;D.w+=(wT()*(1+D.dr)-D.w)*h/.75;if(D.w<.05&&vef()<=LAB.v0)D.w=0;
  const w0=7.5;D.du+=(w0*w0*(D.w*D.w-D.u)-2*.42*w0*D.du)*h;D.u=Math.max(0,D.u+D.du*h);D.t+=h;if(S.st===2)S.t+=h;const p0=D.phi;D.phi+=D.w*h;
  // la barrera solo cuenta cuando la banderita, al girar, llega al haz: se mira a lo largo del giro, a trozos más estrechos que la banderita
  const m=Math.max(1,Math.ceil((D.phi-p0)/.02));for(let j=1;j<=m;j++){const q=p0+(D.phi-p0)*j/m,c=corta(q);if(c&&!D.cut){const f=D.w>0?(D.phi-q)/D.w:0;if(S.st===1){S.st=2;S.t=f;S.n=0;mcSync()}else if(S.st!==3||S.pm||D.z)S.n++;if(S.pm&&S.pv<0){D.pk++;if(D.pk===1)D.pt=D.t-f;else if(D.pk===S.pm&&S.pm>1)S.pv=D.t-f-D.pt}}else if(!c&&D.cut&&S.pm===1&&S.pv<0&&D.pk===1)S.pv=D.t-(D.phi-q)/Math.max(D.w,1e-3)-D.pt;D.cut=c;if(c)D.vis=true}}
 if(D.phi>400*Math.PI){D.phi-=400*Math.PI}
 CNT.set(vt());CHR.set(CR.txt);
 if(enC()){ // como en una foto: la celda acaba la vuelta, se queda de frente y solo se ve temblar el agua; si cambia la tensión, sube o baja, y la vista va con su punto más bajo
  let mv=false;if(D.ps){const v=D.w0*Math.sqrt(Math.min(1,Math.abs(D.ps)/D.p0))+2,q=Math.sign(D.ps)*Math.min(Math.abs(D.ps),v*dt);D.ps-=q;beltSync(q);mv=true}ROT.rotation.y=-D.ps;
  const e=Math.abs(cMed()-D.cv);if(e>.15)D.cs=true;else if(e<.015)D.cs=false;if(D.cs){const c0=D.cv;D.cv=cMed();(fly?fly.b.tg:TG).y+=(D.cv-c0)/1000;mv=true}if(mv||AUGON){liqSync();if(AUGON)augStep()}const c=vt()+CHR.s;if(c!==D.vc){D.vc=c;if(seVe(PCN)||seVe(PCH))mv=true}return cr||mv||(!AUGON&&D.w>1?'v':false)} // las cifras de la barrera y del cronómetro cambian: si se ven, hay que volver a dibujar
 if(D.par){if(D.w<.5){D.w=0;const e=Math.atan2(Math.sin(D.phi),Math.cos(D.phi));if(Math.abs(e)>.002)D.phi-=e*(1-Math.exp(-dt/.09));else{D.phi=0;if(D.rg<1){if(D.rg<0)D.rg=0;D.rg=Math.min(1,D.rg+dt/.22);reglaEn(1,S.rx/1000,.028*(1-D.rg*D.rg))}}}else D.w*=Math.exp(-dt/.24)}
 ROT.rotation.y=D.phi;beltSync();liqSync();if(AUGON)augStep();return cr||D.w>0||vef()>LAB.v0||Math.abs(D.du)>1e-3||D.u>1e-3||AUGON||D.par&&D.rg<1}
// lo que tiembla el agua mientras la celda gira, en una de las imágenes que se alternan (core.js)
function vibra(q){const v=D.w/30,f=2*Math.PI*q;liqSync();LQU.uPc.value+=.00010*v*(Math.sin(f)-Math.sin(D.t*31))+.00007*v*(Math.sin(2*f+1)-Math.sin(D.t*47+1));LQU.uRz.value.z=3*f}
// la correa corre con la celda: arrastra su soldadura y la polea del motor, y los tramos rectos tiemblan un poco. uW: lo que avanza la soldadura mientras se abre el obturador, para que se vea como en una foto
function beltSync(q){const u=BLT.u,t=D.t,a=D.w/30;D.fb=q===undefined?D.phi:D.fb+q;MPR.rotation.z=(-D.fb*BLT.m)%(2*Math.PI);u.uS.value=-(D.fb*BLT.k%BLT.L);u.uW.value=D.w*BLT.k*.007;u.uVb.value.set(.0011*a*(.55+.45*Math.sin(t*1.3)*Math.sin(t*.37+1)),t*71%6.2832,t*83%6.2832,t*59%6.2832)}
function setV(v){v=cl(Math.round(v*100)/100,0,VMX);if(v===S.v)return;S.v=v;knobSync();mcSync();invalidate()}
function setI(v){v=cl(Math.round(v*100)/100,0,2);if(v===S.im)return;S.im=v;knobSync();mcSync();invalidate()}
function red(v){if(S.on===v)return;S.on=v;knobSync();mcSync();invalidate()}
const PVB={n:4,k:'bco',S:PFK,sg:BRS,modo(i){BRS.position.x=i*.0046}}; // el conmutador de la barrera, para puertaK (puerta_des.js)
function knobSync(){FU.V.pon(S.v);FU.A.pon(S.im);FU.pon(S.on&&!D.par?1:0);FU.lim(lim()&&!D.par?1:0);PVB.modo(S.pm)}
// la barrera: «Retorno a cero» y el conmutador, que se arrastra de una posición a otra. D.z: puesta a cero después de «Parar», que deja quieta la cuenta; desde ahí vuelve a contar
function cero(){S.n=0;S.pv=-1;D.pk=0;D.z=1;CNT.set(vt())}
function pulsa(g,d){g.position.z=-d;invalidate();setTimeout(()=>{g.position.z=0;invalidate()},150);D.pu=(D.pu||0)+1}
// «Empezar» pone la barrera a cero y deja el cronómetro listo: arranca con el siguiente paso de la banderita
function crono(){CR.libre();if(S.st!==1&&S.st!==2&&S.pm){S.pm=0;knobSync()}if(S.st===1||S.st===2){if(S.st===1){S.st=0;S.t=0}else{S.st=3;D.z=0}}else{if(D.w<.5){S.st=0;S.t=0;cero();CHR.set(CR.txt);mcSync();invalidate();return}S.st=1;S.t=0;cero();CHR.set(CR.txt)}mcSync();invalidate()}
function applyState(){knobSync();CNT.set(vt());CHR.set(CR.txt);steady();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.k>2&&x.k<4&&x.a>.06&&x.a<.08))return;LAB={k:+x.k,v0:cl(+x.v0||1,.5,1.5),a:+x.a,y0:cl(+x.y0||0,-.001,.001)};S={v:f('v',0,VMX,6.2),on:Math.round(f('on',0,1,1)),im:f('im',0,2,2),pm:Math.round(f('pm',0,3,0)),pv:-1,t:f('t',0,1e5),n:Math.round(f('n',0,1e6)),st:s.st===3?3:0,rx:f('rx',-40,40),md:s.md==='a'?'a':'c'};if(S.st===0){S.t=0;S.n=0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.30,.40],T:HONDA?[-.15,.24]:[-.44,.21],P:HONDA?[-.10,.24]:[-.30,.24]};
function layout(){}
// el mando de la tensión: se gira arrastrándolo, o se lleva a un punto de su escala tocando en él
const kMan=(K,k,mx,pon,st)=>({grab(h){const n=K.N(),p=planePt(n,h.point);if(!p)return null;let a=K.ang(p)[0],v=S[k];return {move(){const q=planePt(n,h.point);if(!q)return;const b=K.ang(q)[0];let d=b-a;if(d>180)d-=360;if(d<-180)d+=360;a=b;v=cl(v+d/(K.a1-K.a0)*mx,0,mx);pon(v)}}},
 tap(h){const [a,d]=K.ang(h.point);if(d>.0100&&a>K.a0-12&&a<K.a1+12)pon(Math.round(K.va(cl(a,K.a0,K.a1))*st)/st)},des:1,dbl:()=>{const n=K.N();return [K.g.getWorldPosition(V3()),.30,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]}});
tag(FU.V.B,'kv');FU.V.d.userData.k='kv';tag(FU.A.B,'ka');FU.A.d.userData.k='ka';FU.bot[0].e.userData.k='prt';tag(FU.bot[0].B,'prt');tag(FU.SW,'sw');tag(PFB,'bre');tag(PFK,'bco');
const KEYS={kv:kMan(FU.V,'v',VMX,setV,5),ka:kMan(FU.A,'im',2,setI,10),prt:{tap(){pulsa(FU.bot[0].g,FU.bot[0].d)},dbl:false},sw:{tap(){if(D.par){ME.hide();red(1)}else red(S.on?0:1)},dbl:false},bre:{tap(){pulsa(BRB,.0024);cero()},dbl:false},bco:{...puertaK(PVB,BRG,new THREE.Matrix4(),()=>S.pm,i=>{S.pm=i;cero();knobSync();D.pu=(D.pu||0)+1;mcSync();invalidate()}),dbl:false},cel:{tap(){if(!ME.on)medir('c')},dbl:false},reg:{grab(h){if(D.rg<1)return null;const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const o=S.rx-p.x*1000;return {move(){const q=planePt(n,h.point);if(q)setR(q.x*1000+o)}}},tap(){if(!ME.on)medir('a')},dbl:()=>D.rg<1?null:[V3(S.rx/1000,YTA,-.004),.16,0,.95]},...CR.keys(()=>[V3(-.052,.012,-.158),.155,-.06,.95]),bar:{dbl:()=>[V3(HP[0]-.036,FLY,HP[1]-.010),.46,-.20,.14]},
 fu:{dbl:()=>Math.cos(az-PSR)<-.15?FU.detras():FU.vista()},mot:{dbl:()=>[V3(XM-.004,YM-.012,-.004),.34,-.62,.34]},coj:{dbl:()=>[V3(0,YB-.080,0),.34,-.30,.36]}};
tag(MOT,'mot');tag(MPU,'mot');tag(COJ,'coj');tag(PUL,'coj');tag(CEL,'coj');for(const q of FU.B.casters)q.userData.k='fu';
tag(BAR,'bar');tag(RGL,'reg');
const HLG={kv:[FU.V.B],ka:[FU.A.B],sw:[FU.SW],bre:[PFB],bco:[PFK],chr:[STW.B]};

/* ================= medir, en la propia escena ================= */
// «Medir c»: la cámara se pone delante de la celda, a la altura del punto más bajo del agua, y la celda se ve parada y de frente, como en una foto; el motor y la barrera siguen. «Medir 2a»: el motor se desconecta, la celda se para y la regla se apoya encima de ella
const ME=medirAqui({vista(){const K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect;return S.md==='c'?[V3(0,YL+cMed()/1000,0),Math.max(.24,.165/K),0,0]:[V3(0,YTA,-.004),Math.max(.205,.214/K),0,.92]},
 open(){if(S.md==='c'){const e=((-D.phi)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);D.w0=Math.max(D.w,6);D.ps=D.w<1&&e>Math.PI?e-2*Math.PI:e+(D.w>1&&e<.8?2*Math.PI:0);D.p0=Math.abs(D.ps)||1;D.cv=cMed();D.cs=true}else{D.par=1;D.rg=-1;if(S.st===1||S.st===2){S.st=3;D.z=0}knobSync()}},
 close(){D.ps=0;if(D.par){D.par=0;D.rg=-1;reglaEn(0);knobSync()}if(D.w<1&&S.md==='c')D.phi=0}});
// los sitios de las dos pantallas de la escena, y si están a la vista
const PCN=[],PCH=[];SC.traverse(q=>{const m=q.isMesh&&q.material&&q.material.map;if(m&&m===CNT.t)PCN.push(q);if(m&&m===CHR.t)PCH.push(q)});const _sv=V3(),seVe=L=>L.some(q=>{q.geometry.boundingSphere||q.geometry.computeBoundingSphere();_sv.copy(q.geometry.boundingSphere.center).applyMatrix4(q.matrixWorld).project(CAM);return Math.abs(_sv.x)<1.03&&Math.abs(_sv.y)<1.03&&_sv.z<1});
const FR=ME,enC=()=>ME.on&&S.md==='c';
function setR(v){v=cl(v,-40,40);if(v===S.rx)return;S.rx=v;if(D.rg>=1)reglaEn(1,v/1000);mcSync();invalidate()}
function medir(k){if(ME.on&&S.md===k){ME.hide();return}if(ME.on){const a=S.md;ME.hide();S.md=a}S.md=k;ME.show()}
const cBa=()=>{for(const e of document.querySelectorAll('.cba')){const t=S.pm?'Barrera: tiempo (s)':'Barrera: vueltas';if(e.textContent!==t)e.textContent=t}}; // lo que marca la barrera, según su conmutador
{const f=(t,d)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(d.dom());return g};const fb=()=>{const g=f('Barrera: vueltas',CNT);g.querySelector('figcaption').className='cba';return g}; const P=mkPin('pinL','','Barrera de luz y cronómetro, de cerca',{cls:'lect fix'});P.el.append(fb(),f('Cronómetro',CHR));MC.push(cBa)}
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// La superficie completa que barre el agua al girar, un paraboloide, y en tres puntos de ella el peso (azul), la fuerza centrífuga (naranja) y la fuerza R del resto del líquido (verde), que las equilibra y es perpendicular a la superficie.
// el encuadre de partida cuenta con todo lo que barre la celda al girar: así no depende de cómo la pille
ROT.userData.noFit=true;for(const [r,y] of[[.0790,YC],[.0790,YT+.0070],[-FX1,FLY-FW2],[-FX1,FLY+FW2]])for(let i=0;i<24;i++)DESK.extra.push(V3(r*Math.cos(i*Math.PI/12),y,r*Math.sin(i*Math.PI/12)));
const AG=new THREE.Group();AG.visible=false;AG.traverse(q=>q.userData.noFit=true);AG.userData.noFit=true;SC.add(AG);const ARR=[];let AGP=null;
{const n=24,m=72,P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const t=j/m*2*Math.PI,r=i/n;P.push(r*Math.cos(t),0,r*Math.sin(t))}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+1,c=a+m+1;I.push(a,b,c,b,c+1,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(0).map((v,i)=>i%3===1?1:0),3));g.setIndex(I);
 const mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uA:{value:A0},uC:LQU.uPc,uK:LQU.uPk},vertexShader:'uniform float uA,uC,uK;varying float vR;varying vec3 vN,vV;void main(){vec3 p=position*uA;vR=length(position.xz);p.y=uC+uK*dot(p.xz,p.xz);vN=normalMatrix*normalize(vec3(-2.*uK*p.x,1.,-2.*uK*p.z));vec4 q=modelViewMatrix*vec4(p,1.);vV=q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'varying float vR;varying vec3 vN,vV;void main(){float c=abs(dot(normalize(vN),normalize(vV))),a=.10+.34*pow(1.-c,2.2);float w=fwidth(vR);float l=1.-smoothstep(0.,1.6*w,abs(vR-1.+.8*w));gl_FragColor=vec4(.96,.51,.12,max(a,l*.85));}'});
 AGP=wetMesh(AG,g,mt,6);AGP.frustumCulled=false;AGP.userData.cjt=()=>{const u=mt.uniforms,a=u.uA.value,c=u.uC.value,k=u.uK.value*a*a;return [-a,Math.min(c,c+k),-a,a,Math.max(c,c+k),a]};
 const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);
 for(const x of[-.8,-.42,.62])for(const c of[dk()?'#e8edf2':'#1c2733','#f0781c','#2c9a57']){const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);for(const q of[a,b]){q.layers.enable(7);q.frustumCulled=false}AG.add(g);ARR.push({g,a,b,x,c})}}
// el haz de la barrera, que en realidad no se ve: baja de un brazo al otro y se queda en la banderita cuando ella pasa por medio
const HAZ=new THREE.Mesh(new THREE.CylinderGeometry(.0007,.0007,1,10,1,true).translate(0,-.5,0),new THREE.MeshBasicMaterial({color:lin('#ff2a1c'),transparent:true,opacity:.85,toneMapped:false,depthWrite:false}));HAZ.position.set(HP[0],HB[1],HP[1]);HAZ.renderOrder=8;HAZ.userData.noFit=true;AG.add(HAZ);
function augStep(){HAZ.scale.y=HB[1]-(D.vis?FLY:HB[0]);D.vis=D.cut;const W2=D.u,u=Math.min(enC()?.022:.034,(enC()?.046:.070)*G/Math.max(1,W2*.8*LAB.a)),ax=V3(0,1,0),d=V3();ARR.forEach((o,i)=>{const x=o.x*LAB.a,p=V3(x,LQU.uPc.value+LQU.uPk.value*x*x,enC()?HD+.002:.0),fx=W2*x/G*u,j=i%3;if(j===0)d.set(0,-u,0);else if(j===1)d.set(fx,0,0);else d.set(-fx,u,0);const l=d.length(),r=enC()?.0006:.0011,h=Math.min(enC()?.0085:.012,l*.6);o.g.position.copy(p);o.g.visible=l>.002;if(!o.g.visible)return;o.g.quaternion.setFromUnitVectors(ax,d.clone().divideScalar(l));o.a.scale.set(r,Math.max(1e-4,l-h),r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)});AGP.visible=!enC()}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>ME.on&&S.md==='a'?{l:()=>'Regla',n:'Posición de la regla',a:-40,b:40,s:.1,f:.1,g:()=>S.rx,w:setR}:{l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.01,f:.01,g:()=>S.v,w:setV,hl:'kv'});
// mientras se mide, el mismo botón es el que vuelve, y lo dice
{const L=[['c','Medir <i>c</i>'],['a','Medir 2<i>a</i>']].map(([k,t])=>({k,h:()=>ME.on&&S.md===k?IB+'<span>Ver la rotación</span>':'<span>'+t+'</span>',on:()=>medir(k)})),R=mcActs(L);MC.push(()=>{R.classList.toggle('mid',ME.on);for(const o of L)o.el.parentNode.classList.toggle('vol',ME.on&&S.md===o.k)})} // mid y vol: en un móvil apaisado, mientras se mide solo queda el que vuelve (css.html)
mcActs([{go:true,h:()=>S.st===1||S.st===2?IS+'<span>Parar</span>':S.on&&!D.par?IP+'<span>Contar vueltas</span>':'<span>Encender la fuente</span>',on:()=>{if(D.par){ME.hide();red(1)}else if(S.on||S.st===1||S.st===2)crono();else red(1)}}]);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,LQU,BLT,setV,setI,red,vef,cero,BRS,BRB,KN:()=>FU.V.g,FU,corta,FLG,BAR,BAR0:()=>({x:HP[0],z:HP[1],y0:HB[0],y1:HB[1]}),D,setV,crono,medir,FR,ME,RGL,setR,LQU,steady,cOf,ROT};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({chr:1});
