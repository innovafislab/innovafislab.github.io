/* ================= estado y física ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: módulo de Young de los dos metales (Pa), grosor de las barras (m), longitud de cada una (m), frecuencia del diapasón A y lo que se aparta de ella el B sin pesa (Hz)
const ROA=7800,ROL=2780,F0=440,FSM=8192,NSM=16384,DLT=.0003,KF=(b,E,ro)=>1.85*1.85*b/Math.PI*Math.sqrt(E/(48*ro));
function newLab(){const E=193e9*(1+(rnd()-.5)*.03),b=BS*(1+(rnd()-.5)*.010),EL=73e9*(1+(rnd()-.5)*.02),bl=.0080*(1+(rnd()-.5)*.008),fa=F0+(rnd()-.5)*.8;
 return {E,b,EL,bl,L:FS.map(f=>Math.sqrt(KF(b,E,ROA)/(f*(1+(rnd()-.5)*.006)))-DLT),La:Math.sqrt(KF(bl,EL,ROL)/fa)-DLT,fa,db:(rnd()-.5)*.5,mu:.217*(1+(rnd()-.5)*.08),n:Math.floor(rnd()*1e6)}}
let LAB=newLab();const SESV=1;
const initState=()=>({t:1,i:2,w:.45,q:12}); // 0, los siete pequeños; 1, los dos grandes. Diapasón que está en el soporte; altura de la pesa (en longitudes de barra); abertura del calibre (mm)
let S=initState();
const flex=u=>u*u*(6-4*u+u*u)/3,fS=i=>KF(LAB.b,LAB.E,ROA)/(LAB.L[i]+DLT)**2,fA=()=>LAB.fa,fB=()=>(LAB.fa+LAB.db)/Math.sqrt(1+LAB.mu*flex(S.w)**2);
// D.q: dónde va cada diapasón pequeño, de la base (0) al soporte (1); D.mv: 0 si no hay ninguno por el camino; D.gp: se ha pedido un golpe y se espera a que el diapasón esté en su sitio; D.eb y D.es: los que han llegado a la base (el último y cuántos van) y al soporte
// D: amplitud compleja de cada diapasón (la de 1 es la de un golpe normal), vista desde un reloj que gira a la frecuencia base; el A y el B se acoplan un poco por el aire de las cajas
const D={a:[0,0],b:[0,0],c:0,ph:0,pc:0,fj:1,cur:2,q:Array(NS).fill(0),mv:0,gp:false,eb:[0,0],es:0,sl:0,sb:0,seg:[],now:null,viv:false,rec:false,tg:9,lt:0,t:0};
const TAU=[3.6,3.2],KAP=.16,amp=z=>Math.hypot(z[0],z[1]);
const base=()=>S.t?F0:fS(D.cur)*D.fj;
// un paso de reloj h (s); fuera de las medidas, a saltos de unos milisegundos
function osc(h){const g=AUGON?1:Math.exp(-h/TAU[S.t]);if(!S.t){D.a[0]*=g;D.a[1]*=g;return}
 const wa=2*Math.PI*(fA()*D.fj-F0)*h,wb=2*Math.PI*(fB()*D.fj-F0)*h,k=KAP*h,[ax,ay]=D.a,[bx,by]=D.b,ca=Math.cos(wa),sa=Math.sin(wa),cb=Math.cos(wb),sb=Math.sin(wb),px=ax-k*by,py=ay+k*bx,qx=bx-k*ay,qy=by+k*ax;D.a[0]=g*(px*ca-py*sa);D.a[1]=g*(px*sa+py*ca);D.b[0]=g*(qx*cb-qy*sb);D.b[1]=g*(qx*sb+qy*cb)}
const gau=()=>{let s=0;for(let i=0;i<6;i++)s+=rnd();return (s-3)*1.414};
// lo que recoge el micrófono en n muestras seguidas
function muestras(o,i0,n){const h=1/FSM,w=2*Math.PI*base()*h,wc=w*6.27,dc=Math.exp(-h/.09),kS=S.t?.44:.62;for(let i=i0;i<i0+n;i++){D.ph+=w;D.pc+=wc;D.c*=dc;osc(h);const x=D.a[0]+(S.t?D.b[0]*.96:0),y=D.a[1]+(S.t?D.b[1]*.96:0);o[i]=kS*(x*Math.cos(D.ph)-y*Math.sin(D.ph))+.10*D.c*Math.sin(D.pc)+.0035*gau()}D.ph%=2*Math.PI;D.pc%=2*Math.PI}
function toque(k){const A=.92+rnd()*.16,f=rnd()*6.283;if(k==='B'){D.b[0]=A*Math.cos(f);D.b[1]=A*Math.sin(f)}else{D.a[0]=A*Math.cos(f);D.a[1]=A*Math.sin(f)}D.c=1;if(!S.t)D.fj=1+(rnd()-.5)*.0014;D.gol=(D.gol||0)+1;D.gk=k;if(AUGON)D.sl=0}

/* ================= el programa del ordenador: enseña en directo los dos últimos segundos de señal y su espectro; al grabar, los deja fijos ================= */
const G={y:null,n:0,sp:null,fm:0,am:0,vt:[0,2],vf:[0,600],ct:null,cf:null,dirty:true,k:0};
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,c=Math.cos(a),s=Math.sin(a),h=l>>1;for(let i=0;i<n;i+=l){let x=1,y=0;for(let j=i;j<i+h;j++){const u=re[j+h]*x-im[j+h]*y,v=re[j+h]*y+im[j+h]*x;re[j+h]=re[j]-u;im[j+h]=im[j]-v;re[j]+=u;im[j]+=v;const q=x*c-y*s;y=x*s+y*c;x=q}}}}
const DF=FSM/NSM,FMX=1000,NF=FMX/DF;
function espectro(n=NSM){const re=new Float64Array(NSM),im=new Float64Array(NSM);for(let i=0;i<n;i++)re[i]=G.y[i]*(.5-.5*Math.cos(2*Math.PI*i/n));fft(re,im);G.sp=new Float32Array(NF+1);let m=0,k=0;for(let i=1;i<=NF;i++){const v=Math.hypot(re[i],im[i])/n*4;G.sp[i]=v;if(i*DF>40&&v>m){m=v;k=i}}G.am=m;G.fm=k*DF}
const vista=()=>{G.vt=[0,2];G.vf=S.t?[380,480]:[200,550];G.ct=G.cf=null};
// D.viv: la señal entra en directo; D.tg: tiempo desde el último golpe; D.rec: se ha pedido grabar y se espera a que la ventana de dos segundos esté llena
const GEN=2.05;
function directo(){if(!D.viv){G.y=new Float32Array(NSM);for(let i=0;i<NSM;i++)G.y[i]=.0035*gau();G.n=NSM;G.sp=null;G.am=0;G.vt=[0,2];G.ct=G.cf=null;D.viv=true;G.gr=false;sig()}D.tg=0;G.ns=0;G.dirty=true}
function entra(dt){const n=Math.min(NSM,Math.max(1,Math.round(dt*FSM)));G.y.copyWithin(0,n);muestras(G.y,NSM-n,n);G.ns+=n;G.dirty=true;if(G.ns>1300){G.ns=0;espectro()}
 if(D.rec&&D.tg>=GEN)fija();else if(D.tg>4&&amp(D.a)<.004&&amp(D.b)<.004){D.viv=D.rec=false;espectro();sig()}}
