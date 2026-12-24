/* ================= estado y física ================= */
// El portapesas tira del carrito con a = (m1 g − rozamiento)/(m1 + m2 + polea) hasta que toca el suelo; después, el carrito sigue con velocidad constante hasta el tope. Son las mismas cuentas de la versión anterior, con sus números al azar en el mismo orden
const GR=9.80,GMIN=50,GMAX=90,G0=20,LAB={c:COD.c||''},SESV=1,LENTO=.2,PM_={m1:HP.mp1+HP.mh,m2:HP.m2,mp:.002,Ds:.800,Dt:mm(TPN.x-TBO-XC-NEW.Lc-TBO)},AC0=(PM_.m1*GR-HP.fric)/(PM_.m1+PM_.m2+PM_.mp),gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
function lanza(sc){const L={s:sc/100};L.fail=Math.random()<.045;L.a=AC0*(1+.002*gauss())*(L.fail?.93:1);L.tau=Math.max(.006,.018+.003*gauss());L.tf=L.tau+Math.sqrt(2*PM_.Ds/L.a);L.vf=L.a*(L.tf-L.tau);L.tb=L.tf+(PM_.Dt-PM_.Ds)/L.vf;L.tl=enT(L,L.s-HP.ds/2);L.tr=enT(L,L.s+HP.ds/2);
 // el cronómetro cuenta milésimas: la fase de su reloj respecto a cada corte es cualquiera
 const f1=Math.random(),f2=Math.random();L.c1=Math.floor(L.tl*1000+f1)/1000;L.c2=Math.max(0,(Math.floor(L.tr*1000+f2)-Math.floor(L.tl*1000+f2))/1000);return L}
