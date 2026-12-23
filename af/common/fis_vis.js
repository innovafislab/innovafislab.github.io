/* ================= recuadro en perspectiva ================= */
// Como drawOrtho (motor/core.js), pero con una cámara de verdad: una segunda vista, de cerca, de una parte del montaje. ojo, tg: dónde está la cámara y a dónde mira; fov: su ángulo, en vertical (grados). Se amplía igual que los demás recuadros. o.antes, o.luego: lo que se enseña solo en esa vista
const PCAM=new THREE.PerspectiveCamera(20,1,.03,8);
function drawPers(q,ojo,tg,fov,o={}){if(q.w<20||q.h<14)return;{const i=INS.L.length,r=INS.P[i];if(HQ&&r&&r.w===q.w&&r.h===q.h&&(i+INS.n)%2){r.x=q.x;r.y=box.clientHeight-q.y-q.h;INS.L.push(r);AFI.pega(r);INS.f=true;return}}
 const zr=q.el&&q.el._rz,z=zr?zr.z:1,pr=R3.getPixelRatio(),W_=Math.floor(q.w*pr),H_=Math.floor(q.h*pr),ss=HQ&&!RUN&&pr<1.9&&W_*H_<2.4e5?2:1,bg=SC.background,vy=box.clientHeight-q.y-q.h,rk=uFT.uRk.value,la=LODV.a,lk=LODV.k;
 PCAM.fov=fov;PCAM.aspect=q.w/q.h;PCAM.position.copy(ojo);PCAM.lookAt(tg);if(z>1)PCAM.setViewOffset(q.w*z,q.h*z,q.w*z*(.5+zr.x)-q.w/2,q.h*z*(.5+zr.y)-q.h/2,q.w,q.h);else PCAM.clearViewOffset();PCAM.updateProjectionMatrix();PCAM.updateMatrixWorld();
 // el reflejo del tablero está hecho para la vista grande: aquí no vale
 uFT.uRk.value=0;LODV.a=2*Math.tan(fov*Math.PI/360)/(z*H_*ss);LODV.k=1.6;q.sala='p'+INS.L.length;if(o.antes)o.antes();
 if(HQ){const r={t:drawView(PCAM,q,o.mk??1,o.wk??64,false,ss),x:q.x,y:vy,w:q.w,h:q.h};INS.L.push(r);AFI.pega(r)}
 else{R3.setScissorTest(true);R3.setViewport(q.x,vy,q.w,q.h);R3.setScissor(q.x,vy,q.w,q.h);R3.clear();const ac=R3.autoClear;R3.autoClear=false;drawView(PCAM,q,o.mk??1,o.wk??64);R3.autoClear=ac;R3.setScissorTest(false);R3.setViewport(0,0,box.clientWidth,box.clientHeight)}
 if(o.luego)o.luego();uFT.uRk.value=rk;LODV.a=la;LODV.k=lk;SC.background=bg}
