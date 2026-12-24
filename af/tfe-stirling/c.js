/* ================= estado y física ================= */
// Modelo de tipo Schmidt del motor: el desplazador reparte el aire entre el extremo caliente y el frío con 90° de adelanto sobre el émbolo; V va de 32 a 44 cm³. Ajustado al motor del laboratorio y a la tabla del fabricante: sin carga, unas 945 min⁻¹ con T1 ≈ 150 °C y T2 ≈ 54 °C, y la presión oscila unos 570 hPa, 130° por delante del volumen: unos 0,40 J por ciclo. Al frenar, T1 sube, T2 baja, el ciclo crece algo, el rozamiento por ciclo baja linealmente con n y el motor se para con unos 22·10⁻³ N·m
const PHY={VD:24,Vhd:2,Vcd:2,Vr:4,om:.25,kap:.15,eps:3.72,nL:255,q:3,c:.157,I:4e-4,NP:120,push:40,gu:.42},MMX=.025,DPI=2*Math.PI,SLW=60; // SLW: lo que frena la imagen la cámara lenta
// Lo que cambia de un montaje a otro y se conserva durante la sesión: temperatura (°C) y presión (hPa) del laboratorio, trabajo del ciclo, rozamiento y temperatura del foco caliente respecto de los de referencia
function newLab(){const u=a=>(rnd()-.5)*2*a;return {Ta:21.4+2*rnd(),p:936+12*rnd(),kw:1+u(.010),kf:1+u(.025),dT:u(1.5)}}
let LAB=newLab();const SESV=2;
const T1SS=n=>150+LAB.dT+.07*(945-n)-4*Math.exp(-n/120),T2SS=n=>38+20*(1-Math.exp(-n/600));
// un ciclo a n vueltas por minuto con temperaturas T1 y T2 (°C): presión (hPa) en NP puntos del giro; p = p0 + a·dp, donde p0 solo depende de V y no encierra área. El aire del extremo caliente está bastante más caliente que el termopar (eps), y más cuanto más despacio gira
const CY={p0:new Float64Array(PHY.NP),dp:new Float64Array(PHY.NP),W:0};
function ciclo(T1,T2,n){const H=PHY,N=H.NP,p0=CY.p0,dp=CY.dp,Tc=T2+273.15,Th=Tc+H.eps*(1+.3*(1-n/945))*Math.max(0,T1-T2),Tm=(Th+Tc)/2,Tw=Tc+H.om*(Th-Tc),s=n>0?1/(1+Math.pow(H.nL/n,H.q)):0;let m=0,m0=0;
 for(let i=0;i<N;i++){const t=DPI*i/N,sn=Math.sin(t),Vw=6*(1-Math.cos(t)),V=32+Vw,f=Math.pow(38/V,H.kap),a=f/((H.VD*(1+sn)/2+H.Vhd)/Th+(H.VD*(1-sn)/2+H.Vcd)/Tc+Vw/Tw+H.Vr/Tm),b=f/(V/Tm);dp[i]=a;p0[i]=b;m+=a;m0+=b}
 m/=N;m0/=N;let mm_=0,W=0;for(let i=0;i<N;i++){const b=p0[i]*m/m0,d=(dp[i]-b)*s*LAB.kw;p0[i]=b;dp[i]=d;mm_+=b+d}const g=LAB.p*N/mm_;for(let i=0;i<N;i++){p0[i]*=g;dp[i]*=g}
 for(let i=0;i<N;i++){const j=(i+1)%N;W+=(dp[i]+dp[j])/2*6*(Math.cos(DPI*i/N)-Math.cos(DPI*j/N))}CY.W=W*1e-4;return CY.W} // hPa·cm³ = 1e-4 J
