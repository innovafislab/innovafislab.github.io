/* Calibración por comparación. Modelo docente con baño abierto de agua,
 * resistencia de 2 kW, agitación y dos constantes de tiempo instrumentales.
 * No se compensa el error del vástago hasta que se ajusta la inmersión. */
(() => {
  'use strict';
  const {stats,fit,rng,gaussian}=MetData;
  const room=20,mark=76,dx=.001,dy=.5,wait=900,pitch=1.5;
  // Varilla de Ø 6 mm con capilar axial. A temperatura ambiente hay
  // unos 213 mm³ en el bulbo y otros 20 mm³ en el conducto. Se dimensiona
  // el radio para que la expansión aparente por grado avance una división.
  const expansion=.00105,glassIndex=1.47;
  const bore=Math.sqrt(212.65*expansion/(Math.PI*(pitch-121.4*expansion)));
  const apparentRadius=bore*glassIndex;
  const constants={capacity:19400,G:6.5,heater:2000,tauProbe:5,tauGlass:17,tauStem:48};
  const shots=[30,40,50,60,70];
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const round=(n,res=100)=>Math.round(n*res)/res;
  const density=t=>1-(t+288.9414)*(t-3.9863)**2/(508929.2*(t+68.12963));
  // Cambio de nivel de unos 2 mm al calentar 4,4 L de agua en la cubeta.
  const level=t=>130+113*(density(room)/density(t)-1);
  const position=t=>94+(t+10)*pitch;
  // Pt100 a cuatro hilos. Ecuación de Callendar–Van Dusen para T ≥ 0 °C
  // (IEC 60751). La sonda y su instrumento no comparten la consigna.
  function platinum(t){return 100*(1+3.9083e-3*t-5.775e-7*t*t)}
  const sample=(t,ref)=>round(ref+.0055*Math.sin(1.71*t)+.0035*Math.sin(.53*t+.8),1000);
  const initial=()=>({min:sample(0,room),max:sample(0,room),time:0,target:30,on:false,bath:room,ref:room,glass:room,stem:0,
    base:level(room)-mark,soak:0,power:0});
  function target(q,t){
    const value=clamp(Math.round(t),25,75);
    if(value!==q.target)q.soak=0;
    q.target=value;
  }
  function toggle(q,on=!q.on){
    if(q.on!==on){q.on=on;q.soak=0}
    if(!on)q.power=0;
  }
  function lower(q,depth){
    const base=level(q.bath)-clamp(depth,36,96);
    if(Math.abs(q.base-base)>.001)q.soak=0;
    q.base=base;
  }
  function bathPower(q){
    const {G,capacity,heater}=constants;
    // Control proporcional con compensación de la pérdida en régimen
    // estacionario. Sin unidad frigorífica, el enfriamiento es pasivo.
    const ripple=.019*Math.sin(q.time*.087)+.007*Math.sin(q.time*.153);
    return q.on?clamp(G*(q.target-room)+capacity*(q.target+ripple-q.bath)/13,0,heater):0;
  }
  function iterate(q,dt){
    const {G,capacity,tauProbe,tauGlass,tauStem}=constants;
    const power=bathPower(q),old=q.bath;
    q.bath+=(room+power/G-old)*(-Math.expm1(-dt*G/capacity));
    const avg=(old+q.bath)*.5;
    const alpha=q.on?1:1.75;
    q.ref+=(avg-q.ref)*(-Math.expm1(-dt/(tauProbe*alpha)));
    q.glass+=(avg-q.glass)*(-Math.expm1(-dt/(tauGlass*alpha)));
    // El termómetro se taró a 76 mm. La columna adicional sumergida
    // queda más caliente que al calibrar y hace subir la indicación.
    const delta=level(avg)-q.base-mark;
    const extra=expansion*delta/pitch*(avg-room);
    q.stem+=(extra-q.stem)*(-Math.expm1(-dt/tauStem));
    q.time+=dt;q.power=power;
    const value=sample(q.time,q.ref);
    q.min=Math.min(value,q.min);q.max=Math.max(value,q.max);
    if(q.on&&Math.abs(q.target-q.bath)<.032&&Math.abs(q.glass-q.bath)<.04&&
       Math.abs(q.stem-extra)<.018)q.soak+=dt;
    else q.soak=0;
  }
  function step(q,duration,stop=false){
    if(!Number.isFinite(duration)||duration<0)return;
    for(let rem=duration;rem>1e-8;){
      const dt=Math.min(.5,rem);
      iterate(q,dt);rem-=dt;
      if(stop&&q.soak>=wait)return;
    }
  }
  function equilibrate(q){
    toggle(q,true);
    if(q.soak<wait)step(q,18000,true);
    return q.soak>=wait;
  }
  // Vista perpendicular como referencia. El radio de la varilla es 3 mm
  // y el índice del vidrio, 1,47. El ángulo positivo mira desde arriba.
  function parallax(angle){
    const b=Math.asin(Math.sin(angle*Math.PI/180)/glassIndex);
    return 3*Math.tan(b)/pitch;
  }
  // Interpolación sobre una retícula perpendicular al plano de lectura
  // (NIST SOP 25, 2.4.7). Las longitudes medidas en la imagen pueden
  // compartir cualquier unidad, pues solo se utiliza su cociente.
  function division(value,angle=0){
    if(!Number.isFinite(value)||value< -10||value>110)return null;
    const base=Math.min(109,Math.floor(value)),fraction=value-base;
    const d1=pitch*Math.cos(angle*Math.PI/180);
    return {base,d1,d2:fraction*d1,fraction};
  }
  function sense(q,angle=0){
    const t=q.time;
    const ref=sample(t,q.ref);
    const glass=q.glass+.58+.009*(q.glass-room)+q.stem;
    const apparent=glass+parallax(angle);
    const depth=level(q.bath)-q.base;
    const stable=q.on&&q.soak>=wait;
    const below=q.bath>q.target+.04;
    const phase=!q.on?'off':stable?'ready':q.soak>0?'soak':Math.abs(q.bath-q.target)<=.04?'settling':below?'cool':'warm';
    return {time:t,ref,depth,glass,apparent,eye:round(apparent,10),target:q.target,stable,phase,angle,water:level(q.bath),power:q.power};
  }
  function observe(q,angle=0,value=null){
    const a=sense(q,angle),auto=value===null;
    const e=auto?a.eye:value;
    const flags=[];
    if(!a.stable)flags.push('moving');
    if(Math.abs(a.depth-mark)>.55)flags.push('depth');
    if(Math.abs(angle)>1)flags.push('eye');
    if(!auto&&Math.abs(e-a.apparent)>dy+.001)flags.push('read');
    return {time:q.time,target:q.target,depth:a.depth,angle,phase:a.phase,x:a.ref,y:e,dx,dy,
      auto:!!auto,flags,use:true,note:'',reason:''};
  }
  function series(q,angle,seed,n=5){
    const rand=rng(seed),list=[];
    for(let j=0;j<n;j++){
      if(j)step(q,20);
      const measured=observe(q,angle);
      // Dispersión de lectura de la columna graduada, no de la sonda.
      const reading=round(sense(q,angle).apparent+clamp(.135*gaussian(rand),-.38,.38),10);
      list.push({...measured,y:reading,auto:'series'});
    }
    return list;
  }
  function groups(rows){
    const sets=new Map();
    for(const p of rows){
      if(!p.use)continue;
      if(!sets.has(p.target))sets.set(p.target,[]);
      sets.get(p.target).push(p);
    }
    return Array.from(sets).sort(([a],[b])=>a-b).map(([target,items],j)=>{
      const x=stats(items.map(p=>p.x),dx),y=stats(items.map(p=>p.y),dy);
      return {num:j+1,target,items,n:x.n,ref:x,glass:y,x:x.mean,y:y.mean,dx:x.error,dy:y.error,
        correction:x.mean-y.mean,error:Math.hypot(x.error,y.error),
        suspect:items.some(p=>p.flags.length)};
    });
  }
  function analyse(rows){
    const pts=groups(rows),f=fit(pts);
    return {pts,f};
  }
  // Predicción inversa para una lectura independiente, con covarianza
  // entre pendiente y ordenada del mismo ajuste ordinario.
  function correct(f,y,err=dy){
    if(!f||!Number.isFinite(y)||!Number.isFinite(err)||err<0||Math.abs(f.a)<1e-12)return null;
    const t=(y-f.b)/f.a;
    const instrument=err/Math.abs(f.a);
    const regression=f.sigma/Math.abs(f.a)*Math.sqrt(1/f.n+(t-f.x)**2/f.xx);
    return {t,correction:t-y,err:Math.hypot(instrument,regression),regression,instrument,out:t<f.min||t>f.max};
  }
  function propagate(mode,u,du,v,dv,linear=false){
    let value,a,b;
    if(![u,du,v,dv].every(Number.isFinite)||du<0||dv<0)return null;
    if(mode==='power'){
      if((!u&&v<=0)||(u<0&&!Number.isInteger(v)))return null;
      value=u**v;
      a=(v===0?0:v*u**(v-1))*du;b=0;
    }else if(mode==='ratio'){
      if(v===0)return null;
      value=u/v;a=du/v;b=-u*dv/(v*v);
    }else if(mode==='product'){value=u*v;a=v*du;b=u*dv}
    else if(mode==='sum'||mode==='diff'){
      value=u+(mode==='sum'?v:-v);a=du;b=mode==='sum'?dv:-dv;
    }else return null;
    a=Math.abs(a);b=Math.abs(b);
    const rss=Math.hypot(a,b),error=linear?a+b:rss;
    if(![value,a,b,error].every(Number.isFinite))return null;
    return {value,error,a,b,p1:rss>0?100*(a/rss)**2:NaN,p2:rss>0?100*(b/rss)**2:NaN,
      rel:value===0?NaN:100*error/Math.abs(value)};
  }
  window.MetThermal={room,mark,dx,dy,wait,shots,pitch,bore,apparentRadius,glassIndex,division,constants,clamp,round,density,level,position,
    platinum,initial,target,toggle,lower,step,equilibrate,parallax,sense,observe,series,groups,analyse,correct,propagate};
})();
