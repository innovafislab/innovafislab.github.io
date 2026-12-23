/* Convección térmica. El banco y el archivo del grupo conservan cuadernos
 * independientes. El CSV se analiza en esta pestaña, sin enviar los datos. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,pm,esc,plot,chart,residuals,csv,table,summary,colors,number}=MetData;
  const {btn,check,select,slider,dialog,eq,icon,syncSlider}=MetUI;
  const D=MetConvection,T3=MetTraverse;
  const title=tr('Convección térmica','Thermal convection');
  const probeRef='<a href="https://www.tecquipment.com/assets/documents/datasheets/TD1005V-Free-and-Forced-Convection-Datasheet.pdf#page=2" target="_blank" rel="noopener">TecQuipment TD1005V (PDF)</a>';
  const unit='W/(m²·K)';
  const tools=btn('traces',tr('Flujo','Flow'))+T3.tool+btn('settings',tr('Ajustes','Settings'),'','tune');
  const views=[['controls',tr('Mandos','Controls')],['display',tr('Lecturas','Readings')],['duct',tr('Conducto','Air duct')],
    ['plate',tr('Placa y termopar','Plate and thermocouple')],['air',tr('Entrada y anemómetro','Inlet and anemometer')],
    ['probe',tr('Sonda de salida · T₃','Outlet probe · T₃')],
    ['graduation',tr('Regla de T₃','T₃ scale')],['fan',tr('Extractor','Fan')],['rear',tr('Conexiones posteriores','Back panel')]];
  const reading=`<small id="smallStatus"></small><b id="smallT"></b><small id="smallQ"></small>`;
  const panel=`<section class="control-card" id="readCard">
      <div class="row spread"><h3 id="mode"></h3><span class="note" id="areaLabel"></span></div>
      <dl id="benchValues">
        <div><dt>${tr('Entrada','Inlet')} · T₁</dt><dd id="te"></dd></div>
        <div><dt>${tr('Placa','Plate')} · T₂</dt><dd id="ts"></dd></div>
        <div><dt>${tr('Potencia','Heater')} · P</dt><dd id="watts"></dd></div>
        <div><dt>${tr('Aire','Air')} · v</dt><dd id="speed"></dd></div>
      </dl></section>
    <section class="control-card" id="settingsCard"><h3>${tr('Condiciones del ensayo','Test conditions')}</h3>
      ${slider('wind',tr('Ventilador','Fan'),0,8,.5,0,' m/s',1)}
      ${slider('delta',tr('ΔT objetivo','Target ΔT'),0,45,5,5,' K')}
      <div id="stability"><i></i></div>
      <div class="row spread"><span id="status"></span>${btn('power',tr('Apagar','Turn off'))}</div>
      <div id="steps"></div>
      <div class="row even">${btn('record',tr('Anotar','Record'),'primary')}${btn('complete',tr('Serie completa','Full series'))}</div>
      <div class="row even">${btn('fresh',tr('Nueva serie','New series'))}${btn('loadCsv',tr('Importar CSV','Import CSV'))}</div>
    </section>
    <section class="control-card" id="miniCard"><h3>${tr('Potencia convectiva','Convective power')}</h3><div id="mini"></div></section>`+T3.panel;


  const guide=tr(`<h2>¿Por qué enfría el viento?</h2>
    <p>Observa la placa en el conducto vertical. El aire entra por abajo, se calienta junto al metal y sale por arriba. Mide cuánta potencia hay que aportar a la placa para mantenerla a una temperatura fija.</p>
    <h2>1. Observa el montaje</h2>
    <p>En «Acercar», elige los mandos, la placa o las sondas. T₁ mide el aire de entrada, T₂ la superficie y T₃ el aire de salida. El anemómetro está antes de la placa. Activa «Flujo» para seguir los trazadores a cámara lenta.</p>
    <p>Con el ventilador a cero, la flotación mueve el aire. La lectura del anemómetro puede ser positiva. Para forzar la corriente, gira el mando derecho, toca un valor de su escala o usa la rueda del ratón.</p>
    <h2>2. Mide una serie</h2>
    <p>Mantén fijos el área y el ventilador. Cambia la diferencia de temperatura objetivo con el mando izquierdo. Espera al equilibrio antes de anotar cada lectura. «Serie completa» resuelve directamente los nueve estados estacionarios.</p>`,
    `<h2>Why does wind cool a surface?</h2>
    <p>Observe the plate in the vertical duct. Air enters at the bottom, warms up near the metal and leaves through the top. Measure the power needed to keep the surface at a fixed temperature.</p>
    <h2>1. Inspect the equipment</h2>
    <p>Use “Zoom in” to see the controls, plate or probes. T₁ reads incoming air, T₂ the surface and T₃ outgoing air. The anemometer sits upstream. Turn on “Flow” to see slow-motion tracers.</p>
    <p>With the fan at zero, buoyancy moves the air. The anemometer can still show a positive reading. Turn the right knob, tap a graduation or use the mouse wheel to force the flow.</p>
    <h2>2. Record a series</h2>
    <p>Keep area and fan setting fixed. Use the left knob to change the target temperature difference. Wait for steady state before logging each point. “Full series” solves all nine steady states directly.</p>`)+
    eq(String.raw`\Delta T=T_2-T_1,\qquad Q=hA\,\Delta T`,'ΔT = T₂ − T₁ · Q = hA ΔT')+
    tr(`<p>Al estabilizarse la placa, la potencia eléctrica compensa la pérdida por convección. El modelo desprecia las pérdidas por radiación y por los soportes. Q se mide en W.</p>
    <h2>3. Analiza el CSV del grupo</h2>
    <p>Si tienes datos del profesor, pulsa «Importar CSV». Se procesan en el navegador y se conservan separados de las medidas simuladas.</p>
    <p>Abre «Datos». Ajusta Q frente a ΔT con mínimos cuadrados ordinarios. Comprueba el área, el intercepto y los residuos antes de interpretar el resultado.</p>`,
    `<p>In steady state, heater power balances convective loss. The model neglects radiation and heat lost through the supports. Q is measured in W.</p>
    <h2>3. Analyse the group CSV</h2>
    <p>Use “Import CSV” for the instructor’s data. The file is processed in the browser and kept separate from simulated readings.</p>
    <p>Open “Data”. Fit Q against ΔT by ordinary least squares. Check area, intercept and residuals before interpreting the result.</p>`)+
    eq(String.raw`Q=m\Delta T+b,\qquad h=\frac{m}{A}`)+
    eq(String.raw`\varepsilon_h=\sqrt{\left(\frac{\varepsilon_m}A\right)^2+\left(\frac{m\,\varepsilon_A}{A^2}\right)^2}`,'εh')+
    tr(`<p>¿Qué domina la incertidumbre de h? ¿Qué puede significar una ordenada distinta de cero? Compara el flujo por unidad de área con la potencia total para ΔT = 20 °C.</p>
    <h2>4. Cambia el viento</h2>
    <p>Repite con ventilación. El generador emplea una aproximación didáctica para el efecto de la velocidad impuesta u, en m/s. La relación depende del montaje.</p>`,
    `<p>Which quantity dominates the uncertainty in h? What might a non-zero intercept mean? Compare heat flux per unit area with total power at ΔT = 20 °C.</p>
    <h2>4. Change the wind</h2>
    <p>Repeat with the fan on. The generator uses an illustrative approximation for the imposed air speed u in m/s. The relationship depends on the apparatus.</p>`)+
    eq(String.raw`h(u)=h_0(1+0{,}13\,u)`.replace('0{,}13',en?'0.13':'0{,}13'),'h = h₀ (1 + 0,13 u)')+
    T3.guide+tr(`<p class="note">La ficha parte de un archivo de medidas. La sonda móvil se inspira en el banco ${probeRef}. Se han adaptado los mandos y las dimensiones a la práctica. El área incluye las dos caras de la placa.</p>
    <p class="note">El reloj térmico avanza 600 s por segundo de animación. Se modela una capacidad térmica concentrada, con dos láminas de aluminio de 0,9 mm. La velocidad media y la temperatura de salida son estimaciones a partir del tiro y del balance de energía. Los trazadores ilustran el recorrido del aire. Al calentarse pasan del azul al naranja.</p>
    <p class="note">Arrastra para girar, usa la rueda o dos dedos para acercarte y pulsa dos veces sobre una pieza para verla de cerca. Vuelve a pulsar dos veces para recuperar la vista.</p>`,
    `<p class="note">The worksheet starts with a file of readings. The moving probe is based on the ${probeRef} rig. Controls and dimensions have been adapted for this exercise. The area includes both faces of the plate.</p>
    <p class="note">Each second of animation represents 600 s of heating or cooling. The lumped thermal model uses two 0.9 mm aluminium sheets. Mean velocity and outlet temperature are estimated from stack effect and energy balance. The tracers follow the air and change from blue to orange as it warms up.</p>
    <p class="note">Drag to orbit, use the wheel or pinch to zoom and double-click a part to inspect it. Double-click again to return.</p>`);


  const book=`<section class="panel" id="overview">
      <div class="row spread">
        <div class="tabs">${btn('tabBench',tr('Banco','Bench'))}${btn('tabFile',tr('Archivo','File'))}${btn('importMore',tr('Importar CSV','Import CSV'))}</div>
        <span id="experiment" class="note"></span>
      </div>
      <h2 id="seriesName"></h2>
      <div id="importMsg" class="notice"></div>
      <div id="modelStats"></div>
    </section>
    <div class="book-grid">
      <section class="panel"><h2>${tr('Potencia frente a ΔT','Power versus ΔT')}</h2>
        <div id="fitLaw"></div><div id="fitPlot"></div>
        <div id="fitSummary"></div>
        <p class="note">${tr('Ajuste ordinario sin ponderar. Las barras muestran las incertidumbres de cada medida.','Unweighted least squares. Error bars show the uncertainties of the readings.')}</p>
      </section>
      <section class="panel"><h2>${tr('Análisis de residuos','Residual analysis')}</h2>
        <p id="sigma"></p><div id="resPlot"></div>
        <div id="fitFlags"></div>
        <p class="note">${tr('Revisa los puntos fuera de ±2σ antes de sacar conclusiones. El ajuste conserva todas las medidas.','Check points outside ±2σ before drawing conclusions. All points stay in the fit.')}</p>
      </section>
    </div>
    <div class="book-grid" id="analysis">
      <div class="panel">
        <h3>${tr('Contribución a la incertidumbre de h','Contributions to the uncertainty in h')}</h3>
        <div id="uncertainties"></div><div id="contribution"></div><div id="dominant" class="note"></div>
      </div>
      <div class="panel">
        <h3>${tr('Estimación a ΔT = 20 °C','Prediction at ΔT = 20 °C')}</h3>
        <div id="prediction"></div>
        <p class="note">${tr('La predicción usa h y A de la serie. Compara la potencia neta con la predicción del ajuste si su ordenada b es distinta de cero.',
          'The estimate uses h and A for this series. Compare net power to the regression prediction if b differs from zero.')}</p>
      </div>
    </div>
    <section class="panel">
      <div class="row spread"><h2>${tr('Medidas y residuos','Readings and residuals')}</h2><div class="row" id="listPages"></div></div>
      <div id="records"></div>
      <div class="row even">${btn('csv',tr('Datos CSV','CSV data'),'','save')}${btn('sol',tr('CSV con ajuste','CSV with fit'),'','save')}</div>
    </section>
    <section class="panel">
      <h3>${tr('Interpretación meteorológica','Meteorological interpretation')}</h3>
      <p>${tr('Piensa en una superficie terrestre caliente. Manteniendo ΔT constante, ¿cómo cambiaría el flujo de calor sensible con el viento? ¿Y al duplicar el área?',
        'Consider a warm land surface at constant ΔT. How would the sensible heat flux change with wind? What if the area doubled?')}</p>
      <p class="note">${tr('Cuando se calienta desde abajo, el aire puede ascender por flotación y favorecer la mezcla en la capa límite atmosférica.',
        'When heated from below, air can rise due to buoyancy and promote mixing in the atmospheric boundary layer.')}</p>
    </section>`;
  const ui=MetUI.page({name:'Convección térmica',heading:title,tools,reading,panel,guide,book,views,sheet:'conveccion-termica',
    bookActions:btn('quick','CSV','','save'),
    alt:tr('Banco de convección con conducto transparente, placa metálica, sondas, anemómetro y extractor.',
    'Convection bench with a viewing window, metal plate, thermocouples, anemometer and exhaust fan.')});
  by('mini').classList.add('small-plot');
  const controls=[
    ['area',tr('Área','Area'),.1,.5,.01,' m²',2],
    ['hreal',tr('Coeficiente h₀','Coefficient h₀'),2,25,.5,' '+unit,1],
    ['air',tr('Aire de entrada','Inlet air'),0,35,1,' °C',0],
    ['spread',tr('Dispersión','Scatter'),0,200,10,' %',0],
    ['aerr',tr('Error de A · εA','Error in A · εA'),.0005,.006,.00005,' m²',5]
  ];
  const calibration=dialog('calibration',tr('Ajustes del banco','Bench settings'),
    `<p class="note">${tr('Selecciona el área de las dos caras de la placa, el coeficiente sin viento y la temperatura de entrada.',
    'Choose the total area of both plate faces, the no-wind coefficient and the inlet temperature.')}</p>`+
    controls.map(([key,label,min,max,step,u,n])=>slider(key,label,min,max,step,D.initial()[key],u,n)).join('')+
    `<div class="stats" id="preview"></div>
    <details><summary>${tr('Incertidumbres del generador','Generator uncertainties')}</summary>
    <p class="note">${tr('Se conserva el modelo estadístico de practica_conveccion_v5.m. El control de dispersión modifica las lecturas simuladas y mantiene las incertidumbres asignadas. Se calculan con ΔT y Q teóricas en K y W.',
    'The statistical model follows practica_conveccion_v5.m. Scatter changes the simulated readings, keeping the assigned uncertainties. These use theoretical ΔT and Q in K and W.')}</p>
    ${eq(en?String.raw`\varepsilon_{\Delta T}=0.20+0.015\,\Delta T`:String.raw`\varepsilon_{\Delta T}=0{,}20+0{,}015\,\Delta T`)}
    ${eq(en?String.raw`\varepsilon_Q=0.20+0.035\,Q`:String.raw`\varepsilon_Q=0{,}20+0{,}035\,Q`)}
    </details><div class="row even">${btn('base',tr('Restaurar valores','Defaults'))}${btn('apply',tr('Aplicar','Apply'),'primary')}</div>`);
  const csvBox=dialog('csvBox',tr('Analizar el CSV del grupo','Analyse the group CSV'),
    `<p>${tr('Abre el archivo o pega la tabla. Incluye las incertidumbres y las unidades de la ficha.','Choose a file or paste the table. Include uncertainties and use the worksheet units.')}</p>
      <input type="file" id="file" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values" aria-label="CSV">
      <label class="grid-field">${tr('Datos','Data')}<textarea id="pasted" spellcheck="false" rows="5"
        placeholder="DeltaT_C;epsilon_DeltaT_C;Q_W;epsilon_Q_W&#10;5,2;0,3;6,1;0,4"></textarea></label>
      <p class="note">${tr('Admite coma decimal con columnas separadas por punto y coma o tabulador. Sin cabecera, pega ΔT, εΔT, Q y εQ en ese orden. El número de medida al principio y las dos columnas de área al final son opcionales.',
        'Use semicolons or tabs for decimal commas. Without a header, paste ΔT, εΔT, Q and εQ in order. A leading reading number and two final area columns are optional.')}</p>
      <div class="row" id="import-area">
        <label class="grid-field">A (m²)<input id="csvA" type="text" inputmode="decimal"></label>
        <label class="grid-field">εA (m²)<input id="csvErr" type="text" inputmode="decimal"></label>
      </div>
      <p class="note" id="areaHint"></p><p id="csvError" role="alert" class="notice"></p>
      <div class="row even">${btn('sample',tr('CSV de ejemplo','Sample CSV'))}${btn('analyse',tr('Analizar','Analyse'),'primary')}</div>`);


  const key='meteo.conveccion.v1';
  const fullSeries=()=>[1,2,3,4,5,6,7,8,9];
  const parseNum=s=>number((s||'').trim());
  const setText=(id,t)=>{const u=by(id);if(u.textContent!==t)u.textContent=t};
  const item=(t,v)=>`<div><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`;
  const valid=p=>controls.concat([['wind','',0,8]]).every(([k,,min,max])=>Number.isFinite(p[k])&&p[k]>=min&&p[k]<=max);
  const state=()=>({p:D.initial(),wind:0,on:true,stopped:false,delta:5,stable:true,level:1,traces:false,
    seed:0,log:[],stack:[],depth:150,profiles:[],rows:D.generate(D.initial())});
  let S=state(),lab,probe,selected='current',imported=null,index=0,startDelta=5,startTime=0;
  const current=()=>({params:{...S.p,wind:S.wind},seed:S.seed,log:S.log.slice()});
  const serial=a=>[...controls.map(([k])=>a.params[k]),a.params.wind,a.seed].join('|');
  function archive(){
    if(!S.log.length)return;
    const a=current(),code=serial(a);
    S.stack=[a,...S.stack.filter(t=>serial(t)!==code)].slice(0,100);
  }
  function recover(){
    const code=serial(current()),a=S.stack.find(q=>serial(q)===code);
    S.log=a?a.log.slice():[];S.rows=D.generate({...S.p,wind:S.wind},S.seed);
    selected='current';
  }
  function save(){
    try{
      const {rows,scanning,tip,exploring,...values}=S;
      sessionStorage.setItem(key,JSON.stringify(values));
    }catch{}
  }
  function restore(){
    try{
      const q=JSON.parse(sessionStorage.getItem(key));
      const validLog=a=>Array.isArray(a)&&a.every(n=>Number.isInteger(n)&&n>=1&&n<=9);
      if(!valid(q.p)||![q.delta,q.wind,q.level,q.seed].every(Number.isFinite)||q.wind<0||q.wind>8||
        q.delta<0||q.delta>45||q.level<0||q.level>9||!Number.isInteger(q.level)||!validLog(q.log)||
        !q.stack.every(t=>valid(t.params)&&Number.isInteger(t.seed)&&validLog(t.log)))return;
      S={...S,...q,p:{...q.p,wind:q.on?q.wind:0},rows:D.generate({...q.p,wind:q.wind},q.seed)};
      S.scanning=false;S.exploring=false;S.tip=undefined;
      S.depth=Number.isFinite(S.depth)?Math.max(10,Math.min(290,Math.round(S.depth))):150;
      S.profiles=T3.read(S.profiles,valid);
      startDelta=S.delta;
    }catch{}
  }
  restore();
  addEventListener('pagehide',save);
  ui.beforeChange=fn=>{
    if(imported)ui.confirm(tr('El cambio recarga la página y cierra el CSV. Las series del banco se conservarán.',
      'This reloads the page and closes the CSV. Bench readings will be kept.'),()=>{save();fn()},
      tr('Continuar','Continue'),tr('Cambiar la vista','Change view'));
    else {save();fn()}
  };
  const points=series=>D.generate(series.params,series.seed).filter(a=>series.log.includes(a.num));
  const recorded=()=>S.rows.filter(q=>S.log.includes(q.num));
  const equilibrium=()=>S.on?S.level*5:0;
  function refresh(major=false) {
    const {p,level,on,delta,stable,rows,log,stopped}=S;
    const k=on?level:0;
    const data=D.readings(p,k,delta,rows[k-1],stable);
    const mode=stopped?tr('Parada de seguridad','Safety stop'):!on?tr('Banco apagado','Bench off'):
      p.wind?tr('Convección forzada','Forced convection'):tr('Convección natural','Natural convection');
    const status=stopped?tr('Gira el pulsador rojo','Release red button'):!on?tr('Sin tensión','Power off'):
      stable?level?tr('Lectura estable','Steady state'):tr('Sin calefacción','Heater off'):
        delta<equilibrium()?tr('Calentando…','Heating…'):tr('Enfriando…','Cooling…');
    setText('status',status);
    setText('te',on?fmt(data.air,1)+' °C':'—');
    setText('ts',on?fmt(data.surface,2)+' °C':'—');
    setText('watts',on?fmt(data.electric,2)+' W':'—');
    setText('speed',on?fmt(data.v,2)+' m/s':'—');
    setText('smallQ',on?fmt(data.electric,2)+' W · '+fmt(data.v,2)+' m/s':'');
    setText('smallT',on?tr('Placa ','Plate ')+fmt(data.surface,2)+' °C':'—');
    const progress=stable?1:1-Math.abs(equilibrium()-delta)/Math.max(Math.abs(startDelta-equilibrium()),.001);
    by('stability').firstElementChild.style.width=Math.max(0,Math.min(1,progress))*100+'%';
    if(major){
      setText('mode',mode);setText('smallStatus',mode);
      setText('areaLabel',fmt(p.area,2)+' m²');
      setText('power',stopped?tr('Liberar','Release'):on?tr('Apagar','Turn off'):tr('Encender','Turn on'));
      by('wind').value=S.wind;by('delta').value=level*5;
      syncSlider('wind');syncSlider('delta');
      by('record').disabled=!on||!k&&stable||stable&&log.includes(level);
      by('complete').disabled=!on||log.length===9;
      setText('record',!stable&&on?tr('Estabilizar','Settle'):log.includes(level)?tr('Anotada','Recorded'):tr('Anotar','Record'));
      by('traces').hidden=!lab.B.renderer;
      by('traces').setAttribute('aria-pressed',String(S.traces));
      ui.count(log.length);
      for(const i of fullSeries()){
        const b=by('step'+i),taken=log.includes(i);
        b.classList.toggle('taken',taken);b.classList.toggle('current',i===level);
        b.setAttribute('aria-pressed',String(i===level));
        b.title=tr('Objetivo ','Target ')+i*5+' K'+(taken?' · '+tr('Anotada','Recorded'):'');
        b.setAttribute('aria-label',b.title);
      }
      const pts=recorded();
      plot('mini',{x:'ΔT (K)',y:'Q (W)',xmin:0,xmax:49,
        ymin:Math.min(0,...pts.map(z=>z.y)),ymax:Math.max(D.power({...p,wind:S.wind},9)*1.12,...pts.map(z=>1.08*z.y)),
        empty:tr('Registra una medida','Log a reading'),
        series:[{points:pts,color:colors[0],style:'both'}]});
    }
    probe.sync(major);
    lab.draw(major);
  }
  // 600 s del modelo por segundo de animación, con la solución exacta del
  // balance para no introducir errores dependientes de la tasa de cuadros.
  function tick(dt){
    if(S.stable)return probe.tick(dt);
    startTime+=dt*600;
    S.delta=D.response(S.p,startDelta,S.on?S.level:0,startTime);
    if(Math.abs(S.delta-equilibrium())<.015)settle();
    else if(dt>0)refresh();
    return !S.stable||probe.tick(0);
  }
  function settle(){
    probe.cancel();S.delta=equilibrium();S.stable=true;refresh(true);save();
  }
  function drive(){
    probe.cancel();
    S.p.wind=S.on?S.wind:0;
    startDelta=S.delta;startTime=0;
    S.stable=Math.abs(startDelta-equilibrium())<.015;
    if(S.stable)S.delta=equilibrium();
    refresh(true);save();lab.B.redraw();
  }
  function setLevel(value){
    S.level=Math.max(0,Math.min(9,Math.round(value)));drive();
  }
  function adjust(p,id=S.seed){
    const wasMeasured=S.log.length;
    archive();
    S.p={...p};S.wind=p.wind;S.seed=id;
    recover();drive();
    if(wasMeasured&&!S.log.length)ui.msg(tr('La serie anterior está en Datos.','Previous series available in Data.'),2200);
  }
  function act(k,n=1){
    if(k==='explore')probe.show(true);
    else if(k==='scale')probe.show(true,'graduation');
    else if(k==='depth')probe.move(n);
    else if(k==='stop'){
      S.stopped=!S.stopped;S.on=false;drive();
    }else if(k==='switch'){
      if(S.stopped){ui.msg(tr('Libera la parada de seguridad antes de encender.','Release the safety stop before turning on.'));return}
      S.on=!S.on;drive();
    }else if(k==='heat')setLevel(S.level+n);
    else if(k==='wind'){
      const wind=Math.max(0,Math.min(8,S.wind+n));
      if(wind!==S.wind)adjust({...S.p,wind});
    }
  }
  by('power').onclick=()=>act(S.stopped?'stop':'switch');
  by('steps').innerHTML=fullSeries().map(n=>btn('step'+n,n)).join('');
  for(const n of fullSeries())by('step'+n).onclick=()=>setLevel(n);
  by('wind').oninput=e=>act('wind',+e.target.value-S.wind);
  by('delta').oninput=e=>setLevel(+e.target.value/5);
  by('traces').onclick=()=>{S.traces=!S.traces;refresh(true);save()};
  by('record').onclick=()=>{
    if(!S.on)return;
    if(!S.stable){settle();return}
    if(!S.level||S.log.includes(S.level))return;
    S.log.push(S.level);selected='current';
    const next=fullSeries().find(n=>n>S.level&&!S.log.includes(n))||fullSeries().find(n=>!S.log.includes(n));
    if(next)setLevel(next);else {settle();ui.open()}
  };
  by('complete').onclick=()=>{
    if(!S.on)return;
    S.log=fullSeries();if(!S.level)S.level=9;selected='current';
    settle();ui.open();
  };
  by('fresh').onclick=()=>adjust({...S.p,wind:S.wind},S.seed+1);
  ui.onReset=()=>{
    function reset(){probe.show(false);S=state();selected='current';drive();ui.msg('')}
    if(!S.stack.length&&!S.log.length&&!S.profiles.length){reset();return}
    ui.confirm(tr('Se borrarán las series simuladas y los perfiles T₃ y se restaurará el banco. El CSV importado seguirá disponible.',
      'Simulated readings and T₃ profiles will be cleared and default settings restored. The imported CSV will remain available.'),reset);
  };
  const pending=()=>Object.fromEntries([...controls.map(([k])=>[k,+by(k).value]),['wind',Number(calibration.dataset.wind)]]);
  function preview(){
    const p=pending();
    by('preview').innerHTML=item('u',fmt(p.wind,1)+' m/s')+item(tr('h del modelo','Model h'),fmt(D.h(p),3)+' '+unit)+
      item('Q (20 K)',fmt(20*p.area*D.h(p),2)+' W');
  }
  function edit(p){
    for(const [k] of controls){by(k).value=p[k];syncSlider(k)}
    calibration.dataset.wind=p.wind;preview();
  }
  calibration.oninput=preview;
  by('base').onclick=()=>edit(D.initial());
  by('settings').onclick=()=>{
    edit({...S.p,wind:S.wind});calibration.showModal();
    calibration.querySelector('.dialog-inner').scrollTop=0;
  };
  by('apply').onclick=()=>{
    const p=pending();
    calibration.close();
    if(controls.some(([k])=>S.p[k]!==p[k])||S.wind!==p.wind)adjust(p);
  };


  // Importación local. Si el CSV no especifica el área se solicita, sin
  // suponer que corresponde a la placa seleccionada en el banco virtual.
  let decoded=null,loadId=0;
  function showImport(){
    ++loadId;decoded=null;
    for(const id of ['file','csvA','csvErr','pasted'])by(id).value='';
    by('pasted').dataset.source='';
    validate(false);csvBox.showModal();
  }
  by('loadCsv').onclick=by('importMore').onclick=showImport;
  function validate(report=true){
    decoded=null;setText('csvError','');
    try{if(report||by('pasted').value.trim())decoded=D.decode(by('pasted').value)}
    catch(e){setText('csvError',e.message)}
    for(const [k,id] of [['A','csvA'],['eA','csvErr']]){
      const el=by(id);
      if(el.readOnly)el.value='';
      el.readOnly=Number.isFinite(decoded?.[k]);
      if(el.readOnly)el.value=sig(decoded[k],13);
    }
    const ok=decoded&&by('csvA').readOnly&&by('csvErr').readOnly;
    setText('areaHint',ok?tr('Área e incertidumbre leídas del archivo.','Area and uncertainty read from file.'):
      tr('Introduce el área y su incertidumbre si faltan en la tabla.','Enter the area and uncertainty if the table omits them.'));
  }
  by('file').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    const token=++loadId;
    by('pasted').value='';validate(false);
    if(f.size>2000000){setText('csvError',tr('Usa un CSV de hasta 2 MB.','Use a CSV of up to 2 MB.'));return}
    try{
      const data=await f.arrayBuffer();if(token!==loadId)return;
      const decoder=new TextDecoder('utf-8'),s=decoder.decode(data);
      by('pasted').value=s.includes('\ufffd')?new TextDecoder('windows-1252').decode(data):s;
      by('pasted').dataset.source=f.name;validate();
    }catch{setText('csvError',tr('No se pudo leer el archivo. Prueba a pegar la tabla.','Could not read the file. Try pasting the table.'))}
  };
  by('pasted').oninput=e=>{
    ++loadId;by('file').value='';e.target.dataset.source='';validate(false);
  };
  by('sample').onclick=()=>{
    ++loadId;by('file').value='';by('pasted').dataset.source=tr('Ejemplo','Sample');
    by('pasted').value=['Medida;DeltaT_C;epsilon_DeltaT_C;Q_W;epsilon_Q_W;A_m2;epsilon_A_m2',
      ...D.generate(D.initial(),17).map(q=>[q.num,q.x,q.dx,q.y,q.dy,.25,.0028].map(x=>sig(x,8)).join(';'))].join('\n');
    validate();
  };
  by('analyse').onclick=()=>{
    validate();
    if(!decoded)return;
    const area=decoded.A??parseNum(by('csvA').value),aerr=decoded.eA??parseNum(by('csvErr').value);
    if(!(area>0)||!(aerr>=0)||!Number.isFinite(area+aerr)||area>1e9||aerr>1e9||
       !Number.isFinite(D.analyse(decoded.data,area,aerr)?.error)){
      setText('csvError',tr('Comprueba el área positiva y su incertidumbre en m².','Check positive area and its uncertainty in m².'));return;
    }
    imported={...decoded,A:area,eA:aerr,name:by('pasted').dataset.source||tr('Datos pegados','Pasted data')};
    selected='file';csvBox.close();ui.open();
  };
  function source(){
    if(selected==='file'&&imported)return imported;
    const series=selected==='current'?current():S.stack[Number(selected)]||current();
    const p=series.params;
    return {data:points(series),A:p.area,eA:p.aerr,params:p,seed:series.seed,warnings:[],
      name:tr('Serie simulada','Simulated series')+' '+(series.seed+1)+' · '+fmt(p.wind,1)+' m/s · '+
        fmt(p.air,0)+' °C · h₀ = '+sig(p.hreal)+' '+unit};
  }
  function exportFile(withFit){
    const {A,eA,data}=source(),a=D.analyse(data,A,eA);
    if(!data.length||withFit&&!a)return;
    const header=['Medida','DeltaT_C','epsilon_DeltaT_C','Q_W','epsilon_Q_W','A_m2','epsilon_A_m2'];
    if(withFit)header.push('Q_ajuste_W','residuo_W');
    csv('conveccion_'+(withFit?'soluciones':'datos'),header,data.map((q,i)=>{
      const row=[q.num,q.x,q.dx,q.y,q.dy,A,eA];
      if(withFit)row.push(a.f.rows[i].pred,a.f.rows[i].r);
      return row;
    }));
  }
  by('quick').onclick=by('csv').onclick=()=>exportFile(false);
  by('sol').onclick=()=>exportFile(true);
  function historyPicker(){
    const other=S.stack.map((row,j)=>[j,row]).filter(([,row])=>serial(row)!==serial(current()));
    if(!other.length){by('experiment').textContent='';return}
    const opts=[['current',tr('Serie actual','Current series')],...other.map(([i,r])=>[i,
      '#'+(r.seed+1)+' · '+fmt(r.params.wind,1)+' m/s · '+fmt(r.params.area,2)+' m² · '+sig(r.params.hreal)+' '+unit+
      ' · '+r.params.air+' °C · '+r.log.length+'/9'])];
    by('experiment').innerHTML=select('pickSeries',tr('Series guardadas','Saved series'),opts,selected);
    by('pickSeries').onchange=e=>{selected=e.target.value;analyse()};
  }
  function records(a,data){
    by('csv').disabled=by('quick').disabled=!data.length;by('sol').disabled=!a;
    const n=80,start=index*n,rows=a?a.f.rows:data;
    const range=rows.slice(start,start+n);
    by('records').innerHTML=table(['#','ΔT (°C)','εΔT (°C)','Q (W)','εQ (W)',tr('Q ajuste (W)','Fitted Q (W)'),'r (W)','|r| > 2σ'],
      range.map(r=>{
        const cells=[r.num,...[r.x,r.dx,r.y,r.dy,r.pred,r.r].map(v=>fmt(v,4)),a?r.flag?tr('Sí','Yes'):'No':'—'];
        cells.flag=r.flag;return cells;
      }));
    by('listPages').innerHTML='';
    if(rows.length<=n)return;
    by('listPages').innerHTML=btn('prev',tr('Anterior','Previous'))+'<span>'+String(start+1)+'–'+(start+range.length)+
      ' / '+rows.length+'</span>'+btn('next',tr('Siguiente','Next'));
    by('prev').disabled=!index;by('next').disabled=start+n>=rows.length;
    by('prev').onclick=()=>{index--;records(a,data)};
    by('next').onclick=()=>{index++;records(a,data)};
  }


  function analyse(){
    const row=source(),{data,A,eA,params}=row;
    const a=D.analyse(data,A,eA),f=a?.f;
    const group=selected==='file';
    by('tabBench').setAttribute('aria-pressed',String(!group));
    by('tabFile').setAttribute('aria-pressed',String(group));by('tabFile').hidden=!imported;
    setText('seriesName',row.name);
    historyPicker();
    const warnings=[];
    if(row.warnings.length)warnings.push(tr('Comprueba ΔT = T₂ − T₁ en las filas ','Check ΔT = T₂ − T₁ in rows ')+row.warnings.join(', ')+'.');
    if(a&&a.h<=0)warnings.push(tr('La pendiente no da un coeficiente de convección positivo. Comprueba los signos y las unidades.',
      'This slope gives a non-positive convection coefficient. Check signs and units.'));
    setText('importMsg',warnings.join(' '));
    by('modelStats').innerHTML='<dl class="stats">'+item('A',pm(A,eA,'m²'))+
      (params?item(tr('h del modelo','Model h'),sig(D.h(params),5)+' '+unit):'')+
      item(tr('h experimental','Measured h'),a?pm(a.h,a.error,unit):'—')+
      item('R²',a?fmt(f.r2,5):'—')+item(tr('Medidas','Readings'),data.length)+'</dl>';
    setText('fitLaw',a?'Q = '+sig(f.a,5)+' ΔT '+(f.b<0?'−':'+')+' '+sig(Math.abs(f.b),5)+' · R² = '+fmt(f.r2,5):
      tr('Anota al menos tres medidas con distinta ΔT.','Log at least three readings at different ΔT.'));
    const series=[];
    if(params)series.push({points:[{x:0,y:0},{x:48,y:D.h(params)*A*48}],name:tr('Modelo','Model'),color:colors[2],style:'dash',inspect:false});
    if(f)series.push({points:f.line,color:colors[1],name:tr('Ajuste','Fit'),style:'line',inspect:false});
    series.push({points:(f?.rows||data).map(q=>({...q,label:'#'+q.num+' · '+sig(q.x,6)+' K · '+sig(q.y,6)+' W'})),color:colors[0],
      name:tr('Medidas','Readings')});
    plot('fitPlot',{x:'ΔT (°C)',y:'Q (W)',series,refs:[0]});
    by('fitSummary').innerHTML=f?summary({...f,flagged:[]},'W/K','W','m'):'';
    residuals('resPlot',f,'ΔT (°C)','r (W)');
    const context=['A = '+pm(A,eA,'m²')+(a?'    ·    h = '+pm(a.h,a.error,unit):''),
      MetData.equation(f,'Q','ΔT')];
    MetData.figure('fitPlot','conveccion-ajuste',tr('Potencia térmica y salto de temperatura','Heat flow and temperature difference'),context);
    MetData.figure('resPlot','conveccion-residuos',tr('Residuos del ajuste','Fit residuals'),
      [...context,f?'σ = '+sig(f.sigma,5)+' W    ·    2σ = '+sig(2*f.sigma,5)+' W':'']);
    setText('sigma',f?'σ = '+sig(f.sigma,5)+' W · 2σ = '+sig(2*f.sigma,5)+' W':'—');
    setText('fitFlags',!a?'':f.flagged.length?tr('Revisa las medidas ','Check readings ')+f.flagged.map(q=>q.num).join(', ')+'.':
      tr('Todos los puntos quedan dentro de la banda.','All readings fall within the band.'));
    by('fitFlags').classList.toggle('notice',!!f?.flagged.length);
    by('analysis').hidden=!a;
    if(a){
      by('uncertainties').innerHTML='<dl class="stats">'+item('Cₘ',sig(a.cm,5))+item('Cₐ',sig(a.ca,5))+'</dl>';
      const bar=(label,percent,color)=>`<div class="stack"><span>${label}</span>
        <div class="strip"><i style="width:${Number.isFinite(percent)?percent:0}%;background:${color}"></i></div>
        <strong>${Number.isFinite(percent)?fmt(percent,2)+' %':'—'}</strong></div>`;
      by('contribution').innerHTML=bar(tr('Pendiente','Slope'),a.pm,colors[0])+bar(tr('Área','Area'),a.pa,colors[1]);
      setText('dominant',!Number.isFinite(a.pm)?tr('Ambas contribuciones son nulas.','Both contributions vanish.'):
        Math.abs(a.pm-a.pa)<.01?tr('Las dos contribuciones son equivalentes.','Both contributions are equal.'):
        a.pm>a.pa?tr('Domina la incertidumbre de la pendiente. Prueba con más medidas o un intervalo mayor de ΔT.',
          'Slope uncertainty dominates. Try more readings or a wider ΔT range.'):
          tr('Domina la incertidumbre del área. Revisa las dimensiones y la precisión del instrumento.',
          'Area uncertainty dominates. Check dimensions and instrument precision.'));
      by('prediction').innerHTML='<dl class="stats">'+item('q″ = h ΔT',sig(a.flux,6)+' W/m²')+
        item('Q = h A ΔT',sig(a.q,6)+' W')+item('m ΔT + b',sig(a.q+f.b,6)+' W')+'</dl>';
    }
    index=0;records(a,data);
  }
  by('tabBench').onclick=()=>{selected='current';analyse()};
  by('tabFile').onclick=()=>{if(imported){selected='file';analyse()}};
  ui.onBook=()=>{analyse();by('book-body').scrollTop=0};
  lab=MetDuct(ui,()=>S,act,tick);
  probe=T3.setup({lab,ui,get:()=>S,settle,save,setText});
  refresh(true);
})();
