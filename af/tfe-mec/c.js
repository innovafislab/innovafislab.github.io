/* ================= estado y física ================= */
const G=9.81,NV0=200,RMN=40,RMX=130,LB=.1360,YAN=.0137,DTL=30; // vueltas que se dan de una vez; ritmo (vueltas/min); largo de cinta libre entre las dos anillas (m)
const PR_=[{M:5,d:0},{M:1,d:1}],CBA=4,CTE=4; // pesa (kg) y su dinamómetro; capacidad caloríficas de la cinta y de la sonda (J/K)
const FS=.35,TI=[8,12,5],GL_=[.115,.190,.185],TPR=5; // parte del cilindro que se calienta primero, tiempo que tarda en igualarse (s), pérdidas (W/K) y retraso de la sonda (s)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetros (mm), calores específicos, rozamiento de la cinta en cada metal, calibración de los dinamómetros y temperatura del laboratorio
function newLab(){const u=a=>1+(rnd()-.5)*2*a;return {D:CIL.map(()=>45*u(.0016)),c:[385*u(.004),385*u(.004),897*u(.004)],mu:[.200*u(.06),.198*u(.06),.190*u(.06)],kd:[u(.008),u(.008)],Ta:21.6+rnd()*2.2,e:CIL.map(()=>.75+.5*rnd())}}
let LAB=newLab();const SESV=1;
const capa=i=>CIL[i].m*1000*LAB.c[i]/1000+CBA+CTE,rad=i=>LAB.D[i]/2000,FG=()=>PR_[S.p].M*G,KDN=()=>DG[PR_[S.p].d].n/DV.k; // capacidad total (J/K); peso (N); constante del dinamómetro (N/m)
// al abrir: el cilindro pequeño de latón con la pesa de 5 kg, la manivela quieta y el cronómetro en marcha
const initState=()=>({c:0,p:0,r:100,t:0,n:0,th:.55,s:0,T:LAB.e.map(e=>LAB.Ta+e),Ts:LAB.e.map(e=>LAB.Ta+e),Tp:LAB.Ta+LAB.e[0],q:30}); // cilindro, pesa, ritmo, cronómetro (s), vueltas, giro de la manivela (rad), lo que ha subido la cinta (m), temperaturas (°C) y abertura del calibre
let S=initState();const D={run:false,w:0,ff:0,ou:0,sd:0,sv:0,ax:0,vx:0,az:0,vz:0,rt:0,rv:0,P:0,q:0,tT:0,T:'',hand:0,t:0,fin:0,mvd:false,slip:false};
const FDm=()=>FG()-KDN()*S.s, FDv=()=>Math.max(0,(FG()-KDN()*D.sd)*1); // tensión de la cinta por arriba: la real y la que se ve, con sus vaivenes
// La manivela gira dth: al principio la cinta no resbala y sube con el cilindro; cuando la tensión de arriba baja hasta FG·e^(−μθ), con dos vueltas de contacto, empieza a resbalar y roza
function rueda(dth,dt){D.ou+=(-D.ou*1.6+(rnd()-.5)*9*Math.sqrt(1.6))*Math.min(.05,dt);const mu=LAB.mu[S.c]*(1+.035*D.ou+.030*Math.sin(S.th+1.1)),fg=FG(),fmin=fg*Math.exp(-mu*4*Math.PI),k=KDN(),r=rad(S.c),smax=(fg-fmin)/k;let W=0;D.slip=false;
 if(dth>0){const s1=S.s+r*dth;if(s1>=smax){const st=Math.max(0,smax-S.s);S.s=smax;const fd=fmin;W=(fg-fd)*(r*dth-st);D.slip=true}else S.s=s1}else if(dth<0)S.s=Math.max(0,S.s+r*dth);
 S.th=(S.th+dth)%(2*Math.PI);S.n=Math.max(0,S.n+dth/(2*Math.PI));return Math.max(0,W)}
