/* ================= estado y física ================= */
Object.assign(SEG,{C:'adef',A:'abcefg',L:'def',O:'abcdef',T:'defg'}); // las letras de «CAL» y «OT», para las pantallas de siete segmentos
// Modelo de tipo Schmidt del motor: el desplazador reparte el aire entre el extremo caliente y el frío con 90° de adelanto sobre el émbolo; V va de 32 a 44 cm³. Ajustado al motor del laboratorio y a la tabla del fabricante: sin carga, unas 945 min⁻¹ con T1 ≈ 150 °C y T2 ≈ 54 °C, y la presión oscila unos 570 hPa, 130° por delante del volumen: unos 0,40 J por ciclo. Al frenar, T1 sube, T2 baja, el ciclo crece algo, el rozamiento por ciclo baja linealmente con n y el motor se para con unos 22·10⁻³ N·m
const PHY={VD:24,Vhd:2,Vcd:2,Vr:4,om:.25,kap:.15,eps:3.72,nL:255,q:3,c:.157,I:4e-4,NP:120,push:40,gu:.42},MMX=.025,DPI=2*Math.PI,SLW=80; // SLW: lo que frena la imagen la cámara lenta
// Lo que cambia de un montaje a otro y se conserva durante la sesión: temperatura (°C) y presión (hPa) del laboratorio, trabajo del ciclo, rozamiento y temperatura del foco caliente respecto de los de referencia; lo que pesa el mechero lleno (g) y el alcohol que gasta (g/s): unos 12 g en media hora
function newLab(){const u=a=>(rnd()-.5)*2*a;return {Ta:21.4+2*rnd(),p:936+12*rnd(),kw:1+u(.010),kf:1+u(.025),dT:u(1.5),m0:208+14*rnd(),cq:.00672*(1+u(.03))}}
let LAB=newLab();const SESV=3;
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
// p: parte (1, sin carga; 2, con carga); u: tornillo del freno (0 a 1); dT: la pantalla de en medio da ΔT; len: cámara lenta; k: archivos guardados
// cal: calibración del medidor (0, sin hacer; 1, la de temperatura; 2, las dos); b: dónde está el mechero (0, en la balanza; 1, bajo el tubo; 2, en la mesa, antes de pesarlo o de encenderlo); fu: encendido; m: lo que pesa (g); ba: la balanza (bal_lab.js); t, cro, pa: cronómetro (s), en marcha, y tiempo parcial si lo enseña; hora: enseña la hora; vel: a cuántas veces lo real va el tiempo; Z: temperaturas y giro, para la sesión
// o: el osciloscopio, con CH1 a 1 V por cuadro y CH2 a 0,5 V, los dos en alterna, 20 ms por cuadro y la pantalla partida del modo XY; sm: medidas apagadas
const osI=()=>Object.assign(osIni({c:[{on:1,v:7,p:1,ac:1,inv:0},{on:1,v:6,p:-1,ac:1,inv:0}],t:osT(.02),x:0}),{xy:1,off:0,sm:0}),initState=()=>({p:1,u:0,dT:false,len:false,k:0,o:osI(),cal:0,b:2,fu:false,m:LAB.m0,ba:balE(),t:0,cro:0,pa:null,hora:0,vel:1,Z:null});
let S=initState();
// lo que se mueve: th, giro; w, velocidad (rad/s); T1, T2; a, fl: derivas lentas del ciclo y de la llama; im: impulso que se le está dando; tv: giro que se dibuja; ph: inclinación del freno; u: lo apretado que está de verdad, que lo cambia la mano hasta que es lo que dice el mando (S.u); ll, lf: cuánto arden la llama del mechero y la del encendedor; fk, lo que le queda a la primera mientras se le sopla, y le, si el encendedor está encendido; vt: tiempo de la imagen; tc, q0 a q2, z0 a z2: cronómetro, lo que les queda a sus pulsadores y lo hundidos que están
// TV0: cómo está el volante al abrir, con el émbolo a media altura: al calibrar hay que llevarlo a su punto más bajo
const TV0=286*DEG,D={th:0,w:0,T1:22,T2:22,a:1,fl:0,im:0,tv:TV0,ph:0,phv:0,u:0,so:0,ll:0,lf:0,fk:1,le:0,vt:0,mo:0,sl:0,tn:9,ts:9,tz:9,n:0,uu:0,av:null,led:0,Mb:0,tc:9,q0:0,q1:0,q2:0,z0:0,z1:0,z2:0};
const nrev=()=>D.w*30/Math.PI,CAL_=()=>S.fu&&S.b===1,Mset=()=>S.p===2&&PUESTO()?MMX*D.u:0;
function fisica(dt){const n=nrev(),M=Mset();D.a+=-(D.a-1)/4*dt+.002*Math.sqrt(dt/2)*gauss();D.fl+=-D.fl/8*dt+.4*Math.sqrt(dt/4)*gauss();
 // mientras se calienta, la pared va por delante de lo que marca el termopar
 const f=CAL_(),s1=f?T1SS(n)+D.fl:LAB.Ta,s2=f?T2SS(n):LAB.Ta+(D.T1-LAB.Ta)*.12,ad=f?PHY.gu*Math.max(0,140-D.T1):0;ciclo(D.T1+ad,D.T2,n);
 const Wp=CY.W*D.a,Wr=(PHY.c+PHY.k*n)*LAB.kf,Mb=M*Math.tanh(D.w/3),q=(Wp-Wr)/DPI-Mb;if(D.im>0){D.im-=dt;D.w=Math.max(D.w,PHY.push*(1-Math.max(0,D.im)/.32))}else if(D.w<.6&&q<=0)D.w=0;else D.w=Math.max(0,D.w+q/PHY.I*dt);
 D.th=(D.th+D.w*dt)%(DPI*1000);D.T1+=(s1-D.T1)/(f?30:38)*dt;D.T2+=(s2-D.T2)/32*dt;D.Mb=Mb}