const enT=(L,d)=>d<=PM_.Ds?L.tau+Math.sqrt(2*Math.max(d,0)/L.a):L.tf+(d-PM_.Ds)/L.vf,enD=(L,t)=>t<=L.tau?0:t<L.tf?.5*L.a*(t-L.tau)**2:t<L.tb?PM_.Ds+L.vf*(t-L.tf):PM_.Dt;
// p: parte (0, espacio; 1, velocidad); g: marca de la regla en la que está la puerta (cm); l: cámara lenta
const initState=()=>({p:0,g:50,l:0});let S=initState();
// f: 0, el carrito, sujeto; 1, corre; 2, ha llegado al tope; 3, vuelve. g: por dónde va la puerta (sigue al deslizador); d: lo que ha avanzado el carrito (m); t: tiempo desde que se suelta; L: el lanzamiento; pn: pasador (1, retirado); w: lo que queda de espera; x3, x4: lo que marcan las dos ventanas; hf: el hilo se ha salido de la polea; gi: giro de la polea
const D={f:0,g:50,d:0,v:0,t:0,L:null,pn:0,w:0,u:0,d0:0,x3:0,x4:0,hf:0,gi:0,vg:0};
const libre=()=>D.f===0,quieto=()=>D.f===0&&D.g===S.g&&D.pn===0,TVU=.9;
function paso(dt){if(dt<=0)return true;let mv=false;D.vg=0;const h=Math.min(dt,.05),d0=D.d;
 if(D.g!==S.g){const d=S.g-D.g,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.06,Math.min(150*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.g=Math.abs(d)<=.06?S.g:D.g+q;D.vg=q/dt;mv=true}
 {const go=D.f===1||D.f===2?1:D.f===3&&D.u<.96?1:0;if(D.pn!==go){D.pn=go?Math.min(1,D.pn+dt/.05):Math.max(0,D.pn-dt/.09);mv=true}}
 if(D.f===1){D.t+=h*(S.l?LENTO:1);const L=D.L;D.d=enD(L,D.t);D.x3=D.t<L.tl?D.t:L.c1;D.x4=D.t>=L.tr?L.c2:D.t>=L.tl?D.t-L.tl:0;if(L.fail&&D.t>L.tau+.15)D.hf=1;if(D.t>=L.tb+.12){D.f=2;D.w=1}mv=true}
 else if(D.f===2){D.w-=dt;if(D.w<=0){D.f=3;D.u=0;D.d0=D.d}mv=true}
 else if(D.f===3){D.u=Math.min(1,D.u+dt/TVU);D.d=D.d0*(1+Math.cos(Math.PI*D.u))/2;if(D.u>=1){D.f=0;D.d=0;D.hf=0;D.L=null;mcSync()}mv=true}
 D.v=(D.d-d0)/dt;
 // el calibre se cierra solo sobre la pantalla al abrir su ventana
 if(MED.on&&CQ<1){CQ=Math.min(1,CQ+dt/.75);calUb();mv=true}
 wSync();return mv}
/* ================= todo en su sitio ================= */
const Q1=V3(),Q2=V3(),fmT=t=>(Math.floor(Math.min(t,9.999)*1000+1e-9)/1000).toFixed(3);
function wSync(){HILOS.pon();CAR.position.x=mm(XC)+D.d;DIS.p.position.y=.0085*D.pn;EMB.g.position.copy(EMB.o||(EMB.o=EMB.g.position.clone())).addScaledVector(EMB.d||(EMB.d=V3(0,1,0).applyQuaternion(EMB.g.quaternion)),-.0080*(D.f===1||D.f===2?1:0));
 const x=mm(10*D.g);if(PUE._x!==x){PUE._x=x;PUE.position.x=x;cables();COT._k=''}
 {const k=S.p+(D.f?'c':'r');if(COT._k!==k){COT._k=k;cota()}}
 hilo();sombra();CRN.DD[2].set(fmT(D.x3));CRN.DD[3].set(fmT(D.x4));AVI.visible=!!D.hf;haz();if(AUGON)augStep()}
// el hilo: tramo del carrito a la polea, el que cuelga y, cuando el portapesas ya está en el suelo, lo que sobra, que cae a su lado
const tanP=p=>{const xe=mm(PLN.xe),ye=mm(PLN.ye),dx=xe-p.x,dy=p.y-ye,l=Math.hypot(dx,dy),a=Math.atan2(dy,-dx)-Math.acos(Math.min(1,RGA_/l));return Q2.set(xe+RGA_*Math.cos(a),ye+RGA_*Math.sin(a),0)};
// del carrito a donde vaya: si la recta pasa por debajo del canto de la tapa, se dobla en él. fin(p) da el otro extremo visto desde p
const QE=V3(),tira1=fin=>{const T=fin(Q1);QE.set(CAR.position.x+mm(NEW.Lc-.7),mm(NEW.yc+40.6)+HRN+.00003,0);const k=(QE.x-Q1.x)/(T.x-Q1.x),z=Q1.z+(T.z-Q1.z)*k,o=Q1.y+(T.y-Q1.y)*k<QE.y;QE.z=z;HL5.m.visible=o;if(o){HL1.pon(Q1,QE);HL5.pon(QE,fin(QE))}else HL1.pon(Q1,T)};
function hilo(){const xe=mm(PLN.xe),ye=mm(PLN.ye),y=YP0-Math.min(D.d,PM_.Ds),so=Math.max(0,D.d-PM_.Ds),yg=y+mm(HPN);Q1.set(CAR.position.x+mm(NEW.xf)+.0021,mm(NEW.yh),0);RUE.g.rotation.z=-(D.hf?(D.gi):(D.gi=D.d/RGA_));HL3.m.visible=HL4.m.visible=!!D.hf;HAR.visible=!D.hf;
 if(!D.hf){tira1(tanP);Q1.set(xe+RGA_,ye,0);MAS.position.set(xe+RGA_,y,0)}
 else{const z=.0072;tira1(()=>Q2.set(mm(TPN.x+20.6),mm(NEW.yl+TPN.h)+.0005,z));Q1.set(xe+.00096,ye+.00087,z);HL3.pon(Q2,Q1);Q2.set(mm(PLN.xe+UBO.t/2)+.0003,mm(yUP+27)+.0004,z);HL4.pon(Q1,Q2);Q1.copy(Q2);MAS.position.set(Q2.x,y,z)}
 Q2.set(MAS.position.x,yg+(so>.002?.030:0),MAS.position.z);HL2.pon(Q1,Q2);HLZ.B.g.visible=so>.002;
 if(so>.002){const m=MAS.position,h=Math.min(so/2,.094),r=Math.max(0,so-.188)/(2*Math.PI),P=(a,b,c)=>[X0M+m.x+a,b,m.z+c],p=[P(0,yg+.030,0),P(.0014,yg+.022,.002),P(.0075,yg+.006,.006),P(.0190,yg-h*.45,.015),P(.0200,yg-h*.85,.018)];if(r>.002)for(let i=0;i<=10;i++){const a=i/10*2*Math.PI;p.push(P(.0210+r*Math.sin(a),yg-h,.018+r*(1-Math.cos(a))))}else p.push(P(.0170,yg-h,.017));p.push(P(.0110,yg-h*.80,.013),P(.0060,yg-h*.35,.007),P(.0012,yg-.004,.001),P(0,yg,0));HLZ.pon(p,{s:.0015})}}
// la sombra que deja en el suelo al acercarse a él
const SMB=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0},r:{value:1}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p;uniform float k,r;void main(){float d=length(p),a=k*(1.-smoothstep(.0135-r*.5,.0150+r,d));gl_FragColor=vec4(.02,.022,.026,a);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),m);q.rotation.x=-Math.PI/2;q.position.y=YSU+.0012;q.raycast=()=>{};q.userData.noFit=true;q.renderOrder=-1;MO.add(q);RF.hide.push(q);return q})();
const sombra=()=>{const m=MAS.position,h=Math.max(0,m.y-YSU);SMB.position.x=m.x;SMB.position.z=m.z;SMB.visible=h<.12;SMB.material.uniforms.k.value=.60*Math.exp(-h*26);SMB.material.uniforms.r.value=.004+h*.5};
const sig=()=>{mcSync();wSync();invalidate()};
function setG(v){v=cl(v,GMIN,GMAX);if(v===S.g||!libre())return;S.g=v;sig()}
function soltar(){if(!libre()||D.g!==S.g&&Math.abs(D.g-S.g)>.5)return;D.g=S.g;D.L=lanza(S.g-G0);D.f=1;D.t=0;D.x3=D.x4=0;D.hf=0;USO.ev('soltar');sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
function setP(i){if(i===S.p||!libre())return;S.p=i;USO.ev('parte-'+(i+1));sig()}
function applyState(){Object.assign(D,{f:0,g:S.g,d:0,v:0,t:0,L:null,pn:0,w:0,u:0,x3:0,x4:0,hf:0,gi:0});PUE._x=null;wSync();invalidate()}
function reinicio(){const p=S.p;S=initState();S.p=p;applyState();mcSync()}
// los enlaces de la lista de prácticas abren cada parte: #parte1 y #parte2
const parteH=()=>{const m=/^#parte([12])$/.exec(location.hash);return m?+m[1]-1:-1};
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const h=parteH();S={p:h<0?Math.round(f('p',0,1,0)):h,g:f('g',GMIN,GMAX,50),l:Math.round(f('l',0,1,0))}}
// la barra espaciadora también suelta
addEventListener('keydown',e=>{if(e.key!==' '||e.target.closest&&e.target.closest('input,button,textarea,a')||WIN)return;e.preventDefault();soltar()});

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.15,.46],T:[.92,.52],P:[.12,.44]};
function layout(){box.classList.toggle('alto',TALL);wSync()}
const cerca=(x,y,z,d,a,e)=>()=>[MO.localToWorld(V3(mm(x),mm(y),mm(z))),d,a,e];
const KEYS={pue:{grab(h){if(!libre())return null;const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const x0=p.x,g0=S.g;return {move(){const q=planePt(n,h.point);if(q)setG(g0+(q.x-x0)*100)}}},dbl:()=>[PUE.localToWorld(V3(0,.118,-.072)),.36,-.42,.42]},car:{tap:soltar,dbl:()=>[CAR.localToWorld(V3(.065,.030,0)),.46,-.30,.48]},dis:{tap:soltar,dbl:()=>[DIS.g.getWorldPosition(V3()).add(V3(0,-.012,0)),.38,-.46,.30]},cro:{dbl:()=>[TMG.localToWorld(V3(0,.066,.060)),.44,TMG.rotation.y,.30]},pol:{dbl:cerca(1512,112,0,.34,.62,.36)},mas:{dbl:()=>[MAS.localToWorld(V3(0,.05,0)),.34,.30,.14]},reg:{dbl:()=>[MO.localToWorld(V3(mm(10*D.g),mm(NEW.yr),-.040)),.30,0,.85]},cal:{tap(){if(S.p&&libre())MED.show()},dbl:false}};
tag(PB,'pue');tag(CB,'car');tag(ATD,'car');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(DIS.C,'dis');tag(EMB.P,'dis');tag(CRN.B,'cro');for(const q of CRN.VM)q.userData.k='cro';tag(UPO,'pol');tag(RUE.B,'pol');tag(MB,'mas');tag(REG,'reg');
const HLG={pue:[PB]};
// el encuadre es el mismo con cualquier posición de la puerta; en el ordenador cuenta con el portapesas en el suelo, y en el móvil, con el principio de su caída
for(const g of[PUE,CAR,MAS,CAL_T,...LPU.map(o=>o.c.B.g),HLZ.B.g])g.userData.noFit=true;
DESK.more=()=>{const o=[],q=(x,y,z)=>o.push(MO.localToWorld(V3(mm(x),y,mm(z))));for(const z of[-14,14])q(1550,TALL?-.26:PM()?-.30:YSU,z);return o};

// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.userData.noFis=true;q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q},plano=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:lin(c),toneMapped:false,depthTest:false,transparent:true},o));
/* ================= la cota de s y, en la segunda parte, la de la pantalla ================= */
// s va del centro de la pantalla en reposo a la puerta
const COT=new THREE.Group();COT.userData.noFit=COT.userData.noFis=true;MO.add(COT);RF.hide.push(COT);
// La letra mide siempre lo mismo en la pantalla y las líneas nunca menos de un píxel
const letra=(t,h,c)=>{const k=220,cv=document.createElement('canvas');cv.width=Math.round(k*(t.length>1?1.35:.8));cv.height=k;const x=cv.getContext('2d'),T=new THREE.CanvasTexture(cv),pin=()=>{x.clearRect(0,0,cv.width,cv.height);x.textBaseline='alphabetic';x.lineJoin='round';const F=t.length>1?[['Δ','400 '+k*.66+'px KaTeX_Main, Georgia, serif'],['s','italic 400 '+k*.80+'px KaTeX_Math, Georgia, serif']]:[['s','italic 400 '+k*1.0+'px KaTeX_Math, Georgia, serif']];let w=0;for(const f of F){x.font=f[1];w+=x.measureText(f[0]).width}let X=(cv.width-w)/2;for(const f of F){x.font=f[1];x.fillStyle=c;x.fillText(f[0],X,k*.70);X+=x.measureText(f[0]).width}T.needsUpdate=true};T.encoding=THREE.sRGBEncoding;T.minFilter=THREE.LinearMipMapLinearFilter;pin();FONTS.push(pin);if(document.fonts&&document.fonts.load)Promise.all(['italic 40px KaTeX_Math','40px KaTeX_Main'].map(f=>document.fonts.load(f))).then(()=>{pin();invalidate()}).catch(()=>{});const q=new THREE.Sprite(new THREE.SpriteMaterial({map:T,depthTest:false,transparent:true,toneMapped:false,sizeAttenuation:false}));q.scale.set(h*cv.width/cv.height,h,1);q.center.set(.5,.10);q.renderOrder=16;q.raycast=()=>{};return q};
const fina=c=>{const m=plano(c),u={uPxH:{value:.001}};HILOS.push(u);m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='uniform float uPxH;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);{float q=1.35*uPxH*-mvPosition.z;vec3 n=normalize(normalMatrix*normal);mvPosition.xyz+=n*q;}gl_Position=projectionMatrix*mvPosition;')};return m};
const acota=(par,c)=>{const g=new THREE.Group();par.add(g);const ci=new THREE.CylinderGeometry(1,1,1,8,1,true).rotateZ(-Math.PI/2).translate(.5,0,0),ve=new THREE.CylinderGeometry(1,1,1,8,1,true).translate(0,.5,0),co=new THREE.ConeGeometry(1,1,16,1).translate(0,-.5,0).rotateZ(-Math.PI/2),m=fina(c),p=plano(c);return {g,l:capa(g,ci,m,14),a:capa(g,co,p,14),b:capa(g,co,p,14),e:capa(g,ve,m,13),f:capa(g,ve,m,13)}};
const pcota=(o,x0,x1,y,z,ya,yb,h)=>{const r=1e-5;o.g.position.set(mm(x0),mm(y),mm(z));const w=mm(x1-x0);o.l.position.x=h*.9;o.l.scale.set(Math.max(1e-6,w-1.8*h),r,r);o.a.position.x=w;o.a.scale.set(h,h*.22,h*.22);o.b.position.x=0;o.b.scale.set(-h,h*.22,h*.22);o.e.position.set(0,mm(ya-y),0);o.e.scale.set(r,mm(y-ya+4),r);o.f.position.set(w,mm(yb-y),0);o.f.scale.set(r,mm(y-yb+4),r)};
const AZC=dk()?'#6fb0f5':'#1f5fae',CS=acota(COT,AZC),CD_=acota(COT,AZC),LS=letra('s',.029,AZC),LD=letra('Δs',.029,AZC);LD.center.set(.06,.42);COT.add(LS,LD);
function cota(){const g=10*D.g,on=S.p===1&&D.f===0,y=206;pcota(CS,200,g,y,-74,NEW.yf+2,PHN.yb+UBO.h+2,.0125);LS.position.set(mm((200+g)/2),mm(y)+.004,mm(-74));CD_.g.visible=LD.visible=on;if(on){const w=DSP/2;pcota(CD_,200-w,200+w,NEW.yf+34,-96,NEW.yf+1,NEW.yf+1,.0100);LD.position.set(.200+mm(w)+.012,mm(NEW.yf+34),-.096)}}