PHY.k=(()=>{const L=LAB;LAB={Ta:22,p:945,kw:1,kf:1,dT:0};const w=ciclo(T1SS(945),T2SS(945),945);LAB=L;return (w-PHY.c)/945})(); // sin carga, el rozamiento se lleva todo el trabajo del ciclo a 945 min⁻¹
const pAt=(t,a)=>{const N=PHY.NP,u=((t/DPI)%1+1)%1*N,i=Math.floor(u)%N,j=(i+1)%N,f=u-Math.floor(u);return CY.p0[i]*(1-f)+CY.p0[j]*f+a*(CY.dp[i]*(1-f)+CY.dp[j]*f)},vAt=t=>32+6*(1-Math.cos(t));
const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return (u-3)/.7071};
// p: parte (1, sin carga; 2, con carga); u: tornillo del freno (0 a 1); dT: la pantalla de en medio da ΔT; fu: mechero encendido; len: cámara lenta; k: archivos guardados
// o: el osciloscopio, con CH1 a 1 V por cuadro y CH2 a 0,5 V, los dos en alterna, 20 ms por cuadro y la pantalla partida del modo XY; sm: medidas apagadas
const osI=()=>Object.assign(osIni({c:[{on:1,v:7,p:1,ac:1,inv:0},{on:1,v:6,p:-1,ac:1,inv:0}],t:osT(.02),x:0}),{xy:1,off:0,sm:0}),initState=()=>({p:1,u:0,dT:false,fu:true,len:false,k:0,o:osI()});
let S=initState();
// lo que se mueve: th, giro; w, velocidad (rad/s); T1, T2; a, fl: derivas lentas del ciclo y de la llama; im: impulso que se le está dando; tv: giro que se dibuja; ph: inclinación del freno; ll: cuánto arde la llama; vt: tiempo de la imagen
const D={th:0,w:0,T1:22,T2:22,a:1,fl:0,im:0,tv:.4,t0:.4,ph:0,phv:0,ll:1,vt:0,sl:0,tn:9,ts:9,tz:9,n:0,uu:0,av:null,led:0,Mb:0};
const nrev=()=>D.w*30/Math.PI,Mset=()=>S.p===2?MMX*S.u:0;
function fisica(dt){const n=nrev(),M=Mset();D.a+=-(D.a-1)/4*dt+.002*Math.sqrt(dt/2)*gauss();D.fl+=-D.fl/8*dt+.4*Math.sqrt(dt/4)*gauss();
 // mientras se calienta, la pared va por delante de lo que marca el termopar
 const s1=S.fu?T1SS(n)+D.fl:LAB.Ta,s2=S.fu?T2SS(n):LAB.Ta+(D.T1-LAB.Ta)*.12,ad=S.fu?PHY.gu*Math.max(0,140-D.T1):0;ciclo(D.T1+ad,D.T2,n);
 const Wp=CY.W*D.a,Wr=(PHY.c+PHY.k*n)*LAB.kf,Mb=M*Math.tanh(D.w/3),q=(Wp-Wr)/DPI-Mb;if(D.im>0){D.im-=dt;D.w=Math.max(D.w,PHY.push*(1-Math.max(0,D.im)/.32))}else if(D.w<.6&&q<=0)D.w=0;else D.w=Math.max(0,D.w+q/PHY.I*dt);
 D.th=(D.th+D.w*dt)%(DPI*1000);D.T1+=(s1-D.T1)/(S.fu?30:38)*dt;D.T2+=(s2-D.T2)/32*dt;D.Mb=Mb}
// en régimen, con el freno en M (N·m)
function regimen(){const p=S.p,f=S.fu;S.fu=true;D.w=945*Math.PI/30;D.T1=T1SS(945);D.T2=T2SS(945);for(let i=0;i<5200;i++){D.a=1;D.fl=0;fisica(.05)}S.fu=f;S.p=p}
/* ----- archivo que guarda el osciloscopio: 10 000 muestras, una cada 100 µs, de CH1 (volumen, 1 V = 2,4 cm³) y CH2 (presión, 1 V = 329 hPa), con los dos canales en alterna: oscilan en torno a cero, y eso no cambia el área del ciclo ----- */
function archivo(sello){const N=10000,dt=1e-4,w=D.w,f=w/DPI,q=(v,l)=>(Math.round(v/l)*l).toFixed(2);let t=D.th%DPI,a=D.a*(1+.008*gauss()),c0=Math.floor(t/DPI);
 const L=['Save Time: '+sello,'Model: 2CH digital oscilloscope','Units:(mV)','CH1: volumen V (1 V = 2,4 cm3)   CH2: presion p (1 V = 329 hPa)','Frequency: F='+f.toFixed(2)+'Hz','Period: T='+(f>0?(1000/f).toFixed(2):'?')+'ms','Time interval : 100.00000uS','Data points: '+N,'Number\tTime(ms)\tCH1_Voltage(mV)\tTime(ms)\tCH2_Voltage(mV)'];
 for(let i=0;i<N;i++){const c=Math.floor(t/DPI);if(c!==c0){c0=c;a=D.a*(1+.008*gauss())}const u1=(vAt(t)-38)/2.4*1000-16+14*gauss(),u2=(pAt(t,a)-LAB.p)/.329+43+9*gauss(),z=(i*dt*1000).toFixed(2);L.push((i+1)+'\t'+z+'\t'+q(u1,40)+'\t'+z+'\t'+q(u2,20));t+=w*dt*(1+.002*gauss())}
 return L.join('\r\n')+'\r\n'}

