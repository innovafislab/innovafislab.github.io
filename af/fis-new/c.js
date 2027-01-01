/* ================= estado y física ================= */
// El portapesas tira del carrito con a = (m1 g − rozamiento)/(m1 + m2 + polea) hasta que toca el suelo; después, el carrito sigue con velocidad constante hasta el tope. Son las mismas cuentas de la versión anterior, con sus números al azar en el mismo orden
const GR=9.80,G0=XF0/10,GMIN=G0+30,GMAX=G0+70,LAB={c:COD.c||''},SESV=2,LENTO=.2,PM_={m1:HP.mp1+HP.mh,m2:HP.m2,mp:.002,Ds:.800,Dt:mm(TPN.x-TBO-XC-NEW.Lc-TBO)},AC0=(PM_.m1*GR-HP.fric)/(PM_.m1+PM_.m2+PM_.mp),gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
function lanza(sc){const L={s:sc/100};L.fail=Math.random()<.045;L.a=AC0*(1+.002*gauss())*(L.fail?.93:1);L.tau=Math.max(.006,.018+.003*gauss());L.tf=L.tau+Math.sqrt(2*PM_.Ds/L.a);L.vf=L.a*(L.tf-L.tau);L.tb=L.tf+(PM_.Dt-PM_.Ds)/L.vf;L.tl=enT(L,L.s-HP.ds/2);L.tr=enT(L,L.s+HP.ds/2);
 // el cronómetro cuenta milésimas: la fase de su reloj respecto a cada corte es cualquiera
 const f1=Math.random(),f2=Math.random();L.c1=Math.floor(L.tl*1000+f1)/1000;L.c2=Math.max(0,(Math.floor(L.tr*1000+f2)-Math.floor(L.tl*1000+f2))/1000);return L}
const enT=(L,d)=>d<=PM_.Ds?L.tau+Math.sqrt(2*Math.max(d,0)/L.a):L.tf+(d-PM_.Ds)/L.vf,enD=(L,t)=>t<=L.tau?0:t<L.tf?.5*L.a*(t-L.tau)**2:t<L.tb?PM_.Ds+L.vf*(t-L.tf):PM_.Dt;
// p: parte (0, espacio; 1, velocidad); g: marca de la regla en la que está la puerta (cm); l: cámara lenta
const initState=()=>({p:0,g:GMIN,l:0});let S=initState();
// f: 0, el carrito, sujeto: la mano izquierda mantiene apretado el pulsador del cable, que es lo que tiene metido el pasador; 4, deja de apretarlo; 1, corre; 2, ha llegado al tope; 3, la derecha lo trae de vuelta; 5, la izquierda vuelve a apretar y el pasador baja a su agujero. mi y me: las manos izquierda y derecha; de cada una, qué hace (0, no está; 1, llega y coge; 2, suelta y se va; la izquierda no se va: 1, aprieta; 2, levanta el pulgar), cuánto se ve, cuánto cierra los dedos y a qué distancia está (m). g: por dónde va la puerta (sigue al deslizador); d: lo que ha avanzado el carrito (m); t: tiempo desde que se suelta; L: el lanzamiento; pn: pasador (1, retirado), que sube lo que sale el pulsador; w: lo que queda de espera; x3, x4: lo que marcan las dos ventanas; hf: el hilo se ha salido de la polea; gi: giro de la polea; del cronómetro: on, encendido; mo, modo; fi y fp, sus dos conmutadores; nu: se ha borrado o cambiado a mitad de la medida
const D={f:0,g:GMIN,d:0,v:0,t:0,L:null,pn:0,w:0,u:0,d0:0,x3:0,x4:0,hf:0,gi:0,vg:0,on:1,mo:2,fi:0,fp:1,nu:0,mi:[1,1,1,0],me:[0,0,0,0]};
const libre=()=>D.f===0,quieto=()=>D.f===0&&D.g===S.g&&D.pn===0&&!D.me[0],TVU=1.25;
// MQF: desde dónde llega la derecha; KE0: lo que ha cerrado la izquierda cuando el pulgar toca el botón; KA0: lo que queda cerrada cuando lo levanta
const MQF=.042,KE0=.403,KA0=.10,ha=(a,b,d)=>a<b?Math.min(b,a+d):Math.max(b,a-d),mueve=(m,dt)=>{if(!m[0])return false;
 if(m[0]===1){if(m[1]<.02){m[2]=0;m[3]=MQF}m[1]=ha(m[1],1,dt/.14);m[3]=Math.max(0,m[3]-(.05+12*m[3])*dt);if(m[3]<.008)m[2]=ha(m[2],1,dt/.20)}
 else{m[2]=ha(m[2],0,dt/.14);if(m[2]<.20)m[3]+=(.06+5*m[3])*dt;if(m[3]>.010)m[1]=ha(m[1],0,dt/.20);if(m[1]<=0)m.fill(0)}
 return true};
