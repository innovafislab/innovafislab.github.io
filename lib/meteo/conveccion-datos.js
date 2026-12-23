/* El generador conserva la secuencia de la primera app. El balance
 * transitorio solo gobierna el camino entre dos condiciones de equilibrio.
 * Las series importadas y las del banco se ajustan por separado. */
(() => {
  'use strict';
  const {fit,parse,number,tr}=MetData;
  const initial=()=>({area:.25,hreal:5,wind:0,air:20,spread:100,aerr:.0028});
  const h=p=>p.hreal*(1+.13*p.wind);
  const power=(p,k)=>h(p)*p.area*5*k;
  const section=.30*.30;
  function generate(p,id=0){
    let seed=(2026+37*(1+id)*31)>>>0;
    function random(){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return (seed+.5)/4294967296;
    }
    function normal(){
      return Math.sqrt(-2*Math.log(random()))*Math.cos(2*Math.PI*random());
    }
    return Array.from({length:9},(_,i)=>{
      const xt=5*(i+1),qt=h(p)*p.area*xt;
      const dx=.20+.015*xt,dy=.20+.035*qt;
      return {num:i+1,x:xt+dx*normal()*.55*(p.spread/100),y:qt+dy*normal()*.65*(p.spread/100),dx,dy,xt,qt};
    });
  }
  // Energía de la placa de aluminio de 1,8 mm. El área cuenta las dos
  // caras. Se desprecia el canto y se mide desde la temperatura de entrada.
  const tau=p=>2700*890*.0018/(2*h(p));
  const delta=(p,start,k,t)=>k*5+(start-k*5)*Math.exp(-t/tau(p));
  // La extracción se estima con tiro térmico y la curva del ventilador.
  // Al combinar la presión de tiro y el balance de calor del aire sale
  // v³ − v·u² − C = 0. La sección de paso es de 30 × 30 cm.
  const airCapacity=p=>1005*101325/(287.05*(p.air+273.15))*section;
  const stack=p=>2*9.81*.59/(2.9*(p.air+273.15));
  // En la cola de enfriamiento, con el ventilador parado, el caudal
  // termina limitando la potencia cedida al aire. Efectividad máxima
  // supuesta de 0,95. El umbral queda por debajo de los nueve ensayos.
  const limit=.95;
  const critical=p=>p.wind?0:(h(p)*p.area/(airCapacity(p)*limit))**2/(stack(p)*limit);
  function flow(p,d){
    const c=airCapacity(p),b=stack(p);
    if(!(d>0))return {v:p.wind,Q:0,out:p.air};
    const Q=h(p)*p.area*d;
    if(!p.wind){
      if(d<critical(p)){
        const v=Math.sqrt(b*d*limit);
        return {v,Q:c*v*d*limit,out:p.air+d*limit};
      }
      const v=Math.cbrt(b*Q/c);
      return {v,Q,out:p.air+Q/(c*v)};
    }
    const a=b*Q/c;
    let low=p.wind,high=low+Math.cbrt(a);
    for(let i=0;i<24;i++){
      const v=(low+high)*.5;
      if(v*(v*v-p.wind*p.wind)>a)high=v;else low=v;
    }
    const v=(low+high)*.5;
    return {v,Q,out:p.air+Q/(c*v)};
  }
  // Integración desde el último cambio de consigna. En el régimen
  // limitado Q ∝ ΔT^(3/2), fuera de él se recupera la exponencial.
  function response(p,start,k,t){
    if(!(t>0))return start;
    const c=critical(p);
    if(!c||k&&start>=c)return delta(p,start,k,t);
    const u=t/tau(p);
    if(!k){
      if(!start)return 0;
      const s=u-Math.max(0,Math.log(start/c));
      return s<0?delta(p,start,0,t):c/(Math.sqrt(c/Math.min(start,c))+.5*s)**2;
    }
    // Al calentar desde frío, integrar dz · 2z/(1 − z³) hasta el umbral.
    const r=Math.cbrt(c/(5*k)),lo=r*Math.sqrt(start/c);
    const F=z=>(Math.log1p(z+z*z)-2*Math.log1p(-z))/3-2/Math.sqrt(3)*Math.atan((2*z+1)/Math.sqrt(3));
    const a=F(lo),entry=r*(F(r)-a);
    if(u>=entry)return delta(p,c,k,(u-entry)*tau(p));
    let low=lo,high=r;
    for(let i=0;i<29;i++){
      const z=(low+high)*.5;
      if((F(z)-a)*r<u)low=z;else high=z;
    }
    return c*((low+high)/2/r)**2;
  }
  // Perfil transversal de T₃. En una rebanada del conducto el aire
  // asciende con velocidad media v y el calor difunde en profundidad.
  // La placa inyecta la misma potencia por las dos caras. Se integra la
  // solución en cosenos sobre toda la altura de placa con paredes
  // adiabáticas. La media espacial del perfil conserva el balance de Q.
  const width=.278,plateY=.792,probeY=1.334;
  function distribution(p,d,F=flow(p,d)){
    const {v,out}=F,rise=out-p.air;
    if(rise<1e-10)return {mean:p.air,at:()=>p.air};
    const H=p.area/(2*width),clearance=probeY-plateY-H/2;
    // Difusividad del aire y longitud efectiva de mezcla didáctica.
    const dispersion=2.14e-5*((p.air+273.15)/293.15)**1.8/v+.00118;
    const weights=[];
    let peak=0;
    for(let i=1;i<=24;i++){
      const k=i*Math.PI/.15,m=k*k*dispersion;
      const q=2*Math.cos(k*.0035)*Math.exp(-m*clearance)*(-Math.expm1(-m*H))/(m*H);
      if(q<1e-10)break;
      weights.push(q);peak+=q;
    }
    // Si hay poco caudal, limitar el máximo a la temperatura de la
    // placa. La fracción homogénea redistribuida no altera la media.
    const gain=peak?Math.min(rise,(d-rise)/peak):0;
    function at(depth){
      const theta=(depth-150)*Math.PI/150;
      let y=0;
      for(let j=0;j<weights.length;j++)y+=weights[j]*Math.cos(theta*(j+1));
      return Math.max(p.air,Math.min(p.air+d,out+y*gain));
    }
    return {mean:out,at};
  }
  // Datos de la toma estable, redondeados solo en los visores. El cálculo
  // y la exportación usan el registro digital completo de la adquisición.
  function readings(p,k,d,sample,stable){
    const air=p.air,{v,out,Q}=flow(p,d),measured=stable&&k>0;
    return {air,surface:air+(measured?sample.x:d),out,v,Q,
      electric:measured?sample.y:power(p,k),d:measured?sample.x:d};
  }
  function analyse(points,A,eA){
    const f=fit(points);
    if(!f||f.n<3||A<=0||eA<0||!Number.isFinite(A+eA))return null;
    const h=f.a/A,sm=f.da/A,sa=h*eA/A,error=Math.hypot(sm,sa);
    const cm=f.a===0?NaN:(f.da/f.a)**2,ca=(eA/A)**2;
    const exact=Math.abs(sm)<=Number.EPSILON*Math.max(1,Math.abs(h))*32;
    const pm=exact&&sa===0?NaN:exact?0:100*(sm/error)**2;
    return {f,h,error,cm,ca,pm,pa:100-pm,sm,sa:Math.abs(sa),flux:h*20,q:f.a*20};
  }

  // Al importar, se aceptan nombres de cabecera españoles, de MATLAB
  // y de las descargas anteriores. Las columnas de soluciones se ignoran.
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[δ∆]/g,'delta')
    .replace(/[ɛε]/g,'epsilon').replaceAll('²','2').replace(/[^a-z0-9]/g,'').replace(/^incertidumbre|^error|^eps(?!ilon)/,'epsilon');
  const fields={
    num:['medida','numero','ord','n','reading','id','num','punto','ensayo','no','muestra'],
    x:['deltat','dt','deltatemperatura','saltotermico','tstinf','tstamb'],
    dx:['epsilondeltat','epsilondt','edeltat','edt','udeltat','deltadeltat','sigmaxt','sigmax','sigmadeltat','sigmadt','sx','desviaciondeltat'],
    y:['q','potencia','calor','potenciaconvectiva','qconv'],
    dy:['epsilonq','eq','uq','deltaq','sigmaq','sigmaqt','sigmay','sy','desviacionq'],
    A:['a','area','superficie'],
    eA:['epsilona','epsilonarea','ea','ua','uarea','deltaa','sigmaa','sarea','sa'],
    surface:['ts','tsup','superficiecaliente','temperaturasuperficial','tsuperficie','tplaca'],
    air:['tinf','tair','taire','tinfinito','tamb','tentrada','tambiente','temperaturaambiente']
  };
  function decode(text){
    const clean=text.replace(/^\ufeff/,'').trim(),lines=clean.split(/\r?\n/).filter(s=>s.trim()&&!/^\s*([#%][^;,\t]+$|\/\/)/.test(s));
    if(lines.length>10020||clean.length>2000000)throw Error(tr('Admite hasta 10 000 medidas por archivo.','Up to 10,000 readings per file.'));
    const source=lines.filter(s=>!/^sep=/i.test(s));
    const probe=source.slice(0,8).find(s=>s.split(/[;\t]/).length>=3)||source[0]||'';
    const rows=/[;\t]/.test(probe)||probe.split(',').length>=3?
      parse(source.slice(Math.max(0,source.indexOf(probe))).join('\n')):source.map(line=>line.trim().split(/\s+/));
    if(!rows.length)throw Error(tr('Selecciona un CSV o pega la tabla.','Choose a CSV or paste the table.'));
    let map={},index=0,header=null;
    for(let i=0;i<Math.min(rows.length,8);i++){
      const keys=rows[i].map(normalize),m={};
      for(const [key,names] of Object.entries(fields)){
        const suffix=key==='A'||key==='eA'?['','m2']:['x','dx','surface','air'].includes(key)?['','k','c','degc','gradosc']:['','w'];
        const j=keys.findIndex(s=>names.some(n=>suffix.some(u=>n+u===s)));
        if(j>=0)m[key]=j;
      }
      if('y' in m&&('x' in m||('surface' in m&&'air' in m))){
        map=m;header=rows[i];index=i+1;break;
      }
    }
    if(!header){
      const size=rows[0].length;
      if(![4,5,6,7,9].includes(size)||!rows[0].every(s=>Number.isFinite(number(s))))
        throw Error(tr('Revisa la cabecera. Incluye ΔT, εΔT, Q y εQ o pega estas cuatro columnas sin títulos.',
          'Check the header. Include ΔT, εΔT, Q and εQ, or paste these four columns without headings.'));
      const keys=size%2?['num','x','dx','y','dy','A','eA']:['x','dx','y','dy','A','eA'];
      keys.slice(0,size).forEach((k,i)=>map[k]=i);
    }
    if(!('dx' in map&&'dy' in map))throw Error(tr('Faltan las columnas de incertidumbre de ΔT o de Q.','Missing ΔT or Q uncertainty columns.'));
    const data=[],warnings=[],common={};
    const fail=(i,msg)=>{throw Error(tr('Fila ','Row ')+(i+1)+' · '+msg)};
    for(let i=index;i<rows.length;i++){
      const cells=rows[i],get=k=>number(cells[map[k]]);
      if(cells.every(v=>v===''))continue;
      const tempDiff=get('surface')-get('air');
      const x='x' in map?get('x'):tempDiff,y=get('y'),dx=get('dx'),dy=get('dy');
      const num='num' in map?(cells[map.num]||'').trim().slice(0,42)||data.length+1:data.length+1;
      if(![x,y,dx,dy].every(Number.isFinite)||Math.max(Math.abs(x),Math.abs(y),dx,dy)>1e12)
        fail(i,tr('Revisa los números y las unidades.','Check the numbers and units.'));
      if(dx<0||dy<0)fail(i,tr('Las incertidumbres no pueden ser negativas.','Uncertainties cannot be negative.'));
      if(Number.isFinite(tempDiff)&&Math.abs(tempDiff-x)>Math.max(.05,dx))warnings.push(num);
      for(const k of ['A','eA'])if(k in map&&(cells[map[k]]||'').trim()){
        const v=get(k);
        if(!Number.isFinite(v)||v<0||k==='A'&&v<=0||v>1e9)fail(i,tr('Revisa A y εA.','Check A and εA.'));
        if(k in common&&Math.abs(v-common[k])>1e-10)
          fail(i,tr('El área y su incertidumbre deben ser comunes a toda la serie.','Area and its uncertainty must be common to the series.'));
        common[k]=v;
      }
      data.push({num,x,dx,y,dy});
    }
    if(data.length<3||data.length>10000||!fit(data))
      throw Error(tr('Se necesitan entre 3 y 10 000 medidas con distintos valores de ΔT.',
        'Use 3 to 10,000 readings with distinct ΔT values.'));
    return {data,warnings,...common};
  }
  window.MetConvection={initial,h,power,generate,tau,delta,response,flow,distribution,section,airCapacity,width,plateY,probeY,readings,analyse,decode};
})();