/* ================= el haz de la puerta (vista añadida: en el laboratorio no se ve) ================= */
// Cuando la pantalla lo corta, no llega al brazo de arriba
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const YHZ=mm(PHN.yb+UBO.a),HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.set(0,YHZ,mm(PHN.zh));return [a,b]})();
const corta=()=>Math.abs(CAR.position.x+mm(NEW.xf)-PUE.position.x)<HP.ds/2;
function haz(){const l=corta()?mm(NEW.yf-.6)-YHZ:mm(UBO.g-1.4);HZ[0].scale.set(.00045,l,.00045);HZ[1].scale.set(.0014,l,.0014)}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Negro, el peso del portapesas; naranja, la tensión del hilo, que tira igual del carrito que del portapesas: m1 (g − a), algo menos que el peso mientras acelera; azul, la velocidad del carrito
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG,HAZ);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),bl=plano('#ffffff');return c=>{const mt=plano(c),g=new THREE.Group(),a=capa(g,sh,mt,12),b=capa(g,hd,mt,12),e=capa(g,sh,bl,11),f=capa(g,hd,bl,11);AG.add(g);return {g,a,b,e,f}}})();
const setArr=(o,p,d,q,hm)=>{const l=d.length();o.g.visible=l>.006;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(q,l-h,q);o.b.position.y=l-h;o.b.scale.set(q*3,h,q*3);const w=.0011;o.e.scale.set(q+w,l-h,q+w);o.f.position.y=l-h-w;o.f.scale.set(q*3+w*1.6,h+w*3.4,q*3+w*1.6)};
const A_P=mkA('#1c2733'),A_T=mkA('#f0781c'),A_C=mkA('#f0781c'),A_V=mkA('#2a66b8');
// el hilo tira mientras el portapesas no está en el suelo
const tira=()=>D.f===0?1:D.f===1&&D.d<PM_.Ds?1-(D.t>D.L.tau?D.L.a:0)/GR:0;
function augStep(){const k=.130,q=.0024,h=.022,T=tira(),m=MAS.position,c=CAR.position;setArr(A_P,V3(m.x,m.y+.003,m.z),V3(0,-k,0),q,h);setArr(A_T,V3(m.x,m.y+mm(HPN),m.z),V3(0,k*T,0),q,h);setArr(A_C,V3(c.x+mm(NEW.xf),mm(NEW.yh),0),V3(k*T,0,0),q,h);setArr(A_V,V3(c.x+mm(NEW.xf),mm(NEW.yh)+.092,0),V3(D.f===1?D.v/(S.l?LENTO:1)*.20:0,0,0),q,h)}
function augSync(on){AG.visible=HAZ.visible=on;if(on)augStep()}
// aviso de que el hilo se ha salido de la polea: la rueda se ve en ámbar, como antes
const AVI=new THREE.Group();AVI.visible=false;AVI.userData.noFit=AVI.userData.noFis=true;RUE.g.add(AVI);RF.hide.push(AVI);capa(AVI,new THREE.TorusGeometry(mm(PLN.R)+.0022,.0022,12,48),plano('#f59a1c'),13);capa(AVI,new THREE.CircleGeometry(mm(PLN.R),40),plano('#f59a1c',{opacity:.55,side:THREE.DoubleSide}),13);

