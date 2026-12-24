
/* ================= estado y física ================= */
const G=9.8,RHO=997,YMX=.430,A2=Math.PI*RI*RI,VG=.085,YMN=VY-.0040-YO,VPR=(.1483-PR.yb)*1000/PR.u; // altura máxima (m); sección del depósito; volumen de una gota (mL); hasta dónde lo vacía la llave: el borde de abajo de su agujero, algo más bajo que el tubo fino; lo que cabe en la probeta (mL)
// caudal de la llave de vaciado (mL/s): el de un agujero de 5,3 mm de radio con una manguera que acaba 23 cm por debajo del tubo fino; cuando el agua no cubre del todo el agujero, entra aire y sale cada vez menos, hasta que no sale nada
const desag=y=>{const f=cl((y-YMN)/.008,0,1);return f<.04?0:88*Math.sqrt(2*G*(y+YO+.0585)/2.2)*Math.pow(f,1.5)};
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro interior (mm) y longitud (mm) del tubo, y viscosidad del agua a la temperatura de la sala (Pa·s)
function newLab(){return {D:1.4+(rnd()-.5)*.08,l:420+(rnd()-.5)*3,mu:1.002e-3*(1+(rnd()-.5)*.03)}}
let LAB=newLab();const SESV=1;
// al abrir: agua a unos 15 cm, el grifo cerrado y el tubo goteando en la bandeja
const initState=()=>({y:.1535,g:0,v:0,V:0,t:0,st:0,rx:-20,lx:-.62,md:'l'}); // nivel (m), grifo (0 a 1), llave de vaciado, volumen de la probeta (mL), cronómetro (s; st: 0 a cero, 1 recogiendo, 2 parado), regla (mm), lupa (mm), qué se mide
let S=initState();const D={t:0,z:PZ0,jet:false,px:0,xt:0,gr:0,pa:0,d0:0,d1:0,in:false,qv:0};
// Hagen-Poiseuille, con lo que cuesta además poner el agua en movimiento a la entrada (1,16·ro·u²), que solo se nota un poco en las alturas mayores
function caudal(y){if(y<=0)return 0;const r=LAB.D/2000,l=LAB.l/1000,a=8*LAB.mu*l/(Math.PI*r**4),b=1.16*RHO/(Math.PI**2*r**4);return (-a+Math.sqrt(a*a+4*b*RHO*G*y))/(2*b)} // m³/s
// Al salir, el agua gotea mientras la tensión superficial puede retenerla en la boca; cuando la velocidad pasa de medio metro por segundo ya no puede (número de Weber 4,6, con el diámetro interior y el exterior de este tubo) y sale en un hilo continuo, que cae más lejos. Para volver a gotear hace falta bajar un poco más
const uM=Q=>Q/(Math.PI*(LAB.D/2000)**2),PRY=.0032,PRH=.150; // velocidad media en el tubo (m/s, con Q en m³/s); base y altura de la probeta
function regimen(Q){if(S.st===1)return;const u=uM(Q);if(D.jet?u<.470:u>.492)D.jet=!D.jet;const x=D.jet?u*Math.sqrt(2*(PB.y-PRY-PRH)/G):0;if(Math.abs(x-D.xt)>.0015)D.xt=x}
function paso(dt){if(dt<=0)return true;const n=Math.max(1,Math.ceil(dt/.03)),h=dt/n;let Q=0;
 for(let i=0;i<n;i++){Q=caudal(S.y);D.gr+=cl(S.g-D.gr,-h/.3,h/.3);D.pa+=cl((S.v?1:0)-D.pa,-h/.25,h/.25);D.qv=desag(S.y)*sst(.2,.8,D.pa);S.y=cl(S.y+(-Q/A2+.0125*Math.pow(D.gr,1.6)-D.qv*1e-6/A2)*h,YMN,YMX);if(S.g&&S.y>=YMX){S.g=0;mcSync()}
  if(S.st===1){S.t+=h;if(D.d0>0)D.d0-=h;else{D.in=true;S.V=Math.min(VPR,S.V+Q*1e6*h)}}else if(D.in){D.d1-=h;if(D.d1<=0)D.in=false;else S.V=Math.min(VPR,S.V+Q*1e6*h)}
  D.z+=cl((S.st===1?PZ1:PZ0)-D.z,-h*.55,h*.55)}
 regimen(Q);if(S.st!==1)D.px+=cl(D.xt-D.px,-dt*.12,dt*.12);D.t+=dt;wSync(dt,Q*1e6);return true}
