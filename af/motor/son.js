/* ================= el sonido ================= */
// Cada sonido se calcula a partir de lo que lo produce, salvo los golpes y las teclas que la práctica traiga grabados (MUE). El agua suena por las burbujas que atrapa al caer (cada una vibra a 3,26/r Hz) y por la columna de aire del recipiente que llena; los golpes, por los modos de vibración de cada material; los motores, por su giro.
// Cada práctica define sonar(dt), que mira el estado y pone los sonidos; se llama 25 veces por segundo, se dibuje o no
const SON=(()=>{const SR=44100,TAU=2*Math.PI;let c=null,sal=null,eco=null,bus=null,mudo=false,B={},listo=false,T0=0,sd=7;
 const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,V=[]; // V: los sonidos continuos
 try{mudo=localStorage.getItem('ifl:mudo')==='1'}catch(e){}
 /* ---------- los ladrillos: se calculan una vez, en un hilo aparte, al abrir la página ---------- */
 const LAD=(SR,da)=>{const TAU=2*Math.PI;let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,gs=()=>{let s=0;for(let i=0;i<6;i++)s+=rn();return (s-3)*1.41421};
 // una burbuja de radio r (m) que se apaga y cuyo tono sube al acercarse a la superficie; se suma a o a partir de la muestra i0 y da la vuelta al final, para que el trozo se repita sin costura
 function burb(o,i0,r,a,xi=.1){const d=.13/r+.0072*Math.pow(r,-1.5),w=TAU*3.26/r/SR,s=xi*d/SR,n=Math.min(o.length-1,Math.ceil(6.2/d*SR)),k=Math.exp(-d/SR),q=Math.exp(-1/(SR*Math.min(.0012,.35/d))),cd=Math.cos(w*s),sD=Math.sin(w*s);let e=a,f=a,x=1,y=0,cw=Math.cos(w),sw=Math.sin(w);for(let i=0,j=i0%o.length;i<n;i++){o[j]+=(e-f)*y;const u=x*cw-y*sw;y=x*sw+y*cw;x=u;const v=cw*cd-sw*sD;sw=cw*sD+sw*cd;cw=v;e*=k;f*=q;if(++j===o.length)j=0}}
 // radio al azar entre a y b: por debajo de 1 mm abundan como r^-1,5 y por encima, como r^-3,3 (así se reparten en las olas y en los chorros)
 const rad=(a,b)=>{const h=.001,k=Math.pow(h,1.8),c=Math.max(a,h),n1=a<h?2*(Math.pow(a,-.5)-Math.pow(Math.min(b,h),-.5)):0,n2=b>h?k*(Math.pow(c,-2.3)-Math.pow(b,-2.3))/2.3:0,u=rn()*(n1+n2);return u<n1?Math.pow(Math.pow(a,-.5)-u/2,-2):Math.pow(Math.pow(c,-2.3)-2.3*(u-n1)/k,-1/2.3)};
 // agua que cae: N burbujas por segundo, unas sueltas (bed) y el resto en racimos (C por segundo, de duración ta), cada uno con el chasquido del golpe (ks), sobre un lecho de siseo (hb, hf). Los valores se ajustaron comparando la textura con la de grabaciones de grifos
 const agua=(t,N,C,sc,sb,ta,bed,e,sh,ks,a,b,hb,hf,hg)=>{const o=new Float32Array(Math.round(t*SR)),L=o.length,xi=r=>r>.0012&&rn()<.25?.05+rn()*.2:.015,am=r=>Math.pow(r/.001,e)*Math.exp(sb*gs());for(let i=N*t*bed;i>0;i--){const r=rad(a,b);burb(o,Math.floor(rn()*L),r,am(r),xi(r))}
  const per=N*(1-bed)/C;for(let i=0;i<C*t;i++){const i0=Math.floor(rn()*L),A=Math.exp(sc*gs()),z=Math.exp(sh*gs()),d=ta*(.4+1.6*rn()),m=per*(.3+1.4*rn())*Math.pow(A,.3)+rn();for(let k=1;k<=m;k++){const r=Math.min(b,Math.max(a*.8,rad(a,b)*z));burb(o,i0+Math.floor(-Math.log(1-rn()*.995)*d*SR),r,A*am(r),xi(r))}
   let l=0,h=0;const ts=(.0012+.004*rn())*SR;for(let q=0,j=i0;q<ts*7;q++){const w=rn()*2-1;l+=.75*(w-l);h+=.25*(l-h);o[j]+=ks*A*(l-h)*Math.exp(-q/ts)*(1-Math.exp(-q/20));if(++j===L)j=0}}
  let m2=0;for(const v of o)m2+=v*v;const n=new Float32Array(L),a1=1-Math.exp(-TAU*Math.min(hf*2,18000)/SR),a2=1-Math.exp(-TAU*hf*.5/SR);let l=0,h=0,mv=0,e2=0;for(let i=0;i<L;i++){l+=a1*(rn()*2-1-l);h+=a2*(l-h);if(i%64===0)mv+=.036*(rn()*2-1)-.02*mv;n[i]=(l-h)*Math.exp(hg*mv*6);e2+=n[i]*n[i]}const q=hb*Math.sqrt(m2/e2);for(let i=0;i<L;i++)o[i]+=n[i]*q*Math.min(1,i/900,(L-i)/900);return o};
 // un golpe: modos [frecuencia, amplitud, duración] y el chasquido del contacto [amplitud, duración, corte]
 const modal=(t,M,ch)=>{const o=new Float32Array(Math.round(t*SR));for(const [f,a,tu] of M){const p=rn()*.6,w=TAU*f/SR;for(let i=0;i<o.length;i++){const s=i/SR;o[i]+=a*Math.sin(w*i+p)*Math.exp(-s/tu)*(1-Math.exp(-s/.00025))}}
  if(ch){let l=0,h=0;const q=1-Math.exp(-TAU*ch[2]/SR);for(let i=0;i<Math.min(o.length,ch[1]*9*SR);i++){l+=q*((rn()*2-1)-l);h+=.02*(l-h);o[i]+=ch[0]*(l-h)*2.2*Math.exp(-i/SR/ch[1])*(1-Math.exp(-i/SR/.0002))}}return o};
 const suma=(o,p,t,k)=>{const j=Math.round(t*SR);for(let i=0;i<p.length&&i+j<o.length;i++)o[i+j]+=p[i]*k;return o};
 const norma=(o,p)=>{let m=0;for(const v of o)if(Math.abs(v)>m)m=Math.abs(v);if(m)for(let i=0;i<o.length;i++)o[i]*=p/m;return o};
 const rms=(o,p)=>{let m=0;for(const v of o)m+=v*v;m=Math.sqrt(m/o.length)||1;for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]*p/m);return o};
 const tac=k=>modal(.05,[[1502*k,1,.0032],[2155*k,.86,.0028],[4300*k,.6,.0015]],[1.3,.0016,15000]),GOL={ // piezas que se tocan
  metal:()=>modal(.30,[[1450,1,.029],[2065,1.2,.0226],[2801,1.44,.0183]],[1.08,.0028,11400]),
  cristal:()=>modal(.55,[[1620,.5,.060],[3480,.42,.075],[5650,.26,.045],[8200,.12,.028],[760,.18,.018]],[.22,.0010,8000]),
  madera:()=>modal(.12,[[269,1,.0085],[351,.65,.0065],[435,.43,.0052]],[.10,.0023,1500]),
  mesa:()=>modal(.08,[[249,1,.0050],[420,.47,.0042],[673,.22,.0037]],[.10,.0010,900]),
  goma:()=>modal(.14,[[105,1,.0121],[175,.62,.0081],[277,.38,.0056]],[1.09,.0010,1560]),
  plastico:()=>suma(tac(.85),modal(.04,[[640,1,.004]]),0,.25),
  clic:()=>{const o=new Float32Array(Math.round(.16*SR));suma(o,tac(1),0,1);return suma(o,tac(1.12),.062,.75)}, // se pulsa y se suelta
  salto:()=>{const o=suma(modal(.12,[[300,1,.006],[520,.6,.004]],[.1,.001,1500]),tac(.72),0,.9);return suma(o,tac(.9),.007,.35)}, // un conmutador giratorio que salta de una posición a otra
  rele:()=>{const o=suma(modal(.10,[[420,1,.006]]),tac(.95),0,1.2);return suma(o,tac(1.05),.011,.5)},
  pitido:()=>{const o=new Float32Array(Math.round(.10*SR));for(let i=0;i<o.length;i++){const s=i/SR,e=Math.min(1,s/.002)*Math.min(1,Math.max(0,(.075-s)/.004));o[i]=e*(Math.sin(TAU*4096*s)+.18*Math.sin(TAU*8192*s)+.12*Math.sin(TAU*12288*s))}return o},
  corcho:()=>{const o=new Float32Array(Math.round(.16*SR));let p=0;for(let i=0;i<o.length;i++){const s=i/SR;p+=TAU*(460+520*(1-Math.exp(-s/.010)))/SR;o[i]=Math.sin(p)*Math.exp(-s/.018)*(1-Math.exp(-s/.0006))}return suma(o,modal(.03,[],[.9,.0022,3500]),0,.55)},
  salpica:()=>modal(.06,[],[1,.0035,5200]),
  dedo:()=>modal(.07,[[240,.3,.010]],[.8,.0035,2600])};
 // ruido blanco y ruido rojizo
 const ruido=(t,rojo)=>{const o=new Float32Array(Math.round(t*SR));if(!rojo){for(let i=0;i<o.length;i++)o[i]=rn()*2-1;return o}const q=new Float32Array(o.length+2000);let a=0,b=0,d=0;for(let i=0;i<q.length;i++){const w=rn()*2-1;a=.99765*a+w*.0990460;b=.963*b+w*.2965164;d=.57*d+w*1.0526913;q[i]=(a+b+d+w*.1848)*.12}for(let i=0;i<2000;i++){const k=i/2000,j=q.length-2000+i;q[j]=q[j]*(1-k)+q[i]*k}return q.slice(2000)};
 for(const k in GOL)da(k,norma(GOL[k](),.5));
 // burbujas sueltas de tamaños repartidos: una gota que cae, un gorgoteo
 [.0005,.0007,.0009,.0011,.0014,.0018,.0023,.0030,.0040,.0055,.0075,.0100].forEach((r,i)=>{const d=.13/r+.0072*Math.pow(r,-1.5),o=new Float32Array(Math.ceil(7/d*SR)+64);burb(o,0,r,1,.10);da('b'+i,norma(o,.5))});
 da('bl',ruido(4.7));da('ro',ruido(5.9,1));
 // los golpecitos de un motor que da 36 vueltas por segundo, n por vuelta: cada delga pega un poco distinto y el giro no es del todo regular. Los demás giros salen de tocarlo más deprisa o más despacio
 const tren=(n,jt,ja,vf)=>{const V=36*5,L=Math.round(5*SR),o=new Float32Array(L),A=[],v=[0];for(let i=0;i<n;i++)A.push(1+ja*(rn()*2-1));let x=0,c=0;for(let i=1;i<=V*4;i++){x+=(gs()-x)*.12;c+=1+vf*x*6;v.push(c)}for(let i=0;i<V*n;i++){const u=i/n*4,j=Math.floor(u),p=(v[j]+(v[j+1]-v[j])*(u-j))/c*L+jt*SR/(36*n)*gs(),q=((p%L)+L)%L,k=Math.floor(q),f=q-k,a=A[i%n]*(1+.35*ja*gs());o[k]+=a*(1-f);o[(k+1)%L]+=a*f}return o};
 da('t6',tren(6,.035,.34,.002));da('t2',tren(2,.026,.44,.0015));
 da('a0',rms(agua(5.3,1500,18,1.27,.65,.0023,.19,-.15,.48,2.2,.00043,.0043,.015,1900,.17),.09));da('a1',rms(agua(6.1,7100,28,.82,1.09,.0028,.49,-.12,.28,2.2,.00045,.0039,.34,4600,.21),.09));da('a2',rms(agua(5.7,12500,64,.95,.22,.0138,.56,.16,.34,2.5,.00042,.0062,1.9,4200,.17),.09));da(0)};
 const RB=[.0005,.0007,.0009,.0011,.0014,.0018,.0023,.0030,.0040,.0055,.0075,.0100],hecho=(k,o)=>{if(k)B[k]=o;else{listo=true;monta()}};
 setTimeout(()=>{const aqui=()=>{if(!listo)LAD(SR,hecho)};try{const u=URL.createObjectURL(new Blob(['('+LAD+')('+SR+',(k,o)=>o?postMessage([k,o],[o.buffer]):postMessage([0]))'],{type:'text/javascript'})),w=new Worker(u);w.onmessage=e=>{hecho(...e.data);if(!e.data[0]){w.terminate();URL.revokeObjectURL(u)}};w.onerror=()=>{w.terminate();aqui()}}catch(e){aqui()}},600);
 /* ---------- la mesa de mezclas ---------- */
 // Grabaciones: MUE={nombre: [ganancia, [mp3 en base64, …]]}, en un módulo de la práctica (common/flu_mue.py). Se descifran al abrir la página. o0: dónde empieza de verdad cada una, detrás del silencio que mete el MP3
 const GR={};setTimeout(()=>{const X=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(typeof MUE==='undefined'||!X)return;const o=new X(1,1,SR);for(const k in MUE)for(const s of MUE[k][1])try{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const r=o.decodeAudioData(u.buffer,a=>{const d=a.getChannelData(0);let m=0,i=0;for(const v of d)m=Math.max(m,Math.abs(v));while(i<d.length&&Math.abs(d[i])<.03*m)i++;a.o0=Math.max(0,i/a.sampleRate-.0008);(GR[k]=GR[k]||[]).push(a)},()=>{});if(r&&r.catch)r.catch(()=>{})}catch(e){}},300);
 const buf={},bf=k=>{if(!buf[k]){const a=B[k],b=c.createBuffer(1,a.length,SR);b.getChannelData(0).set(a);buf[k]=b}return buf[k]};
 const G=(v,d)=>{const g=c.createGain();g.gain.value=v;if(d)g.connect(d);return g},F=(t,f,q,d,g)=>{const x=c.createBiquadFilter();x.type=t;x.frequency.value=f;x.Q.value=q;if(g!==undefined)x.gain.value=g;if(d)x.connect(d);return x};
 const pon=(p,v,s=.03)=>{if(p._v===v||!isFinite(v))return;p._v=v;p.setTargetAtTime(v,c.currentTime,s)};
 const lazo=(k,d,r=1)=>{const s=c.createBufferSource();s.buffer=bf(k);s.loop=true;s.playbackRate.value=r;s.connect(d);s.start(0,rn()*s.buffer.duration*.9);return s};
 function monta(){if(!c||!listo||bus)return;const lim=c.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=8;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.15;sal=G(mudo?0:1,lim);lim.connect(c.destination);SON.sal=lim;bus=G(1,sal);
  // la sala: unas cuantas reflexiones en la mesa y las paredes y una cola corta
  const n=Math.round(.5*c.sampleRate),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let l=0;for(let i=0;i<n;i++){const s=i/c.sampleRate,q=.55*Math.exp(-s/.10)+.06;l+=q*((rn()*2-1)-l);d[i]=l*Math.exp(-s/.085)*Math.min(1,s/.004)*.5}for(const [t,a] of[[.0041,.5],[.0093,.34],[.0147,.28],[.0212,.22],[.0318,.16]])d[Math.round((t+ch*.0007*(1+rn()))*c.sampleRate)]+=a*(rn()<.5?-1:1)}
  eco=G(.05);const cv=c.createConvolver();cv.normalize=false;cv.buffer=b;const e2=G(.5,sal);eco.connect(cv);cv.connect(e2);for(const v of V)v.crea()}
 const suena=()=>!!(c&&bus&&c.state==='running'&&!mudo);
 // dónde está lo que suena: a un lado u otro según cae en la pantalla, y más fuerte cuanto más cerca se mira
 const P=V3(),sitio=p=>{if(!p)return [0,1];P.copy(typeof p==='function'?p():p);const d=P.distanceTo(CAM.position);P.project(CAM);if(!isFinite(P.x))P.x=0;return [cl(P.z<1?P.x*.55:0,-.7,.7),cl(Math.pow((D0||1.2)/Math.max(d,.12),.7),.45,2)]};
 const panel=d=>{if(!c.createStereoPanner)return null;const p=c.createStereoPanner();p.connect(d);return p};
 // un sonido continuo. mk(salida) crea lo suyo y devuelve set(…)
 function voz(pos,mk){const v={g:null,s:null,on:false,t:0,set:(...a)=>{if(v.s)v.viva(v.s(...a))},viva(k){const t=c.currentTime;if(k){v.t=t;if(!v.on){v.on=true;v.g.connect(v.p);v.g.connect(eco)}}else if(v.on&&t-v.t>1.5){v.on=false;v.g.disconnect()}},crea(){v.g=G(1);v.p=panel(bus)||bus;v.s=mk(v.g,v)},sit(){const [x,k]=sitio(pos);if(v.p.pan)pon(v.p.pan,Math.round(x*50)/50,.06);pon(v.g.gain,Math.round(k*50)/50,.06)}};V.push(v);if(bus)v.crea();return v}
 const SON={V,B,get mudo(){return mudo},get ctx(){return c},suena,
  abre(){if(!c){try{c=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'balanced'})}catch(e){return}monta()}if(!mudo&&c.state==='suspended'&&!document.hidden)c.resume().catch(()=>{})},
  calla(){if(c&&c.state==='running')c.suspend().catch(()=>{})},
  pon(m){mudo=!!m;try{localStorage.setItem('ifl:mudo',mudo?'1':'0')}catch(e){}SON.abre();if(sal)sal.gain.setTargetAtTime(mudo?0:1,c.currentTime,.03);if(mudo)setTimeout(()=>{if(mudo)SON.calla()},250);SON.ui()},
  ui(){const b=$('#sndBtn');if(!b)return;b.classList.toggle('mudo',mudo);b.setAttribute('aria-pressed',!mudo);b.title=mudo?'Activar el sonido':'Quitar el sonido';b.setAttribute('aria-label',b.title)},
  // un golpe o un clic. v: fuerza (0 a 1); r: tono; t: dentro de cuántos segundos; pos: dónde; a: a qué sonido continuo se suma (la gota que cae en un vaso resuena en él); fc: apagado, como dentro del agua
  golpe(k,o={}){if(!suena())return;let v=o.v??.5;if(v<.004)return;const s=c.createBufferSource(),t=c.currentTime+(o.t||0),L=GR[k];if(!L&&!B[k])return;if(L)v*=MUE[k][0];s.buffer=L?L[Math.floor(rn()*L.length)]:bf(k);s.playbackRate.value=(o.r||1)*(1+(rn()-.5)*(o.az??.05));let d;const g=G(v);if(o.a&&o.a.g){d=o.a.en||o.a.g;o.a.viva(1)}else{const [x,q]=sitio(o.pos);g.gain.value=v*q;d=panel(bus);if(d)d.pan.value=x;else d=bus;g.connect(eco)}if(o.fc){const f=F('lowpass',o.fc,.6,d);g.connect(f)}else g.connect(d);s.connect(g);s.start(t,s.buffer.o0||0);s.onended=()=>{g.disconnect();if(d!==bus&&!o.a)d.disconnect()}},
  // una gota: el golpe casi no se oye; lo que suena es la burbuja que atrapa. r: radio de la burbuja (m)
  // con MUE.gota, es una de las grabadas, más aguda cuanto más pequeña la burbuja
  gota(o={}){if(GR.gota){SON.golpe('gota',Object.assign({},o,{v:(o.v??.4)*1.5*Math.exp(.3*(rn()+rn()+rn()-1.5)*2),r:Math.pow(.0019/(o.r||.0018),.5)*Math.exp(.12*(rn()+rn()-1)),az:.04}));return}const r=(o.r||.0018)*Math.exp(.12*(rn()+rn()+rn()-1.5)*2),v=(o.v??.4)*Math.exp(.35*(rn()+rn()+rn()-1.5)*2),b=(R,q,t)=>{let i=0;while(i<RB.length-1&&RB[i+1]<R)i++;SON.golpe('b'+i,Object.assign({},o,{v:q,r:RB[i]/R,az:0,t:(o.t||0)+t}))};SON.golpe('salpica',Object.assign({},o,{v:v*.05,r:1.1,az:.3}));if(rn()<(o.p??.95)){b(r,v,.004+rn()*.008);if(rn()<.3)b(r*(.55+.5*rn()),v*.45,.012+rn()*.03)}},
  // agua que cae: set({Q: caudal (mL/s), v: velocidad al llegar (m/s), L: columna de aire del recipiente (m; sin L, ninguna), a: radio de la boca, k: fuerza}). metal: cae en un fregadero de chapa. Un hilo, un chorrito y un grifo abierto tienen texturas distintas: se pasa de una a otra con el caudal
  agua(pos,o={}){return voz(pos,(d,w)=>{const m=G(1),r1=F('peaking',400,o.q||5,null,0),r2=F('peaking',1200,5,null,0),lp=F('lowpass',o.fc||15000,.5,d);m.connect(r1);r1.connect(r2);if(o.metal){const c1=F('peaking',520,3,null,o.m1??7),c2=F('peaking',1450,4,lp,o.m2??4);r2.connect(c1);c1.connect(c2)}else r2.connect(lp);w.en=m;
    const g=[0,1,2].map(()=>G(0,m)),s=g.map((q,i)=>lazo('a'+i,q));let dr=0;
    return q=>{if(!(q.Q>.02)){for(const x of g)pon(x.gain,0,.05);return 0}
     const x=Math.log(q.Q*q.v/1.5);dr+=(rn()-.5)*.10-dr*.08;const k=(q.k??1)*(1+dr)*.11*Math.pow(q.Q/60,.27)*Math.pow(q.v/2,.6),u=[0,0,0],f=x<3.4?(x-1.39)/2.01:1+(x-3.4)/2;
     if(f<=0)u[0]=Math.exp((x-1.39)*.5);else if(f>=2)u[2]=1;else{const i=f<1?0:1,z=(f-i)*Math.PI/2;u[i]=Math.cos(z);u[i+1]=Math.sin(z)}
     g.forEach((e,i)=>pon(e.gain,Math.round(u[i]*k*1e3)/1e3,.05));const rt=1+dr*.15;s.forEach(e=>pon(e.playbackRate,Math.round(rt*200)/200,.2));
     if(q.L!==undefined){const f=343/(4*(Math.max(.004,q.L)+.6*(q.a||.03)));pon(r1.frequency,Math.round(f),.08);pon(r2.frequency,Math.round(Math.min(9000,3*f)),.08);pon(r1.gain,o.g1??10);pon(r2.gain,(o.g1??10)*.5)}else{pon(r1.gain,0);pon(r2.gain,0)}return 1}})},
  // un vaso que se llena de agua: trocitos de dos grabaciones de un vaso bajo el grifo (MUE.vaso1, de vacío a medio; MUE.vaso2, de medio a lleno; common/flu_mue.py), sacados al azar de donde el aire que queda encima del agua resonaba como el de este vaso, y ajustados a su tono, que sube con el nivel. set(caudal (mL/s), velocidad al llegar (m/s), aire que queda (m), radio (m), fuerza)
  vaso(pos){return voz(pos,d=>{const g=G(0,d),H=.25,cur=f=>Float32Array.from({length:65},(_,i)=>f(i/64)),SEN=cur(x=>Math.sin(Math.PI*x)),SUB=cur(x=>x<.05?Math.sin(10*Math.PI*x):x<.5?1:Math.sin(Math.PI*x)),U=[];let t=0;
    const trozo=(f,t,sb)=>{const n=rn()<cl((f-880)/270,0,1)?'vaso2':'vaso1',a=GR[n][0],T=MUE[n][2],m=a.duration-a.o0-.72,fr=p=>{const i=cl(p/.5,0,T.length-1.001),j=Math.floor(i);return T[j]+(T[j+1]-T[j])*(i-j)};let b=0,e=-99;
     // de treinta sitios al azar, uno que no se haya oído hace poco y que haya que estirar poco
     for(let i=0;i<30;i++){const p=rn()*m,w=Math.min(.6,...U.map(u=>u[0]===n?Math.abs(u[1]-p):9))-2.5*Math.abs(Math.log(f/fr(p+H)));if(w>e){e=w;b=p}}
     const s=c.createBufferSource(),q=G(0,g);s.buffer=a;s.playbackRate.value=cl(f/fr(b+H),.8,1.25);s.connect(q);q.gain.setValueCurveAtTime(sb?SUB:SEN,t,2*H);s.start(t,a.o0+b);s.stop(t+2*H+.02);s.onended=()=>q.disconnect();U.push([n,b]);if(U.length>7)U.shift()};
    return (Q,v,L,a,k=1)=>{const on=Q>.02&&GR.vaso1&&GR.vaso2;pon(g.gain,on?Math.round(k*Math.pow(Q/38,.45)*Math.pow(v/2,.5)*1e3)/1e3:0,on?.02:.04);if(!on){t=0;return 0}
     const h=c.currentTime,f=Math.min(2200,343/(4*(Math.max(.004,L)+.6*a)));let sb=t<h;if(sb)t=h+.005;while(t<h+.55){trozo(f,t,sb);sb=false;t+=H}return 1}})},
  // aire o agua con turbulencia: ruido alrededor de f. set(nivel, f)
  soplo(pos,o={}){return voz(pos,d=>{const g=G(0,d),f=F('bandpass',o.f||1000,o.q||.7,g);lazo(o.bl?'bl':'ro',f);return (v,q)=>{pon(g.gain,Math.round(v*1e4)/1e4,o.s||.03);if(q)pon(f.frequency,Math.round(q),.05);return v>1e-5}})},
  // algo que gira o vibra: golpecitos que hacen resonar la carcasa (R: [frecuencia, Q, fuerza]…) y un siseo que sube y baja en cada vuelta. n: golpes por vuelta (6 o 2). set(vueltas por segundo, fuerza, siseo)
  motor(pos,o={}){return voz(pos,d=>{const n=o.n||6,g=G(0,d),s=lazo('t'+n,G(1)),z=G(0,d),m=G(3.8,z),f1=F('highpass',o.lo||315,.5,m),f2=F('lowpass',o.hi||3780,.5,f1),lf=c.createOscillator(),lg=G(3.8*(o.am??.09),m.gain);lazo('bl',f2);lf.connect(lg);lf.start();for(const [f,q,k] of o.R||[[385,20,1],[700,20,.055],[2820,20,.06]])s.connect(F('bandpass',f,q,G(k*833,g)));
    return (w,v,h)=>{if(v>0||g.gain._v>0){pon(s.playbackRate,Math.round(Math.max(.02,w/36)*1e3)/1e3,o.s||.06);pon(lf.frequency,Math.round(w*20)/20,o.s||.06)}pon(g.gain,Math.round(v*1e4)/1e4,.05);pon(z.gain,Math.round((h||0)*1e4)/1e4,.05);return v>1e-5||h>1e-5}})},
  // roce de una pieza que se desliza: pon(valor) en cada paso; suena según la rapidez con la que cambia. u: rapidez que suena a plena fuerza; g: fuerza; f: tono
  roce(pos,o){const w=voz(pos,d=>{const g=G(0,d),a=F('bandpass',o.f||1400,o.q||1.1,g),b=F('bandpass',(o.f||1400)*2.7,1.6,G(.5,g));lazo('ro',a,.9);lazo('bl',b,.8);return v=>{const k=Math.round(Math.pow(Math.min(1,v),.6)*(.65+.7*rn())*(o.g||.1)*1e4)/1e4;pon(g.gain,v>.004?k:0,.022);if(v>.004)pon(a.frequency,Math.round((o.f||1400)*(.8+.35*Math.min(1,v))),.05);return v>.004}});let x=null;w.pon=(v,dt)=>{const u=x===null||dt<=0?0:Math.abs(v-x)/dt/(o.u||1);x=v;w.v=(w.v||0)*.35+u*.65;if(w.v<.003)w.v=0;w.set(w.v);return w.v};return w},
  // zumbido de armónicos A sobre la frecuencia f. set(f, nivel)
  zumba(pos,A,o={}){return voz(pos,d=>{const g=G(0,o.fc?F('lowpass',o.fc,.5,d):d),s=c.createOscillator(),re=new Float32Array(A.length+1),im=new Float32Array(A.length+1);A.forEach((a,i)=>{const p=i*i*1.7;re[i+1]=a*Math.sin(p);im[i+1]=a*Math.cos(p)});s.setPeriodicWave(c.createPeriodicWave(re,im,{disableNormalization:true}));s.connect(g);s.start();return (f,v)=>{if(v>0||g.gain._v>0)pon(s.frequency,Math.round(f*20)/20,o.s||.04);pon(g.gain,Math.round(v*1e4)/1e4,o.s||.04);return v>1e-5}})},
  // el zumbido de una cuerda larga que va y viene: el aire que corta, como un ventilador. Un tono grave, el de los pasos de la cuerda, dos por oscilación, que sube con la frecuencia (por debajo de unos 20 Hz casi no baja más: se contarían los pasos), con los armónicos apagados por encima de 300 Hz; y aire que late con él, más agudo cuanto más deprisa va la cuerda (el tono de los remolinos, 0,2 U/d). No tiembla ni lleva agudos: con eso parece un insecto; y a golpes, un helicóptero (el profesor, 28 y 30 dic 2026). set(f, nivel, brillo, U: velocidad del vientre, m/s)
  cuerda(pos){return voz(pos,d=>{const g=G(0,d),l2=F('lowpass',1000,-3,g),l1=F('lowpass',300,-3,l2),at=G(1,l2),ba=F('bandpass',178,.8,G(13.4,at)),al=c.createOscillator(),N=40,re=new Float32Array(N+1),im=new Float32Array(N+1);for(let h=1;h<=N;h++){const a=Math.pow(h,-.3),p=1.7*h*h;re[h]=a*Math.sin(p);im[h]=a*Math.cos(p)}
    const w=c.createPeriodicWave(re,im,{disableNormalization:true}),O=[[1,1],[1.0035,.45]].map(([k,q])=>{const s=c.createOscillator();s.setPeriodicWave(w);s.connect(G(q,l1));s.start();return [s.frequency,k]});lazo('ro',ba);al.connect(G(.45,at.gain));al.start();
    return (f,v,b=0,U=3)=>{if(v>0||g.gain._v>0){const T=Math.hypot(2*f,35);for(const [p,k] of O)pon(p,Math.round(T*k*50)/50,.05);pon(al.frequency,Math.round(T*50)/50,.05);pon(l1.frequency,Math.round(300*Math.pow(Math.max(f,1)/26.4,.2)*(1+b)),.06);pon(l2.frequency,Math.round(1000*(1+b)),.06);pon(ba.frequency,Math.round(cl(50*U,150,600)),.08)}pon(g.gain,Math.round(v*2e4)/2e4,.06);return v>1e-5}})},
  // varios tonos puros a la vez. set([[f, nivel]…])
  tonos(pos,n,o={}){return voz(pos,d=>{const L=[];for(let i=0;i<n;i++){const g=G(0,d),s=c.createOscillator();s.connect(g);s.start();L.push([s.frequency,g.gain])}return q=>{L.forEach(([f,g],i)=>{const e=q[i];if(e&&e[1]>1e-4){pon(f,e[0],o.sf||.012);pon(g,e[1],o.s||.012)}else pon(g,0,.012)});return q.some(e=>e&&e[1]>1e-4)}})},
  crono:pos=>{SON.golpe(GR.boton?'boton':'plastico',{v:.22,pos});SON.golpe('pitido',{v:.055,pos,az:0,t:.012})},
  tic(){const t=performance.now(),dt=T0?Math.min(.2,(t-T0)/1000):0;T0=t;if(document.hidden)return;const on=suena();if(on)for(const v of V)v.sit();if(typeof sonar==='function')sonar(dt,on)}};
 for(const e of['pointerdown','pointerup','touchend','keydown','click'])document.addEventListener(e,()=>SON.abre(),{capture:true,passive:true});/* al abrir la página: el navegador deja sonar sin tocar nada si se llega desde otra página de la web; si no, suena al primer toque (el profesor, 29 dic 2026) */setTimeout(()=>SON.abre(),900);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)SON.calla();else if(c)SON.abre()});addEventListener('pagehide',()=>SON.calla());
 // llegando desde otra página de la web, donde ya se ha pulsado algo, el navegador deja sonar desde el principio; si no, habrá que esperar al primer toque
 setTimeout(()=>{if(!mudo&&!document.hidden)SON.abre()},700);
 return SON})();
// si algo cambia respecto de la última vez que se miró: cam(clave, valor) devuelve [antes] o null
const CAM_={},cam=(k,v)=>{const a=CAM_[k];CAM_[k]=v;return a!==undefined&&a!==v?[a]:null};