/* ================= lo que mide el osciloscopio ================= */
// CH1 es el volumen (1 V = 2,4 cm³) y CH2, la presión (1 V = 329 hPa), tal como salen del medidor p-V-n-T
const OSE={per:0,n:.016,v:(i,t)=>{const a=t*D.w;return i?(pAt(a,D.a)-LAB.p)/329+2.6:(vAt(a)-32)/2.4}};
let TR=null,CONG=null;const OAV={t:0,m:null};
// una pasada: las señales, la figura XY y las medidas
function adq(){const o=S.o;if(o.run||!TR){OSE.per=D.w>.5?DPI/D.w:0;TR=osPasa(o,OSE,TR);const N=PHY.NP,X=[],on=OSE.per>0,q=[0,1].map(i=>{let m=0;for(let j=0;j<N;j++)m+=OSE.v(i,j/N*(OSE.per||1));return o.c[i].ac===1?m/N:0}),k=(i,v)=>o.c[i].ac===2?0:(v-q[i])*(o.c[i].inv?-1:1);if(on)for(let j=0;j<N;j++){const t=j/N*OSE.per;X.push([k(0,OSE.v(0,t))+.012*gauss(),k(1,OSE.v(1,t))+.006*gauss()])}TR.xy=X;TR.k=k;
  // medidas: periodo, frecuencia, valor medio y de pico a pico de cada canal, y desfase entre las dos
  let c=0,s=0;for(let i=0;i<N;i++){const v=CY.p0[i]+D.a*CY.dp[i];c+=v*Math.cos(DPI*i/N);s+=v*Math.sin(DPI*i/N)}const rp=((Math.atan2(s,c)-Math.PI)%DPI+DPI)%DPI,co=(v,d)=>v.toFixed(d).replace('.',',').replace('-','−'),f=D.w/DPI,j=e=>1+e*gauss(),F=on?co(f*j(.0008),2)+' Hz':'?';
  TR.fz=F;TR.md={f:F,d:on?co(rp,3)+' rad,  '+co(rp/DEG,1)+'°':'?',c:[0,1].map(i=>{const Q=X.map(v=>v[i]),a=on?Math.min(...Q):0,b=on?Math.max(...Q):0,vd=OSV[o.c[i].v],p=o.c[i].p,ma=b/vd+p>4.05||a/vd+p<-4.05;return [['T',on?co(1000/f*j(.0008),2)+' ms':'?'],['f',F],['V',o.c[i].on?ma?'****':co((on?(i?43:-16)*j(.06):.8*gauss()),1)+' mV':'----'],['Vpp',o.c[i].on?ma?'****':co(on?(b-a)*j(.002):.04,2)+' V':'----']]})}}
 pinta()}
function pinta(){if(!TR)return;const o=S.o,run=D.w>.5;TR.pt=S.len&&run&&o.run&&TR.k?[TR.k(0,OSE.v(0,D.tv/D.w)),TR.k(1,OSE.v(1,D.tv/D.w))]:null;const md=TR.md;if(o.sm)TR.md=null;OS.D.set({o,R:TR,E:OSE,msg:MO&&MO.msg,off:o.off});TR.md=md;OS.marcha(o.run&&!o.off)}
let MO=null;const camO=()=>{adq();mcSync();invalidate()};

/* ================= lo que se mueve ================= */
const LY=()=>LAY[TALL?'T':'S'],vz=V3();
// posición del mecanismo con el volante en t (0: volumen mínimo, muñequilla abajo); el volante gira en el sentido de las agujas del reloj
const LRX=.0297,mec=t=>{const a=-Math.PI/2-t,px=CR*Math.cos(a),py=CR*Math.sin(a);return {a,px,py,yp:AY+py-Math.sqrt(LW*LW-px*px),xd:AX+px+Math.sqrt(LD*LD-py*py)+LRX}};
let NIT=null;function postura(t0,t1){const G=GIR,ab=Math.abs(t1-t0),ni=ab<.14;for(let i=0;i<=KF;i++){const q=mec(t0+(t1-t0)*i/KF);G.uPY.value[i]=q.yp-.0080;G.uDX.value[i]=q.xd;if(i<KF){G.uRA.value[i].set(0,q.yp);G.uRB.value[i].set(q.px,AY+q.py)}}G.uGi.value.set((-Math.PI/2-(t0+t1)/2)%DPI,ab);GDS.position.x=(G.uDX.value[0]+G.uDX.value[KF])/2;
 if(ni!==NIT){NIT=ni;G.uAl.value=ni?1:.19;G.uNC.value=ni?1:KF;G.uDW.value=.17;for(const q of DESP.g)q.visible=ni;for(const q of DESP.m)q.visible=!ni}}
// el freno: la aguja se inclina hasta que el par de la pesa iguala al de rozamiento, y tiembla mientras el eje gira
function freno(dt){const f=Math.asin(cl(D.Mb/MMX,0,1)),w0=11,z=.35;for(let q=dt;q>1e-6;q-=.008){const h=Math.min(q,.008);D.phv+=((f-D.ph)*w0*w0-2*z*w0*D.phv)*h;D.ph=cl(D.ph+D.phv*h,-.02,1.5)}const k=cl(D.w/40,0,1)*cl(D.ph/.06,0,1);D.tr=k*(.0036*Math.sin(D.vt*23)+.0026*Math.sin(D.vt*37.7+1)+.0016*Math.sin(D.vt*61+2));return D.ph+D.tr}
let LPH=-9;function mueveFreno(dt){if(S.p!==2)return false;const f=freno(dt)+GOL.y(3.2,2.2,.016);if(Math.abs(f-LPH)<4e-4)return false;const a=LPH;LPH=f;ponFreno(f);return true}
function tuerca(){GTU.rotation.x=S.u*22+GOL.y(9,6,.02)}
/* ----- pantallas del medidor ----- */
function pantallas(dt){D.tn+=dt;D.ts+=dt;const n=nrev();if(D.tn>=.48){D.tn=0;const p4=s=>String(s).padStart(4,' ');DN.set(p4(Math.round(n+(n>5?(rnd()-.5)*2.4:0))));DT1.set(D.cal>0?' CAL':p4(Math.round(S.dT?D.T1-D.T2:D.T1)));const t=D.T2.toFixed(1);DT2.set(t.length<5?' '.repeat(5-t.length)+t:t);PIL[0].visible=!S.dT;PIL[1].visible=S.dT}
 if(D.ts>=(S.len?.06:.18)&&(D.w>.5||D.ts<8)){D.ts=D.w>.5?0:9;S.o.run?adq():pinta()}}