// pasan dt segundos en el montaje: mientras arde, el mechero pierde alcohol. El cronómetro no pasa de 99:59,99; en ese tiempo se gastarían unos 40 g, todo el que lleva
function avanza(dt){const h=dt>.1?.05:.02;for(let q=dt;q>1e-6;q-=h)fisica(Math.min(q,h));if(S.fu&&LAB.m0-S.m<LAB.cq*5999.99)S.m-=LAB.cq*dt;if(S.cro)S.t=Math.min(5999.99,S.t+dt)}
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
function pinta(){if(!TR)return;const o=S.o,run=D.w>.5;TR.pt=S.len&&run&&o.run&&TR.k?[TR.k(0,OSE.v(0,D.tv/D.w)),TR.k(1,OSE.v(1,D.tv/D.w))]:null;const md=TR.md;if(o.sm)TR.md=null;OS.D.set({o,R:TR,E:OSE,msg:MO&&MO.msg,off:o.off});TR.md=md;OS.luces(!o.off,!!o.run)}
let MO=null;const camO=()=>{adq();mcSync();invalidate()};

/* ================= lo que se mueve ================= */
const LY=()=>LAY[TALL?'T':'S'],vz=V3();
// posición del mecanismo con el volante en t (0: volumen mínimo, muñequilla abajo); el volante gira en el sentido de las agujas del reloj
const LRX=.0297,mec=t=>{const a=-Math.PI/2-t,px=CR*Math.cos(a),py=CR*Math.sin(a);return {a,px,py,yp:AY+py-Math.sqrt(LW*LW-px*px),xd:AX+px+Math.sqrt(LD*LD-py*py)+LRX}};
let NIT=null;function postura(t0,t1){const G=GIR,ab=Math.abs(t1-t0),ni=ab<.14;for(let i=0;i<=KF;i++){const q=mec(t0+(t1-t0)*i/KF);G.uPY.value[i]=q.yp-.0080;G.uDX.value[i]=q.xd;if(i<KF){G.uRA.value[i].set(0,q.yp);G.uRB.value[i].set(q.px,AY+q.py)}}G.uGi.value.set((-Math.PI/2-(t0+t1)/2)%DPI,ab);GDS.position.x=(G.uDX.value[0]+G.uDX.value[KF])/2;
 if(ni!==NIT){NIT=ni;G.uAl.value=ni?1:.19;G.uNC.value=ni?1:KF;for(const q of DESP.g)q.visible=ni;for(const q of DESP.m)q.visible=!ni}}
// el freno: la aguja se inclina hasta que el par de la pesa iguala al de rozamiento, y tiembla mientras el eje gira
function freno(dt){const f=Math.asin(cl(D.Mb/MMX,0,1)),w0=11,z=.35;for(let q=dt;q>1e-6;q-=.008){const h=Math.min(q,.008);D.phv+=((f-D.ph)*w0*w0-2*z*w0*D.phv)*h;D.ph=cl(D.ph+D.phv*h,-.02,1.5)}const k=cl(D.w/40,0,1)*cl(D.ph/.06,0,1);D.tr=k*(.0036*Math.sin(D.vt*23)+.0026*Math.sin(D.vt*37.7+1)+.0016*Math.sin(D.vt*61+2));return D.ph+D.tr}
let LPH=-9;function mueveFreno(dt){if(!PUESTO()&&LPH===0)return false;const f=(freno(dt)+GOL.y(3.2,2.2,.016))*fSue();if(Math.abs(f-LPH)<4e-4)return false;const a=LPH;LPH=f;ponFreno(f);return true}
function tuerca(){ponTuerca(D.u*22+GOL.y(9,6,.02))}
/* ----- pantallas del medidor ----- */
function pantallas(dt){D.tn+=dt;D.ts+=dt;const n=nrev();if(D.tn>=.48){D.tn=0;const p4=s=>String(s).padStart(4,' '),si=S.cal===2;DN.set(si?p4(Math.round(n+(n>5?(rnd()-.5)*2.4:0))):'    ');DT1.set(!si?S.cal?'  OT':' CAL':D.cal>0?' CAL':p4(Math.round(S.dT?D.T1-D.T2:D.T1)));const t=si?D.T2.toFixed(1):'';DT2.set(t.length<5?' '.repeat(5-t.length)+t:t);PIL[0].visible=si&&!S.dT;PIL[1].visible=si&&S.dT}
 if(D.ts>=(S.len?.06:.18)&&(D.w>.5||D.ts<8)){D.ts=D.w>.5?0:9;S.o.run?adq():pinta()}}