function calor(dt,W){for(let i=0;i<3;i++){const C=i===S.c?capa(i):capa(i)-CBA-CTE,g=GL_[i]/C;if(i===S.c){const A=FS*C,K=FS*(1-FS)*C/TI[i],q=K*(S.Ts[i]-S.T[i])*dt;S.Ts[i]+=(W-q-GL_[i]*(S.Ts[i]-LAB.Ta)*dt)/A;S.T[i]+=q/((1-FS)*C)}else{S.T[i]-=(S.T[i]-LAB.Ta)*g*dt;S.Ts[i]=S.T[i]}}S.Tp+=(S.T[S.c]-S.Tp)*(1-Math.exp(-dt/TPR))}
function avanza(dt){const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let i=0;i<n;i++){let dth=0;if(D.run){const w0=S.r*2*Math.PI/60*(1+.035*Math.sin(S.th)+.02*D.ou),re=(D.fin-S.n)*2*Math.PI;D.w+=cl(w0-D.w,-h*14,h*14);D.w=Math.min(D.w,Math.sqrt(2*16*Math.max(re,0))+.15);dth=Math.min(D.w*h,Math.max(re,0));if(re<=1e-4){D.run=false;S.n=Math.round(S.n);mcSync()}}
   else if(D.w>0){D.w=Math.max(0,D.w-h*26);dth=D.w*h}
   if(D.hand){const a=cl(D.hand,-h*16,h*16);D.hand-=a;dth+=a<0?Math.max(a,-S.s/rad(S.c)):a}
   const W=dth?rueda(dth,h):0;D.P+=(W/h-D.P)*Math.min(1,h*4);calor(h,W)}S.t+=dt}
function paso(dt){if(dt<=0)return true;let v=0;if(D.ff>0){v=Math.min(D.ff,dt*26);D.ff-=v;if(D.ff<1e-6)D.ff=0}const giro=D.run||D.w>0||Math.abs(D.hand)>1e-6;if(S.t<35999)avanza(dt+v);else avanza(1e-3);
 // vaivenes: el muelle del dinamómetro, la pesa que cuelga y la varilla curvada
 const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,w=Math.sqrt(KDN()/PR_[S.p].M),L=.17,wp=Math.sqrt(9.8/L),k=D.slip&&(D.run||D.w>0)?1:0;for(let i=0;i<n;i++){D.sv+=(w*w*(S.s-D.sd)-2*(giro?.55:.32)*w*D.sv+k*(rnd()-.5)*26*Math.sqrt(.004/h)/w)*h;D.sd+=D.sv*h;D.vx+=(-wp*wp*D.ax-.55*D.vx+k*((rnd()-.5)*22+.35*Math.sin(S.th)))*h;D.ax+=D.vx*h;D.vz+=(-wp*wp*D.az-.55*D.vz+k*(rnd()-.5)*26)*h;D.az+=D.vz*h;D.rv+=(-3200*D.rt-9*D.rv+k*(rnd()-.5)*180)*h;D.rt+=D.rv*h}
 D.t+=dt;D.tT-=dt+v;if(D.tT<=0){D.tT=.5;D.T=(S.Tp+(rnd()-.5)*.012).toFixed(2)}
 const go=GOL.paso(dt),mv=giro||Math.abs(D.sv)>2e-4;if(mv)D.mvd=true;else if(D.mvd){D.mvd=false;BAKE.request()}wSync();return true}