// El vaivén del portapesas (pende.js): al soltarlo, al levantarlo del suelo, al pararse arriba y al colgarlo. En el suelo se queda donde ha caído. vaS, vaB: estaba en el suelo, en la balanza
const VAI=pende(()=>mm(PLN.ye)-YP0+Math.min(D.d,PM_.Ds)-.030,{c:.9,m:.0036,g:()=>D.f===1?GR-D.L.a:GR});let vaS=false,vaB=false;
function cuelga(dt){const s=D.d>=PM_.Ds,b=PSR.u>0;if(vaS&&!s)VAI.mece(.0013);if(vaB&&!b)VAI.mece(.0011);vaS=s;vaB=b;if(b)VAI.quieto();if(s)VAI.para();return s||b?false:VAI.paso(dt)}
function paso(dt){if(dt<=0)return true;let mv=false;D.vg=0;const h=Math.min(dt,.05),d0=D.d;
 if(D.g!==S.g){const d=S.g-D.g,q=Math.sign(d)*Math.min(Math.abs(d),Math.max(.06,Math.min(150*dt,Math.abs(d)*(1-Math.exp(-16*dt)))));D.g=Math.abs(d)<=.06?S.g:D.g+q;D.vg=q/dt;mv=true}
 {const m=D.mi,k=ha(m[2],m[0]===1?1:KA0,dt/(m[0]===1?.20:.15));if(k!==m[2]){m[2]=k;mv=true}}if(mueve(D.me,dt))mv=true;D.pn=1-cl((D.mi[2]-KE0)/(1-KE0),0,1);
 // el pulsador ha salido del todo: el pasador está arriba y el carrito, libre
 if(D.f===4){mv=true;if(D.pn>=1){D.f=1;D.t=0;VAI.mece(.0017)}}
 if(D.f===1){D.t+=h*(S.l?LENTO:1);const L=D.L;D.d=enD(L,D.t);if(!D.nu){D.x3=D.t<L.tl?D.t:L.c1;D.x4=D.t>=L.tr?L.c2:D.t>=L.tl?D.t-L.tl:0}if(L.fail&&D.t>L.tau+.15)D.hf=1;if(D.t>=L.tb+.12){D.f=2;D.w=.65}mv=true}
 else if(D.f===2){D.w-=dt;if(D.w<.30)D.me[0]=1;if(D.w<=0&&D.me[2]>=1){D.f=3;D.u=0;D.d0=D.d}mv=true}
 else if(D.f===3){D.u=Math.min(1,D.u+dt/TVU);D.d=D.d0*(1+Math.cos(Math.PI*D.u))/2;if(D.u>=1){D.f=5;D.d=0;D.hf=0;D.mi[0]=1;VAI.mece(.0007)}mv=true}
 else if(D.f===5){mv=true;if(D.pn<=0){D.f=0;D.L=null;D.me[0]=2;mcSync()}}
 D.v=(D.d-d0)/dt;tFl+=h*(S.l?LENTO:1);if(TEC.paso(dt))mv=true;
 if(CM.paso(dt))mv=true;if(PSR.paso(dt))mv=true;if(cuelga(D.f===1&&S.l?h*LENTO:h))mv=true;
 // el hilo, sin el peso, tarda un poco en quedarse quieto
 if(!PSR.u)tPu=0;else if(tPu<5){tPu+=dt;mv=true}
 wSync();return mv}
/* ================= todo en su sitio ================= */
const PMA=V3(),Q1=V3(),Q2=V3(),fmT=t=>(Math.floor(Math.min(t,9.999)*1000+1e-9)/1000).toFixed(3);
// lo que se refleja en la cara de arriba del carril (uCJ) y del carrito (uCB): dónde está cada cosa, lo que ocupa y la luz que manda
const refl=(u,i,x,y,z,a,b,c,k)=>{u.uCc.value[i].set(x,y,z);u.uCh.value[i].set(a,b,c);u.uCk.value[i].set(...k.map((v,j)=>v*E0V[j]/Math.PI))},rfx=(u,i,x)=>{u.uCc.value[i].x=X0M+x},MCA=mm(NEW.Lc/2),CPU=[.013,.014,.016];
refl(uCJ,0,0,mm(NEW.yc+22.5),0,MCA,.0225,.0523,[.035,.042,.10]);refl(uCJ,1,0,mm(NEW.yc+27),0,mm(TBO/2),.0056,.0056,[.42,.40,.36]);{const {yb,zp}=PHN,P=[0,mm(yb+UBO.h/2),mm(zp-UBO.d/2),mm(UBO.t/2),mm(UBO.h/2),mm(UBO.d/2),CPU];refl(uCJ,2,...P);refl(uCB,1,...P)}
refl(uCJ,3,X0M+mm(TPN.x+15),mm(NEW.yl+16.5),0,.015,.0165,mm(TPN.z/2),[.35,.35,.34]);
{const p=BQT.localToWorld(V3(0,.185,.004));refl(uCJ,4,p.x,p.y,p.z,.103,.068,.082,[.12,.12,.13])}
{const p=DIS.g.getWorldPosition(V3()),{w,h,d}=BLN,c=Math.cos(PSI),s=Math.sin(PSI);refl(uCB,0,p.x,p.y,p.z,mm(w*c+d*s)/2,mm(h/2),mm(w*s+d*c)/2,[.24,.23,.21])}
function wSync(){HILOS.pon();CAR.position.x=mm(XC)+D.d;rfx(uCJ,0,CAR.position.x+MCA);rfx(uCJ,1,CAR.position.x+mm(NEW.Lc+TBO/2));rfx(uCJ,2,PUE.position.x);rfx(uCB,1,PUE.position.x);DIS.p.position.y=.0085*D.pn;EMB.g.position.copy(EM0).addScaledVector(EMY,-.0080*(1-D.pn));MIZ.pon(PMA.copy(EM0).addScaledVector(EMZ,D.mi[3]),D.mi[2],D.mi[1]);MDE.pon(PMA.set(.018+.35*D.me[3],.14*D.me[3],.93*D.me[3]),D.me[2],D.me[1]);
 const x=mm(10*D.g);if(PUE._x!==x){PUE._x=x;PUE.position.x=x;cables();COT._k=''}
 {const k=S.p+(D.f?'c':'r');if(COT._k!==k){COT._k=k;cota()}}
 hilo();sombra();CRN.luces(D.on,D.mo);CRN.T.fli.pon(D.fi);CRN.T.flp.pon(D.fp);CRN.T.red.pon(D.on);CRN.DD.forEach((q,i)=>q.set(!D.on?'':i<1?'----':i<2?'0.000':fmT(i<3?D.x3:D.x4)));AVI.visible=!!D.hf;COT.visible=AUGON&&!CM.on&&!PSR.on;haz();if(AUGON)augStep()}