/* ----- cada imagen ----- */
function paso(dt){if(dt<=0)return true;if(dt>.25)dt=.25;for(let q=dt;q>1e-6;q-=.02)fisica(Math.min(q,.02));if(D.cal>0)D.cal-=dt;
 // la cámara lenta entra y sale poco a poco
 const s=S.len?1:0;D.sl+=cl(s-D.sl,-dt*1.6,dt*1.6);const fr=Math.pow(SLW,-D.sl);D.vt+=dt;D.vf=(D.vf||0)+dt*Math.max(fr,.10);
 const dg=D.w*dt*fr;D.tv+=dg;if(D.tv>1e4)D.tv-=DPI*Math.floor(D.tv/DPI);const t1=D.tv,ex=Math.min(dg,DPI*.98);if(dg>1e-7||NIT===null)postura(t1-ex,t1);
 // llama
 const ll=S.fu?1:0;if(D.ll!==ll){D.ll=cl(D.ll+(ll?dt*3.2:-dt*4.5),0,1);uFL.value=D.ll;LLG.visible=D.ll>.003}LLM.uniforms.uT.value=D.vf;LLM.uniforms.uA.value=D.ll;
 GOL.paso(dt);mueveFreno(dt);if(GOL.t<2.2)tuerca();for(const b of BOT){const q=b.t>0?1:0;b.t=Math.max(0,b.t-dt);b.z+=cl(q-b.z,-dt*16,dt*22);b.g.position.z=-.0022*b.z}
 pantallas(dt);suena(dt);aireStep(dt);if(D.led>0){D.led-=dt;LEU.visible=D.led>0&&Math.sin(D.led*38)>0}
 return D.w>0||D.ll>0||D.T1>LAB.Ta+.5||AUGON||GOL.t<4}
const sig=()=>{mcSync();invalidate()};
// piloto de la memoria USB
const LEU=new THREE.Mesh(new THREE.SphereGeometry(.0011,10,8),new THREE.MeshBasicMaterial({color:'#5dff6a',toneMapped:false}));LEU.applyMatrix4(mul(OS.F0,MX(.0713,.0189,.0300)));LEU.visible=false;LEU.userData.noFit=true;OS.g.add(LEU);
/* ----- lo que se puede hacer ----- */
const enG=(x,y,z)=>V3(x,y,z).applyMatrix4(GM.matrixWorld);
function impulsa(){if(D.im<=0&&D.w<PHY.push)D.im=.32;SON.empuja(enG(AX,AY,ZC));sig()}
function mechero(){S.fu=!S.fu;S.fu?SON.prende(enG(XBQ,YME,ZC)):SON.apaga(enG(XBQ,YME,ZC));sig()}
function pantalla(){S.dT=!S.dT;D.tn=9;boton(0);sig()}
// los pulsadores del medidor se hunden. Los de calibrar solo valen con el motor frío y el émbolo abajo: en marcha, el aparato avisa y sigue con la calibración que tenía
function boton(i){BOT[i].t=.12;SON.boton(V3(0,0,0).applyMatrix4(BOT[i].g.matrixWorld))}
function calibra(i){boton(i);D.cal=1.1;D.tn=9;sig()}
let tuU=0;function setU(u){u=cl(Math.round(u*1000)/1000,0,1);if(u===S.u||S.p!==2)return;S.u=u;tuerca();D.tu=true;if(Math.abs(u-tuU)>=.010){tuU=u;SON.rosca(enG(AX-.03,AY+.015,ZC+ZB))}sig()}
function guarda(){S.k=(S.k||0)+1;const d=new Date(),z=v=>String(v).padStart(2,'0'),n='stirling_'+z(S.k)+'.txt',s=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds());D.led=2.2;SON.tecla(OS.cen(),1);SON.pita(OS.cen());if(!S.o.off)MO.men('Guardado en USB: '+n,2600);bajar(n,archivo(s));sig()}
function bajar(n,t){try{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){}}
function lenta(on){S.len=!!on;D.ts=9;S.la=false;lenUi();sig()}
const lenB=$('#lenBtn'),lenUi=()=>{lenB.classList.toggle('on',S.len);lenB.setAttribute('aria-pressed',S.len)};lenB.onclick=()=>lenta(!S.len);
function setP(p){if(p===S.p)return;S.p=p;LPH=-9;D.ph=D.phv=0;montaF(p);SC.updateMatrixWorld(true);BAKE.request();if(touched)0;else{DESK.pts=null;DESK.res=null;camReset()}if(p===2)SON.pinza(enG(AX,AY,ZC+ZB));else SON.goma(enG(AX,HB,ZC+ZB),.8);invalidate();sig()}
GOL.L.push(k=>{SON.mesa(k);SON.cristal(enG(XBQ,HB+.03,ZC),.20*k,.62)});

