/* Práctica de calorimetría. Los mandos físicos y los del panel actúan
 * sobre la misma medida. El cuaderno registra solo lecturas ya realizadas. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,pm,esc,plot,chart,residuals,csv,table,summary,colors}=MetData;
  const {btn,check,select,slider,dialog,eq,icon,syncSlider}=MetUI;
  const H=MetHeat;
  const names={ice:tr('Hielo','Ice'),fusion:tr('Fusión','Melting'),water:tr('Agua','Water'),
    vaporization:tr('Vaporización','Vaporisation'),vapor:tr('Vapor','Steam')};
  const description={ice:tr('Calentamiento del hielo','Heating ice'),fusion:tr('Fusión del hielo','Melting ice'),
    water:tr('Calentamiento del agua','Heating water'),vaporization:tr('Vaporización','Vaporisation'),vapor:tr('Calentamiento del vapor','Heating steam')};
  const tools=btn('cut',tr('Interior','Interior'))+btn('configBtn',tr('Ajustes','Settings'),'','tune');
  const reading=`<small id="phase"></small><div class="temp"><b id="temp"></b><span id="time" class="time"></span></div>
    <canvas id="spark" class="spark" width="374" height="132" aria-hidden="true"></canvas><small id="energy"></small>`;
  const panel=`<div class="row spread"><strong id="stage"></strong><button id="powerHint" aria-haspopup="dialog" title="${tr('Revisar polímetros','Check meters')}"></button></div>
    <p id="hint"></p><div id="progress"><i id="prog"></i></div>
    <div id="massRow">${slider('load',tr('Hielo','Ice'),50,130,10,100,' g')}</div>
    <div id="speedRow">${slider('speed',tr('Velocidad','Speed'),1,200,1,30,'×')}</div>
    <div class="row even" id="sampleRow">${btn('measure',tr('Agitar y anotar','Stir and log'))}${btn('step',tr('Siguiente','Next'))}</div>
    <div class="row even">${btn('play','','primary') }${btn('complete',tr('Ver toda la práctica','Full run'))}</div>`;
  const views=[
    ['balance',tr('Balanza','Scale')],['jar',tr('Calorímetro','Calorimeter')],['coil',tr('Resistencia y muestra','Coil and sample')],
    ['therm',tr('Leer termómetro','Read thermometer')],['supply',tr('Fuente','Power supply')],
    ['amps',tr('Amperímetro','Ammeter')],['volts',tr('Voltímetro','Voltmeter')],['clock',tr('Cronómetro','Stopwatch')],['top',tr('Planta y cableado','Top view and leads')]];
  const title='Calor latente y calor específico';


  const guide=tr(
    `<h2>¿Adónde va la energía cuando el termómetro deja de subir?</h2>
    <p>Calienta una masa conocida de hielo picado. El cambio de temperatura te dará el calor específico. La duración de la meseta te permitirá medir el calor latente de fusión.</p>
    <h2>1. Pesa el hielo</h2>
    <p>Tara el recipiente vacío sobre la balanza. Pesa unos 100 g e introduce el hielo en el calorímetro. La tapa sitúa la resistencia, el termómetro de alcohol y la varilla de vidrio. Pulsa «Interior» para ver la muestra a través del aislante.</p>
    <h2>2. Comprueba el circuito</h2>
    <p>Sigue los cables con «Acercar». El amperímetro está en serie. El voltímetro está en paralelo con la resistencia. Toca un selector o el botón de los polímetros para revisar las escalas antes de encender. Las clavijas de la fuente están en las tomas de corriente alterna. Lee los valores eficaces de tensión e intensidad.</p>`,
    `<h2>Where does the energy go when the temperature stops rising?</h2>
    <p>Heat a known mass of crushed ice. Use the change of temperature to measure specific heat and the duration of the plateau to measure the latent heat of fusion.</p>
    <h2>1. Weigh the ice</h2>
    <p>Tare the empty cup. Weigh about 100 g and transfer it to the calorimeter. The lid holds the heater, spirit thermometer and glass stirring rod. Use “Interior” to see through the insulation.</p>
    <h2>2. Check the circuit</h2>
    <p>Use “Zoom in” to follow the leads. The ammeter is wired in series. The voltmeter is in parallel across the heater. Tap a dial or the meters button to check ranges before switching on the supply. The plugs are on the AC terminals. Read the RMS voltage and current.</p>`)+
    eq(String.raw`P=VI,\quad \varepsilon_P=\sqrt{(I\varepsilon_V)^2+(V\varepsilon_I)^2}`,'P = VI')+
    tr(`<h2>3. Calienta y mide</h2>
    <p>«Encender y medir» pone en marcha la fuente y el cronómetro a la vez. Pulsa START en el cronómetro para pausar o reanudar el ensayo. Toca la varilla para agitar antes de leer. Acorta el intervalo al final de la fusión y sigue hasta aproximarte a la temperatura ambiente.</p>
    <p>En «Ajustes» puedes cambiar las condiciones, la cadencia y las incertidumbres. La toma automática incluye la agitación. En manual el reloj espera a que agites y anotes en cada parada. «Siguiente» avanza hasta la próxima lectura.</p>
    <h2>4. Interpreta la curva</h2>
    <p>Al terminar se desconecta la fuente y ambos polímetros vuelven a cero. Las lecturas del ensayo quedan en «Datos».</p>
    <p>En «Datos», identifica la meseta de fusión. Se toma la duración entre los cortes de las rectas contiguas con 0 °C. Si no se puede estimar un corte, se usa el punto medio entre las lecturas que lo acotan.</p>`,
    `<h2>3. Heat and measure</h2>
    <p>“Power on” starts the heater and stopwatch together. Press START on the stopwatch to pause or resume the run. Tap the glass rod to stir before taking a reading. Reduce the interval near the end of melting and continue until the water approaches room temperature.</p>
    <p>“Settings” controls the conditions, sampling rate and uncertainties. Automatic recording includes stirring. In manual mode the clock waits for you to stir and record at each stop. “Next” jumps to the following reading.</p>
    <h2>4. Interpret the curve</h2>
    <p>At the end the supply switches off and both meters return to zero. The readings from the run are saved in “Data”.</p>
    <p>Open “Data” and identify the melting plateau. Its duration is estimated from the intersections of the adjacent fits with 0 °C. When a fit is unavailable, the midpoint between the bounding readings is used.</p>`)+
    eq(String.raw`L_\mathrm f=\frac{P\,\Delta t_\mathrm{fus}}{m}`,'L = P Δt / m')+
    tr(`<p>Al comenzar el tramo líquido, pon el origen de tiempo y temperatura en su primera lectura. Ajusta ΔT = at′ + b. Revisa los residuos antes de elegir el intervalo.</p>`,
      `<p>Use the first liquid reading as the new time and temperature origin. Fit ΔT = at′ + b. Inspect the residuals before choosing your interval.</p>`)+
    eq(String.raw`c=\frac{P}{m\,a}`,'c = P/(ma)')+
    eq(String.raw`\frac{\varepsilon_c}c=\sqrt{\left(\frac{\varepsilon_P}P\right)^2+\left(\frac{\varepsilon_m}m\right)^2+\left(\frac{\varepsilon_a}a\right)^2}`,'εc / c')+
    tr(`<p>Para el calor latente, cambia εa/a por εΔt/Δt en la misma expresión.</p>
    <h2>Modelo y límites</h2>
    <p>La simulación parte de una mezcla uniforme a 1 atm. El recipiente reproduce el aspecto de dos vasos con fieltro. El cálculo usa el modelo térmico de vaso Dewar de la ficha.</p>
    <p>Compara el caso ideal con «Intercambio térmico». En este último, el vaso absorbe 60 J/K y el ambiente a 22 °C intercambia calor con una conductancia de 0,08 W/K. Las fórmulas experimentales siguen usando VI. ¿Cómo afecta esto a tus resultados?</p>
    <p class="warning">El banco virtual usa una resistencia aislada. En el laboratorio real sigue las indicaciones del profesor. No conectes en seco una bobina destinada a calentar líquidos.</p>
    <p class="note">Fuera de las condiciones del banco se muestra una curva teórica. La vaporización y el calentamiento del vapor suponen una masa de agua conservada a presión constante. No se simula el calentamiento de un recipiente cerrado.</p>`,
    `<p>For latent heat, replace εa/a with εΔt/Δt in the same expression.</p>
    <h2>Model and limits</h2>
    <p>The simulation assumes a uniform sample at 1 atm. The vessel resembles two beakers insulated with felt. Its energy balance follows the Dewar model in the worksheet.</p>
    <p>Compare the ideal case with “Heat exchange”. In the latter the vessel absorbs 60 J/K and exchanges heat with a 22 °C room at 0.08 W/K. The experimental formulae still use VI. How does this affect your results?</p>
    <p class="warning">The virtual bench uses an insulated heater. In a real lab follow your instructor’s directions. Do not energise an immersion heater when dry.</p>
    <p class="note">Beyond the limits of the bench a theoretical plot is shown. Vaporisation and steam heating assume a fixed mass at constant pressure. The simulation does not heat a sealed container.</p>`);


  const book=`<section class="panel"><div class="row spread"><h2>${tr('Balance de energía','Energy balance')}</h2>
      <span class="note" id="bookDesc"></span></div><div id="constants"></div></section>
    <div class="book-grid">
      <section class="panel"><h2>${tr('Curva de calentamiento','Heating curve')}</h2>
        <div id="curve"></div><p class="note" id="duration"></p><div id="intervals"></div></section>
      <section class="panel" id="results"></section>
    </div>
    <section class="panel">
      <div class="row spread"><h2>${tr('Tramos de calentamiento','Heating stages')}</h2><div class="row" id="sets"></div></div>
      <p class="note" id="fit-note"></p><div id="clip"></div>
      <div class="book-grid"><div id="linear"></div><div id="residuals"></div></div>
      <div id="fit-result"></div>
    </section>
    <section class="panel">
      <div class="row spread"><h2>${tr('Tabla de medidas','Readings')}</h2>
        <div id="calPager" class="row">${btn('prev',tr('Anterior','Previous'))}<span id="paging"></span>${btn('next',tr('Siguiente','Next'))}</div></div>
      <div id="readings"></div>
    </section>`;
  const ui=MetUI.page({name:title,heading:tr(title,'Latent heat and specific heat'),guide,panel,reading,book,tools,views,
    bookActions:btn('csv','CSV','','save'),sheet:'calor-latente',
    alt:tr('Calorímetro, balanza, fuente de tensión, amperímetro, voltímetro y cronómetro',
      'Calorimeter, scales, power supply, ammeter, voltmeter and stopwatch')});
  by('laboratory').insertAdjacentHTML('beforeend',`<section id="theory" hidden>
    <h3>${tr('Curva teórica a presión constante','Theoretical curve at constant pressure')}</h3>
    <div id="ideal"></div><p id="reasonTheory" class="note"></p></section>`);
  const control=[
    ['volt',tr('Tensión','Voltage'),4,20,.5,' V',1],['res',tr('Resistencia','Resistance'),1,8,.1,' Ω',1],
    ['mass',tr('Masa de hielo','Ice mass'),50,300,10,' g',0],['t0',tr('T inicial','Initial T'),-20,0,1,' °C',0],
    ['maxT',tr('T final','Final T'),5,120,5,' °C',0],['dtm',tr('Cada','Interval'),5,60,5,' s',0],
    ['errV',tr('Voltímetro','Voltmeter'),.01,.1,.01,' V',2],
    ['errI',tr('Amperímetro','Ammeter'),.01,.1,.01,' A',2],
    ['errT',tr('Termómetro','Thermometer'),.1,1,.1,' °C',1],
    ['errM',tr('Balanza','Scales'),.01,1,.01,' g',2],
    ['errTime',tr('Cronómetro','Stopwatch'),.01,1,.01,' s',2]
  ];
  const checks=[
    ['auto',tr('Agitar y registrar automáticamente','Stir and log automatically')],
    ['fine',tr('Medir más a menudo al final de la fusión','Sample more often near the end of melting')],
    ['real',tr('Intercambio térmico con el vaso y el ambiente','Heat exchange with the vessel and surroundings')]
  ];
  const settings=control.map(([key,label,min,max,s,u,d])=>slider(key,label,min,max,s,H.initial()[key],u,d));
  const config=dialog('config',tr('Condiciones del ensayo','Experimental conditions'),
    `<aside id="conditions"></aside>${settings.slice(0,6).join('')}
    ${checks.map(([id,text])=>'<div>'+check(id,text,H.initial()[id])+'</div>').join('')}
    <details><summary>${tr('Incertidumbres instrumentales','Instrument uncertainties')}</summary>
      ${settings.slice(6).join('')}</details>`);
  config.insertAdjacentHTML('beforeend','<div class="row actions">'+btn('bench6',tr('Banco 6 V','Bench 6 V'))+
    btn('bench12',tr('Banco 12 V','Bench 12 V'))+btn('apply',tr('Aplicar','Apply'),'primary')+'</div>');
  const meters=dialog('meters',tr('Polímetros · corriente alterna','Multimeters · AC'),`
    <p id="meterState"></p>
    <div class="meter-row">
      <label for="rangeA">${tr('Amperímetro','Ammeter')}<small>${tr('En serie','In series')} · 10 A / COM</small></label>
      ${select('rangeA',tr('Escala de corriente','Current range'),[[0,'OFF'],[10,'10 A ~']],10)}
      <output id="meterA"></output>
    </div>
    <div class="meter-row">
      <label for="rangeV">${tr('Voltímetro','Voltmeter')}<small>${tr('En paralelo','In parallel')} · V Ω / COM</small></label>
      ${select('rangeV',tr('Escala de tensión','Voltage range'),[0,2,20,200,750].map(r=>[r,r?r+' V ~':'OFF']),20)}
      <output id="meterV"></output>
    </div>
    <p id="resolution"></p><p id="safety" role="status"></p>
    <div class="row even">${btn('normalMeters',tr('Usar 10 A y 20 V','Use 10 A and 20 V'))}${btn('meterOK',tr('Volver al banco','Back to bench'),'primary')}</div>`);
  const storeKey='meteo.calor.v2';
  let running=false,S,lab,pageIndex=0,selection='water',lastGraph=0;
  const seed=()=>Math.floor(1+Math.random()*1e9);
  const setup=(p=H.initial(),number=seed())=>{
    const M=H.model(p),series=H.schedule(p,M,number);
    return {p,seed:number,M,series,time:0,count:0,mode:M.extended?'ready':'tare',cut:false,scaleOff:false,notes:{},limits:{}};
  };
  function save() {
    try{
      const {M,series,...v}=S;
      sessionStorage.setItem(storeKey,JSON.stringify(v));
    }catch{}
  }
  function restore(){
    try{
      const q=JSON.parse(sessionStorage.getItem(storeKey));
      if(!q||!Number.isInteger(q.seed)||!Number.isInteger(q.count)||!Number.isFinite(q.time))return;
      if(!['tare','tared','weighed','ready','heat','done'].includes(q.mode))return;
      const p={rangeV:20,rangeA:10,...q.p};
      for(const [id,,min,max] of [...control,['speed','',1,200]]){
        if(!Number.isFinite(p[id])||p[id]<min||p[id]>max)return;
      }
      if(checks.some(([id])=>typeof p[id]!=='boolean'))return;
      const clean=setup(p,q.seed);
      if(!clean.M.extended&&!clean.M.ranges.ready&&['heat','done'].includes(q.mode))return;
      if(q.time<0||q.time>clean.M.total||q.count<0||q.count>clean.series.visible(q.time))return;
      S={...clean,isolated:!!q.isolated,mode:q.mode,count:q.count,time:q.time,cut:!!q.cut,scaleOff:!!q.scaleOff};
      for(const k of ['water','ice','vapor']){
        const t=q.limits?.[k];
        if(Array.isArray(t)&&t.length===2&&Number.isInteger(t[0])&&(!t[1]||Number.isInteger(t[1])))S.limits[k]=t;
      }
      for(const [n,v] of Object.entries(q.notes||{})){
        if(Number.isInteger(+n)&&n>0&&n<=S.count&&typeof v==='string')S.notes[n]=v.slice(0,300);
      }
    }catch{}
  }
  restore();
  if(!S)S=setup();
  addEventListener('pagehide',save);
  ui.beforeChange=fn=>{save();fn()};
  const seen=()=>S.series.rows.slice(0,S.count);
  const setText=(el,v)=>{if(by(el).textContent!==v)by(el).textContent=v};
  function showMeters(){
    const {M,mode}=S;
    const {V,A,digits,ready}=M.ranges,lock=mode==='heat'||mode==='done';
    const on=mode==='heat'&&!S.isolated;
    by('rangeV').value=V;by('rangeA').value=A;
    by('rangeV').disabled=by('rangeA').disabled=lock;
    by('normalMeters').hidden=lock||V===20&&A===10;
    setText('meterA',A?fmt(on?M.observedI:0,2)+' A':'OFF');
    setText('meterV',V?fmt(on?M.V:0,digits)+' V':'OFF');
    setText('meterState',on?
      tr('Los visores indican la intensidad y la tensión eficaces en la resistencia.','The meters show the RMS current and voltage at the heater.'):
      lock?tr('La fuente está apagada. Los visores indican las lecturas actuales.','The supply is off. The displays show the current readings.'):
      tr('Comprueba las entradas y las escalas antes de conectar la fuente.','Check the input sockets and ranges before switching on the supply.'));
    setText('resolution',tr('Toma de ','Supply tap ')+sig(M.V)+' V ~   ·   '+sig(S.p.res)+' Ω'+(ready?
      '   ·   εV = '+sig(M.error.V)+' V   ·   εI = '+sig(M.error.I)+' A':''));
    let note;
    if(!A||!V)note=tr('Falta encender un polímetro. El circuito se mantiene desconectado.','Turn on both meters. The supply is disconnected.');
    else if(!ready)note=tr('La tensión supera el fondo de escala de 2 V. Selecciona una escala mayor para conectar.','The voltage exceeds the 2 V range. Select a higher range before switching on.');
    else if(lock&&!on&&S.count)note=tr('Registro con la fuente encendida','Recorded with power on')+
      ' · '+fmt(M.observedI,2)+' A · '+fmt(M.V,digits)+' V · '+fmt(M.W,2)+' W';
    else if(lock)note=tr('Se conservan las escalas del ensayo para que todas las lecturas tengan la misma resolución.','The ranges are fixed for this run so all readings have the same resolution.');
    else note=tr('Compara 20, 200 y 750 V. El cuaderno usa como mínimo la incertidumbre de una unidad del último dígito.','Compare 20, 200 and 750 V. The notebook uses at least one unit of the last digit for uncertainty.');
    setText('safety',note);
    by('safety').classList.toggle('limit',!ready);
    if(!meters.open)meters.showModal();
  }
  function changeRange(A,V){
    if(['heat','done'].includes(S.mode))return;
    S.p.rangeA=A;S.p.rangeV=V;
    S.M=H.model(S.p);
    refresh(true);save();showMeters();
  }
  by('rangeA').onchange=by('rangeV').onchange=()=>changeRange(+by('rangeA').value,+by('rangeV').value);
  by('normalMeters').onclick=()=>changeRange(10,20);
  by('meterOK').onclick=()=>meters.close();
  by('powerHint').onclick=()=>act('ranges');
  meters.addEventListener('close',()=>lab.B.redraw());
  function params(){
    const p={...S.p};
    for(const [id] of control)p[id]=+by(id).value;
    for(const [id] of checks)p[id]=by(id).checked;
    return p;
  }
  const limitsMsg=tr('El banco admite 6 o 12 V, hasta 5 A, 130 g y 45 °C.','The bench accepts 6 or 12 V, up to 5 A, 130 g and 45 °C.');
  const equilibrium=tr('La potencia no permite llegar al objetivo. El cálculo se detiene cerca del equilibrio.','Power is insufficient to reach the target. Calculation stops close to equilibrium.');
  function describe(){
    const p=params(),M=H.model(p);
    by('conditions').classList.toggle('limit',M.extended||M.stalled);
    by('conditions').innerHTML=`<b>${M.extended?tr('Modelo teórico','Theoretical model'):tr('Banco de laboratorio','Lab bench')}
      · ${fmt(M.I)} A · ${sig(M.P)} W</b><br>${limitsMsg}${M.stalled?' '+equilibrium:''}`;
  }
  function configTo(p){
    for(const [k] of control){by(k).value=p[k];syncSlider(k)}
    for(const [k] of checks)by(k).checked=p[k];
    describe();
  }
  by('configBtn').onclick=()=>{
    pause();configTo(S.p);config.showModal();config.querySelector('.dialog-inner').scrollTop=0;
  };
  config.oninput=describe;
  by('bench6').onclick=()=>configTo(H.initial());
  by('bench12').onclick=()=>configTo({...H.initial(),volt:12,res:4});
  by('apply').onclick=()=>{
    const p=params();
    if(JSON.stringify(p)===JSON.stringify(S.p)){config.close();return}
    const apply=()=>{config.close();startOver(p)};
    if(Object.keys(p).every(k=>k==='auto'||p[k]===S.p[k])){
      config.close();S.p.auto=p.auto;
      if(p.auto&&S.mode==='heat')advance(S.time);
      refresh(true);save();
    }else if(S.count){
      ui.confirm(tr('Cambiar las condiciones inicia un ensayo nuevo. Descarga el CSV antes si quieres guardar tus medidas.',
        'Changing conditions starts a new run. Download the CSV first to keep your readings.'),apply,
        tr('Aplicar y reiniciar','Apply and reset'),tr('Cambiar condiciones','Change conditions'));
    }else apply();
  };


  const secText=t=>{
    const v=Math.floor(t*100+.5);
    return String(Math.floor(v/6000)).padStart(2,'0')+':'+String(Math.floor(v/100)%60).padStart(2,'0')+
      (en?'.':',')+String(v%100).padStart(2,'0');
  };
  const labels={tare:tr('Tarar','Tare'),tared:tr('Pesar hielo','Weigh ice'),
    weighed:tr('Pasar al calorímetro','Transfer to vessel'),ready:tr('Encender y medir','Power on'),
    heat:tr('Continuar','Resume'),done:tr('Analizar','Analyse')};
  const titles={tare:tr('1 · Balanza','1 · Scales'),tared:tr('2 · Añadir hielo','2 · Add ice'),
    weighed:tr('3 · Preparación','3 · Preparation'),ready:tr('4 · Circuito','4 · Circuit'),
    heat:tr('Midiendo','Measuring'),done:tr('Ensayo terminado','Run complete')};
  const due=()=>S.mode==='heat'&&!S.p.auto&&S.series.visible(S.time)>S.count;
  function refresh(full=false,ts=performance.now()) {
    const {mode,p,M,count,time,series,cut}=S,heat=mode==='heat',done=mode==='done',ready=mode==='ready';
    const measured=heat||done,extended=M.extended;
    const showT=ready||measured,off=S.scaleOff&&!showT;
    const state=M.state(time),wait=due();
    if(full){
      by('desk').classList.toggle('theory',extended);
      by('theory').hidden=!extended;
      by('cut').hidden=!lab.B.renderer;
      by('cut').setAttribute('aria-pressed',String(cut));
      by('load').value=p.mass;by('speed').value=p.speed;syncSlider('load');syncSlider('speed');
      by('massRow').hidden=extended||showT;
      by('speedRow').hidden=!showT||done;
      by('sampleRow').hidden=!heat;
      by('complete').hidden=done;
      by('measure').hidden=extended&&!wait;
      by('step').disabled=wait;
      setText('measure',wait?(extended?tr('Anotar','Record'):tr('Agitar y anotar','Stir and log')):tr('Agitar','Stir'));
      setText('play',off?tr('Encender balanza','Switch on scales'):running?tr('Pausa','Pause'):wait?tr('Anotar y seguir','Log and resume'):
        ready&&extended?tr('Iniciar','Start'):labels[mode]);
      setText('stage',extended&&ready?tr('Modelo teórico','Theoretical model'):heat?
        (wait?tr('Lectura pendiente','Reading due'):running?titles.heat:tr('En pausa','Paused')):titles[mode]);
      by('powerHint').disabled=extended;
      const label=!extended&&(done||S.isolated&&heat)?tr('Fuente apagada','Power off'):measured?fmt(M.W,2)+' W':showT?
        sig(M.V)+' V · '+sig(p.res)+' Ω':tr('Polímetros','Multimeters');
      setText('powerHint',label);
      by('powerHint').setAttribute('aria-label',!extended&&showT?
        label+' · '+tr('Consultar polímetros','Check meters'):label);
      by('prog').parentNode.hidden=!showT;
      by('spark').hidden=!measured;
      by('csv').disabled=!S.count;
    }
    const hints={
      tare:tr('Tara el vaso vacío con la tecla amarilla o el botón inferior.','Tare the empty cup with the yellow key or the button below.'),
      tared:tr('Elige la masa que quieres pesar.','Choose the mass to weigh.'),
      weighed:tr('Lee la masa neta. El hielo pasará al vaso con la resistencia y el termómetro.','Read the net mass. Transfer the ice to the vessel with the heater and thermometer.'),
      ready:extended?(M.stalled?equilibrium:tr('Fuera del intervalo del banco. Cambia las condiciones en Ajustes.','Outside bench limits. Change conditions in Settings.')):
        tr('Comprueba las conexiones. El cronómetro arrancará con la fuente.','Check the connections. The stopwatch starts with the power supply.'),
      heat:wait?tr('Reloj detenido. Registra la lectura para continuar.','Clock paused. Log this reading to continue.'):
        tr('Próxima lectura','Next reading')+' · '+fmt(series.rows[count]?.time??time,2)+' s',
      done:M.stalled?equilibrium:tr('Consulta la potencia del ensayo en «Datos» y elige los intervalos de ajuste.','Open “Data” to check the power used during the run and choose the fit ranges.')
    };
    setText('hint',!extended&&!M.ranges.ready&&ready?tr('Revisa las escalas antes de encender.','Check meter ranges before switching on.'):off?tr('Enciende la balanza para pesar.','Switch on the scales to weigh the sample.'):hints[mode]);
    by('prog').style.width=100*time/M.total+'%';
    const phase=ready?tr('Temperatura inicial','Initial temperature'):
      done?tr('Temperatura final','Final temperature'):
      S.isolated?tr('Lectura en pausa','Paused reading'):description[state.name];
    setText('phase',off?tr('Balanza apagada','Scales off'):showT?(extended?tr('Modelo · ','Model · '):'')+phase:
      mode==='tare'?tr('Vaso vacío','Empty cup'):tr('Masa neta','Net mass'));
    setText('temp',off?'—':showT?fmt(series.reading(time),1)+' °C':fmt(mode==='tare'?63.74:mode==='tared'?0:p.mass)+' g');
    setText('time',measured?secText(time):'');
    setText('energy',measured?tr('Energía','Energy')+' · '+sig(M.W*time/1000,5)+' kJ':
      showT?fmt(p.mass,2)+' g'+(extended?'':' · '+tr('Fuente apagada','Power off')):tr('Resolución de 0,01 g','Resolution of 0.01 g'));
    if(by('number').textContent!==(count?String(count):''))ui.count(count);
    if((full||ts-lastGraph>135)&&(measured||extended)){
      lastGraph=ts;
      if(extended)theoretical();
      else if(measured)spark();
    }
    lab.draw(full);
  }
  function spark(){
    const a=by('spark'),ctx=a.getContext('2d'),{series,count,p,M}=S;
    const x=t=>7+t/M.total*360,y=T=>117-100*(T-p.t0)/(p.maxT-p.t0);
    ctx.clearRect(0,0,a.width,a.height);
    ctx.strokeStyle=colors[5];ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(6,5);ctx.lineTo(6,124);ctx.lineTo(372,124);ctx.stroke();
    ctx.fillStyle=colors[5];ctx.font='20px system-ui';ctx.fillText('0°',12,Math.max(20,y(0)-7));
    ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(6,y(0));ctx.lineTo(371,y(0));ctx.stroke();
    ctx.setLineDash([]);ctx.beginPath();ctx.strokeStyle=colors[0];ctx.lineWidth=3.5;
    for(let i=0;i<count;i++){const a=series.rows[i];ctx.lineTo(x(a.time),y(a.T))}
    ctx.stroke();
    if(count){
      const b=series.rows[count-1];ctx.fillStyle=colors[1];
      ctx.beginPath();ctx.arc(x(b.time),y(b.T),5.2,0,Math.PI*2);ctx.fill();
    }
  }
  function dot(q){
    return {x:q.time/60,y:q.T,label:'#'+q.n+' · '+fmt(q.time,2)+' s · '+fmt(q.T,1)+' °C'};
  }
  function theoretical(){
    const {M,series,count}=S,line=[];
    for(const z of M.stages){
      const n=M.G&&z.b!==z.a?80:1;
      for(let j=0;j<=n;j++){
        const d=(z.end-z.start)*j/n;
        line.push({x:(z.start+d)/60,y:z.temperature(d)});
      }
    }
    const pts=[];
    for(let j=0;j<count;j+=Math.max(1,Math.ceil(count/400)))pts.push(dot(series.rows[j]));
    if(count)pts.push(dot(series.rows[count-1]));
    plot('ideal',{x:'t (min)',y:'T (°C)',xmin:0,refs:[0],series:[
      {points:line,style:'dash',color:colors[5],inspect:false},
      {points:pts,color:colors[0]},
      {points:[{x:S.time/60,y:series.reading(S.time)}],color:colors[1],radius:4}]});
    setText('reasonTheory',(M.stalled?equilibrium:tr('La línea discontinua indica el cálculo sin ruido.','The dashed line shows the noise-free prediction.'))+
      (series.dt!==S.p.dtm?' '+tr('Intervalo ampliado a ','Interval increased to ')+series.dt+' s.':''));
  }


  function pause(){
    if(!running)return;
    running=false;refresh(true);save();
  }
  function finish(){
    S.mode='done';S.time=S.M.total;S.count=S.series.rows.length;
    running=false;save();
  }
  function startOver(p){
    running=false;
    S=setup({...p});pageIndex=0;selection='water';
    refresh(true);lab.B.focus('');save();ui.msg('');
  }
  function advance(t,ts,force=false) {
    const {series,M,p}=S,last=S.count;
    S.time=Math.min(t,M.total);
    if(p.auto)S.count=series.visible(S.time);
    else if(series.rows[S.count]&&S.time>=series.rows[S.count].sec-1e-8){
      S.time=series.rows[S.count].sec;
      running=false;force=true;
    }
    if(!M.extended&&S.count>last)lab.stir();
    if(S.count===series.rows.length){finish();force=true}
    refresh(force,ts);
  }
  function act(key){
    lab.stop();
    const {mode,M}=S;
    if(key==='ranges'){if(!M.extended)showMeters();return}
    if(key==='dc'){
      ui.msg(tr('Estos mandos regulan la salida continua. Usamos las tomas de alterna de la izquierda.','These knobs control the DC output. We use the AC sockets on the left.'));return;
    }
    if(key==='reset'){ui.onReset();return}
    // La fuente y el cronómetro arrancan simultáneamente. START/STOP
    // congela el tiempo de la simulación sin desconectar los polímetros.
    if(key==='clock')key=['ready','heat'].includes(mode)?'primary':'power';
    if(key==='scale'||S.scaleOff&&(key==='tare'||key==='primary'&&['tare','tared','weighed'].includes(mode))){
      S.scaleOff=!S.scaleOff;
      refresh(true);save();return;
    }
    if(key==='cut'){
      if(!M.extended){
        S.cut=!S.cut;
        if(!S.cut&&lab.B.view()==='coil')lab.B.focus('jar');
        refresh(true);
      }
      return;
    }
    if(key==='tare'&&mode!=='tare'){
      ui.msg(mode==='tared'||mode==='weighed'?tr('La balanza ya está tarada.','The scales are already tared.'):
        tr('Reinicia para pesar otra muestra.','Reset to weigh a new sample.'));return;
    }
    if(key==='power'&&!['ready','heat'].includes(mode)){
      ui.msg(mode==='done'?tr('Ensayo terminado. Consulta los datos.','The run is complete. Open Data.'):
        tr('Pesa el hielo y pásalo al calorímetro antes de encender.','Weigh the ice and transfer it to the vessel first.'));return;
    }
    if(mode==='ready'&&!M.extended&&!M.ranges.ready&&['primary','power'].includes(key)){
      showMeters();return;
    }
    if(mode==='heat'&&key==='power'){
      S.isolated=!S.isolated;
      running=!S.isolated&&!due();
      refresh(true);save();
      ui.msg(S.isolated?tr('Fuente desconectada. El ensayo y el cronómetro quedan en pausa.','Power off. The experiment and timer are paused.'):'');
      return;
    }
    if(key==='stir'){
      if(!M.extended&&!['ready','heat','done'].includes(mode)){
        ui.msg(tr('Aún no hay muestra en el calorímetro.','There is no sample in the calorimeter yet.'));return;
      }
      if(!M.extended)lab.stir();
      if(due()){
        S.count++;
        if(S.count===S.series.rows.length)finish();
        refresh(true);save();
      }
      return;
    }
    if(mode==='tare')S.mode='tared';
    else if(mode==='tared')S.mode='weighed';
    else if(mode==='weighed'){
      S.mode='ready';
      S.cut=!!lab.B.renderer;
      if(lab.B.view()==='balance')lab.B.focus('jar');
    }else if(mode==='ready'){
      S.mode='heat';running=true;
      advance(0,undefined,true);lab.B.redraw();return;
    }else if(mode==='heat'){
      S.isolated=false;ui.msg('');
      if(due()){
        act('stir');if(S.mode==='done')return;
      }
      running=!running;
    }else if(mode==='done'){ui.open();return}
    refresh(true);save();
    if(mode==='tared'||mode==='weighed')lab.charge(mode==='weighed');
    if(running)lab.B.redraw();
  }
  function tick(dt,ts) {
    if(!running||meters.open)return false;
    if(ui.book.open||by('ask').open||config.open||document.body.classList.contains('guide-on')){
      pause();return false;
    }
    if(dt>0)advance(S.time+S.p.speed*dt,ts);
    return running;
  }
  by('step').onclick=()=>{
    if(due()||S.mode!=='heat')return;
    running=S.isolated=false;advance(S.series.rows[S.count].sec,undefined,true);save();
  };
  by('play').onclick=()=>act('primary');
  by('measure').onclick=()=>act('stir');
  by('cut').onclick=()=>act('cut');
  by('complete').onclick=()=>{
    if(!S.M.extended&&!S.M.ranges.ready){showMeters();return}
    S.scaleOff=S.isolated=false;finish();refresh(true);lab.B.redraw(true);
    if(['balance','supply'].includes(lab.B.view()))lab.B.focus('');
  };
  by('load').oninput=e=>{
    if(S.count||S.M.extended)return;
    const {mode,cut,scaleOff}=S;
    S=setup({...S.p,mass:+e.target.value},S.seed);S.mode=mode;S.cut=cut;S.scaleOff=scaleOff;
    refresh(true);
  };
  by('speed').oninput=e=>{S.p.speed=+e.target.value};
  ui.onReset=()=>{
    pause();
    const reset=()=>startOver(S.p);
    if(!S.count&&S.mode!=='heat')reset();
    else ui.confirm(tr('Se borrarán las medidas y observaciones de este ensayo. Se mantienen los ajustes.',
      'This run’s readings and notes will be cleared. Settings will be kept.'),reset);
  };


  const perPage=50,noteTitle=tr('Observaciones','Notes');
  const headers=[tr('Medida','Reading'),'t (s)','εt (s)','T (°C)','εT (°C)',tr('Tramo','Stage'),noteTitle];
  const row=q=>[q.n,fmt(q.time,2),fmt(S.p.errTime),fmt(q.T,1),fmt(S.p.errT,1),names[q.name],''];
  function readings(search=false) {
    const n=S.count,pages=Math.max(1,Math.ceil(n/perPage));
    if(search)pageIndex=pages-1;
    const k=pageIndex*perPage,group=S.series.rows.slice(k,Math.min(n,k+perPage));
    by('calPager').hidden=pages===1;setText('paging',(k+1)+'–'+(k+group.length)+' / '+n);
    by('prev').disabled=!pageIndex;by('next').disabled=pageIndex+1>=pages;
    const target=by('readings');
    target.innerHTML=table(headers,group.map(row));
    group.forEach((v,i)=>{
      const edit=document.createElement('input');edit.type='text';edit.maxLength=300;
      edit.setAttribute('aria-label',noteTitle+' #'+v.n);
      edit.value=S.notes[v.n]||'';
      edit.oninput=()=>{S.notes[v.n]=edit.value};
      edit.onchange=save;
      target.querySelector('tbody').rows[i].lastElementChild.append(edit);
    });
  }
  by('prev').onclick=()=>{pageIndex--;readings()};
  by('next').onclick=()=>{pageIndex++;readings()};
  by('csv').onclick=()=>{
    if(!S.count)return;
    const {M,p}=S,r=H.results(M,seen(),S.limits);
    const cols=headers.concat(['m (kg)','εm (kg)','V (V)','εV (V)','I (A)','εI (A)','P (W)','εP (W)','R (Ω)',
      'C (J/K)','G (W/K)','t′ (s)','ΔT (K)',tr('En ajuste','In fit')]);
    csv('calorimetria',cols,seen().map(q=>{
      const c=r.curves[q.name],zero=c?.origin;
      const used=c?.f&&q.time-zero.time>=c.f.min&&q.time-zero.time<=c.f.max;
      return [q.n,q.time,p.errTime,q.T,p.errT,names[q.name],S.notes[q.n]||'',M.m,M.error.m,M.V,M.error.V,
        M.observedI,p.errI,M.W,M.dW,p.res,M.wall,M.G,zero?q.time-zero.time:'',q.name==='water'?q.T-zero.T:'',c?+!!used:''];
    }));
  };
  const quantity=(symbol,v,info='')=>`<div><dt>${symbol}</dt><dd>${v}</dd>${info?'<small>'+esc(info)+'</small>':''}</div>`;
  function outcome(values) {
    const {M,p,count}=S;
    setText('bookDesc',(M.extended?tr('Modelo teórico','Theoretical model'):tr('Calorímetro','Calorimeter'))+' · '+
      (p.real?tr('Intercambio térmico','Heat exchange'):tr('Ideal','Ideal'))+' · '+count+' '+tr('medidas','readings'));
    const massKnown=['ready','weighed','heat','done'].includes(S.mode);
    const display=(v,n,unit)=>count&&!M.extended?tr('Lectura','Reading')+' · '+fmt(v,n)+' '+unit:'';
    by('constants').innerHTML='<dl class="stats">'+quantity('m',massKnown?pm(M.m,M.error.m,'kg'):'—',
        massKnown&&!M.extended?fmt(p.mass,2)+' g':'')+
      quantity('V',count?pm(M.V,M.error.V,'V'):'—',display(M.V,M.ranges.digits,'V'))+
      quantity('I',count?pm(M.observedI,p.errI,'A'):'—',display(M.observedI,2,'A'))+
      quantity('P',count?pm(M.W,M.dW,'W'):'—')+quantity('R',sig(p.res)+' Ω')+'</dl>'+
      (M.stalled?'<p class="notice">'+equilibrium+'</p>':'')+(S.series.dt!==p.dtm?'<p class="notice">'+
        tr('Paso efectivo de la serie','Effective sample interval')+' · '+S.series.dt+' s</p>':'');
    const info=[],bands=[],times=[];
    for(const k of ['fusion','vaporization']){
      if(!M.stages.some(st=>st.name===k))continue;
      const v=values.latent[k],ref=H.L[k]/1000;
      const txt=k==='fusion'?'L<sub>f</sub>':'L<sub>v</sub>';
      if(v?.duration){
        bands.push({from:v.left.v/60,to:v.right.v/60,color:k==='fusion'?colors[2]:colors[3]});
        const label=pm(v.duration,v.err,'s');
        times.push([names[k],pm(v.left.v,v.left.e),pm(v.right.v,v.right.e),label]);
        info.push(quantity(txt,pm(v.v/1000,v.e/1000,'kJ/kg'),pm(v.v,v.e,'J/kg')+' · '+difference(v.v/1000,ref)));
      }else{
        info.push(quantity(txt,'—',tr('Falta delimitar la meseta.','The plateau is not yet bounded.')));
      }
    }
    by('intervals').innerHTML=times.length?table([tr('Fase','Phase'),tr('Inicio (s)','Start (s)'),tr('Fin (s)','End (s)'),'Δt'],times):'';
    const pts=seen().map(dot);
    const theory=[],end=(pts.at(-1)?.x??0)*60;
    for(const z of M.stages){
      if(z.start>=end)break;
      const duration=Math.min(z.end,end)-z.start,n=M.G&&z.a!==z.b?100:1;
      for(let i=0;i<=n;i++){
        const d=duration*i/n;
        theory.push({x:(z.start+d)/60,y:z.temperature(d)});
      }
    }
    plot('curve',{x:'t (min)',y:'T (°C)',bands,xmin:0,refs:[0],series:[
      {points:theory,color:colors[1],style:'line',inspect:false,width:1.42,name:tr('Modelo térmico','Thermal model')},
      {points:pts,color:colors[0],name:tr('Lecturas','Readings'),radius:pts.length>400?1.32:2.25}]});
    const metadata=['m = '+pm(M.m,M.error.m,'kg')+'    ·    P = '+pm(M.W,M.dW,'W')];
    for(const [phase,start,end,dt] of times)metadata.push(phase+'    ·    t₁ = ('+start+') s    ·    t₂ = ('+end+') s    ·    Δt = '+dt);
    MetData.figure('curve','calorimetria-temperatura',tr('Curva de calentamiento','Heating curve'),metadata);
    setText('duration',times.length?
      tr('Las franjas señalan los cambios de fase. Los tiempos se estiman con las rectas contiguas o con las dos lecturas que acotan cada extremo.',
        'Shaded regions mark changes of phase. Times use the adjacent fits or the readings bracketing each end.'):
      tr('Para medir la duración de la fusión, sigue hasta ver subir la temperatura del agua.',
        'To measure the melting time, continue until the water warms up.'));
    function difference(v,ref){
      return tr('Diferencia ','Difference ')+fmt(Math.abs(v-ref)*100/ref,2)+' %';
    }
    for(const k of ['water','ice','vapor']){
      if(!M.stages.some(st=>st.name===k))continue;
      const v=values.heat[k];
      const unit='J/(kg·K)';
      info.push(quantity('c · '+names[k],v?pm(v.v,v.e,unit):'—',v?difference(v.v,H.C[k]):
        tr('Se necesitan tres medidas y pendiente positiva.','Three readings and a positive slope are needed.')));
    }
    const refs=tr('Valores de referencia','Reference values')+' · Lf = '+sig(H.L.fusion/1000)+' kJ/kg · '+
      'c ('+names.water+') = '+H.C.water+' J/(kg·K) · c ('+names.ice+') = '+H.C.ice+' J/(kg·K)'+
      (M.stages.some(st=>st.name==='vaporization')?' · Lv = 2257 kJ/kg · c ('+names.vapor+') = '+H.C.vapor+' J/(kg·K)':'');
    by('results').innerHTML='<h2>'+tr('Resultados experimentales','Experimental results')+'</h2><dl class="stats">'+info.join('')+
      '</dl><p class="note">'+refs+'</p>'+(p.real?'<p class="notice">'+tr(
      'Se ha usado VI sin descontar el calor absorbido por el vaso ni el intercambio con el ambiente. Compara los residuos con los del caso ideal.',
      'The analysis uses VI without correcting for the vessel or environment. Compare residuals with the ideal case.')+'</p>':'');
  }


  function fits(key,redrawTabs=true){
    const values=H.results(S.M,seen(),S.limits);
    outcome(values);
    const categories=['ice','water','vapor'].filter(k=>S.M.stages.some(st=>st.name===k));
    if(!categories.includes(key))key='water';
    selection=key;
    if(redrawTabs){
      by('sets').innerHTML=categories.map(k=>btn('fit-'+k,names[k])).join('');
      for(const k of categories)by('fit-'+k).onclick=()=>fits(k,false);
    }
    for(const k of categories)by('fit-'+k).setAttribute('aria-pressed',String(k===selection));
    const {origin,f,points,segment}=values.curves[key];
    const water=key==='water';
    const note=origin?tr('Origen del tramo','Stage origin')+' · '+fmt(origin.time)+' s'+(water?' · '+fmt(origin.T,1)+' °C':'')+
      ' · '+tr('Elige las medidas inicial y final del ajuste.','Choose the first and last readings to fit.'):
      tr('Todavía no hay medidas en este tramo.','No readings in this stage yet.');
    setText('fit-note',note);
    const x='t′ (s)',y=water?'ΔT (K)':'T (°C)';
    const excluded=points.filter(p=>!p.in),used=points.filter(p=>p.in);
    if(!excluded.length)chart('linear',used,f,x,y);
    else plot('linear',{x,y,series:[
      {points:f?.line||[],name:tr('Ajuste','Fit'),style:'line',color:colors[1],inspect:false},
      {points:excluded,name:tr('Fuera','Excluded'),color:colors[5],square:true},
      {points:f?.rows||used,name:tr('Intervalo','Interval'),color:colors[0]}]});
    residuals('residuals',f,x,tr('Residuo (K)','Residual (K)'));
    const law=MetData.equation(f,water?'ΔT':'T','t′');
    MetData.figure('linear','calorimetria-'+key,tr('Calentamiento','Heating')+' · '+names[key],law);
    MetData.figure('residuals','calorimetria-'+key+'-residuos',tr('Residuos','Residuals')+' · '+names[key],law);
    by('fit-result').innerHTML=f?summary(f,'K/s',water?'K':'°C')+
      '<p class="note">'+tr('Intervalo ajustado','Fit interval')+' · '+fmt(f.min)+' – '+fmt(f.max)+' s</p>':
      '<p class="note">'+tr('Selecciona al menos tres medidas del mismo tramo.','Select at least three readings from this stage.')+'</p>';
    const clip=by('clip');
    clip.innerHTML='';
    if(!origin)return;
    const range=S.limits[key]||[origin.n,null];
    const end=segment.at(-1).n;
    for(const [j,id,t] of [[0,'first',tr('Desde','From')],[1,'last',tr('Hasta','To')]]){
      const label=document.createElement('label'),input=document.createElement('input');
      input.id=id;input.type='number';input.inputMode='numeric';
      input.min=origin.n;input.max=end;input.value=range[j]??end;input.step=1;
      input.style.width='9ch';label.textContent=t+' #';label.append(input);clip.append(label);
      input.onchange=()=>{
        let n=Math.max(origin.n,Math.min(end,Math.round(input.valueAsNumber)||origin.n));
        const other=j?range[0]:range[1]??end;
        S.limits[key]=j?[Math.min(n,other),n===end?null:n]:[n,Math.max(n,other)===end?null:Math.max(n,other)];
        fits(key,false);save();by(id).focus({preventScroll:true});
      };
    }
    clip.insertAdjacentHTML('beforeend',btn('whole',tr('Todo el tramo','Whole stage')));
    by('whole').onclick=()=>{delete S.limits[key];fits(key,false);save()};
  }
  ui.onBook=()=>{
    pause();by('csv').disabled=!S.count;
    if(!S.series.rows.slice(0,S.count).some(q=>q.name===selection))selection=S.p.t0<0&&S.count?'ice':'water';
    if(selection==='ice'&&seen().filter(q=>q.name==='water').length>=3)selection='water';
    fits(selection);readings(true);by('book-body').scrollTop=0;
  };
  ui.onClose=save;
  lab=MetCalorimeter(ui,()=>S,act,tick);
  refresh(true);
})();
