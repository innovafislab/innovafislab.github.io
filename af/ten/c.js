
/* ================= estado y física ================= */
const SM=.0045,KB=.0174,HMX=ZA+.0062,FMX=10.5; // lo que sube la película antes de romperse (m); rigidez del brazo (N/m, muy pequeña); nivel del agua con la jeringuilla vacía; última raya de la escala (mN)
// tensión superficial del agua (N/m) con la temperatura (°C)
const sigA=T=>{const q=1-(T+273.15)/647.096;return .2358*Math.pow(q,1.256)*(1-.625*q)};
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetro del anillo (mm), temperatura del laboratorio, cuánto baja la tensión el agua del grifo y cuánto pesa de más la película
function newLab(){return {D:19.65+(rnd()-.5)*.10,T0:20+rnd()*3,a:.985+rnd()*.015,b:1.025+rnd()*.03}}
let LAB=newLab();const SESV=2;
const TPX=95,FM=T=>2*Math.PI*LAB.D/1000*sigA(T)*LAB.a*LAB.b*1000; // fuerza a la que se rompe la película (mN)
// al abrir: el anillo toca el agua y la película ya está algo estirada, con la aguja en el centro de la zona blanca
const V00=42,F00=6.2,initState=()=>({V:V00,F:F00,P:0,T:LAB.T0,q:26,w:1,h:1,g:0,n:.35}); // agua que hay en la jeringuilla (mL), rueda (mN), placa (°C; 0, apagada), temperatura del agua, abertura del calibre (mm), 1 si el anillo está unido al agua; interruptores de la calefacción (h) y del agitador (g) y mando del agitador (n, de 0 a 1)
let S=initState();const D={V:V00,y:0,v:0,s:0,t:0,rip:0,col:0,br:1,Fs:0,H:0,ang:0,sa:.6,sw:0,rm:0}; // sa, sw: el imán, su ángulo y sus vueltas por segundo; rm: lo que se hunde el agua por el centro cuando gira (m)
const niv=V=>HMX-V*1e-6/VAC,gS=u=>1-(1-u)*(1-u); // cómo crece la fuerza de la película al estirarla
const nueR=()=>1+(rnd()-.5)*.016;D.br=nueR();
function paso(dt){if(dt<=0)return true;const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;let mv=false;const H0=D.H;
 // temperatura: la placa calienta más deprisa de lo que el agua se enfría sola
 {const w=S.g?.6+5*S.n:0,u=D.sw/5.6;if(D.sw!==w)D.sw=Math.abs(w-D.sw)<.01?w:D.sw+(w-D.sw)*(1-Math.exp(-dt/.45));if(D.sw){D.sa=(D.sa+2*Math.PI*D.sw*dt)%(2*Math.PI);mv=true}const r=.0016*u*u;D.rm=Math.abs(r-D.rm)<1e-6?r:D.rm+(r-D.rm)*(1-Math.exp(-dt/1.1));if(D.rm!==r)mv=true}
 {const o=S.h&&S.P>LAB.T0?S.P:LAB.T0,d=o-S.T;if(Math.abs(d)>.004){const k=(D.sw>.3?1.35:1)*(d>0?Math.min(2.2,.10+d*.45):-Math.min(1.1,.05-d*.05));S.T+=Math.abs(k*dt)>Math.abs(d)?d:k*dt;mv=true}}
 for(let i=0;i<n;i++){const dV=cl(S.V-D.V,-14*h,14*h);if(dV){D.V+=dV;mv=true}const H=niv(D.V)-.44*D.rm,q=Math.min(1,D.sw/5.6),Fm=FM(S.T)*D.br*(1-.25*q);D.H=H;const yf=cl(S.F/1000/KB,-YMX,YMX);let ye=yf;
  if(!S.w&&ZA+D.y<=H){S.w=1;D.br=nueR()}
  if(S.w){if(ZA+yf>H){// tirante: la película se estira hasta equilibrar la rueda
    let a=0,b=SM;const N=s=>S.F/1000-Fm/1000*gS(s/SM)-KB*(H+s-ZA);if(N(SM)>0||H+SM<ZA-YMX)ye=9;else{for(let k=0;k<18;k++){const c=(a+b)/2;if(N(c)>0)a=c;else b=c}ye=Math.max(-YMX,H+a-ZA)}
    if(ye===9){S.w=0;D.col=1;D.cs=Math.max(0,D.s);D.rip=1;D.v+=.25;ye=yf}}}
  if(q)ye+=(S.w?1:.25)*q*(1.3e-4*Math.sin((D.t+i*h)*11.9)+1.0e-4*Math.sin((D.t+i*h)*19.5+1));const om=S.w?26:20,z=S.w?1.0:.32;D.v+=(-om*om*(D.y-ye)-2*z*om*D.v)*h;D.y+=D.v*h;if(D.y>YMX){D.y=YMX;D.v*=-.25}if(D.y<-YMX){D.y=-YMX;D.v*=-.25}D.s=S.w?Math.max(0,ZA+D.y-H):0;D.Fs=S.w?Fm*gS(cl(D.s/SM,0,1)):0}
 if(D.col>0){D.col=Math.max(0,D.col-dt/.11);mv=true}if(D.rip>.01){D.rip*=Math.exp(-dt*2.1);mv=true}else D.rip=0;if(Math.abs(D.v)>1.5e-5)mv=true;D.t+=dt;wSync();return mv}