function fija(){D.viv=D.rec=false;espectro();G.k++;G.gr=true;G.dirty=true;sig()}
function graba(){if(!D.viv||D.rec)return;D.rec=true;G.dirty=true;if(D.tg>=GEN)fija();sig()}
function borra(){D.viv=D.rec=false;G.gr=false;G.y=null;G.n=0;G.sp=null;vista();G.dirty=true}
// al abrir la práctica, el programa ya enseña una señal grabada
function deEntrada(){const a=D.a.slice(),b=D.b.slice(),f=D.fj;toque(S.t?'A':'S');if(S.t)toque('B');D.c=0;for(let i=0;i<60;i++)osc(.004);G.y=new Float32Array(NSM);muestras(G.y,0,NSM);G.n=NSM;espectro();G.gr=true;D.viv=D.rec=false;D.a=a;D.b=b;D.fj=f;D.c=0;vista();G.dirty=true}
/* ---- dibujo de las dos gráficas ---- */
const CS={bg:'#ffffff',ink:'#1d2733',gr:'#dfe5ec',ax:'#7d8995',l:'#1f6fd0',c:'#d2352b'},es=(v,d)=>v.toFixed(d).replace('.',LNG.t(',','.')).replace('-','−');
function pasoB(r,n){const p=Math.pow(10,Math.floor(Math.log10(r/n)));for(const k of[1,2,5,10])if(r/(k*p)<=n)return k*p;return 10*p}
// marco con divisiones; devuelve la función que pasa del valor al punto
function marco(x,X,Y,W,H,v,fs,lab){const n=Math.max(2,Math.floor(W/(fs*4.4))),st=pasoB(v[1]-v[0],n),d=Math.max(0,-Math.floor(Math.log10(st)+1e-9)),f=q=>X+(q-v[0])/(v[1]-v[0])*W;x.fillStyle=CS.bg;x.fillRect(X,Y,W,H);x.lineWidth=Math.max(1,fs*.045);x.strokeStyle=CS.gr;x.fillStyle=CS.ink;x.font='500 '+fs+'px '+FONT;x.textAlign='center';x.textBaseline='top';
 for(let q=Math.ceil(v[0]/st-1e-6)*st;q<=v[1]+st*1e-6;q+=st){const p=f(q);x.beginPath();x.moveTo(p,Y);x.lineTo(p,Y+H);x.stroke();const t=es(q,d),w=x.measureText(t).width/2;if(p+w<X+W-x.measureText(lab).width-fs*.6)x.fillText(t,Math.max(p,X+w),Y+H+fs*.28)}
 x.textAlign='right';x.font='600 '+fs+'px '+FONT;x.fillText(lab,X+W,Y+H+fs*.28);return f}
const borde=(x,X,Y,W,H,fs)=>{x.strokeStyle=CS.ax;x.lineWidth=Math.max(1,fs*.07);x.strokeRect(X,Y,W,H)};
function cursor(x,p,X,Y,W,H,fs,t){x.strokeStyle=CS.c;x.lineWidth=Math.max(1.4,fs*.10);x.beginPath();x.moveTo(p,Y);x.lineTo(p,Y+H);x.stroke();x.font='700 '+fs*1.05+'px '+FONT;const w=x.measureText(t).width+fs*.8,q=p+w+fs*.3>X+W?p-w-fs*.25:p+fs*.25;x.fillStyle='rgba(255,255,255,.92)';x.fillRect(q,Y+fs*.25,w,fs*1.5);x.fillStyle=CS.c;x.textAlign='left';x.textBaseline='middle';x.fillText(t,q+fs*.4,Y+fs*1.05)}
function pintaT(x,X,Y,W,H,fs){const v=G.vt,f=marco(x,X,Y,W,H,v,fs,'t (s)'),m=Y+H/2;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.strokeStyle=CS.gr;x.beginPath();x.moveTo(X,m);x.lineTo(X+W,m);x.stroke();
 if(G.y&&G.n){const k=H/2*.94,c=(v[1]-v[0])*FSM/W;x.strokeStyle=CS.l;x.lineJoin='round';x.beginPath();if(c>1.5){x.lineWidth=Math.max(1,W/900);for(let p=0;p<W;p++){const i0=Math.max(0,Math.floor(v[0]*FSM+p*c)),i1=Math.min(G.n,Math.ceil(v[0]*FSM+(c>5?Math.max(p*c+30,(p+1)*c):(p+1)*c))+1);if(i0>=i1)continue;let a=1e9,b=-1e9;for(let i=i0;i<i1;i++){const q=G.y[i];if(q<a)a=q;if(q>b)b=q}x.moveTo(X+p+.5,m-Math.min(1,b)*k-.5);x.lineTo(X+p+.5,m-Math.max(-1,a)*k+.5)}}
  else{x.lineWidth=Math.max(1.3,fs*.11);const i0=Math.max(0,Math.floor(v[0]*FSM)-1),i1=Math.min(G.n-1,Math.ceil(v[1]*FSM)+1);for(let i=i0;i<=i1;i++){const px=f(i/FSM),py=m-cl(G.y[i],-1,1)*k;if(i===i0)x.moveTo(px,py);else x.lineTo(px,py)}}x.stroke()}
 if(G.ct!==null&&G.y&&!D.viv){const d=cl(Math.ceil(-Math.log10((v[1]-v[0])/500)),2,4);cursor(x,f(G.ct),X,Y,W,H,fs,'t = '+es(G.ct,d)+' s')}x.restore();borde(x,X,Y,W,H,fs)}
