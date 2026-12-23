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
const initState=()=>({p:1,u:0,dT:false,fu:true,len:false,k:0});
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

/* ================= la pantalla del osciloscopio ================= */
// Arriba, las dos señales frente al tiempo; abajo, el modo XY, con el volumen en horizontal y la presión en vertical, y las medidas automáticas
const OE={pp:0,rp:0,f:0,av:null};
function oscMide(){let a=1e9,b=-1e9,c=0,s=0;const N=PHY.NP;for(let i=0;i<N;i++){const v=CY.p0[i]+D.a*CY.dp[i];if(v<a)a=v;if(v>b)b=v;c+=v*Math.cos(DPI*i/N);s+=v*Math.sin(DPI*i/N)}OE.pp=(b-a)/329;let r=Math.atan2(s,c)-Math.PI;r=((r%DPI)+DPI)%DPI;OE.rp=r;OE.f=D.w/DPI}
const OSC_=new Disp(1000,560,(x,W,H)=>{const run=D.w>.5,Y='#ffe95e',C='#5fe6ff',G='#bfe0ff',ji=()=>(Math.random()-.5)*1.5,F=(t,X,Y0,f=25,co='#f2f5f8',al='left',g=500)=>{x.font=g+' '+f+'px '+FONT;x.textAlign=al;x.fillStyle=co;x.fillText(t,X,Y0)},v1=t=>(vAt(t)-38)/2.4,v2=t=>(pAt(t,D.a)-LAB.p)/329;x.textBaseline='alphabetic';
 x.fillStyle='#05070c';x.fillRect(0,0,W,H);
 // línea de estado
 if(run){x.fillStyle='#4fe35b';x.beginPath();x.moveTo(34,8);x.lineTo(34,28);x.lineTo(52,18);x.closePath();x.fill();F('Trig',64,26,24)}else{x.fillStyle='#e8c94a';x.fillRect(34,9,17,17);F('Ready',64,26,24)}
 x.strokeStyle=G;x.lineWidth=2.4;const cor=(a,s)=>{x.beginPath();x.moveTo(a+s*7,6);x.lineTo(a,6);x.lineTo(a,29);x.lineTo(a+s*7,29);x.stroke()};cor(322,1);cor(372,1);cor(652,-1);cor(702,-1);x.beginPath();x.moveTo(412,18);x.lineTo(612,18);x.stroke();x.fillStyle=G;x.beginPath();x.moveTo(506,8);x.lineTo(518,8);x.lineTo(512,15);x.closePath();x.fill();F('T:0.000ns',718,26,24);
 // señales frente al tiempo: 20 ms por división
 const X0=36,X1=984,T0=36,T1=196,dv=(T1-T0)/8,c1=T0+dv*2.75,c2=T0+dv*5.45,esp=.300;
 x.lineWidth=2.4;x.strokeRect(X0,T0,X1-X0,T1-T0);x.lineWidth=1.6;x.beginPath();for(let i=1;i<75;i++){const a=X0+(X1-X0)*i/75,l=i%5?4:8;x.moveTo(a,T0);x.lineTo(a,T0+l);x.moveTo(a,T1);x.lineTo(a,T1-l)}for(let i=1;i<8;i++){const b=T0+dv*i;x.moveTo(X0,b);x.lineTo(X0+8,b);x.moveTo(X1,b);x.lineTo(X1-8,b)}x.stroke();x.fillStyle='#8fb4d8';for(let a=X0+12;a<X1;a+=12.64)x.fillRect(a,(T0+T1)/2-1,2.4,2.4);for(let b=T0+6;b<T1;b+=6.6)x.fillRect((X0+X1)/2-1,b,2.4,2.4);
 x.lineJoin='round';for(const ch of[2,1]){x.strokeStyle=ch===1?Y:C;x.lineWidth=3.6;x.beginPath();for(let i=0;i<=237;i++){const t=Math.PI/2+D.w*(i/237-.5)*esp,v=run?(ch===1?v1(t):v2(t)/.5):0,b=(ch===1?c1:c2)-dv*v*.92+ji()*.7;i?x.lineTo(X0+i*4,b):x.moveTo(X0,b)}x.stroke()}
 for(const [t,b,co] of[['1',c1,Y],['2',c2,C]]){x.fillStyle=co;x.beginPath();x.moveTo(6,b-12);x.lineTo(24,b-12);x.lineTo(33,b);x.lineTo(24,b+12);x.lineTo(6,b+12);x.closePath();x.fill();F(t,15,b+8,22,'#05070c','center',700)}
 // modo XY
 const gx=40,gy=236,gw=300,gh=280,ux=gw/8,uy=gh/8;F('XY',gx+gw/2,226,25,'#f2f5f8','center',600);x.strokeStyle=G;x.lineWidth=2.4;x.strokeRect(gx,gy,gw,gh);x.fillStyle='#7fa3c6';for(let i=1;i<8;i++){for(let b=gy+7;b<gy+gh;b+=7)x.fillRect(gx+ux*i-1,b,2.1,2.1);for(let a=gx+7.5;a<gx+gw;a+=7.5)x.fillRect(a,gy+uy*i-1,2.1,2.1)}
 const P=t=>[gx+gw/2+v1(t)*ux*1.02,gy+gh/2-v2(t)/.5*uy*1.02];
 if(run){x.strokeStyle='#f7fbff';x.lineWidth=4.2;x.beginPath();for(let i=0;i<=PHY.NP;i++){const [a,b]=P(DPI*i/PHY.NP);i?x.lineTo(a+ji()*.8,b+ji()*.8):x.moveTo(a,b)}x.closePath();x.stroke();if(S.len){const [a,b]=P(D.tv);x.fillStyle='#ff4a1c';x.beginPath();x.arc(a,b,12,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke()}}else{x.fillStyle='#f7fbff';x.beginPath();x.arc(gx+gw/2,gy+gh/2,5,0,7);x.fill()}
 // medidas
 {const a=392,b=212,w=592,h=292,g=x.createLinearGradient(a,b,a,b+h);g.addColorStop(0,'#17348f');g.addColorStop(1,'#1d4bbd');x.fillStyle=g;x.fillRect(a,b,w,h);x.strokeStyle='#9cc2ff';x.lineWidth=2;x.strokeRect(a,b,w,h);const f=OE.f,j=k=>1+.0012*Math.sin(D.vt*1.7*k+k),T=run?(1000/f*j(1)).toFixed(2)+'ms':'?',Fr=run?(f*j(2)).toFixed(2)+'Hz':'?';
  [['CH1',Y,410,5.03,-.0162],['CH2',C,702,OE.pp*1.018,.0431]].forEach(([t,co,X,pp,me],i)=>{F(t,X,248,28,co,'left',700);['T:'+T,'F:'+Fr,'V:'+(run?(me*1000*j(3+i)).toFixed(1):'0.8')+'mV','Vpp:'+(run?(pp*j(5+i)).toFixed(3):'0.040')+'V'].forEach((s,k)=>F(s,X,288+k*37,28))});F('RP: '+(run?OE.rp.toFixed(3)+'rad, '+(OE.rp/DEG).toFixed(1)+'°':'?'),410,450,28);x.fillStyle='#0f2a7a';x.fillRect(a+18,466,w-36,30);F('1',a+34,489,24,Y,'left',700);F('F:'+Fr,a+58,489,24);F('2',a+310,489,24,C,'left',700);F('F:'+Fr,a+334,489,24)}
 x.fillStyle='#3a83d0';x.fillRect(0,528,W,32);F('1',14,553,25,Y,'left',800);F('1.00V~',36,553,25,Y,'left',600);F('2',168,553,25,'#c9f6ff','left',800);F('500mV~',190,553,25,'#c9f6ff','left',600);F('M:20ms',352,553,25);F('50KS/s',492,553,25);F('Depth:10K',612,553,25);F('CH1:AC  0.00V',984,553,25,'#f2f5f8','right');
 if(OE.av&&D.vt<OE.av.t){x.fillStyle='rgba(6,12,28,.94)';x.strokeStyle='#9cc2ff';x.lineWidth=3;x.beginPath();x.roundRect(250,214,500,132,10);x.fill();x.stroke();F('Guardado en USB',500,266,34,'#ffffff','center',700);F(OE.av.n,500,316,31,'#ffe95e','center',600)}});
const PAO=dispMesh(GO,OSW_,OSH_,dispMat(OSC_.t),MPA);PAO.userData.noFit=true;let nOs=0;

/* ================= lo que se mueve ================= */
const LY=()=>LAY[TALL?'T':'S'],vz=V3(),enM=(x,y,z)=>vz.set(x,y,z).applyMatrix4(GM.matrixWorld),esf=(x,y,z,r)=>{enM(x,y,z);ZN.L.push([vz.x,vz.y,vz.z,r])},esm=(x,y,z,r)=>{enM(x,y,z);ZN.mov(vz.x,vz.y,vz.z,r)}; // esf: cambia algo quieto; esm: solo lo que se mueve
// posición del mecanismo con el volante en t (0: volumen mínimo, muñequilla abajo); el volante gira en el sentido de las agujas del reloj
const LRX=.0297,mec=t=>{const a=-Math.PI/2-t,px=CR*Math.cos(a),py=CR*Math.sin(a);return {a,px,py,yp:AY+py-Math.sqrt(LW*LW-px*px),xd:AX+px+Math.sqrt(LD*LD-py*py)+LRX}};
let NIT=null;function postura(t0,t1){const G=GIR,ab=Math.abs(t1-t0),ni=ab<.14;for(let i=0;i<=KF;i++){const q=mec(t0+(t1-t0)*i/KF);G.uPY.value[i]=q.yp-.0080;G.uDX.value[i]=q.xd;if(i<KF){G.uRA.value[i].set(0,q.yp);G.uRB.value[i].set(q.px,AY+q.py)}}G.uGi.value.set((-Math.PI/2-(t0+t1)/2)%DPI,ab);GDS.position.x=(G.uDX.value[0]+G.uDX.value[KF])/2;
 if(ni!==NIT){NIT=ni;G.uAl.value=ni?1:.19;G.uNC.value=ni?1:KF;G.uDW.value=.17;for(const q of DESP.g)q.visible=ni;for(const q of DESP.m)q.visible=!ni}}
const PFE={v:V3()};
function zonasMotor(t0,t1){const h=Math.abs(t1-t0)/2+.12,c=-Math.PI/2-(t0+t1)/2+Math.PI/2;
 esm(AX,AY,ZC+.034,.031);if(h>1.4)esm(AX,AY,ZC+ZB-.02,RV+.004);else esm(AX+RV*.96*Math.cos(h)*Math.cos(c),AY+RV*.96*Math.cos(h)*Math.sin(c),ZC+.0345,RV*Math.sin(h)+.008);
 esm(AX,AY-.0310,ZC,.0360);esm(AX+.0597,AY,ZC,.0225);esm(AX+.1467,AY,ZC,.0225)}
// el freno: la aguja se inclina hasta que el par de la pesa iguala al de rozamiento, y tiembla mientras el eje gira
function freno(dt){const f=Math.asin(cl(D.Mb/MMX,0,1)),w0=11,z=.35;for(let q=dt;q>1e-6;q-=.008){const h=Math.min(q,.008);D.phv+=((f-D.ph)*w0*w0-2*z*w0*D.phv)*h;D.ph=cl(D.ph+D.phv*h,-.02,1.5)}const k=cl(D.w/40,0,1)*cl(D.ph/.06,0,1);D.tr=k*(.0036*Math.sin(D.vt*23)+.0026*Math.sin(D.vt*37.7+1)+.0016*Math.sin(D.vt*61+2));return D.ph+D.tr}
let LPH=-9;function mueveFreno(dt){if(S.p!==2)return false;const f=freno(dt)+GOL.y(3.2,2.2,.016);if(Math.abs(f-LPH)<4e-4)return false;const a=LPH;LPH=f;ponFreno(1,f);GFR.updateMatrixWorld(true);
 const s=(r,q,R)=>{const m=(a>-8?(a+f)/2:f);esm(AX+r*Math.sin(m),AY+r*Math.cos(m),ZC+ZB,R+Math.abs(r)*Math.abs(f-a)/2)};s(.088,0,.013);s(.062,0,.013);s(.036,0,.013);s(.010,0,.043);s(-.049,0,.024);ZN.ins=true;return true}
function tuerca(){GTU.rotation.x=S.u*22+GOL.y(9,6,.02)}
/* ----- pantallas del medidor ----- */
const CIF=[false,false,false,false];
function pantallas(dt){D.tn+=dt;D.ts+=dt;const n=nrev();if(D.tn>=.48){D.tn=0;const p4=s=>String(s).padStart(4,' ');if(DN.set(p4(Math.round(n+(n>5?(rnd()-.5)*2.4:0)))))CIF[0]=true;if(DT1.set(p4(Math.round(S.dT?D.T1-D.T2:D.T1))))CIF[1]=true;const t=D.T2.toFixed(1);if(DT2.set(t.length<5?' '.repeat(5-t.length)+t:t))CIF[2]=true;PIL[0].visible=!S.dT;PIL[1].visible=S.dT}
 const live=D.w>.5||OE.av;if(D.ts>=(S.len?.05:.16)&&(live||D.ts<8)){D.ts=live?0:9;oscMide();if(OE.av&&D.vt>=OE.av.t)OE.av=null;OSC_.set(++nOs);CIF[3]=true}}
const PAN=[...PVN.d,PAO];IM.vivo=true;IM.mueve(EJE.g,MRV.g,EMB.g,DESP.v.g,FRE.g,TUE.g);
/* ----- cada imagen ----- */
function paso(dt){if(dt<=0)return 1;if(dt>.25)dt=.25;for(let q=dt;q>1e-6;q-=.02)fisica(Math.min(q,.02));
 // la cámara lenta entra y sale poco a poco
 const s=S.len?1:0;D.sl+=cl(s-D.sl,-dt*1.6,dt*1.6);const fr=Math.pow(SLW,-D.sl),dv=dt*(.35+.65*(D.sl>0?Math.max(fr,.12):1));D.vt+=dt;D.vf=(D.vf||0)+dt*Math.max(fr,.10);
 const dg=D.w*dt*fr,t0=D.tv;D.tv+=dg;if(D.tv>1e4)D.tv-=DPI*Math.floor(D.tv/DPI);const t1=D.tv,ex=Math.min(dg,DPI*.98);
 let vivo=false;if(dg>1e-7||NIT===null){postura(t1-ex,t1);zonasMotor(t1-ex,t1);vivo=true}
 // llama
 const ll=S.fu?1:0;if(D.ll!==ll){D.ll=cl(D.ll+(ll?dt*3.2:-dt*4.5),0,1);uFL.value=D.ll;LLG.visible=D.ll>.003;esf(XBQ,HB+.045,ZC,.062)}LLM.uniforms.uT.value=D.vf;LLM.uniforms.uA.value=D.ll;if(D.ll>0){esm(XBQ,YME+.0115,ZC,.0185);vivo=true}
 const g=GOL.paso(dt),a=mueveFreno(dt);if(g||GOL.t<2.2||D.tu){D.tu=false;tuerca();if(S.p===2){GTU.updateMatrixWorld(true);ZN.malla(TUE.casters[0],.004,ZN.M)}}
 pantallas(dt);suena(dt);PAN.forEach((m,i)=>{if(CIF[i]){CIF[i]=false;ZN.cifra(m)}});if(aireStep(dt))aireZonas();
 if(D.led>0){D.led-=dt;const on=D.led>0&&Math.sin(D.led*38)>0;if(LEU.visible!==on){LEU.visible=on;ZN.malla(LEU,.003,ZN.M)}}
 if(ZN.hay())return vivo||a?1:true;return vivo||g||a||D.im>0||D.led>0||GOL.t<2.2?1:110}
const sig=()=>{mcSync();sigue()};
// piloto de la memoria USB
const LEU=new THREE.Mesh(new THREE.SphereGeometry(.0011,10,8),new THREE.MeshBasicMaterial({color:'#5dff6a',toneMapped:false}));LEU.applyMatrix4(mul(MOS,oP(OUS[0],OUS[1]-3.8,.0330)));LEU.visible=false;LEU.userData.noFit=true;GO.add(LEU);IM.mueve(LEU);
/* ----- lo que se puede hacer ----- */
const enO=(X,Y,z)=>V3(0,0,0).applyMatrix4(mul(GO.matrixWorld,MOS,oP(X,Y,z))),enG=(x,y,z)=>V3(x,y,z).applyMatrix4(GM.matrixWorld);
function impulsa(){if(D.im<=0&&D.w<PHY.push)D.im=.32;SON.empuja(enG(AX,AY,ZC));sig()}
function mechero(){S.fu=!S.fu;S.fu?SON.prende(enG(XBQ,YME,ZC)):SON.apaga(enG(XBQ,YME,ZC));sig()}
function pantalla(){S.dT=!S.dT;D.tn=9;SON.boton(V3(pX(.082),pY(.782),0).applyMatrix4(GV.matrixWorld));sig()}
let tuU=0;function setU(u){u=cl(Math.round(u*1000)/1000,0,1);if(u===S.u||S.p!==2)return;S.u=u;tuerca();D.tu=true;if(Math.abs(u-tuU)>=.010){tuU=u;SON.rosca(enG(AX-.03,AY+.015,ZC+ZB))}sig()}
function guarda(){S.k=(S.k||0)+1;const d=new Date(),z=v=>String(v).padStart(2,'0'),n='stirling_'+z(S.k)+'.txt',s=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds());OE.av={n,t:D.vt+2.6};D.ts=9;D.led=2.2;SON.tecla(enO(...OCO,0),1);SON.pita(enO(...OCO,0));bajar(n,archivo(s));sig()}
function bajar(n,t){try{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){}}
function lenta(on){S.len=!!on;D.ts=9;S.la=false;lenUi();sig()}
const lenB=$('#lenBtn'),lenUi=()=>{lenB.classList.toggle('on',S.len);lenB.setAttribute('aria-pressed',S.len)};lenB.onclick=()=>lenta(!S.len);
function setP(p){if(p===S.p)return;IM.funde(420);S.p=p;LPH=-9;D.ph=D.phv=0;montaF(p);LUCES.a();if(p===2)SON.pinza(enG(AX,AY,ZC+ZB));else SON.goma(enG(AX,HB,ZC+ZB),.8);invalidate();sig()}
GOL.L.push(k=>{SON.mesa(k);SON.cristal(enG(XBQ,HB+.03,ZC),.20*k,.62)});

