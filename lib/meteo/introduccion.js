/* Introducción a la experimentación · Laboratorio de Meteorología y Clima.
 * La ficha es una guía general. En este ejercicio se aplica al contraste
 * de dos instrumentos en un baño. El registro conserva también los fallos. */
(() => {
  'use strict';
  const W=MetThermal;
  const {by,tr,en,esc,fmt,sig,pm,number,table,summary,colors,plot,residuals,csv}=MetData;
  const {btn,icon,select,slider,dialog,syncSlider,eq,check}=MetUI;
  const key='meteo.termometria.1',name='Introducción a la experimentación';
  const labels={
    moving:tr('Sin estabilizar','Not stable'),eye:tr('Paralaje','Parallax'),
    depth:tr('Inmersión','Depth'),read:tr('Revisar lectura','Check reading'),
    warm:tr('Calentando','Heating'),cool:tr('Enfriando','Cooling'),
    ready:tr('Estable','Stable'),soak:tr('En espera','Soaking'),off:tr('En reposo','Standby'),
    settling:tr('Estabilizando','Settling')
  };
  const tip=(id,s)=>'<span id="'+id+'">'+s+'</span>';
  const Tref=tr('Referencia Pt100','Pt100 reference');
  const Tglass=tr('Termómetro de vidrio','Glass thermometer');
  const link=(href,a)=>'<a target="_blank" rel="noopener" href="'+href+'">'+a+'</a>';
  const sources=[
    link('https://www.julabo.com/en/products/heating-circulators/open-heating-bath-circulators/corio-c-bt5','CORIO C-BT5'),
    link('https://www.instrumart.com/assets/CTR2000-datasheet.pdf','CTR2000 (PDF)'),
    link('https://labbox.es/producto/termometro-de-varilla/',tr('varilla de vidrio','glass rod')),
    link('https://www.nist.gov/system/files/documents/2021/07/26/NC%20SOP%2025%20Calibration%20of%20Liquid%20in%20Glass%20and%20Digital%20Thermometers.pdf','NIST SOP 25 (PDF)')
  ].join(' · ');
  function guide(){
    return tr(
      `<h2>¿Miden lo mismo los dos termómetros?</h2>
      <p>Compara un termómetro de vidrio con una sonda de platino Pt100. Usa el baño de agua para averiguar si existe un sesgo y cómo corregirlo.</p>
      <ol>
        <li>Selecciona <b>30 °C</b>. Pulsa <b>Encender</b> para observar el calentamiento o <b>Estabilizar</b> para avanzar el reloj hasta que los dos instrumentos alcancen el equilibrio.</li>
        <li>En <b>Acercar → Inmersión</b> comprueba que la marca de 76 mm coincide con el agua. Ajusta la pinza si hace falta y espera de nuevo. El nivel sube al calentarse.</li>
        <li>Abre <b>Leer con lupa</b>. Con el ojo a la altura de la columna, sitúa la línea en el centro del menisco rojo o escribe tu lectura. Activa <b>Retícula</b> para estimar décimas.</li>
        <li>Repite la lectura o toma una <b>serie de 5</b> a intervalos de 20 s. Repite a 40, 50, 60 y 70 °C. Compara tus medias en <b>Datos</b>.</li>
      </ol>
      <h2>Cómo leer el montaje</h2>
      <p>La consigna es el objetivo del baño. Su visor muestra SET en reposo y la temperatura del agua en marcha. El visor azul indica la referencia <i>x</i>. La columna roja indica <i>y</i>. Si el valor de <i>y</i> es alto, ¿qué signo tiene la corrección <i>x − y</i>?</p>
      <p>Mueve la cámara arrastrando. Gira la rueda o separa dos dedos para acercarte. Pulsa sobre el termómetro para leerlo o desliza la pinza para cambiar la inmersión. El reloj se detiene al completar 15 minutos de estabilidad. El enfriamiento es pasivo.</p>
      <h2>Precisión y exactitud</h2>
      <p>El indicador tiene una resolución de 0,001 °C. La exactitud especificada a cuatro hilos es de 0,01 °C. La varilla tiene divisiones de 1 °C. De acuerdo con la guía se toma un incremento digital o media división analógica, aunque se estime alguna décima a ojo.</p>`,
      `<h2>Do both thermometers agree?</h2>
      <p>Compare a glass thermometer with a Pt100 platinum probe. Use a water bath to find out if there is a bias and how to correct for it.</p>
      <ol>
        <li>Select <b>30 °C</b>. Press <b>Power on</b> to watch the bath heat up or <b>Stabilise</b> to advance time until both instruments reach equilibrium.</li>
        <li>In <b>Zoom in → Immersion</b>, check the water meets the 76 mm mark. Adjust the clamp if needed and wait again. The water rises as it warms up.</li>
        <li>Open <b>Read with lens</b>. Look straight at the column. Mark the centre of the red meniscus or enter your reading. Switch on the <b>Reticle</b> to estimate tenths.</li>
        <li>Repeat or take a <b>series of 5</b> at 20 s intervals. Repeat at 40, 50, 60 and 70 °C. Compare your means in <b>Data</b>.</li>
      </ol>
      <h2>Reading the instruments</h2>
      <p>The set point is the bath target. Its display shows SET in standby and water temperature when running. The blue display is the reference <i>x</i>. The red column gives <i>y</i>. If <i>y</i> reads high, what sign is the correction <i>x − y</i>?</p>
      <p>Drag to orbit. Scroll or pinch to zoom in. Tap the thermometer to read it or drag the clamp to change immersion. The clock stops after 15 min of stability. Cooling is passive.</p>
      <h2>Precision and accuracy</h2>
      <p>The readout has 0.001 °C resolution. Specified four-wire accuracy is 0.01 °C. The rod has 1 °C divisions. Use one digital step or half an analogue division as specified in the guide, even when estimating tenths.</p>`)+
      eq(String.raw`\varepsilon_{\bar x}=\max\left(\varepsilon_{\rm esc},\frac{3s}{\sqrt n}\right)`,'ε = max(ε₀, 3s/√n)')+
      tr(`<p>Al repetir, la dispersión de la media disminuye. ¿Desaparece también el sesgo? Prueba a cambiar el ángulo de lectura o la profundidad manteniendo fija la consigna. Justifica cualquier exclusión antes de ajustar.</p>
      <details><summary>Estimar una décima con la retícula</summary>
      <p>En la lupa, elige <b>Mirar de frente</b> y activa la retícula. Lleva la línea azul al punto más bajo de la curva roja. Usa las flechas del teclado para afinar.</p>
      <p>La separación entre dos rayas consecutivas es <i>d₁</i>. La distancia desde la raya inferior hasta tu marca es <i>d₂</i>. Añade <i>d₂ / d₁</i> grados a la lectura inferior. Al inclinar la vista, el vidrio desplaza la imagen de la columna respecto a las rayas. Compara tus lecturas.</p></details>
      <details><summary>Funciones del indicador de referencia</summary>
      <p>Acerca el visor azul y pulsa sus teclas o abre el panel tocando <b>Referencia Pt100</b>. Ch cambia la entrada, Zero establece un origen y Hold congela la indicación. A-B requiere otra sonda. Units permite leer en °C, °F, K o Ω. A más temperatura, mayor resistencia del platino.</p>
      <p>Menu recorre los extremos y la lectura actual. Enter selecciona y Clear cancela. Para las series usa la entrada 1 sin retención, en °C.</p></details>
      <h2>Alcance del modelo</h2>
      <p class="note">Ejercicio propuesto para aplicar la guía general. Baño agitado de unos 4,4 L a 20 °C, calentador de hasta 2 kW, pérdidas al ambiente y dos tiempos de respuesta. Se simulan el sesgo de la varilla, la columna emergente y el paralaje. Las series añaden dispersión de lectura. La Pt100 se considera referencia ideal salvo resolución y fluctuación. Este ejercicio simplifica la calibración real y su presupuesto de incertidumbre.</p>`,
      `<p>Repetition reduces the scatter of the mean. Does it remove bias? Change the viewing angle or depth at a constant set point. Justify any exclusion before fitting.</p>
      <details><summary>Estimating tenths with a reticle</summary>
      <p>In the lens, choose <b>Straight on</b> and switch on the reticle. Place the blue line at the lowest point of the red curve. Use the arrow keys to make small adjustments.</p>
      <p>Let <i>d₁</i> be the distance between two consecutive divisions. Measure <i>d₂</i> from the lower division to your mark. Add <i>d₂ / d₁</i> degrees to the lower reading. As you change the viewing angle the glass shifts the image of the liquid relative to the scale. Compare your readings.</p></details>
      <details><summary>Reference readout controls</summary>
      <p>Zoom in on the blue display to press the keys or open its panel by tapping <b>Pt100 reference</b>. Ch selects the input. Zero sets the origin and Hold freezes the display. A-B needs another probe. Units switches between °C, °F, K and Ω. Platinum resistance increases with temperature.</p>
      <p>Menu cycles through the extremes and current reading. Enter selects and Clear cancels. Use live input 1 in °C for the series.</p></details>
      <h2>Model scope</h2>
      <p class="note">An exercise designed to apply the general guide. Stirred bath with about 4.4 L of water at 20 °C, a 2 kW heater, heat loss and two response times. Models rod bias, emergent stem effects and parallax. Series include reading scatter. The Pt100 is idealised apart from resolution and fluctuations. This exercise simplifies calibration and its uncertainty budget.</p>`)+
      '<p class="note">'+sources+'</p>';
  }
  function panel(){
    const speeds=[1,10,60,240].map(v=>[v,'×'+v]);
    return `<div class="control-card">
        <h3>${tr('Baño de agua','Water bath')}</h3>
        ${slider('target',tr('Consigna','Set point'),25,75,1,30,' °C')}
        <div class="row">
          ${btn('power',tr('Encender','Power on'),'warm')}
          ${btn('run',tr('Iniciar','Start'),'','play')}
          ${select('speed',tr('Velocidad del reloj','Clock speed'),speeds,60)}
          ${btn('steady',tr('Estabilizar','Stabilise'),'primary')}
        </div>
        <div class="row spread">
          <small id="phase" role="status"></small><span class="units" id="remaining"></span>
          <time class="units" id="time">00:00:00</time>
        </div>
        <div id="progress"><span></span></div>
      </div>
      <div class="control-card">
        <h3>${Tglass}</h3>
        ${slider('depth',tr('Inmersión','Immersion'),36,96,1,76,' mm')}
        <div class="row">
          ${btn('align',tr('Ajustar a 76','Set to 76'),'','',tr('Ajustar la inmersión a 76 mm','Set immersion to 76 mm'))}
          ${btn('measure',tr('Leer con lupa','Read with lens'),'primary','zoom')}
          ${btn('series',tr('Serie de 5','Series of 5'),'','add')}
        </div>
        <div class="row"><span id="last" class="units"></span>
          ${btn('nextShot',tr('Siguiente','Next'),'end')}
        </div>
      </div>`;
  }
  const noteField=(id,label,rows=2)=>`<label class="grid-field">${label}<textarea id="${id}" maxlength="1200" rows="${rows}"></textarea></label>`;
  function dec(id,label,value='',unit='',type='decimal'){
    return `<label class="grid-field">${label}${unit?' ('+unit+')':''}<input type="text" inputmode="${type}" id="${id}" value="${esc(value)}" maxlength="48" autocomplete="off"></label>`;
  }
  const tabs=[tr('Calibración','Calibration'),tr('Lecturas','Readings'),tr('Incertidumbre','Uncertainty'),tr('Mis datos','My data')];
  function book(){
    return `<div id="tabs" class="segment">${tabs.map((t,i)=>btn('tab'+i,t)).join('')}</div>
      <div id="tabBody0">
        <section class="panel">
          <div class="row spread"><h3>${tr('Comparación por consigna','Comparison by set point')}</h3>
            ${btn('saveAvg',tr('Medias CSV','Means CSV'),'','save')}</div>
          <div id="statusMean"></div>
          <div id="means"></div>
          <p class="note">${tr('x es la referencia, y es el vidrio y C = x − y es la corrección. Las columnas muestran cifras de cálculo. La incertidumbre de C se obtiene por suma cuadrática.','x is the reference, y is glass and C = x − y is the correction. Tables retain calculation digits. The uncertainty of C is combined in quadrature.')}</p>
          <details id="spread"><summary>${tr('Dispersión y error de escala','Dispersion and scale error')}</summary>
          <div id="dispersion"></div>
          <p class="note">${tr('Para cada instrumento, ε es el mayor entre el error de escala y tres veces la desviación típica de la media. Con una lectura solo se conoce el error de escala.','For each instrument, ε is the larger of the scale error and three times the standard error of the mean. With a single reading only the scale error is available.')}</p></details>
        </section>
        <div class="book-grid">
          <section class="panel">
            <h3>${tr('Recta de calibración','Calibration line')} · y = mx + b</h3>
            <div id="calLine"></div>
            <div id="result"></div>
            <p class="note">${tr('Se ajusta una media por consigna con mínimos cuadrados ordinarios. Las barras expresan la incertidumbre de las medias. Se compara con la recta ideal y = x.','Ordinary least squares on one mean per set point. The bars show uncertainty in each mean. Compare with the ideal line y = x.')}</p>
          </section>
          <section class="panel">
            <h3>${tr('Residuos del ajuste','Fit residuals')}</h3>
            <div id="differences" class="small-plot"></div>
            <div id="sigma"></div>
            <p class="note">${tr('Comprueba si los residuos se reparten a ambos lados de cero o siguen una tendencia. Incluso con R² próximo a 1 puede existir un sesgo sistemático.','Check if residuals lie on both sides of zero or follow a trend. A systematic bias can exist even if R² is close to 1.')}</p>
          </section>
        </div>
        <section class="panel">
          <h3>${tr('Corregir una nueva lectura de la varilla','Correct a new reading of the glass thermometer')}</h3>
          <div class="row">
            ${dec('rawY',tr('Indicación y','Indication y'),fmt(51,1),'°C')}
            ${dec('rawDy','εy',fmt(.5,1),'°C')}
            <div id="correction" role="status"></div>
          </div>
          <details><summary>${tr('Cálculo e interpretación','Calculation and interpretation')}</summary>
          ${eq(String.raw`T=\frac{y-b}{m}\qquad C=T-y`,'T = (y − b)/m, C = T − y')}
          ${eq(String.raw`\varepsilon_T^2=\frac{1}{m^2}\left[\varepsilon_y^2+\sigma^2\left(\frac1n+\frac{(T-\bar x)^2}{\sum_i(x_i-\bar x)^2}\right)\right]`)}
          <p class="note">${tr('La lectura se supone independiente del ajuste. La fórmula incluye la covarianza entre m y b. La incertidumbre del ajuste proviene de la dispersión residual, con n − 2 grados de libertad. El modelo trata las x del ajuste como conocidas.','The reading is assumed independent of the fit. The formula includes covariance between m and b. Fit uncertainty comes from residual scatter with n − 2 degrees of freedom. The model treats x values in the fit as known.')}</p></details>
          ${noteField('conclusion',tr('Conclusión e interpretación de los residuos','Conclusion and interpretation of residuals'))}
        </section>
      </div>
      <div id="tabBody1" hidden>
        <section class="panel"><div class="row spread"><h3>${tr('Datos originales','Original readings')}</h3>
          ${btn('clearRows',tr('Borrar lecturas','Clear readings'))}</div>
          <p class="note">${tr('Pulsa el número de una fila para anotar una incidencia o excluirla con una justificación. Las medidas señaladas permanecen en el ajuste hasta que decidas excluirlas.','Tap a row number to add a note or justify an exclusion. Flagged readings remain in the fit until you choose to exclude them.')}</p>
          <div id="observations"></div>
          <p class="note">${tr('Resolución del indicador, 0,001 °C. División del vidrio, 1 °C. El ángulo es positivo al mirar desde arriba. Las series duran 80 s.','Readout resolution 0.001 °C. Glass division 1 °C. The angle is positive when looking from above. Each series takes 80 s.')}</p>
        </section>
      </div>
      <div id="tabBody2" hidden>${indirect()}</div>
      <div id="tabBody3" hidden>${custom()}</div>`;
  }
  function indirect(){
    return `<div class="book-grid">
      <section class="panel">
        <h3>${tr('Propagación de incertidumbres','Uncertainty propagation')}</h3>
        <p class="note">${tr('Ejemplo de la guía para convección. Calcula h = m/A a partir de una pendiente m en W/K y un área A en m². Cambia las magnitudes para estudiar otros casos.','Convection example from the guide. Compute h = m/A from a slope m in W/K and an area A in m². Change the quantities to study other cases.')}</p>
        <div class="row even">
          ${select('mode',tr('Operación','Operation'),[['sum','F = u + v'],['diff','F = u − v'],['ratio','F = u / v'],['product','F = u · v'],['power','F = uᵖ']],'ratio')}
          ${select('method',tr('Propagación','Propagation'),[['rss',tr('Cuadrática','Quadrature')],['linear',tr('Lineal conservadora','Conservative sum')]],'rss')}
        </div>
        <div class="row even">
          ${dec('u','u',fmt(4.5,2))}${dec('du','εu',fmt(.12,2))}
        </div>
        <div class="row even">
          ${dec('v',tip('varV','v'),fmt(.25,3))}${dec('dv','εv',fmt(.005,3))}
        </div>
        ${dec('unit',tr('Unidad del resultado','Result unit'),'W/(m² K)','','text')}
        <p class="note">${tr('Utiliza unidades coherentes. Al sumar o restar, expresa u y v en la misma unidad. En la potencia, p se toma exacto.','Use consistent units. When adding or subtracting, express u and v in the same unit. The exponent p is exact.')}</p>
        ${btn('sample',tr('Restablecer ejemplo','Restore example'))}
      </section>
      <section class="panel">
        <h3>${tr('Resultado y contribuciones','Result and contributions')}</h3>
        <div id="propagation" role="status"></div>
        ${eq(String.raw`c_i=\left|\frac{\partial F}{\partial x_i}\right|\varepsilon_i`)}
        ${eq(String.raw`\varepsilon_F=\sqrt{\sum_i c_i^2}\,,\quad P_i=100\,\frac{c_i^2}{\sum_j c_j^2}`)}
        <p class="note">${tr('La guía combina las aportaciones de variables independientes en cuadratura. La alternativa conservadora suma sus valores absolutos. Para F = 0 la incertidumbre relativa no está definida.','The guide combines independent contributions in quadrature. The conservative option adds their absolute values. Relative uncertainty is undefined for F = 0.')}</p>
        <h3>${tr('Redondear al final','Round at the end')}</h3>
        <p>${tr('Conserva una cifra significativa en la incertidumbre, o dos si las dos primeras forman un número menor que 25. Redondea después el valor a la misma posición.','Keep one significant digit in the uncertainty, or two if the first two form a number below 25. Then round the value to the same position.')}</p>
        <p class="digits note">${fmt(341.775,3)} ± ${fmt(.234,3)} K → ${pm(341.775,.234,'K')}</p>
      </section>
      </div>`;
  }
  function custom(){
    return `<div class="book-grid">
      <section class="panel">
        <h3>${tr('Ajustar mis medidas','Fit my measurements')}</h3>
        <p class="note">${tr('Pega columnas de una hoja de cálculo o escribe una fila por medida. Separa los valores mediante tabuladores o punto y coma. Las dos primeras columnas son x e y. Puedes añadir εx y εy.','Paste columns from a spreadsheet or enter one row per measurement. Separate values with tabs or semicolons. The first columns are x and y. Optionally add εx and εy.')}</p>
        <div class="row even">
          ${dec('xname',tr('Eje x con unidad','x label and unit'),'t (s)','','text')}
          ${dec('yname',tr('Eje y con unidad','y label and unit'),'T (°C)','','text')}
        </div>
        <label class="grid-field">x   y   εx   εy
          <textarea spellcheck="false" rows="8" maxlength="160000" id="own" placeholder="0&#59;${fmt(20,1)}&#59;1&#59;${fmt(.1,1)}&#10;30&#59;${fmt(21.3,1)}&#59;1&#59;${fmt(.1,1)}"></textarea>
        </label>
        <div class="row">
          ${btn('ownFit',tr('Ajustar','Fit'),'primary')}
          ${btn('transfer',tr('Traer medias del baño','Use bath means'))}
          ${btn('ownSave','CSV','end','save')}
        </div>
        <p class="notice" role="status" id="ownErr"></p>
        <div id="ownResult"></div>
        ${noteField('ownNote',tr('Condiciones del ensayo y conclusión','Conditions and conclusion'))}
      </section>
      <section class="panel">
        <h3>${tr('Ajuste ordinario','Ordinary least squares')} · y = mx + b</h3>
        <div id="ownPlot"></div>
        <div id="ownDiff" class="small-plot"></div>
        <p class="note">${tr('Las barras de error son informativas. Todas las filas tienen el mismo peso. Las unidades de m son las de y divididas por las de x. El término b y los residuos tienen la unidad de y.','Error bars are for display. All rows have the same weight. The unit of m is the unit of y divided by the unit of x. The intercept and residuals carry the unit of y.')}</p>
      </section>
    </div><div class="panel" id="ownTable"></div>`;
  }
  const ui=MetUI.page({
    name,heading:tr(name,'Introduction to experimentation'),panel:panel(),guide:guide(),
    sheet:'meteo-guia-datos',book:book(),bookActions:btn('csv','CSV','','save',tr('Descargar registro del baño','Download bath readings')),
    alt:tr('Baño de agua con circulador, pinza regulable, varilla de vidrio y sonda Pt100 conectada al indicador azul.','Circulating water bath, adjustable support, glass rod thermometer and Pt100 connected to a blue display.'),
    reading:`<button id="refTitle" type="button">${Tref}</button><b id="ref">${fmt(20,3)} °C</b><small id="state"></small>`,
    views:[['thermo',tr('Circulador','Circulator')],['scale',tr('Escala de vidrio','Glass scale')],['depth',tr('Inmersión','Immersion')],
      ['probe',tr('Pinzas y sondas','Clamps and probes')],['meter',Tref],['bath',tr('Cubeta y resistencia','Tank and heater')]]
  });
  const reader=dialog('lens',tr('Lectura del termómetro','Reading the thermometer'),
    `<div class="lens-grid">
      <canvas id="column" role="slider" aria-orientation="vertical" aria-valuemin="-10" aria-valuemax="110" tabindex="0"
        aria-label="${tr('Marca la altura del menisco en grados Celsius. Ajusta con las flechas.','Mark the meniscus height in degrees Celsius. Use the arrow keys to adjust.')}"></canvas>
      <div id="lensTools">
        <div class="lens-head"><h3 id="lensRef"></h3><p class="note" id="lensWater"></p></div>
        <p class="note" id="markTip">${tr('Toca o arrastra sobre la escala hasta el centro del menisco. Cada división equivale a 1 °C.','Tap or drag to the centre of the meniscus. Each division is 1 °C.')}</p>
        ${slider('angle',tr('Ángulo','Angle'),-30,30,1,0,'°')}
        <div class="row even">
          ${btn('straight',tr('Mirar de frente','Straight on'))}
          ${select('magnification',tr('Ampliación','Magnification'),[[22,'×1'],[16,'×'+fmt(22/16,1)],[12,'×'+fmt(22/12,1)],[7,'×'+fmt(22/7,1)]],16)}
        </div>
        <div class="reticle-row">${check('reticle',tr('Retícula','Reticle'))}<small id="interp" class="units" aria-live="polite"></small></div>
        <div class="row">
          ${dec('value',tr('Mi lectura','My reading'),'','°C')}
          ${btn('assist',tr('Estimar','Estimate'))}
        </div>
        <p id="issue" class="notice" role="status"></p>
        ${noteField('incident',tr('Observación opcional','Optional note'))}
        ${btn('record',tr('Anotar lectura','Save reading'),'primary','add')}
      </div>
    </div>`);
  const review=dialog('review',tr('Revisar lectura','Review reading'),
    `<p id="reviewed"></p><p id="hints" class="notice"></p>
      ${noteField('reviewNote',tr('Observaciones','Notes'))}
      ${check('ignore',tr('Excluir del cálculo y conservar el original','Exclude from calculations and keep the original'))}
      ${noteField('why',tr('Justificación experimental','Experimental reason'))}
      <p class="notice" id="reasonError" role="status"></p>
      ${btn('okReview',tr('Guardar cambios','Save changes'),'primary')}`);
  const storeFields=['rawY','rawDy','conclusion','mode','method','u','du','v','dv','unit','xname','yname','own','ownNote'];
  const defaults=storeFields.map(id=>by(id).value);
  const initial=()=>({q:W.initial(),rows:[],angle:0,speed:60,tab:0,seed:24051});
  let S=initial();
  let active=false,clock=0,painted=0,lastSaved=0,marked=false,checked=-1,ownActive=false;
  try{
    const p=JSON.parse(sessionStorage.getItem(key));
    if(p&&Number.isFinite(p.q?.time)&&Array.isArray(p.rows)){
      S=p;
      if(!Number.isFinite(S.q.min))S.q.min=S.q.max=W.sense(S.q).ref;
      storeFields.forEach((id,j)=>by(id).value=p.fields?.[j]??defaults[j]);
    }
  }catch{}
  const B=MetBench(ui,{regions:true,near:.018,portraitAt:.87,poster:'bano',wheels:true});
  const lab=MetBath(B,{targetView:()=>B.focus('thermo'),toggle:togglePower,
    adjust:d=>setTarget(S.q.target+d),run:runClock,read:()=>onRead(openLens),key:softKey,
    move:d=>setDepth(Math.round(W.sense(S.q).depth)+d)});
  // Se modela un lector de Pt100 de dos canales con la entrada 2 vacía.
  // El cero y la retención solo afectan al visor. La sonda sigue midiendo.
  const initMeter=()=>({ch:1,hold:null,zero:null,stat:0,menu:-1,units:0});
  let meter=initMeter();
  const units=['°C','°F','K','Ω'],tag=['1·Pt4','MIN','MAX'];
  const keys=['Ch','A-B','Zero','Hold','Units','Menu','Clear','Enter'];
  const statName=[tr('Actual','Live'),tr('Mínima','Minimum'),tr('Máxima','Maximum')];
  const meterTools=dialog('readout',tr('Indicador · Pt100','Pt100 readout'),
    `<div class="vfd digits" id="vfd"></div>
      <div id="keypad">${keys.map((s,j)=>btn('soft'+j,s)).join('')}</div>
      <p class="note">${tr('Ch selecciona el canal. Solo la entrada 1 tiene sonda. A-B exige las dos conectadas. Zero toma la lectura actual como origen y Hold congela la indicación. Units cambia de unidad.',
        'Ch selects a channel. Only input 1 has a probe. A-B requires both inputs. Zero takes the current value as origin and Hold freezes the display. Units changes the units.')}</p>
      <p class="note">${tr('Pulsa Menu varias veces para elegir entre mínima, máxima y actual. Confirma con Enter o cancela con Clear. Fuera del menú, Clear reinicia los extremos.',
        'Press Menu repeatedly to choose minimum, maximum or live. Enter confirms and Clear cancels. Outside the menu, Clear resets the extremes.')}</p>
      <div class="row even">${btn('normal',tr('Medir en °C','Measure in °C'),'primary')}${btn('showMeter',tr('Ver indicador','Show readout'),'','zoom')}</div>`);
  function indicated(r){
    const l=meter,u=l.units,unit=units[u];
    const off=l.ch!==1;
    if(off)return {value:'-----',tag:l.ch===0?'A-B':'2',unit:'',legend:tr('Sin sonda','Open input')};
    const stat=l.menu<0?l.stat:l.menu;
    const h=l.menu<0&&l.hold!==null,z=l.zero!==null;
    const t=h?l.hold:stat===1?S.q.min:stat===2?S.q.max:r.ref;
    const convert=v=>u===3?W.platinum(v):u===2?v+273.15:u===1?v*1.8+32:v;
    const value=(convert(t)-(z?convert(l.zero):0)).toFixed(3);
    const mode=h?'HOLD':z?'ZERO':tag[stat];
    const name=stat?statName[stat]:Tref;
    const legend=l.menu!==-1?'Menu · '+statName[stat]:h||z?[h?'HOLD':'',z?'Δ':'',name].filter(Boolean).join(' · '):name;
    return {value,tag:l.menu<0?mode:'› '+tag[stat],unit,legend};
  }
  function softKey(j){
    const l=meter,r=W.sense(S.q),button=lab.readerUnit.keys[j];
    if(button){
      button.position.z=10.4;B.redraw();
      setTimeout(()=>{button.position.z=11.38;B.redraw()},145);
    }
    const raw=()=>l.stat===1?S.q.min:l.stat===2?S.q.max:r.ref;
    if(j===0||j===1){
      const ch=j===0?(l.ch===1?2:1):(l.ch===0?1:0);
      meter={...initMeter(),units:l.units,ch};
      if(ch!==1)ui.msg(tr('Entrada 2 sin sonda. Pulsa Ch para volver a la entrada 1.','No probe on input 2. Press Ch for input 1.'));
    }else if(j===6){
      if(l.menu>=0)l.menu=-1;
      else{
        S.q.max=S.q.min=r.ref;
        ui.msg(tr('Mínimo y máximo reiniciados.','Minimum and maximum reset.'));
      }
    }else if(l.ch!==1){
      ui.msg(tr('Pulsa Ch para seleccionar la entrada 1.','Press Ch to select input 1.'));
    }else if(j===5){
      l.hold=l.zero=null;
      l.menu=((l.menu<0?l.stat:l.menu)+1)%3;
    }else if(j===7){
      l.stat=l.menu<0?0:l.menu;l.menu=-1;
      l.hold=l.zero=null;
    }else if(l.menu<0){
      if(j===4)l.units=(l.units+1)%4;
      if(j===2){l.zero=l.zero===null?raw():null;l.hold=null}
      if(j===3)l.hold=l.hold===null?raw():null;
    }
    update();save();
  }
  function correctMode(){
    const m=meter;
    return m.ch===1&&m.menu<0&&m.units===0&&!m.stat&&m.zero===null&&m.hold===null;
  }
  function onRead(fn){
    pause();
    if(correctMode()){fn();return}
    ui.confirm(tr('El indicador debe mostrar la referencia actual en °C. Al continuar se seleccionan la entrada 1 y los grados Celsius y se quitan las funciones auxiliares.',
      'The readout needs the current reference in °C. Continue to select input 1 in Celsius and clear auxiliary modes.'),
    ()=>{meter=initMeter();showBench();fn()},tr('Seleccionar','Select'),tr('Preparar el indicador','Prepare readout'));
  }
  keys.forEach((s,j)=>by('soft'+j).onclick=()=>softKey(j));
  by('normal').onclick=()=>{meter=initMeter();update();meterTools.close()};
  by('showMeter').hidden=!B.renderer;
  by('showMeter').onclick=()=>{meterTools.close();B.focus('meter')};
  by('refTitle').onclick=()=>{meterTools.showModal();update()};
  function save(){
    try{
      const data={...S,fields:storeFields.map(id=>by(id).value)};
      sessionStorage.setItem(key,JSON.stringify(data));
    }catch{}
  }
  window.addEventListener('pagehide',save);
  ui.beforeChange=apply=>{save();apply()};
  function time(t){
    const x=Math.floor(t);
    return [Math.floor(x/3600),Math.floor(x/60)%60,x%60].map(n=>String(n).padStart(2,'0')).join(':');
  }
  function text(id,s){
    if(by(id).textContent!==s)by(id).textContent=s;
  }
  function fillSlider(id,v){
    if(+by(id).value!==v){by(id).value=v;syncSlider(id)}
  }
  function flags(p){return p.flags.map(x=>labels[x]).join(' · ')}
  function method(p){return p.auto==='series'?tr('Serie','Series'):p.auto?tr('Estimada','Estimated'):tr('Manual','Manual')}
  function phase(r){
    if(!S.q.on&&S.q.bath>W.room+.05)return tr('Enfriamiento libre','Free cooling');
    return labels[r.phase];
  }
  const suitable=p=>p.use&&!p.flags.length;
  function showBench(){
    const {q,rows}=S;
    fillSlider('target',q.target);
    by('speed').value=S.speed;
    const power=by('power'),run=by('run');
    power.setAttribute('aria-pressed',String(q.on));
    text('power',q.on?tr('Apagar','Power off'):tr('Encender','Power on'));
    run.disabled=!q.on&&q.bath<W.room+.005;
    run.innerHTML=active?icon('pause',15)+tr('Pausa','Pause'):icon('play',15)+tr('Reloj','Clock');
    run.setAttribute('aria-label',active?tr('Pausar el reloj','Pause clock'):tr('Continuar el reloj','Resume clock'));
    text('last',rows.length?'#'+rows.length+' · '+fmt(rows.at(-1).y,1)+' °C'+(rows.at(-1).flags.length?' ⚠':''):
      tr('División de 1 °C','1 °C divisions'));
    const next=W.shots.find(t=>t>q.target&&!rows.some(p=>suitable(p)&&p.target===t));
    const remaining=W.shots.find(t=>t!==q.target&&!rows.some(p=>suitable(p)&&p.target===t));
    const button=by('nextShot');
    button.dataset.t=next??remaining??'';
    text('nextShot',button.dataset.t?(tr('Pasar a ','Go to ')+button.dataset.t+' °C'):tr('Ver datos','View data'));
    ui.count(rows.length);
    update();
    save();
  }
  function update(){
    const {q}=S,r=W.sense(q);
    r.screen=indicated(r);
    const {value,legend,tag,unit}=r.screen;
    const displayed=en?value:value.replace('.',',');
    text('refTitle',legend);text('ref',displayed+' '+unit);
    if(meterTools.open)text('vfd',tag+'   '+displayed+' '+unit);
    text('state',phase(r)+(active?'':q.time>0&&!r.stable?tr(' · pausa',' · paused'):''));
    text('phase',fmt(r.power,0)+' W');
    text('time',time(q.time));
    const aligned=Math.abs(r.depth-W.mark)<=.55;
    const progress=by('progress').firstElementChild;
    progress.style.width=W.clamp(100*q.soak/W.wait,0,100)+'%';
    by('align').classList.toggle('needs',!aligned);
    fillSlider('depth',Math.round(r.depth));
    const h=fmt(r.depth,1)+' mm';
    text('depthV',h);
    by('depth').setAttribute('aria-valuetext',h);
    by('remaining').classList.toggle('soaking',r.phase==='soak');
    text('remaining',r.stable?tr('Listo para medir','Ready to read'):
      r.phase==='soak'?tr('Faltan ','Wait ')+time(Math.ceil(W.wait-q.soak)).slice(-5):tr('Tiempo del baño','Bath time'));
    by('steady').disabled=r.stable;
    lab.update(q,r,clock,active);
    if(B.view()==='scale')B.focus('scale',true);
  }
  function pause(){
    if(active){active=false;showBench()}
  }
  function tick(dt,ts){
    if(!active)return false;
    const q=S.q;
    const before=q.soak;
    clock+=dt;
    W.step(q,dt*S.speed,before<W.wait);
    if((before<W.wait&&q.soak>=W.wait)||(!q.on&&q.bath<20.005)){
      pause();return false;
    }
    if(ts-painted>53){painted=ts;update()}
    if(ts-lastSaved>3000){lastSaved=ts;save()}
    return true;
  }
  function togglePower(){
    W.toggle(S.q);
    active=S.q.on||S.q.bath>=20.005;
    showBench();
  }
  function runClock(){
    if(!S.q.on&&S.q.bath<20.005)return togglePower();
    active=!active;showBench();
  }
  function setTarget(t){
    W.target(S.q,t);
    showBench();
  }
  function setDepth(mm){
    W.lower(S.q,mm);
    showBench();
  }
  by('power').onclick=togglePower;
  by('run').onclick=runClock;
  by('target').oninput=e=>setTarget(+e.target.value);
  by('depth').oninput=e=>setDepth(+e.target.value);
  by('align').onclick=()=>setDepth(76);
  by('speed').onchange=e=>{S.speed=+e.target.value;save()};
  by('steady').onclick=()=>{
    active=false;
    const t0=S.q.time;
    const ok=W.equilibrate(S.q),r=W.sense(S.q);
    showBench();
    const drift=Math.abs(r.depth-W.mark)>.55;
    const s=tr('Han pasado ','Elapsed ')+time(r.time-t0)+'. ';
    ui.msg(s+(!ok?tr('Vuelve a avanzar el reloj.','Advance the clock again.'):drift?
      tr('Revisa la marca de 76 mm.','Check the 76 mm mark.'):tr('Baño estable.','Bath stable.')));
  };
  by('nextShot').onclick=e=>{
    const v=e.currentTarget.dataset.t;
    if(v)setTarget(+v);else ui.open();
  };
  function add(records){
    S.rows.push(...records);
    S.tab=records.some(r=>r.flags.length)?1:0;
    showBench();
    ui.msg((records.length===1?tr('Lectura anotada.','Reading saved.'):tr('5 lecturas en 80 s.','5 readings over 80 s.'))+
      (S.tab===1?tr(' Revisa los avisos en Datos.',' Check the warnings in Data.'):''));
  }
  by('series').onclick=()=>onRead(()=>{
    S.seed=(1664525*S.seed+1013904223)>>>0;
    add(W.series(S.q,S.angle,S.seed));
  });
  // El reloj se detiene mientras el observador mueve la lupa. La lectura
  // guarda tanto la altura marcada como el ángulo en ese instante.
  const markTip=by('markTip').textContent;
  function interpolation(d){
    const value=by('interp');
    if(!d){value.textContent='';return}
    const a=fmt(d.d1,2),b=fmt(d.d2,2);
    value.textContent='d₁ ≈ '+a+' mm · d₂ ≈ '+b+' mm';
  }
  const lens=MetLoupe(by('column'),v=>{
    marked=false;by('value').value=fmt(v,1);text('issue','');
  },interpolation);
  by('reticle').onchange=e=>{
    const checked=e.target.checked;
    by('magnification').disabled=checked;
    text('markTip',checked?tr('Lleva la línea al mínimo del menisco. Añade d₂/d₁ grados a la raya inferior.','Set the line at the bottom of the meniscus. Add d₂/d₁ degrees to the lower mark.'):markTip);
    lens.reticle(checked);
  };
  const val=()=>number(by('value').value);
  function openLens(){
    pause();
    const r=W.sense(S.q,S.angle);
    marked=false;by('value').value=by('incident').value='';
    text('issue','');
    text('lensRef','Pt100 · '+fmt(r.ref,3)+' °C');
    text('lensWater',phase(r)+' · '+fmt(r.depth,1)+' mm · '+time(S.q.time));
    fillSlider('angle',S.angle);
    reader.showModal();lens.update(r);
    reader.querySelector('.dialog-inner').scrollTop=0;
  }
  by('measure').onclick=()=>onRead(openLens);
  by('angle').oninput=e=>{
    S.angle=+e.target.value;marked=false;
    by('value').value='';text('issue','');lens.update(W.sense(S.q,S.angle));
  };
  by('straight').onclick=()=>{
    fillSlider('angle',0);by('angle').dispatchEvent(new Event('input'));
  };
  by('magnification').onchange=e=>lens.zoom(+e.target.value);
  reader.onclose=()=>{showBench();save()};
  by('value').oninput=()=>{
    marked=false;text('issue','');lens.update(W.sense(S.q,S.angle),val());
  };
  by('value').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();by('record').click()}};
  by('assist').onclick=()=>{
    const r=W.sense(S.q,S.angle);
    marked=true;text('issue','');by('value').value=fmt(r.eye,1);lens.update(r,r.eye);
  };
  by('record').onclick=()=>{
    const v=val();
    if(!(v>=-10&&v<=110)){
      text('issue',tr('Indica una lectura entre −10 y 110 °C.','Enter a reading between −10 and 110 °C.'));
      by('value').focus();return;
    }
    const p=W.observe(S.q,S.angle,marked?null:v);
    p.note=by('incident').value.trim();
    reader.close();add([p]);
  };
  function analysis(){
    const {pts,f}=W.analyse(S.rows);
    const suspect=S.rows.filter(p=>p.use&&p.flags.length);
    const count=W.shots.filter(t=>S.rows.some(p=>suitable(p)&&t===p.target)).length;
    by('saveAvg').disabled=!pts.length;
    const message=suspect.length?
      tr('Lecturas con avisos incluidas en las medias','Flagged readings included in means')+' · '+suspect.length:
      count<5?tr('Consignas propuestas con lecturas válidas','Suggested set points with valid readings')+' · '+count+'/5':
      tr('Las cinco consignas tienen al menos una lectura sin avisos.','All five set points have at least one unflagged reading.');
    by('statusMean').innerHTML=`<div class="row wrap"><span class="${suspect.length?'notice':'note'}">${message}</span>${suspect.length?btn('seeFlags',tr('Revisar','Review')):''}</div>`;
    if(suspect.length)by('seeFlags').onclick=()=>openTab(1);
    const cols=['#',tr('Consigna (°C)','Set (°C)'),'n','x̄ (°C)','εx (°C)','ȳ (°C)','εy (°C)','C (°C)','εC (°C)','r (°C)'];
    by('means').innerHTML=table(cols,pts.map((p,j)=>{
      const row=[p.num,p.target,p.n,fmt(p.x,3),sig(p.dx,4),fmt(p.y,3),sig(p.dy,4),fmt(p.correction,3),sig(p.error,4),sig(f?.rows[j].r,4)];
      row.flag=!!(p.suspect||f?.rows[j].flag);return row;
    }),tr('Abre la lupa o toma una serie en el banco.','Open the lens or take a series at the bench.'));
    by('dispersion').innerHTML=table([cols[1],tr('Instrumento','Instrument'),'n',tr('Media (°C)','Mean (°C)'),'s (°C)','s/√n (°C)','3s/√n (°C)','ε₀ (°C)',tr('Resultado (°C)','Result (°C)')],
      pts.flatMap(p=>[p.ref,p.glass].map((s,j)=>[
        p.target,j?tr('Vidrio','Glass'):'Pt100',p.n,fmt(s.mean,4),sig(s.sd),sig(s.se),sig(s.random),
        sig(j?W.dy:W.dx),pm(s.mean,s.error)
      ])));
    const series=[];
    if(pts.length){
      const ext=pts.flatMap(p=>[p.x,p.y]),low=Math.min(...ext),high=Math.max(...ext);
      const pad=Math.max(.6,(high-low)*.04);
      series.push({name:'y = x',style:'dash',color:colors[5],points:[{x:low-pad,y:low-pad},{x:high+pad,y:high+pad}],inspect:false});
    }
    if(f)series.push({name:tr('Ajuste','Fit'),style:'line',points:f.line,color:colors[1],inspect:false});
    const x='Pt100 (°C)';
    series.push({name:tr('Medias','Means'),points:(f?.rows??pts).map(p=>({...p,flag:p.suspect||p.flag})),color:colors[0]});
    plot('calLine',{x,y:tr('Vidrio (°C)','Glass (°C)'),series});
    residuals('differences',f,x,'r (°C)');
    const law=MetData.equation(f,tr('Vidrio','Glass'),'Pt100');
    MetData.figure('calLine','termometria-calibracion',tr('Calibración del termómetro','Thermometer calibration'),law);
    MetData.figure('differences','termometria-residuos',tr('Residuos de la calibración','Calibration residuals'),law);
    by('result').innerHTML=summary(f,'','°C','m','b');
    text('sigma','σᵣₑₛ = '+sig(f?.sigma)+' °C');
    correction();
  }
  function correction(){
    const {f}=W.analyse(S.rows);
    const v=number(by('rawY').value),dy=number(by('rawDy').value);
    const a=W.correct(f,v,dy),box=by('correction');
    if(!f||f.n<3){
      box.textContent=tr('Mide al menos tres consignas distintas.','Measure at least three set points.');return;
    }
    if(!a||v< -10||v>110){
      box.textContent=Math.abs(f.a)<1e-12?tr('La pendiente es nula.','Zero slope.'):
        tr('Comprueba la lectura y la incertidumbre.','Check reading and uncertainty.');return;
    }
    box.innerHTML=`<strong>T = ${pm(a.t,a.err,'°C')}</strong> · C = ${fmt(a.correction,3)} °C
      <p class="note">${tr('Aportaciones en °C','Contributions in °C')} · ${tr('vidrio','glass')} ${sig(a.instrument)} · ${tr('ajuste','fit')} ${sig(a.regression)}</p>`+
      (a.out?'<p class="notice">'+tr('Fuera del intervalo de calibración. Es una extrapolación.','Outside the calibration interval. This is an extrapolation.')+'</p>':'');
  }
  function raw(){
    const heads=['#','t (s)',tr('Consigna (°C)','Set (°C)'),'x (°C)','y (°C)',tr('Uso','Use'),tr('Avisos','Flags'),
      tr('Inmersión (mm)','Depth (mm)'),tr('Vista (°)','Angle (°)'),tr('Fase','Phase'),tr('Modo','Mode'),
      tr('Nota','Note'),tr('Motivo de exclusión','Reason for exclusion')];
    const yes=tr('Sí','Yes'),no=tr('No','No');
    by('clearRows').disabled=!S.rows.length;
    by('observations').innerHTML=table(heads,S.rows.map((p,j)=>{
      const row=[j+1,fmt(p.time,1),p.target,fmt(p.x,3),sig(p.y,7),p.use?yes:no,flags(p)||'—',fmt(p.depth,1),p.angle,
        labels[p.phase],method(p),p.note,p.reason];
      row.flag=p.use&&p.flags.length;return row;
    }));
    by('observations').querySelectorAll('tbody th').forEach((el,j)=>{
      el.innerHTML=btn('rev'+j,'#'+(j+1),'','',tr('Revisar lectura ','Review reading ')+(j+1));
      el.firstChild.onclick=()=>inspect(j);
      if(!S.rows[j].use)el.parentNode.classList.add('excluded');
    });
  }
  function inspect(j){
    const p=S.rows[j];checked=j;
    text('reviewed','#'+(j+1)+' · Pt100 '+fmt(p.x,3)+' °C · '+tr('Vidrio ','Glass ')+sig(p.y,7)+' °C · '+time(p.time));
    text('hints',flags(p));
    by('ignore').checked=!p.use;
    by('reviewNote').value=p.note;
    by('why').value=p.reason;
    by('why').disabled=p.use;
    text('reasonError','');
    review.showModal();
  }
  by('ignore').onchange=e=>{by('why').disabled=!e.target.checked;text('reasonError','')};
  by('okReview').onclick=()=>{
    const p=S.rows[checked],reason=by('why').value.trim(),use=!by('ignore').checked;
    if(!use&&!reason){
      text('reasonError',tr('Justifica la exclusión para conservarla en el registro.','Please record the reason for this exclusion.'));
      by('why').focus();return;
    }
    p.use=use;p.reason=use?'':reason;p.note=by('reviewNote').value.trim();
    const old=by('observations').firstChild;
    const top=old.scrollTop,left=old.scrollLeft;
    review.close();raw();save();
    by('observations').firstChild.scrollTo(left,top);by('rev'+checked).focus({preventScroll:true});
  };
  function propagate(){
    const type=by('mode').value,power=type==='power',linear=by('method').value==='linear';
    text('varV',power?'p':'v');by('dv').disabled=power;
    const [u,du,v,dv]=['u','du','v','dv'].map(id=>number(by(id).value));
    const a=W.propagate(type,u,du,v,power?0:dv,linear),out=by('propagation');
    if(!a){
      out.textContent=tr('Revisa los números, el signo de las incertidumbres y el dominio de la operación.','Check the numbers, signs of the uncertainties and domain of the operation.');return;
    }
    const sign=linear?tr('Suma de valores absolutos','Sum of absolute values'):tr('Suma cuadrática','Sum in quadrature');
    const unit=by('unit').value.trim();
    const lines=[[tr('Valor sin redondeo final','Before final rounding'),sig(a.value,8)],
      [sign,sig(a.error,8)],[tr('Incertidumbre relativa','Relative uncertainty'),Number.isFinite(a.rel)?sig(a.rel)+' %':'—']];
    const col=['u','v'].slice(0,power?1:2).map((s,j)=>[s,sig(j?a.b:a.a,6),fmt(j?a.p2:a.p1,1)]);
    out.innerHTML=`<h3>F = ${esc(pm(a.value,a.error,unit))}</h3>
      <dl class="stats">${lines.map(([s,v])=>'<div><dt>'+s+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
      ${table([tr('Variable','Source'),'cᵢ'+(unit?' ('+unit+')':''),tr('Fracción cuadrática (%)','Quadratic share (%)')],col)}`;
  }
  by('sample').onclick=()=>{
    for(const id of ['mode','method','u','du','v','dv','unit'])by(id).value=defaults[storeFields.indexOf(id)];
    propagate();save();
  };
  function ownData(){
    const s=by('own').value.trim();
    const data=MetData.parse(s);
    if(data.length>2001)throw Error(tr('Se admiten hasta 2000 filas.','Up to 2000 rows.'));
    const pts=[];
    for(const [j,row] of data.entries()){
      if(j===0&&row.length>=2&&row.slice(0,2).every(t=>!Number.isFinite(number(t))&&/[a-zA-Zα-ω]/.test(t)))continue;
      const [x,y,dx=0,dy=0]=row.map(number);
      if(![x,y,dx,dy].every(v=>Number.isFinite(v)&&Math.abs(v)<1e90)||dx<0||dy<0||row.length>4||row.length===3){
        throw Error(tr('Revisa la fila ','Check row ')+(j+1)+tr('. Escribe x e y o las cuatro columnas.','. Enter x and y or all four columns.'));
      }
      pts.push({x,y,dx,dy,num:pts.length+1});
    }
    if(pts.length>2000)throw Error(tr('Se admiten hasta 2000 filas.','Up to 2000 rows.'));
    return {pts,f:MetData.fit(pts),x:by('xname').value.trim()||'x',y:by('yname').value.trim()||'y'};
  }
  function own(clear=false){
    ownActive=false;by('ownSave').disabled=true;text('ownErr','');
    let data;
    if(!clear)try{data=ownData()}catch(e){text('ownErr',e.message)}
    const {x,y,f,pts}=data||{x:'x',y:'y',f:null,pts:[]};
    MetData.chart('ownPlot',pts,f,x,y);
    residuals('ownDiff',f,x,'r · '+y);
    MetData.figure('ownPlot','datos-ajuste',tr('Medidas y ajuste','Readings and fit'),MetData.equation(f));
    MetData.figure('ownDiff','datos-residuos',tr('Residuos del ajuste','Fit residuals'),MetData.equation(f));
    by('ownResult').innerHTML=summary(f,'','','m','b')+
      (f?'<p>σᵣₑₛ = '+sig(f.sigma,6)+'</p>':'');
    by('ownTable').hidden=!pts.length;
    by('ownTable').innerHTML=table(['#',x,y,'εx','εy','mx + b','r'],(f?.rows||pts).map(p=>{
      const a=[p.num,p.x,p.y,p.dx,p.dy,p.pred,p.r].map(v=>sig(v,8));
      a.flag=p.flag;return a;
    }));
    if(pts.length){ownActive=true;by('ownSave').disabled=false}
    by('transfer').disabled=!S.rows.some(p=>p.use);
    if(clear)text('ownErr',tr('Pulsa Ajustar para aplicar los cambios.','Press Fit to apply changes.'));
  }
  by('ownFit').onclick=()=>own();
  by('transfer').onclick=()=>{
    const apply=()=>{
      const pts=W.groups(S.rows);
      by('xname').value='Pt100 (°C)';by('yname').value=tr('Vidrio (°C)','Glass (°C)');
      by('own').value=pts.map(p=>[p.x,p.y,p.dx,p.dy].map(v=>sig(v,12)).join('\t')).join('\n');
      own();save();
    };
    if(by('own').value.trim())ui.confirm(tr('Se sustituirán las filas de esta tabla por las medias. Se conservará el registro del baño.','Replace the rows in this table with bath means. The original log is kept.'),apply,
      tr('Sustituir','Replace'),tr('Traer medias','Use bath means'));
    else apply();
  };
  by('ownSave').onclick=()=>{
    if(!ownActive)return;
    const {x,y,f,pts}=ownData();
    csv('ajuste',['n',x,y,'εx','εy','mx + b','r','m','εm','b','εb','R²','σ_res',tr('Conclusión','Conclusion')],
      (f?.rows||pts).map((p,j)=>[p.num,p.x,p.y,p.dx,p.dy,p.pred,p.r,f?.a,f?.da,f?.b,f?.db,f?.r2,f?.sigma,j?'':by('ownNote').value]));
  };
  by('csv').onclick=()=>{
    csv('termometria',['n','t_s','consigna_C','Pt100_C','vidrio_C','err_Pt100_C','err_vidrio_C','inmersion_mm','angulo_deg',
      'estado','modo','avisos','incluir','nota','exclusion','conclusion'],
    S.rows.map((p,j)=>[j+1,p.time,p.target,p.x,p.y,p.dx,p.dy,p.depth,p.angle,labels[p.phase],method(p),
      flags(p),p.use?1:0,p.note,p.reason,j?'':by('conclusion').value]));
  };
  by('saveAvg').onclick=()=>{
    const {pts,f}=W.analyse(S.rows);
    csv('calibracion',['i','consigna_C','n','x_C','ex_C','sx_C','y_C','ey_C','sy_C','C_C','eC_C','r_C','m','em','b_C','eb_C',
      'R2','sigma_res_C','aviso','conclusion'],
      pts.map((p,j)=>[p.num,p.target,p.n,p.x,p.dx,p.ref.sd,p.y,p.dy,p.glass.sd,p.correction,p.error,
        f?.rows[j].r,f?.a,f?.da,f?.b,f?.db,f?.r2,f?.sigma,p.suspect?1:0,j?'':by('conclusion').value]));
  };
  function openTab(i){
    S.tab=i;
    tabs.forEach((s,j)=>{
      by('tab'+j).setAttribute('aria-pressed',String(i===j));by('tabBody'+j).hidden=i!==j;
    });
    by('csv').disabled=!S.rows.length;
    [analysis,raw,propagate,own][i]();
    by('book-body').scrollTop=0;save();
  }
  tabs.forEach((s,i)=>by('tab'+i).onclick=()=>openTab(i));
  for(const id of storeFields)by(id).oninput=()=>{
    if(id==='rawY'||id==='rawDy')correction();
    else if(S.tab===2){
      if(id==='mode'&&by(id).value!=='ratio')by('unit').value='';
      propagate();
    }else if(['own','xname','yname'].includes(id)&&ownActive)own(true);
    save();
  };
  ui.onBook=()=>{pause();openTab(S.tab)};
  ui.onClose=showBench;
  by('clearRows').onclick=()=>ui.confirm(
    tr('Se borrarán las lecturas y la conclusión del baño. Puedes descargarlas antes como CSV.',
      'Delete the readings and conclusion from the bath. You can download a CSV first.'),
    ()=>{S.rows=[];by('conclusion').value='';openTab(1);showBench()},
    tr('Borrar','Clear'),tr('Borrar lecturas','Clear readings'));
  ui.onReset=()=>{
    pause();
    const apply=()=>{
      S=initial();meter=initMeter();clock=0;
      storeFields.forEach((id,j)=>by(id).value=defaults[j]);
      showBench();B.focus('');ui.msg('');
    };
    if(S.rows.length||storeFields.some((id,j)=>by(id).value!==defaults[j]))ui.confirm(
      tr('Se reiniciará el baño y se borrarán las lecturas, notas y datos propios de esta práctica.',
        'Reset the bath and clear readings, notes and your own data for this experiment.'),apply);
    else apply();
  };
  showBench();B.start({...lab,tick});
})();