// el hilo: tramo del carrito a la polea y el que cuelga; con el portapesas en el suelo, los dos, flojos
const tanP=p=>{const xe=mm(PLN.xe),ye=mm(PLN.ye),dx=xe-p.x,dy=p.y-ye,l=Math.hypot(dx,dy),a=Math.atan2(dy,-dx)-Math.acos(Math.min(1,RGA_/l));return Q2.set(xe+RGA_*Math.cos(a),ye+RGA_*Math.sin(a),0)};
// del carrito a donde vaya: si la recta pasa por debajo del canto de la tapa, se dobla en él. fin(p) da el otro extremo visto desde p
const QE=V3(),tira1=fin=>{const T=fin(Q1);QE.set(CAR.position.x+mm(NEW.Lc-.7),mm(NEW.yc+40.6)+HRN+.00003,0);const k=(QE.x-Q1.x)/(T.x-Q1.x),z=Q1.z+(T.z-Q1.z)*k,o=Q1.y+(T.y-Q1.y)*k<QE.y;QE.z=z;HL5.m.visible=o;if(o){HL1.pon(Q1,QE);HL5.pon(QE,fin(QE))}else HL1.pon(Q1,T)};
//@@FILE flo.js
// SOB: lo que se queda del lado del carrito (m); lo demás pasa por la polea. saH y saV: lo que hay debajo de cada tramo. En el carril, la tapa y la cara de delante del carrito, los dos parachoques, la cuña del tope y el fondo; abajo, el suelo, las dos pesas y su varilla
const SOB=.024,FLH=new Floja(60,HLF,.8,1.85,.10),FLV=new Floja(96,HLZ,1,1.96,.45),RT=HRN+.0002;let tFl=0,tPu=0;
const saH=(P,k)=>{let t=false;const cx=CAR.position.x+mm(NEW.xf),xc=CAR.position.x+mm(NEW.Lc)+RT,yt=mm(NEW.yc+40.6)+RT,xt=mm(TPN.x),b=mm(TBO),xe=mm(PLN.xe),ye=mm(PLN.ye);if(P[k]<xc&&P[k+1]<yt){if(xc-P[k]<yt-P[k+1])P[k]=xc;else P[k+1]=yt;t=true}
 // la varilla a la que va atado, y la garganta de la polea
 {const x=P[k]-cx,z=P[k+2],d=Math.hypot(x,z)||1e-9;if(d<.0021){P[k]=cx+x/d*.0021;P[k+2]=z/d*.0021}}if(P[k]>xe-.0126){const x=P[k]-xe,y=P[k+1]-ye,d=Math.hypot(x,y)||1e-9;if(d<RGA_){P[k]=xe+x/d*RGA_;P[k+1]=ye+y/d*RGA_;t=true}}
 for(const [x0,y0] of[[xc,mm(NEW.yc+22)],[xt-b,mm(NEW.yl+30.25)]])if(P[k]>x0&&P[k]<x0+b){const y=P[k+1]-y0,z=P[k+2],d=Math.hypot(y,z)||1e-9,r=.0064+RT;if(d<r){P[k+1]=y0+y/d*r;P[k+2]=z/d*r;t=true}}
 {const x=P[k]*1000-TPN.x;if(x>-.9&&x<45.5&&Math.abs(P[k+2])<.0108+RT){const h=mm(NEW.yl+(x<21?35:35-(x-21)*1.253))+RT;if(P[k+1]<h){if(P[k]-xt+.0009<h-P[k+1])P[k]=xt-.0009;else P[k+1]=h;t=true}}}
 const z=Math.abs(P[k+2])*1000,s=mm(NEW.yl+(z<22.6?0:Math.min(3.5,(z-22.6)*.46)))+RT;if(P[k]<1.5155&&P[k+1]<s){P[k+1]=s;t=true}return t};
const saV=(P,k)=>{let t=false;const s=YSU+RT,m=MAS.position,x=P[k]-m.x,z=P[k+2]-m.z,y=P[k+1]-m.y,d=Math.hypot(x,z)||1e-9,r=(y<.0062?.0140:y>.088?.0068:.0024)+RT;if(P[k+1]<s){P[k+1]=s;t=true}
 if(y<.1015&&d<r){if(y<.0062&&.0062-y<r-d)P[k+1]=m.y+.0062;else{P[k]=m.x+x/d*r;P[k+2]=m.z+z/d*r}t=true}return t};