/* ================= todo en su sitio ================= */
const VW={S:[-.10,.36],T:[-.06,.50],P:[-.10,.35]};
function montaF(p){ponFreno(p===2?1:0,p===2?Math.max(0,D.ph):0);tuerca();GFR.updateMatrixWorld(true)}
function coloca(){const L=LY();GM.position.set(L.e[0],0,L.e[1]);GV.position.set(L.v[0],0,L.v[1]);GO.position.set(L.o[0],0,L.o[1]);for(const k in CAB)CAB[k].B.g.visible=k===(TALL?'T':'S');montaF(S.p);postura(D.tv,D.tv)}
function layout(){coloca();SC.updateMatrixWorld(true);uFC.value.copy(enG(XBQ,YME+.0080,ZC));ZAI=null}
LUCES.def(()=>[1,2],()=>S.p,k=>montaF(k));
function applyState(){D.ll=S.fu?1:0;uFL.value=D.ll;LLG.visible=!!S.fu;D.sl=S.len?1:0;D.tn=D.ts=9;pantallas(0);CIF.fill(false);NIT=null;coloca();lenUi();invalidate()}
function reinicio(){S=initState();Object.assign(D,{ph:0,phv:0,im:0,tv:.4,led:0});OE.av=null;regimen();if(AUGON)setAug(false);applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.Ta>18&&x.Ta<26&&x.p>920&&x.p<960&&Math.abs(x.kw-1)<.02&&Math.abs(x.kf-1)<.05&&Math.abs(x.dT)<3))return;LAB={Ta:+x.Ta,p:+x.p,kw:+x.kw,kf:+x.kf,dT:+x.dT};S={p:s.p===2?2:1,u:f('u',0,1,0),dT:!!s.dT,fu:true,len:!!s.len,k:Math.round(f('k',0,99,0))};regimen();D.ph=Math.asin(cl(D.Mb/MMX,0,1))}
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
 for(const [q,k] of[[h,18],[o,19]]){q.frustumCulled=false;q.visible=false;q.layers.set(6);q.renderOrder=k;q.userData.noFit=q.userData.noFis=true;GM.add(q)}IM.X6.push(o,h);return {o,h,g,P,C,A,Q,uA,uX,uK,m}})();
