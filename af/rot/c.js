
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
const IMO=v=>v>0?.14+.022*v:0,lim=()=>S.on&&S.im<IMO(S.v),vef=()=>!S.on?0:lim()?Math.max(0,(S.im-.14)/.022):S.v,wT=()=>Math.max(0,LAB.k*(vef()-LAB.v0));
const D={df:.0167,phi:0,w:0,u:0,du:0,dr:0,t:0,cut:false,vis:false,cv:0,cs:false,pk:0,pt:0}; // pk, pt: cortes desde que la barrera está a cero e instante del primero; cut: la banderita está ahora en el haz; vis: lo ha estado en este fotograma; ángulo, velocidad angular, ω² con el que está el líquido y su ritmo de cambio, deriva del motor, reloj, vueltas de la barrera
const cOf=u=>-u*LAB.a*LAB.a/(6*G);
function liqSync(){const k=D.u/(2*G),v=D.w/30,sl=D.du*.000012;LQU.uPk.value=k;LQU.uPc.value=YL-.0007+LAB.y0+cOf(D.u)+.00010*v*Math.sin(D.t*31)+.00007*v*Math.sin(D.t*47+1);LQU.uRz.value.set(.00014*v,190,D.t*23,0)}
// D.cv: altura (mm) a la que mira el detalle del punto más bajo. Se queda quieta mientras el agua no se aparte de ella más de 1,5 mm: tiembla el agua, no la escala
const cMed=()=>cl((LAB.y0-.0007+cOf(D.u))*1000,-97,0);function sigue(dt){const e=cMed()-D.cv;if(Math.abs(e)>1.5)D.cs=true;else if(Math.abs(e)<.12)D.cs=false;if(D.cs)D.cv+=e*(1-Math.exp(-dt/.12))}
function steady(){D.w=wT();D.u=D.w*D.w;D.du=0;D.cv=cMed();D.cs=false;liqSync()}
const vt=()=>S.pm?Math.min(9.999,S.pv>=0?S.pv:D.pk?D.t-D.pt:0).toFixed(3):String(S.n%10000).padStart(4,'0');
function paso(dt){if(dt>0)D.df+=(Math.min(dt,.05)-D.df)*.08;if(dt<=0){return D.w>.02||vef()>LAB.v0||AUGON}
 const n=Math.max(1,Math.ceil(dt/.01)),h=dt/n;for(let i=0;i<n;i++){D.dr+=(-D.dr/6)*h+.0011*Math.sqrt(h)*(rnd()+rnd()+rnd()-1.5)*2;D.w+=(wT()*(1+D.dr)-D.w)*h/.75;if(D.w<.05&&vef()<=LAB.v0)D.w=0;
  const w0=7.5;D.du+=(w0*w0*(D.w*D.w-D.u)-2*.42*w0*D.du)*h;D.u=Math.max(0,D.u+D.du*h);D.t+=h;if(S.st===2)S.t+=h;const p0=D.phi;D.phi+=D.w*h;
  // la barrera solo cuenta cuando la banderita, al girar, llega al haz: se mira a lo largo del giro, a trozos más estrechos que la banderita
  const m=Math.max(1,Math.ceil((D.phi-p0)/.02));for(let j=1;j<=m;j++){const q=p0+(D.phi-p0)*j/m,c=corta(q);if(c&&!D.cut){const f=D.w>0?(D.phi-q)/D.w:0;if(S.st===1){S.st=2;S.t=f;S.n=0;mcSync()}else if(S.st!==3||S.pm)S.n++;if(S.pm&&S.pv<0){D.pk++;if(D.pk===1)D.pt=D.t-f;else if(D.pk===S.pm&&S.pm>1)S.pv=D.t-f-D.pt}}else if(!c&&D.cut&&S.pm===1&&S.pv<0&&D.pk===1)S.pv=D.t-(D.phi-q)/Math.max(D.w,1e-3)-D.pt;D.cut=c;if(c)D.vis=true}}
 if(D.phi>400*Math.PI){D.phi-=400*Math.PI}
 ROT.rotation.y=D.phi;beltSync();CNT.set(vt());CHR.set(chrTxt(S.t));liqSync();sigue(dt);if(AUGON)augStep();return D.w>0||vef()>LAB.v0||Math.abs(D.du)>1e-3||AUGON||D.cs}