function hilo(){const xe=mm(PLN.xe),ye=mm(PLN.ye),y=YP0-Math.min(D.d,PM_.Ds),so=Math.max(0,D.d-PM_.Ds),fl=so>.0004,sh=Math.min(.7*so,SOB),yg=y+mm(HPN);Q1.set(CAR.position.x+mm(NEW.xf)+.0021,mm(NEW.yh),0);const g=Q1.clone(),b=V3(xe,ye+RGA_,0);RUE.g.rotation.z=-(D.hf?(D.gi):(D.gi=(D.d-sh)/RGA_));HL3.m.visible=HL4.m.visible=!!D.hf;HAR.visible=!D.hf;
 if(!D.hf){tira1(tanP);Q1.set(xe+RGA_,ye,0);MAS.position.set(xe+RGA_,y,0)}
 else{const z=.0072;b.set(mm(TPN.x+20.6),mm(NEW.yl+TPN.h)+.0005,z);tira1(()=>Q2.copy(b));Q1.set(xe+.00096,ye+.00087,z);HL3.pon(b,Q1);Q2.set(mm(PLN.xe+UBO.t/2)+.0003,mm(yUP+27)+.0004,z);HL4.pon(Q1,Q2);Q1.copy(Q2);MAS.position.set(Q2.x,y,z)}
 // al mecerse gira alrededor de donde lo deja la polea, con el hilo recto
 const ax=VAI.ax(),az=VAI.az(),gi=so>0?0:1;MAS.position.x+=ax*(ye-y);MAS.position.z+=az*(ye-y);MAS.rotation.set(-az*gi,0,ax*gi);
 // pu: el portapesas está en la balanza o de camino. Sin su peso, el hilo se afloja y se apoya en el carril, y el extremo, con su lazo, sube hacia la polea (sp)
 const pu=PSR.u,sp=.0095*Math.min(1,pu/.12);
 Q2.set(MAS.position.x-ax*gi*mm(HPN),yg+sp,MAS.position.z-az*gi*mm(HPN));HL2.pon(Q1,Q2);HLF.B.g.visible=fl||pu>0;HLZ.B.g.visible=fl;HL2.m.visible=!fl;
 LZO.visible=pu>0;if(pu>0){LZO.position.set(Q2.x,Q2.y-.0023,Q2.z);MAS.position.copy(ruta(RPS(),ease(pu)))}
 // flojo: los dos tramos, cada uno con lo que le toca de lo que sobra
 if(fl||pu>0){HL1.m.visible=HL5.m.visible=false;const n=!FLH.on;if(n){FLH.nace(g,b);if(fl)FLV.nace(Q1,Q2)}if(n||tFl>0){FLH.paso(tFl,g,b,g.distanceTo(b)+(fl?sh:sp),saH);FLH.pinta(X0M);if(fl){FLV.paso(tFl,Q1,Q2,Q1.distanceTo(Q2)+so-sh,saV);FLV.pinta(X0M)}}}
 else{HL1.m.visible=true;FLH.on=FLV.on=false}tFl=0}
// la sombra que deja en el suelo al acercarse a él
const SMB=(()=>{const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0},r:{value:1}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p;uniform float k,r;void main(){float d=length(p),a=k*(1.-smoothstep(.0135-r*.5,.0150+r,d));gl_FragColor=vec4(.02,.022,.026,a);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),m);q.rotation.x=-Math.PI/2;q.position.y=YSU+.0012;q.raycast=()=>{};q.userData.noFit=true;q.renderOrder=-1;MO.add(q);RF.hide.push(q);return q})();
const sombra=()=>{const m=MAS.position,h=Math.max(0,m.y-YSU);SMB.position.x=m.x;SMB.position.z=m.z;SMB.visible=h<.12;SMB.material.uniforms.k.value=.60*Math.exp(-h*26);SMB.material.uniforms.r.value=.004+h*.5};
const sig=()=>{mcSync();wSync();invalidate()};
function setG(v){v=cl(v,GMIN,GMAX);if(v===S.g||!libre())return;S.g=v;sig()}
function soltar(){if(CM.on||pesan()||!libre()||D.g!==S.g&&Math.abs(D.g-S.g)>.5)return;D.g=S.g;D.L=lanza(S.g-G0);D.f=4;D.mi[0]=2;D.t=0;D.x3=D.x4=0;D.hf=0;crono0();USO.ev('soltar');sig()}
// Los mandos del cronómetro: al soltar el carrito, todos vuelven solos a como los pide la práctica
function crono0(){D.on=1;D.mo=2;D.fi=0;D.fp=1;D.nu=0}
function mandoC(k){if(CRN.T[k].d)TEC.toca(CRN.T[k]);SNM.tecla();if(k==='red')D.on=D.on?0:1;else if(k==='fli')D.fi=D.fi?0:1;else if(k==='flp')D.fp=D.fp?0:1;else if(k==='mod'&&D.on)D.mo=(D.mo+1)%8;if(k==='red'||k==='cer'||k==='mod'){D.x3=D.x4=0;D.nu=1}sig()}
function lenta(){S.l=S.l?0:1;USO.ev('lenta');sig()}
function setP(i){if(i===S.p||!libre())return;if(CM.on)CM.hide();if(PSR.on)PSR.hide();S.p=i;USO.ev('parte-'+(i+1));sig()}
function applyState(){PSR.fuera();VAI.quieto();vaS=vaB=false;Object.assign(D,{f:0,g:S.g,d:0,d0:0,v:0,t:0,L:null,pn:0,w:0,u:0,x3:0,x4:0,hf:0,gi:0});D.mi=[1,1,1,0];D.me.fill(0);crono0();PUE._x=null;wSync();invalidate()}
function reinicio(){if(PSR.on)PSR.hide();const p=S.p;S=initState();S.p=p;applyState();mcSync()}
// los enlaces de la lista de prácticas abren cada parte: #parte1 y #parte2
const parteH=()=>{const m=/^#parte([12])$/.exec(location.hash);return m?+m[1]-1:-1};
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const h=parteH();S={p:h<0?Math.round(f('p',0,1,0)):h,g:f('g',GMIN,GMAX,GMIN),l:Math.round(f('l',0,1,0))}}
// la barra espaciadora también suelta
addEventListener('keydown',e=>{if(e.key!==' '||e.target.closest&&e.target.closest('input,button,textarea,a')||CM.on||pesan())return;e.preventDefault();soltar()});