let ZAI=null;function airePos(){const H=PHY,t=D.tv,sn=Math.sin(t),q=mec(t),Tc=D.T2+273.15,Th=Tc+H.eps*Math.max(0,D.T1-D.T2),Tw=Tc+H.om*(Th-Tc),xl=q.xd,xr=xl+LDS,yb=q.yp-.0080,k=cl((D.T1-D.T2)/70,0,1),m=[(H.VD*(1+sn)/2+H.Vhd)/Th,H.Vr*.7/((Th+Tc)/2),(H.VD*(1-sn)/2+H.Vcd)/Tc,1.3/Tc,6*(1-Math.cos(t))/Tw],c=[0];let M=0;for(const v of m)M+=v;for(let i=0;i<5;i++)c.push(c[i]+m[i]/M);
 AIR.uX.value.set(xl+.002,xr-.006,yb);AIR.uK.value=k;const R=.0143,dome=r=>.0175*Math.sqrt(Math.max(0,1-(r/.0152)**2));
 for(let i=0;i<AIR.Q.length;i++){const e=AIR.Q[i],w=e.f*D.vf*DPI+e.p,J=.00050,jx=J*Math.sin(w),jr=J*Math.cos(1.37*w+e.p),j=3*i;let X=0,Y=0,Z=0,a=1,h=0;const u=z=>cl((e.s-c[z])/(c[z+1]-c[z]||1),0,1),ca=Math.cos(e.a),sa=Math.sin(e.a);
  if(e.s<c[1]){const r=e.r*R,x1=AX+.1440+dome(r)-.0012,x0=xr-.0130+dome(r)*.72+.0012;X=x1-u(0)*Math.max(.0004,x1-x0)+jx;Y=AY+(r+jr)*ca;Z=ZC+(r+jr)*sa;h=1}
  else if(e.s<c[2]){const v=u(1);X=xr-.0130-v*(xr-.0130-xl)+jx;Y=AY+.01505*ca;Z=ZC+.01505*sa;h=1-v}
  else if(e.s<c[3]){const r=e.r*R;X=xl-.0010-u(2)*Math.max(.0004,xl-.0010-(AX+.0452))+jx;Y=AY+(r+jr)*ca;Z=ZC+(r+jr)*sa}
  else if(e.s<c[4]){const v=u(3),y=AY-.0205-v*1.16*(AY-.0205-HB-.0146);X=AX+.0240+.0020*e.r*ca;Y=y;Z=ZC+.0020*e.r*sa;a=y<HB+.0150?0:1}
  else{const r=e.r*.0114;X=AX+(r+jr)*ca;Y=HB+.0162+u(4)*Math.max(0,yb-HB-.0174)+jx;Z=ZC+(r+jr)*sa;a=yb-HB<.0166?0:1}
  AIR.P[j]=X;AIR.P[j+1]=Y;AIR.P[j+2]=Z;AIR.C[i]=h*k;AIR.A[i]=a}
 for(const z of['position','aC','aA'])AIR.g.attributes[z].needsUpdate=true}