/* ================= todo en su sitio ================= */
const VW={S:[0,.40],T:[0,.56],P:[0,.40]};
// el medidor de par (escala y freno) solo se monta en la parte 2
function montaF(p){GES.visible=GFR.visible=PES.g.visible=p===2;ponFreno(p===2?Math.max(0,D.ph):0);tuerca()}
function coloca(){const L=LY();for(const [g,q] of[[GM,L.e],[GV,L.v]]){g.position.set(q[0],0,q[1]);g.rotation.y=q[2]}OS.sit(...L.o);for(const k in CAB)CAB[k].B.g.visible=k===(TALL?'T':'S');montaF(S.p);postura(D.tv,D.tv)}
function layout(){coloca();SC.updateMatrixWorld(true);uFC.value.copy(enG(XBQ,YME+.0080,ZC))}
function applyState(){D.ll=S.fu?1:0;uFL.value=D.ll;LLG.visible=!!S.fu;D.sl=S.len?1:0;D.tn=D.ts=9;NIT=null;coloca();pantallas(0);adq();lenUi();invalidate()}
function reinicio(){S=initState();Object.assign(D,{ph:0,phv:0,im:0,tv:.4,led:0});D.cal=0;TR=null;regimen();if(AUGON)setAug(false);applyState();mcSync()}
// lo guardado del osciloscopio, comprobado
function osS(q){const d=osI(),n=(v,a,b,z)=>{v=+v;return isFinite(v)?cl(v,a,b):z};if(!q||!Array.isArray(q.c))return d;d.c=d.c.map((c,i)=>{const e=q.c[i]||{};return {on:e.on?1:0,v:Math.round(n(e.v,0,9,c.v)),p:n(e.p,-4,4,c.p),ac:Math.round(n(e.ac,0,2,1)),inv:e.inv?1:0}});if(!d.c[0].on&&!d.c[1].on)d.c[0].on=1;d.t=Math.round(n(q.t,osT(1e-3),osT(.5),d.t));d.x=n(q.x,-7.6,7.6,0);if(q.tr)d.tr={s:q.tr.s?1:0,l:n(q.tr.l,-20,20,0),e:q.tr.e?1:0,m:q.tr.m?1:0};d.xy=q.xy?1:0;d.sm=q.sm?1:0;d.ma=Math.round(n(q.ma,0,2,0));return d}
function sesLoad(s,x,f){if(!(x.Ta>18&&x.Ta<26&&x.p>920&&x.p<960&&Math.abs(x.kw-1)<.02&&Math.abs(x.kf-1)<.05&&Math.abs(x.dT)<3))return;LAB={Ta:+x.Ta,p:+x.p,kw:+x.kw,kf:+x.kf,dT:+x.dT};S={p:s.p===2?2:1,u:f('u',0,1,0),dT:!!s.dT,fu:true,len:!!s.len,k:Math.round(f('k',0,99,0)),o:osS(s.o)};regimen();D.ph=Math.asin(cl(D.Mb/MMX,0,1))}
regimen();

/* ================= el aire, a la vista ================= */
// Siempre el mismo aire, repartido según el volumen y la temperatura de cada parte: extremo caliente, holgura del desplazador, extremo frío, conducto y cilindro de trabajo. Cada partícula guarda su sitio en esa fila, así que se la ve pasar de un lado a otro, apretarse y separarse
const AIR=(()=>{const n=380,P=new Float32Array(3*n),C=new Float32Array(n),A=new Float32Array(n),Q=[];for(let i=0;i<n;i++)Q.push({s:(i+rnd())/n,r:Math.sqrt(rnd()),a:DPI*rnd(),p:DPI*rnd(),f:.6+.8*rnd()});const g=new THREE.BufferGeometry();for(const [k,a,c] of[['position',P,3],['aC',C,1],['aA',A,1]])g.setAttribute(k,new THREE.BufferAttribute(a,c));
 const uA={value:0},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uH:{value:800},uA},vertexShader:'attribute float aC,aA;uniform float uH;varying float vC,vA;void main(){vC=aC;vA=aA;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(uH*.0023/-p.z,2.5,30.);}',
  fragmentShader:'varying float vC,vA;uniform float uA;void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;float r=dot(q,q);if(r>1.||vA<.01)discard;float z=sqrt(1.-r);vec3 n=vec3(q,z);float l=.55+.52*clamp(dot(n,normalize(vec3(-.45,.65,.65))),0.,1.);vec3 c=mix(vec3(.10,.42,.92),vec3(1.,.30,.05),smoothstep(0.,1.,vC))*l+vec3(.55)*pow(max(0.,dot(n,normalize(vec3(-.35,.55,.75)))),20.);gl_FragColor=vec4(c,uA*vA*(1.-smoothstep(.72,1.,r)));}'}),o=new THREE.Points(g,m);
 // el volumen que ocupa: teñido según su temperatura. uX: extremos del desplazador; uY: base del émbolo
 const uX={value:new THREE.Vector3()},uK={value:1},v=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uX,uK,uA},vertexShader:'varying vec3 vP,vN,vV;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vV=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 vP,vN,vV;uniform vec3 uX;uniform float uK,uA;void main(){float e=1.-abs(dot(normalize(vN),normalize(vV))),t=0.,k=1.;if(vP.y<'+(HB+.0545).toFixed(4)+'){if(vP.x<'+(AX+.0180).toFixed(4)+'&&vP.y>uX.z)discard;}else{t=smoothstep(uX.x,uX.y,vP.x);k=vP.x>uX.x&&vP.x<uX.y?.45:1.;}gl_FragColor=vec4(mix(vec3(.12,.46,.95),vec3(1.,.27,.06),t*uK),uA*k*(.13+.34*e*e));}'});
 const T=[[.0150,.0452],[.0150,.1440],[.0146,.1492],[.0130,.1544],[.0100,.1584],[.0058,.1610],[0,.1619]],G=juntaG([lathe(T,.0028,40,{cell:.2}).applyMatrix4(TX(AX,AY,ZC)),lathe([[0,HB+.0152],[.0123,HB+.0152],[.0123,HB+.0540],[0,HB+.0540]],.0004,36,{cell:.2}).translate(AX,0,ZC),cyl(.0027,HB+.0150,HB+.0544,.0002,16,{cell:.2}).translate(AX+.0240,0,ZC)]),h=new THREE.Mesh(G,v);
 for(const [q,k] of[[h,18],[o,19]]){q.frustumCulled=false;q.visible=false;q.layers.set(6);q.renderOrder=k;q.userData.noFit=q.userData.noFis=true;GM.add(q)}return {o,h,g,P,C,A,Q,uA,uX,uK,m}})();
