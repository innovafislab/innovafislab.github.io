/* ================= el montaje, vivo: un golpe en la mesa y los cambios de pieza ================= */
// Un toque en el tablero lo hace temblar: cada cosa que cuelga, vibra o flota lo nota con su propia frecuencia. GOL.y(f, z, a): desplazamiento (m) de algo que oscila a f hercios, con amortiguamiento z y amplitud a
const GOL={t:9,k:0,y(f,z,a,p=0){return this.t>4?0:a*this.k*Math.exp(-z*this.t)*Math.sin(2*Math.PI*f*this.t+p)},
 da(k=1){this.t=0;this.k=k;for(const f of this.L)f(k);sigue()},L:[],dy:0,
 paso(dt){if(this.t>4)return false;this.t+=dt;const y=this.t>.42?0:this.y(13,16,.0011);TG.y+=y-this.dy;this.dy=y;return this.t<.42}}; // devuelve true mientras tiembla la vista; lo que cuelga sigue algo más (GOL.t < 4)
{let q=null;box.addEventListener('pointerdown',e=>{q=PTR.size>1||e.button?null:[e.clientX,e.clientY,e.timeStamp]});
 box.addEventListener('pointerup',e=>{if(!q||Math.hypot(e.clientX-q[0],e.clientY-q[1])>4||e.timeStamp-q[2]>350||WIN)return;q=null;if(pick(e))return;const r=ray.ray;if(r.direction.y>-1e-3)return;const t=-r.origin.y/r.direction.y,x=r.origin.x+r.direction.x*t,z=r.origin.z+r.direction.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1)GOL.da()})}
// Cambio de una pieza por otra: la imagen anterior se funde con la nueva
const fundido=(()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.style.cssText='position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:none;opacity:0;border-radius:11px;z-index:0';c.setAttribute('aria-hidden','true');let t=0;
 return f=>{if(!c.parentNode)cv.after(c);if(window.__draw!==false&&!document.hidden&&cv.width>8){camSet();CAM.updateMatrixWorld();drawView(CAM,null);c.width=cv.width;c.height=cv.height;x.drawImage(cv,0,0);c.style.transition='none';c.style.opacity=1;clearTimeout(t);requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition='opacity .55s ease';c.style.opacity=0}));t=setTimeout(()=>{c.width=c.height=1},900)}f();invalidate()}})();
