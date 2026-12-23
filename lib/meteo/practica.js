/* Navegación, mandos, guía y cuaderno de las prácticas de Meteorología.
 * Sin conexión a servicios de cálculo. Los datos se mantienen en esta pestaña. */
(() => {
  'use strict';
  const {by,tr,en,esc,fmt} = MetData;
  const mobile = matchMedia('(max-width:860px),(max-height:570px),(orientation:portrait)');
  const paths = {
    back:'M20 12H4m7-7-7 7 7 7',
    home:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M8 12h8m-4-4v8',
    guide:'M12 20C8 17 4 17 2 17V4c4 0 7 1 10 3 3-2 6-3 10-3v13c-2 0-6 0-10 3V7',
    book:'M3 4H21V20H3ZM3 9H21M3 14.5H21M9 10V20M15 10V20',
    reset:'M4 10a8 8 0 1 1 1.7 7M4 4v6h6',
    zoom:'M16.5 16.5 22 22M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0ZM7 10.5h7M10.5 7v7',
    message:'M3 4h18v13H10l-5 4v-4H3zM7 10.5h.2M12 10.5h.2M17 10.5h.2',
    save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    x:'M5 5 19 19M5 19 19 5',
    play:'M6 4 19 12 6 20z',
    pause:'M8 4v16M16 4v16',
    lamp:'M9 18c0-3-4-5-4-9a7 7 0 1 1 14 0c0 4-4 6-4 9H9Zm1 3h4',
    tune:'M4 6h6m4 0h6M4 12h11m4 0h1M4 18h1m4 0h11M10 4v4M15 10v4M9 16v4',
    add:'M5 12h14M12 5v14'
  };
  function icon(name,size=17,css='') {
    return '<svg class="'+css+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  }
  function btn(id,label,cls='',img='',title='') {
    return '<button type="button" class="'+cls+'" id="'+id+'"'+(title?' title="'+esc(title)+'" aria-label="'+esc(title)+'"':'')+'>'+(img?icon(img,16,'opt-icon'):'')+label+'</button>';
  }
  function check(id,label,on=false) {
    return '<label class="check"><input type="checkbox" id="'+id+'" '+(on?'checked':'')+'>'+label+'</label>';
  }
  function select(id,title,items,initial) {
    return '<select aria-label="'+esc(title)+'" id="'+id+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'"'+(String(v)===String(initial)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>';
  }
  function slider(id,label,min,max,step,v,unit='',digits=0,steppers=true) {
    const input='<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" id="'+id+'" data-unit="'+esc(unit)+'" data-places="'+digits+'">';
    const adjust=d=>'<button data-adjust="'+id+'" data-dir="'+d+'" type="button" aria-label="'+esc((d>0?tr('Aumentar ','Increase '):tr('Reducir ','Decrease '))+label.replace(/<[^>]+>/g,''))+'">'+(d>0?'+':'−')+'</button>';
    return '<div class="slider"><label for="'+id+'">'+label+'</label>'+(steppers?'<div class="stepper">'+adjust(-1)+input+adjust(1)+'</div>':input)+'<output for="'+id+'" id="'+id+'V"></output></div>';
  }
  const eq=(tex,txt='')=>'<div class="formula" data-tex="'+esc(tex)+'">'+(txt||esc(tex))+'</div>';
  // En las pantallas con la guía plegada, KaTeX se descarga al abrir
  // la guía o un cuaderno con fórmulas. Se usa la copia común del sitio.
  let requestingMath=false;
  function math(root=document) {
    const pending=root.querySelectorAll('.formula[data-tex]');
    if(!pending.length)return;
    if(!window.katex){
      if(requestingMath||![...pending].some(e=>e.getClientRects().length))return;
      requestingMath=true;
      const script=document.createElement('script');
      script.onload=()=>{requestingMath=false;if(window.katex)math()};
      script.onerror=()=>{requestingMath=false};
      script.src='lib/katex/0.16.9/katex.min.js';script.fetchPriority='low';
      document.head.appendChild(script);return;
    }
    for(const node of pending){
      katex.render(node.dataset.tex,node,{displayMode:true,throwOnError:false,trust:false});
      node.removeAttribute('data-tex');
    }
  }
  function syncSlider(el) {
    if(typeof el==='string')el=by(el);
    if(!el?.dataset.places)return;
    const s=fmt(+el.value,+el.dataset.places)+(el.dataset.unit||'');
    by(el.id+'V').textContent=s;
    el.setAttribute('aria-valuetext',s);
  }
  function setup(root=document) {
    for(const r of root.querySelectorAll('input[type=range][data-places]')){
      syncSlider(r);
      const el=by(r.id+'V');
      el.style.minWidth=(Math.max(r.max.length, r.min.length,fmt(+r.max,+r.dataset.places).length)+r.dataset.unit.length)*.92+'ch';
    }
    math(root);
  }
  document.addEventListener('input',e=>syncSlider(e.target),true);
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-adjust]');
    if(!b)return;
    const el=by(b.dataset.adjust);
    if(!el||el.disabled)return;
    const old=el.value;
    +b.dataset.dir>0?el.stepUp():el.stepDown();
    if(old!==el.value){
      el.dispatchEvent(new Event('input',{bubbles:true}));
      el.dispatchEvent(new Event('change',{bubbles:true}));
    }
  });
  function dialog(id,title,inner) {
    const el=document.createElement('dialog');
    el.id=id;el.setAttribute('aria-labelledby',id+'-title');
    el.innerHTML='<header class="bar"><h2 id="'+id+'-title">'+title+'</h2>'+btn(id+'-close',tr('Cerrar','Close'),'','x')+'</header><div class="dialog-inner">'+inner+'</div>';
    document.body.append(el);
    by(id+'-close').onclick=()=>el.close();
    setup(el);
    return el;
  }
  function page(options) {
    const {name,heading,guide,tools='',panel='',reading='',views=[],sheet,book='',bookActions=''}=options;
    const title=heading||name;
    document.title=title+' · INNOVA-FIS-LAB';
    const feedback='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=6sSEXw03nkuDDHVvi_G1H7N6FL5UzotOnymiv5m_m_ZUMVUzWjZKTThFUlRZTUtZRVNSVU9CVjE5Si4u&r452649a0eda44d5e95ced692b5b9aabf='+encodeURIComponent('"'+name+'"')+'&r4772696e3e1b4ba7b88604be5c5fc57b='+encodeURIComponent('"Meteorología y Clima"');
    const viz=tr('Acercar','Zoom in'), opinion=tr('Danos tu opinión','Give feedback'),back=tr('Volver a Meteorología y Clima','Back to Meteorology and Climate');
    const guideTitle=tr('Guía','Guide');
    const icons=views.length?'<label class="tool view-picker">'+icon('zoom',15)+viz+select('view',viz,[['',viz],...views],'')+'</label>':'';
    document.body.insertAdjacentHTML('beforeend',
      '<header class="bar"><a class="act" href="laboratorios.html#meteo" title="'+back+'" aria-label="'+back+'">'+icon('back',23)+'</a><h1>'+esc(title)+'</h1>'+
      '<a class="act feedback" target="_blank" rel="noopener" href="'+esc(feedback)+'" aria-label="'+opinion+'">'+icon('message',20)+'<span>'+opinion+'</span></a>'+
      btn('dataBtn',tr('Datos','Data')+'<span id="number"></span>','','book')+btn('guideBtn',guideTitle,'','guide')+'</header>'+
      '<main class="work"><section id="desk"><div class="lab" id="laboratory"><canvas id="scene" class="scene" role="img" tabindex="0" aria-label="'+esc(options.alt||title)+'"></canvas>'+
      '<div class="toolbar" id="toolbar">'+btn('home',tr('Vista inicial','Reset view'),'','home')+icons+tools+btn('restore','','square','reset',tr('Reiniciar la práctica','Reset experiment'))+'</div>'+
      '<div class="reading" id="reading">'+reading+'</div><div class="msg" role="status" id="message"></div></div>'+
      '<div id="panel" class="controls">'+panel+'</div></section>'+
      '<aside id="guide" aria-label="'+guideTitle+'"><div id="closeGuide"><strong>'+guideTitle+'</strong>'+btn('backGuide',tr('Volver al montaje','Back to lab'),'','x')+'</div>'+
      guide+'<div class="guide-actions">'+(sheet?'<a href="fichas/'+sheet+'.docx" download>'+tr('Descargar ficha','Download worksheet')+'</a>':'')+
      btn('lang',en?'Español':'English','end')+btn('theme',document.documentElement.classList.contains('dk')?tr('Modo claro','Light mode'):tr('Modo oscuro','Dark mode'))+'</div>'+
      '<footer>INNOVA-FIS-LAB · Universidad Rey Juan Carlos<br><a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a></footer></aside></main>'+
      '<dialog id="book" aria-labelledby="book-title"><header class="bar"><h2 id="book-title">'+(options.bookTitle||tr('Cuaderno de laboratorio','Lab notebook'))+'</h2>'+bookActions+
      btn('backBook',tr('Volver','Back'),'primary','x')+'</header><div id="book-body">'+book+'</div></dialog>');
    const body=document.body, side=by('guide'), bookNode=by('book');
    const api={mobile,scene:by('scene'),side,book:bookNode,open:openBook,close:()=>bookNode.close(),msg,
      count:n=>{by('number').textContent=n?String(n):''},guide:toggle,
      onBook:null,onClose:null,onReset:null,onHome:null,onView:null,beforeChange:null};
    const confirmPane=dialog('ask',tr('Reiniciar la práctica','Reset experiment'),
      '<p id="reason"></p><div class="row even">'+btn('cancel',tr('Cancelar','Cancel'))+btn('accept',tr('Reiniciar','Reset'),'primary')+'</div>');
    api.confirm=(reason,fn,label=tr('Reiniciar','Reset'),heading=tr('Reiniciar la práctica','Reset experiment'))=>{
      by('ask-title').textContent=heading;by('reason').textContent=reason;by('accept').textContent=label;
      by('cancel').onclick=()=>confirmPane.close();
      by('accept').onclick=()=>{confirmPane.close();fn()};
      confirmPane.showModal();by('cancel').focus();
    };
    let clock,wideOpen=true;
    function msg(s,ms=3800) {
      const node=by('message');
      node.textContent=s;clearTimeout(clock);
      if(ms)clock=setTimeout(()=>node.textContent='',ms);
    }
    function openBook(){
      if(!bookNode.open)bookNode.showModal();
      api.onBook?.();math(bookNode);
    }
    function toggle(open) {
      if(!mobile.matches)wideOpen=open;
      body.classList.toggle('guide-on',mobile.matches&&open);
      body.classList.toggle('closed',!mobile.matches&&!open);
      by('guideBtn').setAttribute('aria-expanded',String(open));
      by('guideBtn').innerHTML=icon('guide',16)+'<span>'+(!mobile.matches&&open?tr('Ocultar guía','Hide guide'):guideTitle)+'</span>';
      const modal=mobile.matches&&open;
      by('desk').inert=modal;document.querySelector('body>.bar').inert=modal;
      if(open)math(side);
      if(modal)by('backGuide').focus();
    }
    by('guideBtn').onclick=()=>toggle(by('guideBtn').getAttribute('aria-expanded')!=='true');
    by('backGuide').onclick=()=>{toggle(false);by('guideBtn').focus()};
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&body.classList.contains('guide-on'))by('backGuide').click();
    });
    const align=()=>toggle(!mobile.matches&&wideOpen);
    mobile.addEventListener('change',align);align();
    by('dataBtn').onclick=openBook;by('backBook').onclick=api.close;
    bookNode.addEventListener('close',()=>api.onClose?.());
    by('restore').onclick=()=>api.onReset?.();
    by('home').onclick=()=>api.onHome?.();
    if(views.length)by('view').onchange=e=>{const key=e.target.value;e.target.selectedIndex=0;if(key)api.onView?.(key)};
    function change(key,value){
      const apply=()=>{try{localStorage.setItem(key,value)}catch{}location.reload()};
      api.beforeChange?api.beforeChange(apply):apply();
    }
    by('theme').onclick=()=>change('theme',document.documentElement.classList.contains('dk')?'light':'dark');
    by('lang').onclick=()=>change('lang',en?'es':'en');
    setup();
    return api;
  }
  window.MetUI={page,icon,btn,check,select,slider,dialog,syncSlider,setup,eq,math,mobile};
})();