const P3=V3(),TPT=()=>V3(0,CY+D.y-.0024,0);
function wSync(){const t=D.t%1000,za=ZA+D.y;BRZ.rotation.z=Math.asin(-D.y/CX);RUE.rotation.z=-S.F*GRA;ANL.position.y=za;const nu=V3(0,za+HAN+YNU,0);for(let i=0;i<3;i++){const a=i*2.094+.5;pon(HLS[i],V3(RAN*Math.cos(a),za+HAN-.0004,RAN*Math.sin(a)),nu)}pon(HLS[3],nu,TPT());
 AGU.u.uHl.value=D.H+.44*D.rm;AGU.u.uBa.value.set(Math.cos(D.sa),-Math.sin(D.sa),D.rm,0);TEC[0].pon(S.h);TEC[1].pon(S.g);MGN.rotation.z=-(-135+270*S.n)*DEG;uOc.value[2].set(0,0,LAB.D/2000+.00028,za+HAN);uOl.value[2]=za;AGU.u.uRp.value.set(.0009*D.rip,t*30,0,0);const s=S.w?D.s:(D.cs||0)*D.col*D.col;FIL.visible=s>.00025;FIL.u.uF.value.set(D.H-.00015,s+.00015,LAB.D/2000,.0011+.0006*Math.min(1,s/SM));if(!S.w)FIL.u.uF.value.w=.0011;
 const x=-D.V*1e-6/JAR;EMB.position.x=x-.0004;JAG.visible=D.V>.15;JAG.scale.x=Math.max(1e-4,-x);TER.set(S.T);PKN.rotation.z=-(-135+270*S.P/PMT)*Math.PI/180;LED.material.color.copy(lin(S.h&&S.P>0?'#ff5a3a':'#3a1512'));if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function setV(v){v=cl(v,0,VMX);if(v===S.V)return;S.V=v;sig()}
function setF(v){v=cl(Math.round(v*100)/100,0,FMX);if(v===S.F)return;S.F=v;sig()}
function setP(v){v=v<20?0:cl(v,20,TPX);if(v===S.P)return;S.P=v;sig()}
function sw(k){S[k]=S[k]?0:1;sig()}
function setN(v){v=cl(v,0,1);if(v===S.n)return;S.n=v;sig()}
function applyState(){D.V=S.V;D.H=niv(S.V);D.y=0;D.v=0;D.col=0;D.rip=0;D.t=0;ANL.scale.set(LAB.D/19.65,1,LAB.D/19.65);AN2.scale.set(LAB.D/19.65,LAB.D/19.65,1);D.sw=S.g?.6+5*S.n:0;for(let i=0;i<150;i++){const T=S.T;paso(.01);S.T=T}calUb();wSync();invalidate()}
function reinicio(){S=initState();D.br=nueR();applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.D>19.5&&x.D<19.8&&x.T0>=18&&x.T0<=25&&x.a>.97&&x.a<=1&&x.b>1&&x.b<1.07))return;LAB={D:+x.D,T0:+x.T0,a:+x.a,b:+x.b};S={V:f('V',0,VMX,V00),F:f('F',0,FMX,F00),P:f('P',0,TPX),T:f('T',15,100,LAB.T0),q:f('q',LAB.D,40),w:s.w?1:0,h:s.h?1:0,g:s.g?1:0,n:f('n',0,1,.35)};if(S.P&&S.P<20)S.P=0}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.10,.20],T:[.02,.24],P:[.10,.17]};
function layout(){}
// la rueda se gira arrastrando alrededor de su centro; un toque en la escala lleva la aguja a esa raya
const angD=()=>{const p=planePt(V3(0,0,1),V3(CX,CY,ZDF));return p?Math.atan2(p.x-CX,p.y-CY):0};
let RAF=0;const irF=v=>{const a=S.F,t0=performance.now(),d=220+90*Math.abs(v-a);cancelAnimationFrame(RAF);const g=()=>{const u=Math.min(1,(performance.now()-t0)/d);setF(a+(v-a)*ease(u));if(u<1)RAF=requestAnimationFrame(g)};g()};
const giro=()=>{let a0=angD(),f0=S.F;return {move(){const a=angD();let d=a-a0;d=Math.atan2(Math.sin(d),Math.cos(d));a0=a;f0=cl(f0+d/GRA,-.6,FMX+.6);setF(f0)}}};
const KEYS={rue:{grab:giro,dbl:()=>[V3(CX,CY,ZDF),.30,0,.04]},
 dia:{grab(h){const p=h.point,r=Math.hypot(p.x-CX,p.y-CY);if(p.z<ZDI||r<.030)return giro();const s=giro();let m=false;return {move(e){m=true;s.move(e)},end(){if(m)return;let a=Math.atan2(p.x-CX,p.y-CY);if(a<-.12)a+=2*Math.PI;irF(cl(Math.round(a/GRA*20)/20,0,FMX))}}},dbl:()=>[V3(CX,CY,ZDF),.30,0,.04]},
 jer:{grab(h){const n=V3(0,Math.sin(.6),Math.cos(.6)),p=planePt(n,h.point);if(!p)return null;const o=p.x,v0=S.V;return {move(){const q=planePt(n,h.point);if(q)setV(v0-(q.x-o)*JAR*1e6)}}},dbl:()=>[V3(JX-.08,JY,JZ),.34,-.1,.4]},
 pla:{dbl:()=>[V3(0,PYT,PZF),.30,-.05,.2]},kpl:mando('kpl',{m:MX(PXT,PYT,PZF+.0030),R:.0230,r:.0130,a0:-135,a1:135,v0:0,v1:PMT,mx:TPX,g:()=>S.P,s:setP,sn:5,vis:[.24,0,.14]}),kag:mando('kag',{m:MX(.0480,PYT,PZF+.0030),R:.0170,r:.0130,a0:-135,a1:135,v0:0,v1:1,g:()=>S.n,s:setN,vis:[.24,0,.14]}),sca:{tap(){sw('h')},dbl:false},sag:{tap(){sw('g')},dbl:false},ter:{dbl:()=>[V3(XTE,YTE+.135,ZTE),.22,.02,.05]},ani:{dbl:()=>[V3(0,ZA+.004,0),.13,.05,.12]},mar:{dbl:()=>[V3(XMA,CY,0),.14,.02,.05]},cal:{tap(){MED.show()},dbl:false}};