GOL.L.push(k=>{D.vx+=.16*k;D.vz-=.20*k;D.sv+=.045*k;D.rv+=.55*k});
/* ================= todo en su sitio ================= */
const LY=()=>LAY[TALL?'T':'S'],hoyo=()=>CIL[S.c].h,puntaX=()=>XS-CIL[S.c].L+hoyo();
let YQ=0;function coloca(){const L=LY(),k=PR_[S.p].d;CIL.forEach((c,i)=>{const q=rad(i)/RC;c.g.scale.set(q,1,q);if(i===S.c){c.g.rotation.set(0,0,-Math.PI/2);c.g.position.set(XS-c.L,YC,0)}else{const p=L.cil[i];c.g.rotation.set(0,[.8,2.1,4.0][i],0);c.g.position.set(p[0],.0001,p[1])}});
 PES.forEach((p,i)=>{const on=i===S.p;COR[i].visible=on;(on?BAJ:SC).add(p.g);if(on){p.g.position.set(0,-HP-p.y1,0);p.g.rotation.set(.012,-.52,.010)}else{p.g.position.set(L.pes[0],0,L.pes[1]);p.g.rotation.set(0,-.30,0)}});
 DG.forEach((d,i)=>{const on=i===k;(on?TOP:SC).add(d.g);if(on){d.g.position.set(0,YO,0);d.g.rotation.set(0,GYH,0)}else{const p=L.din,a=p[2];d.g.position.set(p[0],.0100,p[1]);d.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(-Math.sin(a),0,-Math.cos(a)),V3(-Math.cos(a),0,Math.sin(a)),V3(0,1,0)));d.set(0)}});
 SON.position.set(puntaX(),YC,0);TGR.position.set(L.ter[0],0,L.ter[1]);TGR.rotation.y=L.ter[2];CGR.position.set(L.chr[0],0,L.chr[1]);CGR.rotation.y=L.chr[2];CAL_T.rotation.set(-Math.PI/2,0,L.cal[2]);CAL_T.position.set(L.cal[0],.0004,L.cal[1]);CBS.forEach(c=>c.B.g.visible=c.k===(TALL?'T':'S')&&c.l===(S.c?1:0))}
function layout(){coloca();wSync()}
// el cable de la sonda, para cada disposición y cada largo de cilindro
for(const k of['S','T'])for(const l of[0,1]){const L=LAY[k],B=new Body(SC),q=mul(MX(L.ter[0],0,L.ter[1],0,L.ter[2]),TER.cz),c=V3(0,0,0).applyMatrix4(q),d=V3(0,1,0).transformDirection(q),e=[XS-CIL[l].L+CIL[l].h-.160-.0915,YC,0],r=.0019,a=t=>c.clone().addScaledVector(d,t),A=v=>[v.x,v.y,v.z],s=k==='T'?-1:0;
 cableAt(B,[A(a(-.003)),A(a(.010)),[c.x+.004,c.y+.020,c.z-.026],[c.x+.014,c.y+.008,c.z-.048],[c.x+.024,c.y*.45,c.z-.054],[c.x+.036,r+.004,c.z-.034],[(c.x+.050+e[0]-.050)/2,r+.0002,c.z*.62],[e[0]-.044,.0100,-.022],[e[0]-.026,.0400,-.006],[e[0]-.010,YC-.0012,0],[e[0]+.004,YC,0]],M.cab,r);B.done();B.g.visible=false;CBS.push({k,l,B})}
function wSync(){const F=FDv(),k=PR_[S.p].d,d=DG[k];d.set(F);const ya=YO-DV.e-DV.k*F/d.n-DV.h-.0051,l1=ya-YAN,l2=LB-(YO-DV.e-DV.k*FG()/d.n-DV.h-.0051-YAN)-D.sd;ANS.position.y=ya;TIR1.position.y=l1+.0004;TIR1.scale.y=l1;TIR2.scale.y=l2;BAJ.position.y=-l2-.0205;
 LOW.rotation.set(D.az*1,0,D.ax);const f=D.rt;VAR.rotation.set(f*.4,0,-f);TOP.rotation.set(f*.4*1.08,0,-f*1.08);MAN.rotation.x=-S.th-.35;uGI.uGi.value=-S.th%6.2831853;
 CHR.set(chrTxt(S.t));TMD.set(D.T||S.Tp.toFixed(2));if(AUGON)augStep()}