/* ----- cada imagen ----- */
function paso(dt){if(dt<=0)return true;if(dt>.25)dt=.25;const an=anima(dt);avanza(dt*(an?1:S.vel));S.Z=[D.T1,D.T2,D.w];if(D.cal>0)D.cal-=dt;
 // la cámara lenta entra y sale poco a poco
 const s=S.len?1:0;D.sl+=cl(s-D.sl,-dt*1.6,dt*1.6);const fr=Math.pow(SLW,-D.sl);D.vt+=dt;D.vf=(D.vf||0)+dt*Math.max(fr,.10);
 const dg=D.w*dt*fr;D.tv+=dg;if(D.tv>1e4)D.tv-=DPI*Math.floor(D.tv/DPI);const t1=D.tv,ex=Math.min(dg,DPI*.98);if(dg>1e-7||NIT===null)postura(t1-ex,t1);
 // llamas
 const ll=S.fu?1:0;if(D.ll!==ll)D.ll=cl(D.ll+(ll?dt*3.2:-dt*4.5),0,1);{const a=D.ll*D.fk;if(a!==uFL.value){uFL.value=a;LLG.visible=a>.003}LLM.uniforms.uA.value=a}LLM.uniforms.uT.value=D.vf;
 if(D.lf!==D.le){D.lf=cl(D.lf+(D.le?dt*9:-dt*9),0,1);LLE.visible=D.lf>.003;LLE.material.uniforms.uA.value=D.lf}LLE.material.uniforms.uT.value=D.vf+3;
 const cr=crono(dt);
 GOL.paso(dt);mueveMano(dt);mueveFreno(dt);MEH.tor(dt);if(GOL.t<2.2)tuerca();for(const b of BOT){const q=b.t>0?1:0;b.t=Math.max(0,b.t-dt);b.z+=cl(q-b.z,-dt*16,dt*22);b.g.position.z=-.0022*b.z}
 pantallas(dt);suena(dt);aireStep(dt);{const q=PASO()+(CALE()?.5:0);if(q!==D.qp){D.qp=q;mcSync()}}if(D.led>0){D.led-=dt;LEU.visible=D.led>0&&Math.sin(D.led*38)>0}
 return !!(an||cr||MEH.tue()||D.w>0||D.mo!==(S.p===2?TMO.f:0)||D.ll>0||D.lf>0||D.cal>0||D.T1>LAB.Ta+.5||AUGON||GOL.t<4)}
const sig=()=>{mcSync();invalidate()};
// piloto de la memoria USB
const LEU=new THREE.Mesh(new THREE.SphereGeometry(.0011,10,8),new THREE.MeshBasicMaterial({color:'#5dff6a',toneMapped:false}));LEU.applyMatrix4(mul(OS.F0,MX(.0713,.0189,.0300)));LEU.visible=false;LEU.userData.noFit=true;OS.g.add(LEU);
/* ----- lo que se puede hacer ----- */
const enG=(x,y,z)=>V3(x,y,z).applyMatrix4(GM.matrixWorld);
// con el motor en marcha no hay que empujar nada
function impulsa(){if(AN||MANO_()||D.w>20)return;if(MEH.hay())MEH.imp();else{if(D.im<=0)D.im=.32;SON.empuja(enG(AX,AY,ZC))}sig()}
function setVel(v){S.vel=v;SON.tecla(null,.35);sig()}
function pantalla(){S.dT=!S.dT;D.tn=9;boton(0);sig()}
// los pulsadores del medidor se hunden
function boton(i){BOT[i].t=.12;SON.boton(V3(0,0,0).applyMatrix4(BOT[i].g.matrixWorld))}
//@@FILE pro.js
// el mando del freno dice hasta dónde hay que apretar la tuerca; la gira la mano (MEH.tor, en mano.js)
function setU(u){u=cl(Math.round(u*1000)/1000,0,1);if(u===S.u||S.p!==2)return;S.u=u;sig()}
function guarda(){S.k=(S.k||0)+1;const d=new Date(),z=v=>String(v).padStart(2,'0'),n='stirling_'+z(S.k)+'.txt',s=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds());D.led=2.2;SON.tecla(OS.cen(),1);SON.pita(OS.cen());if(!S.o.off)MO.men('Guardado en USB: '+n,2600);bajar(n,archivo(s));sig()}
function bajar(n,t){try{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){}}
function lenta(on){S.len=!!on;D.ts=9;S.la=false;lenUi();sig()}
const lenB=$('#lenBtn'),lenUi=()=>{lenB.classList.toggle('on',S.len);lenB.setAttribute('aria-pressed',S.len)};lenB.onclick=()=>lenta(!S.len);
// las piezas las pone y las quita la mano (mano.js). En el móvil, con el mechero en la balanza, el brazo pasaría por él: entonces aparecen ya puestas
function setP(p){if(p===S.p)return;S.p=p;if(TALL&&S.b!==1)fundido(()=>{yaMano();SC.updateMatrixWorld(true);BAKE.request()});sig()}
GOL.L.push(k=>{SON.mesa(k);SON.cristal(enB(0,HB+.03,0),.20*k,.62)});