function wSync(dt,Q){const t=D.t%1000;LIQ.u.uHl.value=YO+S.y;CAU.upd(YO+S.y);LIQ.u.uRp.value.set(.0010*D.gr,t*26,.012,-.030);CHR.set(chrTxt(S.t));PR.set(S.V);if(PRG.position.z!==D.z||PRG.position.x!==PB.x+D.px){PRG.position.set(PB.x+D.px,PRY,D.z)}
 MAN.rotation.y=-D.gr*3.4;{const a=PAL.rotation.y=-(1+D.pa)*Math.PI/2,u=LIQ.material.uniforms;if(u.uQa){const x=Math.cos(a),z=-Math.sin(a);u.uQa.value[5].set(PAL.position.x-.006*x,PAL.position.y+.001,-.006*z,.0040);u.uQb.value[5].set(x,0,z,.0460)}}
 const inP=D.z<.004;GOT.set(Q,VG,PB.y-(inP?PRY+PR.y(S.V):.0072),dt,!D.jet);PBN.u.uTt.value=t;const k=inP?0:D.jet?1.2:Math.max(0,1-GOT.f*2.2);JO.visible=D.jet;JW.visible=false;let xc=PB.x;
 if(D.jet){const u=uM(Q*1e-6),j=JO.u,w=JW.u,yS=inP?PRY+PR.y(S.V):.0072,y0=YO-.0002;let tf=Math.sqrt(2*(y0-yS)/G);const xw=PB.x+D.px+.0095-.0009,tw=(xw-XE)/u;if(inP&&tw<tf){const yw=y0-.5*G*tw*tw,v0=.45;tf=tw;JW.visible=true;w.uP0.value.set(xw,yw,0);w.uV0.value.set(0,-v0,0);w.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*(yw-yS)))/G;w.uTt.value=t}j.uP0.value.set(XE-.0004,y0,0);j.uV0.value.set(u,0,0);j.uR.value=LAB.D/2000;j.uLt.value=tf;j.uTt.value=t;xc=XE+u*tf}
 if(inP&&S.V>=VPR-1e-6&&Q>0)PBN.u.uIm.value.set(PRG.position.x,PB.z+.030,.30);else PBN.u.uIm.value.set(xc,PB.z,.45*k); // si la probeta está llena, rebosa
 PR.W.u.uRp.value.set(inP?.0004:0,t*30,0,0);
 JI.visible=D.gr>.02;if(JI.visible){const u=JI.u,h=Math.max(.002,HY-(YO+S.y)),v0=.25+.35*D.gr;u.uP0.value.set(HX,HY,HZ);u.uV0.value.set(0,-v0,0);u.uLt.value=(-v0+Math.sqrt(v0*v0+2*G*h))/G;u.uTt.value=t;u.uR.value=.0042*Math.min(1,.4+D.gr*.7)}
 {const v=D.qv/88;JD.set(D.qv,[0,-v*.985,-v*.17],JD.p.y-YP0,dt,t);const a=POOL.u.uIm.value;if(JD.jet)a.set(JD.x,JD.z,.9*Math.min(1,.25+JD.q/70));else a.z=JD.q>0?.22*Math.max(0,1-JD.A.f*2.2):a.z*Math.exp(-dt*5)}POOL.u.uTt.value=t;
 if(AUGON)augStep(dt)}