// la correa corre con la celda: arrastra su soldadura y la polea del motor, y los tramos rectos tiemblan un poco. uW: lo que avanza la soldadura mientras se abre el obturador, para que se vea como en una foto
function beltSync(){const u=BLT.u,t=D.t,a=D.w/30;MPR.rotation.z=(-D.phi*BLT.m)%(2*Math.PI);u.uS.value=-(D.phi*BLT.k%BLT.L);u.uW.value=D.w*BLT.k*.007;u.uVb.value.set(.0011*a*(.55+.45*Math.sin(t*1.3)*Math.sin(t*.37+1)),t*71%6.2832,t*83%6.2832,t*59%6.2832)}
function setV(v){v=cl(Math.round(v*100)/100,0,VMX);if(v===S.v)return;S.v=v;knobSync();mcSync();invalidate()}
function setI(v){v=cl(Math.round(v*100)/100,0,2);if(v===S.im)return;S.im=v;knobSync();mcSync();invalidate()}
function red(v){if(S.on===v)return;S.on=v;knobSync();mcSync();invalidate()}
function knobSync(){FU.V.pon(S.v);FU.A.pon(S.im);FU.pon(S.on);FU.lim(lim()?1:0);BRS.position.x=S.pm*.0046}
// la barrera: «Retorno a cero» y el conmutador, que pasa a la posición siguiente
function cero(){S.n=0;S.pv=-1;D.pk=0;CNT.set(vt())}
function pulsa(g,d){g.position.z=-d;invalidate();setTimeout(()=>{g.position.z=0;invalidate()},150);D.pu=(D.pu||0)+1}
// «Empezar» pone la barrera a cero y deja el cronómetro listo: arranca con el siguiente paso de la banderita
function crono(){if(S.st!==1&&S.st!==2&&S.pm){S.pm=0;knobSync()}if(S.st===1||S.st===2){if(S.st===1){S.st=0;S.t=0}else S.st=3}else{if(D.w<.5){S.st=0;S.t=0;cero();CHR.set(chrTxt(0));mcSync();invalidate();return}S.st=1;S.t=0;cero();CHR.set(chrTxt(0))}mcSync();invalidate()}
function applyState(){knobSync();CNT.set(vt());CHR.set(chrTxt(S.t));steady();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.k>2&&x.k<4&&x.a>.06&&x.a<.08))return;LAB={k:+x.k,v0:cl(+x.v0||1,.5,1.5),a:+x.a,y0:cl(+x.y0||0,-.001,.001)};S={v:f('v',0,VMX,6.2),on:Math.round(f('on',0,1,1)),im:f('im',0,2,2),pm:Math.round(f('pm',0,3,0)),pv:-1,t:f('t',0,1e5),n:Math.round(f('n',0,1e6)),st:s.st===3?3:0,rx:f('rx',-40,40),md:s.md==='a'?'a':'c'};if(S.st===0){S.t=0;S.n=0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.34,.30],T:[-.50,.30],P:[-.34,.24]};
function layout(){}
// el mando de la tensión: se gira arrastrándolo, o se lleva a un punto de su escala tocando en él
const kMan=(K,k,mx,pon,st)=>({grab(h){const n=K.N(),p=planePt(n,h.point);if(!p)return null;let a=K.ang(p)[0],v=S[k];return {move(){const q=planePt(n,h.point);if(!q)return;const b=K.ang(q)[0];let d=b-a;if(d>180)d-=360;if(d<-180)d+=360;a=b;v=cl(v+d/(K.a1-K.a0)*mx,0,mx);pon(v)}}},
 tap(h){const [a,d]=K.ang(h.point);if(d>.0100&&a>K.a0-12&&a<K.a1+12)pon(Math.round(K.va(cl(a,K.a0,K.a1))*st)/st)},des:1,dbl:()=>{const n=K.N();return [K.g.getWorldPosition(V3()),.30,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]}});