/* ================= todo en su sitio ================= */
const VW={S:[0,.40],T:[0,.56],P:[0,.40]};
// el medidor de par (escala y freno) solo está en la parte 2
function monta(){MEH.deja();yaMano();LPH=-9;D.u=S.u;ponFreno(S.p===2?Math.max(0,D.ph):0);tuerca()}
// la vista de partida es la misma en las dos partes: cuenta siempre con el medidor puesto
DESK.more=()=>{const o=[],q=(x,y,z)=>o.push(enG(x,y,z));for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;q(AX+.103*Math.sin(a),AY+.103*Math.cos(a),PAZ)}q(AX-.037,AY+.103,PAZ);q(AX-.037,AY+.0755,PAZ);for(const s of[-1,1])q(PAX+s*.044,HB,PAZ+.0130);q(PAX,HB+.066,PAZ+.0106);for(const x of[-.044,.034])q(AX+x,AY+YTO,ZC+ZB);for(const x of[-.0147,.0147])q(AX+x,AY-.0552,ZC+ZB+.0147);if(TALL)for(const x of[-.053,.053])for(const z of[-.063,.063])o.push(V3(x,.020,z).applyMatrix4(BAL.g.matrixWorld));return o}; // y, en vertical, con la balanza
function coloca(){const L=LY();for(const [g,q] of[[GM,L.e],[GV,L.v]]){g.position.set(q[0],0,q[1]);g.rotation.y=q[2]}OS.sit(...L.o);for(const [g,q] of[[BAL.g,L.b],[GRC,L.c]]){g.position.set(q[0],0,q[1]);g.rotation.y=q[2]}for(const k in CAB)CAB[k].B.g.visible=k===(TALL?'T':'S');monta();postura(D.tv,D.tv)}
function layout(){coloca();SC.updateMatrixWorld(true);if(AN&&AN.salta)AN.salta();else if(AN&&AN.k!=='cal')sitios();else pone()}
function applyState(){D.ll=S.fu?1:0;uFL.value=D.ll;LLG.visible=!!S.fu;D.lf=0;D.sl=S.len?1:0;D.tn=D.ts=D.tc=9;NIT=null;coloca();SC.updateMatrixWorld(true);pone();pantallas(0);crono(0);adq();lenUi();invalidate()}
// el motor, frío y parado
const frio=()=>Object.assign(D,{T1:LAB.Ta,T2:LAB.Ta,w:0,th:TV0,tv:TV0,a:1,fl:0,im:0,ph:0,phv:0,led:0,cal:0});
function reinicio(){S=initState();frio();TR=null;if(AUGON)setAug(false);applyState();mcSync()}
// lo guardado del osciloscopio, comprobado
function osS(q){const d=osI(),n=(v,a,b,z)=>{v=+v;return isFinite(v)?cl(v,a,b):z};if(!q||!Array.isArray(q.c))return d;d.c=d.c.map((c,i)=>{const e=q.c[i]||{};return {on:e.on?1:0,v:Math.round(n(e.v,0,9,c.v)),p:n(e.p,-4,4,c.p),ac:Math.round(n(e.ac,0,2,1)),inv:e.inv?1:0}});if(!d.c[0].on&&!d.c[1].on)d.c[0].on=1;d.t=Math.round(n(q.t,osT(1e-3),osT(.5),d.t));d.x=n(q.x,-7.6,7.6,0);if(q.tr)d.tr={s:q.tr.s?1:0,l:n(q.tr.l,-20,20,0),e:q.tr.e?1:0,m:q.tr.m?1:0};d.xy=q.xy?1:0;d.sm=q.sm?1:0;d.ma=Math.round(n(q.ma,0,2,0));return d}
function sesLoad(s,x,f){if(!(x.Ta>18&&x.Ta<26&&x.p>920&&x.p<960&&Math.abs(x.kw-1)<.02&&Math.abs(x.kf-1)<.05&&Math.abs(x.dT)<3&&x.m0>205&&x.m0<225&&Math.abs(x.cq/.00672-1)<.05))return;LAB={Ta:+x.Ta,p:+x.p,kw:+x.kw,kf:+x.kf,dT:+x.dT,m0:+x.m0,cq:+x.cq};const fu=!!s.fu;S={p:s.p===2?2:1,u:f('u',0,1,0),dT:!!s.dT,len:!!s.len,k:Math.round(f('k',0,99,0)),o:osS(s.o),cal:Math.round(f('cal',0,2,0)),b:fu?1:s.b?2:0,fu,m:f('m',LAB.m0-41,LAB.m0,LAB.m0),ba:balS(s.ba),t:f('t',0,5999.99,0),cro:s.cro?1:0,pa:null,hora:0,vel:[1,10,30].includes(s.vel)?s.vel:1,Z:null};
 frio();if(Array.isArray(s.Z)&&s.Z.length===3&&s.Z.every(isFinite)){D.T1=cl(s.Z[0],10,220);D.T2=cl(s.Z[1],10,90);D.w=cl(s.Z[2],0,130)}D.u=S.u;if(S.p===2){D.mo=TMO.f;for(let i=0;i<20;i++)fisica(.02);D.ph=Math.asin(cl(D.Mb/MMX,0,1))}}
frio();