function aireStep(dt){const on=AUGON&&!WIN,A=AIR.uA,a0=A.value;A.value=cl(a0+(on?dt*3:-dt*4),0,.95);AIR.o.visible=AIR.h.visible=A.value>0;if(!AIR.o.visible)return a0>0;AIR.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));airePos();return true}
function aireZonas(){if(!ZAI){ZAI=[];for(const [x,y,r] of[[.056,0,.021],[.084,0,.021],[.112,0,.021],[.142,0,.023],[.024,-.038,.021],[0,-.042,.021]]){const v=enG(AX+x,AY+y,ZC);ZAI.push([v.x,v.y,v.z,r])}}for(const z of ZAI)ZN.M.push(z)}
// con el aire a la vista, el motor va a cámara lenta: a su velocidad no se podría seguir. Al quitarlo, vuelve a como estaba
function augSync(on){if(on){AIR.o.visible=AIR.h.visible=true;if(!S.len){lenta(true);S.la=true}}else if(S.la)lenta(false);sigue()}

/* ================= lo que se oye ================= */
// El motor: el aire que se comprime y se expande, y los toques de las bielas en cada vuelta. Va a la velocidad del motor
SON.bucle('mot',{g:.30,p:()=>enG(AX,AY,ZC),hace(sr){const V=16,L=Math.round(sr*60/945),N=L*V,d=new Float32Array(N),R=Math.random;let b=0,b2=0;for(let k=0;k<2;k++)for(let i=0;i<N;i++){const u=(i%L)/L,w=R()*2-1;b+=.14*(w-b);b2+=.018*(b-b2);if(k)d[i]=(b-b2)*(.22+.78*Math.pow(Math.abs(Math.sin(DPI*u)),1.4))*.34}
 const g=(k,t,f,a,td)=>{const i0=Math.round((k+t+(R()-.5)*.008)*L),n=Math.round(td*7*sr);for(let j=0;j<n;j++)d[(i0+j+N)%N]+=a*Math.exp(-j/sr/td)*Math.sin(DPI*f*j/sr)*Math.min(1,j/(sr*.0007))};
 for(let k=0;k<V;k++){const a=.82+.36*R(),c=.7+.6*R();g(k,.02,94+5*R(),.30*a,.017);g(k,.02,188,.11*a,.011);g(k,.52,76,.15*a,.015);g(k,.09,1320+160*R(),.055*c,.0024);g(k,.09,2850,.028*c,.0015);g(k,.59,1040+140*R(),.044*c,.0026);g(k,.59,2260,.020*c,.0015)}return d}});