/* ================= la regla, en la puerta, y las dos ventanas del cronómetro que miden, a la izquierda ================= */
const UPY=V3(0,1,0),FCL=new THREE.Color('#d9d8d2'),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// desde arriba, sobre la regla, a la altura de la puerta; la raya roja marca su centro. Lo que pasa por encima no se dibuja
const RZ1=rz('La regla del carril, a la altura de la puerta','r1'),PIN=mkPin('pinL','','La regla en la puerta y las dos lecturas del cronómetro',{cls:'lect fix',draw(br){const c=MO.localToWorld(V3(mm(10*D.g),mm(NEW.yr),mm(-41.7))),o=[COT,AG,HAZ].map(g=>[g,g.visible]);for(const [g] of o)g.visible=false;drawOrtho(rectIn(RZ1,br,2),c,V3(0,-1,0),V3(0,0,-1),.0520,{near:.0022,far:.010,bg:FCL,e:['x',MO.localToWorld(V3(0,0,0))]});for(const [g,v] of o)g.visible=v}});
{const r=document.createElement('i');r.className='raya';RZ1.appendChild(r)}
const F1=fig('Regla en la puerta (cm)',RZ1,'f1'),F2=document.createElement('div');F2.className='dos';F2.append(fig('<i>t</i> (s)',CRN.DD[2].dom(),'f2'),fig('Δ<i>t</i> (s)',CRN.DD[3].dom(),'f3'));PIN.el.append(F1,F2);