/* ================= vistas de partida y piezas que se manejan ================= */
// de frente y desde arriba, con el montaje de lado a lado: la vista elegida el 30 dic 2026 (de una captura salen el punto de vista y el encuadre). En el móvil de pie, de frente el carril, de casi dos metros, saldría diminuto: ahí se mira un poco de lado, lo justo para que el carrito, la puerta y la distancia entre ellos se vean bien
const VW={S:[-.009,.57],T:[-.80,.42],P:[-.009,.57]};
// el brazo llega por la izquierda; en el móvil de pie, que lo mira más de lado, algo más desde atrás, para que se vea el pulgar en el pulsador
function layout(){box.classList.toggle('alto',TALL);CM.sync();vieneIZ(TALL?1.90:1.68);wSync()}
// mirada desde detrás del codo, la mano no se ve (fai_mav.js): su sombra tampoco
BAKE.mueve=(f=>()=>{MIZ.g.visible=MIZ.ve()>.004;f()})(BAKE.mueve);
const cerca=(x,y,z,d,a,e)=>()=>[MO.localToWorld(V3(mm(x),mm(y),mm(z))),d,a,e];
const KEYS={pue:{grab(h){if(!libre())return null;const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const x0=p.x,g0=S.g;return {move(){const q=planePt(n,h.point);if(q)setG(g0+(q.x-x0)*100)}}},dbl:()=>[PUE.localToWorld(V3(0,.118,-.072)),.36,-.42,.42]},car:{tap:soltar,des:1,dbl:()=>[CAR.localToWorld(V3(.065,.030,0)),.46,-.30,.48]},dis:{tap:soltar,des:1,dbl:()=>[DIS.g.getWorldPosition(V3()).add(V3(0,-.012,0)),.38,-.46,.30]},cro:{dbl:()=>[TMG.localToWorld(V3(0,.066,.060)),.44,TMG.rotation.y,.30]},pol:{dbl:cerca(1512,112,0,.34,.62,.36)},mas:{tap:pesar,des:1,dbl:()=>PSR.u?vBal():[MAS.localToWorld(V3(0,.05,0)),.34,.30,.14]},reg:{dbl:()=>[MO.localToWorld(V3(mm(10*D.g),mm(NEW.yr),-.040)),.30,0,.85]}};
for(const k in CRN.T){tag(CRN.T[k].B,k);teclaV(k,()=>mandoC(k),'cro')}
tag(PB,'pue');tag(CB,'car');tag(ATD,'car');tag(DIS.B,'dis');tag(DIS.P,'dis');tag(DIS.C,'dis');tag(EMB.P,'dis');tag(CRN.B,'cro');for(const q of CRN.VM)q.userData.k='cro';tag(UPO,'pol');tag(RUE.B,'pol');tag(MB,'mas');tag(REG,'reg');tag(BQB,'cro');
const HLG={pue:[PB]};
// el encuadre es el mismo con cualquier posición de la puerta; en el ordenador cuenta con el portapesas en el suelo, y en el móvil, con el principio de su caída
for(const g of[PUE,CAR,MAS,CAL_T,...LPU.map(o=>o.c.B.g),HLZ.B.g,HLF.B.g])g.userData.noFit=true;
// de frente cuentan también la mano, sin su manga, y algo de aire al otro lado: así queda como en la vista elegida (30 dic 2026)
DESK.more=()=>{const o=[],q=(x,y,z)=>o.push(MO.localToWorld(V3(mm(x),y,mm(z))));for(const z of[-14,14])q(TALL?1550:1655,-.02,z);if(!TALL)for(const y of[.03,.19])for(const z of[0,110])q(-280,y,z);return o};