SON.capa('sop',{r:'r',f:[['lowpass',560],['highpass',90]],g:.16,p:()=>enG(AX,AY,ZC)});SON.capa('lla',{r:'r',f:[['bandpass',230,.5],['lowpass',900]],g:.030,p:()=>enG(XBQ,YME,ZC)});SON.capa('roz',{r:'b',f:[['bandpass',2500,1.2],['highpass',1100]],g:.110,p:()=>enG(AX,AY,ZC+ZB)});SON.capa('ven',{r:'r',f:[['bandpass',430,.8]],g:.0052,p:()=>enO(150,70,-.05)});
SON.empuja=p=>{SON.roce({r:'r',f:[['bandpass',420,.7]],v:.34,a:.05,d:.30,p});SON.goma(p,.5)};
SON.prende=p=>{for(const t of[0,.05])SON.roce({f:[['bandpass',4200,1.4]],v:.10,a:.001,d:.022,p,t});SON.roce({r:'r',f:[['lowpass',620]],v:.42,a:.035,d:.26,p,t:.10})};
SON.apaga=p=>{SON.metal(p,.42,1.25);SON.roce({r:'r',f:[['bandpass',760,.6]],v:.26,a:.006,d:.17,p})};
SON.rosca=p=>{SON.roce({f:[['bandpass',3500,3]],v:.075,a:.001,d:.012,p});SON.golpe([[1850,.010,.022],[2900,.006,.014]],1,p)};
SON.pita=p=>SON.golpe([[2740,.060,.14],[5480,.008,.09]],1,p,.03);SON.pinza=p=>{SON.goma(p,.9);SON.metal(p,.30,1.4)};
let sT=9,sCi=0;function suena(dt){const f=1-D.sl,v=cl(D.w/99,0,1.15);if(D.sl>.5&&D.w>.5){const c=Math.floor(D.tv/Math.PI);if(c!==sCi){sCi=c;const p=enG(AX,AY,ZC),z=c%2?.62:1;SON.golpe([[88,.20*z,.15],[176,.08*z,.10],[263,.03*z,.07]],1,p);SON.roce({f:[['bandpass',1150,1.6]],v:.10*z,a:.002,d:.030,p,t:.05})}}
 sT+=dt;if(sT<.07)return;sT=0;SON.marcha('mot',f*f*Math.pow(v,.8),Math.max(.05,D.w/98.96),.06);SON.pon('sop',D.sl>.5&&D.w>.5?Math.pow(Math.abs(Math.sin(D.tv)),1.3):0,1,.05);SON.pon('lla',D.ll*(.75+.5*rnd()),1,.10);SON.pon('roz',f*v*cl(D.Mb/.008,0,2.2)*(.7+.3*Math.sin(D.vt*31)),.9+.2*v,.03);SON.pon('ven',1)}

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const vis=(f,d,a=0,e=.30)=>()=>[f(),d,a,e],KEYS={vol:{tap:impulsa,dbl:vis(()=>enG(AX,AY,ZC+.03),.36,-.06,.12)},mot:{dbl:vis(()=>enG(AX+.045,AY-.018,ZC),.50,-.10,.22)},mec:{tap:mechero,dbl:vis(()=>enG(XBQ,HB+.045,ZC),.26,-.05,.20)},esc:{dbl:vis(()=>enG(AX+.040,AY+.052,ZC+ZES),.30,0,.06)},med:{dbl:vis(()=>V3(0,.120,0).applyMatrix4(GV.matrixWorld),.50,0,.08)},pan:{tap:pantalla,dbl:false},osc:{dbl:vis(()=>V3(0,.085,0).applyMatrix4(GO.matrixWorld),.52,0,.18)},cop:{tap:guarda,dbl:false}};
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
for(const [b,k] of[[MOT,'mot'],[EJE,'vol'],[PVN.B,'med'],[OSI_.B,'osc'],[FRE,'esc'],[BES,'esc'],[TUE,'tor']])tag(b,k);for(const q of PVN.d)q.userData={k:'med',pick:true,noFit:true};PAO.userData={k:'osc',pick:true,noFit:true};
caja3(GE,MX(0,.0345,0),new THREE.CylinderGeometry(RV,RV,.006,40),'vol');caja3(GM,MX(XBQ,HB+.034,ZC),new THREE.CylinderGeometry(.0245,.0245,.066,24),'mec');caja3(GM,MX(AX+.100,AY,ZC,0,0,Math.PI/2),new THREE.CylinderGeometry(.017,.017,.120,20),'mot');
caja3(GV,MX(pX(.082),pY(.782),.004),new THREE.BoxGeometry(.020,.020,.010),'pan');caja3(GO,mul(MOS,oP(...OCO,.003)),new THREE.BoxGeometry(.018,.012,.008),'cop');
{const g=()=>S.u,c=()=>scr(enG(AX,AY,ZC+ZB));KEYS.tor={wheel(q){setU(g()+q*.010)},dbl:KEYS.esc.dbl,grab(h,e){const x0=e.clientX,y0=e.clientY,u0=g();return {move(q){setU(u0+((q.clientX-x0)-(q.clientY-y0))*.0022)},end(){}}}};caja3(GTU,new THREE.Matrix4(),new THREE.SphereGeometry(.0110,14,10),'tor')}
const HLG={tor:[...TUE.casters]};