/* ================= ventana de medida: la anchura de la pantalla, con el calibre ================= */
// Desde arriba: las patas del calibre abrazan la pantalla por sus dos lados. El carrito se lleva aparte para dibujarla
const CAL_d=new THREE.Group(),FIL=Math.round(HP.ds*20000)/20,MWD=MX(0,2.2,0),MW_=new THREE.Matrix4(),YPN=2.2+mm(NEW.yf-NEW.yc),ZCA=-106;SC.add(CAL_d);CAL_d.rotation.x=-Math.PI/2;let CQ=0;
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);const q=on?FIL+16*(1-ease(CQ)):14;D.q=q;calSet(q);CAL_d.position.set(mm(NEW.xf-FIL/2),YPN-.0015,mm(ZCA))}
// cx, cy: desde el centro de la pantalla y el canto de detrás de la regla del calibre, en milímetros
const mv=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(NEW.xf+cx),YPN,mm(ZCA-cy)),V3(0,-1,0),V3(0,0,-1),mm(sx),{near:.130,far:.16});
var MED=ventana({title:'La anchura Δs de la pantalla, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, visto desde arriba, con la pantalla del carrito entre sus patas"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){CQ=0;calUb();V.home();USO.ev('calibre');sig()},close(){calUb();wSync()},resize(){V.clamp()},
 draw(br){const o=[COT,AG,HAZ].map(g=>[g,g.visible]);for(const [g] of o)g.visible=false;CALU.uFr.value=1;CAR.updateMatrixWorld(true);CAR.matrixAutoUpdate=false;MW_.copy(CAR.matrix);CAR.matrix.copy(MO.matrixWorld).invert().multiply(MWD);CAR.updateMatrixWorld(true);CAL_d.updateMatrixWorld(true);
  const g=V.geo(),vz=$('.cw .vnz'),q0=nzRect(vz.clientWidth||1,vz.clientHeight||1,D.q),X=-FIL/2+q0.x,Y=q0.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*q0.sx,Y-(vz._py||0)*q0.sy,q0.sx/z);const [a,b]=V.px(X-q0.sx/2,Y+q0.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(q0.sx*g.k).toFixed(1)+'px;height:'+(q0.sy*g.k).toFixed(1)+'px';
  CAR.matrix.copy(MW_);CAR.matrixAutoUpdate=true;CAR.updateMatrixWorld(true);CALU.uFr.value=0;for(const [g,v] of o)g.visible=v}});