// En el móvil de pie, la vista inicial mira el carril en diagonal y desde cerca. De frente, para verlo entero, hay que ponerse bastante más atrás: al alejarse, la cámara llega hasta donde haga falta desde el ángulo en que se mira, y con el montaje en el centro
zoomA=(z=>(x,y,nd)=>{const d=D0,t=TG0.clone(),v=nd>dist&&D0?fitDesk({az,el}):null;if(v){D0=Math.max(D0,v.dist*.88);TG0.copy(v.tg)}z(x,y,nd);D0=d;TG0.copy(t)})(zoomA);
// lo que se dibuja encima sin ser una pieza: ni da sombra ni se refleja en la mesa
const capa=(par,g,m,o)=>{const q=new THREE.Mesh(g,m);q.userData.noFis=true;q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};par.add(q);return q},plano=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:lin(c),toneMapped:false,depthTest:false,transparent:true},o));
/* ================= la cota de s y la de la pantalla ================= */
// Solo con «Visualizar distancias y fuerzas» (30 dic 2026)
// s va del centro de la pantalla en reposo a la puerta
const COT=new THREE.Group();COT.userData.noFit=COT.userData.noFis=true;MO.add(COT);RF.hide.push(COT);
// La letra mide siempre lo mismo en la pantalla y las líneas nunca menos de un píxel
const letra=(t,h,c)=>{const k=220,cv=document.createElement('canvas');cv.width=Math.round(k*(t.length>1?1.35:.8));cv.height=k;const x=cv.getContext('2d'),T=new THREE.CanvasTexture(cv),pin=()=>{x.clearRect(0,0,cv.width,cv.height);x.textBaseline='alphabetic';x.lineJoin='round';const F=t.length>1?[['Δ','400 '+k*.66+'px KaTeX_Main, Georgia, serif'],['s','italic 400 '+k*.80+'px KaTeX_Math, Georgia, serif']]:[['s','italic 400 '+k*1.0+'px KaTeX_Math, Georgia, serif']];let w=0;for(const f of F){x.font=f[1];w+=x.measureText(f[0]).width}let X=(cv.width-w)/2;for(const f of F){x.font=f[1];x.fillStyle=c;x.fillText(f[0],X,k*.70);X+=x.measureText(f[0]).width}T.needsUpdate=true};T.encoding=THREE.sRGBEncoding;T.minFilter=THREE.LinearMipMapLinearFilter;pin();FONTS.push(pin);if(document.fonts&&document.fonts.load)Promise.all(['italic 40px KaTeX_Math','40px KaTeX_Main'].map(f=>document.fonts.load(f))).then(()=>{pin();invalidate()}).catch(()=>{});const q=new THREE.Sprite(new THREE.SpriteMaterial({map:T,depthTest:false,transparent:true,toneMapped:false,sizeAttenuation:false}));q.scale.set(h*cv.width/cv.height,h,1);q.center.set(.5,.10);q.renderOrder=16;q.raycast=()=>{};return q};
const fina=c=>{const m=plano(c),u={uPxH:{value:.001}};HILOS.push(u);m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='uniform float uPxH;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);{float q=1.35*uPxH*-mvPosition.z;vec3 n=normalize(normalMatrix*normal);mvPosition.xyz+=n*q;}gl_Position=projectionMatrix*mvPosition;')};return m};
const acota=(par,c)=>{const g=new THREE.Group();par.add(g);const ci=new THREE.CylinderGeometry(1,1,1,8,1,true).rotateZ(-Math.PI/2).translate(.5,0,0),ve=new THREE.CylinderGeometry(1,1,1,8,1,true).translate(0,.5,0),co=new THREE.ConeGeometry(1,1,16,1).translate(0,-.5,0).rotateZ(-Math.PI/2),m=fina(c),p=plano(c);return {g,l:capa(g,ci,m,14),a:capa(g,co,p,14),b:capa(g,co,p,14),e:capa(g,ve,m,13),f:capa(g,ve,m,13)}};
const pcota=(o,x0,x1,y,z,ya,yb,h)=>{const r=1e-5;o.g.position.set(mm(x0),mm(y),mm(z));const w=mm(x1-x0);o.l.position.x=h*.9;o.l.scale.set(Math.max(1e-6,w-1.8*h),r,r);o.a.position.x=w;o.a.scale.set(h,h*.22,h*.22);o.b.position.x=0;o.b.scale.set(-h,h*.22,h*.22);o.e.position.set(0,mm(ya-y),0);o.e.scale.set(r,mm(y-ya+4),r);o.f.position.set(w,mm(yb-y),0);o.f.scale.set(r,mm(y-yb+4),r)};
// de un naranja vivo: sobre la mesa azul, en azul no se veía
const AZC='#d9480f',CS=acota(COT,AZC),CD_=acota(COT,AZC),LS=letra('s',.029,AZC),LD=letra('Δs',.029,AZC);LD.center.set(.06,.42);COT.add(LS,LD);
function cota(){const g=10*D.g,on=D.f===0,y=240;pcota(CS,XF0,g,y,-74,NEW.yf+2,PHN.yb+UBO.h+2,.0125);LS.position.set(mm((XF0+g)/2),mm(y)+.004,mm(-74));CD_.g.visible=LD.visible=on;if(on){const w=DSP/2;pcota(CD_,XF0-w,XF0+w,NEW.yf+34,-96,NEW.yf+1,NEW.yf+1,.0100);LD.position.set(mm(XF0+w)+.012,mm(NEW.yf+34),-.096)}}

/* ================= el haz de la puerta (vista añadida: en el laboratorio no se ve) ================= */
// Cuando la pantalla lo corta, no llega al brazo de arriba
const HAZ=new THREE.Group();HAZ.visible=false;HAZ.userData.noFit=true;PUE.add(HAZ);const YHZ=mm(PHN.yb+UBO.a),HZ=(()=>{const g=new THREE.CylinderGeometry(1,1,1,10,1,true).translate(0,.5,0),k=(c,o,n)=>capa(HAZ,g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true,opacity:o,depthWrite:false}),n),a=k('#ff3a24',.95,10),b=k('#ff5a3c',.22,9);for(const q of[a,b])q.position.set(0,YHZ,mm(PHN.zh));return [a,b]})();
const corta=()=>Math.abs(CAR.position.x+mm(NEW.xf)-PUE.position.x)<HP.ds/2;
function haz(){const l=corta()?mm(NEW.yf-.6)-YHZ:mm(UBO.g-1.4);HZ[0].scale.set(.00045,l,.00045);HZ[1].scale.set(.0014,l,.0014)}

/* ================= las fuerzas (vista añadida: en el laboratorio no se ven) ================= */
// Rojo, el peso del portapesas; naranja, la tensión del hilo, que tira igual del carrito que del portapesas: m1 (g − a), algo menos que el peso mientras acelera; violeta, la velocidad del carrito
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;MO.add(AG);RF.hide.push(AG,HAZ);
const A_P=flecha(AG,'peso'),A_T=flecha(AG,'hilo'),A_C=flecha(AG,'hilo'),A_V=flecha(AG,'vel');
// el hilo tira mientras el portapesas no está en el suelo
const tira=()=>D.f===0||D.f>3?1:D.f===1&&D.d<PM_.Ds?1-(D.t>D.L.tau?D.L.a:0)/GR:0;
function augStep(){AG.visible=!PSR.u;const k=.150,q=.0030,T=tira(),m=MAS.position,c=CAR.position;A_P.pon(V3(m.x,m.y+.003,m.z),V3(0,-k,0),q);A_T.pon(V3(m.x,m.y+mm(HPN),m.z),V3(0,k*T,0),q);A_C.pon(V3(c.x+mm(NEW.xf),mm(NEW.yh),0),V3(k*T,0,0),q);A_V.pon(V3(c.x+mm(NEW.xf),mm(NEW.yh)+.092,0),V3(D.f===1?D.v/(S.l?LENTO:1)*.22:0,0,0),q)}
function augSync(on){AG.visible=HAZ.visible=on;COT.visible=on&&!CM.on&&!PSR.on;if(on)augStep()}
// aviso de que el hilo se ha salido de la polea: la rueda se ve en ámbar, como antes
const AVI=new THREE.Group();AVI.visible=false;AVI.userData.noFit=AVI.userData.noFis=true;RUE.g.add(AVI);RF.hide.push(AVI);capa(AVI,new THREE.TorusGeometry(mm(PLN.R)+.0022,.0022,12,48),plano('#f59a1c'),13);capa(AVI,new THREE.CircleGeometry(mm(PLN.R),40),plano('#f59a1c',{opacity:.55,side:THREE.DoubleSide}),13);

