/* ================= la luz de cada montaje, calculada de antemano ================= */
// Si en una práctica se cambia una pieza por otra, las sombras del montaje nuevo no pueden llegar tarde: con todo quieto se calcula también la luz de los demás montajes, y al cambiar se pone la suya en el acto.
// LUCES.def(claves, cual, pon): claves(), los montajes que hay; cual(), el que está puesto; pon(k), deja en la capa de lo que da sombra (1), y en su sitio, lo que hay en el montaje k. LUCES.a(): el montaje ha cambiado
const LUCES=(()=>{const M=new Map(),L={M,def(c,q,p){C=c;Q=q;P=p}};let C=null,Q=null,P=null,job=null,tm=0;if(!HQ||typeof IM==='undefined'){L.a=()=>BAKE.request();return L}
 const paso0=BAKE.step,pide0=BAKE.request,usa=()=>{uL.tVA.value=LM.a.v.texture;uL.tVB.value=LM.b.v.texture;uL.tPA.value=LM.a.p.texture;uL.tPB.value=LM.b.p.texture;uL.tTA.value=LM.a.t.texture;uL.tTB.value=LM.b.t.texture},
 otra=l=>{const o={};for(const k of['v','p','t']){const a=l[k],b=new THREE.WebGLRenderTarget(a.width,a.height,{type:a.texture.type,format:a.texture.format,minFilter:a.texture.minFilter,magFilter:a.texture.magFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});o[k]=b}return o},
 tira=l=>{for(const k of['v','p','t'])l[k].dispose()},usada=l=>{for(const v of M.values())if(v===l)return true;return false},
 // se guarda la luz recién calculada del montaje que está puesto y se deja sitio para la siguiente
 guarda=()=>{const k=Q();if(!M.has(k))M.set(k,LM.a);if(usada(LM.b)||LM.b===LM.a){LM.b=otra(LM.a);usa()}},
 aborta=()=>{clearTimeout(tm);if(job!==null){BAKE.busy=false;job=null;uL.uMx.value=0}},
 sigueJob=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!C||document.hidden||BAKE.busy&&job===null||BAKE.want||uL.uMx.value>0||!BAKE.done){sigueJob();return}
   if(!IM.fin&&window.__draw!==false||mode||fly){sigueJob();return}
   if(job===null){guarda();const k=C().find(k=>!M.has(k));if(k===undefined)return;job=k;BAKE.want=true;BAKE.at=0;P(k);paso0(performance.now());P(Q())}
   else{BAKE.per=2;P(job);paso0(performance.now());P(Q());if(!BAKE.busy){M.set(job,LM.b);LM.b=otra(LM.a);uL.uMx.value=0;usa();job=null}}
   sigueJob()},26)};
 BAKE.step=now=>job!==null?false:paso0(now);BAKE.request=w=>{aborta();for(const v of M.values())if(v!==LM.a&&v!==LM.b)tira(v);M.clear();pide0(w);if(C)sigueJob()};
 L.a=()=>{const l=M.get(Q());P(Q());if(!l){BAKE.request();return}aborta();LM.a=l;if(usada(LM.b))LM.b=otra(l);usa();uL.uMx.value=0;invalidate();sigueJob()};
 L.listo=()=>C&&C().every(k=>M.has(k));return L})();
