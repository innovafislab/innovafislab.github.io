/* ================= los sonidos del experimento (Ampliación de Física; copia de emo_son.js, con los de este bloque) ================= */
// Todo se genera aquí, sin archivos: ruido filtrado para el gas y los roces, y golpes hechos con los modos propios de cada material. Se intenta abrir al cargar la página: si se llega desde otra de la misma web, donde ya se ha pulsado algo, el navegador deja sonar desde el principio; si no, al primer toque.
// SON.capa(id, {r, f, g}): un sonido continuo; SON.pon(id, nivel, tono) lo sube o lo baja. SON.golpe, SON.roce, SON.boton…: sonidos sueltos. p: punto de la escena del que sale (para el estéreo)
const SON=(()=>{const K='ifl:son',K2='ifl:mudo';let c=null,M=null,on=true,A=[];try{on=localStorage.getItem(K)!=='0'&&localStorage.getItem(K2)!=='1'}catch(e){}const N={},C={},Q={},RD={},v3=V3(),
 // piezas que se deslizan: resonancias [Hz (negativo: todo lo de por encima), Q, nivel]; des: altibajos; paso: distancia entre los topes que va saltando (m); tic: chasquidos sueltos
 DES={jin:{g:.70,des:1.5,tic:1,res:[[540,1.0,.50],[1180,3.2,.50],[1870,6,.62],[2960,7,.50],[4350,7,.30],[-6200,.7,.05]]},cur:{g:.42,des:.8,paso:.00095,res:[[1500,1.6,.30],[2700,2.4,.34],[4200,3,.20]]}},
 // ruidos: b, blanco; r, rosa; m, marrón (grave)
 ruido=t=>{if(N[t])return N[t];const n=Math.round(c.sampleRate*3.1),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let x=0,p=[0,0,0,0,0,0,0];for(let i=0;i<n;i++){const w=Math.random()*2-1;if(t==='b')d[i]=w*.5;else if(t==='m'){x=(x+.02*w)/1.02;d[i]=x*3.2}else{p[0]=.99886*p[0]+w*.0555179;p[1]=.99332*p[1]+w*.0750759;p[2]=.969*p[2]+w*.153852;p[3]=.8665*p[3]+w*.3104856;p[4]=.55*p[4]+w*.5329522;p[5]=-.7616*p[5]-w*.016898;d[i]=(p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6]+w*.5362)*.11;p[6]=w*.115926}}
  const k=Math.round(c.sampleRate*.08);for(let i=0;i<k;i++){const u=i/k;d[i]=d[i]*Math.sqrt(u)+d[n-k+i]*Math.sqrt(1-u)}const o=c.createBuffer(1,n-k,c.sampleRate);o.copyToChannel(d.subarray(0,n-k),0);return N[t]=o},
 pan=p=>{if(!p||!c.createStereoPanner)return 0;v3.copy(p).project(CAM);return v3.z>1?0:cl(v3.x*.65,-.7,.7)},
 sal=(p,v)=>{const g=c.createGain();g.gain.value=v;if(c.createStereoPanner){const s=c.createStereoPanner();s.pan.value=pan(p);g.connect(s);s.connect(M)}else g.connect(M);return g},
 filt=(f,d)=>{let a=d;const L=[];for(const [t,q,Qf,G] of[...f].reverse()){const b=c.createBiquadFilter();b.type=t;b.frequency.value=q;b.Q.value=Qf??.7;if(G!==undefined)b.gain.value=G;b.connect(a);a=b;L.unshift(b)}return [a,L]},
 abre=()=>{if(!on||document.hidden)return;if(!c){const X=window.AudioContext||window.webkitAudioContext;if(!X)return;try{c=new X({latencyHint:'interactive'})}catch(e){return}M=c.createGain();M.gain.value=.9;const q=c.createDynamicsCompressor();q.threshold.value=-16;q.ratio.value=5;q.attack.value=.004;q.release.value=.16;M.connect(q);q.connect(c.destination);for(const f of A)f()}if(c.state==='suspended')c.resume().catch(()=>{})},
 vale=()=>on&&c&&c.state==='running';
 const O={niv:{},get on(){return on},get mudo(){return !on},tic(){},get c(){return c},abre,vale,alAbrir(f){A.push(f);if(c)f()},
  capa(id,o){Q[id]=o},
  // nivel v (0 a 1 o más) y multiplicador del tono k; t: lo que tarda en llegar
  pon(id,v,k=1,t=.08){if(typeof id==='boolean'){if(on===id)O.pasa();return}O.niv[id]=v;if(!vale())return;let q=C[id];const o=Q[id];if(!q){if(v<=1e-4)return;const g=c.createGain();g.gain.value=0;const s=c.createStereoPanner?c.createStereoPanner():null;if(s){g.connect(s);s.connect(M)}else g.connect(M);if(o.osc){const X=[];for(const [f,a] of o.osc){const x=c.createOscillator(),y=c.createGain();x.frequency.value=Math.min(f*k,c.sampleRate*.45);x.type=o.onda||'sine';y.gain.value=a;x.connect(y);y.connect(g);x.start();X.push([x,f])}q=C[id]={g,s,L:[],X,k}}else{const [e,L]=filt(o.f,g),b=c.createBufferSource();b.buffer=ruido(o.r||'b');b.loop=true;b.connect(e);b.start(0,Math.random()*2);q=C[id]={g,s,L}}}
   const T=c.currentTime,w=o.t?1+o.t*(Math.random()-.5):1;q.g.gain.setTargetAtTime(Math.max(0,v)*o.g*w,T,t);if(q.X&&k!==q.k){q.k=k;for(const [x,f] of q.X)x.frequency.setTargetAtTime(Math.min(f*k,c.sampleRate*.45),T,.02)}if(q.L.length&&k!==q.k){q.k=k;q.L.forEach((b,i)=>b.frequency.setTargetAtTime(Math.min(o.f[i][1]*k,c.sampleRate*.45),T,t))}if(q.s&&o.p)q.s.pan.setTargetAtTime(pan(typeof o.p==='function'?o.p():o.p),T,.1)},
  // ráfaga de ruido: a, subida; d, caída (s)
  roce(o){if(!vale())return;const T=c.currentTime+(o.t||0),g=sal(o.p,0),[e]=filt(o.f,g),b=c.createBufferSource();b.buffer=ruido(o.r||'b');b.loop=true;b.connect(e);const v=o.v,a=o.a??.004,d=o.d;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+a);if(o.s)g.gain.setValueAtTime(v,T+a+o.s);g.gain.exponentialRampToValueAtTime(v*.0008+1e-6,T+a+(o.s||0)+d);b.start(T,Math.random()*2.5);b.stop(T+a+(o.s||0)+d+.05)},
  // golpe: L, modos [frecuencia, amplitud, caída (s)]
  golpe(L,v,p,t=0,k=1){if(!vale())return;const T=c.currentTime+t,g=sal(p,v);for(const [f,a,d] of L){const x=c.createOscillator(),y=c.createGain();x.frequency.value=f*k*(1+(Math.random()-.5)*.012);y.gain.setValueAtTime(0,T);y.gain.linearRampToValueAtTime(a,T+.0012);y.gain.exponentialRampToValueAtTime(a*.0006,T+d);x.connect(y);y.connect(g);x.start(T);x.stop(T+d+.02)}},
  // ----- los de siempre en el laboratorio -----
  boton(p,v=1){this.roce({f:[['bandpass',2600,1.2]],v:.20*v,a:.0008,d:.014,p});this.golpe([[430,.05,.03],[1180,.035,.016],[210,.05,.035]],v,p);this.roce({f:[['bandpass',3300,1.4]],v:.10*v,a:.0008,d:.011,p,t:.085});this.golpe([[520,.022,.02],[1420,.018,.012]],v,p,.085)},
  tecla(p,v=1){this.roce({f:[['bandpass',3100,2]],v:.09*v,a:.0006,d:.009,p});this.golpe([[2350,.012,.012],[900,.012,.014]],v,p)},
  metal(p,v=1,k=1){this.roce({f:[['highpass',2200]],v:.10*v,a:.0005,d:.012,p});this.golpe([[612,.10,.16],[1490,.075,.24],[2710,.05,.20],[4180,.030,.13],[5630,.016,.08],[205,.07,.05]],v,p,0,k)},
  cristal(p,v=1,k=1){this.golpe([[2480,.050,.22],[4120,.032,.16],[6350,.018,.10],[930,.020,.03]],v,p,0,k)},
  madera(p,v=1,k=1){this.roce({r:'m',f:[['lowpass',420]],v:.55*v,a:.0012,d:.07,p});this.golpe([[96,.22,.13],[171,.15,.09],[287,.08,.06],[455,.04,.035]],v,p,0,k)},
  goma(p,v=1){this.golpe([[165,.13,.07],[240,.05,.04]],v,p);this.roce({f:[['bandpass',900,.8]],v:.12*v,a:.002,d:.035,p})},
  // chirrido de una rosca o de un volante que gira durante s segundos
  volante(p,s=.6,v=1){const n=Math.round(s*17);for(let i=0;i<n;i++){const t=(i+Math.random()*.35)/17;this.roce({f:[['bandpass',980+260*Math.random(),3.2],['highpass',420]],v:(.035+.03*Math.random())*v,a:.006,d:.036,p,t});if(Math.random()<.25)this.golpe([[1750+400*Math.random(),.006,.03]],v,p,t)}},
  mesa(v=1){this.madera(null,1.1*v);this.roce({r:'m',f:[['lowpass',130]],v:.7*v,a:.002,d:.16});const n=5;for(let i=0;i<n;i++)this.golpe([[1500+3300*Math.random(),.010*(1-i/n),.05+.05*Math.random()]],v,null,.012+.028*i+.012*Math.random())},
  // ----- los de un laboratorio de electricidad -----
  // salto de un selector: el resorte de la bola que cae en su muesca. k: tamaño (1, el de una fuente; más, el de un polímetro)
  muesca(p,v=1,k=1){this.roce({f:[['bandpass',2100*k,1.6]],v:.17*v,a:.0006,d:.011,p});this.golpe([[310*k,.075,.030],[870*k,.050,.020],[1930*k,.026,.012]],v,p);this.roce({f:[['bandpass',3000*k,1.8]],v:.07*v,a:.0006,d:.008,p,t:.022});this.golpe([[420*k,.030,.018]],v,p,.022)},
  // conmutador de palanca: dos golpes secos, el de la leva y el del contacto
  palanca(p,v=1){this.roce({f:[['bandpass',1700,1.1]],v:.24*v,a:.0006,d:.016,p});this.golpe([[240,.11,.045],[690,.07,.028],[1540,.035,.016]],v,p);this.golpe([[330,.06,.03],[980,.035,.018]],v,p,.030)},
  // clavija que entra en su hembrilla: roce del metal y tope; al salir, solo el roce y un chasquido
  enchufa(p,v=1){this.roce({f:[['bandpass',3400,1.3],['highpass',1200]],v:.10*v,a:.012,s:.018,d:.030,p});this.golpe([[1240,.030,.030],[2650,.022,.022],[380,.060,.035]],v,p,.046);this.roce({f:[['bandpass',2300,1.2]],v:.13*v,a:.0006,d:.012,p,t:.046})},
  saca(p,v=1){this.roce({f:[['bandpass',2900,1.2],['highpass',1000]],v:.11*v,a:.006,s:.014,d:.020,p});this.golpe([[1650,.020,.018],[520,.030,.022]],v,p,.022)},
  // salto de un disyuntor
  salto(p,v=1){this.roce({f:[['bandpass',1500,.8]],v:.55*v,a:.0005,d:.022,p});this.golpe([[190,.30,.07],[430,.20,.05],[1120,.12,.035],[2450,.06,.02]],v,p);this.golpe([[260,.10,.05],[760,.05,.03]],v,p,.028)},
  // Roce continuo de una pieza que se desliza: ruido que pasa a la vez por las resonancias del metal, más fuerte y más agudo cuanto más deprisa va, y con altibajos, como cuando el metal agarra y suelta. d: lo que se ha movido desde la vez anterior (m); se apaga solo en cuanto se para
  desliza(id,p,d,v=1){if(!vale())return;const o=DES[id],T=c.currentTime,ya=performance.now();let q=RD[id];if(!q){const g=c.createGain(),h=c.createGain(),z=c.createStereoPanner?c.createStereoPanner():null,b=c.createBufferSource(),m=c.createBufferSource(),mf=c.createBiquadFilter(),mg=c.createGain();g.gain.value=0;h.gain.value=.72;b.buffer=ruido('b');b.loop=true;m.buffer=ruido('m');m.loop=true;mf.type='lowpass';mf.frequency.value=24;mg.gain.value=o.des;m.connect(mf);mf.connect(mg);mg.connect(h.gain);h.connect(g);if(z){g.connect(z);z.connect(M)}else g.connect(M);
   let x=null;if(o.paso){x=c.createOscillator();x.type='sawtooth';x.frequency.value=60;x.start()}const L=o.res.map(([f,Qf,a])=>{const e=c.createBiquadFilter(),y=c.createGain();e.type=f<0?'highpass':'bandpass';e.frequency.value=Math.abs(f);e.Q.value=Qf;y.gain.value=a;b.connect(e);if(x)x.connect(e);e.connect(y);y.connect(h);return [e,Math.abs(f)]});b.start(0,Math.random()*2);m.start(0,Math.random()*2);q=RD[id]={g,z,L,x,t:0,v:0}}
   const dt=Math.min(90,Math.max(8,ya-q.t));q.t=ya;q.v+=(Math.abs(d)/dt*1e3-q.v)*.55;const u=Math.min(1,q.v/.35);q.g.gain.setTargetAtTime(o.g*v*Math.pow(Math.min(1,q.v/.22),.62),T,.016);for(const [e,f] of q.L)e.frequency.setTargetAtTime(f*(.84+.34*u),T,.03);if(q.x)q.x.frequency.setTargetAtTime(Math.min(900,Math.max(16,q.v/o.paso)),T,.02);if(q.z)q.z.pan.setTargetAtTime(pan(p),T,.1);
   if(o.tic&&Math.random()<.10+.10*u)this.golpe([[2280+500*Math.random(),.016,.05],[3900+900*Math.random(),.010,.035]],v,p);clearTimeout(q.off);q.off=setTimeout(()=>{if(c)q.g.gain.setTargetAtTime(0,c.currentTime,.028);q.v=0},75)},
  // cursor de un reóstato que roza el hilo, espira a espira. d: metros que se ha movido
  cursor(p,d,v=1){this.desliza('cur',p,d,v)},
  // pitido corto de un aparato al pulsar una de sus teclas
  pita(p,v=1){if(!vale())return;const T=c.currentTime+.012,g=sal(p,0),x=c.createOscillator();x.type='sine';x.frequency.value=2650;x.connect(g);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.030*v,T+.004);g.gain.setValueAtTime(.030*v,T+.060);g.gain.linearRampToValueAtTime(0,T+.070);x.start(T);x.stop(T+.09)},
  // pinza de cocodrilo que muerde un borne: el muelle y los dientes contra el metal
  pinza(p,v=1){this.roce({f:[['bandpass',2600,1.3]],v:.07*v,a:.004,d:.018,p});this.golpe([[1480,.030,.045],[2870,.022,.030],[4350,.010,.018],[540,.040,.022]],v,p,.022);this.roce({f:[['bandpass',3600,1.6]],v:.10*v,a:.0005,d:.009,p,t:.022})},
  // un aparato que se apoya en la mesa
  apoya(p,v=1){this.madera(p,.55*v);this.goma(p,.5*v)},
  // mando que se gira: un roce muy leve de la grasa del potenciómetro; d: parte de su recorrido
  gira(p,d,v=1){const n=Math.min(4,1+Math.round(Math.abs(d)/.012));for(let i=0;i<n;i++)this.roce({r:'r',f:[['bandpass',1500+700*Math.random(),1.4],['highpass',600]],v:(.075+.055*Math.random())*v,a:.004,d:.018+.012*Math.random(),p,t:(i+Math.random()*.6)*.016})},
  // jinete que corre por los carriles del banco: metal sobre metal. d: lo que ha corrido (m)
  jinete(p,d,v=1){this.desliza('jin',p,d,v)},
  // plancha de plástico que roza al salir de la pila o al entrar entre las placas
  plancha(p,v=1){this.roce({f:[['bandpass',2600,.8],['highpass',900],['lowpass',6200]],v:.055*v,a:.05,s:.10,d:.16,p});this.roce({r:'m',f:[['bandpass',340,1.2]],v:.10*v,a:.03,d:.18,p})},
  // la placa llega a tope contra las planchas: golpe seco y sordo, con un poco del metal
  golpea(p,v=1){this.madera(p,.42*v,1.5);this.golpe([[610,.030,.10],[1240,.012,.07],[2330,.006,.05]],v,p)},
 pasa(){on=!on;try{localStorage.setItem(K,on?'1':'0');localStorage.setItem(K2,on?'0':'1')}catch(e){}if(on)abre();else if(c)c.suspend().catch(()=>{});ui();return on}};
 const ui=()=>{const b=$('#sndBtn');if(!b)return;b.classList.toggle('mudo',!on);b.setAttribute('aria-pressed',on);b.title=on?'Quitar el sonido':'Activar el sonido';b.setAttribute('aria-label',b.title)};O.ui=ui;
 {const a=document.querySelector('#augBtn'),h='<svg width="19" height="16" viewBox="0 0 19 16" aria-hidden="true"><path d="M1.5 5.6 H4.3 L8.3 2.2 V13.8 L4.3 10.4 H1.5 Z" fill="currentColor" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path class="si" d="M11.3 5.3 a3.9 3.9 0 0 1 0 5.4 M13.7 3 a7.2 7.2 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path class="no" d="M11.7 5.7 L16.3 10.3 M16.3 5.7 L11.7 10.3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',b=document.createElement('button');b.type='button';b.className='fbtn snd';b.id='sndBtn';b.innerHTML=h;(a||document.querySelector('#vwBtn')).after(b)}
 for(const e of['pointerdown','keydown','touchend'])addEventListener(e,abre,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else if(on)c.resume().catch(()=>{})});
 {const b=$('#sndBtn');if(b)b.onclick=()=>O.pasa();ui()}setTimeout(abre,60);window.__son=O;return O})(); // __son: para las pruebas (t/amp_calla.js)