function pintaF(x,X,Y,W,H,fs,big){const v=G.vf,f=marco(x,X,Y,W,H,v,fs,'f (Hz)');x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();const ok=G.sp&&G.am>.012;
 if(G.sp){const k=H*(big?.66:.80)/Math.max(G.am,.012),i0=Math.max(0,Math.floor(v[0]/DF)-1),i1=Math.min(NF,Math.ceil(v[1]/DF)+1);x.beginPath();for(let i=i0;i<=i1;i++){const px=f(i*DF),py=Y+H-G.sp[i]*k;if(i===i0)x.moveTo(px,py);else x.lineTo(px,py)}x.strokeStyle=CS.l;x.lineWidth=Math.max(1.3,fs*.11);x.lineJoin='round';x.stroke();x.lineTo(f(i1*DF),Y+H);x.lineTo(f(i0*DF),Y+H);x.fillStyle='rgba(31,111,208,.14)';x.fill()}
 if(G.cf!==null&&ok)cursor(x,f(G.cf),X,Y,W,H,fs,'f = '+es(G.cf,1)+' Hz');x.restore();
 if(big){x.textBaseline='top';x.textAlign='right';x.fillStyle=ok&&!(D.viv&&D.tg<GEN)?CS.ink:CS.ax;x.font='700 '+big+'px '+FONT;x.fillText(ok?LNG.t('Máximo: ','Maximum: ')+es(G.fm,1)+' Hz':G.sp?LNG.t('Señal muy débil','Very weak signal'):D.viv?'':LNG.t('Golpea el diapasón','Strike the tuning fork'),X+W-fs*.6,Y+fs*.45)}borde(x,X,Y,W,H,fs)}
// La pantalla del portátil: la ventana del programa, con su menú y sus botones, y debajo la barra del escritorio, con la hora de verdad. Lo que no cambia se dibuja una vez (PF)
let PF=null;FONTS.push(()=>{PF=null;G.dirty=true});LNG.cambio.push(()=>{PF=null;G.dirty=true;invalidate()});
function fondoPC(){const c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d'),R=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()},L=(...p)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.stroke()},T=(t,a,b,f,q='#27313c',g=400,al='left')=>{x.font=g+' '+f+'px '+FONT;x.textAlign=al;x.textBaseline='middle';x.fillStyle=q;x.fillText(t,a,b)},
  onda=(a,b,k,q)=>{x.strokeStyle=q;x.lineWidth=k*.13;x.lineCap='round';x.beginPath();for(let i=0;i<=40;i++){const u=i/40,y=Math.sin(u*Math.PI*6)*Math.sin(u*Math.PI)*k*.42;x[i?'lineTo':'moveTo'](a+(u-.5)*k,b-y)}x.stroke()};
 x.lineJoin=x.lineCap='round';x.fillStyle='#fbfcfd';x.fillRect(0,0,PW,PH);
 // título, con sus tres botones
 x.fillStyle='#e8edf3';x.fillRect(0,0,PW,34);x.fillStyle='#1f6fd0';R(12,7,20,20,5);x.fill();onda(22,17,15,'#fff');T(LNG.t('Analizador de sonido','Sound analyser'),42,18,17,'#1c2732',500);x.strokeStyle='#2b3642';x.lineWidth=1.5;L([PW-128,17.5],[PW-114,17.5]);x.strokeRect(PW-81,11.5,12,12);L([PW-34,11],[PW-21,24]);L([PW-21,11],[PW-34,24]);
 // menú
 let X=16;for(const t of LNG.en()?['File','Edit','View','Measure','Analysis','Help']:['Archivo','Edición','Ver','Medida','Análisis','Ayuda']){T(t,X,51,17);X+=x.measureText(t).width+26}
 // barra de herramientas
 x.fillStyle='#f1f4f8';x.fillRect(0,68,PW,44);x.strokeStyle='#d5dce4';x.lineWidth=1;L([0,68.5],[PW,68.5]);L([0,111.5],[PW,111.5]);const y=90,q='#44525f';x.strokeStyle=x.fillStyle=q;x.lineWidth=2;
 x.beginPath();x.moveTo(20,79);x.lineTo(30,79);x.lineTo(36,85);x.lineTo(36,101);x.lineTo(20,101);x.closePath();x.stroke();L([30,79],[30,85],[36,85]);                                   // nuevo
 x.beginPath();x.moveTo(58,99);x.lineTo(58,81);x.lineTo(66,81);x.lineTo(69,85);x.lineTo(81,85);x.lineTo(81,99);x.closePath();x.fillStyle='#f3c763';x.fill();x.stroke();                       // abrir
 x.fillStyle='#fff';R(102,79,22,22,3);x.fill();x.stroke();x.strokeRect(107,79,12,7);x.strokeRect(106,91,14,10);                                                                                  // guardar
 x.strokeStyle='#cdd5dd';x.lineWidth=1.5;L([143,78],[143,102]);x.fillStyle='#e0362c';x.beginPath();x.arc(168,y,9.5,0,7);x.fill();x.fillStyle=q;R(196,81,18,18,2.5);x.fill();x.fillStyle='#2f9e57';x.beginPath();x.moveTo(236,80);x.lineTo(253,y);x.lineTo(236,100);x.closePath();x.fill();x.strokeStyle='#cdd5dd';L([275,78],[275,102]); // grabar, parar y reproducir
 x.strokeStyle=q;x.lineWidth=2.2;for(const [a,s]of[[300,1],[338,0]]){x.beginPath();x.arc(a,88,8,0,7);x.stroke();L([a+6,94],[a+12,100.5]);L([a-4,88],[a+4,88]);if(s)L([a,84],[a,92])}x.lineWidth=2;L([372,100],[372,80]);L([372,100],[396,100]);onda(384,89,20,'#1f6fd0');x.strokeStyle='#cdd5dd';x.lineWidth=1.5;L([417,78],[417,102]);
 T('Sensor de sonido',436,y,17);T('8192 muestras/s',606,y,17,'#66727e');
 // barra del escritorio
 const B=PH-40,m=B+20;x.fillStyle='#dfe7ef';x.fillRect(0,B,PW,40);x.strokeStyle='#c6d0da';x.lineWidth=1;L([0,B+.5],[PW,B+.5]);x.fillStyle='#2f6db5';for(let i=0;i<9;i++){x.beginPath();x.arc(22+(i%3)*8,m-8+Math.floor(i/3)*8,2.7,0,7);x.fill()}
 x.fillStyle='#fff';R(58,B+7,238,26,13);x.fill();x.strokeStyle='#bfc9d3';x.stroke();x.strokeStyle='#66727e';x.lineWidth=2;x.beginPath();x.arc(76,m-1.5,5.5,0,7);x.stroke();L([80,m+2.5],[84,m+6.5]);T('Buscar',96,m+.5,15,'#66727e');
 x.fillStyle='#e9b03c';R(316,B+10,26,20,3);x.fill();x.fillStyle='#f8d27a';R(316,B+14,26,16,3);x.fill();                                                                                       // archivos
 x.strokeStyle='#2c86c9';x.lineWidth=2.2;x.beginPath();x.arc(379,m,11.5,0,7);x.stroke();x.beginPath();x.ellipse(379,m,5,11.5,0,0,7);x.stroke();L([368,m],[390,m]);                               // navegador
 x.fillStyle='#ffffff';R(406,B+3,38,33,5);x.fill();x.fillStyle='#1f6fd0';R(413,B+8,23,23,5);x.fill();onda(424.500,m-.5,17,'#fff');x.fillStyle='#1f6fd0';R(415,B+36,20,3,1.5);x.fill();            // el programa, abierto
 x.strokeStyle='#33404c';x.lineWidth=2.2;for(const r of[4,8.5,13]){x.beginPath();x.arc(1056,m+7,r,-2.3,-.84);x.stroke()}x.fillStyle='#33404c';x.beginPath();x.arc(1056,m+7,1.8,0,7);x.fill();      // red
 x.beginPath();x.moveTo(1082,m-3.5);x.lineTo(1087,m-3.5);x.lineTo(1093,m-9);x.lineTo(1093,m+9);x.lineTo(1087,m+3.5);x.lineTo(1082,m+3.5);x.closePath();x.fill();for(const r of[5,9]){x.beginPath();x.arc(1094,m,r,-.8,.8);x.stroke()} // sonido
 x.lineWidth=1.8;R(1120,m-6.5,25,13,3);x.stroke();x.fillRect(1123,m-3.5,17,7);x.fillRect(1146.500,m-2.5,2.5,5);return PF=c} // batería