const sig=()=>{mcSync();invalidate()};
function girar(){if(D.run){D.run=false;return sig()}if(S.n>=NV0-.01)S.n=0;D.fin=NV0;D.run=true;sig()}
function aCero(){S.t=0;S.n=0;D.ff=0;if(D.run)D.fin=NV0;sig()}
function adelanta(){D.ff=Math.min(120,D.ff+DTL);sig()}
function cilindro(i){if(i===S.c)return;if(MED.on){S.c=i;S.q=52;montado();calUb();sig();return}fundido(()=>{S.c=i;montado()});sig()}
function pesa(i){if(i===S.p)return;fundido(()=>{S.p=i;montado()});sig()}
// al montar otra pieza: la manivela quieta, la cinta sin rozar y la sonda dentro del cilindro nuevo
function montado(){D.run=false;D.w=0;D.hand=0;D.ff=0;S.s=0;D.sd=0;D.sv=0;S.n=0;S.Tp=S.T[S.c];S.Ts[S.c]=S.T[S.c];D.T=S.Tp.toFixed(2);coloca();wSync();BAKE.request()}
const setR=v=>{S.r=cl(v,RMN,RMX);sig()};
function applyState(){D.sd=S.s;D.sv=0;D.T=S.Tp.toFixed(2);calUb();coloca();wSync();invalidate()}
function reinicio(){S=initState();Object.assign(D,{run:false,w:0,ff:0,hand:0,ax:0,vx:0,az:0,vz:0,rt:0,rv:0});applyState();BAKE.request();mcSync()}
function sesLoad(s,x,f){const ok=(a,n,p,q)=>Array.isArray(a)&&a.length===n&&a.every(v=>v>p&&v<q);if(!(ok(x.D,3,44,46)&&ok(x.c,3,300,1000)&&ok(x.mu,3,.1,.3)&&ok(x.kd,2,.9,1.1)&&x.Ta>15&&x.Ta<30&&ok(x.e,3,0,3)&&ok(s.T,3,10,60)))return;LAB={D:x.D,c:x.c,mu:x.mu,kd:x.kd,Ta:+x.Ta,e:x.e};S={c:Math.round(f('c',0,2)),p:Math.round(f('p',0,1)),r:f('r',RMN,RMX,100),t:f('t',0,35999),n:Math.round(f('n',0,1e5)),th:f('th',0,7,.55),s:0,T:s.T,Ts:s.T.slice(),Tp:f('Tp',10,60,s.T[0]),q:f('q',44,70,52)};S.s=cl(+s.s||0,0,.07)}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.50,.25],T:[-.56,.30],P:[-.48,.22]};
// arrastrar el mango da vueltas a la manivela: se mira hacia dónde se mueve el mango en la pantalla al girar
const mangoP=t=>V3(.155,YC-LM_*Math.cos(t+.35),LM_*Math.sin(t+.35)*1);
const esc=p=>{const w=p.project(CAM);return [(w.x+1)/2*box.clientWidth,(1-w.y)/2*box.clientHeight]};
const KEYS={man:{grab(h,e){let x=e.clientX,y=e.clientY,mv=0;D.run=false;D.w=0;return {move(q){const dx=q.clientX-x,dy=q.clientY-y;x=q.clientX;y=q.clientY;mv+=Math.hypot(dx,dy);const th=S.th+D.hand,a=esc(mangoP(th+.05)),b=esc(mangoP(th-.05)),tx=(a[0]-b[0])/.1,ty=(a[1]-b[1])/.1,l=Math.hypot(tx,ty);D.hand=cl(D.hand+(dx*tx+dy*ty)/Math.max(l*l,900),-.6,2.5);sig()},end(){if(mv<4)girar();else sig()}}},dbl:()=>[V3(.06,YC,0),.42,-.35,.30]},
 cil:{dbl:()=>[V3(XS-CIL[S.c].L/2,YC,0),.26,-.62,.24]},son:{dbl:()=>[V3(XP,YC+.03,.02),.34,-.55,.30]},din:{dbl:()=>[V3(XB1,YC+YO-DV.e-.012,ZB),.26,GYH,.06]},pes:{dbl:()=>[V3(XB2,YC-.16,ZB),.42,-.35,.16]},ter:{dbl:()=>[V3(LY().ter[0],.075,LY().ter[1]-.04),.34,LY().ter[2],.50]},chr:{tap:aCero,dbl:()=>[V3(LY().chr[0],.012,LY().chr[1]),.26,LY().chr[2],.95]},cal:{tap(){MED.show()},dbl:false},bas:{dbl:()=>[V3(-.10,.03,0),.42,-.45,.30]}};
