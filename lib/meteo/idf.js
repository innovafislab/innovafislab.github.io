/* Curvas intensidad–duración–frecuencia y ensayo por caudal conocido.
 * Lecturas gráficas aproximadas de la ampliación 5–60 min de la figura
 * fichas/ver/curvas-idf-img1.jpg. El original indica mm/min. Los cálculos
 * trabajan en mm/h y minutos. No son series oficiales de una estación. */
(() => {
  'use strict';
  const {fit,parse,number,tr}=MetData;
  const figure={"1":[2.11,1.62,1.33,1.13,1.01,0.9,0.8,0.72,0.66,0.6,0.56,0.52],
    "2":[2.51,1.95,1.66,1.42,1.26,1.13,1.02,0.95,0.88,0.81,0.75,0.7],
    "5":[3.04,2.38,2.06,1.77,1.56,1.4,1.28,1.18,1.09,1.01,0.95,0.89],
    "15":[3.69,2.91,2.54,2.18,1.92,1.72,1.6,1.47,1.37,1.26,1.17,1.1],
    "50":[4.37,3.44,3.13,2.67,2.33,2.04,1.87,1.71,1.62,1.49,1.37,1.28],
    "100":[4.77,3.8,3.34,2.85,2.5,2.2,2.11,1.93,1.8,1.65,1.53,1.43]};
  const periods=Object.keys(figure).map(Number);
  const knownB=10;
  function fitSeries(rows,b,db){
    const data=rows.map(({t,I,dt,dI},i)=>{
      if(!(t>0&&t+b>0&&I>0&&dt>=0&&dI>=0&&db>=0&&Number.isFinite(t+I+dt+dI+db+b)))throw Error(
        tr('Revisa la medida ','Check reading ')+(i+1)+tr('. Se exige t > 0, I > 0, t + b > 0 e incertidumbres no negativas.',
          '. Use t > 0, I > 0, t + b > 0 and non-negative uncertainties.'));
      const P=I*t/60,dP=Math.hypot(I*dt,t*dI)/60;
      const x=Math.log(t+b),y=Math.log(I),dx=Math.hypot(dt,db)/(t+b),dy=dI/I;
      if(!Number.isFinite(P+dP+dx+dy))throw Error(tr('Los valores quedan fuera de escala en la medida ','Out-of-range value in reading ')+(i+1)+'.');
      return {num:i+1,t,dt,I,dI,P,dP,x,y,dx,dy};
    });
    const f=fit(data);
    if(!f||f.n<3)throw Error(tr('Se necesitan al menos tres medidas con distintas duraciones.','Use at least three readings at different durations.'));
    const a=Math.exp(f.b),da=a*f.db,c=-f.a,dc=f.da;
    if(!Number.isFinite(a+da+c+dc)||a<=0)throw Error(tr('El ajuste es indeterminado. Revisa las duraciones.','Ill-conditioned fit. Check the durations.'));
    const intensity=t=>t+b>0?Math.exp(f.b-c*Math.log(t+b)):NaN;
    const min=Math.min(...data.map(q=>q.t)),max=Math.max(...data.map(q=>q.t));
    return {f,a,da,b,db,c,dc,data:f.rows,min,max,intensity};
  }
  function example(T,all=false){
    return {T,b:knownB,db:0,rows:figure[T].map((v,i)=>({t:5*(i+1),dt:.1,I:+(v*60).toFixed(2),dI:1.2}))
      .filter((_,i)=>all||i!==8&&i!==10)};
  }
  const curves=periods.map(T=>{
    const ref=example(T,true);
    return {T,...fitSeries(ref.rows,ref.b,ref.db)};
  });
  const curve=T=>curves[periods.indexOf(T)];
  // 200 cm² de captación. Una cazoleta de 4 cm³ registra 0,2 mm.
  // El tiempo muerto efectivo de 0,30 s aproxima el recuento en la prueba
  // de 400 mL en 10–20 min descrita para la variante de 4 cm³.
  const mlPerMm=20,capacity=4,tip=capacity/mlPerMm,dead=.3;
  const fall=.132,travel=.277,drop=.064,lag=fall+travel+drop;
  const clamp=(n,max=1)=>Math.min(max,Math.max(0,n));
  function run(T,t){
    const I=curve(T).intensity(t),P=I*t/60;
    const q=I*mlPerMm/3600,duration=t*60,ml=P*mlPerMm;
    const fill=capacity/q,period=fill+dead,end=duration+lag+dead+.35;
    const turns=Math.floor((duration+dead+1e-8)/period);
    function state(s){
      s=clamp(s,end);
      const clock=clamp(s,duration),arrived=clamp(s-lag,duration);
      const started=Math.floor((arrived+dead+1e-8)/period);
      const since=started?Math.max(0,s-lag-started*period+dead):Infinity;
      const f=clamp(since/dead),motion=f*f*(3-2*f);
      const count=started-(f<.5?1:0);
      const side=started%2?1:-1,tilt=side*(2*motion-1);
      const left=q*clamp(arrived-started*period,fill);
      const lost=q*Math.max(0,arrived-started*fill-left/q);
      const inFlight=(clock-arrived)*q;
      const stored=clock*q;
      return {s,clock,arrived,since,f,count,tilt,side,started,stored,left,lost,inFlight,
        controlled:clock<duration,mm:count*tip,reservoir:2000-stored,
        onScale:started*capacity,drain:started*capacity+lost,source:stored/mlPerMm};
    }
    const next=s=>{
      const t=state(s),k=t.started+(t.f<1?0:1);
      return k>turns?null:lag+k*period-dead;
    };
    return {I,P,T,t,q,ml,duration,fill,period,turns,end,state,next};
  }

  // La geometría del agua se reconstruye para una lámina horizontal.
  // La anchura del fondo es lineal en la distancia r al tabique. Se
  // integra (ancho − k·r) (altura − pendiente·r) hasta el borde mojado.
  const pan={length:40,width:43,taper:.56,slope:.094,start:.315,angle:22.4*Math.PI/180};
  function pool(amount,angle,side){
    // Se mide desde la cara útil de la chapa, descontando el espesor
    // del tabique. La sección de agua se anula en el extremo mojado.
    const {length:L,width:W,slope,taper,start}=pan,k=taper*W/L;
    const gradient=slope+side*Math.tan(angle);
    const dry={depth:0,reach:0,ml:0};
    if(gradient<=0||amount<=1e-7)return dry;
    const volume=d=>{
      const r=d/gradient;
      return d*r*(.5*(W-k*start)-k*r/6)/1000;
    };
    let lo=0,hi=(L-start)*gradient;
    if(volume(hi)>amount){
      for(let j=0;j<25;j++){
        const d=(lo+hi)*.5;
        if(volume(d)<amount)lo=d;else hi=d;
      }
    }
    return {depth:hi,reach:Math.min(L,start+hi/gradient),ml:volume(hi)};
  }
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[εɛ]/g,'epsilon')
    .replace(/[¹]/g,'1').replace(/[^a-z0-9]/g,'').replace(/^(?:eps(?!ilon)|error|incertidumbre)/,'epsilon');
  function decode(s){
    const lines=s.trim().replace(/^\ufeff/,'').split(/\r?\n/).filter(q=>q.trim()&&!/^sep=/i.test(q));
    if(!lines.length||lines.length>101||s.length>100000)throw Error(tr('Pega una serie de 3 a 100 medidas.','Paste 3 to 100 readings.'));
    const rows=/[;\t]/.test(lines[0])||lines[0].split(',').length>=4?parse(lines.join('\n')):lines.map(q=>q.trim().split(/\s+/));
    const col=rows[0].map(normalize);
    const labels={t:['t','tmin','duracion','duracionmin','timemin','durationmin'],dt:['dt','dtmin','et','etmin','epsilont','epsilontmin','sigmat','sigmatmin','ut','utmin'],
      I:['i','immh','immh1','intensidad','intensidadmmh','intensidadmmh1','intensitymmh'],
      dI:['di','dimmh','dimmh1','ei','eimmh','eimmh1','epsiloni','epsilonimmh','epsilonimmh1','sigmai','sigmaimmh','ui','uimmh'],
      b:['b','bmin'],db:['eb','ebmin','db','dbmin','epsilonb','epsilonbmin'],T:['retorno','retornoanos','tr','tranos','periodoretorno','periododeretorno','returnyears','tyears']};
    const m={};
    for(const [k,v] of Object.entries(labels)){
      const i=col.findIndex(u=>v.includes(u));
      if(i!==-1)m[k]=i;
    }
    if(col.some(k=>k.includes('mmmin')))throw Error(tr('Convierte las intensidades y sus errores a mm/h multiplicando por 60.',
      'Multiply intensities and errors by 60 to convert to mm/h.'));
    if(Object.keys(m).length)rows.shift();
    else if([4,5].includes(col.length)&&rows[0].every(t=>Number.isFinite(number(t)))){
      ['t','dt','I','dI'].forEach((k,i)=>m[k]=i+col.length-4);
    }
    if(['t','dt','I','dI'].some(k=>m[k]===undefined))throw Error(
      tr('Se necesitan las columnas t, εt, I y εI. Puedes pegar estas cuatro columnas sin títulos.',
        'Include t, εt, I and εI. These four columns may be pasted without headings.'));
    const common={},data=[];
    for(const cells of rows){
      const get=k=>number(cells[m[k]]);
      for(const k of ['b','db','T']){
        if(m[k]===undefined||!cells[m[k]]?.trim())continue;
        if(!Number.isFinite(get(k))||k in common&&common[k]!==get(k))
          throw Error(tr('Comprueba que b, εb y el periodo sean únicos en la serie.',
            'Use one value of b, εb and return period per series.'));
        common[k]=get(k);
      }
      data.push({t:get('t'),dt:get('dt'),I:get('I'),dI:get('dI')});
    }
    return {rows:data,...common};
  }
  function clock(t){
    const time=Math.floor(t);
    return [Math.floor(time/60),time%60].map(v=>String(v).padStart(2,'0')).join(':');
  }
  window.MetIDF={clock,figure,periods,curves,curve,example,fitSeries,run,pan,pool,dead,fall,travel,drop,lag,clamp,mlPerMm,tip,capacity,decode};
})();