function airePos(){const H=PHY,t=D.tv,sn=Math.sin(t),q=mec(t),Tc=D.T2+273.15,Th=Tc+H.eps*Math.max(0,D.T1-D.T2),Tw=Tc+H.om*(Th-Tc),xl=q.xd,xr=xl+LDS,yb=q.yp-.0080,k=cl((D.T1-D.T2)/70,0,1),m=[(H.VD*(1+sn)/2+H.Vhd)/Th,H.Vr*.7/((Th+Tc)/2),(H.VD*(1-sn)/2+H.Vcd)/Tc,1.3/Tc,6*(1-Math.cos(t))/Tw],c=[0];let M=0;for(const v of m)M+=v;for(let i=0;i<5;i++)c.push(c[i]+m[i]/M);
 AIR.uX.value.set(xl+.002,xr-.006,yb);AIR.uK.value=k;const R=.0143,dome=r=>.0175*Math.sqrt(Math.max(0,1-(r/.0152)**2));
 for(let i=0;i<AIR.Q.length;i++){const e=AIR.Q[i],w=e.f*D.vf*DPI+e.p,J=.00050,jx=J*Math.sin(w),jr=J*Math.cos(1.37*w+e.p),j=3*i;let X=0,Y=0,Z=0,a=1,h=0;const u=z=>cl((e.s-c[z])/(c[z+1]-c[z]||1),0,1),ca=Math.cos(e.a),sa=Math.sin(e.a);
  if(e.s<c[1]){const r=e.r*R,x1=AX+.1440+dome(r)-.0012,x0=xr-.0130+dome(r)*.72+.0012;X=x1-u(0)*Math.max(.0004,x1-x0)+jx;Y=AY+(r+jr)*ca;Z=ZC+(r+jr)*sa;h=1}
  else if(e.s<c[2]){const v=u(1);X=xr-.0130-v*(xr-.0130-xl)+jx;Y=AY+.01505*ca;Z=ZC+.01505*sa;h=1-v}
  else if(e.s<c[3]){const r=e.r*R;X=xl-.0010-u(2)*Math.max(.0004,xl-.0010-(AX+.0452))+jx;Y=AY+(r+jr)*ca;Z=ZC+(r+jr)*sa}
  else if(e.s<c[4]){const v=u(3),y=AY-.0205-v*1.16*(AY-.0205-HB-.0146);X=AX+.0240+.0020*e.r*ca;Y=y;Z=ZC+.0020*e.r*sa;a=y<HB+.0150?0:1}
  else{const r=e.r*.0114;X=AX+(r+jr)*ca;Y=HB+.0162+u(4)*Math.max(0,yb-HB-.0174)+jx;Z=ZC+(r+jr)*sa;a=yb-HB<.0166?0:1}
  AIR.P[j]=X;AIR.P[j+1]=Y;AIR.P[j+2]=Z;AIR.C[i]=h*k;AIR.A[i]=a}
 for(const z of['position','aC','aA'])AIR.g.attributes[z].needsUpdate=true}
function aireStep(dt){const on=AUGON&&!WIN,A=AIR.uA,a0=A.value;A.value=cl(a0+(on?dt*3:-dt*4),0,.95);uHO.value=1-.72*A.value/.95;AIR.o.visible=AIR.h.visible=A.value>0;if(!AIR.o.visible)return a0>0;AIR.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));airePos();return true}
// con el aire a la vista, el motor va a cámara lenta: a su velocidad no se podría seguir. Al quitarlo, vuelve a como estaba
function augSync(on){if(on){AIR.o.visible=AIR.h.visible=true;if(!S.len){lenta(true);S.la=true}}else if(S.la)lenta(false);invalidate()}

