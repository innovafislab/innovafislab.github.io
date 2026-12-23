/* ================= sonido de las prácticas de Mecánica Clásica ================= */
// Sin archivos: ruido filtrado y golpes hechos con unos pocos tonos que se apagan. Se oye a partir del primer toque (antes, el navegador no deja) y se calla con el altavoz de la cabecera de la escena; esa elección vale para todas las prácticas.
// SNM.voz(clave, hacer): sonido continuo; hacer(c, salida) monta sus nodos y devuelve f(v), que lo ajusta. SNM.pon(clave, v): su nivel. SNM.golpe(tonos, o): tonos, [hercios, amplitud, segundos que dura]
const SNM=(()=>{let c=null,m=null,nb=null,ab=false,VO=.9;const V={},Q={};let mu=false;try{mu=localStorage.getItem('ifl:mudo')==='1'}catch(e){}
 const nivel=()=>{if(c&&m)m.gain.setTargetAtTime(mu||document.hidden?0:VO,c.currentTime,.05)};
 const abre=()=>{if(c===0||mu)return;if(!c){try{c=new (window.AudioContext||window.webkitAudioContext)()}catch(e){c=0;return}m=c.createGain();m.gain.value=0;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;m.connect(k);k.connect(c.destination);
   const n=Math.round(c.sampleRate*3.1);nb=c.createBuffer(1,n,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const f=2000;for(let i=0;i<f;i++){const u=i/f;d[i]=d[i]*u+d[n-f+i]*(1-u)} // el final empalma con el principio
   for(const k in V)Q[k]=V[k].hacer(c,m);for(const k in V)if(V[k].v!==undefined)Q[k](V[k].v)}
  if(c.state==='suspended')c.resume();ab=true;nivel()};
 for(const e of['pointerdown','keydown'])addEventListener(e,()=>abre(),{capture:true,passive:true});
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
  get t(){return c?c.currentTime:0},/* volumen de toda la práctica */set vol(v){VO=v;nivel()},get mudo(){return mu},calla(v){mu=!!v;try{localStorage.setItem('ifl:mudo',mu?'1':'0')}catch(e){}ui();if(mu)nivel();else abre()},ini(){const b=$('#sndBtn');if(b)b.onclick=()=>R.calla(!mu);ui()}};
 return R})();
// un plato que gira sobre sus rodamientos: un siseo leve y grave, con las bolas, que suben con la velocidad; v, de 0 a 1
const vozGiro=(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',540,.8,.55],['bandpass',1900,1.4,.20],['lowpass',150,.5,.50]]),l=c.createOscillator(),lg=c.createGain();l.type='triangle';l.frequency.value=2;lg.gain.value=0;l.connect(lg);lg.connect(N.g.gain);l.start();
 return v=>{const t=c.currentTime,g=.085*Math.pow(v,1.25);N.g.gain.setTargetAtTime(g,t,.06);lg.gain.setTargetAtTime(g*.30,t,.06);l.frequency.setTargetAtTime(1.5+16*v,t,.08);N.L[0].b.frequency.setTargetAtTime(330+430*v,t,.08);N.L[1].b.frequency.setTargetAtTime(1300+1500*v,t,.08)}};