//@@FILE gas.js
// cada imagen: el aire avanza lo que ha avanzado el motor. A su velocidad real no se podría seguir: al ponerlo a la vista, el motor va a cámara lenta, y al quitarlo vuelve a como estaba
function aireStep(dt){const U=GMT.uniforms,A=U.uA,a0=A.value,on=AUGON&&!WIN,k=cl(D.sl*2.2-1.1,0,1);A.value=cl(a0+(on?dt*2.6:-dt*4),0,1);uHO.value=1-.75*A.value;GAIRE.g.visible=A.value>0;if(!GAIRE.g.visible){GAS.ya=false;return a0>0}
 const dr=dt*Math.pow(SLW,-D.sl),w=D.w,Tc=D.T2+273.15;GAS.Tc=Tc;GAS.Th=Math.min(900,Tc+PHY.eps*Math.max(0,D.T1-D.T2));
 // al ponerlo a la vista, unas vueltas de antemano: el aire ya está como en marcha
 if(!GAS.ya){GAS.ya=GAS.nue=true;GG.T.forEach((v,i)=>GG.T[i]=gTg(i));for(const c of[GK,GC,GW])c.T.fill(Tc);GH.T.fill(GAS.Th);if(w>1){const n=160,q=DPI/n;for(let i=-4*n;i<0;i++)gasPaso(D.tv+i*q,D.tv+(i+1)*q,q/w)}else{gasV(D.tv,_gb);GH.V=_gb.h;GC.V=_gb.c;GW.V=_gb.w}GAS.t=D.tv;GAS.x=_gb.xl;GAS.y=_gb.yb;gasTex(1)}
 // con el motor a su velocidad, las motas no se podrían seguir y no salen: quedan los colores, que son la media de la vuelta, y basta avanzar un trozo en cada imagen
 else if(!k){for(let i=0;i<12;i++,GAS.t+=w*4e-4)gasPaso(GAS.t,GAS.t+w*4e-4,4e-4);GAS.nue=true}
 else if(dr>0){const n=Math.min(40,Math.ceil(dr/1.6e-4)),q=dr/n;if(GAS.nue){GAS.nue=false;gasSiembra();GAIRE.q.attributes.aO.needsUpdate=true}for(let i=n;i>0;i--){gasPaso(D.tv-w*q*i,D.tv-w*q*(i-1),q);gasMotas(q,dt/n)}GAS.t=D.tv}
 const m=D.sl>.98?1:1-Math.exp(-dt/(.02+.30*(1-D.sl)));GAS.x+=(_gb.xl-GAS.x)*m;GAS.y+=(_gb.yb-GAS.y)*m;gasTex(m);U.uT.value=(U.uT.value+dt)%1000;U.uX.value.set(GAS.x,GAS.x+LDS);GAIRE.alto(GAIRE.W,GYA-AY,Math.max(.0001,GAS.y-GYA));
 // de lejos, menos motas y el aire algo más opaco, para que se distinga
 const u=GAIRE.mp.uniforms,px=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360)),z0=cl((px/Math.max(.05,CAM.position.distanceTo(enG(AX+.1,AY,ZC)))-700)/3400,0,1);u.uH.value=px;u.uM.value=k;u.uN.value=.16+.95*z0;U.uK.value=1.65-.65*cl(z0*2,0,1);
 GAIRE.D.visible=k>0&&!GAS.nue;if(GAIRE.D.visible){gasPos(dt);for(const z of['position','aT','aA'])GAIRE.q.attributes[z].needsUpdate=true}return true}
function augSync(on){if(on){if(!S.len){lenta(true);S.la=true}}else if(S.la)lenta(false);invalidate()}

/* ================= lo que se oye ================= */
// El motor: el aire que se comprime y se expande, y los toques de las bielas en cada vuelta. Va a la velocidad del motor y se oye bajo, como a un metro. A cámara lenta no suena, y el osciloscopio y el medidor, nunca
SON.bucle('mot',{g:.17,p:()=>enG(AX,AY,ZC),hace(sr){const V=16,L=Math.round(sr*60/945),N=L*V,d=new Float32Array(N),R=Math.random;let b=0,b2=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){const u=(i%L)/L,w=R()*2-1;b+=.14*(w-b);b2+=.018*(b-b2);if(k)d[i]=(b-b2)*(.22+.78*Math.pow(Math.abs(Math.sin(DPI*u)),1.4))*.34}
 const g=(k,t,f,a,td)=>{const i0=Math.round((k+t+(R()-.5)*.008)*L),n=Math.round(td*7*sr);for(let j=0;j<n;j++)d[(i0+j+N)%N]+=a*Math.exp(-j/sr/td)*Math.sin(DPI*f*j/sr)*Math.min(1,j/(sr*.0007))};
 for(let k=0;k<V;k++){const a=.82+.36*R(),c=.7+.6*R();g(k,.02,94+5*R(),.30*a,.017);g(k,.02,188,.11*a,.011);g(k,.52,76,.15*a,.015);g(k,.09,1320+160*R(),.055*c,.0024);g(k,.09,2850,.028*c,.0015);g(k,.59,1040+140*R(),.044*c,.0026);g(k,.59,2260,.020*c,.0015)}return d}});
