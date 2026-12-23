/* Curvas intensidad–duración–frecuencia. El ensayo virtual, la figura
 * orientativa y la serie asignada por el profesor se tratan por separado. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,pm,esc,plot,chart,residuals,csv,table,summary,colors,number}=MetData;
  const {btn,select,slider,dialog,eq,icon,syncSlider}=MetUI;
  const R=MetIDF,title=tr('Curvas IDF','IDF curves');
  const years=t=>t+tr(t===1?' año':' años',t===1?' year':' years');
  const periodOptions=R.periods.map(T=>[T,years(T)]);
  const speedOptions=[1,10,60,120,300].map(v=>[v,'×'+v]);
  const tools=btn('cut',tr('Interior','Section'))+btn('curves',tr('Curvas','Curves'));
  const views=[['bottle',tr('Frasco de Mariotte','Mariotte bottle')],['valve',tr('Grifo y boquilla','Valve and nozzle')],
    ['collector',tr('Embudo colector','Funnel')],['rocker',tr('Balancín','Tipping bucket')],
    ['tray',tr('Cubeta graduada','Collection tray')],['logger',tr('Registrador','Data logger')],['rear',tr('Soporte','Stand')]];
  const reading=`<small id="smallStatus"></small><b id="smallP"></b><small id="smallCount"></small>`;
  const canvas=id=>`<canvas class="idf-chart" id="${id}" role="img" aria-label="${tr(
    'Intensidad de lluvia en función de la duración, para seis periodos de retorno.','Rainfall intensity against duration for six return periods.')}" tabindex="0"></canvas>`;
  const panel=`<section class="control-card" id="miniCard">
      <div class="row spread" id="miniTop"><h3>${title}</h3>${btn('inspect',tr('Ampliar','Enlarge'),'','zoom')}</div>
      ${canvas('mini')}
      <p class="text-note">${tr('Toca una curva para elegir el periodo de retorno y la duración.','Tap a curve to set the return period and duration.')}</p>
    </section>
    <section class="control-card" id="conditions">
      <h3>${tr('Episodio de lluvia','Rainfall event')}</h3>
      <div class="row spread"><label for="period">${tr('Periodo de retorno','Return period')}</label>${select('period',tr('Periodo de retorno','Return period'),periodOptions,15)}</div>
      ${slider('length',tr('Duración','Duration'),5,60,1,30,' min')}
      <div class="row values"><span>${tr('Intensidad','Intensity')} <b id="I"></b></span><span>${tr('Total','Total')} <b id="P"></b></span></div>
      <div class="progress"><i id="timeBar"></i></div>
      <div class="row spread"><b id="clock"></b><span id="recLabel"></span></div>
      <div class="row">${btn('start',tr('Iniciar','Start'),'primary','play')}${select('speed',tr('Velocidad del reloj','Playback speed'),speedOptions,60)}${btn('zero','', '','reset',tr('Vaciar y poner a cero','Drain and reset'))}</div>
      <div class="row even">${btn('tip',tr('Un vuelco','One tip'))}${btn('finish',tr('Completar','Complete'))}</div>
    </section>
    <section class="control-card" id="readCard"><h3>${tr('Pluviómetro','Rain gauge')}</h3>
      <div class="row values"><span>${tr('Registro','Reading')} <b id="gaugeP"></b></span><span>${tr('Impulsos','Pulses')} <b id="n"></b></span></div>
      <div class="row spread"><span class="note">${tr('Agua vertida','Water delivered')}</span><b id="out"></b></div>
    </section>`;


  const guide=tr(`<h2>¿Cuánta agua cae en media hora?</h2>
    <p>En «Curvas» elige una duración y un periodo de retorno. Desplaza el marcador o usa las flechas. Compara dos episodios con la misma intensidad o la misma duración.</p>
    <h2>1. Lee la intensidad</h2>
    <p>Una curva IDF da la intensidad media I según la duración t. En el modelo de máximos anuales, un periodo de retorno T implica una probabilidad de igualar o superar esa intensidad de 1/T cada año, si el clima permanece estacionario.</p>
    <p>Con T = 50 años la probabilidad anual es del 2 %. Pueden darse dos episodios así en años consecutivos.</p>`,
    `<h2>How much rain falls in half an hour?</h2>
    <p>In “Curves”, choose a duration and a return period. Move the marker or use the arrow keys. Compare two events of equal intensity or duration.</p>
    <h2>1. Read the intensity</h2>
    <p>An IDF curve gives the mean rainfall intensity I as a function of duration t. In an annual maxima model under stationary conditions, return period T corresponds to an annual probability 1/T of reaching or exceeding this intensity.</p>
    <p>For T = 50 years, the annual probability is 2%. Such events can occur in consecutive years.</p>`)+
    eq(String.raw`P\,(\mathrm{mm})=I\,(\mathrm{mm/h})\,\frac{t\,(\mathrm{min})}{60}`)+
    tr(`<p>1 mm equivale a 1 L/m². Si lees la figura en mm/min, multiplica la intensidad por 60 para trabajar en mm/h.</p>
    <h2>2. Comprueba el volumen</h2>
    <p>Pulsa «Iniciar». El frasco de Mariotte mantiene el caudal constante mientras el extremo inferior del tubo de aire está sumergido. Un milímetro de lluvia sobre la boca de 200 cm² equivale a 20 mL de agua.</p>
    <p>Pulsa «Un vuelco». El llenado se acelera hasta llegar a 4 mL y el giro se muestra a cámara lenta. Al pasar por el centro, el imán acciona el contacto del contador. Cada impulso suma 0,2 mm.</p>
    <p>Puedes iniciar y pausar el ensayo girando la válvula roja con la rueda. «Interior» abre la carcasa. Con «Acercar» puedes inspeccionar el embudo, la escala del frasco, el contador y el desagüe. Arrastra para girar. Usa la rueda o dos dedos para acercarte.</p>
    <p>«Completar» calcula el episodio hasta que termina de drenar. El resultado pasa a «Datos». Compara la lluvia prevista con la registrada y busca el agua que queda en la última cazoleta.</p>
    <h2>3. Analiza los datos del grupo</h2>
    <p>En «Datos → Ajuste IDF» escribe o importa las diez medidas asignadas y el valor conocido de b. Trabaja con t y b en minutos e I en mm/h. Escribe cero en εb si b es exacto.</p>`,
    `<p>1 mm is equivalent to 1 L/m². If you read the figure in mm/min, multiply the intensity by 60 to work in mm/h.</p>
    <h2>2. Check the volume</h2>
    <p>Press “Start”. The Mariotte bottle keeps the flow rate constant while the lower end of the air inlet remains submerged. One millimetre of rain on a 200 cm² opening corresponds to 20 mL.</p>
    <p>Press “One tip” to speed up filling to 4 mL, then follow the tipping motion in slow motion. The magnet actuates the contact as it crosses the centre. Each pulse adds 0.2 mm.</p>
    <p>Turn the red valve with the mouse wheel to start or pause the run. “Section” opens the housing. Select a detail under “Zoom in”. Drag to orbit and use the wheel or pinch to zoom.</p>
    <p>“Complete” calculates the event through to drainage and records it in “Data”. Compare the expected and recorded rainfall. Find any water left in the last bucket.</p>
    <h2>3. Analyse group data</h2>
    <p>In “Data → IDF fit” enter or import your ten assigned readings and the known value b. Use minutes for t and b and mm/h for I. Set εb to zero if b is exact.</p>`)+
    eq(String.raw`I(t)=\frac{a}{(t+b)^c},\quad P=\frac{It}{60}`)+
    eq(String.raw`\ln I=-c\,\ln(t+b)+\ln a`)+
    tr(`<p>Examina los residuos junto con R². ¿Hay un patrón? Calcula I y P para 30 min. ¿Qué cambia en una red de drenaje si se escoge una curva de mayor periodo de retorno?</p>
    <h2>Procedencia y límites</h2>
    <p class="note">Las seis curvas se ajustan a lecturas aproximadas de la <a href="fichas/ver/curvas-idf-img1.jpg" target="_blank" rel="noopener">figura de la práctica</a> entre 5 y 60 min. Para estos ejemplos se fija b = 10 min. Los errores de lectura propuestos son orientativos. Utiliza la figura y los datos que haya asignado el profesor para tu entrega.</p>
    <p class="note">El banco de calibración ilustra la medición. Usa las dimensiones de captación y vuelco de la variante de 4 cm³ del pluviómetro 15189. El modelo adopta 0,30 s de tiempo muerto efectivo según el orden de magnitud del ensayo de 400 mL. El flujo y el vaciado se representan de forma simplificada. Se omiten evaporación, viento y salpicaduras.</p>`,
    `<p>Inspect residuals together with R². Do they show a pattern? Calculate I and P for 30 min. How would a longer return period affect drainage design?</p>
    <h2>Sources and limitations</h2>
    <p class="note">The six curves are fitted to approximate readings from the 5–60 min section of the <a href="fichas/ver/curvas-idf-img1.jpg" target="_blank" rel="noopener">lab figure</a>. The examples assume b = 10 min and illustrative reading errors. Use the figure and data assigned by your instructor for your report.</p>
    <p class="note">The virtual bench illustrates calibration using the collecting area and bucket volume of the 4 cm³ variant of rain gauge 15189. A simplified effective dead time of 0.30 s is consistent with the order of magnitude of the 400 mL test. Flow and drainage are approximate. Wind, evaporation and splashing are neglected.</p>`);


  const field=(id,label)=>`<label class="grid-field">${label}<input type="text" inputmode="decimal" id="${id}" maxlength="24" autocomplete="off"></label>`;
  const book=`<section class="panel">
       <div class="row spread"><div class="tabs">${btn('benchTab',tr('Pluviómetro','Gauge'))}${btn('seriesTab',tr('Ajuste IDF','IDF fit'))}</div>
        ${btn('load',tr('Importar datos','Import data'))}</div></section>
    <div id="labHistory">
      <section class="panel" id="benchSummary">
        <h2>${tr('Balance de agua del ensayo','Water balance of this run')}</h2>
        <div id="summary"></div>
        <div class="row spread">
          <div class="note" id="ending"></div>${btn('backToRig',tr('Volver al ensayo','Back to run'))}
        </div>
      </section>
      <section class="panel">
        <div class="row spread"><h2>${tr('Episodios terminados','Completed runs')}</h2>${btn('forget',tr('Borrar registro','Clear log'))}</div>
        <div id="episodes"></div>
        <p class="note">${tr('P es la precipitación prevista. El pluviómetro registra N × 0,2 mm. La columna ΔP indica la diferencia P − registro. Divídela en dos partes, el agua que queda en la cazoleta y la que se escapa durante los vuelcos.',
          'P is the expected rainfall. The gauge records N × 0.2 mm. ΔP is P minus the reading. Separate the water left in the bucket from water lost during tipping.')}</p>
      </section>
      <div class="book-grid">
        <section class="panel"><h2>${tr('Agua prevista y medida','Expected and measured rainfall')}</h2><div id="comparison"></div></section>
        <section class="panel"><h2>${tr('Del caudal al recuento','From flow rate to count')}</h2>
          <div id="conversion"></div>
          <p>${tr('El registrador cuenta un impulso al cruzar el balancín por el centro. La botella alimenta el embudo a caudal constante hasta que se cierra la válvula. Después, aún queda agua en tránsito.',
            'The logger counts one pulse when the bucket crosses the centre. The bottle feeds the funnel at a constant rate until the valve closes. Water still in transit then reaches the bucket.')}</p>
          <p class="note">${tr('Prueba dos episodios con periodos de retorno distintos y duraciones iguales. ¿Cómo varía la fracción de agua que el instrumento no registra?',
            'Try two events with the same duration but different return periods. How does the fraction missed by the gauge change?')}</p>
        </section>
      </div>
    </div>
    <div id="analysis" hidden>
      <div class="book-grid">
        <section class="panel">
          <div class="row spread"><h2>${tr('Serie de medidas','Rainfall series')}</h2>${btn('sample',tr('Cargar ejemplo','Load example'))}</div>
          <p id="groupName" class="note"></p>
          <div id="factors" class="row">${field('returnT',tr('T (años)','T (years)'))}${field('known','b (min)')}${field('errorB','εb (min)')}</div>
          <div id="editor" class="table-wrap"></div>
          <div class="row spread">${btn('moreRow',tr('Añadir fila','Add row'),'','add')}${btn('clearRows',tr('Vaciar tabla','Clear table'))}</div>
          <p id="fitError" class="notice" role="status"></p>
          <p class="note">${tr('Edita las medidas del ejemplo o pega las de tu grupo en «Importar datos». El ajuste emplea los valores sin redondear.',
            'Edit the example or paste group data via “Import data”. The fit uses unrounded values.')}</p>
        </section>
        <section class="panel result">
          <h2>${tr('Intensidad y duración','Intensity and duration')}</h2>
          <div id="curvePlot"></div>
          <div id="curveStats"></div>
          <p id="issues" class="notice"></p>
          <h3>${tr('Estimación a 30 minutos','Estimate at 30 minutes')}</h3>
          <div id="estimation"></div>
          <div id="estimateWarn" class="notice"></div>
        </section>
      </div>
      <div class="book-grid result">
        <section class="panel"><h2>${tr('Linealización','Linearisation')}</h2>
          <div id="fitLaw"></div><div id="fitPlot"></div><div id="fitSummary"></div>
          <p class="note">${tr('Las barras indican los errores propagados. Las incertidumbres de m y n son los errores estándar del ajuste ordinario sin ponderar. El mismo valor de b interviene en todos los puntos.',
            'Bars show propagated errors. Uncertainties of m and n are standard errors from unweighted least squares. The same b enters every point.')}</p>
        </section>
        <section class="panel"><h2>${tr('Residuos del ajuste','Fit residuals')}</h2>
          <div id="resPlot"></div>
          <p>${tr('Busca cambios de signo, curvatura o una dispersión que crezca con la duración. ¿Qué indica el patrón acerca del valor de b o de la forma del modelo?',
            'Look for changes of sign, curvature or scatter increasing with duration. What might this tell you about b or the chosen model?')}</p>
        </section>
      </div>
      <section class="panel result">
        <div class="row spread"><h2>${tr('Cálculo e incertidumbres','Calculation and uncertainties')}</h2>
          <label>${tr('Medida','Reading')} <select id="rowIndex"></select></label></div>
        <div id="workings"></div>
        <div id="converted"></div>
      </section>
    </div>`;
  const ui=MetUI.page({name:'Curvas IDF',heading:title,views,tools,panel,guide,reading,book,
    bookActions:btn('csv','CSV','','save'),sheet:'curvas-idf',
    alt:tr('Frasco de calibración con llave de aguja sobre pluviómetro de balancín conectado a un contador de impulsos.',
      'Constant-head bottle and needle valve over a tipping-bucket rain gauge connected to a pulse logger.')});
  const expanded=dialog('expanded',tr('Intensidad, duración y frecuencia','Intensity, duration and frequency'),
    `<div class="row spread">
      <label class="units">${tr('Intensidad','Intensity')} ${select('scale',tr('Unidad de intensidad','Intensity unit'),[[1,'mm/h'],[60,'mm/min']],1)}</label>
      <span class="note">${tr('Periodo de retorno · T','Return period · T')}</span>
    </div><div class="legend">${R.periods.map((T,i)=>btn('pick'+T,`<i style="background:${colors[i]}"></i>${years(T)}`)).join('')}</div>
    ${canvas('large')}
    <div id="prediction"></div>
    <div class="row">${slider('tPlot',tr('Duración','Duration'),5,60,1,30,' min')}
      ${btn('use',tr('Llevar al banco','Apply to bench'),'primary')}</div>
    <p class="note">${tr('Arrastra sobre las curvas. Las cruces señalan lecturas aproximadas de la figura y las líneas muestran el ajuste con b = 10 min. Las flechas cambian t y T.',
      'Drag over the curves. Crosses are approximate readings from the figure and lines show the fit with b = 10 min. Use the arrow keys to change t and T.')}</p>`);
  const imp=dialog('groupImport',tr('Importar una serie IDF','Import an IDF series'),
    `<p>${tr('Selecciona un archivo CSV o pega columnas de una hoja de cálculo. Orden sin cabecera','Choose a CSV file or paste spreadsheet data. Order without headers')} <b>t (min), εt, I (mm/h), εI</b>.</p>
      <input type="file" id="importFile" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values">
      <label class="grid-field">${tr('Datos del grupo','Group readings')}<textarea id="pasted" spellcheck="false" maxlength="100000" rows="8"></textarea></label>
      <div class="row">${field('groupT',tr('T (años)','T (years)'))}${field('groupB','b (min)')}${field('groupDB','εb (min)')}</div>
      <p class="note">${tr('Si el archivo incluye periodo de retorno, b o εb, se usarán sus valores. Solo se sustituye la tabla de ajuste cuando la serie es válida. El archivo se lee en este dispositivo.',
        'Return period, b and εb from the file take precedence. Only a valid series replaces the fit table. Files are read on this device.')}</p>
      <p class="notice" id="fileError" role="alert"></p>
      <div class="row">${btn('readGroup',tr('Usar esta serie','Use this series'),'primary end')}</div>`);


  const key='mcl-idf-v1';
  const string=v=>String(v).replace('.',en?'.':',');
  const keys=['t','dt','I','dI'],labels=['t (min)','εt (min)','I (mm/h)','εI (mm/h)'];
  function series(u,source='',sample=false){
    return {T:string(u.T),b:string(u.b),db:string(u.db),source,sample,
      rows:u.rows.map(q=>keys.map(k=>string(q[k])))};
  }
  const example=T=>series(R.example(T),'',true);
  const initial=()=>({run:R.run(15,30),time:0,cut:true,running:false,speed:60,
    stop:null,history:[],data:example(15),tab:'bench'});
  let s=initial(),lab,selected=null,fitResult=null,reviewRow=1,lastStore=0;
  function save(){
    const {run,time,cut,speed,history,data,tab}=s;
    try{sessionStorage.setItem(key,JSON.stringify({T:run.T,t:run.t,time,cut,speed,history,data,tab}))}catch{}
  }
  function validRun({T,t}){
    return R.periods.includes(T)&&Number.isInteger(t)&&t>=5&&t<=60;
  }
  try{
    const v=JSON.parse(sessionStorage.getItem(key));
    if(v&&validRun(v)&&v.history.every(validRun)&&v.data.rows.length<=100&&
      v.data.rows.every(r=>Array.isArray(r)&&r.length===4&&r.every(x=>typeof x==='string'))){
      const run=R.run(v.T,v.t);
      s={...s,run,history:v.history,data:v.data,tab:v.tab==='series'?'series':'bench',
        speed:speedOptions.some(([x])=>x===v.speed)?v.speed:s.speed,
        cut:!!v.cut,time:R.clamp(+v.time||0,run.end)};
    }
  }catch{}
  window.addEventListener('pagehide',save);
  ui.beforeChange=apply=>{save();apply()};
  const stats=list=>'<dl class="stats">'+list.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
  const ended=()=>s.time>=s.run.end;
  const setText=(id,text)=>{if(by(id).textContent!==String(text))by(id).textContent=text};
  function showReading(){
    const {run,time}=s,z=run.state(time);
    const mm=fmt(z.mm,1)+' mm',pulses=z.count+tr(z.count===1?' impulso':' impulsos',z.count===1?' pulse':' pulses');
    const filling=s.stop!==null&&time<s.tipAt;
    const status=ended()?tr('Terminado','Finished'):!time&&!s.running?tr('Preparado','Ready'):!s.running?tr('En pausa','Paused'):
      filling?tr('Llenado','Filling'):s.stop!==null?tr('Vuelco ×0,2','Tip ×0.2'):!z.controlled?tr('Desagüe','Draining'):tr('Midiendo','Running');
    setText('smallP',mm);setText('smallStatus',status);setText('smallCount',pulses);
    setText('clock',R.clock(z.clock)+' / '+R.clock(run.duration));
    setText('recLabel',filling?fmt(z.left,2)+' / 4 mL':status);
    by('timeBar').style.width=100*z.clock/run.duration+'%';
    setText('gaugeP',mm);setText('n',z.count);setText('out',fmt(z.stored,1)+' mL');
    by('tip').disabled=s.stop!==null||run.next(time)===null;
    lab?.draw();
  }
  function refresh(){
    const r=s.run;
    by('period').value=r.T;by('length').value=r.t;syncSlider('length');
    by('period').disabled=by('length').disabled=s.running;
    for(const node of document.querySelectorAll('button[data-adjust="length"]'))node.disabled=s.running;
    by('cut').setAttribute('aria-pressed',String(s.cut));
    by('start').innerHTML=icon(s.running?'pause':'play',16)+(s.running?tr('Pausa','Pause'):ended()?tr('Repetir','Repeat'):s.time?tr('Seguir','Resume'):tr('Iniciar','Start'));
    by('finish').disabled=ended();
    by('speed').value=s.speed;by('speed').disabled=s.stop!==null;
    setText('I',fmt(r.I,2)+' mm/h');setText('P',fmt(r.P,2)+' mm');
    ui.count(s.history.length);
    showReading();paint('mini');save();
  }
  function setRun(T,t){
    if(T===s.run.T&&t===s.run.t)return;
    const partial=s.time>0&&!ended();
    s.run=R.run(T,t);s.time=0;s.running=false;s.stop=null;
    if(s.data.sample)s.data=example(T);
    refresh();
    if(partial)ui.msg(tr('Nuevo episodio. Se ha vaciado el pluviómetro.','New event. The gauge was drained.'));
  }
  function finish(){
    if(ended())return;
    s.time=s.run.end;s.running=false;s.stop=null;
    s.history.push({T:s.run.T,t:s.run.t});
    refresh();
    ui.msg(tr('Episodio guardado en Datos.','Event saved in Data.'),2600);
  }
  function action(k){
    if(k==='play'){
      if(ended())s.time=0;
      s.running=!s.running;s.stop=null;
    }
    if(k==='reset'){
      s.time=0;s.running=false;s.stop=null;
    }
    if(k==='cut')s.cut=!s.cut;
    if(k==='tip'){
      const next=s.run.next(s.time);if(next===null||s.stop!==null)return;
      // Mostrar todo el llenado. En el último cuarto de segundo y el
      // vuelco el reloj se ralentiza sin saltos ni pulsos duplicados.
      s.tipAt=next;
      s.rate=Math.max(.2,(next-.25-s.time)/1.52);
      s.stop=Math.min(next+.68,s.run.end);
      s.running=true;s.cut=true;
      lab.B.focus('rocker');
    }
    if(k==='finish'){finish();return}
    refresh();
  }
  function tick(dt,ts){
    if(!s.running||document.querySelector('dialog[open]')||document.body.classList.contains('guide-on'))return false;
    const slow=s.stop!==null;
    let next=s.time+dt*s.speed;
    if(slow){
      // Reservar al menos cinco muestras para el giro de la cazoleta,
      // incluso si el controlador gráfico se queda atrás en el llenado.
      const tipping=s.time>=s.tipAt-.06&&s.time<s.tipAt+R.dead;
      const step=Math.min(tipping?.265:.48,dt);
      const fast=Math.min(step,Math.max(0,s.tipAt-.25-s.time)/s.rate);
      next=s.time+fast*s.rate+(step-fast)*.2;
    }
    if(next>=s.run.end&&(!slow||s.stop>=s.run.end)){finish();return false}
    if(slow&&next>=s.stop){
      s.time=s.stop;s.running=false;s.stop=null;
      refresh();return false;
    }
    s.time=next;
    showReading();
    if(ts-lastStore>2500){lastStore=ts;save()}
    return true;
  }
  by('period').onchange=e=>setRun(+e.target.value,s.run.t);
  by('length').oninput=e=>setRun(s.run.T,+e.target.value);
  by('speed').onchange=e=>{s.speed=+e.target.value;save()};
  for(const [id,k] of [['start','play'],['finish','finish'],['tip','tip'],['cut','cut'],['zero','reset']])by(id).onclick=()=>action(k);
  ui.onReset=()=>{
    const reset=()=>{
      s=initial();reviewRow=1;refresh();lab.B.focus('');
    };
    if(s.history.length||!s.data.sample||s.time>0)ui.confirm(tr('Se borrarán los episodios, la tabla de ajuste y el ensayo en curso.','Clear the logged events, the fit table and the current run?'),reset);
    else reset();
  };
  document.addEventListener('close',()=>lab?.B.redraw(),true);
  new MutationObserver(()=>lab?.B.redraw()).observe(document.body,{attributes:true,attributeFilter:['class']});


  // Vista IDF. La figura se traza en unidades de precipitación. El cambio
  // de escala modifica las etiquetas, no el caudal del episodio.
  function geometry(id){
    const c=by(id),w=c.clientWidth,h=c.clientHeight;
    const full=id==='large',l=full&&w>440?66:34,r=w-(full?18:8),a=full?26:19,b=h-(full?42:25);
    const X=t=>l+(r-l)*(t-5)/55,Y=i=>b-(b-a)*i/300;
    return {full,c,w,h,l,r,a,b,X,Y};
  }
  function paint(id){
    const {full,c,w,h,l,r,a,b,X,Y}=geometry(id);
    if(w<36||h<50)return;
    const k=full&&selected?selected:s.run;
    const scale=full?+by('scale').value:1;
    const dpr=Math.min(devicePixelRatio||1,2),ctx=c.getContext('2d');
    c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
    ctx.scale(c.width/w,c.height/h);
    const style=getComputedStyle(c),paper=style.getPropertyValue('--paper'),line=style.getPropertyValue('--line'),
      ink=style.getPropertyValue('--ink'),mute=style.getPropertyValue('--mute');
    const font=full?(w>=540?14:12):(h<170?10.5:11.5);
    ctx.font=font+'px system-ui';ctx.textBaseline='middle';
    const segment=(x0,y0,x1,y1)=>{ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke()};
    ctx.strokeStyle=line;ctx.fillStyle=mute;ctx.lineWidth=1;
    ctx.textAlign='right';
    const step=h<170?100:scale===60?60:50;
    for(let i=0;i<=300;i+=step){const y=Y(i);segment(l,y,r,y);ctx.fillText(String(i/scale),l-5,y)}
    ctx.textAlign='center';
    for(let t=5;t<=60;t+=5){
      const x=X(t);
      if(t%10===0||t===5||w>510){
        segment(x,a,x,b);
        if(w>194||t!==10)ctx.fillText(String(t),x,b+font*.98);
      }
    }
    ctx.strokeStyle=mute;segment(l,a,l,b);segment(l,b,r,b);
    ctx.fillStyle=ink;ctx.textAlign='left';
    ctx.fillText('I ('+(scale===60?'mm/min':'mm/h')+')',l+3,a-11);
    if(full){ctx.textAlign='center';ctx.fillText('t (min)',(l+r)/2,h-9)}
    else{ctx.textAlign='right';ctx.fillText('t (min)',r-3,a-11)}
    const active=R.curve(k.T);
    ctx.save();ctx.beginPath();ctx.rect(l-4,a-4,r-l+8,b-a+8);ctx.clip();
    for(const curve of [...R.curves.filter(d=>d!==active),active]){
      const chosen=curve===active;
      ctx.strokeStyle=colors[R.periods.indexOf(curve.T)];
      ctx.globalAlpha=chosen?1:full?.86:.64;
      ctx.lineWidth=chosen?full?3:2.5:full?1.65:1.26;
      ctx.beginPath();
      for(let j=0;j<=110;j++){
        const t=5+j*.5,x=X(t),y=Y(curve.intensity(t));
        if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y);
      }
      ctx.stroke();
      if(full&&chosen){
        ctx.lineWidth=1.6;
        for(const v of curve.data){
          const x=X(v.t),y=Y(v.I);
          segment(x-3,y-3,x+3,y+3);segment(x-3,y+3,x+3,y-3);
        }
      }
    }
    ctx.restore();
    const x=X(k.t),y=Y(k.I),color=colors[R.periods.indexOf(k.T)];
    ctx.strokeStyle=color;ctx.lineWidth=1.46;
    ctx.setLineDash([4,3]);segment(l,y,x,y);segment(x,y,x,b);ctx.setLineDash([]);
    ctx.fillStyle=paper;ctx.lineWidth=2.7;
    ctx.beginPath();ctx.arc(x,y,full?5.3:4,0,Math.PI*2);ctx.fill();ctx.stroke();
    if(full&&w>300){
      const caption=k.t+' min   ·   '+fmt(k.I/scale,scale===1?2:3)+(scale===1?' mm/h':' mm/min');
      const width=ctx.measureText(caption).width+18,left=R.clamp(x-width/2,w-width);
      const top=y<65?y+14:y-42;
      ctx.fillStyle=paper;ctx.fillRect(left,top,width,27);
      ctx.strokeStyle=color;ctx.lineWidth=1.2;ctx.strokeRect(left,top,width,27);
      ctx.fillStyle=ink;ctx.textAlign='center';ctx.fillText(caption,left+width/2,top+13.5);
    }
    c.setAttribute('aria-label',title+'. '+years(k.T)+', '+k.t+' min, '+fmt(k.I,2)+' mm/h. '+
      tr('Flechas izquierda y derecha para la duración. Arriba y abajo para el periodo.','Use left and right for duration. Up and down for return period.'));
  }
  function preview(T,t){
    selected=R.run(T,t);
    by('prediction').innerHTML=stats([['I',fmt(selected.I,2)+' mm/h'],['I / 60',fmt(selected.I/60,4)+' mm/min'],
      ['P',fmt(selected.P,2)+' mm'],[tr('Agua por m²','Water per m²'),fmt(selected.P,2)+' L']]);
    for(const v of R.periods)by('pick'+v).setAttribute('aria-pressed',String(T===v));
    by('tPlot').value=t;syncSlider('tPlot');
    paint('large');
  }
  for(const id of ['mini','large']){
    const node=by(id),full=id==='large';
    const change=(T,t)=>full?preview(T,t):setRun(T,t);
    const move=e=>{
      if(!full&&s.running)return;
      const {l,r,a,b}=geometry(id),rect=node.getBoundingClientRect();
      const t=5+Math.round(R.clamp((e.clientX-rect.left-l)/(r-l))*55);
      const i=300*R.clamp((rect.top+b-e.clientY)/(b-a));
      const d=q=>Math.abs(q.intensity(t)-i);
      const T=R.curves.reduce((best,q)=>d(q)<d(best)?q:best).T;
      change(T,t);
    };
    node.onpointerdown=e=>{
      if(e.isPrimary&&e.button===0){node.setPointerCapture(e.pointerId);move(e)}
    };
    node.onpointermove=e=>{if(node.hasPointerCapture(e.pointerId))move(e)};
    node.onkeydown=e=>{
      if((!full&&s.running)||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const {T,t}=full?selected:s.run,j=R.periods.indexOf(T);
      const k=e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0;
      const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
      change(R.periods[R.clamp(j+k,5)],5+R.clamp(t-5+d,55));
    };
    new ResizeObserver(()=>paint(id)).observe(node);
  }
  by('curves').onclick=by('inspect').onclick=()=>{
    expanded.showModal();preview(s.run.T,s.run.t);
  };
  by('scale').onchange=()=>paint('large');
  for(const T of R.periods)by('pick'+T).onclick=()=>preview(T,selected.t);
  by('tPlot').oninput=e=>preview(selected.T,+e.target.value);
  by('use').onclick=()=>{setRun(selected.T,selected.t);expanded.close()};


  function episodes(){
    return s.history.map(({T,t},j)=>{
      const r=R.run(T,t),z=r.state(r.end);
      return [j+1,T,t,r.I,r.P,z.count,z.mm,r.P-z.mm,r.ml,z.drain,z.left,z.lost];
    });
  }
  function showBench(){
    const r=s.run,z=r.state(s.time);
    const held=z.f===1?z.left:R.pool(4,z.tilt*R.pan.angle,-z.side).ml;
    by('summary').innerHTML=stats([['T',years(r.T)],['t',r.t+' min'],['I',fmt(r.I,3)+' mm/h'],
      [tr('Total previsto','Event total'),fmt(r.P,3)+' mm'],[tr('Transcurrido','Elapsed'),R.clock(z.clock)],
      [tr('Vertido','Supplied'),fmt(z.stored)+' mL'],[tr('En tránsito hacia el balancín','In transit to bucket'),fmt(z.inFlight)+' mL'],
      [tr('En cazoleta','In bucket'),fmt(held)+' mL'],[tr('Hacia el desagüe','Discharged'),fmt(z.stored-z.inFlight-held)+' mL'],
      [tr('Registro','Reading'),z.count+' × '+fmt(R.tip,1)+' mm = '+fmt(z.mm,1)+' mm']]);
    setText('ending',ended()?tr('Ensayo terminado.','Completed run.'):tr('Se guardará al terminar el ensayo.','The event will be saved when it ends.'));
    const list=episodes();
    const h=['#',tr('T (años)','T (years)'),'t (min)','I (mm/h)','P (mm = L/m²)','N',
      tr('Registro (mm)','Reading (mm)'),'ΔP (mm)',tr('Vertido (mL)','Supplied (mL)'),
      tr('Cubeta (mL)','Tray (mL)'),tr('Cazoleta (mL)','Bucket (mL)'),tr('En vuelcos (mL)','During tipping (mL)')];
    by('episodes').innerHTML=table(h,list.map(row=>row.map((v,i)=>[0,1,2,5].includes(i)?v:fmt(v,i===6?1:3))),
      tr('Pulsa «Completar» en el banco para registrar un episodio.','Select “Complete” on the bench to log an event.'));
    by('csv').disabled=by('forget').disabled=!list.length;
    const series=[4,6].map((k,i)=>({name:i?tr('Registrada','Recorded'):tr('Prevista','Expected'),
      points:list.map(row=>({x:row[0],y:row[k],label:'#'+row[0]+' · '+years(row[1])+' · '+row[2]+' min · '+fmt(row[k],i?1:3)+' mm'})),
      square:i===0,radius:i===0?4.5:3,color:colors[i]}));
    plot('comparison',{x:tr('Episodio','Event'),y:'P (mm)',ymin:0,xmin:.5,xmax:list.length+.5,series});
    by('conversion').innerHTML=`<p>${tr('Altura prevista','Expected depth')}</p><p>P = ${fmt(r.I,3)} mm/h × (${r.t} / 60) h ≈ <strong>${fmt(r.P,3)} mm</strong></p>
      <p>V = ${fmt(r.P,3)} L/m² × ${fmt(.02,3)} m² ≈ <strong>${fmt(r.ml,1)} mL</strong></p>
      <p>q = ${fmt(r.ml,1)} mL / ${r.duration} s ≈ <strong>${fmt(r.q,4)} mL/s</strong></p>
      <p>${tr('Entre dos vuelcos','Between successive tips')} · 4 mL / q + ${fmt(R.dead,2)} s ≈ <strong>${fmt(r.period,2)} s</strong></p>`;
  }
  by('forget').onclick=()=>ui.confirm(tr('Se borrarán los episodios terminados. Se conservará la serie de ajuste IDF.','Clear completed events? The IDF data series will be kept.'),
    ()=>{s.history=[];ui.count(0);showBench();save()},tr('Borrar','Clear'),tr('Borrar registro','Clear log'));
  by('backToRig').onclick=ui.close;
  function changeTab(tab){
    const bench=tab==='bench';
    s.tab=tab;
    by('labHistory').hidden=!bench;by('analysis').hidden=bench;
    by('benchTab').setAttribute('aria-pressed',String(bench));by('seriesTab').setAttribute('aria-pressed',String(!bench));
    if(bench)showBench();else editor();
    by('book-body').scrollTop=0;save();
  }
  by('benchTab').onclick=()=>changeTab('bench');
  by('seriesTab').onclick=()=>changeTab('series');
  ui.onBook=()=>changeTab(s.tab);
  function editor(){
    const data=s.data;
    by('returnT').value=data.T;by('known').value=data.b;by('errorB').value=data.db;
    by('editor').innerHTML='<table><thead><tr><th>#</th>'+labels.map(v=>'<th scope="col">'+v+'</th>').join('')+'<th></th></tr></thead><tbody>'+
      data.rows.map((r,j)=>'<tr><td>'+(j+1)+'</td>'+r.map((v,i)=>`<td><input aria-label="${labels[i]} · ${j+1}" data-r="${j}" data-k="${i}" maxlength="24" type="text" inputmode="decimal" autocomplete="off" value="${esc(v)}"></td>`).join('')+
        '<td>'+btn('delete'+j,'','','x',tr('Quitar medida ','Remove reading ')+(j+1))+'</td></tr>').join('')+'</tbody></table>';
    data.rows.forEach((r,j)=>{
      by('delete'+j).onclick=()=>{s.data.rows.splice(j,1);own();editor()};
    });
    by('moreRow').disabled=data.rows.length>=100;
    by('rowIndex').innerHTML=data.rows.map((q,i)=>'<option>'+(i+1)+'</option>').join('');
    reviewRow=Math.max(1,Math.min(reviewRow,data.rows.length));by('rowIndex').value=reviewRow;
    calculate();
  }
  function own(){
    s.data.sample=false;save();
  }
  by('rowIndex').onchange=e=>{reviewRow=+e.target.value;worked()};
  by('editor').oninput=e=>{
    const {r,k}=e.target.dataset;
    if(r===undefined)return;
    s.data.rows[r][k]=e.target.value;
    own();calculate();
  };
  for(const [id,k] of [['returnT','T'],['known','b'],['errorB','db']])by(id).oninput=e=>{
    s.data[k]=e.target.value;own();calculate();
  };
  function replace(next){
    const apply=()=>{s.data=next;reviewRow=1;editor();save()};
    if(!s.data.sample&&s.data.rows.some(row=>row.some(Boolean)))ui.confirm(
      tr('Se sustituirán los datos del ajuste. El registro del pluviómetro se conservará.','Replace the IDF data series? Rain gauge records will be kept.'),
      apply,tr('Sustituir','Replace'),tr('Cambiar serie','Change series'));
    else apply();
  }
  by('sample').onclick=()=>replace(example(s.run.T));
  by('clearRows').onclick=()=>replace({sample:false,source:'',T:s.data.T,b:s.data.b,db:s.data.db,rows:Array.from({length:10},()=>['','','',''])});
  by('moreRow').onclick=()=>{
    s.data.rows.push(['','','','']);own();editor();
    by('editor').querySelector('tbody tr:last-child input').focus();
  };
  function validate(T,rows,b,db){
    if(!(T>0&&Number.isFinite(T)))throw Error(tr('El periodo de retorno debe ser positivo.','Return period must be positive.'));
    if(!Number.isFinite(b)||!Number.isFinite(db)||db<0)throw Error(tr('Revisa b y εb. Usa εb = 0 si b es exacto.','Check b and εb. Use εb = 0 if b is exact.'));
    return R.fitSeries(rows,b,db);
  }
  function calculate(){
    const data=s.data,b=number(data.b),db=number(data.db),T=number(data.T);
    const rows=data.rows.map(r=>Object.fromEntries(keys.map((k,i)=>[k,number(r[i])])));
    setText('groupName',data.sample?tr('Ejemplo de diez puntos de la figura. Se han omitido las duraciones de 45 y 55 min.','Example using ten points from the figure. Durations of 45 and 55 min are omitted.'):
      (data.source?tr('Origen · ','Source · ')+data.source:tr('Serie editable del grupo','Editable group data')));
    for(const node of by('editor').querySelectorAll('input')){
      const {r,k}=node.dataset,v=number(node.value);
      node.setAttribute('aria-invalid',String(!Number.isFinite(v)||(+k%2?v<0:v<=0)||+k===0&&v+b<=0));
    }
    try{
      fitResult=validate(T,rows,b,db);setText('fitError','');
    }catch(err){
      fitResult=null;setText('fitError',err.message);
    }
    by('csv').disabled=!fitResult;
    for(const node of document.querySelectorAll('#analysis .result'))node.hidden=!fitResult;
    if(!fitResult)return;
    const {a,c,da,dc,f,min,max,intensity}=fitResult;
    const pts=rows.map(({t,I,dt,dI},i)=>({x:t,y:I,dx:dt,dy:dI,label:'#'+(i+1)+' · '+sig(t)+' min · '+sig(I,5)+' mm/h'}));
    const line=Array.from({length:181},(_,i)=>{
      const x=min+(max-min)*i/180;return {x,y:intensity(x)};
    });
    plot('curvePlot',{x:'t (min)',y:'I (mm/h)',series:[
      {points:line,style:'line',inspect:false,color:colors[1],name:tr('Ajuste','Fit')+' · T = '+years(T)},
      {points:pts,color:colors[0],name:tr('Medidas','Readings')}]});
    by('curveStats').innerHTML=stats([['a',pm(a,da,'mm·h⁻¹·minᶜ')],['b',pm(b,db,'min')],['c',pm(c,dc)]]);
    setText('issues',c<=0?tr('Con c ≤ 0 la intensidad no decrece. Revisa las unidades y los datos.','For c ≤ 0, intensity does not decrease. Check units and data.'):'');
    const I=intensity(30);
    by('estimation').innerHTML=stats([['I(30)',fmt(I,3)+' mm/h'],['P(30)',fmt(I*.5,3)+' mm'],[tr('Por m²','Per m²'),fmt(I*.5,3)+' L/m²']])+
       '<p class="note">P(30) = I(30) × 30 min × (1 h / 60 min)</p>';
    setText('estimateWarn',!(I>0&&Number.isFinite(I))?tr('El modelo no da una estimación válida a 30 min.','Invalid estimate at 30 min.'):
      min>30||max<30?tr('30 min queda fuera del intervalo experimental. La estimación es una extrapolación.','30 min is outside the data range. This is an extrapolation.'):'');
    setText('fitLaw','y = '+sig(f.a,6)+' x '+(f.b<0?'−':'+')+' '+sig(Math.abs(f.b),6)+'     ·     R² = '+fmt(f.r2,6));
    chart('fitPlot',f.rows,f,'x = ln(t+b)','y = ln I');
    by('fitSummary').innerHTML=summary(f,'','','m','n (ln a)');
    residuals('resPlot',f,'x = ln(t+b)','r = y − (mx+n)');
    by('converted').innerHTML=table(['#','P (mm)','εP (mm)','x','εx','y','εy','mx+n','r'],f.rows.map(p=>{
      const line=[p.num,...['P','dP','x','dx','y','dy','pred','r'].map(k=>sig(p[k],7))];
      line.flag=p.flag;return line;
    }));
    worked();
  }
  function worked(){
    if(!fitResult)return;
    const {b,db,f}=fitResult;
    const p=f.rows[reviewRow-1];if(!p)return;
    const val=k=>sig(p[k],6);
    by('workings').innerHTML=`P = ${val('I')} × ${val('t')} / 60 ≈ <b>${val('P')} mm</b><br>
      εP = √[(I εt)² + (t εI)²] / 60 ≈ <b>${val('dP')} mm</b><br>
      x = ln(${val('t')} ${b<0?'−':'+'} ${sig(Math.abs(b))}) ≈ <b>${val('x')}</b>
      &nbsp; · &nbsp; εx = √[${val('dt')}² + ${sig(db)}²] / (t+b) ≈ <b>${val('dx')}</b><br>
      y = ln(${val('I')}) ≈ <b>${val('y')}</b>
      &nbsp; · &nbsp; εy = ${val('dI')} / ${val('I')} ≈ <b>${val('dy')}</b>`;
  }


  let sourceName='',version=0;
  by('load').onclick=()=>{
    sourceName='';version++;
    by('importFile').value='';by('pasted').value='';
    by('groupT').value=s.data.T;by('groupB').value=s.data.b;by('groupDB').value=s.data.db;
    by('fileError').textContent='';by('readGroup').disabled=false;
    imp.showModal();
  };
  by('importFile').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    const n=++version;
    by('readGroup').disabled=true;by('fileError').textContent='';by('pasted').value='';sourceName='';
    try{
      if(f.size>100000)throw Error(tr('El archivo supera 100 kB. Usa una sola serie.','File exceeds 100 kB. Use a single series.'));
      const lines=await f.text();
      if(n!==version)return;
      by('pasted').value=lines;sourceName=f.name;
      const decoded=R.decode(lines);
      for(const [id,k] of [['groupT','T'],['groupB','b'],['groupDB','db']])if(k in decoded)by(id).value=string(decoded[k]);
    }catch(err){
      if(n===version)setText('fileError',err.message);
    }finally{if(n===version)by('readGroup').disabled=false}
  };
  by('pasted').oninput=()=>{version++;by('readGroup').disabled=false;setText('fileError','')};
  by('readGroup').onclick=()=>{
    try{
      const data={T:number(by('groupT').value),b:number(by('groupB').value),db:number(by('groupDB').value),...R.decode(by('pasted').value)};
      validate(data.T,data.rows,data.b,data.db);
      const next=series(data,sourceName);
      imp.close();
      if(s.tab!=='series')changeTab('series');
      replace(next);
    }catch(err){setText('fileError',err.message)}
  };
  by('csv').onclick=()=>{
    if(s.tab==='bench'){
      csv('idf-pluviometro',['episodio','retorno_anos','t_min','I_mm_h','P_mm_L_m2','impulsos',
        'registro_mm','diferencia_mm','vertido_ml','recogido_ml','cazoleta_ml','no_contado_vuelcos_ml'],episodes());
    }else if(fitResult){
      const {b,db,a,da,c,dc,f,intensity}=fitResult;
      csv('idf-ajuste',['n','t_min','epsilon_t_min','I_mm_h','epsilon_I_mm_h','b_min','epsilon_b_min','retorno_anos','P_mm','epsilon_P_mm',
        'x','epsilon_x','y','epsilon_y','y_ajuste','residuo','m','epsilon_m','ordenada','epsilon_ordenada','R2','a','epsilon_a','c','epsilon_c',
        'I_30min_mm_h','P_30min_mm','origen'],
        f.rows.map(q=>[q.num,q.t,q.dt,q.I,q.dI,b,db,number(s.data.T),q.P,q.dP,q.x,q.dx,q.y,q.dy,q.pred,q.r,
          f.a,f.da,f.b,f.db,f.r2,a,da,c,dc,intensity(30),intensity(30)/2,s.data.sample?'ejemplo':s.data.source||'manual']));
    }
  };
  lab=MetRainGauge(ui,()=>s,action,tick);
  if(!lab.B.renderer)by('cut').hidden=true;
  refresh();
})();