const sig=()=>{mcSync();invalidate()};
function setG(v){v=cl(Math.round(v*100)/100,0,S.y<YMX-.001?1:0);if(v===S.g)return;S.g=v;sig()}
function vaciar(){S.v=S.v?0:1;sig()}
// «Recoger agua»: la probeta, vacía, pasa bajo la boca del tubo y el cronómetro se pone en marcha a la vez, con el pequeño desfase de hacerlo a mano
function recoger(){if(S.st===1){S.st=2;D.d1=.08+.14*rnd()}else{S.st=1;S.t=0;S.V=0;D.in=false;D.d0=.08+.14*rnd()}sig()}
function applyState(){const Q0=caudal(S.y);D.jet=uM(Q0)>.48;regimen(Q0);D.px=D.xt;D.gr=S.g;D.pa=S.v;D.qv=0;JD.fin();D.z=S.st===1?PZ1:PZ0;PRG.position.z=9;wSync(0,Q0*1e6);invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>1.3&&x.D<1.5&&x.l>415&&x.l<425&&x.mu>9e-4&&x.mu<1.1e-3))return;LAB={D:+x.D,l:+x.l,mu:+x.mu};S={y:f('y',YMN,YMX,.1535),g:0,v:0,V:f('V',0,VPR),t:f('t',0,1e5),st:s.st?2:0,rx:f('rx',-40,40),lx:f('lx',-5,3),md:s.md==='D'?'D':'l'};if(!S.st)S.t=S.V=0}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.22,.24],T:[-.42,.26],P:[-.20,.20]};
function layout(){}
const KEYS={gri:{grab(h,e){const x0=e.clientX,y0=e.clientY,g0=S.g;return {move(q){setG(g0+((q.clientX-x0)-(q.clientY-y0))/160)}}},dbl:()=>[V3(GX,.26,GZ+.02),.36,-.2,.35]},vlv:{tap:vaciar,des:1,dbl:()=>[V3(VX-.02,VY-.01,-.01),.34,-.55,.38]},prb:{tap:recoger,des:1,dbl:()=>[V3(XE,.09,D.z),.34,-.10,.16]},chr:{dbl:()=>[V3(XE-.128,.015,.108),.26,.05,.95]},tub:{tap(){MED.show()},dbl:false},dep:{dbl:()=>[V3(TX,YO+S.y,.03),.34,-.12,.16]}};
tag(MND,'gri');tag(VLV,'vlv');tag(PAB,'vlv');tag(PR.B,'prb');tag(DEP,'dep');zonaV(SC,'dep',RO,YF,YT,TX);zonaV(PRG,'prb',.0107,.008,.150);
{const c=new THREE.Mesh(new THREE.BoxGeometry(.040,.150,.040).translate(0,.075,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'prb',noFit:true};PRG.add(c);const d=new THREE.Mesh(new THREE.BoxGeometry(TL-.03,.016,.016).translate(TL/2,0,0),c.material);d.userData={pick:true,k:'tub',noFit:true};TUB.add(d)}
const HLG={gri:[MND],vlv:[PAB],prb:[PR.B]};

/* ================= el nivel y la probeta, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=l=>{const d=document.createElement('div');d.className='rz';d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El nivel del agua del depósito, de frente y de cerca'),RZ2=rz('El agua de la probeta, de frente y de cerca'),PIN=mkPin('pinL','','El nivel del depósito, la probeta y el cronómetro, de cerca',{cls:'lect fix',draw(br){
 drawOrtho(rectIn(RZ1,br),V3(TX+.012,YO+cl(S.y,.004,.42),0),FZ,UPY,.050,{near:.10,far:.10,e:['y',YO]});const y=PRG.position.y+PR.y(cl(S.V,3.5,35.5));drawOrtho(rectIn(RZ2,br),V3(PRG.position.x,y,PRG.position.z),FZ,UPY,.030,{near:.026,far:.020,e:['y',PRG.position.y+PR.yb,PR.u*.0005]})}});
PIN.el.append(fig('Altura <i>h</i>',RZ1),fig('Probeta (mL)',RZ2),fig('Cronómetro',CHR.dom()));

/* ================= ventana de medida: la longitud, con una regla, y el diámetro interior, con una lupa graduada ================= */
const rgl=v=>{for(const q of RGL.casters)q.layers.mask=v?8:0};rgl(false);
const LUP='<svg class="lup" role="img" aria-label="La boca del tubo vista con una lupa que lleva una escala en décimas de milímetro"></svg>';
var MED=ventana({title:'El tubo',cls:'tw',html:'<div class="zg"><div class="zi" role="img" aria-label="El tubo sobre una regla"><div class="mk"></div><div class="mk m2"></div></div><figure class="nz"><figcaption>Los dos extremos, ampliados</figcaption><div class="vv"><div class="vnz v1"></div><div class="vnz v2"></div></div></figure></div>'+LUP,
 open(){cpt();V.home();VL.home()},close(){rgl(false)},resize(){V.clamp();VL.clamp()},
 draw(br){if(S.md==='D'){lupa();return}rgl(true);const sc=LAB.l/420;TUB.scale.x=sc;RGG.position.set(TX+RI+mm(S.rx),YO-.0032,-.0030);SC.updateMatrixWorld(true);const g=V.geo(),mk=MED.el.querySelectorAll('.mk'),fr=(q,cx,cy,sx)=>drawOrtho(q,V3(TX+RI+mm(cx),YO+mm(cy),0),FZ,UPY,mm(sx),{near:.05,far:.05,mk:8,wk:8});
  fr(rectIn($('.tw .zi'),br),V.cx,V.cy,g.sx);[['.v1',0],['.v2',LAB.l]].forEach(([k,x],i)=>{const el=$('.tw '+k),q=rectIn(el,br),z=el._z||1,sx=Math.max(24,22.5*q.w/Math.max(1,q.h)),sy=sx*q.h/q.w,cy=-9.4;fr(q,x+(el._px||0)*sx,cy-(el._py||0)*sy,sx/z);const [a,b]=V.px(x-sx/2,cy+sy/2);mk[i].style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(sx*g.k).toFixed(1)+'px;height:'+(sy*g.k).toFixed(1)+'px'});
  rgl(false);RGG.position.set(-.3,1.6,0);TUB.scale.x=1;SC.updateMatrixWorld(true)}});
const V=visor($('.tw .zi'),{w:474,h:54,cx:210,cy:-8,lim:[-60,560,-60,50],zm:20,hit(m,tol,t){const x=S.rx;if(m[1]<-3+tol&&m[1]>-31-tol*3&&m[0]>x-8-tol&&m[0]<x+506+tol){const o=x-m[0];return {cur:'ew-resize',move(q){setR(q[0]+o)}}}return null}});
for(const k of['.v1','.v2'])zoomable($('.tw '+k),invalidate);
function setR(v){v=cl(v,-40,40);if(v===S.rx)return;S.rx=v;sig()}
// La lupa: la boca del tubo, muy ampliada, y delante su escala, con una raya cada décima de milímetro; se arrastra la escala
const LU=$('.lup'),VL=visor(LU,{w:7.4,h:6.4,cx:0,cy:0,lim:[-5,5,-4,4],zm:8,hit(m){const o=S.lx-m[0];return Math.abs(m[1])<.75?{cur:'ew-resize',move(q){setL(q[0]+o)}}:null}});
function setL(v){v=cl(v,-5,3);if(v===S.lx)return;S.lx=v;sig()}
let LSV='';function lupa(){const g=VL.geo(),r=LAB.D/2;LU.setAttribute('viewBox',[VL.cx-g.sx/2,-VL.cy-g.sy/2,g.sx,g.sy].map(v=>v.toFixed(4)).join(' '));const k=S.lx.toFixed(4)+dk();if(k===LSV)return;LSV=k;
 let t='';for(let i=0;i<=60;i++){const x=i/10,l=i%10===0?.62:i%5===0?.46:.32;t+='<path d="M'+x.toFixed(2)+' 0V'+(-l)+'"/>'}let n='';for(let i=0;i<=6;i++)n+='<text x="'+i+'" y=".40">'+i+'</text>';
 LU.innerHTML='<defs><radialGradient id="lg1"><stop offset="0" stop-color="#d7e6ea"/><stop offset=".32" stop-color="#e6f0f2"/><stop offset=".62" stop-color="#c3d5da"/><stop offset=".9" stop-color="#9db4ba"/><stop offset="1" stop-color="#6f878e"/></radialGradient><radialGradient id="lg2"><stop offset="0" stop-color="#2f6f98"/><stop offset=".8" stop-color="#1d4d6d"/><stop offset="1" stop-color="#0d2736"/></radialGradient><radialGradient id="lg3" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fdfdfb"/><stop offset="1" stop-color="#e9ecea"/></radialGradient></defs>'+
 '<rect x="-9" y="-9" width="18" height="18" fill="#e9ecea"/><circle r="2.7" fill="url(#lg1)" stroke="#5d747b" stroke-width=".05"/><path d="M-2.2 -1.0A2.42 2.42 0 0 1 -.6 -2.32" fill="none" stroke="#fff" stroke-width=".16" stroke-linecap="round" opacity=".85"/><path d="M1.5 1.75A2.3 2.3 0 0 1 .3 2.27" fill="none" stroke="#fff" stroke-width=".10" stroke-linecap="round" opacity=".6"/><circle r="'+(r+.05).toFixed(4)+'" fill="none" stroke="#fff" stroke-width=".05" opacity=".8"/><circle r="'+r.toFixed(4)+'" fill="url(#lg2)" stroke="#0a1f2c" stroke-width=".02"/>'+
 '<g transform="translate('+S.lx.toFixed(4)+' 0)"><rect x="-.35" y="-.80" width="7.15" height="1.32" rx=".08" fill="#fffdf2" opacity=".40"/><g stroke="#101418" stroke-width=".018" fill="none">'+t+'<path d="M0 0H6"/></g><g font-family="Inter,system-ui,sans-serif" font-size=".34" font-weight="600" text-anchor="middle" fill="#101418">'+n+'</g><text x="6.18" y=".40" font-family="Inter,system-ui,sans-serif" font-size=".24" font-weight="600" fill="#101418">mm</text></g>'}
const cpt=()=>MED.el.classList.toggle('w2',S.md==='D');
function medir(k){S.md=k;cpt();if(k==='D')VL.home();else V.home();sig()}

/* ================= la velocidad del agua dentro del tubo (vista añadida: en el laboratorio no se ve) ================= */
// Un trozo del tubo, muy ampliado: la flecha de cada capa de agua es su velocidad, máxima en el centro y nula en la pared; los puntos se mueven con ella
const AG=new THREE.Group();AG.visible=false;SC.add(AG);const AR=.030,AL=.170,AX=TX+RI+.215,AY=YO+.105,ARR=[],PNT=[];AG.position.set(AX,AY,0);
{const nf=q=>{q.userData.noFit=true;q.frustumCulled=false;return q},c1=lin('#1f6fd0'),sh=new THREE.CylinderGeometry(1,1,1,12,1).translate(0,.5,0).rotateZ(-Math.PI/2),hd=new THREE.ConeGeometry(1,1,16,1).translate(0,.5,0).rotateZ(-Math.PI/2),mt=new THREE.MeshBasicMaterial({color:lin('#f0781c'),toneMapped:false,depthTest:false,transparent:true});
 nf(wetMesh(AG,new THREE.CylinderGeometry(AR,AR,AL,48,1,true).rotateZ(Math.PI/2),glassMat({a:.14,e:.5,col:'#4b93c4',side:THREE.DoubleSide}),6));for(const s of[-1,1])nf(wetMesh(AG,new THREE.TorusGeometry(AR,.0006,8,60).rotateY(Math.PI/2).translate(s*AL/2,0,0),edgeMat({a:.6}),7));
 // del tubo al trozo ampliado
 const ln=new THREE.MeshBasicMaterial({color:lin('#f0781c'),toneMapped:false,transparent:true,opacity:.55});for(const s of[-1,1]){const a=V3(s*.006,-(AY-YO)+.003,0),b=V3(s*AL/2,-AR,0);nf(wetMesh(AG,new THREE.TubeGeometry(new THREE.LineCurve3(a,b),2,.0005,6,false),ln,6))}
 for(let i=-4;i<=4;i++){const a=nf(wetMesh(AG,sh,mt,9)),b=nf(wetMesh(AG,hd,mt,9));ARR.push({a,b,y:i/4.6})}const dm=new THREE.MeshBasicMaterial({color:c1,toneMapped:false,depthTest:false,transparent:true,opacity:.75}),sp=new THREE.SphereGeometry(.0013,10,8);for(const o of ARR)for(let k=0;k<4;k++){const q=nf(wetMesh(AG,sp,dm,8));PNT.push({q,y:o.y,x:k/4+.13*Math.abs(o.y)})}}
function augStep(dt=0){const r=LAB.D/2000,um=2*caudal(S.y)/(Math.PI*r*r),K=.135;for(const o of ARR){const l=um*(1-o.y*o.y)*K,h=Math.min(.010,l*.5),x=-AL/2+.012;o.a.visible=o.b.visible=l>.001;o.a.position.set(x,o.y*AR,0);o.a.scale.set(Math.max(1e-4,l-h),.0009,.0009);o.b.position.set(x+l-h,o.y*AR,0);o.b.scale.set(h,.0028,.0028)}
 for(const p of PNT){p.x=(p.x+um*(1-p.y*p.y)*.10*dt/AL)%1;p.q.position.set((p.x-.5)*AL,p.y*AR,0)}}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const R0=mcTabs([['l','Longitud, <i>l</i>'],['D','Diámetro, <i>D</i>']],()=>S.md,medir,'Qué se mide');
mcSl(()=>MED.on?S.md==='l'?{l:()=>'Regla',n:'Posición de la regla',a:-40,b:40,s:.1,f:.1,g:()=>S.rx,w:setR}:{l:()=>'Escala',n:'Posición de la escala de la lupa',a:-3,b:1,s:.01,f:.01,g:()=>S.lx,w:setL}:{l:()=>'Grifo',n:'Abertura del grifo',a:0,b:1,s:.01,f:.02,g:()=>S.g,w:setG,hl:'gri'});
const R1=mcActs([{go:true,h:()=>S.st===1?IS+'<span>Parar</span>':IP+'<span>Recoger agua</span>',on(){HL.show('prb');recoger()}}]);
mcActs([{h:()=>S.v?'<span>Cerrar llave</span>':'<span>Vaciar</span>',on(){HL.show('vlv');vaciar()},act:()=>S.v},{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>l</i> y <i>D</i></span>',on:()=>MED.on?MED.hide():MED.show()}]);
MC.push(()=>{const o=MED.on;if(R0._o===o)return;R0._o=o;R0.style.display=o?'':'none';R1.style.display=o?'none':'';R1.nextSibling.firstChild.style.display=o?'none':''});
const API={A2,JD,POOL,PBN,D,MED,V,VL,setR,setL,setG,medir,recoger,vaciar,caudal,wSync,PR,PRG,GOT};