tag(FU.V.B,'kv');FU.V.d.userData.k='kv';tag(FU.A.B,'ka');FU.A.d.userData.k='ka';FU.bot[0].e.userData.k='prt';tag(FU.bot[0].B,'prt');tag(FU.SW,'sw');tag(PFB,'bre');tag(PFK,'bco');
const KEYS={kv:kMan(FU.V,'v',VMX,setV,5),ka:kMan(FU.A,'im',2,setI,10),prt:{tap(){pulsa(FU.bot[0].g,FU.bot[0].d)},dbl:false},sw:{tap(){red(S.on?0:1)},dbl:false},bre:{tap(){pulsa(BRB,.0024);cero()},dbl:false},bco:{tap(){S.pm=(S.pm+1)%4;cero();knobSync();D.pu=(D.pu||0)+1;mcSync();invalidate()},dbl:false},cel:{tap(){FR.show()},dbl:false},chr:{tap(){crono()},des:1,dbl:()=>[V3(-.052,.012,-.158),.155,-.06,.95]},bar:{dbl:()=>[V3(HP[0]-.036,FLY,HP[1]-.010),.46,-.20,.14]},
 fu:{dbl:()=>Math.cos(az-PSR)<-.15?FU.detras():FU.vista()},mot:{dbl:()=>[V3(XM-.004,YM-.012,-.004),.34,-.62,.34]},coj:{dbl:()=>[V3(0,YB-.080,0),.34,-.30,.36]}};
tag(MOT,'mot');tag(MPU,'mot');tag(COJ,'coj');tag(PUL,'coj');tag(CEL,'coj');for(const q of FU.B.casters)q.userData.k='fu';
tag(BAR,'bar');
const HLG={kv:[FU.V.B],ka:[FU.A.B],sw:[FU.SW],bre:[PFB],bco:[PFK],chr:[STW.B]};

/* ================= de frente: la celda como la congela una luz estroboscópica ================= */
// Regla de acero de 20 cm: solo en esta ventana, apoyada en la cara de la celda, para medir su anchura interior
const RLN=200,RGL=new Body(SC);RGL.add(rbox((RLN+10)/1000,.024,.0010,.0003,.02,1),mat('#cfd3d6',.40,.55,{cloud:.2,scr:.3,id:'rgl',uniforms:uD,head:GLSL_NUM,frag:'{vec2 p=vec2(vOP.x*1000.+'+(RLN/2).toFixed(1)+',12.-vOP.y*1000.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4);if(vON.z>.7){float in1=step(-.2,p.x)*step(p.x,'+RLN+'.2),t=0.,y=p.y;t=max(t,tick(p.x,1.,.075,px)*step(y,4.6)*clamp((1./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,5.,.085,px)*step(y,6.4)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,.11,px)*step(y,8.2));t*=in1;float k=floor(p.x/10.+.5);const float HS=5.2;float nk=step(-.5,k)*step(k,20.5)*num(vec2((p.x-10.*k)/HS,(14.6-y)/HS),k)*clamp((HS/px-3.)/3.,0.,1.);float un=cm(vec2((p.x-3.2)/2.9,(13.4-y)/2.9))*clamp((2.9/px-3.)/3.,0.,1.);float I=max(t,max(nk,un));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02),I);metalnessFactor=0.;}}'}));RGL.done();
RGL.g.position.set(0,YL+.164,.0132);for(const q of RGL.casters){q.layers.mask=0;q.userData.noFit=true}const rgl=v=>{for(const q of RGL.casters)q.layers.mask=v?8:0};
const FW=V3(0,0,-1),UP=V3(0,1,0),YR=YL+.176; // altura a la que se apoya la regla (canto de arriba)
const front=(q,cx,cy,sx,sy)=>drawOrtho(q,V3(cx/1000,YL+cy/1000,0),FW,UP,sx/1000,{near:.2,far:.2,mk:8,wk:128,sy});
const FR=ventana({title:'La celda, de frente',cls:'frn',html:'<div class="zg"><div class="zi" role="img" aria-label="La celda vista de frente, con su escala y el agua"><div class="mk"></div><div class="mk m2"></div></div><div class="zc"><figure class="nz"><figcaption class="cp"></figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure><div class="lect ld"></div></div></div>',
 open(){ROT.updateMatrixWorld(true);V.clamp();cpt()},close(){rgl(false)},resize(){V.clamp()},
 draw(br){const r0=ROT.rotation.y;ROT.rotation.y=0;rgl(S.md==='a');RGL.g.position.set(mm(S.rx)+.0,YR-.012,HD+WF+.0012);SC.updateMatrixWorld(true);const g=V.geo(),mk=FR.el.querySelectorAll('.mk');front(rectIn($('.frn .zi'),br),V.cx,V.cy,g.sx);
  const one=(el,m,cx,cy,sx)=>{const q=rectIn(el,br);const z=el._z||1;if(q.w>20){front(q,cx+(el._px||0)*sx,cy-(el._py||0)*sx*q.h/q.w,sx/z,S.md==='c')}const [x0,y0]=V.px(cx-sx/2,cy+sx*q.h/q.w/2);m.style.cssText=q.w>20?'left:'+x0.toFixed(1)+'px;top:'+y0.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sx*q.h/q.w*g.k).toFixed(1)+'px':'display:none'};
  const v1=$('.frn .v1'),v2=$('.frn .v2'),a=LAB.a*1000;if(S.md==='c'){one(v1,mk[0],0,D.cv,34);mk[1].style.display='none'}else{const q=rectIn(v1,br),r=q.h/Math.max(q.w,1)||1,s=cl(17/r,14,26),y=(YR-YL)*1000+1.7-s*r/2;one(v1,mk[0],-a,y,s);one(v2,mk[1],a,y,s)} // caben los números de la regla enteros
  ROT.rotation.y=r0;rgl(false);SC.updateMatrixWorld(true)}});
