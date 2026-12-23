/* Perfil de temperatura a la salida del conducto. El registro es
 * independiente de la serie potencia–salto y del archivo del grupo. */
(() => {
  'use strict';
  const {by,tr,fmt,esc,plot,colors,csv,table}=MetData;
  const {btn,slider,syncSlider,select,dialog,eq}=MetUI;
  const D=MetConvection;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const stations=Array.from({length:15},(_,i)=>10+i*20);
  const title=tr('Sonda de salida','Outlet probe');
  const tool=btn('probeBtn','T₃','','',title+' · T₃');
  const panel=`<section class="control-card" id="profileCard" hidden>
      <div class="row spread"><strong>${title}</strong>${btn('backPanel',tr('Volver','Back'))}</div>
      <div class="row spread"><b id="localTemp"></b><span id="probeState" class="note"></span></div>
      ${slider('depth',tr('Posición','Depth'),10,290,1,150,' mm')}
      <div id="probeStops">${stations.map(z=>`<button type="button" class="pos" data-mm="${z}" aria-label="${z} mm" title="${z} mm"><i></i></button>`).join('')}</div>
      <div class="row even">${btn('takeT',tr('Anotar','Record'))}${btn('scan',tr('Barrido','Scan'),'primary')}</div>
      <div class="row spread"><span class="note" id="probeCount" aria-live="polite"></span>${btn('profiles',tr('Perfiles','Profiles'))}</div>
    </section>
    <section class="control-card" id="profileChart" hidden>
      <h3>${tr('Temperatura de salida','Outlet temperature')}</h3>
      <div id="plotT3" class="small-plot"></div>
      <p class="note" id="probeHint"></p>
    </section>`;
  const guide=tr(`<h2>5. Explora el aire de salida</h2>
    <p>Pulsa «T₃». Arrastra el carro por la regla o usa «Posición». Toca la regla para leer las divisiones milimétricas. El termopar entra por la pared frontal. Mira la punta por la ventana lateral. ¿Dónde esperas que el aire salga más caliente?</p>
    <p>Espera a que la sonda se estabilice y pulsa «Anotar». También puedes lanzar un «Barrido» de 15 medidas, una en el centro de cada franja de 20 mm. Abre «Perfiles» y compara dos velocidades de ventilación con la misma consigna.</p>`,
    `<h2>5. Explore the air at the outlet</h2>
    <p>Press “T₃”. Drag the carriage along its scale or use “Depth”. Tap the scale to read its millimetre divisions. The thermocouple enters through the front wall. Look for its tip through the side window. Where do you expect the hottest air?</p>
    <p>Wait for the reading to settle, then press “Record”. You can also “Scan” all 15 points, one at the centre of each 20 mm strip. Open “Profiles” and compare two fan speeds at the same set point.</p>`)+
    eq(String.raw`Q_{\mathrm{aire}}\simeq \rho\, c_p\, S\, v\, (\overline{T_3}-T_1)`.replace('aire',tr('aire','air')),'Q ≈ ρ cₚ S v (T̄₃ − T₁)')+
    tr(`<p>Al comparar con P, usa la media de las 15 franjas y la sección de paso S = 0,09 m². ¿Qué pasaría si usaras solo la lectura del centro?</p>
      <p class="note">El perfil es una estimación didáctica. Se supone velocidad uniforme, paredes aisladas y mezcla transversal del calor de las dos caras de la placa. Se acelera la respuesta de la sonda. Su visor resuelve 0,01 °C. Esa resolución no representa la exactitud de un termopar real.</p>`,
      `<p>When comparing with P, use the mean of the 15 strips and the flow area S = 0.09 m². What would happen if you only used the centre reading?</p>
      <p class="note">This illustrative profile assumes uniform air speed, insulated walls and transverse mixing of heat from both faces of the plate. Probe response is accelerated. The 0.01 °C display resolution does not indicate the accuracy of a real thermocouple.</p>`);
  function read(profiles,valid){
    if(!Array.isArray(profiles))return [];
    return profiles.filter(r=>r?.p&&valid(r.p)&&Number.isInteger(r.seed)&&Number.isInteger(r.level)&&
      r.level>=0&&r.level<=9&&Array.isArray(r.pts)&&r.pts.length>0&&r.pts.length<=281&&
      r.pts.every(pt=>Number.isInteger(pt?.x)&&pt.x>=10&&pt.x<=290&&Number.isFinite(pt.y)));
  }
  const id=({p,seed,level})=>[seed,level,p.air,p.wind,p.hreal,p.area,p.spread,p.aerr].join('/');
  function sample(r){
    const {p,level,seed}=r;
    return D.readings(p,level,level*5,D.generate(p,seed)[level-1],true);
  }
  function balance(r){
    const t=stations.map(z=>r.pts.find(pt=>pt.x===z)?.y);
    if(t.some(x=>x==null))return null;
    const a=sample(r),avg=t.reduce((a,b)=>a+b)/t.length;
    const c=D.airCapacity(r.p)*a.v;
    return {avg,air:c*(avg-a.air),resolution:c*.005,electric:a.electric,center:c*(t[7]-a.air)};
  }
  function graph(name,pts,other,spot=null,range=null,models=[]){
    const series=[];
    for(const [k,r] of models.entries()){
      if(!r)continue;
      const shape=D.distribution(r.p,r.level*5);
      const points=Array.from({length:151},(_,i)=>({x:i*2,y:shape.at(i*2)}));
      series.push({points,style:'line',color:colors[k],inspect:false,width:1.55});
    }
    series.push({name:models.length?tr('Perfil','Profile'):'',points:pts,color:colors[0]});
    if(other)series.push({points:other,name:tr('Comparación','Comparison'),color:colors[1],square:true});
    if(spot)series.push({points:[spot],color:colors[4],radius:4.15,square:true});
    const domain=range?{ymin:range[0],ymax:range[1]}:{};
    plot(name,{x:tr('Posición (mm)','Depth (mm)'),y:'T₃ (°C)',xu:'mm',yu:'°C',xmin:0,xmax:300,...domain,
      empty:tr('Sin medidas','No readings'),series});
  }
  function notebook(get){
    const box=dialog('profileData',tr('Perfiles de temperatura','Temperature profiles'),
      `<div class="row wrap"><label class="grid-field grow" id="groupT"></label><label class="grid-field grow" id="otherT"></label></div>
      <div id="profileInfo" class="note"></div><div id="compareT"></div>
      <p class="note">${tr('Los puntos muestran las lecturas de T₃. Las curvas representan el perfil del modelo a cada velocidad.','Points show T₃ readings. Curves show the predicted profile at each speed.')}</p>
      <div id="balanceT"></div>
      <div class="row spread wrap"><h3>${tr('Medidas de T₃','T₃ readings')}</h3>
        ${btn('csvT3',tr('Todos los perfiles · CSV','All profiles · CSV'),'','save')}</div>
      <div id="tableT"></div>
      <details><summary>${tr('Cómo estimar la potencia','Estimating power')}</summary>
        ${tr(`<p>Tomamos el aire de entrada como gas ideal a 101 325 Pa. Usamos cₚ = 1005 J/(kg·K) y una sección de 0,09 m². La velocidad se supone uniforme. Multiplica el caudal másico por cₚ y por el incremento medio de temperatura.</p>
         <p>Solo cuentan las 15 posiciones de 10 a 290 mm en pasos de 20 mm. Las medidas adicionales se guardan en la tabla. El cálculo usa la velocidad sin redondear y las lecturas de T₃ a la centésima. El límite por redondeo corresponde a un desplazamiento de 0,005 K en la media. A gran velocidad, el aire puede calentarse tan poco que cueste detectarlo. El generador añade dispersión a la potencia eléctrica y a T₂.</p>`,
        `<p>Inlet air is treated as an ideal gas at 101,325 Pa. We use cₚ = 1005 J/(kg·K), a cross-section of 0.09 m² and a uniform velocity. Multiply mass flow rate by cₚ and the mean temperature rise.</p>
         <p>Only the 15 depths from 10 to 290 mm in 20 mm steps contribute. Additional readings are kept in the table. The calculation uses unrounded speed and T₃ readings to the nearest hundredth. The rounding bound corresponds to a shift of 0.005 K in the mean. At high speed, temperature rise can be hard to detect. The generator adds scatter to electrical power and T₂.</p>`)}
      </details>`);
    function compare(){
      const list=get().profiles,r=list[+by('groupSel').value],i=+by('otherSel').value;
      const a=sample(r),b=balance(r);
      const describe=j=>{
        const {p}=list[j];
        return `${j+1} · A = ${fmt(p.area,2)} m² · T₁ = ${fmt(p.air,1)} °C · h₀ = ${fmt(p.hreal,1)} W/(m²·K)`;
      };
      by('profileInfo').textContent=[+by('groupSel').value,i].filter(j=>list[j]).map(describe).join('\n');
      graph('compareT',r.pts,list[i]?.pts,null,null,[r,list[i]]);
      const note=[r,list[i]].filter(Boolean).map((u,k)=>{
        const label=k?tr('Comparación','Comparison'):tr('Perfil','Profile'),v=sample(u);
        return label+'    ·    v = '+fmt(v.v,4)+' m/s    ·    P = '+fmt(v.electric,2)+' W    ·    T₁ = '+fmt(v.air,1)+' °C    ·    T₂ = '+fmt(v.surface,2)+' °C';
      });
      note.push(tr('Las líneas muestran los perfiles del modelo.','Lines show the model profiles.'));
      MetData.figure('compareT','conveccion-t3',tr('Temperatura a la salida del conducto','Outlet temperature profile'),note);
      const stat=(k,v)=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
      by('balanceT').innerHTML=`<dl class="stats">`+stat('T₁',fmt(a.air,1)+' °C')+stat('T₂',fmt(a.surface,2)+' °C')+
        stat('v',fmt(a.v,4)+' m/s')+stat('P',fmt(a.electric,2)+' W')+
        (b?stat(tr('T₃ media','Mean T₃'),fmt(b.avg,3)+' °C')+stat(tr('Q del aire','Q from air'),fmt(b.air,2)+' W')+
         stat(tr('Q solo con el centro','Q from centre only'),fmt(b.center,2)+' W'):'')+`</dl>`+
        (b?`<p class="note">${tr('Efecto máximo del redondeo de T₃ en la potencia estimada','Maximum effect of T₃ rounding on estimated power')} ±${fmt(b.resolution,3)} W.</p>`:
          `<p class="note">${tr('Completa las 15 franjas para estimar la potencia cedida al aire.','Complete all 15 strips to estimate heat transferred to the air.')}</p>`);
      by('tableT').innerHTML=table([tr('Posición (mm)','Depth (mm)'),'T₃ (°C)','T₃ − T₁ (K)',tr('Franja','Strip')],
        r.pts.map(({x,y})=>[x,fmt(y,2),fmt(y-a.air,2),stations.indexOf(x)+1||'—']));
    }
    function selectOther(){
      const a=by('groupSel'),b=by('otherSel');
      if(b.value===a.value)b.value='-1';
      for(const o of b.options)o.disabled=o.value===a.value;
      compare();
    }
    by('csvT3').onclick=()=>{
      const rows=get().profiles.flatMap((r,i)=>{
        const {p}=r,a=sample(r),b=balance(r);
        return r.pts.map(({x,y})=>[i+1,x,y,p.air,a.surface,a.v,a.electric,p.wind,r.level*5,p.area,p.hreal,p.spread,
          stations.indexOf(x)+1||'',D.section,D.airCapacity(p)/D.section,a.v*D.airCapacity(p),b?.avg,b?.air,b?.resolution]);
      });
      csv('conveccion-T3',['perfil','posicion_mm','T3_C','T1_C','T2_C','v_m_s','P_W','u_m_s','consigna_K','A_m2','h0_W_m2_K',
        'dispersion_pct','franja','S_m2','rho_cp_J_m3_K','caudal_cp_W_K','T3_media_C','Q_aire_W','limite_redondeo_W'],rows);
    };
    return ()=>{
      const list=get().profiles;
      if(!list.length)return;
      const idx=Math.max(0,list.findIndex(r=>id(r)===id(get())));
      const opts=list.map(({p,level},i)=>[i,`${i+1} · ${5*level} K · ${fmt(p.wind,1)} m/s`]);
      const first=tr('Perfil','Profile'),second=tr('Comparar con','Compare with');
      by('groupT').innerHTML=first+select('groupSel',first,opts,idx);
      by('otherT').innerHTML=second+select('otherSel',second,[[-1,tr('Ninguno','None')],...opts],-1);
      by('otherSel').onchange=compare;by('groupSel').onchange=selectOther;
      box.showModal();box.querySelector('.dialog-inner').scrollTop=0;selectOther();
    };
  }


  function setup({lab,ui,get,settle,save,setText}){
    const stops=[...by('probeStops').children];
    const sliderT=by('depth'),buttons=sliderT.closest('.slider').querySelectorAll('button');
    let cached='',shape=null,target=0,relax=.4,route=null,active=null;
    const ready=()=>get().tip===target;
    // Uniones de baja masa. El retardo de primer orden al cambiar de
    // posición se acelera 12 veces. Durante el transitorio de la placa
    // (600×) la lectura se toma en equilibrio local instantáneo.
    function model(force=false){
      const s=get(),p=s.p;
      const key=id(s)+'/'+s.delta;
      if(cached!==key){
        const f=D.flow(p,s.delta);
        shape=D.distribution(p,s.delta,f);
        relax=.14+.74/(1+1.65*Math.sqrt(f.v));cached=key;
      }
      target=shape.at(s.depth);
      if(force||!s.on||!s.stable||!Number.isFinite(s.tip)||reduced.matches||!lab.B.renderer)s.tip=target;
    }
    function cancel(){
      const s=get();
      route=null;s.scanning=false;
    }
    const current=s=>s.profiles.find(r=>id(r)===id(s));
    function record(){
      const s=get();
      if(!s.stable||!s.on||!ready())return;
      if(!active){
        active={p:{...s.p},level:s.level,seed:s.seed,pts:[]};
        s.profiles.push(active);
      }
      const x=s.depth,y=+s.tip.toFixed(2);
      if(!active.pts.some(z=>z.x===x)){
        active.pts.push({x,y});active.pts.sort((a,b)=>a.x-b.x);
      }
      save();
    }
    function update(){
      const s=get(),on=s.on,scan=s.scanning;
      setText('localTemp',on?'T₃  '+fmt(s.tip,2)+' °C':'T₃  —');
      const status=!on?tr('Apagada','Off'):!s.stable?by('status').textContent:
        scan?tr('Punto ','Point ')+(route.i+1)+' / 15':!ready()?tr('Midiendo…','Measuring…'):tr('Estable','Steady');
      setText('probeState',status);
      if(+sliderT.value!==s.depth){sliderT.value=s.depth;syncSlider(sliderT)}
      sliderT.disabled=scan;
      for(const b of buttons)b.disabled=scan;
      const pts=active?.pts||[],all=new Set(pts.map(pt=>pt.x));
      for(const [i,b] of stops.entries()){
        b.disabled=scan;
        b.classList.toggle('taken',all.has(stations[i]));
        b.setAttribute('aria-pressed',String(s.depth===stations[i]));
      }
      const n=stations.filter(x=>all.has(x)).length;
      const done=all.has(s.depth);
      setText('probeCount',n+' / 15 '+tr('franjas','strips'));
      by('takeT').disabled=!on||scan||s.stable&&(!ready()||done);
      setText('takeT',!s.stable?tr('Estabilizar','Settle'):done?tr('Anotada','Recorded'):tr('Anotar','Record'));
      by('scan').disabled=!on||!s.stable;
      setText('scan',scan?tr('Detener','Stop'):tr('Barrido','Scan'));
      by('profiles').disabled=!s.profiles.length;
      const b=n===15?balance(active):null;
      setText('probeHint',!on?tr('Vuelve al panel y enciende el banco.','Go back to turn on the bench.'):
        b?tr('Media ','Mean ')+fmt(b.avg,3)+' °C · Q ≈ '+fmt(b.air,2)+' W':
        tr('El cuadrado sigue a la sonda. Pulsa una marca para ir al centro de esa franja.',
          'The square follows the probe. Tap a tick to move to the centre of that strip.'));
      if(by('profileChart').offsetWidth){
        const low=s.p.air,hi=Math.max(low+.02,shape.at(150),s.tip,...pts.map(q=>q.y));
        graph('plotT3',pts,null,on?{x:s.depth,y:+s.tip.toFixed(2)}:null,[low-(hi-low)*.08,low+(hi-low)*1.12]);
      }
    }
    function sync(major=false){
      const s=get();
      if(major)active=current(s);
      model(!s.stable);
      if(s.exploring)update();
    }
    function show(open,view=open?'probe':''){
      const s=get();
      if(!open)cancel();
      s.exploring=open;
      by('probeBtn').setAttribute('aria-pressed',String(open));
      for(const name of ['profileCard','profileChart'])by(name).hidden=!open;
      for(const name of ['settingsCard','miniCard'])by(name).hidden=open;
      by('panel').scrollTop=0;
      if(open){sync(true);by('panel').scrollTop=0}
      // Al cambiar de panel también cambia la altura de la escena vertical.
      lab.B.resize();lab.B.focus(view);lab.B.redraw();save();
    }
    function move(z){
      const s=get();
      if(s.scanning)return;
      s.depth=Math.max(10,Math.min(290,Math.round(z)));
      model();
      if(s.exploring)update();
      lab.draw();lab.B.redraw();save();
    }
    function begin(){
      const s=get();
      if(!s.on||!s.stable)return;
      if(s.scanning){cancel();update();lab.B.redraw();save();return}
      const path=s.depth<=150?stations:stations.slice().reverse();
      route={path,i:0,t:0,from:s.depth};
      s.scanning=true;update();lab.B.redraw();
    }
    function tick(dt){
      const s=get();
      if(!s.scanning&&ready())return false;
      const jump=reduced.matches||!lab.B.renderer;
      // Resolver el avance y el tiempo de espera incluso si se pierden
      // cuadros. La posición al registrar una lectura siempre es exacta.
      let left=jump?100:Math.min(.5,dt),paint=false;
      while(left>0&&(s.scanning||!ready())){
        const step=Math.min(left,jump?1:1/50);
        left-=step;
        let holding=true;
        if(route){
          const {from,path,i}=route,to=path[i];
          route.t+=step;
          const duration=jump?0:.115+Math.abs(to-from)/226;
          const u=duration?Math.min(1,route.t/duration):1;
          const z=Math.round(from+(to-from)*u*u*(3-2*u));
          if(s.depth!==z){s.depth=z;model();paint=true}
          holding=route.t>=duration+(jump?0:.18);
        }
        const last=s.tip;
        s.tip+=(target-s.tip)*(-Math.expm1(-12*step/relax));
        if(jump||Math.abs(s.tip-target)<.0008)s.tip=target;
        paint=paint||last!==s.tip;
        if(!route||!holding||!ready())continue;
        record();paint=true;
        if(++route.i===15){cancel();save();break}
        route.from=s.depth;route.t=0;
      }
      if(paint){
        if(s.exploring)update();
        lab.draw();
      }
      return s.scanning||!ready();
    }
    by('probeBtn').setAttribute('aria-pressed','false');
    by('probeBtn').onclick=()=>show(!get().exploring);
    by('backPanel').onclick=()=>show(false);
    sliderT.oninput=()=>move(+sliderT.value);
    for(const b of stops)b.onclick=()=>move(+b.dataset.mm);
    by('scan').onclick=begin;
    by('takeT').onclick=()=>{
      if(!get().stable){settle();return}
      record();update();
    };
    by('profiles').onclick=notebook(get);
    ui.onView=k=>show(k==='probe'||k==='graduation',k);
    ui.onHome=()=>show(false);
    return {sync,tick,show,move,cancel};
  }
  window.MetTraverse={tool,panel,guide,setup,read,balance};
})();