function pantalla(){const x=PCX,h=new Date(),d2=v=>String(v).padStart(2,'0');x.drawImage(PF||fondoPC(),0,0);x.textBaseline='middle';x.textAlign='right';x.fillStyle='#27313c';x.font='500 15px '+FONT;x.fillText(h.getHours()+':'+d2(h.getMinutes()),PW-22,PH-28);x.fillText(d2(h.getDate())+'/'+d2(h.getMonth()+1)+'/'+h.getFullYear(),PW-22,PH-11);
 {const t=D.rec?LNG.t('Grabando…','Recording…'):D.viv?LNG.t('En directo','Live'):G.gr?LNG.t('Grabada','Recorded'):'';if(t){x.font='600 26px '+FONT;x.fillStyle='#1c2732';x.fillText(t,PW-24,91);const w=x.measureText(t).width;x.fillStyle=D.viv&&!D.rec?'#22a852':'#e0362c';x.beginPath();x.arc(PW-44-w,90,9,0,7);x.fill()}}
 pintaT(x,26,122,PW-52,216,35);pintaF(x,26,392,PW-52,318,35,66);PCM.needsUpdate=true}

/* ================= el mazo: de la mesa al diapasón y vuelta ================= */
const v=TALL=>LAY[TALL?1:0][S.t],PMZ=.60,XMZ=V3(0,Math.sin(PMZ),-Math.cos(PMZ)),YMZ=V3(0,Math.cos(PMZ),Math.sin(PMZ)),QMZ=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(XMZ,YMZ,V3(1,0,0))),YAX=V3(0,1,0),QG=new THREE.Quaternion(); // PMZ: el mango viene de delante y de abajo
// en el sistema del grupo de los diapasones; pose lo lleva a la mesa
const pieD=k=>{return k==='S'?{x:0,z:0,y:YS,L:LAB.L[D.cur],R:DP[0].R,s:-1}:{x:k==='A'?0:PB(v(TALL))[0],z:k==='A'?0:PB(v(TALL))[1],y:YG,L:LAB.La,R:DG[0].R,s:k==='A'?-1:1}};
const MZR=()=>TALL?{p:V3(-.020,.0133,-.042),a:.05}:{p:V3(.275,.0133,.100),a:.02};
// echado en la mesa: se apoya en el canto de la cabeza y en lo más grueso del mango, así que queda un poco inclinado
const enMesa=()=>{const r=MZR();return {p:r.p,q:new THREE.Quaternion().setFromAxisAngle(YAX,r.a).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),.0163))}};
function pose(k,th){const f=pieD(k),o=v(TALL),h=V3(f.x+f.s*(f.R+HMZ),f.y+f.L*.72,f.z).addScaledVector(XMZ,-LMZ),r=new THREE.Quaternion().setFromAxisAngle(YMZ,-f.s*th);h.add(XMZ.clone().multiplyScalar(LMZ).applyQuaternion(r));QG.setFromAxisAngle(YAX,o.r||0);return {p:h.applyQuaternion(QG).add(V3(o.g[0],0,o.g[1])),q:QG.clone().multiply(r).multiply(QMZ)}}
function golpea(k){if(CM.on)return;if(k!=='S'&&!S.t)k='S';if(k==='S'&&S.t)k='A';if(k==='S'&&D.q[D.cur]<1){D.gp=true;return}if(D.seg.some(s=>s.k===k&&s.hit))return;const last=D.seg.length?D.seg.findIndex(s=>s.fin):-1;if(last>=0)D.seg.length=last;else if(!D.seg.length)D.from={p:MAZ.position.clone(),q:MAZ.quaternion.clone()};
 D.seg.push({k,to:()=>pose(k,.48),d:.36,h:.05},{k,to:()=>pose(k,0),d:.085,acc:true,hit:true},{k,to:()=>pose(k,.40),d:.12,dec:true},{fin:true,to:enMesa,d:.42,h:.04});invalidate()}
