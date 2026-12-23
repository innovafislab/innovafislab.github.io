/* ================= la vista: siempre nítida ================= */
// Aquí no hay profundidad de campo, ni mezcla de fotogramas, ni cambios de resolución: lo que se ve moviéndose es lo mismo que se ve quieto. (AFI y RF: nombres que usan otras partes del motor)
const AFI={on:false,ok:true,k:-1,w:false,sinT:true,reset(){},step(){return false},anda(){drawView(CAM,null)}},RF={v:0,hide:[]};
function enfoca(){}
// antes de dibujar la escena, la sombra se pone al día si algo se ha movido; si es algo grande, la luz del ambiente se rehará cuando no se esté tocando nada
function reflejo(){if(SOM.mira()===2&&BAKE.done&&!BAKE.sin)BAKE.request(520)}
// el fondo se pinta el último, solo donde no hay nada delante
FON.renderOrder=100;FON.material.depthTest=true;
// tornillos: de lejos, una cabeza lisa
{const q=lathe([[1,0],[1,.10],[.86,.38],[0,.46]],.0001,9);for(const k in G_TOR)G_TOR[k].lo=q.lo.clone()}
// Una vista de la escena, en el rectángulo q (px de la página, desde arriba a la izquierda; sin él, toda la escena): elige la malla de cada cuerpo, pone la sombra al día y dibuja. Primero, solo las distancias (capa 5: lo opaco que se ve, menos la mesa, que se dibuja la última); así, después, cada punto se calcula una sola vez y no también lo que queda tapado. mk: capas de lo opaco; wk: vidrio y líquidos, encima
const ZPR=new THREE.ShaderMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:.6,polygonOffsetUnits:2,vertexShader:'void main(){vec4 wq=modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*(viewMatrix*wq);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
function drawView(cam,q,mk=1,wk=64){const H=box.clientHeight,pr=R3.getPixelRatio(),hp=(q?q.h:H)*pr;if(cam===CAM&&!q)reflejo();if(q){const y=H-q.y-q.h;R3.setViewport(q.x,y,q.w,q.h);R3.setScissor(q.x,y,q.w,q.h)}
 cam.updateMatrixWorld();if(cam.isOrthographicCamera){const s=(cam.top-cam.bottom)/hp;lodea(cam.position,()=>s)}else{const k=2*Math.tan(cam.fov*Math.PI/360)/hp;lodea(cam.position,d=>k*d)}
 WET.u.uOr.value=cam.isOrthographicCamera?1:0;WET.u.uCm.value.setFromMatrixPosition(cam.matrixWorld);cam.getWorldDirection(WET.u.uVd.value);
 const L0=cam.layers.mask,bg=SC.background,ac=R3.autoClear,au=SC.autoUpdate;SC.background=null;SC.autoUpdate=false;if(ac)R3.clear();R3.autoClear=false;if(mk&1){cam.layers.mask=32;SC.overrideMaterial=ZPR;R3.render(SC,cam);SC.overrideMaterial=null}cam.layers.mask=mk;R3.render(SC,cam);
 if(WET.n){R3.getDrawingBufferSize(_db);const X=q?Math.floor(q.x*pr):0,Y=q?Math.floor((H-q.y-q.h)*pr):0,w=q?Math.floor(q.w*pr):_db.x,h=q?Math.floor(q.h*pr):_db.y;let T=q?WET.t2:WET.t1;
  if(!T||T.image.width!==w||T.image.height!==h){if(T)T.dispose();T=new THREE.DataTexture(null,w,h,THREE.RGBFormat);T.minFilter=T.magFilter=THREE.LinearFilter;T.generateMipmaps=false;T.needsUpdate=true;if(q)WET.t2=T;else WET.t1=T}
  _db.set(X,Y);R3.copyFramebufferToTexture(_db,T);WET.u.tBg.value=T;WET.u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);cam.layers.mask=wk;R3.render(SC,cam)}
 cam.layers.mask=L0;SC.background=bg;R3.autoClear=ac;SC.autoUpdate=au}
