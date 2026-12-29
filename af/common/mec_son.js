/* ================= sonido de las prácticas de Mecánica Clásica ================= */
// Sin archivos: ruido filtrado y golpes hechos con unos pocos tonos que se apagan. Se oye a partir del primer toque (antes, el navegador no deja) y se calla con el altavoz de la cabecera de la escena; esa elección vale para todas las prácticas.
// SNM.voz(clave, hacer): sonido continuo; hacer(c, salida) monta sus nodos y devuelve f(v), que lo ajusta. SNM.pon(clave, v): su nivel. SNM.golpe(tonos, o): tonos, [hercios, amplitud, segundos que dura]
const SNM=(()=>{let c=null,m=null,nb=null,ab=false,VO=.9;const V={},Q={},TM={};let mu=false;try{mu=localStorage.getItem('ifl:mudo')==='1'}catch(e){}
 const nivel=()=>{if(c&&m)m.gain.setTargetAtTime(mu||document.hidden?0:VO,c.currentTime,.05)};
 const abre=()=>{if(c===0||mu)return;if(!c){try{c=new (window.AudioContext||window.webkitAudioContext)()}catch(e){c=0;return}m=c.createGain();m.gain.value=0;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;m.connect(k);k.connect(c.destination);
   const n=Math.round(c.sampleRate*3.1);nb=c.createBuffer(1,n,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const f=2000;for(let i=0;i<f;i++){const u=i/f;d[i]=d[i]*u+d[n-f+i]*(1-u)} // el final empalma con el principio
   for(const k in V)Q[k]=V[k].hacer(c,m);for(const k in V)if(V[k].v!==undefined)Q[k](V[k].v)}
  if(c.state==='suspended')c.resume();ab=true;nivel()};
 for(const e of['pointerdown','keydown'])addEventListener(e,()=>abre(),{capture:true,passive:true});/* al abrir la página: el navegador deja sonar sin tocar nada si se llega desde otra página de la web; si no, suena al primer toque (el profesor, 29 dic 2026) */setTimeout(abre,900);
 document.addEventListener('visibilitychange',()=>{if(!c)return;nivel();if(document.hidden)setTimeout(()=>{if(document.hidden&&c)c.suspend()},250);else if(ab&&!mu)c.resume()});addEventListener('pagehide',()=>{if(c)c.suspend()});
 const ui=()=>{const b=$('#sndBtn');if(!b)return;b.classList.toggle('mudo',mu);b.setAttribute('aria-pressed',!mu)};
 const R={abre,voz(k,f){V[k]={hacer:f};if(c)Q[k]=f(c,m)},pon(k,v){if(!V[k]||V[k].v===v)return;V[k].v=v;if(c&&Q[k])Q[k](v)},
  // fuente de ruido con su filtro: [tipo, hercios, Q, ganancia]
  ruido(c,s,F){const g=c.createGain();g.gain.value=0;g.connect(s);const L=F.map(([t,f,q,a])=>{const n=c.createBufferSource(),b=c.createBiquadFilter(),h=c.createGain();n.buffer=nb;n.loop=true;n.loopStart=0;b.type=t;b.frequency.value=f;b.Q.value=q;h.gain.value=a;n.connect(b);b.connect(h);h.connect(g);n.start(0,Math.random()*3);return {b,h,n}});return {g,L}},
  tono(c,s,f,a,t='sine'){const o=c.createOscillator(),g=c.createGain();o.type=t;o.frequency.value=f;g.gain.value=a;o.connect(g);g.connect(s);o.start();return {o,g}},
  // golpe: tonos que se apagan y, si se pide, un soplo de ruido al principio: o.r = [hercios, Q, amplitud, segundos]
  golpe(T,o={}){if(!c||mu||c.state!=='running'||document.hidden)return;const t=c.currentTime+(o.en||0)+.004,g=c.createGain();g.gain.value=o.g??1;g.connect(m);let fin=0;
   for(const [f,a,d] of T){const n=c.createOscillator(),e=c.createGain();n.frequency.value=f*(1+(Math.random()-.5)*.006);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(a,t+.0012);e.gain.exponentialRampToValueAtTime(Math.max(1e-5,a*.0008),t+d);n.connect(e);e.connect(g);n.start(t);n.stop(t+d+.02);fin=Math.max(fin,d)}
   if(o.r){const [f,q,a,d]=o.r,n=c.createBufferSource(),b=c.createBiquadFilter(),e=c.createGain();n.buffer=nb;b.type=o.rt||'bandpass';b.frequency.value=f;b.Q.value=q;e.gain.setValueAtTime(a,t);e.gain.exponentialRampToValueAtTime(Math.max(1e-5,a*.001),t+d);n.connect(b);b.connect(e);e.connect(g);n.start(t,Math.random()*2.5);n.stop(t+d+.02);fin=Math.max(fin,d)}
   setTimeout(()=>g.disconnect(),(fin+(o.en||0)+.2)*1000)},
  // toma: un golpe grabado (MUEM). v, nivel; r, velocidad (y tono); en, retraso (s); gr, ag: quita lo de por debajo y lo de por encima de esos hercios
  toma(k,v=1,o={}){if(!c||mu||c.state!=='running'||document.hidden||typeof MUEM==='undefined')return;let B=TM[k];if(!B){const b=atob(MUEM[k]),n=b.length;B=TM[k]=c.createBuffer(1,2*n,44100);const x=B.getChannelData(0);let p=0;for(let i=0;i<n;i++){let q=b.charCodeAt(i);if(q>127)q-=256;const y=Math.sign(q)*(Math.pow(256,Math.abs(q)/127)-1)/255*.9;x[2*i]=y;if(i)x[2*i-1]=(p+y)/2;p=y}}
   const t=c.currentTime+(o.en||0)+.003,s=c.createBufferSource(),g=c.createGain();s.buffer=B;s.playbackRate.value=(o.r||1)*(1+(Math.random()-.5)*.03);g.gain.value=v*(.92+.16*Math.random());let u=s;for(const [f,tp] of[[o.gr,'highpass'],[o.ag,'lowpass']])if(f){const b=c.createBiquadFilter();b.type=tp;b.frequency.value=f;b.Q.value=.5;u.connect(b);u=b}u.connect(g);g.connect(m);s.start(t);s.onended=()=>g.disconnect()},
  // una tecla o un conmutador pequeño, de plástico
  tecla(k=1){R.toma('pestillo',.055*k,{r:1.55,gr:900})},
  get t(){return c?c.currentTime:0},/* volumen de toda la práctica */set vol(v){VO=v;nivel()},get mudo(){return mu},calla(v){mu=!!v;try{localStorage.setItem('ifl:mudo',mu?'1':'0')}catch(e){}ui();if(mu)nivel();else abre()},ini(){const b=$('#sndBtn');if(b)b.onclick=()=>R.calla(!mu);ui()}};
 return R})();
// lo que gira sobre buenos rodamientos apenas se oye: un soplo muy leve y parejo, sin golpes ni altibajos, que solo asoma cuando va deprisa. v, de 0 a 1; k, nivel; f, hercios
const vozSoplo=(k=1,f=900)=>(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',f,.45,.60],['lowpass',f*.35,.4,.30]]);return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(.012*k*v*v,t,.25);N.L[0].b.frequency.setTargetAtTime(f*(.75+.35*v),t,.3)}};