function mazo(dt){if(!D.seg.length)return false;D.lt+=dt;for(;;){const s=D.seg[0];if(!s)return true;if(D.lt<s.d){const u=D.lt/s.d,e=s.acc?u*u:s.dec?1-(1-u)*(1-u):ease(u),t=s.to();MAZ.position.copy(D.from.p).lerp(t.p,e);if(s.h)MAZ.position.y+=s.h*Math.sin(Math.PI*e);MAZ.quaternion.copy(D.from.q).slerp(t.q,e);return true}
  D.lt-=s.d;const t=s.to();MAZ.position.copy(t.p);MAZ.quaternion.copy(t.q);D.from=t;if(s.hit){toque(s.k);directo()}D.seg.shift();if(!D.seg.length){D.lt=0;return true}}}

/* ================= paso del tiempo ================= */
// cambio de diapasón: vuelve a la base el que no toca y, cuando ha dejado libre el soporte, sale el elegido. Si se elige otro a mitad de camino, cada uno sigue desde donde está
function cambia(dt){const h=dt/.63;let m=0;for(let i=0;i<NS;i++)if(i!==D.cur&&D.q[i]>0){D.q[i]=Math.max(0,D.q[i]-h);if(!D.q[i])D.eb=[i,D.eb[1]+1];m=Math.max(m,D.q[i])}if(m<.2&&D.q[D.cur]<1){D.q[D.cur]=Math.min(1,D.q[D.cur]+h);if(D.q[D.cur]===1)D.es++}D.mv=Math.max(m,1-D.q[D.cur]);if(D.gp&&D.q[D.cur]===1){D.gp=false;golpea('S')}}
const asienta=()=>{D.q.fill(0);D.q[D.cur]=1;D.mv=0;D.gp=false}; // cada uno en su sitio, sin recorrido
const VIS=.0011; // desplazamiento que se dibuja en los extremos justo después del golpe (m)
function paso(dt){if(dt<=0)return true;D.t+=dt;let mv=mazo(dt);if(CM.paso(dt)){regla();mv=true}
 if(D.mv){cambia(dt);mv=true}
 D.tg+=dt;if(D.viv){entra(dt);mv=true}
 else if(!AUGON){const n=Math.max(1,Math.ceil(dt/.004));for(let i=0;i<n;i++)osc(dt/n);D.c*=Math.exp(-dt/.09)}
 if(AUGON){D.sl+=dt*2*Math.PI*.55;D.sb+=dt*2*Math.PI*.55*fB()/fA();mv=true}
 if(amp(D.a)>.004||amp(D.b)>.004)mv=true;else if(!AUGON){D.a=[0,0];D.b=[0,0]}wSync();return mv}

// un diapasón va de la base (A) al soporte (E): sale de su taladro hacia arriba, pasa entre los demás y la regla, y entra en el soporte desde arriba
const lleva=(A,E,u)=>u<=0?A:u>=1?E:ruta([A,V3(A.x,A.y+.036,A.z),V3(A.x*.82,E.y+.030,A.z*.70),V3(A.x*.28,E.y+.034,A.z*.60),V3(E.x,E.y+.032,A.z*.32),V3(E.x,E.y+.026,E.z),E],ease(u));
const VCT=V3(),QCT=V3(),contacto=()=>{const f=(i,x,z,r,k)=>{VCT.set(x,0,z).applyQuaternion(MAZ.quaternion).add(MAZ.position);CTO[k][i].set(VCT.x,VCT.y,VCT.z,r)};f(0,-LMZ+.012,0,.0100,'a');f(0,-LMZ+.080,0,.0072,'b');f(1,0,-.0040,.0132,'a');f(1,0,.0040,.0132,'b');CAL.updateWorldMatrix(true,false);const e=CAL.matrixWorld.elements,p=e[13],pl=Math.abs(e[9])>.97?Math.max(0,1-Math.max(0,p-.0005)/.012)**2:0;uCl.value.set(e[12],e[14],e[0],e[2]);uCs.value.set(CALU.uSl.value,pl)};
function wSync(){const o=v(TALL),t=S.t;GP.visible=!t;GG.visible=!!t;
 for(let i=0;i<NS;i++){const q=DP[i],g=q.G;if(g.userData.fix)continue;g.position.copy(lleva(WR[i].clone().add(GBA.position),V3(0,YS,0),D.q[i]));
  const A0=!t&&i===D.cur?amp(D.a):0;{const [x,z]=EN(o,XR+GBA.position.x,ZR+GBA.position.z),a=o.r||0,u=UCP[i];u.uCa.value.set(x,z,Math.cos(a),Math.sin(a));u.uCh.value.w=.8*(1-Math.min(1,D.q[i]*5))}q.set(AUGON?.0052*Math.min(1,A0)*Math.cos(D.sl):A0*VIS,AUGON)}
 for(const i of[0,1]){const z=t?amp(i?D.b:D.a):0;DG[i].set(AUGON?.0066*Math.min(1,z)*Math.cos(i?D.sb:D.sl):z*VIS*1.2,AUGON);AIR[i].g.visible=AUGON&&!!t;if(AIR[i].g.visible)AIR[i].set(.0125*Math.min(1,z)*Math.cos(i?D.sb:D.sl))}
 const pb=PB(o);contacto();PES.position.set(pb[0]+XPB-DG[1].u.value.x*flex(S.w)*(AUGON?1:0),YG+S.w*LAB.La,pb[1]);if(G.dirty&&(!D.viv||D.t-(D.tp||0)>.06||D.t<(D.tp||0))){D.tp=D.t;pantalla();G.dirty=false;if(WIN===PAN)PAN.sucio=true}}