for(let i=0;i<3;i++){tag(CIL[i].B,'c'+i);KEYS['c'+i]={tap(){cilindro(i)},dbl:()=>i===S.c?KEYS.cil.dbl():[V3(LY().cil[i][0],.05,LY().cil[i][1]),.34,-.3,.3]}}
for(let i=0;i<2;i++){tag(PES[i].B,'p'+i);tag(DG[i].B,'d'+i);tag(DG[i].S,'d'+i);KEYS['p'+i]={tap(){pesa(i)},dbl:()=>i===S.p?KEYS.pes.dbl():[V3(LY().pes[0],.05,LY().pes[1]),.36,-.3,.3]};KEYS['d'+i]={tap(){pesa(PR_.findIndex(q=>q.d===i))},dbl:()=>PR_[S.p].d===i?KEYS.din.dbl():[V3(LY().din[0]+.09,.01,LY().din[1]),.40,-.2,.6]}}
tag(MAB,'man');tag(PUB,'man');tag(EJE,'cil');tag(SOB,'son');tag(BAS,'bas');tag(TER.B,'ter');TER.d.userData={k:'ter',pick:true,noFit:true};
{const q=new THREE.Mesh(new THREE.CylinderGeometry(.017,.017,.118,14).rotateZ(-Math.PI/2).translate(.153,-LM_,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'man',pick:true,noFit:true};MAN.add(q)}
const HLG={man:[MAB,PUB],c0:[CIL[0].B],c1:[CIL[1].B],c2:[CIL[2].B],chr:[CRO.B]};

/* ================= la escala, de cerca, y las dos pantallas ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const DN=V3(-Math.sin(GYH),0,-Math.cos(GYH)),RZ1=rz('La escala del dinamómetro, junto al borde del tubo verde','r1'),PIN=mkPin('pinL','','El dinamómetro, el termómetro y el cronómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;const p=V3(0,YO-DV.e-.0068,0);TOP.localToWorld(p);drawOrtho(rectIn(RZ1,br),p,DN,UPY,.0245,{near:.03,far:.03,bg:CLARO});AG.visible=AUGON}});
PIN.el.append(fig('Dinamómetro (N)',RZ1),fig('Temperatura (°C)',TMD.dom()),fig('Cronómetro',CHR.dom()));

/* ================= ventana de medida: el diámetro del cilindro, con el calibre ================= */
const CAL_d=new THREE.Group(),YJ=33;SC.add(CAL_d);
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:14);CAL_d.position.set(-mm(LAB.D[S.c]/2),2.2+mm(YJ),-.0015)}
function setQ(v){v=cl(v,LAB.D[S.c],70);if(v===S.q)return;S.q=v;calUb();sig()}
const mv_=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),2.2+mm(cy),0),FZ,UPY,mm(sx),{near:.06,far:.06});
var MED=ventana({title:'El diámetro, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el cilindro entre sus patas, visto por un extremo"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){S.q=52;calUb();V.home();sig()},close(){calUb()},resize(){V.clamp()},
 draw(br){AG.visible=false;CALU.uFr.value=1;const c=CIL[S.c],e=c.g,p=e.position.clone(),r=e.rotation.clone(),gi=uGI.uGi.value;e.position.set(0,2.2,c.L/2);e.rotation.set(-Math.PI/2,0,0);uGI.uGi.value=0;SC.updateMatrixWorld(true);const g=V.geo(),vz=$('.cw .vnz'),q0=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-LAB.D[S.c]/2+q0.x,Y=YJ+q0.y;mv_(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv_(q,X+(vz._px||0)*q0.sx,Y-(vz._py||0)*q0.sy,q0.sx/z);const [a,b]=V.px(X-q0.sx/2,Y+q0.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(q0.sx*g.k).toFixed(1)+'px;height:'+(q0.sy*g.k).toFixed(1)+'px';e.position.copy(p);e.rotation.copy(r);uGI.uGi.value=gi;CALU.uFr.value=0;AG.visible=AUGON;SC.updateMatrixWorld(true)}});
const V=visor($('.cw .zi'),{w:124,h:94,cx:18,cy:17,lim:[-70,190,-70,90],zm:14,hit(m,tol,t){const u=m[0]+LAB.D[S.c]/2,v=m[1]-YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-40,-8)||b(s-6,s,19,34)||t&&b(s-2,s+40,-45,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);

/* ================= las fuerzas y el calor (vista añadida: en el laboratorio no se ven) ================= */
// Como en la figura del guion: negra, el peso F_G; naranja, la fuerza del dinamómetro F_D; azul, la de rozamiento F_R del cilindro sobre la cinta. La misma escala para las tres. El metal se tiñe según lo que se ha calentado
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}}})();
const A_G=mkA(dk()?'#e8edf2':'#1c2733'),A_R=mkA('#1f6fd0'),A_D=mkA('#f0781c');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const k=.115/FG(),z=ZB+.004,F=FDv(),y0=YC-.004;setArr(A_G,V3(XB2-.010,y0,z),V3(0,-FG()*k,0),.0016,.014);setArr(A_R,V3(XB2-.010,y0,z),V3(0,(FG()-F)*k,0),.0016,.014);setArr(A_D,V3(XB1+.010,YC+.012,z),V3(0,F*k,0),.0016,.014);uCA.uCa.value=cl((S.Ts[S.c]-LAB.Ta-.6)/6,0,1)*.40+cl(D.P/400,0,1)*.08}
function augSync(on){AG.visible=on;if(on)augStep();else uCA.uCa.value=0}

