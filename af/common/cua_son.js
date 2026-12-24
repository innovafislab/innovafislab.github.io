/* ================= los sonidos del experimento (prácticas de Cuántica) ================= */
//@@FILE cua_mue.js
// Todo son grabaciones (cua_mue.js), menos el ventilador del ordenador, que se genera aquí: los golpes, los clics y los interruptores, sueltos; el transformador de una fuente ('red') y lo que se desliza ('roz') o rasca sobre un hilo ('zip'), en bucle. Todo pasa por la misma sala: unas primeras reflexiones y una cola corta. Solo suena lo que en el laboratorio se oye: un mando sin pasos no hace clic, y un tubo o un cable en tensión no chisporrotean.
// SON.toca(nombre, v, p, {t, k, lp, i}): una grabación; t, cuándo; k, tono; lp, para que suene dentro de una caja; i, cuál de ellas (si no, alternan). SON.capa(id, {r, f, g} y/o {par, fl, g}): sonido continuo; r, el bucle o el ruido; SON.pon(id, nivel, tono) lo sube o lo baja. SON.roce: un roce suelto. SON.cada(f): f(dt) unas dieciséis veces por segundo. p: punto de la escena del que sale (estéreo y distancia)
const SON=(()=>{const K='ifl:son',rn=Math.random;let c=null,M=null,on=true,A=[],tt=0;try{on=localStorage.getItem(K)!=='0'}catch(e){}const N={},C={},Q={},T_=[],G={},U={},v3=V3(),
 // ruidos: r, rosa; m, marrón (grave)
 ruido=t=>{if(N[t])return N[t];const S=c.sampleRate,n=Math.round(S*3.1),b=c.createBuffer(1,n,S),d=b.getChannelData(0);let x=0,p=[0,0,0,0,0,0,0];
  for(let i=0;i<n;i++){const w=rn()*2-1;if(t==='m'){x=(x+.02*w)/1.02;d[i]=x*3.2}else{p[0]=.99886*p[0]+w*.0555179;p[1]=.99332*p[1]+w*.0750759;p[2]=.969*p[2]+w*.153852;p[3]=.8665*p[3]+w*.3104856;p[4]=.55*p[4]+w*.5329522;p[5]=-.7616*p[5]-w*.016898;d[i]=(p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6]+w*.5362)*.11;p[6]=w*.115926}}
  const k=Math.round(S*.08);for(let i=0;i<k;i++){const u=i/k;d[i]=d[i]*Math.sqrt(u)+d[n-k+i]*Math.sqrt(1-u)}const o=c.createBuffer(1,n-k,S);o.copyToChannel(d.subarray(0,n-k),0);return N[t]=o},
 // la sala: seis reflexiones y una cola de 0,4 s, cada vez más apagada
 sala=()=>{const S=c.sampleRate,n=Math.round(S*.42),b=c.createBuffer(2,n,S);for(let h=0;h<2;h++){const d=b.getChannelData(h);let y=0;for(let i=0;i<n;i++){const t=i/S;y+=Math.max(.06,.85-2.6*t)*(rn()*2-1-y);d[i]=t<.004?0:y*Math.exp(-t/.058)*.5}for(const [t,a] of[[.0053,.5],[.0081,.42],[.0117,.34],[.0159,.30],[.0212,.24],[.0287,.18]])d[Math.round((t+.0011*h*(rn()-.3))*S)]+=a*(rn()<.5?-1:1)}return b},
 pan=p=>{if(!p||!c.createStereoPanner)return 0;v3.copy(p).project(CAM);return v3.z<1&&isFinite(v3.x)?cl(v3.x*.65,-.7,.7):0},
 // de cerca se oye más: 1 en la vista normal, hasta 2,2 al acercarse
 cerca=p=>{if(!p)return 1;const d=Math.max(.12,CAM.position.distanceTo(p)),d0=Math.max(.3,typeof D0==='number'&&D0||1.2);return cl(Math.pow(d0/d,.8),.6,2.2)},
 sal=(p,v)=>{const g=c.createGain();g.gain.value=v*cerca(p);if(c.createStereoPanner){const s=c.createStereoPanner();s.pan.value=pan(p);g.connect(s);s.connect(M)}else g.connect(M);return g},
 filt=(f,d)=>{let a=d;const L=[];for(const [t,q,Qf,dB] of[...f].reverse()){const b=c.createBiquadFilter();b.type=t;b.frequency.value=q;b.Q.value=Qf??.7;if(dB!==undefined)b.gain.value=dB;b.connect(a);a=b;L.unshift(b)}return [a,L]},
 // un bucle que empieza en cualquier sitio; de una grabación, solo cuando ya está descifrada
 hay=t=>!MUEB[t]||!!(G[t]&&G[t][0].b),
 bucle=(t,k,T=0)=>{const b=c.createBufferSource(),q=MUEB[t];b.buffer=q?G[t][0].b:ruido(t);b.loop=true;if(q){b.loopStart=q[0];b.loopEnd=q[1]}if(k)b.playbackRate.value=k;b.start(T,q?q[0]+rn()*(q[1]-q[0]):rn()*2.5);return b},
 // las grabaciones, una vez abierto el audio; o: dónde empieza de verdad cada una
 carga=()=>{for(const n in MUE)G[n]=MUE[n].map(s=>{const q={},b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);try{const r=c.decodeAudioData(u.buffer,a=>{const d=a.getChannelData(0);let m=0,i=0;for(const v of d)m=Math.max(m,Math.abs(v));while(i<d.length&&Math.abs(d[i])<.03*m)i++;q.b=a;q.o=Math.max(0,i/a.sampleRate-.0008)},()=>{});if(r&&r.catch)r.catch(()=>{})}catch(e){}return q})},
 abre=()=>{if(!on||document.hidden)return;if(!c){const X=window.AudioContext||window.webkitAudioContext;if(!X)return;try{c=new X({latencyHint:'interactive'})}catch(e){return}M=c.createGain();M.gain.value=.9;const q=c.createDynamicsCompressor();q.threshold.value=-14;q.ratio.value=4;q.attack.value=.004;q.release.value=.16;M.connect(q);q.connect(c.destination);if(c.createConvolver){const r=c.createConvolver(),w=c.createGain();r.buffer=sala();w.gain.value=.10;M.connect(w);w.connect(r);r.connect(filt([['lowpass',4000]],q)[0])}carga();for(const f of A)f()}if(c.state==='suspended')c.resume().catch(()=>{})},
 vale=()=>on&&c&&c.state!=='closed'&&!document.hidden;
 const O={get on(){return on},get c(){return c},abre,vale,alAbrir(f){A.push(f);if(c)f()},cada(f){T_.push(f)},
  tic(){const t=performance.now();if(t-tt<45)return;const dt=Math.min(.5,(t-tt)/1000);tt=t;if(vale())for(const f of T_)f(dt)},
  capa(id,o){Q[id]=o},
  // nivel v (0 a 1 o más) y tono k; t: lo que tarda en llegar
  pon(id,v,k=1,t=.08){if(!vale())return;let q=C[id];const o=Q[id],p=typeof o.p==='function'?o.p():o.p;if(!q){if(v<=1e-4||o.r&&!hay(o.r))return;const g=c.createGain();g.gain.value=0;const s=c.createStereoPanner?c.createStereoPanner():null;if(s){g.connect(s);s.connect(M)}else g.connect(M);q=C[id]={g,s,L:[]};
    if(o.r){const [e,L]=filt(o.f,g),b=bucle(o.r,o.vk);b.connect(e);q.L=L;q.b=b}
    // tonos: cada armónico sube y baja un poco, por su cuenta y despacio, que es lo que distingue a un aparato de un pitido
    if(o.par)for(const [f,a] of o.par){const x=c.createOscillator(),y=c.createGain(),b=bucle('m',.010+.018*rn()),z=c.createGain();x.frequency.value=f;y.gain.value=a;z.gain.value=a*(o.fl??.5);b.connect(z);z.connect(y.gain);x.connect(y);y.connect(g);x.start()}}
   const T=c.currentTime,w=o.t?1+o.t*(rn()-.5):1;q.g.gain.setTargetAtTime(Math.max(0,v)*o.g*w*cerca(p),T,t);if(k!==q.k&&q.b){q.k=k;if(o.vel)q.b.playbackRate.setTargetAtTime(k,T,t);else q.L.forEach((b,i)=>b.frequency.setTargetAtTime(Math.min(o.f[i][1]*k,c.sampleRate*.45),T,t))}if(q.s&&p)q.s.pan.setTargetAtTime(pan(p),T,.1)},
  toca(n,v,p,{t=0,k=1,lp,i}={}){if(!vale()||!G[n])return;const L=G[n],q=L[i===undefined?(U[n]=((U[n]??-1)+1)%L.length):i%L.length];if(!q.b)return;const g=sal(p,v*(.86+.28*rn())),s=c.createBufferSource();s.buffer=q.b;s.playbackRate.value=k*(1+(rn()-.5)*.06);s.connect(lp?filt([['lowpass',lp]],g)[0]:g);s.start(c.currentTime+t,q.o)},
  // roce suelto de una pieza con otra. a, subida; s, lo que se mantiene; d, caída (s); t, cuándo empieza; k, más o menos deprisa
  roce(o){const r=o.r||'roz';if(!vale()||!hay(r))return;const T=c.currentTime+(o.t||0),g=sal(o.p,1),h=c.createGain(),[e]=filt(o.f,h),b=bucle(r,o.k,T),v=o.v,a=o.a??.02,d=o.d;h.connect(g);b.connect(e);h.gain.setValueAtTime(0,T);h.gain.linearRampToValueAtTime(v,T+a);if(o.s)h.gain.setValueAtTime(v*(.8+.4*rn()),T+a+o.s);h.gain.exponentialRampToValueAtTime(v*.0008+1e-6,T+a+(o.s||0)+d);b.stop(T+a+(o.s||0)+d+.05)},
  // ----- mandos e instrumentos -----
  boton(p,v=1){this.toca('boton',.50*v,p,{i:0});this.toca('boton',.30*v,p,{i:1,t:.085+.03*rn()})},
  interruptor(p,v=1){this.toca('inter',.62*v,p)},
  // un paso de un selector giratorio
  selector(p,v=1){this.toca('sel',.50*v,p)},
  tecla(p,v=1){this.toca('tecla',.35*v,p)},
  rele(p,v=1,t=0){this.toca('rele',.45*v,p,{t,lp:2600})},
  metal(p,v=1,k=1,t=0){this.toca('metal',.5*v,p,{k,t})},
  cristal(p,v=1,k=1,t=0){this.toca('vidrio',.5*v,p,{k,t})},
  mete(p,v=1,k=1,t=0){this.toca('mete',.5*v,p,{k,t})},
  madera(p,v=1,k=1,t=0){this.toca('madera',.8*v,p,{k,t})},
  // un golpe en el tablero y, detrás, lo que tintinea encima
  mesa(v=1){this.toca('mesa',1.5*v,null);this.toca('madera',1.0*v,null,{k:.70});for(let i=0;i<3;i++)this.toca(['metal','vidrio','sel'][i],(.010+.020*rn())*v,null,{t:.018+.05*i+.04*rn(),k:1.1+.5*rn()})},
  // el transformador de una fuente. F: cómo lo deja oír su caja
  trafo(id,p,g=.017,F=[['lowshelf',260,.7,5],['lowpass',1700,.5]]){this.capa(id,{r:'red',f:F,g:Math.min(g,.021)*2.4,p})},
  pasa(){on=!on;try{localStorage.setItem(K,on?'1':'0')}catch(e){}if(on)abre();else if(c)c.suspend().catch(()=>{});ui();return on}};
 const ui=()=>{const b=$('#sndBtn');if(!b)return;b.classList.toggle('mudo',!on);b.setAttribute('aria-pressed',on);b.title=on?'Quitar el sonido':'Activar el sonido';b.setAttribute('aria-label',b.title)};O.ui=ui;
 for(const e of['pointerdown','keydown','touchend'])addEventListener(e,abre,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else if(on)c.resume().catch(()=>{})});
 {const b=$('#sndBtn');if(b)b.onclick=()=>O.pasa();ui()}setInterval(()=>O.tic(),60);return O})();
GOL.L.push(k=>SON.mesa(k));
// nombres de antes que aún usa el c.js de Stefan-Boltzmann, en manos de Termodinámica: el golpe suena con la grabación, y la bombilla ya no cruje
SON.golpe=(m,v,p,t=0)=>SON.toca('sel',.25*v,p,{i:0,t});SON.crujido=()=>{};