const sig=()=>{mcSync();invalidate()};
const FND=()=>{for(let i=0;i<NS;i++){DP[i].G.scale.set(LAB.b/BS,LAB.L[i]/LS[i],1);DP[i].u.value.y=LS[i];}for(const q of DG)q.G.scale.set(LAB.bl/.0080,LAB.La/LAl,1)};
function diap(i){if(S.t||i===S.i)return;S.i=i;D.cur=i;D.mv=1;D.gp=false;if(D.seg.some(q=>q.hit)){D.from={p:MAZ.position.clone(),q:MAZ.quaternion.clone()};D.seg=[{fin:true,to:enMesa,d:.42,h:.04}];D.lt=0}D.a=[0,0];D.c=0;borra();sig()}
function pestana(t){if(t===S.t)return;S.t=t;D.a=[0,0];D.b=[0,0];D.c=0;D.fj=1;asienta();D.seg.length=0;D.lt=0;coloca();deEntrada();if(AUGON)augSync(true);DESK.pts=null;wSync();SC.updateMatrixWorld(true);BAKE.request();sig()}
function setW(x){x=cl(x,.12,.965);if(x===S.w)return;S.w=x;wSync();sig()}
function applyState(){D.cur=S.i;asienta();D.a=[0,0];D.b=[0,0];D.seg.length=0;D.fj=1;FND();deEntrada();coloca();CM.sync();wSync();invalidate()}
function reinicio(){S=initState();applyState();SC.updateMatrixWorld(true);DESK.pts=null;BAKE.request();mcSync()}
function sesLoad(s,x,f){const nu=(q,a,b)=>typeof q==='number'&&q>a&&q<b;if(!(nu(x.E,18e10,21e10)&&nu(x.b,.0038,.0042)&&nu(x.EL,70e9,76e9)&&nu(x.bl,.0078,.0082)&&nu(x.La,.11,.13)&&nu(x.fa,439,441)&&nu(x.db,-1,1)&&nu(x.mu,.1,.4)&&Array.isArray(x.L)&&x.L.length===NS&&x.L.every((q,i)=>Math.abs(q/LS[i]-1)<.05)))return;LAB=x;S={t:s.t?1:0,i:Math.round(f('i',0,NS-1,2)),w:f('w',.12,.965,.45),q:f('q',LAB.b*1000,40,12)}}

/* ================= el lado b de la barra, con el calibre ================= */
// Se mide la barra de la derecha: la pata fija entra entre las dos barras, y la móvil, por fuera. La regla del calibre queda por encima de los extremos, algo inclinada hacia atrás, como se sujeta para que le dé la luz
const YJ=.027,bmm=()=>(S.t?LAB.bl:LAB.b)*1000,fM=()=>S.t?DG[0]:DP[D.cur],CM=calAqui({open(){if(AUGON)setAug(false);D.a=[0,0];D.b=[0,0];S.q=bmm()+8},P:[{get q0(){return Math.round(bmm()+8)},a:3,b:30,sal:V3(0,.050,0),lo:bmm,
 m(){const o=v(TALL),f=fM(),[x,z]=EN(o,f.r*f.G.scale.x,0);return MX(x,yF()+LF()+YJ,z,0,o.r||0).multiply(MX(0,0,-.0058,-.14))},
 v(){const o=v(TALL),K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect,a=CAM.aspect>1,[x,z]=EN(o,a?.014:.021,0);return [V3(x,yF()+LF()+(a?-.004:-.006),z),a?Math.max(.220,.178/K):.112/K,(o.r||0)-.12,.14]}}]});

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.20,.30],T:[-.07,.52],P:[-.18,.27]};
function coloca(){const o=v(TALL);GF.position.set(o.g[0],0,o.g[1]);GF.rotation.y=o.r||0;GBA.position.set(o.b?o.b[0]:0,0,o.b?o.b[1]:0);{const p=PB(o);for(const i of[0,1]){const x=i*p[0],z=i*p[1],a=(o.d||0)+(i?-1:1)*Math.PI/2;for(const g of[CAJ[i].g,AIR[i].g]){g.position.set(x,0,z);g.rotation.y=a}CAJ[i].r.rotation.y=-a;DG[i].G.position.set(x,YG,z);const [X,Z]=EN(o,x,z),t=(o.r||0)+a+Math.PI/2;UCA[i].uCa.value.set(X,Z,Math.cos(t),Math.sin(t));REB.a[i].copy(UCA[i].uCa.value);if(!S.t)REB.a[i].x=9;REB.b[i].set(CL/2,CW/2,CH);REB.c[i].set(.195,.034,.028)}}MIC.position.set(o.m[0],0,o.m[1]);MIC.rotation.y=GIR(o.m);ITF.position.set(o.i[0],0,o.i[1]);ITF.rotation.y=GIR(o.i);for(const [i,q,h] of[[2,MIC,.0155],[3,ITF,.0165]]){const t=q.rotation.y+Math.PI/2;REB.a[i].set(q.position.x,q.position.z,Math.cos(t),Math.sin(t));REB.b[i].set(i>2?.0350:.0290,h,.0228);REB.c[i].set(.55,.55,.53)}LPT.position.set(o.pc[0],0,o.pc[1]);LPT.rotation.y=o.pc[2];PC.sit();CABS.forEach((r,i)=>r.forEach((b,j)=>b.g.visible=i===(TALL?1:0)&&j===S.t));
 regla();RGG.rotation.y=o.r||0;FN.set(-Math.sin(o.r||0),0,-Math.cos(o.r||0));
 if(!D.seg.length){const r=enMesa();MAZ.position.copy(r.p);MAZ.quaternion.copy(r.q)}CAL_T.position.set(...(TALL?[-.170,.0004,.035]:[.085,.0004,.165]))}