/* ================= panel ================= */
const IM='<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.500 8 A5.500 5.500 0 1 1 11.200 3.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M8.600 3.900 L11.700 3.700 L11.500 .600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2.500 1.500V10.500M8.500 1.500V10.500" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcTabs(CIL.map((c,i)=>[i,c.n]),()=>S.c,i=>{cilindro(i)},'Cilindro').classList.add('s3');
const RP=mcTabs([[0,'5 kg y 100 N'],[1,'1 kg y 10 N']],()=>S.p,pesa,'Pesa y dinamómetro');
mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre',a:36,b:70,s:.05,f:.05,g:()=>S.q,w:setQ}:{l:()=>'Ritmo',n:'Ritmo al que se gira la manivela, en vueltas por minuto',a:RMN,b:RMX,s:1,f:5,g:()=>S.r,w:setR,hl:'man'});
const vt=()=>Math.floor(S.n+1e-6),RG_=mcActs([{go:true,h:()=>D.run?IP+'<span>Parar</span><span class="nv">'+vt()+' vueltas</span>':vt()>0?IM+'<span>'+(vt()>=NV0?'Girar otra vez':'Seguir girando')+'</span><span class="nv">'+vt()+' vueltas</span>':IM+'<span>Girar la manivela</span>',on:girar}]);
const RT_=mcActs([{h:()=>'<span>A cero</span>',on:aCero},{h:()=>'<span>+30 s</span>',on:adelanta},{h:()=>'<span>Medir 2<i>r</i></span>',on:()=>MED.show()}]),RV_=mcActs([{h:()=>IB+'<span>Ver el montaje</span>',on:()=>MED.hide()}]);
MC.push(()=>{const o=MED.on;if(RP._o===o)return;RP._o=o;for(const r of[RP,RG_,RT_])r.style.display=o?'none':'';RV_.style.display=o?'':'none'});
{let n=-1;const f=mcSync;setInterval(()=>{if((D.run||D.w>0||D.hand)&&vt()!==n){n=vt();mcSync()}},90)}
const API={D,MED,V,setQ,setR,cilindro,pesa,girar,aCero,adelanta,capa,rad,FG,wSync,coloca,CIL,DG,TOP,LOW,GOL};
