/* Elección del motor gráfico de los laboratorios de Meteorología.
 * El ajuste se limita a la URL de la práctica actual. */
(() => {
  'use strict';
  const requested=new URL(location.href).searchParams.get('motor');
  const preference=['webgl','cpu'].includes(requested)?requested:'auto';
  function nativeSoftware(gl){
    // Solo se comprueba si el controlador se declara de software. No se
    // almacena ni se transmite ningún identificador del equipo.
    try{
      const info=gl.getExtension('WEBGL_debug_renderer_info');
      const kind=gl.getParameter(info?.UNMASKED_RENDERER_WEBGL||gl.RENDERER);
      return /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render driver/i.test(kind)
    }catch{return false}
  }
  function changeRenderer(kind){
    const target=new URL(location.href);
    if(kind==='auto')target.searchParams.delete('motor');
    else target.searchParams.set('motor',kind);
    location.replace(target.href);
  }
  function menu(software,save){
    const before=document.querySelector('#guide .guide-actions,#side p.note:last-child');
    if(!before)return;
    const en=document.documentElement.lang==='en',tr=(es,uk)=>en?uk:es;
    const row=document.createElement('div'),menu=document.createElement('select'),apply=document.createElement('button');
    row.className='note';row.id='render-options';
    const title=document.createElement('label');
    title.htmlFor='render-mode';title.textContent=tr('Gráficos 3D','3D graphics');
    menu.id=title.htmlFor;
    const auto=tr('Automático','Auto')+(preference==='auto'?' · '+(software?tr('ligero','light'):'WebGL'):'');
    for(const [key,name] of [['auto',auto],['webgl',tr('Detalle · WebGL','Detail · WebGL')],['cpu',tr('Ligero · CPU','Light · CPU')]]){
      const op=document.createElement('option');
      op.value=key;op.textContent=name;op.selected=preference===key;menu.append(op);
    }
    const current=menu.value,format='font:inherit;color:inherit;padding:.27em .42em;border:1px solid var(--line);border-radius:6px;background:var(--bg);max-width:100%';
    menu.style.cssText=format+';flex:1 1 124px;min-width:110px';
    apply.type='button';apply.textContent=tr('Aplicar','Apply');apply.disabled=true;
    apply.style.cssText=format+';cursor:pointer;opacity:.55';
    menu.onchange=()=>{apply.disabled=menu.value===current;apply.style.opacity=apply.disabled?'.55':'1'};
    apply.onclick=()=>save(()=>changeRenderer(menu.value));
    row.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 7px;font-size:13px';
    const hint=document.createElement('div');
    hint.textContent=tr('El modo ligero funciona sin aceleración gráfica. Al aplicar se recarga la práctica.',
      'Light mode works without graphics acceleration. Applying the change reloads this lab.');
    hint.style.cssText='width:100%;font-size:12px;line-height:1.4';
    row.append(title,menu,apply,hint);before.before(row);
  }
  function light(gl){
    return preference==='cpu'||(preference==='auto'&&nativeSoftware(gl));
  }
  window.MetGraphics={preference,light,menu,changeRenderer};
})();