// la regla, de pie junto al diapasón; al medir el lado b, para que no estorbe, pasa al otro lado, por detrás
function regla(){const o=v(TALL),q=S.t?DG[0]:DP[0],e=ease(CM.u[0]),a=Math.sin(Math.PI*e),x0=q.R+.0010,[x,z]=EN(o,x0+(-2*x0-.0240)*e,(S.t?.0060:.0031)-.0005-.045*a);RGG.position.set(x,(S.t?CY+CH:YB)+YRP+.006*a,z)}
function layout(){coloca();CM.sync();wSync()}
// el encuadre de partida deja sitio a las dos partes de la práctica: al pasar de una a otra, lo común no cambia de tamaño ni de lugar
DESK.more=()=>{const P=[];for(const t of[0,1]){const o=LAY[TALL?1:0][t],[x,z]=o.g,a=(p,q,r)=>P.push(V3(p,q,r)),b=(p,q,r)=>{const [X,Z]=EN(o,p,r);a(X,q,Z)};if(t){for(const i of[0,1])for(const s of[-1,1]){const p=PB(o),C=Math.cos(o.d||0),E=Math.sin(o.d||0);for(const e of[-1,1]){const h=e*CL/2,w=s*CW/2;b(i*p[0]+h*C+w*E,0,i*p[1]-h*E+w*C)}b(i*p[0]+s*DG[0].R,YG+LAl,i*p[1])}for(const s of[.017,.041])b(s,CY+CH+YRP+.164,0)}else{a(x-.055,.02,z+.03);a(x-.0085,YS+LS[0],z);for(const s of[-1,1])a(x+XR+(o.b?o.b[0]:0)+s*.10,0,z+ZR+(o.b?o.b[1]:0)+.021);for(const s of[.009,.033])a(x+s,YB+YRP+.164,z)}for(const s of[-1,1]){a(o.m[0]+s*.031,0,o.m[1]);a(o.m[0],0,o.m[1]+s*.031)}}return P};
const yF=()=>S.t?YG:YS,LF=()=>S.t?LAB.La:LAB.L[D.cur];
const KEYS={pes:{grab(h){const n=V3(Math.sin(az),0,Math.cos(az)),p=planePt(n,h.point);if(!p)return null;const o=S.w*LAB.La-p.y;return {move(){const q=planePt(n,h.point);if(q)setW((q.y+o)/LAB.La)}}},dbl:()=>{const [x,z]=EN(v(TALL),...PB(v(TALL)));return [V3(x,YG+.06,z),.30,(v(TALL).r||0)-.15,.18]}},pc:{tap(){PAN.show()},dbl:false},...CM.keys,reg:{dbl:()=>[V3(RGG.position.x,yF()+LF()*.55,RGG.position.z),.30,(v(TALL).r||0)-.06,.08]},mic:{dbl:()=>[V3(MIC.position.x,.012,MIC.position.z),.20,-.25,.5]},itf:{dbl:()=>[V3(ITF.position.x,.012,ITF.position.z),.22,-.1,.6]},maz:{dbl:()=>[MAZ.position.clone(),.34,0,.6]},caj:{dbl:()=>{const [x,z]=EN(v(TALL),...PB(v(TALL)).map(q=>q/2));return [V3(x,.07,z),.58,.10,.30]}}};
DP.forEach((q,i)=>{tag(q.B,'p'+i);KEYS['p'+i]={tap(){if(i===D.cur)golpea('S');else diap(i)},dbl:false}});DG.forEach((q,i)=>{tag(q.B,'g'+i);KEYS['g'+i]={tap(){golpea('AB'[i])},dbl:false};tag(CAJ[i].B,'caj')});
tag(PEB,'pes');tag(LPB,'pc');PSC.userData={k:'pc',pick:true,noFit:true};tag(RGB,'reg');tag(MIB,'mic');tag(ITB,'itf');tag(MAB,'maz');
const HLG={pes:[PEB]};DP.forEach((q,i)=>HLG['p'+i]=[q.B]);

/* ================= la regla, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),FN=V3(0,0,-1),FO={near:.02,far:.02,bg:new THREE.Color(dk()?'#a3a9ae':'#dcdedd')},fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El fondo del arco del diapasón, junto a la regla'),RZ2=rz('El extremo de las barras del diapasón, junto a la regla'),PIN=mkPin('pinL','','La regla junto al diapasón, de cerca',{cls:'lect fix',draw(br){const p=RGG.position,g=RGG.rotation.y,l=S.t?.0025:.0045,x=p.x+l*Math.cos(g),w=S.t?.0370:.0310,z=p.z-l*Math.sin(g),m=MIC.visible,e=Object.assign({e:['y',p.y]},FO);MIC.visible=false;drawOrtho(rectIn(RZ1,br),V3(x,yF()+.0040,z),FN,UPY,w,e);drawOrtho(rectIn(RZ2,br),V3(x,yF()+LF()-.0040,z),FN,UPY,w,e);MIC.visible=m}});
PIN.el.append(fig('Arco (cm)',RZ1),fig('Extremo (cm)',RZ2));
RECU.on=true; // el recuadro que repite lo que ya se lee en el aparato se retira

/* ================= ventana de medida: la pantalla del ordenador ================= */
var PAN=ventana({title:'La pantalla del ordenador',cls:'pw',html:'<div class="pg"><figure><figcaption>Señal del micrófono</figcaption><canvas class="pt" role="img" aria-label="Señal del micrófono en función del tiempo"></canvas></figure><figure><figcaption>Espectro <b class="fm"></b></figcaption><canvas class="pf" role="img" aria-label="Espectro de la señal: amplitud en función de la frecuencia"></canvas></figure></div>',open(){PAN.sucio=true;sig()},resize(){PAN.sucio=true},draw(){if(!PAN.sucio)return;PAN.sucio=false;const t=(D.rec?'Grabando… ':'')+(G.sp?(G.am>.012?'Máximo: '+es(G.fm,1)+' Hz':'Señal muy débil'):D.viv?'':'Golpea el diapasón'),e=$('.pw .fm');if(e.textContent!==t)e.textContent=t;for(const [c,f] of[['.pt',pintaT],['.pf',pintaF]]){const q=$('.pw '+c),r=Math.min(2.5,window.devicePixelRatio||1),w=q.clientWidth,h=q.clientHeight;if(w<30||h<30)continue;if(q.width!==Math.round(w*r)||q.height!==Math.round(h*r)){q.width=Math.round(w*r);q.height=Math.round(h*r)}const x=q.getContext('2d'),fs=Math.round((PM()?13:15)*r);x.clearRect(0,0,q.width,q.height);const m=Math.ceil(r);f(x,m,m,q.width-2*m,q.height-2*m-fs*1.55,fs)}}});
// rueda o dos dedos amplían donde está el puntero; al arrastrar se desplaza; un toque pone el cursor rojo, que también se arrastra
function plano(q,k,L,mn){const P=new Map(),X=e=>{const r=q.getBoundingClientRect(),w=G[k];return w[0]+(e-r.left)/r.width*(w[1]-w[0])},ck=k==='vt'?'ct':'cf',red=()=>{G.dirty=true;PAN.sucio=true;wSync();sig()},lim=(a,s)=>{s=cl(s,mn,L[1]-L[0]);a=cl(a,L[0],L[1]-s);G[k]=[a,a+s];red()},snap=x=>k==='vf'?cl(Math.round(x/DF)*DF,L[0],L[1]):cl(x,L[0],L[1]),px=()=>(G[k][1]-G[k][0])/q.clientWidth;q.style.touchAction='none';let dr=null,d0=0,m0=0;
 G['z'+k]=(f,c)=>{const w=G[k],s=(w[1]-w[0])*f;c=c??(w[0]+w[1])/2;lim(c-(c-w[0])*cl(s,mn,L[1]-L[0])/(w[1]-w[0]),s)};
 q.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();G['z'+k](Math.exp(e.deltaY*(e.ctrlKey?.01:.0015)),X(e.clientX))},{passive:false});const two=()=>{const p=[...P.values()];return [Math.abs(p[0]-p[1])||1,(p[0]+p[1])/2]};
 q.addEventListener('pointerdown',e=>{e.stopPropagation();try{q.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,e.clientX);if(P.size===2){[d0,m0]=two();dr=null;return}const c=G[ck];dr={x:e.clientX,a:G[k][0],cur:c!==null&&Math.abs(X(e.clientX)-c)<px()*(e.pointerType==='touch'?22:9),mv:false}});
 q.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)){const c=G[ck];q.style.cursor=c!==null&&Math.abs(X(e.clientX)-c)<px()*9?'ew-resize':'crosshair';return}P.set(e.pointerId,e.clientX);if(P.size>=2){const [d,m]=two();const c=X(m0);G['z'+k](d0/d,c);const w=G[k];lim(w[0]-(m-m0)*px(),w[1]-w[0]);d0=d;m0=m;return}if(!dr)return;if(Math.abs(e.clientX-dr.x)>4)dr.mv=true;if(!dr.mv)return;if(dr.cur){G[ck]=snap(cl(X(e.clientX),...G[k]));red()}else lim(dr.a-(e.clientX-dr.x)*px(),G[k][1]-G[k][0])});
 const up=e=>{P.delete(e.pointerId);if(dr&&!dr.mv&&e.type==='pointerup'&&P.size===0){if(k==='vt'&&D.viv)fija();G[ck]=snap(X(e.clientX));red()}if(P.size===0)dr=null};q.addEventListener('pointerup',up);q.addEventListener('pointercancel',up);q.addEventListener('dblclick',e=>e.stopPropagation())}