tag(RUB,'rue');tag(DIA,'dia');tag(JEB,'jer');tag(EMK,'jer');tag(PLA,'pla');tag(PKB,'kpl');tag(MGB,'kag');tag(TEC[0].B,'sca');tag(TEC[1].B,'sag');tag(TER.B,'ter');{const c=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,TER.L,10,1).translate(XTE,YTE+TER.L/2,ZTE),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'ter',noFit:true};SC.add(c)}tag(ANB,'ani');zonaV(VAS,'ani',.0422,.001,VH);tag(MAR,'mar');tag(BRB,'mar');
{const c=new THREE.Mesh(new THREE.CylinderGeometry(JR+.002,JR+.002,JL,14,1).rotateZ(Math.PI/2).translate(-JL/2,0,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'jer',noFit:true};JER.add(c)}
const HLG={rue:[RUB],jer:[EMK],kpl:[PKB]};

/* ================= la rueda, la aguja y el anillo, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La aguja de la rueda sobre la escala, en milinewtons'),RZ2=rz('La punta del brazo delante de la zona blanca'),RZ3=rz('El anillo y la película de agua, vistos de frente'),RZ4=rz('El extremo de la columna del termómetro, sobre su escala'),PIN=mkPin('pinL','','La rueda, el brazo, el anillo y el termómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;const a=S.F*GRA;
 drawOrtho(rectIn(RZ1,br),V3(CX+.0465*Math.sin(a),CY+.0465*Math.cos(a),ZDI+.008),FZ,UPY,.038,{near:.03,far:.012});drawOrtho(rectIn(RZ2,br),V3(XMA-.0005,CY,0),FZ,UPY,.0290,{near:.012,far:.014});drawOrtho(rectIn(RZ3,br),V3(0,ZA-.0005,0),FZ,UPY,.034,{near:.046,far:.046});drawOrtho(rectIn(RZ4,br),V3(XTE,YTE+TER.y(S.T),ZTE),FZ,UPY,.0150,{near:.03,far:.012,bg:CLARO,e:['y',YTE+TER.y(0),.00095]});AG.visible=AUGON}});
PIN.el.append(fig('Rueda (mN)',RZ1),fig('Brazo',RZ2),fig('Anillo',RZ3),fig('Termómetro (°C)',RZ4));

/* ================= ventana de medida: el diámetro del anillo, con el calibre ================= */
const CAL_d=new THREE.Group(),YJ=31;SC.add(CAL_d);
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:14);CAL_d.position.set(-mm(LAB.D/2),2.2+mm(YJ),.0010)}
function setQ(v){v=cl(v,LAB.D,45);if(v===S.q)return;S.q=v;calUb();sig()}
const mv=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),2.2+mm(cy),0),FZ,UPY,mm(sx),{near:.05,far:.06,mk:9});
var MED=ventana({title:'El diámetro del anillo, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el anillo entre sus patas"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){calUb();V.home()},close(){calUb()},resize(){V.clamp()},
 draw(br){AG.visible=false;CALU.uFr.value=1;const g=V.geo(),vz=$('.cw .vnz'),r=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-LAB.D/2+r.x,Y=YJ+r.y;mv(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv(q,X+(vz._px||0)*r.sx,Y-(vz._py||0)*r.sy,r.sx/z);const [a,b]=V.px(X-r.sx/2,Y+r.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(r.sx*g.k).toFixed(1)+'px;height:'+(r.sy*g.k).toFixed(1)+'px';CALU.uFr.value=0;AG.visible=AUGON}});
const V=visor($('.cw .zi'),{w:84,h:76,cx:13,cy:17,lim:[-60,190,-60,90],zm:14,hit(m,tol,t){const u=m[0]+LAB.D/2,v=m[1]-YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-40,-8)||b(s-6,s,19,34)||t&&b(s-2,s+40,-45,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);

/* ================= las fuerzas (vista añadida: en el laboratorio no se ve) ================= */
// Azules, la tensión superficial, que tira del anillo hacia abajo a lo largo de las dos caras de la película; naranja, la fuerza que hace el dinamómetro por el hilo. El peso del anillo ya está compensado
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);const ARR=[];
{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0),mk=(c,op)=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:op}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}};for(let i=0;i<8;i++)ARR.push(Object.assign(mk('#1f6fd0',1),{i}));ARR.push(Object.assign(mk('#f0781c',1),{i:-1}))}
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0008;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const k=.0052,za=ZA+D.y;for(const o of ARR){if(o.i<0){setArr(o,V3(0,za+HAN+YNU*.4,0),V3(0,S.w?D.Fs*k:0,0),.0010,.0080);continue}const a=o.i/8*2*Math.PI+.2;setArr(o,V3(RAN*Math.cos(a),za,RAN*Math.sin(a)),V3(0,-D.Fs*k*.42,0),.00055,.0045)}}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre',a:12,b:45,s:.05,f:.05,g:()=>S.q,w:setQ}:{l:()=>'Jeringuilla',n:'Agua sacada con la jeringuilla',a:0,b:VMX,s:.5,f:.5,g:()=>S.V,w:setV,hl:'jer'});
const LR=mcSl(()=>MED.on?null:{l:()=>'Rueda',n:'Rueda del dinamómetro',a:0,b:FMX,s:.05,f:.05,g:()=>S.F,w:setF,hl:'rue'}),LP=mcSl(()=>MED.on?null:{l:()=>'Placa',n:'Temperatura de la placa',a:19,b:TPX,s:1,f:1,g:()=>S.P||19,w:v=>{if(!S.h&&v>=20)S.h=1;setP(v)},hl:'kpl'});
mcActs([{h:()=>MED.on?IB+'<span>Ver el montaje</span>':'<span>Medir 2<i>R</i></span>',on:()=>MED.on?MED.hide():MED.show()}]);
MC.push(()=>{const o=MED.on;if(LR._o===o)return;LR._o=o;LR.parentNode.style.display=LP.parentNode.style.display=o?'none':''});
const API={VAC,D,MED,V,setQ,setV,setF,setP,FM,niv,sigA,wSync,ZA,FIL,AGU,DIA};
