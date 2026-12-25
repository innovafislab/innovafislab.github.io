/* ================= los sonidos de Ampliación de Física ================= */
// Los del laboratorio son los de Electromagnetismo (emo_son.js), con grabaciones de verdad; cada práctica lleva solo las que usa (amp-<k>/emo_mue.js, que escribe common/amp_mue.py). Aquí, los nombres con los que las piden estas prácticas y lo que faltaba: el jinete que corre por el banco, la plancha que roza y se posa, la bobina que corre por dentro de otra y un roce suave y continuo
// Solo suena lo que suena de verdad al tocarlo. Girar un mando de una fuente o tenerla encendida no hace ruido
//@@FILE emo_son.js
{const T=SON.toca,mu=SON.muesca,cp=SON.capa,pn=SON.pon,X={},Y={},RU={};
 const ruido=t=>{if(RU[t])return RU[t];const c=SON.c,n=Math.round(c.sampleRate*2.6),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let x=0,p=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(t==='m'){x=(x+.02*w)/1.02;d[i]=x*3.2}else{p=.97*p+.24*w;d[i]=p*.55+w*.10}}const k=Math.round(c.sampleRate*.08);for(let i=0;i<k;i++){const u=i/k;d[i]=d[i]*Math.sqrt(u)+d[n-k+i]*Math.sqrt(1-u)}const o=c.createBuffer(1,n-k,c.sampleRate);o.copyToChannel(d.subarray(0,n-k),0);return RU[t]=o};
 // hacia dónde y cómo de cerca, como en emo_son.js
 const v=V3(),lado=p=>{if(!p)return [0,1];v.copy(typeof p==='function'?p():p);const d=v.distanceTo(CAM.position);v.project(CAM);return [v.z>1||!isFinite(v.x)?0:cl(v.x*.6,-.7,.7),cl(Math.pow((D0||1.2)/Math.max(d,.12),.6),.5,1.8)]};
 // cadena de paso del jinete: el cuerpo del banco refuerza los medios y se come los agudos
 let J=null;const banco=()=>{if(J)return J;const c=SON.c,a=c.createBiquadFilter(),b=c.createBiquadFilter(),l=c.createBiquadFilter(),g=c.createGain(),s=c.createStereoPanner?c.createStereoPanner():null;a.type='peaking';a.frequency.value=980;a.Q.value=1.1;a.gain.value=7;b.type='peaking';b.frequency.value=2350;b.Q.value=1.6;b.gain.value=4;l.type='lowpass';l.frequency.value=5200;l.Q.value=.5;g.gain.value=1;a.connect(b);b.connect(l);l.connect(g);if(s){g.connect(s);s.connect(c.destination)}else g.connect(c.destination);return J={e:a,s}};
 // cadena de paso de lo que corre por dentro de un tubo de plástico: la columna de aire refuerza los medios
 let Tb=null;const tubo=()=>{if(Tb)return Tb;const c=SON.c,a=c.createBiquadFilter(),l=c.createBiquadFilter(),s=c.createStereoPanner?c.createStereoPanner():null;a.type='peaking';a.frequency.value=620;a.Q.value=1.3;a.gain.value=6;l.type='lowpass';l.frequency.value=3400;l.Q.value=.5;a.connect(l);if(s){l.connect(s);s.connect(c.destination)}else l.connect(c.destination);return Tb={e:a,s}};
 Object.assign(SON,{niv:{}, // niv: nivel de cada sonido continuo, para las pruebas
  tecla:(p,f=1)=>T('boton',p,.80*f,0,1.06),                       // tecla pequeña
  muesca:(p,f=1,k=1)=>T(k>1.3?'dial':'muesca',p,f),               // k > 1,3: el selector grande de un polímetro
  palanca:(p,f=1)=>T('bascula',p,f),                              // interruptor de red
  conmuta:(p,f=1)=>T('palanca',p,.55*f,0,1.12),                   // conmutador pequeño de palanca
  apoya:(p,f=1)=>T('apoya',p,.5*f),metal:(p,f=1,k=1)=>T('tope',p,f,0,k),
  pinza(p,f=1){T('tope',p,.75*f,0,1.12);T('tope',p,.45*f,.055,1.3)}, // pinza que muerde un borne
  madera:(p,f=1,k=1)=>T('capsula',p,.9*f,0,.80*k),
  golpea(p,f=1){T('posa',p,.42*f,0,.92);T('tope',p,.40*f,.004,.78)},  // la placa de aluminio, contra las planchas
  encaja:(p,f=1)=>T('encaja',p,f),                                 // las dos patas de una pieza, en sus tubos
  papel:(p,f=1)=>T('papel',p,f),                                   // una hoja que se cambia por otra
  plancha:(p,f=1)=>T('plancha',p,f),posa:(p,f=1)=>T('posa',p,.45*f),
  pita(){},gira(){}, // los polímetros de sobremesa pitan al pulsar una tecla, pero oírlo en cada pulsación cansa: basta con el toque de la goma
  // jinete que corre por los carriles, d metros más allá: metal sobre metal. Un roce de acero, más grave, a pellizcos que se pisan; más fuerte y algo más agudo cuanto más deprisa va
  jinete(p,d,f=1){const L=SON.vale()&&SON.B.raspa;if(!L||!L.length)return;const c=SON.c,ya=performance.now(),dt=cl((ya-(this.tj||0))/1000,.010,.120);this.tj=ya;this.vj=.6*(dt>=.12?0:this.vj||0)+.4*Math.abs(d)/dt;const u=Math.min(1,this.vj/.55);if(u<.012)return;const [x,q]=lado(p),R=banco();if(R.s)R.s.pan.setTargetAtTime(x,c.currentTime,.05);
   const n=dt>.03?2:1;for(let i=0;i<n;i++){const b=L[Math.floor(Math.random()*L.length)],s=c.createBufferSource(),g=c.createGain(),k=(.50+.20*u)*(.96+.08*Math.random()),l=Math.min(Math.max(.105,dt*2.6),(b.duration-b.o0)*.80/k),t=c.currentTime+i*dt/n,A=.105*f*q*Math.pow(u,.62)*(.72+.56*Math.random())*Math.sqrt(dt/n/.0167);s.buffer=b;s.playbackRate.value=k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(A,t+l*.35);g.gain.linearRampToValueAtTime(0,t+l);s.connect(g);g.connect(R.e);s.start(t,b.o0+Math.random()*Math.max(0,b.duration-b.o0-l*k-.03),l*k);s.onended=()=>g.disconnect()}},
  // pieza de plástico que corre por dentro de un tubo, d metros más allá: el mismo roce de la plancha, a trozos que se pisan, con la caja del tubo por delante
  desliza(p,d,f=1){const L=SON.vale()&&SON.B.plancha;if(!L||!L.length)return;const c=SON.c,ya=performance.now(),dt=cl((ya-(this.td||0))/1000,.010,.120);this.vd=.6*(dt>=.12?0:this.vd||0)+.4*Math.abs(d)/dt;this.td=ya;const u=Math.min(1,this.vd/.6);if(u<.02)return;const [x,q]=lado(p),R=tubo();if(R.s)R.s.pan.setTargetAtTime(x,c.currentTime,.05);
   const n=dt>.03?2:1;for(let i=0;i<n;i++){const b=L[Math.floor(Math.random()*L.length)],s=c.createBufferSource(),g=c.createGain(),k=(.72+.16*u)*(.95+.10*Math.random()),l=Math.max(.13,dt*2.6),t=c.currentTime+i*dt/n,A=.52*f*q*Math.pow(u,.7)*(.72+.56*Math.random())*Math.sqrt(dt/n/.0167);s.buffer=b;s.playbackRate.value=k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(A,t+l*.4);g.gain.linearRampToValueAtTime(0,t+l);s.connect(g);g.connect(R.e);s.start(t,b.o0+(.20+.12*Math.random())*b.duration,l*k);s.onended=()=>g.disconnect()}},
  // sonido continuo. Además de los de emo_son.js, un roce: r, ruido ('r', suave; 'm', grave); f, filtros [tipo, Hz, Q]; g, nivel
  capa(id,o){if(o.r)X[id]=o;else cp(id,o)},
  pon(id,w,k=1,t=.08){SON.niv[id]=w;const o=X[id];if(!o)return pn.call(SON,id,w,k,t);if(!SON.vale())return;const c=SON.c;let q=Y[id];if(!q){if(w<=1e-4)return;const g=c.createGain(),s=c.createBufferSource(),z=c.createStereoPanner?c.createStereoPanner():null;g.gain.value=0;s.buffer=ruido(o.r);s.loop=true;let e=s;q=Y[id]={g,z,F:[],k:1};for(const [y,h,Q] of o.f){const a=c.createBiquadFilter();a.type=y;a.frequency.value=h;a.Q.value=Q??.7;e.connect(a);e=a;q.F.push([a,h])}e.connect(g);if(z){g.connect(z);z.connect(c.destination)}else g.connect(c.destination);s.start(0,Math.random()*2)}
   const T0=c.currentTime,[x,d]=lado(o.p);q.g.gain.setTargetAtTime(Math.max(0,w)*o.g*d,T0,t);if(k!==q.k){q.k=k;for(const [a,h] of q.F)a.frequency.setTargetAtTime(Math.min(h*k,c.sampleRate*.45),T0,t)}if(q.z)q.z.pan.setTargetAtTime(x,T0,.1)}});
 window.__son=SON; // para las pruebas (t/amp_calla.js)
 // si se llega desde otra página de la web, donde ya se ha pulsado algo, el navegador deja sonar desde el principio
 if(SON.on)setTimeout(SON.abre,60)}