const V=visor($('.frn .zi'),{w:176,h:330,cx:0,cy:46,lim:[-112,112,-130,214],zm:14,hit(m,tol,t){if(S.md!=='a')return null;const y=(YR-YL)*1000,x=S.rx;if(m[0]>x-105-tol&&m[0]<x+105+tol&&m[1]<y+tol&&m[1]>y-24-tol*(t?3:1)){const o=x-m[0];return {cur:'ew-resize',move(q){setR(q[0]+o)}}}return null}});
for(const k of['.v1','.v2'])zoomable($('.frn '+k),invalidate);
function setR(v){v=cl(v,-40,40);if(v===S.rx)return;S.rx=v;mcSync();invalidate()}
const cpt=()=>{$('.frn .cp').innerHTML=S.md==='c'?'Detalle del punto más bajo':'Los dos bordes interiores';FR.el.classList.toggle('w2',S.md==='a')};
function medir(k){S.md=k;cpt();if(!FR.on)FR.show();else{mcSync();invalidate()}V.home()}
const cBa=()=>{for(const e of document.querySelectorAll('.cba')){const t=S.pm?'Barrera: tiempo (s)':'Barrera: vueltas';if(e.textContent!==t)e.textContent=t}}; // lo que marca la barrera, según su conmutador
{const L=$('.frn .ld'),f=(t,d)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(d.dom());return g};const fb=()=>{const g=f('Barrera: vueltas',CNT);g.querySelector('figcaption').className='cba';return g};L.append(fb(),f('Cronómetro',CHR));
 const P=mkPin('pinL','','Barrera de luz y cronómetro, de cerca',{cls:'lect fix'});P.el.append(fb(),f('Cronómetro',CHR));MC.push(cBa)}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// La superficie completa que barre el agua al girar, un paraboloide, y en tres puntos de ella el peso (azul), la fuerza centrífuga (naranja) y la fuerza R del resto del líquido (verde), que las equilibra y es perpendicular a la superficie.
