/* ================= las llaves del agua, que se giran con la mano ================= */
// Una llave que se ve a través del vidrio de un depósito, o justo al lado, también se coge (junto, motor/core.js)
junto=(f=>function(e,h){return f(e,h&&h.object.userData.vid?null:h)})(junto);
// El profesor, 31 dic 2026: «lo normal es apretar con el ratón y girarla con el ratón. […] las dos posibilidades estarían bien […]. Cuando la intento girar hacia un lado, con el ratón me gira hacia el otro. […] Tanto con el ratón como con el dedo. Que funcione bien, que sea intuitivo, que sea fácil de usar»
// agarra(o): el grab de una llave, en KEYS. El sitio por el que se coge va detrás del puntero, como con la mano; si se coge por el centro, es como cogerla por arriba, y en una palanca, por la punta. Llevando el puntero lejos se gira igual, y no hace falta dar la vuelta con precisión
// k, su clave en KEYS; c(), el centro del giro; n(), el eje, hacia fuera; R, por dónde se coge (m, desde el centro); g() y s(t), el ángulo (rad), que crece en contra de las agujas del reloj mirando desde la punta del eje, como al abrir un grifo; a0 y a1, sus topes; d(), en una palanca, hacia dónde apunta; tap, lo que hace un toque sin mover, que también vale un poco al lado; fin(), al soltarla
const agarra=o=>(h,e)=>{const c=o.c(),n=o.n().normalize(),ej=i=>V3().setFromMatrixColumn(CAM.matrixWorld,i),ex=ej(0),ey=ej(1),px=2*CAM.position.distanceTo(c)*Math.tan(CAM.fov*Math.PI/360)/Math.max(1,box.clientHeight),R=Math.max(o.R,16*px),
  // de frente: el puntero se lleva al plano del giro. De canto: cuenta lo que avanza hacia donde va lo que se ha cogido
  fre=Math.abs(n.dot(ej(2)))>.28,Y=ey.clone().addScaledVector(n,-ey.dot(n)).normalize(),X=Y.clone().cross(n),en=()=>{const q=planePt(n,c);return q&&(q.sub(c),[q.dot(X),q.dot(Y)])},p0=h.point.clone().sub(c),x0=e.clientX,y0=e.clientY;
 let t=o.g(),a=fre?en():null,mv=false,xa=x0,ya=y0;const cen=!!a&&Math.hypot(...a)<.42*R;
 return {move(q){const x1=q.clientX,y1=q.clientY,b=fre?en():null;if(!mv){if(Math.hypot(x1-x0,y1-y0)<=4)return;mv=true}let w=0;
   if(fre){if(!b)return;if(!a){a=b;return}const dx=b[0]-a[0],dy=b[1]-a[1];let x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;a=b;if(cen){const d=o.d&&o.d();x=d?d.dot(X)*R:0;y=d?d.dot(Y)*R:R}const r=Math.hypot(x,y);if(r<1e-6)return;w=(x*dy-y*dx)/r/cl(r,.6*R,1.6*R)}
   else{const J=n.clone().cross(o.d?o.d().multiplyScalar(R):p0),u=J.dot(ex)/px,v=J.dot(ey)/px;w=((x1-xa)*u-(y1-ya)*v)/Math.max(u*u+v*v,.25*R*R/px/px);xa=x1;ya=y1}
   t=cl(t+w,o.a0,o.a1);o.s(t);const z=o.g();if(Math.abs(z-t)>.06)t=z}, // si la llave no obedece (el depósito está lleno), se sigue desde donde está. Al soltarla: dos giros cortos seguidos no son un doble toque, que acercaría la vista
  end(){if(mv){const z=DCL[DCL.length-1];if(z)z[0]=false;if(o.fin)o.fin()}else if(o.tap&&!PTR.size&&down&&down.k!==o.k&&!(down.k&&KEYS[down.k]&&KEYS[down.k].tap))o.tap()}}};