/* ================= las dos ventanas del cronómetro que miden y, a su derecha, la regla en la puerta ================= */
const UPY=V3(0,1,0),FCL=new THREE.Color('#d9d8d2'),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// desde arriba, sobre la regla, a la altura de la puerta; la raya roja marca su centro. Lo que pasa por encima no se dibuja
const RAY=rayaR(MO,2),RZ1=rz('La regla del carril, a la altura de la puerta','r1'),PIN=mkPin('pinL','','La regla en la puerta y las dos lecturas del cronómetro',{cls:'lect fix',draw(br){const c0=V3(mm(10*D.g),mm(NEW.yr),mm(-41.7)),c=MO.localToWorld(c0.clone()),o=[COT,AG,HAZ].map(g=>[g,g.visible]),r=rectIn(RZ1,br,2),e=2*RAY.px(r,.0520),h=.0520*r.h/Math.max(1,r.w);if(otraVez(r,[D.g]))return;for(const [g] of o)g.visible=false;RAY.pon(0,c0.x,c0.y+.0011,c0.z-h*.275,e,h*.45,-Math.PI/2);RAY.pon(1,c0.x,c0.y+.0011,c0.z+h*.35,e,h*.30,-Math.PI/2);RAY.g.visible=true;drawOrtho(r,c,V3(0,-1,0),V3(0,0,-1),.0520,{rep:2,near:.0022,far:.010,bg:FCL,e:['x',MO.localToWorld(V3(0,0,0))]});RAY.g.visible=false;for(const [g,v] of o)g.visible=v}});
const F1=fig('Regla en la puerta (cm)',RZ1,'f1'),F2=document.createElement('div');F2.className='dos';F2.append(fig('<i>t</i> (s)',CRN.DD[2].dom(),'f2'),fig('Δ<i>t</i> (s)',CRN.DD[3].dom(),'f3'));PIN.el.append(F2,F1);

/* ================= medir la anchura de la pantalla, con el calibre ================= */
// La pantalla va tumbada, por detrás del carril: el calibre la abraza desde atrás, tumbado y con la cara rotulada hacia arriba, y se mira desde arriba. Solo con el carrito sujeto
const FIL=Math.round(HP.ds*20000)/20,ZCA=-106,CM=calFis({lo:()=>FIL,ab:14,sal:V3(0,.050,0),
 m:()=>mul(CAR.matrixWorld,MX(mm(NEW.xf-FIL/2),mm(NEW.yf-NEW.yc)-.0015,mm(ZCA),-Math.PI/2)),via:()=>[MO.localToWorld(V3(.300,.330,.130)),MO.localToWorld(V3(.110,.300,-.060))],puede:libre,toca:()=>SON.golpe('pesa',{v:.013,r:1.9,pos:CM.g.position}),
 v(){const K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,q=CAR.localToWorld(V3(mm(NEW.xf+10),mm(NEW.yf-NEW.yc),mm(-88)));return CAM.aspect>1?[q,Math.max(.30,.27/K),-.16,.92]:[q,.185/K,-.16,.92]},
 open(){USO.ev('calibre');sig()},close(){sig()}});
Object.assign(KEYS,CM.keys);
/* ================= pesar lo que cuelga, en la balanza (pesc.js) ================= */
// El portapesas, con sus pesas, se descuelga del lazo del hilo, pasa por delante del carril y se posa en el plato. El carrito no se mueve: lo sujeta el disparador. RPS(): por dónde va
const vBal=()=>[BAL.plato().add(V3(-.002,.030,.022)),CAM.aspect>1?.30:.36/Math.min(1,CAM.aspect/.75),BAL.g.rotation.y-.10,CAM.aspect>1?.66:.56],
 RPS=()=>{const x=mm(PLN.xe)+RGA_,b=MO.worldToLocal(BAL.plato());return [V3(x,YP0,0),V3(x+.018,YP0+.004,.010),V3(x+.030,YP0+.060,.075),V3(x-.060,YP0+.150,.150),V3(1.02,.175,.172),V3(.62,.160,.170),V3(b.x+.052,.098,b.z+.006),b]},
 PSR=pesAqui({b:BAL,dur:1.9,espera:.22,W:()=>(HP.mp1+HP.mh)*1000,listo:libre,open(){USO.ev('pesar');sig()},close(){sig()},llega(q){SON.golpe('pesa',{v:q?.020:.010,r:q?1.7:2.1,pos:q?BAL.g.position:MAS.position})},vista:vBal}),pesan=()=>PSR.on||PSR.u>0;