const V=visor($('.cw .zi'),{w:200,h:150,cx:9,cy:-46,lim:[-110,130,-170,60],zm:16});
zoomable($('.cw .vnz'),invalidate);calUb();

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',fg_=v=>(v*1000).toFixed(1).replace('.',',')+' ± 0,1 g';
const FSL=mcSl(()=>({l:()=>'<span>Puerta</span>',n:'Posición de la puerta',a:GMIN,b:GMAX,s:.01,f:.1,g:()=>S.g,w:setG,hl:'pue'}));MC.push(()=>{const b=!libre()||MED.on;if(FSL._b!==b){FSL._b=b;for(const q of FSL.querySelectorAll('input,button'))q.disabled=b;FSL.classList.toggle('off',b)}});
const FAC=mcActs([{go:true,h:()=>'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar,off:()=>!libre()||MED.on},{h:()=>'<span>0,2×</span>',on:lenta,act:()=>S.l,off:()=>MED.on},{h:()=>MED.on?IB+'<span>Volver</span>':'<span>Medir Δ<i>s</i></span>',on:()=>MED.on?MED.hide():MED.show(),off:()=>!libre()}]);FAC.children[1].classList.add('len');FAC.children[2].classList.add('med');{const b=FAC.children[1].querySelector('button');b.title='Cámara lenta: el carrito va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real'}
MC.push(()=>{FAC.children[2].style.display=S.p?'':'none'});
// los datos que no se miden
const FDA=mcRow('datn');for(const [t,v] of[['<i>m</i><sub>1</sub>: <span>pesas</span>',HP.mp1],['<i>m</i><sub>1</sub>: <span>portapesas</span>',HP.mh],['<i>m</i><sub>2</sub>: <span>carrito</span>',HP.m2]]){const d=document.createElement('div');d.className='mdat';d.innerHTML='<span>'+t+'</span><b>'+fg_(v)+'</b>';FDA.appendChild(d)}
{const T=partes([['Parte I: espacio y tiempo','Espacio'],['Parte II: velocidad y tiempo','Velocidad']],()=>S.p,setP);MC.push(()=>{const b=!libre();if(T._b!==b){T._b=b;for(const q of T.querySelectorAll('button'))q.disabled=b}})}
{const f=()=>{const h=parteH();if(h>=0)setP(h)};f();addEventListener('hashchange',f)}cota();
limpio();
const API={VW,fitDesk,TPN,TBO,MF,MQ,lin,HP,D,NEW,PM_,AC0,GR,XC,CAR,CB,PUE,PB,RUE,UPO,MAS,MB,DIS,EMB,SOP,RAI,REG,TMG,CRN,CTB,LPU,HL1,HL2,HL3,HL4,HL5,HLZ,HAR,COT,HAZ,AG,A_P,A_T,A_C,A_V,AVI,MED,V,FIL,CAL_T,setG,setP,soltar,lenta,lanza,enD,enT,wSync,applyState,quieto,cables,rutaP,CLP,CLT,clt,cota,larg};
LNG.mas({'Montaje en 3D: un carril de aluminio de metro y medio con una regla, por el que rueda un carrito. Un hilo lo une, por encima de una polea, a un portapesas que cuelga fuera de la mesa. Un disparador de cable sujeta el carrito; una pantalla negra que lleva detrás corta el haz de una puerta fotoeléctrica en forma de horquilla, que se corre a lo largo del carril. Un cronómetro digital de cuatro ventanas, con cifras rojas, mide el tiempo hasta el corte y lo que dura':'3D setup: an aluminium track a metre and a half long with a ruler, along which a cart rolls. A thread joins it, over a pulley, to a weight hanger that hangs off the table. A cable release holds the cart; a black flag at its back cuts the beam of a fork-type light gate, which slides along the track. A digital timer with four windows and red digits measures the time until the beam is cut and how long it lasts','Leyes de Newton':'Newton’s laws','haz y fuerzas':'beam and forces','Parte I: espacio y tiempo':'Part I: distance and time','Parte II: velocidad y tiempo':'Part II: velocity and time','Espacio':'Distance','Velocidad':'Velocity','Puerta':'Gate','Soltar':'Release','0,2×':'0.2×','Medir Δ':'Measure Δ','Volver':'Back','pesas':'weights','portapesas':'hanger','carrito':'cart','Regla en la puerta (cm)':'Ruler at the gate (cm)','La anchura Δs de la pantalla, con el calibre':'The width Δs of the flag, with the caliper','Posición de la puerta':'Position of the gate','Bajar: Posición de la puerta':'Down: Position of the gate','Subir: Posición de la puerta':'Up: Position of the gate','La regla en la puerta y las dos lecturas del cronómetro':'The ruler at the gate and the two timer readings','La regla del carril, a la altura de la puerta':'The track ruler, at the gate','El calibre, visto desde arriba, con la pantalla del carrito entre sus patas':'The caliper, seen from above, with the cart’s flag between its jaws','Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada':'Close-up of the caliper’s vernier: the part framed in red, enlarged','Cámara lenta: el carrito va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real':'Slow motion: the cart moves at one fifth of the speed and the timer still measures the real time'});LNG.ini();USO.ini('newton');
