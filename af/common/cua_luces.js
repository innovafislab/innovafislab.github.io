/* ================= la luz de cada montaje, calculada de antemano (prácticas de Cuántica con partes) ================= */
// Al pasar de una parte a otra cambian unas cuantas piezas, y sus sombras no pueden llegar tarde: con todo quieto se calcula también la luz del otro montaje, y al cambiar se pone la suya en el acto (la misma idea que tfe_luces.js).
// LUCES.def(claves, cual, pon): claves(), los montajes que hay; cual(), el que está puesto; pon(k), deja a la vista lo que hay en el montaje k. LUCES.a(): el montaje ha cambiado. LUCES.para (si se pone): mientras devuelva true no se calcula nada, porque algo se está cambiando de sitio. Entre un paso del cálculo y el siguiente se dibuja la escena con el montaje que está puesto: por eso los sitios de las piezas se ponen al día antes de cada paso
const LUCES=(()=>{const M=new Map(),L={M,def(c,q,p){C=c;Q=q;P=p;if(HQ)sigue()}};let C=null,Q=null,P=null,job=null,tm=0,per=0;if(!HQ){L.a=()=>{P(Q());invalidate()};return L}
 const paso0=BAKE.step,pide0=BAKE.request,usa=()=>{uL.tVA.value=LM.a.v.texture;uL.tVB.value=LM.b.v.texture;uL.tPA.value=LM.a.p.texture;uL.tPB.value=LM.b.p.texture;uL.tTA.value=LM.a.t.texture;uL.tTB.value=LM.b.t.texture},
 otra=l=>{const o={};for(const k of['v','p','t']){const a=l[k];o[k]=new THREE.WebGLRenderTarget(a.width,a.height,{type:a.texture.type,format:a.texture.format,minFilter:a.texture.minFilter,magFilter:a.texture.magFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})}return o},
 tira=l=>{for(const k of['v','p','t'])l[k].dispose()},usada=l=>{for(const v of M.values())if(v===l)return true;return false},
 guarda=()=>{const k=Q();if(!M.has(k))M.set(k,LM.a);if(usada(LM.b)||LM.b===LM.a){LM.b=otra(LM.a);usa()}},
 aborta=()=>{clearTimeout(tm);if(job!==null){BAKE.busy=false;BAKE.per=per;job=null;uL.uMx.value=0}},
 sigue=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!C||document.hidden||L.para&&L.para()||BAKE.busy&&job===null||BAKE.want||uL.uMx.value>0||!BAKE.done){sigue();return}
   if(window.__draw!==false&&(mode||fly||job===null&&AFI.on&&!AFI.ok)){sigue();return} // nunca mientras se gira la vista
   if(job===null){guarda();const k=C().find(k=>!M.has(k));if(k===undefined)return;job=k;per=BAKE.per;BAKE.want=true;BAKE.at=0;BAKE.per=1;P(k);SC.updateMatrixWorld();paso0(performance.now());P(Q())}
   else{BAKE.per=window.__draw===false?36:2;P(job);SC.updateMatrixWorld();paso0(performance.now());P(Q());if(!BAKE.busy){M.set(job,LM.b);LM.b=otra(LM.a);uL.uMx.value=0;usa();BAKE.per=per;job=null}}
   sigue()},window.__draw===false?4:26)};
 BAKE.step=now=>job!==null?false:paso0(now);BAKE.request=w=>{aborta();for(const v of M.values())if(v!==LM.a&&v!==LM.b)tira(v);M.clear();pide0(w);if(C)sigue()};
 L.a=()=>{const l=M.get(Q());P(Q());if(!l){BAKE.request();return}aborta();LM.a=l;if(usada(LM.b))LM.b=otra(l);usa();uL.uMx.value=0;if(typeof FOCO!=='undefined')FOCO.calc();invalidate();sigue()};
 L.listo=()=>!!C&&C().every(k=>M.has(k));return L})();