/* ================= lo que se oye ================= */
// El motor: el aire que se comprime y se expande, y los toques de las bielas en cada vuelta. Va a la velocidad del motor
SON.bucle('mot',{g:.30,p:()=>enG(AX,AY,ZC),hace(sr){const V=16,L=Math.round(sr*60/945),N=L*V,d=new Float32Array(N),R=Math.random;let b=0,b2=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){const u=(i%L)/L,w=R()*2-1;b+=.14*(w-b);b2+=.018*(b-b2);if(k)d[i]=(b-b2)*(.22+.78*Math.pow(Math.abs(Math.sin(DPI*u)),1.4))*.34}
 const g=(k,t,f,a,td)=>{const i0=Math.round((k+t+(R()-.5)*.008)*L),n=Math.round(td*7*sr);for(let j=0;j<n;j++)d[(i0+j+N)%N]+=a*Math.exp(-j/sr/td)*Math.sin(DPI*f*j/sr)*Math.min(1,j/(sr*.0007))};
 for(let k=0;k<V;k++){const a=.82+.36*R(),c=.7+.6*R();g(k,.02,94+5*R(),.30*a,.017);g(k,.02,188,.11*a,.011);g(k,.52,76,.15*a,.015);g(k,.09,1320+160*R(),.055*c,.0024);g(k,.09,2850,.028*c,.0015);g(k,.59,1040+140*R(),.044*c,.0026);g(k,.59,2260,.020*c,.0015)}return d}});
SON.capa('sop',{r:'r',f:[['lowpass',560],['highpass',90]],g:.16,p:()=>enG(AX,AY,ZC)});SON.capa('lla',{r:'r',f:[['bandpass',230,.5],['lowpass',900]],g:.030,p:()=>enG(XBQ,YME,ZC)});SON.capa('roz',{r:'b',f:[['bandpass',2500,1.2],['highpass',1100]],g:.110,p:()=>enG(AX,AY,ZC+ZB)});SON.capa('ven',{r:'r',f:[['bandpass',430,.8]],g:.0052,p:()=>OS.cen()});
SON.empuja=p=>{SON.roce({r:'r',f:[['bandpass',420,.7]],v:.34,a:.05,d:.30,p});SON.goma(p,.5)};
SON.prende=p=>{for(const t of[0,.05])SON.roce({f:[['bandpass',4200,1.4]],v:.10,a:.001,d:.022,p,t});SON.roce({r:'r',f:[['lowpass',620]],v:.42,a:.035,d:.26,p,t:.10})};
SON.apaga=p=>{SON.metal(p,.42,1.25);SON.roce({r:'r',f:[['bandpass',760,.6]],v:.26,a:.006,d:.17,p})};
SON.rosca=p=>{SON.roce({f:[['bandpass',3500,3]],v:.075,a:.001,d:.012,p});SON.golpe([[1850,.010,.022],[2900,.006,.014]],1,p)};
SON.pita=p=>SON.golpe([[2740,.060,.14],[5480,.008,.09]],1,p,.03);SON.pinza=p=>{SON.goma(p,.9);SON.metal(p,.30,1.4)};
let sT=9,sCi=0;function suena(dt){const f=1-D.sl,v=cl(D.w/99,0,1.15);if(D.sl>.5&&D.w>.5){const c=Math.floor(D.tv/Math.PI);if(c!==sCi){sCi=c;const p=enG(AX,AY,ZC),z=c%2?.62:1;SON.golpe([[88,.20*z,.15],[176,.08*z,.10],[263,.03*z,.07]],1,p);SON.roce({f:[['bandpass',1150,1.6]],v:.10*z,a:.002,d:.030,p,t:.05})}}
 sT+=dt;if(sT<.07)return;sT=0;SON.marcha('mot',f*f*Math.pow(v,.8),Math.max(.05,D.w/98.96),.06);SON.pon('sop',D.sl>.5&&D.w>.5?Math.pow(Math.abs(Math.sin(D.tv)),1.3):0,1,.05);SON.pon('lla',D.ll*(.75+.5*rnd()),1,.10);SON.pon('roz',f*v*cl(D.Mb/.008,0,2.2)*(.7+.3*Math.sin(D.vt*31)),.9+.2*v,.03);SON.pon('ven',1)}

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const vis=(f,d,a=0,e=.30)=>()=>[f(),d,a,e],enV=(u,v,z=0)=>V3(pX(u),pY(v),z).applyMatrix4(GV.matrixWorld),TOC=xyTocar(OS,{o:()=>S.o,E:()=>OSE,al(q,p){q==='muesca'?SON.muesca(p):q==='rele'?SON.rele(p):SON.tecla(p,.9)},cam:camO,copia:guarda}),KEYS={vol:{tap:impulsa,dbl:vis(()=>enG(AX,AY,ZC+.03),.36,-.06,.12)},mot:{dbl:vis(()=>enG(AX+.045,AY-.018,ZC),.50,-.10,.22)},mec:{tap:mechero,dbl:vis(()=>enG(XBQ,HB+.045,ZC),.26,-.05,.20)},esc:{dbl:vis(()=>enG(AX+(TALL?.040:.002),AY+.052,ZC+ZES),.30,0,.06)},med:{dbl:()=>[V3(0,.120,0).applyMatrix4(GV.matrixWorld),.52,LY().v[2],.08]},pan:{tap:pantalla,dbl:false},ca0:{tap(){calibra(1)},dbl:false},ca1:{tap(){calibra(2)},dbl:false},osc:TOC};MO=OS.toca;
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
for(const [b,k] of[[MOT,'mot'],[EJE,'vol'],[PVN.B,'med'],[OS.B,'osc'],[OS.R.B,'osc'],[FRE,'esc'],[BES,'esc'],[PES,'esc'],[TUE,'tor'],[BOT[0].B,'pan'],[BOT[1].B,'ca0'],[BOT[2].B,'ca1']])tag(b,k);for(const q of PVN.d)q.userData={k:'med',pick:true,noFit:true};
caja3(GE,MX(0,.0345,0),new THREE.CylinderGeometry(RV,RV,.006,40),'vol');caja3(GM,MX(XBQ,HB+.034,ZC),new THREE.CylinderGeometry(.0245,.0245,.066,24),'mec');caja3(GM,MX(AX+.100,AY,ZC,0,0,Math.PI/2),new THREE.CylinderGeometry(.017,.017,.120,20),'mot');
PUL.forEach(([u,v],i)=>caja3(GV,MX(pX(u),pY(v),.003),new THREE.BoxGeometry(.018,.018,.010),['pan','ca0','ca1'][i]));
{const g=()=>S.u,c=()=>scr(enG(AX,AY,ZC+ZB));KEYS.tor={wheel(q){setU(g()+q*.010)},dbl:KEYS.esc.dbl,grab(h,e){const x0=e.clientX,y0=e.clientY,u0=g();return {move(q){setU(u0+((q.clientX-x0)-(q.clientY-y0))*.0022)},end(){}}}};caja3(GTU,new THREE.Matrix4(),new THREE.SphereGeometry(.0110,14,10),'tor')}
const HLG={tor:[...TUE.casters]};