/* ================= lecturas, de cerca ================= */
const fig=(t,el,c)=>{const g=document.createElement('figure');if(c)g.className=c;g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const ROS=rz('Pantalla del osciloscopio','ros'),RPA=rz('Escala del medidor de par','rpa'),OSD_=document.createElement('div');OSD_.className='din';OSD_.appendChild(OSC_.dom('dos'));ROS.appendChild(OSD_);
const PIN=mkPin('pinL','','El medidor, el osciloscopio y la escala del par, de cerca',{cls:'lect fix',draw(br){const Z=ROS._rz;if(Z){const t='scale('+Z.z+') translate('+(-Z.x*100)+'%,'+(-Z.y*100)+'%)';if(OSD_._t!==t){OSD_._t=t;OSD_.style.transform=t}}if(S.p!==2)return;
 // la tira de la escala se queda quieta mientras la aguja está en ella; si se acerca al borde, la sigue
 const q=rectIn(RPA,br),f=D.ph;D.fv=cl(D.fv??.22,Math.max(.22,f-.22),Math.max(.22,f+.10));const v=D.fv,R=.0891;drawOrtho(q,V3(R*Math.sin(v),R*Math.cos(v),0).applyMatrix4(GES.matrixWorld),V3(0,0,-1),V3(Math.sin(v),Math.cos(v),0),Math.max(.058,.0236*q.w/Math.max(1,q.h)),{near:.012,far:.0012,bg:CLARO})}});
{const g=document.createElement('div');g.className='gru';g.append(fig('<span class="lg">Giro </span><i>n</i> (min<sup>−1</sup>)',DN.dom('dme')),fig('',DT1.dom('dme')),fig('<i>T</i><sub>2</sub> (°C)',DT2.dom('dme')));PIN.el.append(g,fig('<span class="lg">Osciloscopio: ciclo</span><span class="sm">Ciclo</span> <i>p</i>-<i>V</i>',ROS,'fos'),fig('Par <i>M</i> (10<sup>−3</sup> N·m)',RPA,'fpa'));const c=g.children[1].querySelector('figcaption');MC.push(()=>{const t=S.dT?'Δ<i>T</i> (°C)':'<i>T</i><sub>1</sub> (°C)';if(c._t!==t){c._t=t;c.innerHTML=t}})}

/* ================= panel ================= */
const IC={usb:'<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.500 1.500 V9.500 M4.300 6.600 L7.500 9.800 L10.700 6.600 M2 13 H13" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',fue:'<svg width="12" height="15" viewBox="0 0 12 15" aria-hidden="true"><path d="M6 1 C6.500 4 10.500 5.500 10.500 9.500 A4.500 4.500 0 0 1 1.500 9.500 C1.500 7.500 2.800 6.700 3.400 5 C4.400 5.700 4.700 6.600 4.700 7.300 C5.800 5.800 6.300 3.500 6 1 Z" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round"/></svg>',gir:'<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M12.800 7.500 A5.300 5.300 0 1 1 10.500 3.100 M10.900 .8 V3.500 H8.200" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
partes([['1','sin carga'],['2','con carga']],()=>S.p-1,i=>setP(i+1));
mcSl(()=>({l:()=>'Freno',n:'Tornillo del freno',a:0,b:1,s:.001,f:.004,g:()=>S.u,w:setU,hl:'tor'})).classList.add('sfr');
mcActs([{go:true,h:()=>IC.usb+'<span>Guardar en USB</span>',on:guarda}]);
mcActs([{h:()=>IC.gir+'<span>Impulsar</span>',on:impulsa},{h:()=>IC.fue+'<span>'+(S.fu?'Apagar':'Encender')+'</span>',on:mechero}]);
ventanitas(PIN,{port:['vst','vfi','viz','vde'],mas:[]});
const API={SON,GOL,IM,ZN,LUCES,D,CY,OE,LAY,CAB,GIR,PIN,GM,GV,GO,GFR,DESP,LLG,LLM,setU,setP,guarda,impulsa,mechero,pantalla,lenta,fisica,regimen,postura,archivo,ciclo,coloca,scr,enG,enO,nrev,OSC_,DN,DT1,DT2,pAt,vAt};