plano($('.pw .pt'),'vt',[0,2],.008);plano($('.pw .pf'),'vf',[0,FMX],10);

/* ================= cámara lenta: las barras se doblan en sentidos opuestos y el aire de la caja entra y sale ================= */
function augSync(on){for(const m of CAJ.map(q=>q.m)){m.transparent=on;m.opacity=on?.30:1;m.depthWrite=!on;m.needsUpdate=true}if(on){if(amp(D.a)<.25&&(S.t?amp(D.b)<.25:true)){D.a=[1,0];if(S.t)D.b=[1,0];D.sl=D.sb=0}}else if(!D.viv&&amp(D.a)===1){D.a=[0,0];D.b=[0,0]}wSync()}

/* ================= panel ================= */
const IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',en=()=>CM.on||PAN.on;
const RT=mcTabs([[0,'7 pequeños'],[1,'2 grandes']],()=>S.t,t=>pestana(t),'Diapasones');
const R7=mcTabs(DP.map((d,i)=>[i,String(i+1)]),()=>S.i,i=>{HL.show('p'+i);diap(i)},'Diapasón que se mide');R7.classList.add('r7');
const SL=mcSl(()=>CM.on?CM.sl():PAN.on?{l:()=>'Zoom',n:'Zoom del tiempo',a:0,b:100,s:1,f:4,g:()=>Math.log(2/(G.vt[1]-G.vt[0]))/Math.log(2/.008)*100,w:x=>{const s=2*Math.pow(.004,x/100),w=G.vt,c=G.ct!==null&&G.ct>w[0]&&G.ct<w[1]?G.ct:(w[0]+w[1])/2;G.zvt(s/(w[1]-w[0]),c)}}:S.t?{l:()=>'Pesa',n:'Altura de la pesa en la barra',a:12,b:96.5,s:.5,f:.5,g:()=>S.w*100,w:x=>setW(x/100),hl:'pes'}:null).parentNode;SL.classList.add('rsl');
const AC=[{h:()=>S.t?'<span>Golpear A</span>':'<span>Golpear</span>',on:()=>golpea(S.t?'A':'S'),go:true},{h:()=>'<span>Golpear B</span>',on:()=>golpea('B'),go:true},{h:()=>'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><circle cx="5.500" cy="5.500" r="4.600" fill="#d2352b"/></svg><span>Grabar</span>',on:graba,off:()=>!D.viv||D.rec}];const RA=mcActs(AC);RA.classList.add('gol');
const AB=[{h:()=>CM.on?IB+'<span>Ver el montaje</span>':'<span>Medir <i>b</i></span>',on:()=>CM.on?CM.hide():CM.show()},{h:()=>PAN.on?IB+'<span>Ver el montaje</span>':'<span>Pantalla</span>',on:()=>PAN.on?PAN.hide():PAN.show()}],RB=mcActs(AB);
const vis=(e,on)=>{const d=on?'':'none';if(e._d!==d){e._d=d;e.style.display=d}};
MC.push(()=>{const w=en();vis(RT,!w);vis(R7,!w&&!S.t);vis(SL,w||!!S.t);vis(RA,!CM.on);vis(AC[1].el.parentNode,!!S.t);vis(AB[0].el.parentNode,!PAN.on);vis(AB[1].el.parentNode,!CM.on)});
FONTS.push(()=>{G.dirty=true;wSync()});
//@@FILE ayu.js
const API={AYU,D,G,CM,CMV,LAB:()=>LAB,bmm,PAN,golpea,graba,directo,pestana,diap,setW,setAug,fS,fA,fB,amp,DP,DG,yF,LF,RGG,GF,MAZ,YS,YG,GBA,PB:()=>PB(v(TALL)),EN:(x,z)=>EN(v(TALL),x,z),toque,muestras,espectro,wSync};