// el encuadre de partida cuenta con todo lo que barre la celda al girar: así no depende de cómo la pille
ROT.userData.noFit=true;for(const [r,y] of[[.0790,YC],[.0790,YT+.0070],[-FX1,FLY-FW2],[-FX1,FLY+FW2]])for(let i=0;i<24;i++)DESK.extra.push(V3(r*Math.cos(i*Math.PI/12),y,r*Math.sin(i*Math.PI/12)));
const AG=new THREE.Group();AG.visible=false;AG.traverse(q=>q.userData.noFit=true);AG.userData.noFit=true;SC.add(AG);const ARR=[];let AGP=null;
{const n=24,m=72,P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const t=j/m*2*Math.PI,r=i/n;P.push(r*Math.cos(t),0,r*Math.sin(t))}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+1,c=a+m+1;I.push(a,b,c,b,c+1,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(0).map((v,i)=>i%3===1?1:0),3));g.setIndex(I);
 const mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uA:{value:A0},uC:LQU.uPc,uK:LQU.uPk},vertexShader:'uniform float uA,uC,uK;varying float vR;varying vec3 vN,vV;void main(){vec3 p=position*uA;vR=length(position.xz);p.y=uC+uK*dot(p.xz,p.xz);vN=normalMatrix*normalize(vec3(-2.*uK*p.x,1.,-2.*uK*p.z));vec4 q=modelViewMatrix*vec4(p,1.);vV=q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'varying float vR;varying vec3 vN,vV;void main(){float c=abs(dot(normalize(vN),normalize(vV))),a=.10+.34*pow(1.-c,2.2);float w=fwidth(vR);float l=1.-smoothstep(0.,1.6*w,abs(vR-1.+.8*w));gl_FragColor=vec4(.96,.51,.12,max(a,l*.85));}'});
 AGP=wetMesh(AG,g,mt,6);AGP.frustumCulled=false;
 const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);
 for(const x of[-.8,-.42,.62])for(const c of['#2f7fd0','#f0781c','#2c9a57']){const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);for(const q of[a,b]){q.layers.enable(7);q.frustumCulled=false}AG.add(g);ARR.push({g,a,b,x,c})}}
// el haz de la barrera, que en realidad no se ve: baja de un brazo al otro y se queda en la banderita cuando ella pasa por medio
const HAZ=new THREE.Mesh(new THREE.CylinderGeometry(.0007,.0007,1,10,1,true).translate(0,-.5,0),new THREE.MeshBasicMaterial({color:lin('#ff2a1c'),transparent:true,opacity:.85,toneMapped:false,depthWrite:false}));HAZ.position.set(HP[0],HB[1],HP[1]);HAZ.renderOrder=8;HAZ.userData.noFit=true;AG.add(HAZ);
function augStep(){HAZ.scale.y=HB[1]-(D.vis?FLY:HB[0]);D.vis=D.cut;const W2=D.u,u=Math.min(FR.on?.022:.034,(FR.on?.046:.070)*G/Math.max(1,W2*.8*LAB.a)),ax=V3(0,1,0),d=V3();ARR.forEach((o,i)=>{const x=o.x*LAB.a,p=V3(x,LQU.uPc.value+LQU.uPk.value*x*x,FR.on?HD+.002:.0),fx=W2*x/G*u,j=i%3;if(j===0)d.set(0,-u,0);else if(j===1)d.set(fx,0,0);else d.set(-fx,u,0);const l=d.length(),r=FR.on?.0006:.0011,h=Math.min(FR.on?.0085:.012,l*.6);o.g.position.copy(p);o.g.visible=l>.002;if(!o.g.visible)return;o.g.quaternion.setFromUnitVectors(ax,d.clone().divideScalar(l));o.a.scale.set(r,Math.max(1e-4,l-h),r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)});AGP.visible=!FR.on}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>FR.on&&S.md==='a'?{l:()=>'Regla',n:'Posición de la regla',a:-40,b:40,s:.1,f:.1,g:()=>S.rx,w:setR}:{l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.01,f:.01,g:()=>S.v,w:setV,hl:'kv'});
mcActs([{h:()=>'<span>Medir <i>c</i></span>',on:()=>FR.on&&S.md==='c'?FR.hide():medir('c'),act:()=>FR.on&&S.md==='c'},{h:()=>'<span>Medir 2<i>a</i></span>',on:()=>FR.on&&S.md==='a'?FR.hide():medir('a'),act:()=>FR.on&&S.md==='a'}]);
mcActs([{go:true,h:()=>S.st===1||S.st===2?IS+'<span>Parar</span>':S.on?IP+'<span>Contar vueltas</span>':'<span>Encender la fuente</span>',on:()=>S.on||S.st===1||S.st===2?crono():red(1)}]);
const API={LQU,BLT,setV,setI,red,vef,cero,BRS,BRB,KN:()=>FU.V.g,FU,corta,FLG,BAR,BAR0:()=>({x:HP[0],z:HP[1],y0:HB[0],y1:HB[1]}),D,setV,crono,medir,FR,V,setR,LQU,steady,cOf,ROT};