/* ================= lecturas, de cerca ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');if(c)g.className=c;g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const ROS=rz('Pantalla del osciloscopio','ros'),RPA=rz('Escala del medidor de par','rpa'),OSD_=document.createElement('div');OSD_.className='din';OSD_.appendChild(OS.D.dom('dos'));ROS.appendChild(OSD_);
mkPin('pinL','','La pantalla del osciloscopio y la escala del par, de cerca',{cls:'lect',draw(br){const Z=ROS._rz;if(Z){const t='scale('+Z.z+') translate('+(-Z.x*100)+'%,'+(-Z.y*100)+'%)';if(OSD_._t!==t){OSD_._t=t;OSD_.style.transform=t}}if(S.p!==2)return;
 // la tira de la escala se queda quieta mientras la aguja está en ella; si se acerca al borde, la sigue
 const q=rectIn(RPA,br),f=D.ph;D.fv=cl(D.fv??.22,Math.max(.22,f-.22),Math.max(.22,f+.10));const v=D.fv,R=.0891;drawOrtho(q,V3(R*Math.sin(v),R*Math.cos(v),0).applyMatrix4(GES.matrixWorld),V3(0,0,-1),V3(Math.sin(v),Math.cos(v),0),Math.max(.058,.0236*q.w/Math.max(1,q.h)),{near:.012,far:.0012,bg:CLARO})}}).el.append(fig('Osciloscopio',ROS,'fos'),fig('Par <i>M</i> (10<sup>−3</sup> N·m)',RPA,'fpa'));
sobra(ROS,()=>[OS.pt(92.5,79),OS.nor(),.155]);sobra(RPA,()=>{const v=D.fv??.22,R=.0891;return [V3(R*Math.sin(v),R*Math.cos(v),0).applyMatrix4(GES.matrixWorld),V3(0,0,1),Math.max(.058,.0236*RPA.clientWidth/Math.max(1,RPA.clientHeight))]});

/* ================= panel ================= */
const IC={usb:'<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.500 1.500 V9.500 M4.300 6.600 L7.500 9.800 L10.700 6.600 M2 13 H13" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',fue:'<svg width="12" height="15" viewBox="0 0 12 15" aria-hidden="true"><path d="M6 1 C6.500 4 10.500 5.500 10.500 9.500 A4.500 4.500 0 0 1 1.500 9.500 C1.500 7.500 2.800 6.700 3.400 5 C4.400 5.700 4.700 6.600 4.700 7.300 C5.800 5.800 6.300 3.500 6 1 Z" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round"/></svg>',gir:'<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M12.800 7.500 A5.300 5.300 0 1 1 10.500 3.100 M10.900 .8 V3.500 H8.200" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
partes([['1','sin carga'],['2','con carga']],()=>S.p-1,i=>setP(i+1));
mcActs([{go:true,h:()=>IC.usb+'<span>Guardar en USB</span>',on:guarda}]);
mcActs([{h:()=>IC.gir+'<span>Impulsar</span>',on:impulsa},{h:()=>IC.fue+'<span>'+(S.fu?'Apagar':'Encender')+'</span>',on:mechero}]);
mcSl(()=>({l:()=>'Freno',n:'Tornillo del freno',a:0,b:1,s:.001,f:.004,g:()=>S.u,w:setU,hl:'tor'})).parentNode.classList.add('sfr');
const API={SON,GOL,D,CY,LAY,CAB,GIR,GM,GV,OS,OSE,GFR,DESP,LLG,LLM,TR:()=>TR,setU,setP,guarda,impulsa,mechero,pantalla,lenta,fisica,regimen,postura,archivo,ciclo,coloca,scr,enG,nrev,DN,DT1,DT2,pAt,vAt,adq};