SON.capa('roz',{r:'b',f:[['bandpass',2500,1.2],['highpass',1100]],g:.045,p:()=>enG(AX,AY,ZC+ZB)});
SON.empuja=p=>SON.goma(p,.4);
SON.prende=p=>{for(const t of[0,.05])SON.roce({f:[['bandpass',4200,1.4]],v:.07,a:.001,d:.022,p,t});SON.roce({r:'r',f:[['lowpass',620]],v:.16,a:.035,d:.22,p,t:.10})};
// un soplo corto, de cerca: aire, sin silbido
SON.sopla=p=>{SON.roce({r:'r',f:[['bandpass',620,.5],['lowpass',2400]],v:.34,a:.09,s:.50,d:.24,p});SON.roce({f:[['bandpass',1900,.5]],v:.055,a:.07,s:.46,d:.22,p})};
SON.pitido=(p,v)=>SON.golpe([[4096,.055,.10],[8192,.010,.07]],v,p);
SON.rosca=p=>{SON.roce({f:[['bandpass',3500,3]],v:.075,a:.001,d:.012,p});SON.golpe([[1850,.010,.022],[2900,.006,.014]],1,p)};
SON.pita=p=>SON.golpe([[2740,.060,.14],[5480,.008,.09]],1,p,.03);
let sT=9;function suena(dt){const f=1-D.sl,v=cl(D.w/99,0,1.15);sT+=dt;if(sT<.07)return;sT=0;SON.marcha('mot',f*f*Math.pow(v,.8),Math.max(.05,D.w/98.96),.06);SON.pon('roz',f*v*cl(D.Mb/.008,0,2.2)*(.7+.3*Math.sin(D.vt*31)),.9+.2*v,.03)}

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const vis=(f,d,a=0,e=.30)=>()=>[f(),d,a,e],vBa=()=>[BAL.g.position.clone().add(V3(0,.02,.01)),.42,BAL.g.rotation.y,.85],vCr=()=>[GRC.position.clone().add(V3(0,.02,0)),.30,GRC.rotation.y,.90],enV=(u,v,z=0)=>V3(pX(u),pY(v),z).applyMatrix4(GV.matrixWorld),TOC=xyTocar(OS,{o:()=>S.o,E:()=>OSE,al(q,p){q==='muesca'?SON.muesca(p):q==='rele'?SON.rele(p):SON.tecla(p,.9)},cam:camO,copia:guarda}),KEYS={vol:{tap:impulsa,dbl:vis(()=>enG(AX,AY,ZC+.03),.36,-.06,.12)},mot:{dbl:vis(()=>enG(AX+.045,AY-.018,ZC),.50,-.10,.22)},mec:{tap:mechero,dbl:vis(()=>enB(0,HB+.045,0),.26,-.05,.20),des:1},bal:{dbl:vBa},cro:{dbl:vCr},crd:{tap:cronoD,dbl:vCr,des:1},cri:{tap:cronoI,dbl:vCr,des:1},crm:{tap:cronoM,dbl:vCr,des:1},enc:{dbl:vis(()=>GEN.position.clone().add(V3(0,.01,0)),.24,-.05,.60)},esc:{dbl:vis(()=>enG(AX+(TALL?.040:.002),AY+.052,ZC+ZES),.30,0,.06)},med:{dbl:()=>[V3(0,.120,0).applyMatrix4(GV.matrixWorld),.52,LY().v[2],.08]},pan:{tap:pantalla,dbl:false},ca0:{tap(){calibra(1)},dbl:false},ca1:{tap(){calibra(2)},dbl:false},osc:TOC};MO=OS.toca;
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
for(const [b,k] of[[MOT,'mot'],[EJE,'vol'],[PVN.B,'med'],[OS.B,'osc'],[OS.R.B,'osc'],[FRE,'fre'],[CAB_,'esc'],[MAG,'esc'],[BES,'esc'],[PES,'esc'],[TUE,'tor'],[BOT[0].B,'pan'],[BOT[1].B,'ca0'],[BOT[2].B,'ca1']])tag(b,k);for(const q of PVN.d)q.userData={k:'med',pick:true,noFit:true};
caja3(GE,MX(0,.0345,0),new THREE.CylinderGeometry(RV,RV,.006,40),'vol');caja3(GBQ,MX(0,HB+.034,0),new THREE.CylinderGeometry(.0245,.0245,.066,24),'mec');caja3(GM,MX(AX+.100,AY,ZC,0,0,Math.PI/2),new THREE.CylinderGeometry(.017,.017,.120,20),'mot');
tag(MEC,'mec');tag(ENC,'enc');tag(BAL.B,'bal');BAL.pl.userData={k:'bal',pick:true,noFit:true};BAL.T.forEach((q,i)=>{tag(q.B,'blt'+i);KEYS['blt'+i]={tap(){SON.tecla(BAL.g.position,.7);BALM.tecla(i);sig()},dbl:vBa,des:1}});
tag(CRO.B,'cro');CRO.d.userData={k:'cro',pick:true,noFit:true};['crd','cri','crm'].forEach((k,i)=>tag(MVC.L[i],k));
PUL.forEach(([u,v],i)=>caja3(GV,MX(pX(u),pY(v),.003),new THREE.BoxGeometry(.018,.018,.010),['pan','ca0','ca1'][i]));
{const g=()=>S.u,c=()=>scr(enG(AX,AY,ZC+ZB));KEYS.fre={dbl:vis(()=>enG(AX-(TALL?.029:.020),AY+(TALL?.040:.008),ZC+ZB),.36,.05,TALL?.50:.58)};KEYS.tor={dbl:KEYS.fre.dbl,grab(h,e){const x0=e.clientX,y0=e.clientY,u0=g();return {move(q){setU(u0+((q.clientX-x0)-(q.clientY-y0))*.0022)},end(){}}}};caja3(GTU,new THREE.Matrix4(),new THREE.SphereGeometry(.0110,14,10),'tor')}
const HLG={tor:[...TUE.casters]};

