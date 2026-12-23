/* Observación con Earth y perfil vertical de temperatura.
 * INNOVA-FIS-LAB · Universidad Rey Juan Carlos. CC BY-NC-SA 4.0.
 * Los datos meteorológicos públicos y las imágenes se citan en la guía. */
(() => {
  'use strict';
  const W=MetWeather,C=MetCartography,M=MetMaps;
  const {by,tr,en,esc,fmt,sig,pm,number,table,plot,csv,colors}=MetData;
  const {btn,select,dialog,eq,check,icon}=MetUI;
  const {latlon,captureId,surface}=M;
  const key='innova-meteo-Earth-v1';
  const initial=()=>({mode:'earth',level:0,wind:true,play:!matchMedia('(prefers-reduced-motion: reduce)').matches,
    grid:false,coast:false,hour:12,split:null,view:{lon:-9,lat:35,zoom:1},pin:{lon:-.5,lat:39.5},
    active:0,points:[null,null,null],shots:[],serial:0,region:'',comment:'',actual:false});
  const S=initial();
  try{
    const old=JSON.parse(sessionStorage.getItem(key));
    if(old&&Object.hasOwn(C.names,old.mode)&&[0,...W.levels].includes(old.level)&&
       Number.isFinite(old.view?.lon+old.view.lat+old.view.zoom+old.pin?.lon+old.pin.lat)&&
       old.points?.length===3&&Array.isArray(old.shots))Object.assign(S,old);
  }catch{}
  const satellite=()=>S.mode==='meteosat';
  function validHour(n){return Number.isInteger(n)&&n>=0&&n<=23?n:12}
  S.hour=validHour(S.hour);
  if(!satellite()||S.hour!==12||!Number.isFinite(S.split))S.split=null;
  else S.split=W.clamp(S.split,.01,.99);
  const persist=()=>{try{sessionStorage.setItem(key,JSON.stringify(S));return true}catch{return false}};
  const presets=[
    [tr('Valencia · costa','Valencia · coast'),-.5,39.5,9],
    [tr('Mar Balear','Balearic Sea'),1.5,39.75,8],
    [tr('Madrid · meseta','Madrid · plateau'),-3.75,40.5,9],
    [tr('Golfo de Cádiz','Gulf of Cadiz'),-7,36,8],
    [tr('Canarias','Canary Islands'),-16.5,28.25,8],
    [tr('Pirineos','Pyrenees'),.75,42.75,10],
    [tr('Atlántico','Atlantic'),-31,39,3],
    [tr('Norte de África','North Africa'),-2,33,6]
  ];
  const earth='https://earth.nullschool.net/';
  const outIcon='<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const a=(href,text)=>`<a href="${href}" rel="noopener" target="_blank">${text} ${outIcon}</a>`;
  const guide=tr(`
    <h2>Una borrasca en altura</h2>
    <p>Explora el episodio del 29 de octubre de 2024 a las 12 UTC. El globo combina el relieve de la NASA con la nubosidad del modelo GFS. Elige «Acercar → DANA · Meteosat» para ver cómo evolucionan las nubes sobre la Península.</p>
    <h2>Un día con Meteosat</h2>
    <p>En «Capa → Meteosat» mueve el control de hora o pulsa el botón de reproducción. Las imágenes se descargan al pedirlas. Cada paso avanza una hora UTC, de 00 a 23. Pulsa «Valencia» para seguir los cambios cerca de la costa. El fondo oscuro indica dónde termina la imagen.</p>
    <p>Activa «Comparar a las 12 UTC» y desliza la división. A la izquierda está la nubosidad del modelo sobre el relieve y a la derecha, el satélite. La cuadrícula del GFS abarca unos 25 km por celda. La luz y el espesor de las nubes también influyen en cómo se ven.</p>
    <p>«Volver al GFS» mantiene el encuadre y la cruz para estudiar el perfil. Todas las lecturas del modelo corresponden a las 12 UTC.</p>
    <h2>Observación</h2>
    <ol><li>Elige «Acercar → Península ibérica». Arrastra para girar, usa la rueda o dos dedos para acercarte y pulsa sobre el mapa para situar la cruz. Las coordenadas también se pueden escribir.</li>
    <li>Selecciona temperatura, viento, presión y humedad. Cambia el nivel cuando la variable lo permita. Con «Captura» descarga el mapa y anota en «Datos → Mapas» qué llama tu atención. Allí tienes la lista de las cinco capturas de la ficha.</li>
    <li>Selecciona tres entornos distintos, por ejemplo el mar Balear, la Meseta y la costa de Valencia. Guarda cada perfil en un punto diferente y examina las tres rectas en «Datos».</li></ol>
    <h2>Otras fechas con Earth</h2>
    <p>Abre ${a(earth,'Earth')}, elige <b>Air → Temp</b> y cambia <b>Height</b> sin mover el punto. Comprueba las unidades y la hora UTC. En «Anotar Earth» puedes introducir tus propias lecturas y descartar niveles subterráneos. El globo local mantiene su fecha de referencia.</p>
    <h2>Cómo leer el mapa</h2>
    <p>Las estelas muestran hacia dónde se mueve el aire. La lectura en grados indica de dónde viene, desde el norte y en sentido horario. La animación acelera el movimiento en un campo fijo. Solo la secuencia de Meteosat cambia de hora.</p>
    <p>En superficie, la temperatura y la humedad son del aire a 2 m y el viento corresponde a 10 m. Distingue la presión del terreno de la presión reducida al nivel del mar. Las líneas de igual presión se separan 4 hPa y las de igual altura geopotencial, 60 m.</p>
    <p>El agua precipitable mide la columna de vapor en milímetros de agua líquida. La tasa de precipitación corresponde al instante del análisis. Para hablar de acumulados hacen falta más horas. El color se satura en los extremos de la escala y el rayado indica niveles bajo el terreno del modelo.</p>
    <h2>Gradiente ambiental</h2>
    <p>Ajusta los niveles de presión válidos. La temperatura superficial T<sub>Sfc</sub> se estudia aparte. La pendiente es negativa si el aire se enfría al ascender.</p>`,
    `<h2>An upper-level low</h2>
    <p>Explore the weather on 29 October 2024 at 12 UTC. The globe combines NASA topography with GFS cloud cover. Choose “Zoom in → Storm · Meteosat” to track clouds over Iberia.</p>
    <h2>A day with Meteosat</h2>
    <p>Choose “Layer → Meteosat”, move the time slider or press Play. Images load on demand. Each step advances one hour, from 00 to 23 UTC. Press “Valencia” to follow changes near the coast. The dark background falls outside the satellite image.</p>
    <p>Enable “Compare at 12 UTC” and slide the divider. The left side shows model clouds over terrain, the right side shows the satellite image. Each GFS cell spans about 25 km. Lighting and cloud thickness also affect the appearance of clouds.</p>
    <p>“Back to GFS” keeps your view and pin for the profile. All model readings are for 12 UTC.</p>
    <h2>Observation</h2>
    <ol><li>Choose “Zoom in → Iberian Peninsula”. Drag to turn, scroll or pinch to zoom and tap the map to position the crosshair. You can also enter coordinates.</li>
    <li>Select temperature, wind, pressure and humidity. Change the height where available. Use “Snapshot” to download the map. In “Data → Maps” you can add notes and check the five required snapshots.</li>
    <li>Choose three settings such as the Balearic Sea, the plateau and the coast of Valencia. Record a separate profile at each site and compare their lines in “Data”.</li></ol>
    <h2>Other times with Earth</h2>
    <p>Open ${a(earth,'Earth')}, select <b>Air → Temp</b> and change <b>Height</b> without moving the pin. Check units and UTC. Use “Enter Earth” for your readings and exclude underground levels. The local globe keeps its reference date.</p>
    <h2>Reading the map</h2>
    <p>Trails move with the air. Wind bearings indicate where the air comes from, measured clockwise from north. Animation speeds up the motion in a fixed field. Only the Meteosat sequence changes time.</p>
    <p>Surface air temperature and humidity are at 2 m and wind is at 10 m. Distinguish surface pressure from mean sea-level pressure. Isobars are spaced every 4 hPa and height contours every 60 m.</p>
    <p>Precipitable water measures column water vapour in mm of liquid water. The precipitation rate is instantaneous. Accumulations require more time steps. Colours saturate at the ends of the scale. Hatching marks levels below the model terrain.</p>
    <h2>Environmental lapse rate</h2>
    <p>Fit valid pressure levels. Study surface temperature T<sub>Sfc</sub> separately. A negative slope indicates cooling with height.</p>`)
    +eq(String.raw`T=az+b,\quad\Gamma=-a,\quad\varepsilon_\Gamma=\varepsilon_a`,'T = az + b, Γ = −a, εΓ = εa')
    +tr(`<p>Usa primero las altitudes de la ficha. Si todas las muestras son GFS, compara después con sus alturas geopotenciales. La relación presión-altura cambia con el estado del aire.</p>
    <p>Examina los residuos. Un cambio de signo de la pendiente entre capas puede indicar una inversión. Compara Γ con 9,8 K/km en aire seco y con el intervalo orientativo de 4 a 7 K/km en aire saturado. El gradiente medio por sí solo no establece la estabilidad.</p>
    <h2>Interpreta</h2>
    <p>Localiza los contrastes de temperatura. En el hemisferio norte, busca el giro antihorario alrededor de las bajas y el horario alrededor de las altas. Contrasta el flujo desde el mar con la humedad y las nubes. Considera el relieve y la inercia térmica del mar al comparar T<sub>Sfc</sub> con T<sub>1000</sub>.</p>
    <p>¿En qué punto disminuye más deprisa la temperatura con la altura? ¿Encajan los residuos y el viento en altura con la estructura de las nubes? Separa la observación de la interpretación.</p>
    <h2>Datos y límites</h2>
    <p class="note">Análisis de ${a('https://www.ncei.noaa.gov/products/weather-climate-models/global-forecast','NOAA / NCEP GFS')} a 0,25° en torno a la Península y 1° en el resto del globo. Las lecturas son interpolaciones de la malla, no observaciones de una estación. El modelo no resuelve los máximos locales de lluvia. Consulta el ${a('https://repositorio.aemet.es/bitstream/20.500.11765/16360/1/informe_episodio_dana_29_oct_2024_.pdf','informe de AEMET')}.</p>
    <p class="note">EUMETSAT Meteosat data 2024 · ${a('https://user.eumetsat.int/catalogue/EO%3AEUM%3ADAT%3A0913','GeoColour RGB')} · CC BY 4.0. El instrumento FCI de Meteosat-12 estaba en fase de pruebas. Cada hora identifica un barrido de varios minutos. De día se aproxima el color natural. Por la noche se combinan nubes en infrarrojo y un fondo de luces urbanas.</p>
    <p class="note">Relieve de NASA Blue Marble, octubre de 2004. Imágenes MODIS de Terra y Aqua sobre la Península y mosaico global VIIRS de NOAA-20, mediante NASA EOSDIS, GIBS y Worldview. Las pasadas tienen horas distintas y los casquetes grises indican falta de cobertura. Costas de Natural Earth.</p>
    <p class="note">Teclado sobre el mapa. Flechas para girar, + y − para acercar o alejar y Entrar para situar el punto en el centro. Los datos se guardan en esta pestaña. Exporta el CSV antes de cerrar.</p>`,
    `<p>Start with worksheet heights. If all profiles are GFS, compare the fits with geopotential heights. The pressure to height relation depends on the state of the air.</p>
    <p>Examine the residuals. Look for an inversion where the slope changes sign. Compare Γ with the dry adiabatic rate of 9.8 K/km and the typical saturated range of 4 to 7 K/km. The average lapse rate alone cannot establish stability.</p>
    <h2>Interpretation</h2>
    <p>Locate strong temperature contrasts. In the northern hemisphere look for anticlockwise circulation around lows and clockwise circulation around highs. Compare winds from the sea with moisture and clouds. Consider relief and ocean thermal inertia when comparing T<sub>Sfc</sub> and T<sub>1000</sub>.</p>
    <p>Which point cools fastest with height? Are the residuals and upper-level winds consistent with cloud structure? Separate description from interpretation.</p>
    <h2>Data and limitations</h2>
    <p class="note">${a('https://www.ncei.noaa.gov/products/weather-climate-models/global-forecast','NOAA / NCEP GFS')} analysis at 0.25° near Iberia and 1° elsewhere. Readings are interpolated from the grid and differ from station observations. The model cannot resolve local rainfall peaks. See the ${a('https://repositorio.aemet.es/bitstream/20.500.11765/16360/1/informe_episodio_dana_29_oct_2024_.pdf','AEMET report')}.</p>
    <p class="note">EUMETSAT Meteosat data 2024 · ${a('https://user.eumetsat.int/catalogue/EO%3AEUM%3ADAT%3A0913','GeoColour RGB')} · CC BY 4.0. Meteosat-12 FCI was in its commissioning phase. Each time identifies a scan lasting several minutes. Daylight colours approximate a natural view. Night scenes combine infrared clouds with a city light background.</p>
    <p class="note">NASA Blue Marble topography from October 2004. MODIS Terra and Aqua images of Iberia and the global NOAA-20 VIIRS mosaic via NASA EOSDIS, GIBS and Worldview. Overpass times differ. Grey polar caps lack coverage. Natural Earth coastlines.</p>
    <p class="note">Keyboard on map. Use the arrow keys to rotate, + and − to zoom and Enter to centre the pin. Data are kept in this tab. Export a CSV before closing.</p>`)
    +`<p class="note">${a('lib/meteo/tierra/fuentes.html',tr('Fuentes y resolución','Sources and resolution'))} · ${a('https://worldview.earthdata.nasa.gov/?v=-14,32,9,47&t=2024-10-29','NASA Worldview')}</p>`;
  const name='Observación con Earth y perfil vertical de temperatura';
  const profileName=tr('Perfiles','Profiles'),mapsName=tr('Mapas','Maps');
  const modeName=tr('Capa','Layer'),spot=tr('Punto de observación','Observation point');
  const selectLevel=tr('Nivel','Height'),which=tr('Ir al punto','Go to site');
  const study=tr('Altitudes de la ficha','Worksheet heights');
  const storm=tr('DANA · Meteosat','Storm · Meteosat');
  const views=[['spain',tr('Península ibérica','Iberian Peninsula')],['sat',storm],['mare',tr('Mediterráneo','Mediterranean')],['can',tr('Canarias','Canary Islands')],
    ['atl',tr('Atlántico norte','North Atlantic')],['pin',tr('Centrar la cruz','Centre crosshair')]];
  const ui=MetUI.page({
    name,heading:tr('Observación con Earth','Observations with Earth'),sheet:'web-earth',guide,
    views,alt:tr('Globo meteorológico. Arrastra para girar, pulsa para medir o usa las flechas y Entrar.',
      'Weather globe. Drag to rotate and tap to measure or use the arrow keys and Enter.'),
    tools:btn('minus','−','square plus','',tr('Alejar','Zoom out'))+btn('plus','+','square plus','',tr('Ampliar','Zoom in'))+
      btn('shot',tr('Captura','Snapshot'),'','save',tr('Guardar mapa en PNG','Save map as PNG')),
    reading:`<span id="mapName">${tr('Cargando el globo…','Loading globe…')}</span>`,
    panel:`<section class="section"><h3>${modeName}</h3>
      <div class="var">${select('layerMode',modeName,Object.entries(C.names),S.mode)}
        ${select('level',selectLevel,[[0,surface],...W.levels.map(p=>[p,p+' hPa'])],S.level)}
        ${select('windMode',tr('Mostrar viento','Show wind'),[['flow',tr('Estelas','Trails')],['arrows',tr('Flechas','Arrows')],['off',tr('Ocultar','Hide')]],'flow')}</div>
      ${btn('seeStorm',storm,'','play')}
      <div id="film" hidden>
        <div id="timeline">
          <div class="playbar">
            ${btn('runHours','','primary','play',tr('Reproducir la secuencia','Play sequence'))}
            ${btn('earlier','‹','','',tr('Hora anterior','Previous hour'))}
            <output id="timeUTC" for="hour"></output>
            ${btn('later','›','','',tr('Hora siguiente','Next hour'))}</div>
          <input type="range" min="0" max="23" step="1" id="hour" aria-label="${tr('Hora UTC','UTC hour')}">
          <div class="ends"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
        </div>
        <div id="slicing" hidden>
          <div class="ends"><span>GFS</span><span>Meteosat</span></div>
          <input type="range" min="1" max="99" step="1" id="slice" aria-label="${tr('Separación entre modelo y satélite','Model and satellite divider')}">
        </div>
        ${check('contrast',tr('Comparar a las 12 UTC','Compare at 12 UTC'),false)}
      </div>
      <div class="row spread flags">${check('coast',tr('Costas','Coasts'),S.coast)}${check('grid',tr('Malla','Grid'),S.grid)}
        <a class="ext" href="${earth}" rel="noopener" target="_blank">Earth ${outIcon}</a></div>
      <p class="note" id="hint"></p>${btn('retry',tr('Reintentar','Retry'))}</section>
    <section class="section"><h3 id="sensorTop">${spot}</h3>
      ${btn('position',latlon(S.pin),'','tune',tr('Elegir coordenadas','Choose coordinates'))}
      <div id="near"></div><div id="current" aria-live="polite"></div>
      <div id="satControls" hidden>
        <div class="row even">${btn('regionSat',tr('Península','Iberia'))}${btn('coastSat','Valencia')}</div>
        ${btn('toForecast',tr('Volver al GFS · 12 UTC','Back to GFS · 12 UTC'),'primary')}
        <p class="note" id="satHint"></p></div></section>
    <section class="section" id="pointActions"><h3>${profileName}</h3>
      <div class="segment">${S.points.map((_,i)=>btn('site'+i,'P'+(i+1))).join('')}</div>
      ${btn('keepPoint',tr('Guardar perfil','Save profile'),'primary')}
      <div class="row even">${btn('manual',tr('Anotar Earth','Enter Earth'))}${btn('compare',tr('Comparar','Compare'))}</div>
    </section>`,
    bookTitle:tr('Observaciones','Observations'),bookActions:btn('csv','CSV','','save'),
    book:`<nav id="worktabs">${btn('profilesTab',profileName)}${btn('atlasTab',mapsName)}${btn('notesTab',tr('Discusión','Discussion'))}</nav>
      <div id="report">
        <section class="panel"><div class="row spread"><h3>${tr('Puntos de observación','Observation sites')}</h3>
          ${btn('addEarth',tr('Introducir datos de Earth','Enter Earth readings'))}</div><div id="options"></div>
          <div class="row">${select('heights',tr('Referencia de altitud','Height reference'),[['guide',study],['model',tr('Alturas del GFS','GFS heights')]],'guide')}
          <span class="note grow" id="heightNote"></span></div></section>
        <div class="book-grid">
          <section class="panel"><h3>${tr('Temperatura frente a altitud','Temperature vs altitude')}</h3>
            <div id="profilesPlot"></div><div id="laws"></div></section>
          <section class="panel"><h3>${tr('Residuos del ajuste','Fit residuals')}</h3>
            <div id="diffPlot"></div><div id="resInfo"></div></section>
        </div>
        <section class="panel"><h3>${tr('Gradiente térmico ambiental','Environmental lapse rate')}</h3><div id="fitTable"></div>
          <p class="note">${tr('Se ajusta T = az + b. Con dos niveles la recta pasa por ambos puntos y no se puede estimar el error de la pendiente.',
            'Fit T = az + b. With two levels, the line passes through both and the slope error cannot be estimated.')}</p>
          <div id="gradientInfo"></div></section>
        <div class="book-grid"><section class="panel"><h3>${tr('Temperaturas por nivel','Temperature by level')}</h3>
          <div id="profileTable"></div><p class="note">${tr('El guion largo indica un nivel ausente, excluido o bajo el terreno. T<sub>Sfc</sub> no forma parte del ajuste.',
          'A dash means missing, excluded or underground. Surface air temperature is excluded from the fit.')}</p></section>
          <section class="panel"><h3>${tr('Desviaciones y capas','Residuals and layers')}</h3>
            <div id="resTable"></div><div id="layersInfo"></div></section></div>
      </div>
      <div id="atlas" hidden>
        <section class="panel"><h3>${tr('Cinco mapas de la ficha','Five worksheet maps')}</h3><div id="checklist" class="row"></div>
          <p class="note">${tr('Elige una variable para verla en el globo. Ajusta la región y pulsa «Captura». Si has utilizado Earth, registra el nombre de tu imagen y su hora UTC.',
          'Choose a variable to see it on the globe. Set the region and press “Snapshot”. For Earth, record your image name and UTC time.')}</p>
          ${btn('recordPhoto',tr('Registrar captura externa','Log external snapshot'))}</section>
        <section class="panel"><h3>${tr('Registro de capturas','Snapshot log')}</h3><div id="maps"></div></section>
      </div>
      <section id="notes" class="panel" hidden>
        <label class="grid-field">${tr('Región y referencia del grupo','Region and group reference')}<input type="text" maxlength="160" id="region"></label>
        <p>${tr('Describe primero los mapas y después interpreta los perfiles. ¿Qué diferencias ves entre el mar y el continente? ¿Coinciden los gradientes térmicos con el viento y la humedad? ¿Cambian las conclusiones al examinar los residuos o las alturas del modelo?',
          'Describe the maps first, then interpret the profiles. What differs over land and sea? Are temperature gradients consistent with wind and humidity? Do residuals or model heights change your conclusions?')}</p>
        <label class="grid-field">${tr('Situación sinóptica, comparación de los tres puntos y limitaciones','Synoptic situation, comparison of the three sites and limitations')}<textarea id="comment" rows="10" maxlength="12000"></textarea></label>
        <p class="note">${tr('Tus anotaciones se guardan en esta pestaña y se incluyen en el CSV.','Your notes are saved in this tab and included in the CSV.')}</p></section>`
  });
  const brief={mslp:tr('Presión (MSL)','Pressure (MSL)'),water:tr('Agua (PW)','Water (PW)'),rh:tr('Humedad (%)','Humidity (%)'),
    rate:tr('Precipitación','Precipitation'),gh:tr('Geopotencial','Geopotential')};
  const contract=new ResizeObserver(()=>{
    const title=by('layerMode'),small=title.offsetWidth<190;
    for(const o of title.options)o.textContent=small&&brief[o.value]?brief[o.value]:C.names[o.value];
    by('level').options[0].textContent=by('level').offsetWidth<101?'Sfc':surface;
  });
  contract.observe(by('layerMode'));contract.observe(by('level'));
  let ready=false,busy=false,tab='report',loadMsg,opening=false;
  const windMode=()=>S.wind?(S.play?'flow':'arrows'):'off';
  const visible=s=>map.visible(s);
  function refreshSlots(){
    const n=S.points.filter(Boolean).length;
    ui.count(n+S.shots.length);
    for(let i=0;i<3;i++){
      const b=by('site'+i),s=S.points[i];
      b.setAttribute('aria-pressed',String(i===S.active));
      b.textContent='P'+(i+1)+(s?' ✓':'');
      b.title=s?latlon(s):tr('Punto libre','Empty slot');
    }
    by('keepPoint').textContent=(S.points[S.active]?tr('Sustituir','Replace'):tr('Guardar perfil','Save profile'))+' P'+(S.active+1);
    by('keepPoint').disabled=busy||!ready||satellite();
    by('shot').disabled=opening||!ready;
    by('compare').disabled=n===0;
    by('csv').disabled=!n&&!S.shots.length&&!S.comment&&!S.region;
  }
  function position(){
    const {lon,lat}=S.pin;
    by('position').innerHTML=icon('tune',15)+latlon(S.pin,2);
    if(!ready)return;
    const desc=map.style;
    const o=W.observation(lon,lat,S.level);
    by('reading').innerHTML=M.legend(desc,S.level,o);
    if(satellite()){
      const inside=lon>=-14&&lon<=9&&lat>=32&&lat<=47;
      const note=desc.split!=null?tr('Mueve el divisor para comparar las nubes.','Slide the divider to compare clouds.'):
        tr('Cada imagen avanza una hora. Los perfiles del GFS corresponden a las 12 UTC.','Images are one hour apart. GFS profiles are for 12 UTC.');
      by('satHint').textContent=!visible(S.pin)?tr('Cruz fuera de la vista. Pulsa las coordenadas.','Pin off screen. Tap coordinates.'):
        inside?note:tr('La cruz queda fuera de la imagen de Meteosat.','The pin lies outside the Meteosat image.');
      by('position').setAttribute('aria-label',latlon(S.pin));
      persist();return;
    }
    const kind=o.land>.7?tr('Tierra','Land'):o.land<.3?tr('Mar','Sea'):tr('Costa','Coast');
    const onMap=visible(S.pin);
    const where=onMap?kind+' · '+fmt(o.h,0)+' m · '+fmt(o.ps,1)+' hPa':
      tr('Cruz fuera de la vista. Pulsa las coordenadas.','Pin off screen. Tap coordinates.');
    by('near').textContent=where;
    const dir=o.direction;
    const bearing=tr(['N','NE','E','SE','S','SO','O','NO'],['N','NE','E','SE','S','SW','W','NW'])[Math.round(dir/45)%8];
    const wind=Number.isFinite(dir)?`<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"
      style="transform:rotate(${dir+180}deg)" aria-hidden="true"><path d="M10 19V2M4.5 8 10 2l5.5 6" /></svg>
      ${bearing} · ${Math.round(dir)%360}°`:tr('Calma','Calm');
    const fields=[
      ['rh',tr('HR','RH')],['mslp','MSL'],['water','PW'],['cloud',tr('Nubes','Clouds')],['rate',tr('Lluvia','Rain')],['gh','Z']
    ];
    const extra=fields.filter(([k])=>k===S.mode||k==='rh'||k===(S.level?'gh':'mslp'));
    const lower=extra.sort(([a],[b])=>Number(b===S.mode)-Number(a===S.mode)).map(([k,v])=>v+' '+M.format(o,k));
    const note=desc.photo?'GFS · 12 UTC':S.level?
      tr('Presión en el terreno','Surface pressure')+' '+fmt(o.ps,1)+' hPa':tr('Viento desde','Wind from');
    const label=Number.isFinite(dir)?tr('Viento desde ','Wind from ')+(Math.round(dir)%360)+'°':tr('Calma','Calm');
    by('current').innerHTML=o.hidden?`<p class="notice">${M.ground} · ${S.level} hPa</p>
        <p id="extra">${note}. ${tr('Elige un nivel más alto.','Choose a higher level.')}</p>`:
      `<div class="row"><b>${M.format(o,'temp')}</b><b>${M.format(o,'speed')}</b></div>
        <div class="row"><small>${desc.photo?note:tr('Viento desde','Wind from')}</small>
        <span id="windValue" aria-label="${label}">${wind}</span></div>
        <p id="extra">${lower.join(' · ')}</p>`;
    by('position').setAttribute('aria-label',latlon(S.pin)+' · '+where);
    by('hint').textContent=S.mode==='viirs'?tr('Mosaico global. Sin datos en las zonas grises del polo.','Global mosaic. Grey polar areas lack data.'):desc.photo?tr('Mosaico de la Península. El fondo oscuro queda fuera de la imagen.','Iberian mosaic. The dark background falls outside the image.'):
      S.level?tr('El rayado señala dónde el nivel queda bajo tierra.','Hatching marks levels below ground.'):
      S.mode==='mslp'?tr('Isobaras cada 4 hPa.','Isobars every 4 hPa.'):
      tr('Pulsa un lugar del mapa para medir allí.','Tap the map to sample a location.');
    persist();
  }
  let playing=false,tick=0,seekPending=0,beforeSplit=12;
  function showPlay(){
    const b=by('runHours'),action=playing?tr('Pausa','Pause'):tr('Reproducir la secuencia','Play sequence');
    b.title=action;b.setAttribute('aria-label',action);
    b.innerHTML=icon(playing?'pause':'play',16);
  }
  function showHour(h){
    by('timeUTC').textContent=M.clock(h)+' UTC';
    by('hour').value=h;by('hour').setAttribute('aria-valuetext',M.clock(h)+' UTC');
    by('earlier').disabled=h===0;
    by('later').disabled=h===23;
  }
  function halt(){
    playing=false;clearTimeout(tick);showPlay();
    if(seekPending){clearTimeout(seekPending);seekPending=0;showHour(S.hour)}
  }
  function showFilm(){
    const sat=satellite(),dual=S.split!=null;
    by('seeStorm').hidden=S.mode!=='earth';
    for(const id of ['level','windMode','hint','pointActions','near','current'])by(id).hidden=sat;
    by('satControls').hidden=by('film').hidden=!sat;
    if(!sat)return;
    by('contrast').checked=dual;
    by('slicing').hidden=!dual;
    by('timeline').hidden=dual;
    by('slice').value=Math.round((S.split??.5)*100);
    if(dual)by('slice').setAttribute('aria-valuetext',by('slice').value+' % GFS');
    if(!seekPending)showHour(S.hour);
  }
  function moveHour(h){
    seekPending=0;
    if(!satellite()||S.split!=null)return;
    S.hour=validHour(h);
    showLayer();
  }
  function advance(){
    clearTimeout(tick);
    if(!playing||!satellite()||S.split!=null)return;
    if(S.hour===23){halt();return}
    const h=S.hour+1;
    map.preload(h);
    tick=setTimeout(()=>{
      if(playing&&ready)moveHour(h);
    },820);
  }
  // La etiqueta del mapa se renueva solo cuando ha llegado la imagen.
  // El siguiente paso se programa al terminar la descarga del actual.
  by('runHours').onclick=()=>{
    if(playing){halt();return}
    halt();playing=true;showPlay();
    if(S.hour===23)moveHour(0);
    else if(ready)advance();
    else showLayer();
  };
  by('earlier').onclick=()=>{halt();moveHour(Math.max(0,S.hour-1))};
  by('later').onclick=()=>{halt();moveHour(Math.min(23,S.hour+1))};
  by('hour').oninput=e=>{
    const h=+e.target.value;
    halt();showHour(h);
    seekPending=setTimeout(()=>moveHour(h),115);
  };
  by('hour').onchange=e=>{
    const h=+e.target.value;
    if(seekPending||h!==S.hour){halt();moveHour(h)}
  };
  by('contrast').onchange=e=>{
    halt();
    if(e.target.checked){beforeSplit=S.hour;S.hour=12;S.split=.5}
    else{S.split=null;S.hour=beforeSplit}
    showLayer();
  };
  by('slice').oninput=e=>{
    S.split=+e.target.value/100;e.target.setAttribute('aria-valuetext',e.target.value+' % GFS');map.slide(true);
  };
  by('slice').onchange=()=>{map.slide();persist()};
  by('seeStorm').onclick=()=>choose('meteosat');
  by('toForecast').onclick=()=>choose('earth');
  by('regionSat').onclick=()=>map.view(-2.5,39.5,5.25);
  by('coastSat').onclick=()=>{map.view(-.5,39.5,14);map.pin(-.5,39.5)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
  window.addEventListener('pagehide',halt);
  const pauseBehindDialogs=new MutationObserver(()=>{
    if(playing&&(document.querySelector('dialog[open]')||document.body.classList.contains('guide-on')))halt();
  });
  pauseBehindDialogs.observe(document.body,{attributes:true,subtree:true,attributeFilter:['class','open']});
  const map=MetGlobe(ui,S,{
    loading: (wait,error)=>{
      clearTimeout(loadMsg);ready=!wait&&!error;
      by('retry').hidden=!error;
      if(wait)loadMsg=setTimeout(()=>ui.msg(tr('Cargando datos…','Loading data…'),0),220);
      else if(error){
        halt();
        by('current').textContent='';
        by('near').textContent='';
        by('reading').textContent=tr('Capa no disponible','Layer unavailable');
        ui.msg(tr('La descarga se ha interrumpido. Pulsa «Reintentar».','Download interrupted. Press “Retry”.'),0);
      }else ui.msg('');
      refreshSlots();
    },
    ready:()=>{position();refreshSlots();advance()},
    pin:position,
    view:()=>{
      by('plus').disabled=S.view.zoom>=28;
      by('minus').disabled=S.view.zoom<=.82;
      if(ready)position();else persist();
    }
  });
  const targets={spain:[-3,40,5],mare:[9,38,2.7],can:[-15.5,28.5,8],atl:[-33,42,1.67]};
  ui.onHome=()=>satellite()?map.view(-2.5,39.5,5.25):map.view(-9,35,1);
  ui.onView=k=>{
    if(k==='sat'){
      S.view={lon:-2.5,lat:39.5,zoom:5.25};
      choose('meteosat');
    }else if(k==='pin')map.view(S.pin.lon,S.pin.lat,Math.max(S.view.zoom,5));
    else if(targets[k])map.view(...targets[k]);
  };
  by('plus').onclick=()=>map.zoom(1.48);
  by('minus').onclick=()=>map.zoom(1/1.48);
  function showLayer(){
    if(satellite()){S.wind=false;S.level=0}
    showFilm();
    by('layerMode').value=S.mode;
    by('level').value=String(S.level);
    by('level').disabled=!C.aloft(S.mode);
    by('level').options[0].disabled=S.mode==='gh';
    by('grid').checked=S.grid;by('coast').checked=S.coast;
    by('windMode').value=windMode();
    map.change();persist();
  }
  function choose(mode,level=S.level){
    halt();
    const wasPhoto=C.isPhoto(S.mode);
    if(mode!==S.mode){
      S.split=null;
      if(mode==='meteosat')S.hour=12;
      if(C.isPhoto(mode)){
        if(!wasPhoto||S.mode==='viirs'){
          S.wind=false;S.coast=false;S.grid=false;
          const here=S.view;
          const regional=here.zoom>=4&&here.lon>=-14&&here.lon<=9&&here.lat>=32&&here.lat<=47;
          if(mode!=='viirs'&&!regional)S.view={lon:-2.5,lat:39.5,zoom:5.25};
        }
      }else{
        if(mode==='speed'||wasPhoto)S.wind=true;
        if(S.mode==='earth'||wasPhoto)S.coast=true;
        if(mode==='earth')S.coast=false;
      }
    }
    if(mode!=='meteosat'&&location.hash==='#meteosat'){
      // Al volver al GFS, conservar esa capa tras recargar o cambiar de motor.
      try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
    }
    S.mode=mode;
    S.level=C.aloft(mode)?(mode==='gh'&&!level?500:level):0;
    showLayer();
  }
  by('retry').onclick=showLayer;
  by('layerMode').onchange=e=>choose(e.target.value);
  by('level').onchange=e=>choose(S.mode,+e.target.value);
  by('windMode').onchange=e=>{
    S.wind=e.target.value!=='off';S.play=e.target.value==='flow';
    map.resetWind();persist();
  };
  by('grid').onchange=e=>{S.grid=e.target.checked;map.annotations();persist()};
  by('coast').onchange=e=>{S.coast=e.target.checked;showLayer()};
  by('shot').onclick=()=>{
    if(!ready||opening)return;
    halt();
    opening=true;refreshSlots();
    M.capture(map,S,++S.serial,shot=>{
      opening=false;
      if(shot){
        S.shots.push(shot);persist();
        ui.msg(tr('Mapa guardado. Anota tu observación en Datos → Mapas.','Map saved. Add notes in Data → Maps.'));
      }else ui.msg(tr('No se pudo guardar la captura. Vuelve a intentarlo.','Snapshot failed. Please try again.'));
      refreshSlots();
    });
  };
  const decimal=(id,label)=>`<label class="grid-field">${label}<input type="text" inputmode="decimal" autocomplete="off" maxlength="14" id="${id}"></label>`;
  const coords=id=>`<div class="row even coordinates">${decimal(id+'Lat',tr('Latitud (° N)','Latitude (° N)'))}${decimal(id+'Lon',tr('Longitud (° E)','Longitude (° E)'))}</div>`;
  const coordHelp=tr('Usa signo negativo al sur del ecuador o al oeste de Greenwich.','Use negative values south of the equator or west of Greenwich.');
  const locationDlg=dialog('locations',spot,coords('at')+`<p class="note">${coordHelp}</p>
    <p id="locationError" class="notice" role="alert"></p>
    <div class="row even">${btn('toCentre',tr('Usar centro del mapa','Use map centre'))}${btn('go',tr('Situar y centrar','Set and centre'),'primary')}</div>
    <h3>${tr('Lugares de referencia','Reference locations')}</h3>
    <div id="picks">${presets.map(([n],i)=>btn('pick'+i,n)).join('')}</div>`);
  function putCoords(id,s){
    by(id+'Lon').value=fmt(s.lon,4);by(id+'Lat').value=fmt(s.lat,4);
  }
  function readCoords(id){
    const lat=number(by(id+'Lat').value),lon=number(by(id+'Lon').value);
    if(!(Math.abs(lat)<=90&&Math.abs(lon)<=180))throw Error(tr('Usa una latitud entre −90° y 90° y una longitud entre −180° y 180°.',
      'Latitude must be between −90° and 90° and longitude between −180° and 180°.'));
    return {lon:W.wrap(lon),lat};
  }
  by('position').onclick=()=>{
    putCoords('at',S.pin);by('locationError').textContent='';
    locationDlg.showModal();by('atLat').select();
  };
  const jump=(lon,lat,z)=>{
    locationDlg.close();map.view(lon,lat,z);map.pin(lon,lat);
  };
  by('toCentre').onclick=()=>jump(S.view.lon,S.view.lat,S.view.zoom);
  by('go').onclick=()=>{
    try{
      const {lon,lat}=readCoords('at');
      jump(lon,lat,Math.max(S.view.zoom,4.2));
    }catch(e){by('locationError').textContent=e.message}
  };
  locationDlg.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')by('go').click()});
  presets.forEach(([,lon,lat,z],i)=>by('pick'+i).onclick=()=>jump(lon,lat,z));
  const types=[['sea',tr('Oceánico','Ocean')],['land',tr('Continental','Continental')],['coast',tr('Costero','Coastal')],
    ['front',tr('Contraste térmico','Thermal contrast')],['high',tr('Montaña','Mountain')],['other',tr('Otro','Other')]];
  function prettyType(s){return types.find(q=>q[0]===s.type)?.[1]||types.at(-1)[1]}
  function suggest(o){
    if(o.h>=1500)return 'high';
    if(o.land>.15&&o.land<.85)return 'coast';
    const land=o.land>=.5;
    const r=o.step>.5?.5:1.75;
    for(const [a,b] of [[r,0],[-r,0],[0,r],[0,-r]]){
      if((W.value('land',o.lon+a,o.lat+b)>=.5)!==land)return 'coast';
    }
    return land?'land':'sea';
  }
  function commit(i,site){
    S.points[i]=site;
    const n=S.points.indexOf(null);
    S.active=n<0?i:n;
    if(site?.mode==='Earth')S.actual=false;
    refreshSlots();map.annotations();persist();
    if(ui.book.open)book();
    else if(site)ui.msg('P'+(i+1)+' · '+latlon(site)+' · '+tr('Perfil guardado','Profile saved'),2500);
  }
  function replace(i,site){
    if(!S.points[i]){commit(i,site);return}
    const msg=tr('Se sustituirá la columna de temperatura y las notas de ','This replaces the temperature column and notes for ');
    ui.confirm(msg+'P'+(i+1)+' ('+latlon(S.points[i])+').',()=>commit(i,site),
      tr('Sustituir','Replace'),tr('Cambiar perfil','Replace profile'));
  }
  for(let i=0;i<3;i++)by('site'+i).onclick=()=>{
    S.active=i;refreshSlots();persist();
    const s=S.points[i];
    if(s)ui.msg('P'+(i+1)+' · '+latlon(s)+' · '+s.mode);
  };
  by('keepPoint').onclick=async()=>{
    if(!ready||busy||satellite())return;
    const {lon,lat}=S.pin,i=S.active;
    busy=true;refreshSlots();
    try{
      await W.load('perfiles');
      const site=W.profile(lon,lat,suggest(W.observation(lon,lat)));
      const duplicate=S.points.findIndex((q,j)=>q&&j!==i&&q.date===site.date&&Math.abs(q.lat-lat)<.0001&&Math.abs(W.wrap(q.lon-lon))<.0001);
      if(duplicate>=0)ui.msg(tr('Este punto ya está en ','This point is already in ')+'P'+(duplicate+1)+'. '+tr('Elige otro lugar.','Choose another location.'));
      else replace(i,site);
    }catch{ui.msg(tr('Faltan datos de altura. Comprueba la red e inténtalo de nuevo.','Missing upper-air data. Check the connection and try again.'))}
    finally{busy=false;refreshSlots()}
  };
  // Para datos introducidos desde Earth se usa la tabla de alturas del guion.
  // Al editar un análisis GFS no se sobrescriben las lecturas originales.
  const siteDialog=dialog('profiles',tr('Perfil de temperatura','Temperature profile'),`
    <div id="profileFields">
      <div class="row even"><label class="grid-field">${spot}${select('which',spot,[0,1,2].map(i=>[i,'P'+(i+1)]),0)}</label>
        <label class="grid-field">${tr('Entorno','Setting')}${select('setting',tr('Entorno','Setting'),types,'other')}</label></div>
      <div class="row even"><label class="grid-field">${tr('Fecha y hora UTC','Date and time UTC')}<input type="datetime-local" id="utc" required></label>
        ${decimal('ts',tr('T superficial (°C)','Surface T (°C)'))}</div>
      ${coords('record')}
      <p class="note" id="sensorInfo"></p>
      <div id="layers" class="table-wrap">
        <table><thead><tr><th>p (hPa)</th><th>z (km)</th><th>T (°C)</th><th>${tr('Usar','Use')}</th></tr></thead>
          <tbody>${W.levels.map((p,j)=>`<tr>
            <th scope="row">${p}</th><td id="z${j}">${fmt(W.zRef[j],2)}</td>
            <td><input type="text" inputmode="decimal" autocomplete="off" maxlength="12" id="t${j}" aria-label="T · ${p} hPa (°C)"></td>
            <td><input type="checkbox" id="use${j}" aria-label="${tr('Usar','Use')} ${p} hPa"></td></tr>`).join('')}</tbody></table>
      </div>
      <p class="note" id="profileHelp"></p>
      <label class="grid-field">${tr('Descripción del lugar y observaciones','Site description and notes')}<textarea id="siteComment" maxlength="1600" rows="2"></textarea></label>
      <p class="notice" role="alert" id="profileError"></p>
      <div class="row even">${btn('saveSite',tr('Guardar perfil','Save profile'),'primary','add')}</div>
    </div>`);
  let editing=-1;
  function editSite(i=-1){
    const s=i>=0?S.points[i]:null,lock=s?.mode==='GFS';
    editing=i;
    by('profiles-title').textContent=(lock?'GFS':'Earth')+' · '+tr('Perfil de temperatura','Temperature profile');
    by('profileError').textContent='';
    by('which').value=String(s?i:S.active);by('which').disabled=!!s;
    for(const o of by('which').options)o.textContent='P'+(+o.value+1)+(S.points[+o.value]?' · '+tr('ocupado','in use'):'');
    by('utc').value=s?.date||'';
    by('setting').value=s?.type||'other';
    by('siteComment').value=s?.note||'';
    by('ts').value=s&&Number.isFinite(s.ts)?sig(s.ts,6):'';
    putCoords('record',s||S.pin);
    for(const k of ['utc','recordLat','recordLon','ts'])by(k).readOnly=!!lock;
    by('sensorInfo').textContent=lock?tr('Terreno del modelo','Model terrain')+' · '+fmt(s.h,0)+' m · '+fmt(s.ps,1)+' hPa':
      coordHelp+' '+tr('Anota la hora UTC que figura en Earth.','Enter the UTC time shown in Earth.');
    by('profileHelp').textContent=lock?tr('Las temperaturas provienen del análisis. Los niveles bajo tierra quedan en blanco. Puedes excluir otros niveles para comprobar el efecto en el ajuste.',
      'Temperatures come from the analysis. Levels below ground are blank. You can exclude other levels to check how the fit changes.'):
      tr('Escribe los grados Celsius, deja vacías las lecturas ausentes y desmarca los niveles bajo el terreno local. Se requieren al menos dos niveles válidos.',
        'Enter degrees Celsius. Leave missing readings blank and uncheck levels below the local terrain. Use at least two valid levels.');
    for(let j=0;j<5;j++){
      const row=s?.rows[j],t=by('t'+j),check=by('use'+j);
      const known=Number.isFinite(row?.t);
      by('z'+j).textContent=lock&&S.actual?fmt(row.z,3):fmt(W.zRef[j],2);
      t.value=known?sig(row.t,6):'';t.readOnly=!!lock;
      t.placeholder=lock&&!known?'—':'';
      check.checked=row?row.use:true;
      check.disabled=!!lock&&!known;
    }
    siteDialog.showModal();
    siteDialog.querySelector('.dialog-inner').scrollTop=0;
  }
  function timeFrom(id){
    const date=by(id).value;
    if(!date||!by(id).validity.valid||!Number.isFinite(Date.parse(date+'Z')))throw Error(tr('Indica la fecha y hora UTC de Earth.','Enter the Earth date and time in UTC.'));
    return date;
  }
  by('saveSite').onclick=()=>{
    try{
      const i=+by('which').value;
      const s=editing>=0?S.points[editing]:null,lock=s?.mode==='GFS';
      function temp(id){
        const value=by(id).value.trim();
        if(value==='')return null;
        const t=number(value);
        if(!(t>=-140&&t<=75)){
          by(id).focus();
          throw Error(tr('Revisa la temperatura en °C.','Check the temperature in °C.'));
        }
        return t;
      }
      const site=lock?{...s}:{mode:'Earth',date:timeFrom('utc'),...readCoords('record'),ts:temp('ts')};
      site.type=by('setting').value;site.note=by('siteComment').value.trim();
      site.rows=W.levels.map((p,j)=>{
        const t=lock?s.rows[j].t:temp('t'+j);
        return {p,t,use:Number.isFinite(t)&&by('use'+j).checked,z:lock?s.rows[j].z:null};
      });
      if(site.rows.filter(r=>r.use).length<2)throw Error(tr('Se necesitan al menos dos niveles con temperatura.','At least two pressure-level temperatures are required.'));
      siteDialog.close();
      if(s)commit(i,site);else replace(i,site);
    }catch(e){by('profileError').textContent=e.message}
  };
  by('manual').onclick=by('addEarth').onclick=()=>editSite();
  const indices=()=>S.points.map((s,i)=>s?i:null).filter(i=>i!==null);
  const xLab=tr('Altitud z (km)','Height z (km)');
  const empty=tr('Guarda un perfil en el mapa o introduce los datos de Earth.','Save a profile on the map or enter readings from Earth.');
  const used=()=>indices().map(i=>({i,name:'P'+(i+1),s:S.points[i],color:colors[i],...W.analyse(S.points[i],S.actual)}));
  const utc=s=>s.date.replace('T',' ')+' UTC';
  const full=(p,unit='hPa')=>p+' '+unit;
  function report(){
    const onlyGFS=S.points.every(s=>!s||s.mode==='GFS');
    if(!onlyGFS)S.actual=false;
    const set=used();
    const manyTimes=new Set(set.map(v=>v.s.date)).size>1;
    by('heightNote').textContent=(manyTimes?tr('Los perfiles son de horas distintas. ','The profiles refer to different times. '):'')+
      (!onlyGFS?tr('Con datos manuales se aplican las altitudes de la ficha a todos los puntos.','Manual data use worksheet heights for every site.'):
      S.actual?tr('Alturas geopotenciales de cada columna del GFS.','Geopotential heights from each GFS column.'):
      tr('Mismas alturas aproximadas para los tres puntos.','Same approximate heights at all sites.'));
    by('heights').value=S.actual?'model':'guide';by('heights').disabled=!onlyGFS||!set.length;
    by('options').innerHTML=set.length?set.map(({i,s,name,color,pts})=>`
      <div class="row place">
        <strong style="color:${color}">${name} · ${latlon(s,3)}</strong>
        <span>${s.mode} · ${esc(utc(s))} · ${esc(prettyType(s))} · ${pts.length}/5 ${Number.isFinite(s.ps)?' · '+fmt(s.ps,1)+' hPa':''}</span>
        <div class="row">${btn('jump'+i,tr('Situar','Locate'))}${btn('edit'+i,tr('Editar','Edit'))}${btn('remove'+i,tr('Quitar','Remove'))}</div>
        ${s.note?`<p>${esc(s.note)}</p>`:''}</div>`).join(''):`<p class="note">${empty}</p>`;
    for(const {i,s,name} of set){
      by('edit'+i).onclick=()=>editSite(i);
      by('remove'+i).onclick=()=>ui.confirm(tr('Se borrará el perfil ','This removes profile ')+name+' ('+latlon(s)+').',
        ()=>commit(i,null),tr('Quitar','Remove'),tr('Quitar perfil','Remove profile'));
      by('jump'+i).onclick=()=>{
        ui.close();map.view(s.lon,s.lat,Math.max(S.view.zoom,5));map.pin(s.lon,s.lat);
        if(s.mode==='Earth')ui.msg(tr('Posición en el análisis del GFS. Las temperaturas de Earth están en Datos.',
          'Position on the GFS analysis. Earth temperatures remain in Data.'));
      };
    }
    const series=[],differences=[];
    for(const {name,color,pts,f} of set){
      series.push({name,color,points:pts.map(p=>({...p,label:name+' · '+full(p.p)})),radius:4});
      if(!f)continue;
      series.push({color,style:'line',points:f.line,inspect:false});
      differences.push({name,color,points:f.rows.map(q=>({x:q.x,y:q.r,label:name+' · '+full(q.p)}))});
    }
    plot('profilesPlot',{x:xLab,y:'T (°C)',xmin:Math.min(0,...set.flatMap(v=>v.pts.map(q=>q.x))),series,empty});
    plot('diffPlot',{x:xLab,y:'r (°C)',refs:[0],series:differences,empty});
    const note=set.map(({name,s,f})=>[name,s.mode,utc(s),latlon(s,2),MetData.equation(f,'T','z')].filter(Boolean).join('   ·   '));
    note.push(S.actual?tr('Altitudes geopotenciales del GFS','GFS geopotential heights'):
      tr('Altitudes aproximadas de la ficha','Approximate worksheet heights'));
    MetData.figure('profilesPlot','earth-perfiles',tr('Perfiles verticales de temperatura','Vertical temperature profiles'),note);
    MetData.figure('diffPlot','earth-residuos',tr('Residuos de los perfiles','Profile residuals'),note);
    by('laws').innerHTML=set.map(({name,f,color})=>`<p><b style="color:${color}">${name}</b>
      ${f?'T = '+sig(f.a,5)+' z '+(f.b<0?'−':'+')+' '+sig(Math.abs(f.b),5)+' · R² = '+fmt(f.r2,5):'—'}</p>`).join('');
    by('resInfo').innerHTML=set.map(({name,f,color})=>{
      const q=f?.rows.reduce((best,p)=>Math.abs(p.r)>Math.abs(best.r)?p:best);
      return q?`<p><b style="color:${color}">${name}</b> · ${tr('Mayor |r|','Largest |r|')} · ${full(q.p)} · r = ${fmt(q.r,2)} °C</p>`:'';
    }).join('');
    by('fitTable').innerHTML=table([spot,'n','a (°C/km)','εa','Γ (K/km)','εΓ','b (°C)','εb','R²','σres (°C)'],
      set.map(({name,f,gamma,error,pts})=>[name,pts.length,fmt(f?.a,4),sig(error),fmt(gamma,4),sig(error),fmt(f?.b,3),sig(f?.db),fmt(f?.r2,5),sig(f?.sigma)]),empty);
    const ok=set.filter(r=>r.f);
    const steep=ok.length>1?ok.reduce((a,b)=>a.gamma>=b.gamma?a:b):null;
    const wet=v=>v<4?tr('por debajo de 4','below 4'):v>7?tr('por encima de 7','above 7'):tr('entre 4 y 7','between 4 and 7');
    by('gradientInfo').innerHTML=ok.map(({name,gamma,error,color})=>`<p>
      <b style="color:${color}">${name}</b> · Γ = ${pm(gamma,error,'K/km')} · ${wet(gamma)} K/km · Γ − Γ<sub>d</sub> = ${fmt(gamma-9.8,2)} K/km</p>`).join('')+
      (steep?`<p class="note">${tr('Mayor Γ en ','Largest Γ at ')}${ok.filter(q=>Math.abs(q.gamma-steep.gamma)<.00001).map(q=>q.name).join(', ')}.
        ${tr('Compara la diferencia con los errores de las pendientes. Un gradiente medio no determina por sí solo si hay convección.',
          'Compare the difference with the slope errors. A mean lapse rate alone does not determine whether convection will occur.')}</p>`:'');
    function matrix(residual){
      const ids=[0,1,2],cols=['p (hPa)'];
      if(!S.actual)cols.push('z (km)');
      for(const i of ids){
        if(S.actual)cols.push('z'+(i+1)+' (km)');
        cols.push((residual?'r':'T')+(i+1)+' (°C)');
      }
      return table(cols,W.levels.map((p,j)=>{
        const row=[p];if(!S.actual)row.push(fmt(W.zRef[j],2));
        for(const i of ids){
          const q=set.find(v=>v.i===i)?.f?.rows.find(r=>r.p===p);
          if(S.actual)row.push(fmt(q?.x,3));
          row.push(fmt(residual?q?.r:q?.y,2));
        }
        return row;
      }));
    }
    by('profileTable').innerHTML=matrix(false)+table([tr('Punto','Site'),'TSfc (°C)','T1000 (°C)','ΔT (°C)'],
      set.map(({name,s,pts,dt})=>[name,fmt(s.ts,2),fmt(pts.find(p=>p.p===1000)?.y,2),fmt(dt,2)]),empty)+
      '<p class="note">ΔT = T<sub>Sfc</sub> − T<sub>1000</sub></p>';
    by('resTable').innerHTML=matrix(true);
    by('layersInfo').innerHTML=table([tr('Punto','Site'),tr('Tramo (hPa)','Layer (hPa)'),'ΔT (°C)','Γ (K/km)',tr('Inversión','Inversion')],
      set.flatMap(({name,differences})=>differences.map(q=>[name,q.start+' – '+q.end,fmt(q.dT,2),fmt(q.rate,2),q.inversion?tr('Sí','Yes'):'—'])),empty)+
      `<p class="note">${tr('En cada tramo ΔT = T superior − T inferior. Una subida de T al ascender indica inversión entre esos niveles.',
        'For each layer ΔT = upper T − lower T. A rise with height indicates inversion between these levels.')}</p>`;
  }
  by('heights').onchange=e=>{S.actual=e.target.value==='model';report();persist()};
  const targetsMap=[
    ['temp',0,'T · '+surface],['speed',0,C.names.speed+' · '+surface],['mslp',0,'MSL'],
    ['rh',0,tr('Humedad o PW','Humidity or PW')],['temp',500,'T · 700 / 500 hPa']
  ];
  const layerOptions=Object.entries(C.names).filter(([k])=>k!=='earth'&&!C.isPhoto(k));
  const snapshotForm=dialog('external',tr('Captura de Earth','Earth snapshot'),
    `<label class="grid-field">${tr('Archivo','File name')}<input type="text" id="filename" maxlength="160" placeholder="Earth.png"></label>
     <label class="grid-field">${tr('Fecha y hora UTC','Date and time UTC')}<input type="datetime-local" id="captured" required></label>
     <div class="row even">${select('mapField',modeName,layerOptions,'temp')}
        ${select('mapHeight',selectLevel,[[0,surface],...W.levels.map(p=>[p,p+' hPa'])],0)}</div>
     <label class="grid-field">${tr('Región y observación principal','Region and main observation')}<textarea id="caption" maxlength="1600"></textarea></label>
     <p class="notice" role="alert" id="snapError"></p>
     ${btn('log',tr('Registrar','Save'),'primary')}`);
  by('mapField').onchange=()=>{
    const mode=by('mapField').value;
    by('mapHeight').disabled=!C.aloft(mode);
    if(!C.aloft(mode))by('mapHeight').value='0';
    if(mode==='gh'&&+by('mapHeight').value===0)by('mapHeight').value='500';
    by('mapHeight').options[0].disabled=mode==='gh';
  };
  by('recordPhoto').onclick=()=>{
    by('snapError').textContent='';
    by('filename').value='';by('caption').value='';
    snapshotForm.showModal();by('filename').focus();
  };
  by('log').onclick=()=>{
    try{
      const file=by('filename').value.trim(),date=timeFrom('captured');
      if(!file)throw Error(tr('Indica el nombre del archivo.','Enter the file name.'));
      S.shots.push({file,date,id:++S.serial,mode:by('mapField').value,level:+by('mapHeight').value,
        external:true,note:by('caption').value.trim()});
      snapshotForm.close();refreshSlots();persist();atlas();
    }catch(e){by('snapError').textContent=e.message}
  };
  function atlas(){
    by('checklist').innerHTML=targetsMap.map(([,p,title],i)=>{
      const hit=S.shots.some(s=>captureId(s.mode,s.level)===i);
      return btn('toMap'+i,(hit?'✓ ':'')+(i+1)+' · '+title,hit?'primary':'');
    }).join('');
    for(const [i,[mode,p]] of targetsMap.entries()){
      by('toMap'+i).onclick=()=>{ui.close();choose(mode,p)};
    }
    by('maps').innerHTML=S.shots.length?S.shots.map((s,i)=>{
      const id=captureId(s.mode,s.level),heading=M.title({...C.style(s.mode,s.level),split:s.split},s.level);
      return `<article>
        <strong>${id>=0?(id+1)+' · ':''}${heading}</strong>
        <small>${s.external?'Earth':M.weatherName(s.mode,s.split)} · ${esc(s.external?utc(s):M.when(s.mode,s.hour))}</small>
        ${s.view?`<span class="note">${tr('Centro','Centre')} · ${latlon(s.view)}</span>`:''}
        <small>${esc(s.file)}</small>
        <label class="grid-field">${tr('Observación','Observation')}<textarea id="notes${i}" maxlength="1600">${esc(s.note)}</textarea></label>
        <div class="row actions">${s.view?btn('return'+i,tr('Ver mapa','View map')):''}
          ${btn('delete'+i,tr('Quitar','Remove'))}</div></article>`;
    }).join(''):`<p class="note">${tr('Aún no has registrado capturas.','No snapshots yet.')}</p>`;
    S.shots.forEach((s,i)=>{
      by('notes'+i).oninput=e=>{s.note=e.target.value;persist()};
      if(s.view)by('return'+i).onclick=()=>{
        ui.close();
        halt();
        Object.assign(S,{mode:s.mode,level:s.level,wind:s.wind,coast:s.coast,grid:s.grid,
          hour:validHour(s.hour),split:s.split??null,
          view:{...s.view},pin:{...s.pin}});
        showLayer();
      };
      by('delete'+i).onclick=()=>ui.confirm(tr('Se eliminará esta entrada del registro. Se conserva el fichero descargado.',
        'This removes the log entry. The downloaded file is kept.'),()=>{
          S.shots.splice(i,1);refreshSlots();persist();atlas();
        },tr('Quitar','Remove'),tr('Quitar del registro','Remove from log'));
    });
  }
  function book(){
    for(const [id,panel] of [['profilesTab','report'],['atlasTab','atlas'],['notesTab','notes']]){
      by(id).setAttribute('aria-pressed',String(tab===panel));
      by(panel).hidden=tab!==panel;
    }
    if(tab==='report')report();
    else if(tab==='atlas')atlas();
    else for(const k of ['region','comment'])by(k).value=S[k];
    refreshSlots();
  }
  function goTab(id){
    tab=id;by('book-body').scrollTop=0;book();
  }
  for(const k of ['comment','region'])by(k).oninput=e=>{S[k]=e.target.value;persist();refreshSlots()};
  by('profilesTab').onclick=()=>goTab('report');
  by('atlasTab').onclick=()=>goTab('atlas');
  by('notesTab').onclick=()=>goTab('notes');
  by('compare').onclick=()=>{tab='report';ui.open()};
  ui.onBook=()=>{by('book-body').scrollTop=0;book()};
  by('csv').onclick=()=>{
    const head=['registro','origen','fecha_UTC','punto','lat_N_deg','lon_E_deg','entorno','variable','p_hPa','ps_hPa','terreno_m',
      'z_ficha_km','z_GFS_km','z_ajuste_km','T_C','usar','T_ajuste_C','residuo_C','TSfc_C','TSfc_menos_T1000_C','n',
      'a_C_km','ea_C_km','b_C','eb_C','Gamma_K_km','eGamma_K_km','R2','sigma_res_C','archivo','observaciones','region'];
    const rows=[];
    for(const {name,s,f,dt,gamma,error} of used()){
      for(const [j,row] of s.rows.entries()){
        const q=f?.rows.find(q=>q.p===row.p);
        rows.push(['perfil',s.mode,s.date+'Z',name,s.lat,s.lon,prettyType(s),'T',row.p,s.ps,s.h,W.zRef[j],row.z,q?.x,
          row.t,Number(row.use),q?.pred,q?.r,s.ts,dt,f?.n,f?.a,f?.da,f?.b,f?.db,gamma,error,f?.r2,f?.sigma,'',s.note,S.region]);
      }
    }
    for(const s of S.shots){
      const site=s.view;
      const row=['mapa',s.external?'Earth':M.weatherName(s.mode,s.split),s.date+(s.date.includes('T')?'Z':''),'',site?.lat,site?.lon,'',
        C.names[s.mode],s.level||M.levelLabel(s.mode,0)];
      while(row.length<head.length-3)row.push('');
      row.push(s.file,s.note,S.region);rows.push(row);
    }
    if(S.comment||S.region){
      const row=Array(head.length).fill('');
      row[0]='discusión';row[head.length-2]=S.comment;row[head.length-1]=S.region;
      rows.push(row);
    }
    csv('Earth-perfiles-y-mapas',head,rows);
  };
  function reset(){
    halt();
    Object.assign(S,initial());tab='report';showLayer();persist();
  }
  ui.onReset=()=>{
    if(S.points.some(Boolean)||S.shots.length||S.region||S.comment){
      ui.confirm(tr('Se borrarán los perfiles y las anotaciones de esta pestaña. Los archivos que ya has descargado se conservan.',
        'This clears profiles and notes from this tab. Files you downloaded are kept.'),reset);
    }else reset();
  };
  ui.beforeChange=fn=>{
    if(persist()||!S.points.some(Boolean)&&!S.shots.length&&!S.region&&!S.comment)fn();
    else ui.confirm(tr('El navegador no permite conservar la sesión. Exporta el CSV antes de continuar.',
      'This browser cannot keep session data. Export a CSV before continuing.'),fn,tr('Continuar','Continue'),tr('Recargar','Reload'));
  };
  if(map.dual)MetGraphics.menu(!map.hardware,ui.beforeChange);
  if(location.hash==='#meteosat'&&!satellite())choose('meteosat');
  else showLayer();
})();
