/* ================= ritmo ================= */
// Lo que cambia respecto a core.js. La resolución se elige una sola vez, al abrir, midiendo lo que tarda la tarjeta gráfica, y ya no cambia
const RIT={r:0,ti:-1e9,ok:false};
function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const p=window.devicePixelRatio||1,m=Math.min(p,COARSE?2.5:2,Math.sqrt((COARSE?1.9e6:2.8e6)/(w*h))),r=Math.max(Math.min(1,p),m*(RIT.r||1));if(R3.getPixelRatio()!==r)R3.setPixelRatio(r);R3.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix();invalidate()}
// la escena aparece cuando ya tiene su luz: así no se ve cambiar al abrir
if(HQ&&!navigator.webdriver){cv.style.opacity=0;const t0=performance.now(),f=()=>{if(BAKE.done&&!uL.uMx.value||performance.now()-t0>2600){cv.style.transition='opacity .28s';cv.style.opacity=1}else setTimeout(f,40)};setTimeout(f,40)}
function mideTarjeta(){if(RIT.ok)return;RIT.ok=true;if(navigator.webdriver)return;const b=new Uint8Array(4),f=()=>{const t=performance.now();drawView(CAM,null);GLX.readPixels(0,0,1,1,GLX.RGBA,GLX.UNSIGNED_BYTE,b);return performance.now()-t};f();const t=Math.min(f(),f(),f());RIT.t=t;if(t>24){RIT.r=Math.max(.66,Math.sqrt(20/t));size()}}
for(const k of['pointerdown','wheel','keydown','input','touchmove'])addEventListener(k,()=>{RIT.ti=performance.now()},{capture:true,passive:true});
ray.layers.enable(1);function pickList(){PICK.length=0;for(const b of BODIES)for(const q of b.casters)if(!q.userData.nop)PICK.push(q);SC.traverse(q=>{if(q.isMesh&&q.userData.pick)PICK.push(q)})}
// Cada fotograma: lo que se mueve solo, la sombra y la escena. Si paso(dt) devuelve 2, el tiempo sigue corriendo pero no hay nada nuevo que dibujar. El cálculo de la luz del ambiente solo avanza cuando no se está tocando nada, y sin volver a dibujar la escena hasta que termina
function loop(now){frame=0;if(document.hidden)return;const dt=RUN?cl((now-LT)/1000,0,.1):0,an=window.__frz?false:paso(dt,now);if(an&&an!==2)dirty=true;
 if(fly){const u=ease(Math.min(1,(now-fly.t0)/fly.dur));az=fly.a.az+(((fly.b.az-fly.a.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI)*u;el=fly.a.el+(fly.b.el-fly.a.el)*u;dist=fly.a.dist+(fly.b.dist-fly.a.dist)*u;TG.copy(fly.a.tg).lerp(fly.b.tg,u);if(u>=1)fly=null;dirty=true}
 const hl=HL.step(now);if(hl)dirty=true;const d=now-LT;if(BAKE.busy&&d<400)BAKE.per=d>30?Math.max(2,BAKE.per*.7):d<21?Math.min(30,BAKE.per*1.25):BAKE.per;
 const li=BAKE.step(now,!mode&&!fly&&now-RIT.ti>300&&(!an||!dirty||SOM.q>2));if(li===2)dirty=true;LT=now;RUN=!!an;
 if(dirty){dirty=false;if(window.__draw!==false){camSet();CAM.updateMatrixWorld();const n=SOM.n;R3.setClearColor(WIN?PAG:SC.background,1);if(WIN){reflejo();R3.clear()}else drawView(CAM,null);insDraw();SOM.q=SOM.n===n?(SOM.q||0)+1:0;if(BAKE.done&&!RIT.ok)mideTarjeta()}}
 if(an&&an!==2||hl||li===2)invalidate();else if((an||li===1||BAKE.busy)&&!frame)frame=requestAnimationFrame(loop);
 if(fly&&!frame)frame=requestAnimationFrame(loop)}