/* ================= lecturas, de cerca ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');if(c)g.className=c;g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const CRD=CHR.dom(),BAR=BAL.D.dom();
const ROS=rz('Pantalla del osciloscopio','ros'),RPA=rz('Escala del medidor de par','rpa'),OSD_=document.createElement('div');OSD_.className='din';OSD_.appendChild(OS.D.dom('dos'));ROS.appendChild(OSD_);
const anPA=(v,w,h)=>Math.max(.058+.0125*cl((v-.95)/.3,0,1),.0236*w/Math.max(1,h));
mkPin('pinL','','La pantalla del osciloscopio y la escala del par, de cerca',{cls:'lect',draw(br){const Z=ROS._rz;if(Z){const t='scale('+Z.z+') translate('+(-Z.x*100)+'%,'+(-Z.y*100)+'%)';if(OSD_._t!==t){OSD_._t=t;OSD_.style.transform=t}}if(S.p!==2)return;
 // la tira de la escala se queda quieta mientras la aguja está en ella; si se acerca al borde, la sigue; al final de la escala se abre para que quepan el 20 y el 25
 const q=rectIn(RPA,br),f=D.ph;D.fv=Math.min(1.25,cl(D.fv??.22,Math.max(.22,f-.22),Math.max(.22,f+.10)));const v=D.fv,R=.0891,M=MBA.G&&MBA.G.visible?[MBA.G,MBA.GS]:[];for(const g of M)g.visible=false; // la manga, al pasar por delante, no tapa la escala
 drawOrtho(q,V3(R*Math.sin(v),R*Math.cos(v),0).applyMatrix4(GES.matrixWorld),V3(0,0,-1),V3(Math.sin(v),Math.cos(v),0),anPA(v,q.w,q.h),{near:.012,far:.0012,bg:CLARO});for(const g of M)g.visible=true}}).el.append(fig('Osciloscopio',ROS,'fos'),fig('Par <i>M</i> (10<sup>−3</sup> N·m)',RPA,'fpa'));
// el cronómetro y la balanza, en la otra esquina: así no estorban al motor
mkPin('pinR','','El cronómetro y la balanza, de cerca',{cls:'lect fix'}).el.append(fig('Cronómetro',CRD),fig('Balanza',BAR));
sobra(ROS,()=>[OS.pt(92.5,79),OS.nor(),.155]);{let t=false; // el del par no se retira si, donde está la aguja, la escala queda fuera de la imagen o debajo del panel
sobra(RPA,()=>{const f=cl(D.ph,0,1.25),R=.0891,c=V3(R*Math.sin(f),R*Math.cos(f),0).applyMatrix4(GES.matrixWorld),q=c.clone().project(CAM),b=box.getBoundingClientRect(),m=mcBox.getBoundingClientRect(),x=b.left+(q.x+1)/2*b.width,y=b.top+(1-q.y)/2*b.height,k=t?.84:.90,e=t?40:24;t=Math.abs(q.x)>k||Math.abs(q.y)>k||x>m.left-e&&x<m.right+e&&y>m.top-e&&y<m.bottom+e;
 return [c,V3(0,0,t?-1:1),anPA(D.fv??.22,RPA.clientWidth,RPA.clientHeight)]})}sobra(CRD,CRO.d);sobra(BAR,BAL.pl);

/* ================= panel ================= */
const IC={ya:'<svg width="10" height="9" viewBox="0 0 10 9" aria-hidden="true"><path d="M1.300 4.800 L3.700 7.200 L8.700 1.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',usb:'<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.500 1.500 V9.500 M4.300 6.600 L7.500 9.800 L10.700 6.600 M2 13 H13" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
partes([['1','sin carga'],['2','con carga']],()=>S.p-1,i=>setP(i+1));
// Los pasos de la práctica, en orden y a la vista: calibrar, pesar, encender e impulsar; y, al acabar de medir, apagar y volver a pesar. El profesor, 29 dic 2026: «el tercero debería ser impulsar […] Debería estar clara esa secuencia. Y […] lo de apagar y pesar al final, pues se hace al final […] Entre medio se pueden hacer muchas medidas»
// En azul, solo el que toca; los hechos llevan una marca, y los que aún no tocan están apagados. Con el motor en marcha no hay ninguno en azul: es cuando se mide. En la parte 2 no hace falta pesar
// PASO: el que toca (−1, ninguno). CALE: aún se está calentando el tubo, y el motor no arrancaría
const CALE=()=>S.fu&&D.w<=20&&D.T1-D.T2<20,PASO=()=>AN?{cal:0,pe0:1,enc:2,imp:3,apa:4,pes:5}[AN.k]:S.cal<2?0:S.fu?D.w>20?-1:3:S.p===2?2:S.b?GASTA()?5:1:GASTA()?-1:2,GASTA=()=>S.m<LAB.m0,MANO_=()=>D.mo!==(S.p===2?TMO.f:0),
 // qué está hecho y qué no se puede hacer todavía
 HECHO=[()=>S.cal===2,()=>!S.b||GASTA(),()=>S.fu||S.p===1&&GASTA(),()=>S.fu&&D.w>20,()=>GASTA()&&!S.fu,()=>GASTA()&&!S.fu&&!S.b],
 NOPU=[()=>S.cal===2||MANO_(),()=>!S.b||GASTA()||S.cal<2||MANO_(),()=>S.fu||S.cal<2||S.p===1&&S.b>0||MANO_(),()=>!S.fu||CALE()||D.w>20||MANO_(),()=>!S.fu||MANO_(),()=>S.fu||!S.b||!GASTA()||MANO_()],
 PASR=mcActs([['Calibrar',calibrar],['Pesar',pesar,'Pesar el mechero lleno'],['Encender',enciende],['Impulsar',impulsa],['Apagar',apaga],['Pesar',pesar,'Pesar el mechero al acabar']].map(([t,f],i)=>({h:()=>(HECHO[i]()&&PASO()!==i?IC.ya:'')+'<span>'+(i===3&&PASO()===3&&CALE()?'Calentando':t)+'</span>',on:()=>f(),off:()=>!!AN||NOPU[i]()})));
PASR.classList.add('pas');[...PASR.children].forEach((d,i)=>{const b=d.firstChild;if(i===1||i===5){d.classList.add('pz');b.setAttribute('aria-label',i===1?'Pesar el mechero lleno':'Pesar el mechero al acabar')}
 // en el móvil apaisado solo caben dos: el que toca y el que viene detrás
 MC.push(()=>{const q=PASO(),L=S.p===2?[0,2,3,4]:[0,1,2,3,4,5],k=q<0?S.fu?3:2:q,j=Math.min(L.indexOf(k),L.length-2);b.classList.toggle('go',q===i);b.classList.toggle('hecho',HECHO[i]()&&q!==i);d.classList.toggle('ve',L[j]===i||L[j+1]===i)})});
{const f=document.createElement('div'),v=mcTabs([[1,'×1'],[10,'×10'],[30,'×30']],()=>S.vel,setVel,'Paso del tiempo');f.className='fil2';v.classList.add('vel');v.before(f);f.append(v,mcActs([{h:()=>IC.usb+'<span>Guardar en USB</span>',on:guarda}]))}
mcSl(()=>({l:()=>'Freno',n:'Tornillo del freno',a:0,b:1,s:.001,f:.004,g:()=>S.u,w:setU,hl:'tor'})).parentNode.classList.add('sfr');
/* ================= la pizarra de la pared (piz.js) ================= */
// De cerca, entera y por debajo de los botones. Se cuelga sola en el hueco que dejan el medidor y el osciloscopio, por encima de los cables, sin nada delante
const delPiz=()=>{const Q=CAB[TALL?'T':'S'].B,L=altosM(.10).filter(b=>b!==Q),P=Q.L.P,n=Q.L.n,M=Q.g.matrixWorld,w=V3(),C={};Q.g.updateWorldMatrix(true,false);for(let i=0;i<n;i+=7){w.set(P[3*i],P[3*i+1],P[3*i+2]).applyMatrix4(M);if(w.y<.09)continue;const k=Math.floor(w.x/.03)+'_'+Math.floor(w.z/.05),b=C[k]=C[k]||[[9,9,9],[-9,-9,-9]];['x','y','z'].forEach((q,j)=>{b[0][j]=Math.min(b[0][j],w[q]);b[1][j]=Math.max(b[1][j],w[q])})}return L.concat(Object.values(C))};
KEYS.piz={dbl:()=>{const b=box.getBoundingClientRect(),q=PIZA.g.scale.x,W=.530*q,H=.305*q,V=(L,f)=>L.filter(e=>e&&e.offsetParent).map(e=>e.getBoundingClientRect()).filter(f||(()=>true)),ar=V([...document.querySelectorAll('.ctls .ctl>*'),mcBox],r=>r.top>=b.top-2&&r.top<b.top+60&&r.left<b.right-2),F=V(PINS.flatMap(p=>[...p.el.querySelectorAll('figure')])),a=Math.max(10,...ar.map(e=>e.bottom-b.top+10));let l=10,s=10;
 // el recuadro del osciloscopio: la pizarra va a su derecha o por encima, donde salga más grande
 for(const e of F){l=Math.max(l,e.right-b.left+12);s=Math.max(s,b.bottom-e.top+10)}const m=(l,s)=>Math.max(W/Math.max(1,b.width-l-10),H/Math.max(1,b.height-a-s)),A=m(l,10),C=m(10,s),[x,y]=A<C?[l,10]:[10,s],M=Math.min(A,C),c=PIZA.cen();c.x-=(x-10)/2*M;c.y+=(a-y)/2*M;return [c,M*b.height/2/Math.tan(CAM.fov*Math.PI/360),0,.10]},des:1};tocaM(PIZA.g,'piz');
viste(PIZA,{p:()=>TALL?[0,.50]:[.02,.42],k:[.82,.40],r:[.50,.34],li:()=>delPiz()});
//@@FILE dib.js
//@@FILE ayu.js
const API={MEH,MBA,PIZA,AYU,SON,GOL,D,CY,LAY,CAB,GIR,GM,GV,OS,OSE,GFR,DESP,LLG,LLM,GBQ,GCH,GEN,GRC,BAL,CRO,MEC,ENC,LAB_:()=>LAB,AN:()=>AN,TR:()=>TR,setU,setP,setVel,guarda,impulsa,mechero,calibrar,enciende,apaga,pesar,reinicio,anima,avanza,sitios,pone,ponB,ponE,pantalla,lenta,fisica,postura,archivo,ciclo,coloca,scr,enG,nrev,DN,DT1,DT2,pAt,vAt,adq};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({tor:0,mec:1,osc:h=>{const p=h.point.clone().applyMatrix4(mul(OS.W,OS.F0).invert()),q=OS.en(h.point);return !(Math.abs(p.x-.0248)<.0105&&Math.abs(p.y-.0133)<.0065)&&(!q||q[0]==='p')}});