function pesar(){if(PSR.on)PSR.hide();else if(libre()&&!CM.on)PSR.show()}
Object.assign(KEYS,PSR.keys);

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',fg_=v=>(v*1000).toFixed(1).replace('.',',')+' ± 0,1 g';
const FSL=mcSl(()=>({l:()=>'<span>Puerta</span>',n:'Posición de la puerta',a:GMIN,b:GMAX,s:.01,f:.1,g:()=>S.g,w:setG,hl:'pue'}));MC.push(()=>{const b=!libre()||CM.on||pesan();if(FSL._b!==b){FSL._b=b;for(const q of FSL.querySelectorAll('input,button'))q.disabled=b;FSL.classList.toggle('off',b)}});
const FAC=mcActs([{go:true,h:()=>'<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 L10 6 L2 10.800 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg><span>Soltar</span>',on:soltar,off:()=>!libre()||CM.on||pesan()},{h:()=>'<span>0,2×</span>',on:lenta,act:()=>S.l,off:()=>CM.on||pesan()}]);FAC.children[1].classList.add('len');{const b=FAC.children[1].querySelector('button');b.title='Cámara lenta: el carrito va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real'}
// lo que se mide en el montaje y, en la misma fila, el dato que no se mide
const FMD=mcActs([{h:()=>CM.on?IB+'<span>Volver</span>':'<span>Medir Δ<i>s</i></span>',on:()=>CM.on?CM.hide():CM.show(),off:()=>!libre()||pesan()},{h:()=>PSR.on?IB+'<span>Colgar</span>':'<span><span>Pesar</span> <i>m</i><sub>1</sub></span>',on:pesar,off:()=>!libre()||CM.on}]);FMD.classList.add('med2');
{const d=document.createElement('div');d.className='mdat';d.innerHTML='<span><i>m</i><sub>2</sub>: <span>carrito</span></span><b>'+fg_(HP.m2)+'</b>';FMD.appendChild(d)}
{const T=partes([['1','espacio<span class="pc"> y tiempo</span>'],['2','velocidad<span class="pc"> y tiempo</span>']],()=>S.p,setP);MC.push(()=>{const b=!libre();if(T._b!==b){T._b=b;for(const q of T.querySelectorAll('button'))q.disabled=b}})}
{const f=()=>{const h=parteH();if(h>=0)setP(h)};f();addEventListener('hashchange',f)}cota();
limpio();
RECU.on=true; // de cerca, cuando ya se lee en el aparato, su recuadro se retira; el de la regla no (rep: 2), porque solo él lleva la raya roja que dice dónde se lee
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,VAI,MO,CDI,vieneIZ,MIZ,MDE,MQF,KE0,TEC,mandoC,VW,XF0,GMIN,GMAX,BQT,fitDesk,TPN,TBO,MF,MQ,lin,HP,D,NEW,PM_,AC0,GR,XC,CAR,CB,PUE,PB,RUE,UPO,MAS,MB,DIS,EMB,SOP,RAI,REG,TMG,CRN,CTB,LPU,HL1,HL2,HL3,HL4,HL5,HLZ,HLF,FLH,FLV,HAR,COT,HAZ,AG,A_P,A_T,A_C,A_V,AVI,CM,FIL,CAL_T,BAL,PSR,LZO,RPS,pesar,vBal,setG,setP,soltar,lenta,lanza,enD,enT,wSync,applyState,quieto,cables,rutaP,CLP,CLT,clt,cota,larg};
LNG.mas({'Parte':'Part','Montaje en 3D: un carril de aluminio de metro y medio con una regla, por el que rueda un carrito. Un hilo lo une, por encima de una polea, a un portapesas que cuelga fuera de la mesa. Un disparador de cable sujeta el carrito; una pantalla negra que lleva detrás corta el haz de una puerta fotoeléctrica en forma de horquilla, que se corre a lo largo del carril. Un cronómetro digital de cuatro ventanas, con cifras rojas, mide el tiempo hasta el corte y lo que dura. En la mesa, un calibre y una balanza':'3D setup: an aluminium track a metre and a half long with a ruler, along which a cart rolls. A thread joins it, over a pulley, to a weight hanger that hangs off the table. A cable release holds the cart; a black flag at its back cuts the beam of a fork-type light gate, which slides along the track. A digital timer with four windows and red digits measures the time until the beam is cut and how long it lasts. On the table, a caliper and a balance','Leyes de Newton':'Newton’s laws','distancias y fuerzas':'distances and forces',': espacio':': distance',': velocidad':': velocity','y tiempo':'and time','Espacio':'Distance','Velocidad':'Velocity','Puerta':'Gate','Soltar':'Release','0,2×':'0.2×','Medir Δ':'Measure Δ','Volver':'Back','Pesar':'Weigh','Colgar':'Hang','carrito':'cart','Regla en la puerta (cm)':'Ruler at the gate (cm)','El nonio del calibre, ampliado':'The caliper’s vernier, enlarged','El nonio del calibre, de cerca':'The caliper’s vernier, close up','Nonio (0,05 mm)':'Vernier (0.05 mm)','Posición de la puerta':'Position of the gate','Bajar: Posición de la puerta':'Down: Position of the gate','Subir: Posición de la puerta':'Up: Position of the gate','La regla en la puerta y las dos lecturas del cronómetro':'The ruler at the gate and the two timer readings','La regla del carril, a la altura de la puerta':'The track ruler, at the gate','Cámara lenta: el carrito va a la quinta parte de velocidad y el cronómetro sigue midiendo el tiempo real':'Slow motion: the cart moves at one fifth of the speed and the timer still measures the real time'});LNG.ini();USO.ini('newton');
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({car:1,dis:1,mas:1});
// la luz del carrito, la polea y la pesa, en menos puntos (fis_flu.js)
pocaLuz(.006,CB,RUE.B,MB);
