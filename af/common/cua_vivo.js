/* ================= el montaje, vivo: un golpe en la mesa ================= */
// Un toque en el tablero lo hace temblar: cada cosa que cuelga o está en voladizo lo nota con su propia frecuencia. GOL.y(f, z, a): desplazamiento (m) o giro (rad) de algo que oscila a f hercios, con amortiguamiento z y amplitud a
const GOL={t:9,k:0,y(f,z,a,p=0){return this.t>4?0:a*this.k*Math.exp(-z*this.t)*Math.sin(2*Math.PI*f*this.t+p)},
 da(k=1){this.t=0;this.k=k;for(const f of this.L)f(k);invalidate()},L:[],dy:0,
 paso(dt){if(this.t>4)return false;this.t+=dt;const y=this.y(13,16,.0011);TG.y+=y-this.dy;this.dy=y;if(this.t>4){TG.y-=this.dy;this.dy=0}return true}};
{let q=null;box.addEventListener('pointerdown',e=>{q=PTR.size>1||e.button?null:[e.clientX,e.clientY,e.timeStamp]});
 box.addEventListener('pointerup',e=>{if(!q||Math.hypot(e.clientX-q[0],e.clientY-q[1])>4||e.timeStamp-q[2]>350||WIN)return;q=null;if(pick(e))return;const r=ray.ray;if(r.direction.y>-1e-3)return;const t=-r.origin.y/r.direction.y,x=r.origin.x+r.direction.x*t,z=r.origin.z+r.direction.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1)GOL.da()})}
/* ================= de cerca, en una ventana estrecha ================= */
// En el móvil de pie, la vista de cerca de un aparato ancho lo dejaría cortado por los lados: se aleja lo justo para que quepa entero
zoomTo=(f=>function(key,tg,d,a,e){const as=box.clientWidth/Math.max(1,box.clientHeight),F=1.25/as,g=KEYS[key]&&KEYS[key].dbl;
 if(F>1&&g){const A=a??az,E=e??el,ce=Math.cos(E),n=V3(Math.sin(A)*ce,Math.sin(E),Math.cos(A)*ce),r=V3(Math.cos(A),0,-Math.sin(A)),t=Math.tan(CAM.fov*Math.PI/360)*as*.92,c=V3(),ve=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};let D=d;
  for(const m of PICK){const k=m.userData.k;if(!k||!KEYS[k]||KEYS[k].dbl!==g||m.userData.pick||!ve(m))continue;if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;for(let i=0;i<8;i++){c.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).sub(tg);D=Math.max(D,Math.abs(c.dot(r))/t+c.dot(n))}}
  d=Math.min(d*F,D)}return f(key,tg,d,a,e)})(zoomTo);
