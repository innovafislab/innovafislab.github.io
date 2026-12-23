/* ================= los sonidos del experimento (prácticas de Cuántica) ================= */
// Todo se genera aquí, sin archivos: ruido filtrado para los roces y golpes hechos con los modos propios de cada material (mismas piezas de partida que tfe_son.js). El navegador solo deja sonar después del primer toque del usuario.
// SON.capa(id, {r, f, g} u {osc, g}): sonido continuo; SON.pon(id, nivel, tono) lo sube o lo baja. SON.golpe y SON.roce: sonidos sueltos. SON.cada(f): f(dt) unas dieciséis veces por segundo, para lo que suena sin parar. p: punto de la escena del que sale (estéreo y distancia)
const SON=(()=>{const K='ifl:son';let c=null,M=null,on=true,A=[],tt=0;try{on=localStorage.getItem(K)!=='0'}catch(e){}const N={},C={},Q={},T_=[],v3=V3(),
 // ruidos: b, blanco; r, rosa; m, marrón (grave)
 ruido=t=>{if(N[t])return N[t];const n=Math.round(c.sampleRate*3.1),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let x=0,p=[0,0,0,0,0,0,0];for(let i=0;i<n;i++){const w=Math.random()*2-1;if(t==='b')d[i]=w*.5;else if(t==='m'){x=(x+.02*w)/1.02;d[i]=x*3.2}else{p[0]=.99886*p[0]+w*.0555179;p[1]=.99332*p[1]+w*.0750759;p[2]=.969*p[2]+w*.153852;p[3]=.8665*p[3]+w*.3104856;p[4]=.55*p[4]+w*.5329522;p[5]=-.7616*p[5]-w*.016898;d[i]=(p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6]+w*.5362)*.11;p[6]=w*.115926}}
  const k=Math.round(c.sampleRate*.08);for(let i=0;i<k;i++){const u=i/k;d[i]=d[i]*Math.sqrt(u)+d[n-k+i]*Math.sqrt(1-u)}const o=c.createBuffer(1,n-k,c.sampleRate);o.copyToChannel(d.subarray(0,n-k),0);return N[t]=o},
 pan=p=>{if(!p||!c.createStereoPanner)return 0;v3.copy(p).project(CAM);return v3.z<1&&isFinite(v3.x)?cl(v3.x*.65,-.7,.7):0},
 // de cerca se oye más: 1 en la vista normal, hasta 2,2 al acercarse
 cerca=p=>{if(!p)return 1;const d=Math.max(.12,CAM.position.distanceTo(p)),d0=Math.max(.3,typeof D0==='number'&&D0||1.2);return cl(Math.pow(d0/d,.8),.6,2.2)},
 sal=(p,v)=>{const g=c.createGain();g.gain.value=v*cerca(p);if(c.createStereoPanner){const s=c.createStereoPanner();s.pan.value=pan(p);g.connect(s);s.connect(M)}else g.connect(M);return g},
 filt=(f,d)=>{let a=d;const L=[];for(const [t,q,Qf,G] of[...f].reverse()){const b=c.createBiquadFilter();b.type=t;b.frequency.value=q;b.Q.value=Qf??.7;if(G!==undefined)b.gain.value=G;b.connect(a);a=b;L.unshift(b)}return [a,L]},
 abre=()=>{if(!on||document.hidden)return;if(!c){const X=window.AudioContext||window.webkitAudioContext;if(!X)return;try{c=new X({latencyHint:'interactive'})}catch(e){return}M=c.createGain();M.gain.value=.9;const q=c.createDynamicsCompressor();q.threshold.value=-16;q.ratio.value=5;q.attack.value=.004;q.release.value=.16;M.connect(q);q.connect(c.destination);for(const f of A)f()}if(c.state==='suspended')c.resume().catch(()=>{})},
 vale=()=>on&&c&&c.state!=='closed'&&!document.hidden;
 const O={get on(){return on},get c(){return c},abre,vale,alAbrir(f){A.push(f);if(c)f()},cada(f){T_.push(f)},
  tic(){const t=performance.now();if(t-tt<45)return;const dt=Math.min(.5,(t-tt)/1000);tt=t;if(vale())for(const f of T_)f(dt)},
  capa(id,o){Q[id]=o},
  // nivel v (0 a 1 o más) y multiplicador del tono k; t: lo que tarda en llegar
  pon(id,v,k=1,t=.08){if(!vale())return;let q=C[id];const o=Q[id],p=typeof o.p==='function'?o.p():o.p;if(!q){if(v<=1e-4)return;const g=c.createGain();g.gain.value=0;const s=c.createStereoPanner?c.createStereoPanner():null;if(s){g.connect(s);s.connect(M)}else g.connect(M);if(o.osc){const X=[];for(const [f,a] of o.osc){const x=c.createOscillator(),y=c.createGain();x.frequency.value=f;x.type=o.onda||'sine';y.gain.value=a;x.connect(y);y.connect(g);x.start();X.push([x,f])}q=C[id]={g,s,L:[],X}}else{const [e,L]=filt(o.f,g),b=c.createBufferSource();b.buffer=ruido(o.r||'b');b.loop=true;b.connect(e);b.start(0,Math.random()*2);q=C[id]={g,s,L}}}
   const T=c.currentTime,w=o.t?1+o.t*(Math.random()-.5):1;q.g.gain.setTargetAtTime(Math.max(0,v)*o.g*w*cerca(p),T,t);if(k!==q.k){q.k=k;q.L.forEach((b,i)=>b.frequency.setTargetAtTime(Math.min(o.f[i][1]*k,c.sampleRate*.45),T,t));if(q.X)for(const [x,f] of q.X)x.frequency.setTargetAtTime(f*k,T,t)}if(q.s&&p)q.s.pan.setTargetAtTime(pan(p),T,.1)},
  // ráfaga de ruido: a, subida; s, lo que se mantiene; d, caída (s); t, cuándo empieza
  roce(o){if(!vale())return;const T=c.currentTime+(o.t||0),g=sal(o.p,1),h=c.createGain(),[e]=filt(o.f,h),b=c.createBufferSource();h.connect(g);b.buffer=ruido(o.r||'b');b.loop=true;b.connect(e);const v=o.v,a=o.a??.004,d=o.d;h.gain.setValueAtTime(0,T);h.gain.linearRampToValueAtTime(v,T+a);if(o.s)h.gain.setValueAtTime(v,T+a+o.s);h.gain.exponentialRampToValueAtTime(v*.0008+1e-6,T+a+(o.s||0)+d);b.start(T,Math.random()*2.5);b.stop(T+a+(o.s||0)+d+.05)},
  // golpe: L, modos [frecuencia, amplitud, caída (s)]
  golpe(L,v,p,t=0,k=1){if(!vale())return;const T=c.currentTime+t,g=sal(p,v);for(const [f,a,d] of L){const x=c.createOscillator(),y=c.createGain();x.frequency.value=f*k*(1+(Math.random()-.5)*.012);y.gain.setValueAtTime(0,T);y.gain.linearRampToValueAtTime(a,T+.0012);y.gain.exponentialRampToValueAtTime(a*.0006,T+d);x.connect(y);y.connect(g);x.start(T);x.stop(T+d+.02)}},
  // ----- mandos e instrumentos -----
  boton(p,v=1){v*=2.6;this.roce({f:[['bandpass',2600,1.2]],v:.20*v,a:.0008,d:.014,p});this.golpe([[430,.05,.03],[1180,.035,.016],[210,.05,.035]],v,p);this.roce({f:[['bandpass',3300,1.4]],v:.10*v,a:.0008,d:.011,p,t:.085});this.golpe([[520,.022,.02],[1420,.018,.012]],v,p,.085)},
  // interruptor de red: más grave, con el muelle y la caja
  interruptor(p,v=1){this.roce({f:[['bandpass',1900,1.1]],v:.30*v,a:.0008,d:.018,p});this.golpe([[190,.12,.07],[340,.09,.05],[960,.05,.022],[2300,.02,.012]],v,p);this.golpe([[270,.05,.05],[1250,.02,.015]],v,p,.028)},
  // un paso de un selector giratorio (la bola que cae en su muesca)
  selector(p,v=1){v*=1.7;this.roce({f:[['bandpass',3400,1.8]],v:.12*v,a:.0005,d:.009,p});this.golpe([[780,.040,.016],[1650,.026,.012],[310,.045,.03]],v,p)},
  tecla(p,v=1){v*=2.8;this.roce({f:[['bandpass',3100,2]],v:.09*v,a:.0006,d:.009,p});this.golpe([[2350,.012,.012],[900,.012,.014]],v,p)},
  // relé dentro de una caja
  rele(p,v=1,t=0){v*=1.3;this.roce({f:[['bandpass',4200,1.5],['highpass',1500]],v:.16*v,a:.0004,d:.007,p,t});this.golpe([[1320,.050,.014],[2870,.030,.010],[420,.055,.030]],v,p,t);this.golpe([[1500,.016,.010],[460,.018,.022]],v,p,t+.009)},
  metal(p,v=1,k=1){this.roce({f:[['highpass',2200]],v:.10*v,a:.0005,d:.012,p});this.golpe([[612,.10,.16],[1490,.075,.24],[2710,.05,.20],[4180,.030,.13],[5630,.016,.08],[205,.07,.05]],v,p,0,k)},
  cristal(p,v=1,k=1){this.golpe([[2480,.050,.22],[4120,.032,.16],[6350,.018,.10],[930,.020,.03]],v,p,0,k)},
  // algo que se dilata o se contrae: un chasquido muy corto
  crujido(p,v=1){v*=1.8;const k=.8+.7*Math.random();this.golpe([[2900,.030,.018],[5200,.016,.010],[1450,.018,.02]],v*(.5+.6*Math.random()),p,0,k)},
  madera(p,v=1,k=1){this.roce({r:'m',f:[['lowpass',420]],v:.55*v,a:.0012,d:.07,p});this.golpe([[96,.22,.13],[171,.15,.09],[287,.08,.06],[455,.04,.035]],v,p,0,k)},
  goma(p,v=1){this.golpe([[165,.13,.07],[240,.05,.04]],v,p);this.roce({f:[['bandpass',900,.8]],v:.12*v,a:.002,d:.035,p})},
  mesa(v=1){this.madera(null,1.1*v);this.roce({r:'m',f:[['lowpass',130]],v:.7*v,a:.002,d:.16});const n=5;for(let i=0;i<n;i++)this.golpe([[1500+3300*Math.random(),.010*(1-i/n),.05+.05*Math.random()]],v,null,.012+.028*i+.012*Math.random())},
  // zumbido de un transformador: 100 Hz y sus armónicos
  trafo(id,p,g=.045){this.capa(id,{osc:[[100,.50],[200,.38],[300,.26],[400,.11],[50,.08],[600,.06],[700,.03]],g,p})},
  pasa(){on=!on;try{localStorage.setItem(K,on?'1':'0')}catch(e){}if(on)abre();else if(c)c.suspend().catch(()=>{});ui();return on}};
 const ui=()=>{const b=$('#sndBtn');if(!b)return;b.classList.toggle('mudo',!on);b.setAttribute('aria-pressed',on);b.title=on?'Quitar el sonido':'Activar el sonido';b.setAttribute('aria-label',b.title)};O.ui=ui;
 for(const e of['pointerdown','keydown','touchend'])addEventListener(e,abre,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else if(on)c.resume().catch(()=>{})});
 {const b=$('#sndBtn');if(b)b.onclick=()=>O.pasa();ui()}setInterval(()=>O.tic(),60);return O})();
GOL.L.push(k=>SON.mesa(k));
