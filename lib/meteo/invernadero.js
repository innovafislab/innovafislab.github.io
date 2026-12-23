/* Dos matraces a igual distancia del filamento. El termómetro se introduce
 * por el tapón y no llega al líquido. Tiempos internos en s y longitudes en mm. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,pm,fit,csv,table,plot,colors,rng}=MetData;
  const {page,icon,btn,check,select,slider,eq,syncSlider}=MetUI;
  const air=tr('Aire','Air'), heat=tr('Calentamiento','Heating'), cool=tr('Enfriamiento','Cooling');
  const trial=tr('Experimento','Experiment'), prepare=tr('Preparación','Preparation');
  const guide=tr(
    `<h2>¿Qué cambia al enriquecer el aire con CO₂?</h2>
    <p>Compara dos matraces de un litro a la misma distancia del filamento, unos 10 cm. La punta de cada sonda mide la temperatura del gas a la misma altura.</p>
    <h2>1. Prepara el segundo matraz</h2>
    <p>Anota la temperatura ambiente T₀. En el matraz abierto, añade media cucharada de bicarbonato y 10 mL de vinagre. <strong>Espera a que cese la efervescencia</strong> antes de colocar el tapón con la sonda. El CO₂ es invisible.</p>`,
    `<h2>What changes in CO₂-enriched air?</h2>
    <p>Compare two one-litre flasks at equal distances from the filament, about 10 cm away. Both probes measure the temperature of the gas at the same height.</p>
    <h2>1. Prepare the second flask</h2>
    <p>Note room temperature T₀. Add half a tablespoon of baking soda and 10 mL of vinegar to the open flask. <strong>Wait until bubbling stops</strong> before inserting the stopper with its probe. CO₂ is invisible.</p>`)+
    eq(String.raw`\begin{gathered}\mathrm{NaHCO_3+CH_3COOH}\\[-1pt]\longrightarrow\mathrm{CH_3COONa+H_2O+CO_2}\end{gathered}`,'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂')+
    tr(`<h2>2. Registra las dos temperaturas</h2>
    <ol><li>Enciende la lámpara. Registra las dos temperaturas en el instante inicial y cada 30 s hasta los 10 min. Continúa cada minuto hasta los 25 min.</li>
    <li>Apaga y aparta el foco. Separa los matraces y repite la pauta durante el enfriamiento, con el cronómetro a cero.</li>
    <li>Vacía y limpia el segundo matraz. Repite el experimento completo cuando ambos estén a temperatura ambiente.</li></ol>
    <p>«Automático» guarda las lecturas en los instantes de la ficha. Si lo desactivas, el reloj se detiene en cada medida. «Siguiente» avanza hasta entonces.</p>
    <p>Para explorar los mandos, toca una temperatura o acerca el termómetro. <strong>HOLD</strong> congela solo la pantalla. Para anotar, ambos deben estar encendidos en °C y sin retención.</p>
    <h2>3. Analiza cada repetición</h2>
    <p>En «Datos» compara las cuatro curvas y localiza cuándo se retiró la lámpara. <strong>Analiza cada repetición por separado.</strong> La fracción de CO₂ retenida varía al preparar la mezcla.</p>
    <p>Al enfriar, usa solo valores positivos de ΔT = T − T₀. La ley de Newton predice una recta para el logaritmo de la diferencia expresada en kelvin.</p>`,
    `<h2>2. Record both temperatures</h2>
    <ol><li>Switch on the lamp. Record both temperatures at the start and every 30 s up to 10 min. Continue every minute until 25 min.</li>
    <li>Switch off and move the lamp away. Separate the flasks and repeat the timing during cooling, starting the clock at zero.</li>
    <li>Empty and clean the second flask. Repeat the full experiment once both flasks are at room temperature.</li></ol>
    <p>“Automatic” logs readings at the worksheet times. Turn it off to stop the clock for each reading. “Next” advances to the next scheduled time.</p>
    <p>Tap a reading or zoom in on a thermometer to try its controls. <strong>HOLD</strong> freezes only the display. To log data, both must be on, in °C and with HOLD off.</p>
    <h2>3. Analyse each experiment</h2>
    <p>Open “Data” and compare the four curves. Identify when the lamp was removed. <strong>Analyse each trial separately.</strong> Each preparation retains a different amount of CO₂.</p>
    <p>Use only positive values of ΔT = T − T₀ during cooling. Newton’s law predicts that the logarithm of the excess temperature expressed in kelvin is linear in time.</p>`)+
    eq(String.raw`\ln(\Delta T/\mathrm K) = mt+b,\quad k=-m`,'ln(ΔT/K) = mt + b, k = −m')+
    eq(String.raw`\varepsilon_{\ln \Delta T} = \frac{\sqrt{\varepsilon_T^2+\varepsilon_{T_0}^2}}{|\Delta T|}`,'εln ΔT = εΔT / |ΔT|')+
    tr(`<p>Usa ε<sub>T</sub> = ε<sub>T₀</sub> = 0,1 °C. Compara los ajustes al excluir los puntos más cercanos a T₀. ¿Qué ocurre con sus barras de error?</p>
    <h2>Qué representa el modelo</h2><p>Cada matraz intercambia energía por convección y radiación. El cálculo usa temperaturas absolutas y la potencia neta εσA(T⁴ − T₀⁴). La sonda tarda unos segundos en responder.</p>
    <p class="note">La reacción enfría la mezcla. El líquido residual aumenta la capacidad térmica. El vidrio, la humedad y las corrientes internas también influyen. Este montaje permite comparar dos sistemas, pero por sí solo no aísla la absorción infrarroja del CO₂ atmosférico.</p>
    <p class="note">Arrastra la escena para girar. Acércate con la rueda, con dos dedos o con doble clic sobre el aparato.</p>`,
    `<p>Use ε<sub>T</sub> = ε<sub>T₀</sub> = 0.1 °C. Compare the fits after excluding the readings closest to T₀. What happens to their error bars?</p>
    <h2>What the model represents</h2><p>Each flask exchanges energy by convection and radiation. The calculation uses absolute temperatures and net power εσA(T⁴ − T₀⁴). Each sensor takes a few seconds to respond.</p>
    <p class="note">The reaction cools the mixture. The residual liquid increases the heat capacity. Glass, humidity and internal circulation also matter. This comparison alone cannot isolate atmospheric CO₂ infrared absorption.</p>
    <p class="note">Drag to orbit. Zoom with the wheel, pinch or double-click on an instrument.</p>`);
  const panel=`<div class="row spread"><strong id="stageName"></strong><span id="watch"></span></div>
    <div id="progress"><i id="elapsed"></i></div>
    <div id="caption"></div>
    <div id="roomRow">${slider('room','T₀',15,30,.1,21.5,' °C',1)}</div>
    <div id="recordRow" class="row spread">${check('auto',tr('Automático','Automatic'),true)}${select('rate',tr('Velocidad del reloj','Clock rate'),[1,10,30,60,120,300].map(v=>[v,'× '+v]),60)}</div>
    <div id="runRow" class="row even">${btn('go','','primary')}${btn('step',tr('Siguiente','Next'))}</div>`;
  const reading=`<div class="pair">
      <button id="probe0" aria-haspopup="dialog"><small class="t1" id="probeAir">${air}</small><b id="now0"></b></button>
      <button id="probe1" aria-haspopup="dialog"><small class="t2" id="sampleName">CO₂</small><b id="now1"></b></button>
    </div>
    <small class="ambient" id="roomValue"></small>`;
  const book=`<div class="panel">
      <div class="row spread wrap" id="tabHeader">
        <h3>${tr('Temperatura de los matraces','Flask temperatures')}</h3>
        <div class="segment">${[1,2].map(n=>btn('exp'+n,tr('Ensayo ','Trial ')+n)).join('')}</div>
      </div>
      <p class="note" id="status"></p>
      <div id="curves"></div>
      <p class="note">${tr('Los puntos son las lecturas y las líneas muestran el modelo térmico sin ruido de lectura. La zona sombreada marca los 25 min con el foco encendido. Al retirarlo comienza el enfriamiento con el cronómetro a cero.','Points show readings and lines show the thermal model without measurement noise. The shaded area marks 25 min with the lamp on. When it is removed, cooling starts with the timer at zero.')}</p>
    </div>
    <section class="panel"><div class="row spread wrap"><h3>${tr('Linealización del enfriamiento','Linearised cooling')}</h3><div id="limits" class="row"></div></div>
      <div class="book-grid"><div id="airFit"></div><div id="gasFit"></div></div>
      <div id="results"></div>
      <p id="examples" class="note"></p>
      <p class="note">${tr('Se ajusta ln(ΔT/K) = mt + b por mínimos cuadrados sin ponderar. Se omiten ΔT ≤ 0. Las barras muestran εΔT/ΔT. La incertidumbre de k es la de m y no incluye errores sistemáticos.','Fits use unweighted least squares for ln(ΔT/K) = mt + b. Values with ΔT ≤ 0 are omitted. Bars show εΔT/ΔT. The uncertainty of k equals that of m and excludes systematic errors.')}</p>
    </section>
    <div class="book-grid">
      <section class="panel"><h3>${heat} · °C</h3><div id="hotGrid"></div></section>
      <section class="panel"><h3>${cool} · °C</h3><div id="coldGrid"></div></section>
    </div>`;
  const ui=page({name:'Efecto invernadero',heading:tr('Efecto invernadero','Greenhouse effect'),guide,panel,reading,book,
    bookActions:btn('export','CSV','','save'),sheet:'efecto-invernadero',
    views:[['air',tr('Matraz de aire','Air flask')],['gas',tr('Segundo matraz','Second flask')],['wall',tr('Vidrio y sonda','Glass and probe')],['base',tr('Fondo del segundo matraz','Bottom of second flask')],
      ['therm',tr('Termómetros','Thermometers')],['head0',tr('Termómetro A','Thermometer A')],['head1',tr('Termómetro B','Thermometer B')],['light',tr('Lámpara','Lamp')],['tray',tr('Bandeja de preparación','Preparation tray')],['top',tr('Desde arriba','Top view')]],
    alt:tr('Dos matraces en pinzas a ambos lados de una bombilla, con sondas digitales y bandeja de reactivos.','Two clamped flasks on either side of a bulb, digital probes and a tray of reagents.')});
  const B=MetBench(ui,{regions:true,poster:'invernadero',portraitAt:.91,fov:33,exposure:.967});
  const A=MetInstruments(B);
  B.key.shadow.camera.left=B.key.shadow.camera.bottom=-.56;
  B.key.shadow.camera.right=B.key.shadow.camera.top=.56;
  B.key.shadow.camera.updateProjectionMatrix();
  const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
    foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw,attach,tube,glass,pad}=B;


  // Cada marca temporal se visita incluso al saltar varios intervalos en
  // un fotograma. La integración usa un paso fijo independiente de la pantalla.
  const times=Array.from({length:36},(_,i)=>i<=20?30*i:600+60*(i-20));
  const END=times.at(-1), reactionTime=48, errT=.1, errD=Math.SQRT2*errT;
  const roundT=v=>Math.round(v*10)/10;
  const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>('0'+n).slice(-2)).join(':');
  function experiment(room) {
    const seed=1+Math.floor(Math.random()*1e8),random=rng(seed);
    // 10 mL de vinagre al 6 % aportan unos 10 mmol de ácido. El gas se
    // mezcla y en parte escapa. No se supone un matraz de CO₂ puro.
    const retained=.010*8.314*(room+273.15)/101.325/1.12*(.54+.35*random());
    const evaporation=1.5+random()*2;
    const chambers=[0,1].map(i=>{
      const gas=retained*i;
      return {
        capacity:242+8*random()+i*(43+3*random()), // vidrio, tapón y disolución, J/K
        area:.066, emissivity:.91,
        transfer:6.25*(1-gas*.42)+.18*(random()-.5), // W m⁻² K⁻¹
        gain:6.15*(1+gas*.19+i*.029+.016*(random()-.5)), // potencia absorbida, W
        offset:(random()-.5)*.11, tau:5.4+random()*2,
        temp:room, sensor:room
      };
    });
    return {seed,retained,evaporation,room,chambers,hot:[],cold:[],first:0,last:END};
  }
  function evolve(run,phase,seconds) {
    const room=run.room,Ta=room+273.15;
    for(let i=0;i<2;i++){
      const c=run.chambers[i],D=c.temp-room;
      const flux=c.emissivity*5.670374419e-8*c.area*((c.temp+273.15)**4-Ta**4);
      const conv=c.area*c.transfer*D;
      const lamp=phase==='hot'?c.gain*(1+.004*Math.sin(seconds*.08)):0;
      // Fracción principal del calor endotérmico en los primeros segundos.
      const mixing=phase==='react'&&i?(121+run.evaporation*10)*Math.exp(-seconds/12)/12:0;
      c.temp+=(lamp-mixing-flux-conv)/c.capacity;
      if(phase==='hot'||phase==='cold')c.sensor+=(c.temp-c.sensor)*(-Math.expm1(-1/c.tau));
    }
  }
  const fresh=(room=21.5)=>({index:0,phase:'salt',runs:[experiment(room)],sec:0,auto:true,speed:60});
  const key='ifl:met:green:1';
  let S=fresh(),running=false,ticks=0,selected=0,bubTime=0;
  try{
    const v=JSON.parse(sessionStorage.getItem(key));
    if(v?.runs?.[v.index]?.chambers?.length===2&&Number.isInteger(v.sec)&&v.sec>=0&&v.sec<=END)S=v;
  }catch{}
  selected=S.index;
  const run=()=>S.runs[S.index];
  const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(S))}catch{}};
  const inSeries=()=>S.phase==='hot'||S.phase==='cold';
  const next=()=>inSeries()?times[run()[S.phase].length]:null;
  const waiting=()=>inSeries()&&S.sec===next();
  const pre=()=>['salt','vinegar','react','stopper'].includes(S.phase);
  const lit=()=>S.phase==='hot'||S.phase==='move';
  const apart=()=>['cold','wash','done'].includes(S.phase);
  const readings=(raw=false)=>{
    const r=run(),sec=S.sec+(apart()?END:0);
    // La última lectura del calentamiento es la inicial del enfriamiento.
    return r.chambers.map((c,i)=>{
      const noise=.042*Math.sin(sec*.163+r.seed*.11+i)+.022*Math.cos(sec*.321+i*2.7+r.seed*.54);
      const t=c.sensor+c.offset+noise;
      return raw?t:roundT(t);
    });
  };
  window.addEventListener('pagehide',save);
  const bottom=49,lip=bottom+220,dist=108,axis=122,slate=finish(0x415259,'paint');
  const porcelain=mat(0xece9de,.235,.025),rubber=finish(0xbd3126,'rubber');


  // Pie de fundición de tres apoyos. Las dos ramas alcanzan por debajo
  // del matraz. El vástago horizontal pasa por delante de la varilla.
  const casting=mat(0x687372,.51,.47,{bumpMap:studio.grain,bumpScale:.000063,roughnessMap:studio.grain});
  function stand(parent,s) {
    const g=group(parent),x=s*114,y=bottom+184;
    const base=group(g,x,0,0);
    for(const z of [-1,1]){
      const arm=group(base,0,0,z*4);
      arm.rotation.y=Math.atan2(-z*71,-s*132);
      box(arm,153,16,23,4,casting,64,13,0);
      box(arm,130,4,16,1.8,m.zinc,54,20,0);
      cyl(arm,10.8,5,m.rubber,130,2.5,0);
      cyl(arm,8,2,m.steel,130,21,0);
      screw(arm,130,22,0,4.2,'y');
      foot(arm,130,0,42,38,.68);
      foot(arm,64,0,182,53,.29,'box');
    }
    box(base,71,22,43,6,casting,17*s,15,0);
    cyl(base,15,5,m.rubber,32*s,2.5,0);
    foot(base,21*s,0,126,76,.6,'box');
    for(const [a,b,r,k] of [[24,32,14.4,m.zinc],[32,35,12.5,m.brass],[35,346,5.25,m.steel],[346,347,5,m.zinc]]){
      cyl(base,r,b-a,k,0,(a+b)*.5,0);
    }
    ring(base,7.2,1.92,m.brass,0,35,0);
    cyl(base,4.2,18,m.steel,0,16,25,'z');
    ring(base,7,1.68,m.steel,0,16,41,'z').rotation.y=-s*1.17;
    const boss=group(base,0,y,0);
    cyl(boss,13,32,m.zinc,0,0,-1,'y');
    cyl(boss,11,30,m.steel,0,0,15,'x');
    for(const u of [-1,1]){
      ring(boss,6.6,1.25,m.zinc,0,u*16,0);
      cyl(boss,7.6,2,m.zinc,u*15,0,15,'x');
    }
    cyl(boss,3.8,15,m.steel,0,0,31,'z');
    cyl(boss,5.2,6,m.zinc,0,0,38,'z');
    cyl(boss,1.8,28,m.chrome,0,0,38,'x');
    for(const dx of [-13.6,13.6])ball(boss,2.8,m.steel,dx,0,38);
    cyl(boss,3.9,19,m.steel,0,-5,-19,'z');
    cyl(boss,1.85,29,m.steel,0,-5,-28,'x');
    cyl(g,4.8,133,m.steel,s*121,y,15,'x');
    cyl(g,8,18,m.zinc,s*60,y,15,'x');
    cyl(g,6,7,m.chrome,s*71,y,15,'x');
    const joint=s*45;
    box(g,22,13,27,4,m.zinc,s*52,y,9);
    cyl(g,7,23,m.steel,joint,y,1);
    cyl(g,3.5,43,m.steel,s*55,y,-9,'z');
    ring(g,6.3,1.75,m.steel,s*55,y,-36,'z').rotation.y=s*1.14;
    screw(g,joint,y+11.5,1,4.9,'y');
    // Dos dedos recubiertos por el frente y uno por detrás, sin entrar
    // en el volumen del cristal. La horquilla articula sobre el bulón.
    for(const j of [-1,0,1]){
      const z=j?1:-1,h=y+j*8.15,pts=[];
      const metal=[[joint,h,1],[s*36,h,z*11],[s*28,h,z*18],[s*20.8,h,z*19.5]];
      tube(g,metal,2.88,m.steel,16);
      // El extremo del metal entra en la funda. El collar cubre el corte
      // de ambos tubos y se orienta a lo largo de la tangente de la uña.
      const collar=cyl(g,3.98,3.8,m.zinc,...metal[2],'y',20);
      collar.quaternion.setFromUnitVectors(V(0,1,0),V(...metal[3]).sub(V(...metal[1])).normalize());
      for(let i=0;i<17;i++){
        const a=(44+97*i/16)*rad;
        pts.push([s*24.6*Math.cos(a),h,z*24.6*Math.sin(a)]);
      }
      tube(g,[metal[2],metal[3],...pts],3.72,rubber,42,12);
      ball(g,3.73,rubber,...pts.at(-1),14);
    }
    return batch(g);
  }


  // El perfil se mide en mm, igual que las cotas del material de vidrio.
  // Los últimos 21 mm se unen a la base mediante un arco tangente.
  // La vía sin WebGL resuelve las mismas superficies en trazado.c.
  function refractFlask(o){
    const material=o.material;
    const origin=new T.Vector3(),draw=o.onBeforeRender;
    material.uniforms.flaskOrigin={value:origin};
    material.uniforms.flaskLens={value:B.camera.projectionMatrix};
    o.onBeforeRender=function(...args){
      origin.setFromMatrixPosition(this.matrixWorld);
      draw.apply(this,args);
    };
    material.fragmentShader=material.fragmentShader
      .replace('uniform vec4 film;',`
        uniform vec4 film;
        uniform vec3 flaskOrigin;
        uniform vec2 flaskView;
        uniform mat4 flaskLens;
        const float etaF=1.473;
        const float slope=.301515152;
        const float radius0=69.23333333;
        const float thick=1.86698090;
        float profile(vec3 p,out vec3 n){
          float r=length(p.xz),rim=r-49.2598856,h=p.y-16.95;
          if(h<=slope*max(0.,rim)){
            if(rim<=0.){
              n=vec3(0.,-1.,0.);return -h-14.23;
            }
            float len=length(vec2(rim,h)),inv=1./max(.0001,len);
            float a=rim*inv/r;
            n=vec3(p.x*a,h*inv,p.z*a);return len-14.23;
          }
          const float cs=.95742610036,sn=.28867847572;
          float a=cs/max(.0001,r);
          n=vec3(p.x*a,sn,p.z*a);return cs*rim+sn*h-14.23;
        }
        vec3 wallExit(vec3 p,vec3 dir,inout vec3 n,float sense){
          float t=thick/max(.5,sense*dot(dir,n)),target=sense>0.?thick:0.;
          for(int j=0;j<2;j++){
            float z=profile(p+dir*t,n)-target;
            t-=sense*z/max(.45,sense*dot(dir,n));
          }
          vec3 q=p+dir*t;
          profile(q,n);
          return q;
        }
        vec3 nextWall(vec3 p,vec3 dir,out vec3 n){
          float t=dir.y<0.?min(208.,(p.y-2.72)/max(.0001,-dir.y)):
                            min(208.,(168.-p.y)/max(.0001,dir.y));
          vec3 q=p+dir*t;
          float s=radius0-slope*q.y;
          if(dot(q.xz,q.xz)>s*s){
            float r=radius0-slope*p.y;
            float a=dot(dir.xz,dir.xz)-slope*slope*dir.y*dir.y;
            float b=dot(p.xz,dir.xz)+r*slope*dir.y;
            float c=min(0.,dot(p.xz,p.xz)-r*r);
            float z=sqrt(max(0.,b*b-a*c));
            t=min(t,b>0.?-c/max(.00001,z+b):(z-b)/max(.00001,a));
            q=p+dir*t;
          }
          if(q.y<21.1&&dot(q.xz,q.xz)>2426.){
            for(int j=0;j<9;j++){
              float z=profile(q,n);
              if(z<.000006)break;
              t=max(0.,t-z/max(.0001,dot(dir,n)));
              q=p+dir*t;
            }
          }
          profile(q,n);
          return q;
        }
        // El rayo puede interceptar la punta del termómetro, los
        // reactivos del fondo o una pieza situada detrás del recipiente.
        vec3 redirect(vec3 p,vec3 i,vec3 normal,float probe,out float edge,out float weight){
          vec3 n=normal;
          weight=(1.-smoothstep(153.,164.,p.y))*smoothstep(.015,.16,-dot(i,n));
          edge=1.;
          if(weight<=0.)return p;
          vec3 first=refract(i,n,1./etaF);
          vec3 front=wallExit(p,first,n,-1.);
          vec3 through=refract(first,n,etaF);
          if(dot(through,through)<.5)return p;
          float band=1.-smoothstep(0.,.27,-dot(through,n));
          vec3 back=nextWall(front,through,n);
          weight*=1.-smoothstep(153.,165.,back.y);
          if(weight<=0.)return p;
          vec3 second=refract(through,-n,1./etaF);
          vec3 farSide=wallExit(back,second,n,1.);
          vec3 d=refract(second,-n,etaF);
          if(dot(d,d)<.5)return p;
          edge=max(band,1.-smoothstep(0.,.27,dot(d,n)));
          float len=dot(back-front,through);
          float axis=clamp(-dot(front.xz,through.xz)/max(.0001,dot(through.xz,through.xz)),0.,len);
          vec3 closest=front+through*axis;
          float pin=probe*smoothstep(65.,74.,closest.y)*(1.-smoothstep(3.,10.,length(closest.xz)));
          float path=clamp((farSide.y+49.)/max(.01,-d.y),0.,74.);
          vec3 target=farSide+d*path;
          if(flaskView.x>0.){
            float ground=clamp((front.y-6.)/max(.001,-through.y),0.,len);
            vec3 content=front+through*ground;
            float wet=(1.-smoothstep(13.,23.,content.y))*
                      (1.-smoothstep(flaskView.x,flaskView.x+7.,length(content.xz)));
            target=mix(target,content,wet);
          }
          return mix(target,closest,pin);
        }`)
      .replace('vec2 uv=gl_FragCoord.xy*pixelSize;',`
        vec2 uv=gl_FragCoord.xy*pixelSize;
        vec3 P=(wp-flaskOrigin)*1000.;
        if(P.y<164.){
          vec3 n;
          float excess=profile(P,n)-thick;
          float band,weight;
          vec3 target=redirect(P-n*excess,-V,n,flaskView.y,band,weight);
          vec3 dev=mat3(viewMatrix)*((target-P)*.001);
          vec2 g=.5*vec2(flaskLens[0][0],flaskLens[1][1]);
          vec2 dx=(g*dev.xy+(uv-.5)*dev.z)/max(.001,1./gl_FragCoord.w-dev.z);
          // La escena de fondo tiene profundidad finita. Suavizar las
          // incidencias rasantes al acercarse a una desviación de 24 mm.
          vec2 scaled=dx/(g*.024*gl_FragCoord.w);
          float mag2=dot(scaled,scaled);
          offset=mix(offset,dx*inversesqrt(1.+mag2),weight*(1.-band));
          float glint=max(band,.62*smoothstep(.28,4.,mag2));
          float atten=.69*glint*weight;
          c=mix(c,c*vec3(.54,.66,.69),atten);
          f+=atten*(1.-f);
        }`);
  }
  // Erlenmeyer de cuello estrecho, Ø 131 × 220 mm, Ø de cuello 42 mm.
  // Cotas de las marcas calculadas integrando las secciones interiores.
  const contour=[[.01,1.05],[32,.8],[47,0],[51,.11],[55,.8],[59,2.4],[62.5,5.25],[64.65,8.9],
    [65.5,13.7],[65.4,17.4],[64.55,22],[24.75,154],[22,163],[21,171],[21,210.7],[21.5,213],
    [22.9,214.4],[23.25,216.2],[23.1,217.9],[22.4,219.1],[21,220],[20.1,220],[19.4,219.6],[19.12,218.8],[19.05,216],[19.25,211]];
  const heel=[[.01,2.72],[47,2.72],[52,2.95],[56.6,4.1],[60.1,6.6],[62.5,10],[63.5,14.4],[63.4,18],[62.6,22],
    [22.8,154],[20,163],[19.25,171],[19.25,211]];
  function vessel(parent,s){
    const g=group(parent,0,bottom,0);
    const walls=glass(g,contour,{a0:.048,a1:.73,spec:1.34,pw:2.56,color:0xadbec0,ro:6,wallMM:3.85},96);
    const front=walls.children[1],mat=front.material;
    mat.uniforms.flaskView={value:g.userData.flaskView=new T.Vector2()};
    mat.userData.fringe=.026;
    refractFlask(front);
    glass(g,heel,{a0:.021,a1:.27,spec:.56,color:0x9caead,ro:3},72);
    const rim=ring(g,21.18,1.95,studio.glass({a0:.125,a1:.56,spec:1.1}),0,217.5,0,'y',72);
    rim.renderOrder=8;
    const seam=ring(g,50.2,.82,studio.glass({a0:.137,spec:.8}),0,.93,0,'y',72);
    seam.renderOrder=7;
    const w=91,h=128;
    const enamel=label(g,w,h,0,0,0,'z',(ctx,w,h)=>{
      const white='#fcfbed';
      ctx.shadowColor='rgba(37,44,32,.37)';ctx.shadowBlur=1.6;ctx.shadowOffsetY=1.1;
      const X=54,Y=v=>145-v;
      const vol=[36.78,46.68,57.9,70.71,86.02,105.42,134.46];
      for(const [i,y] of vol.entries()){
        const a=(i%2)?28:38;
        ctx.fillStyle=white;ctx.fillRect(X,Y(y)-.54,a*.62,1.04);
        if(i%2===0)text(ctx,''+(400+i*100),X-2.2,Y(y),6.3,white,560,'right');
      }
      text(ctx,'mL',X+9,Y(134.46)-4.5,4.4,white);
      text(ctx,'1000',21,Y(101),8.6,white,720);
      text(ctx,'mL  ·  3.3',21,Y(93),4.15,white);
      ctx.fillStyle='#f7f5e6';
      B.roundedRect(ctx,8,Y(85),26,20,3.8);ctx.fill();
      text(ctx,'BORO',21,Y(58),4.15,white,700);
      text(ctx,'ISO 1773',21,Y(53),3.7,white,520);
      text(ctx,'≈ 20 °C',21,Y(47.8),3.7,white,520);
      ctx.save();ctx.translate(20,Y(74));ctx.rotate(-.08);
      text(ctx,s<0?tr('Aire','Air'):'B',0,0,9,s<0?'#183a63':'#823a1b',600,'center','cursive');
      ctx.restore();
    },8);
    // El esmalte sigue el tronco de cono. Se adapta el ancho del arco a
    // cada radio para conservar el grosor de las letras impresas.
    const film=new T.PlaneGeometry(w,h,54,24);
    const ps=film.attributes.position;
    for(let i=0;i<ps.count;i++){
      const y=ps.getY(i)+81;
      const r=64.72-(Math.max(22,y)-22)*39.8/132;
      const phi=ps.getX(i)/Math.max(38,r*.85+3)+.11*s;
      ps.setXYZ(i,r*Math.sin(phi),y,r*Math.cos(phi));
    }
    film.computeVertexNormals();enamel.geometry=film;enamel.renderOrder=9;
    foot(parent,0,0,256,239,.23);foot(parent,12,-9,187,174,.42,'focus');
    return g;
  }
  // Sonda rígida de acero, sujeta por un tapón cónico de silicona.
  function thermometer(parent,i) {
    const g=live(group(parent,0,lip,0));
    const plug=turn(g,[[1.84,-17],[16.9,-17],[17.7,-16],[19.3,-1],[22,.5],[22.35,1.4],[23.3,14],
      [23,15.4],[22.4,16],[2,16],[1.84,-17]],rubber,0,0,0,64);
    ring(g,22.64,.52,rubber,0,6,0);
    cyl(g,4.6,3,rubber,0,16.3,0);
    const rod=lip-axis;
    cyl(g,1.98,rod+31,m.steel,0,(33-rod)*.5,0);
    ball(g,1.97,m.chrome,0,axis-lip+1,0,12);
    ring(g,1.93,.16,m.zinc,0,axis-lip+18,0,'y',14,5);
    cyl(g,3.75,8,m.black,0,34,0);
    for(const dy of [34,36.4])ring(g,3.8,.46,m.rubber,0,dy,0);
    cyl(g,6.7,6,m.white,0,39,0);
    const head=group(g,0,60,0);
    head.rotation.x=-.115;
    box(head,60,39,17.5,4.5,m.ivory,0,0,0,4);
    box(head,60.1,39.1,1.15,.45,m.grey,0,0,-1);
    box(head,59.95,38.94,10.4,3.7,m.white,0,0,3.8,4);
    box(head,47,19.5,1.9,.9,m.black,0,2.3,8.75);
    box(head,44.5,17.8,1,.46,m.zinc,0,2.3,9.44);
    const screen=A.display(head,43,16.35,0,2.3,10.03);
    label(head,50,5,0,14.8,9.09,'z',ctx=>{
      text(ctx,'DIGITAL   THERMOMETER',25,2.48,2.7,'#3b474b',680);
    },12);
    const buttons=[];
    for(const [x,k,name] of [[-15,m.red,'ON'],[0,slate,'°C/°F'],[15,slate,'HOLD']]){
      box(head,11,5.7,1.8,.9,m.zinc,x,-12.1,9);
      const n=buttons.length;
      const key=live(group(head,x,-12.1,9.45));
      buttons.push(key);
      box(key,10.4,5.2,2.6,1.2,k);
      label(key,10,4,0,0,1.41,'z',ctx=>text(ctx,name,5,2.1,2.25,'#eff0eb'),12);
      attach(key,'head'+i,()=>pushButton(i,n));
    }
    box(head,42,19.8,.85,.39,m.grey,0,0,-8.78);
    box(head,41,18.9,.8,.36,m.ivory,0,0,-8.96);
    for(const x of [-23,23])screw(head,x,10,-8.7,1.75,'-z');
    batch(head);live(head);batch(g);
    attach(head,'head'+i,()=>B.focus('head'+i));
    return {g,head,screen,plug,buttons};
  }
  const stands=[-1,1].map(s=>{
    const g=group(root,s*dist,0,0),holder=stand(g,s),flask=vessel(g,s),probe=thermometer(g,s<0?0:1);
    attach(g,s<0?'air':'gas');
    return {g,holder,flask,probe};
  });


  function source() {
    const g=group(root);
    for(const x of [-32,32])for(const z of [-35,35]){
      cyl(g,6,4,m.rubber,x,2,z);foot(g,x,z,28,28,.54);
      screw(g,x,32,z,2.4,'y');
    }
    foot(g,0,0,138,142,.6,'box');
    box(g,81.5,26,91.4,2,m.white,0,17,0);
    box(g,82,2,92,.8,m.zinc,0,28.8,0);
    box(g,82.6,3,92.4,1,m.ivory,0,30.5,0);
    box(g,22,17,3,1.3,m.rubber,-19,16,46);
    const sw=live(group(g,-19,16,47.8));
    box(sw,17.4,13.7,5.6,1,m.red);
    label(sw,16,10,0,0,2.95,'z',ctx=>{
      text(ctx,'I',4.5,5,4.35,'#f9f5e4');text(ctx,'O',11,5,4.18,'#f9f5e4');
    },10);
    label(g,33,13,16,16,45.83,'z',ctx=>{
      text(ctx,'230 V ~',16.5,4.5,4.18);text(ctx,'E27   •   100 W',16.5,9.3,3.2);
    },10);
    // Portalámparas de porcelana, anillo de sujeción y casquillo roscado.
    cyl(g,24,3,m.zinc,0,33.5,0);
    turn(g,[[0,35],[22,35],[22.7,36],[22,38],[17,39],[15.2,42],[15.2,48],[18.9,51],
      [19.25,52],[19.25,69],[18.9,70],[17,70.5],[14,70],[13.2,67],[0,67]],porcelain);
    for(let i=0;i<32;i++){
      const a=i*pi/16;
      cyl(g,.84,14.4,porcelain,19.1*Math.cos(a),60.4,19.1*Math.sin(a),'y',6);
    }
    ring(g,14.9,1.12,m.zinc,0,70.1,0);
    cyl(g,13.5,8.4,m.steel,0,70.15,0);
    ring(g,13.35,.55,m.brass,0,73.4,0);
    const bulb=group(g);
    const outline=[[12.7,73],[14.5,74],[15.2,76.4],[15.35,80.8],[16.4,87],[18.7,93],
      [23.45,100.1],[27,106.4],[29,112.3],[30,119],[29.62,125.15],[28,130.3],[25,136.1],
      [21,140.8],[16,144.5],[11,147],[6,148.5],[.01,149.1]];
    glass(bulb,outline,{a0:.08,a1:.72,pw:2.5,spec:1.04,ro:4},60);
    glass(bulb,[[7.5,74],[6,79],[4.3,94],[5,106],[2.5,109],[.3,109]],{a0:.165,ro:2},32);
    cyl(bulb,1.15,10,m.steel,0,112,0,'y',10);
    const glowMetal=mat(0x443630,.61,0);
    const strand=a=>[22.8*a-11.4,axis-1.7+3.2*Math.cos(a*3*pi)**2+.68*Math.sin(a*50*pi),.68*Math.cos(a*50*pi)];
    for(const s of [-1,1]){
      const lead=strand(s<0?0:1),hook=strand(s<0?1/3:2/3);
      tube(bulb,[[s*3,84,0],[s*3,103,0],[s*10,112,0],lead],.48,m.steel,18,6);
      ball(bulb,.57,m.steel,...lead,9);
      tube(bulb,[[0,117,0],[s*3,119,1.5],hook],.22,m.zinc,12,6);
      ring(bulb,.35,.17,m.zinc,...hook,'x',14,5);
    }
    const filament=Array.from({length:301},(_,i)=>strand(i/300));
    tube(bulb,filament,.235,glowMetal,384,6);
    const glowTexture=texture(256,256,(ctx,w,h)=>{
      const grad=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      for(let i=0;i<=36;i++){
        const r=i/36,opacity=(1-r*r)**2/(1+(r/.232)**3.14);
        grad.addColorStop(r,'rgba(255,245,206,'+opacity+')');
      }
      ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    });
    const flare=new T.Sprite(new T.SpriteMaterial({map:glowTexture,color:lin(0xffdfac),depthWrite:false,blending:T.AdditiveBlending,transparent:true,toneMapped:false}));
    flare.renderOrder=10;flare.scale.set(316,316,1);flare.position.y=axis;flare.userData.noPick=flare.userData.noFit=true;
    bulb.add(flare);
    const diffuser=turn(bulb,outline,flat(0xfff1cc,{transparent:true,opacity:.75,depthWrite:false}),0,0,0,64);
    diffuser.renderOrder=3;
    const cable=wire(m.cord,2.85,100);
    cyl(g,6.2,8,m.rubber,0,15,-47,'z');
    cyl(g,4.25,17,m.cord,0,15,-56.5,'z');
    for(let i=0;i<4;i++)ring(g,4.3,.55,m.black,0,15,-52-i*3,'z');
    const port=B.port(132,-177,2.85);
    const room=studio.bench.material.uniforms,day=room.paper.value.clone(),light=room.lightMode.value;
    studio.lights.color.value.setHex(0xffbf6d);
    const field=studio.field?.('invernadero-foco',redraw);
    batch(g);
    const entry=port.entry(1,.51);
    function position(z){
      g.position.z=z;
      cable.slack(632,t=>[V(0,15,z-63),V(0,15,z-80),V(4,8,z-111),V(18,3,z-138-t*.37),
        V(79,3,z-161-t),V(146,3,z-150-t),V(207+t*.18,3,z*.85-130-t*.71),V(215+t*.12,3,z*.21-128-t*.24),
        V(201,4.2,-149-t*.034),V(178,12,-154-t*.023),...entry],16,238);
    }
    function on(value) {
      if(value)field?.();
      flare.visible=diffuser.visible=value;
      glowMetal.emissive.setHex(value?0xffdc99:0);glowMetal.emissiveIntensity=value?8:0;
      sw.rotation.y=value?-.2:.2;
      // Al encender el filamento se compensa la exposición del fondo.
      // El brillo del bulbo y los reflejos en el vidrio siguen la luz local.
      if(B.renderer)B.renderer.toneMappingExposure=value?.616:.967;
      room.paper.value.copy(day).multiplyScalar(value?.64:1);
      room.lightMode.value=light*(value?.53:1);
      B.lamp(world(g,0,axis,0),value?1.45:0,.116,value?.18:0);
    }
    attach(sw,'light',()=>activate('lamp'));
    attach(g,'light');return {g,cable,port,on,position};
  }
  const lamp=source();


  // El mismo polvo, nivelado en la cuchara y en forma de montón al caer
  // en el matraz. Relieve en coordenadas del plano, sin costura radial.
  function grains(){
    const rand=rng(14);
    const t=texture(128,128,(ctx,w,h)=>{
      const pic=ctx.createImageData(w,h),bytes=pic.data;
      for(let i=0;i<bytes.length;i+=4){
        const s=rand(),v=s<.092?118+60*rand():s<.24?191:220+rand()*35;
        bytes.set([v,v,v,255],i);
      }
      ctx.putImageData(pic,0,0);
    });
    t.wrapS=t.wrapT=T.RepeatWrapping;
    return t;
  }
  const granules=grains(),salt=mat(0xfffefa,.91,0,{map:granules,bumpMap:granules,bumpScale:.000097});
  function roughen(o,radius,base,height,wobble,scatter){
    const geom=o.geometry,p=geom.attributes.position,uv=geom.attributes.uv;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),y=p.getY(i),r=Math.hypot(x,z);
      const rim=Math.min(1,r/radius),a=Math.atan2(z,x);
      const shape=1+wobble*rim*(.051*Math.sin(a*4)+.036*Math.sin(a*7-.4)+.023*Math.cos(a*11+1));
      const b=.39*Math.sin(x*.49+Math.sin(z*.26))+.18*Math.cos(z*.89+x*.33)+.22*Math.sin(z*1.83-x*2.7)+.21*Math.sin(z*4.41+x*2.85);
      const s=Math.max(0,Math.min(1,(y-base)/height));
      p.setXYZ(i,x*shape,y+scatter*s*b,z*shape);
      uv.setXY(i,x/18+.5,z/18+.5);
    }
    geom.computeVertexNormals();
    return o;
  }
  const vinegar=mat(0xe5cc8e,.13,.01,{transparent:true,opacity:.38,side:T.DoubleSide,depthWrite:false});
  function preparation() {
    const g=group(root,0,0,165),floor=5;
    const enamel=finish(0xb9cace,'paint');
    box(g,344,5,121,2.4,enamel,0,2.5,0);
    for(const s of [-1,1]){
      box(g,344,11,3,1.35,enamel,0,7,s*59);
      box(g,3,11,115.5,1.35,enamel,170.5*s,7,0);
    }
    foot(g,0,0,472,182,.47,'box');
    // Probeta de 10 mL, radio interior de 6 mm.
    const measure=group(g,-139,floor,-2);
    cyl(measure,19.5,4,m.navy,0,2,0,'y',6,20);
    cyl(measure,10.7,12,m.navy,0,8.5,0,'y',32,12.7);
    ring(measure,9.3,1.2,m.navy,0,14.4,0);
    glass(measure,[[7.25,12],[7.25,120],[8.2,123],[9.4,125],[8.9,126],[7.6,125.3],[6.1,122],[6,119],[6,16.5],[.02,16.5]],
      {a0:.13,spec:1.04,a1:.7,ro:6},38);
    const step=1000/(36*pi),zero=16.5;
    const liquid=turn(measure,[[0,zero],[5.997,zero],[5.997,zero+step*10+1.4],[5,zero+step*10+.13],[.01,zero+step*10]],vinegar);
    liquid.renderOrder=4;
    const meniscus=ring(measure,5.63,.32,flat(0xf4edcf,{transparent:true,opacity:.8,depthWrite:false}),0,zero+step*10+.6,0);
    meniscus.renderOrder=5;
    const mark=label(measure,18,104,0,zero+48,0,'z',ctx=>{
      ctx.fillStyle='#17458c';
      for(let j=5;j<=50;j++){
        const y=100-j*step/5;
        ctx.fillRect(1,y-.14,j%5?4.3:8,.28);
        if(!(j%5))text(ctx,''+(j/5),11,y,3.8,'#143f80');
      }
      text(ctx,'mL',8,6,3.9,'#17458c');
    },15);
    const film=new T.PlaneGeometry(18,104,28,2),p=film.attributes.position;
    for(let i=0;i<p.count;i++){
      const a=p.getX(i)/7.31;
      p.setXYZ(i,7.31*Math.sin(a),p.getY(i),7.31*Math.cos(a));
    }
    mark.geometry=film;mark.renderOrder=9;
    // Medida rasa con mango curvado para apoyar el extremo en la bandeja.
    const spoon=group(g,-76,floor,-33);
    spoon.rotation.y=pi;
    const bowl=group(spoon);
    // La pared interior barrida hasta el labio contiene 7,5 cm³.
    bowl.scale.set(.9072,1,.9072);
    turn(bowl,[[.02,0],[6,.4],[10,2],[13.2,4.7],[15.5,7.7],[17,11.3],[17.7,15.2],[17,15.6],
      [16.4,11.75],[15,8.3],[12.6,5.13],[9.75,2.8],[5.8,1.3],[.02,.92]],m.steel);
    ring(bowl,17.42,.51,m.chrome,0,15.32,0);
    const stem=box(spoon,171,1.65,11,.8,m.steel,-100.36,8,0);
    stem.rotation.z=.083;
    const tag=group(spoon,-102,8.92,0);
    tag.rotation.z=.083;
    label(tag,66,8,0,0,0,'y',ctx=>text(ctx,'1/2   tbsp    •    7.5 mL',33,4,4.1,'#4d5658',600),8).rotation.z=pi;
    const powder=live(group(bowl));
    roughen(turn(powder,[[.02,1],[5.81,1.3],[9.78,2.8],[12.63,5.13],[15.03,8.3],[16.43,11.75],
      [17.04,15.46],[13.9,15.47],[11,15.53],[8,15.59],[6,15.55],[3,15.6],[0,15.6]],
      salt,0,0,0,52),17,13,2.4,0,.4);
    // Cuna de la sonda. El tapón y el apoyo impiden que el acero toque la mesa.
    const rest=group(g,46,28.46,24);
    rest.rotation.order='XYZ';rest.rotation.set(-pi/2,0,-pi/2);
    box(g,12,21.5,15,2,enamel,-68,15.73,24);
    for(const u of [-1,1]){
      box(g,12,6,5.1,1.35,enamel,-68,27,24+u*5.2);
      box(g,12,10.2,8,1.7,enamel,56,10.1,24+u*23.5);
    }
    attach(measure,'tray',()=>activate('vinegar'));
    attach(spoon,'tray',()=>activate('salt'));
    attach(g,'tray');
    batch(g);
    return {g,rest,measure,spoon,powder,liquid,meniscus};
  }
  const tray=preparation();


  function chemistry() {
    const parent=stands[1].flask;
    const g=group(parent,0,2.77,0);
    const dry=roughen(turn(g,[[.02,0],[28,0],[26.8,.22],[25.5,.51],[23.5,.99],[22,1.53],[19.9,2.4],
      [18,3.54],[15.4,4.87],[13.2,5.92],[11,7.15],[9,8.35],[6,9.3],[3,9.89],[.02,10.1]],salt,0,0,0,88),
      28,0,2,.97,.99);
    dry.scale.y=.891;
    const pool=live(group(g));
    const wet=turn(pool,[[.02,0],[45.7,0],[47.2,.36],[47.7,.74],[47.3,1.37],[45.2,1.65],
      [42,1.73],[36,1.75],[26,1.83],[.01,1.91]],vinegar,0,0,0,72);
    wet.renderOrder=4;
    const edge=ring(pool,47,.51,studio.glass({a0:.2,spec:1.04}),0,.93,0,'y',72);
    edge.renderOrder=5;
    const sediment=roughen(turn(pool,[[.02,.04],[35,.04],[33,.27],[29,1.15],[25.1,1.7],[23.3,1.86],
      [22,1.98],[19,2.45],[16,2.87],[12,3.75],[9,4.31],[5,4.58],[.01,4.8]],
      mat(0xe4ddca,.46,0,{map:granules,bumpMap:granules,bumpScale:.000063}),0,0,0,72),35,.1,1.4,1.45,.64);
    // Las burbujas se apoyan en una capa de espuma continua. El borde
    // refleja el laboratorio y en la parte superior se ve el difusor.
    const film=new T.ShaderMaterial({
      transparent:true,depthWrite:false,toneMapped:false,
      vertexShader:`
        varying vec3 eye,n;
        void main(){
          vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
          n=normalMatrix*normal;
          eye=-p.xyz;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying vec3 eye,n;
        void main(){
          vec3 V=normalize(eye),N=normalize(n);
          vec3 R=vec3(vec4(reflect(-V,N),0.)*viewMatrix);
          float a=clamp(dot(N,V),0.,1.);
          float rim=1.-smoothstep(.15,.83,a);
          float gloss=smoothstep(.86,.99,dot(R,vec3(-.49,.74,.46)));
          float lamp=smoothstep(.955,.999,dot(R,vec3(.69,.65,-.32)));
          float front=smoothstep(.27,.96,-R.y);
          vec3 c=mix(vec3(.86,.88,.84),vec3(.36,.43,.45),.23+rim*.73);
          c+=vec3(.16,.155,.13)*front+vec3(.98,.995,1.)*(gloss*1.1+lamp);
          gl_FragColor=vec4(c,.32+.43*rim+.74*(gloss+lamp)+.28*front);
        }`
    });
    const rand=rng(54);
    const froth=roughen(turn(pool,[[.02,-.26],[34,-.26],[32,.17],[29,.45],[26,.58],[22,.72],[18,.83],[14,.9],
      [10,.96],[5,.98],[.02,1]],mat(0xe3e4db,.37,0,{map:granules,bumpMap:granules,bumpScale:.000089}),
      0,1.63,0,70),34,-.26,.81,1.25,.126);
    froth.castShadow=false;
    const count=630;
    const mousse=new T.InstancedMesh(new T.SphereGeometry(1,9,6),film,count);
    mousse.frustumCulled=false;mousse.renderOrder=5;
    mousse.instanceMatrix.setUsage(T.DynamicDrawUsage);
    pool.add(mousse);
    const bubble=Array.from({length:count},()=>{
      const theta=rand()*2*pi,r=36*Math.sqrt(rand());
      return [Math.sin(theta)*r,Math.cos(theta)*r,rand(),.28+rand()*.83,.5+rand()**1.8*2.35,
        Math.max(0,1-r*r/1130),Math.max(0,2.96-.12*r)];
    });
    const dummy=new T.Object3D();
    function foam(t,f) {
      // La espuma colapsa al agotarse el ácido. No se dibujan partículas de
      // gas en el espacio de cabeza. Cada burbuja nace sumergida y estalla.
      const k=Math.sqrt(1-f)*Math.min(1,.31+6*f);
      const h=10.4*k;
      froth.scale.y=Math.max(.01,h);
      for(let i=0;i<count;i++){
        const [x,z,r,u,a,d,bed]=bubble[i];
        const w=(r+t*u)%1;
        const rad=Math.max(.005,a*Math.sqrt(k)*Math.min(1,w*3.1,(1-w)*15)*(.78+.36*w));
        const surface=Math.max(d*h,bed);
        dummy.position.set(x,Math.max(rad*.96+.02,1.68+surface+rad*(.9*w-.38)),z);
        dummy.scale.set(rad,rad*.96,rad);dummy.updateMatrix();mousse.setMatrixAt(i,dummy.matrix);
      }
      mousse.instanceMatrix.needsUpdate=true;
    }
    function sync(){
      dry.visible=S.phase==='vinegar';pool.visible=!['salt','vinegar'].includes(S.phase);
      mousse.visible=froth.visible=S.phase==='react';
      if(mousse.visible)foam(bubTime,S.sec/reactionTime);
    }
    return {g,dry,pool,sediment,foam,sync};
  }
  const reaction=chemistry();
  const gas=stands[1],ambient=stands[0], tip=gas.probe;
  const selectedView=k=>by('view').querySelector('[value="'+k+'"]');
  function layout(tall) {
    for(const [i,o] of stands.entries()){
      o.g.position.x=(i*2-1)*(dist+(apart()?(tall?78:133):0));
    }
    const az=tall?-.91:0;
    for(const o of stands){
      o.flask.rotation.y=az*.88;
      // Radio aproximado de la muestra y presencia de la sonda axial.
      o.flask.userData.flaskView.set(o===gas?(S.phase==='salt'?0:S.phase==='vinegar'?28:47):0,
        o===gas&&pre()?0:1);
      o.probe.g.rotation.y=o===gas&&pre()?0:az*.91;
    }
    tray.g.position.set(tall?-306:0,0,tall?194:172);
    tray.g.rotation.y=tall?-.97:0;
    lamp.position(apart()?-235:0);lamp.on(lit());
    reaction.sync();
    tray.g.visible=pre();
    tray.powder.visible=S.phase==='salt';
    tray.liquid.visible=tray.meniscus.visible=['salt','vinegar'].includes(S.phase);
    selectedView('tray').disabled=!pre();
    if(pre()){
      tray.rest.add(tip.g);tip.g.position.set(0,0,0);
    }else{
      gas.g.add(tip.g);tip.g.position.set(0,lip,0);
    }
    redraw(true);
  }
  const headView=(i,tall)=>{
    // En la bandeja el segundo termómetro está tumbado, con la pantalla
    // hacia arriba. Respetar su orientación real al abrir la vista de detalle.
    const head=stands[i].probe.head;
    const dir=V(0,0,1).applyQuaternion(head.getWorldQuaternion(new T.Quaternion()));
    const trayView=i===1&&pre();
    return {obj:head,az:trayView?tray.g.rotation.y-pi/2:Math.atan2(dir.x,dir.z),
      el:trayView?1.48:Math.asin(dir.y)+.04,height:world(head).y/1000,margin:tall?1.12:1.28};
  };
  const allViews={
    head0:t=>headView(0,t),head1:t=>headView(1,t),
    '':t=>({obj:[ambient.g,gas.g,lamp.g,tray.g],az:t?-.91:-.116,el:pre()?(t?.558:.407):(t?(apart()?.71:.55):.254),height:.164,margin:1.018}),
    air:()=>({obj:[ambient.flask,ambient.probe.g],az:B.tall()?-.89:.21,el:.235,margin:1.052}),
    gas:()=>({obj:pre()?gas.flask:[gas.flask,tip.g],az:B.tall()?-.78:-.25,el:.255,margin:1.05}),
    wall:t=>{
      const x=gas.g.position.x,az=t?-.83:-.14;
      // Reservar el borde más próximo del fondo, que sobresale del
      // perfil lateral al mirar desde arriba en un móvil apaisado.
      const ca=Math.cos(az),sa=Math.sin(az);
      const points=[[67,65,0],[-67,65,0],[0,49,52],[0,49,-52],[0,222,21],[0,222,-21]]
        .map(([r,y,d])=>[x+r*ca+d*sa,y,d*ca-r*sa]);
      return {points,az,el:.19,height:.136,margin:1.038};
    },
    base:()=>({points:[[gas.g.position.x-70,44,-43],[gas.g.position.x+70,44,54],[gas.g.position.x-61,116,-12],[gas.g.position.x+55,109,33]],
      az:B.tall()?-.84:-.21,el:.34,height:.091,margin:1.06}),
    light:()=>({obj:lamp.g,az:apart()?0:.15,el:.073,margin:1.063}),
    tray:t=>({obj:tray.g,az:t?.2:-.12,el:t?1.31:.98,margin:1.02}),
    therm:t=>({obj:pre()?ambient.probe.head:[ambient.probe.head,tip.head],az:t?-.91:0,el:t?.39:.124,margin:1.11}),
    top:()=>({obj:[ambient.g,gas.g,lamp.g,tray.g],az:0,el:1.535,height:.13,margin:1.024})
  };


  // El pulsador HOLD retiene solo la indicación. El intercambio de calor
  // y la respuesta del sensor siguen aunque el visor quede apagado.
  const meterState=()=>S.meters??=Array.from({length:2},()=>({on:true,F:false,held:null}));
  const usable=()=>meterState().every(d=>d.on&&!d.F&&d.held==null);
  const controls=MetUI.dialog('instruments',tr('Termómetro','Thermometer'),
    `<output id="screenCopy"></output>
    <div class="row even">${btn('unitPower','ON')}${btn('unitScale','°C / °F')}${btn('unitHold','HOLD')}</div>
    <p>${tr('HOLD retiene el valor de la pantalla. Para el cuaderno se necesitan las dos temperaturas actuales en °C.','HOLD freezes the display. The notebook requires both current temperatures in °C.')}</p>
    <div class="row even">${btn('nearProbe',tr('Ver termómetro','View instrument'),'','zoom')}${btn('resetUnits',tr('Ambos en °C','Both in °C'))}</div>`);
  let current=0;
  by('nearProbe').hidden=!B.renderer;
  by('nearProbe').onclick=()=>{controls.close();B.focus('head'+current)};
  by('resetUnits').onclick=resetUnits;
  controls.addEventListener('close',()=>redraw());
  for(const [k,id] of ['unitPower','unitScale','unitHold'].entries()){
    by(id).onclick=()=>pushButton(current,k);
  }
  for(const i of [0,1]){
    by('probe'+i).onclick=()=>{
      current=i;
      by('instruments-title').textContent=tr('Termómetro ','Thermometer ')+(i?'B':'A');
      controls.showModal();display();
    };
  }
  function pushButton(i,k){
    const d=meterState()[i];
    if(k&&!d.on)return;
    const key=stands[i].probe.buttons[k];
    clearTimeout(key.userData.release);
    key.position.z=8.86;
    key.userData.release=setTimeout(()=>{key.position.z=9.45;redraw()},150);
    if(k===0){d.on=!d.on;d.held=null}
    if(k===1)d.F=!d.F;
    if(k===2)d.held=d.held==null?readings(true)[i]:null;
    status();
  }
  function resetUnits(){
    S.meters=null;
    status();
    if(controls.open)controls.close();
  }
  function display(){
    const t=readings(true);
    for(let i=0;i<2;i++){
      const d=meterState()[i],v=d.held??t[i],park=i&&pre();
      const value=roundT(d.F?v*1.8+32:v),unit=d.F?'°F':'°C';
      const text=d.on?fmt(value,1)+' '+unit:tr('Apagado','Off');
      const flag=d.held!=null?'HOLD':'';
      stands[i].probe.screen.write(d.on?value.toFixed(1):'',d.on?unit:'',flag,value>=100?4:3);
      by('now'+i).textContent=park?'—':d.on?text:'OFF';
      by(i?'sampleName':'probeAir').textContent=flag?(i?'B':'A')+' · HOLD':!i?air:park?tr('Matraz B','Flask B'):'B · CO₂';
      if(controls.open&&i===current){
        by('screenCopy').textContent=text+(flag?' · HOLD':'');
        by('unitPower').textContent=d.on?tr('Apagar','Off'):tr('Encender','On');
        by('unitScale').disabled=by('unitHold').disabled=!d.on;
        by('unitHold').setAttribute('aria-pressed',String(!!flag));
      }
    }
    by('roomValue').textContent=tr('Ambiente','Room')+'   '+fmt(run().room,1)+' °C';
    by('watch').textContent=inSeries()||S.phase==='react'?clock(S.sec):['move','wash','done'].includes(S.phase)?'25:00':'';
    by('elapsed').style.width=(S.sec/(S.phase==='react'?reactionTime:END)*100)+'%';
  }
  const actionText={
    salt:tr('Añadir bicarbonato','Add baking soda'),
    vinegar:tr('Verter 10 mL de vinagre','Add 10 mL of vinegar'),
    react:tr('Esperando al fin de la reacción','Waiting for reaction to end'),
    stopper:tr('Colocar tapón y sonda','Insert stopper and probe'),
    ready:tr('Encender lámpara','Switch on lamp'),
    move:tr('Apagar, apartar y separar','Switch off and separate'),
    wash:tr('Vaciar, lavar y repetir','Empty, clean and repeat'),
    done:tr('Comparar resultados','Compare results')
  };
  const hints={
    salt:tr('Pon media cucharada en el matraz B, que está abierto.','Add half a tablespoon to open flask B.'),
    vinegar:tr('Deja el matraz B abierto durante la reacción.','Keep flask B open during the reaction.'),
    react:tr('El CO₂ sale en burbujas. Espera sin tapar.','CO₂ bubbles out. Leave the flask open.'),
    stopper:tr('Ya no hay burbujas. Introduce el termómetro y retira la bandeja.','Bubbling has stopped. Insert the thermometer and clear the tray.'),
    ready:tr('Ambas sondas están a la altura del filamento.','Both probe tips are level with the filament.'),
    move:tr('Fin del calentamiento. Retira el foco para enfriar.','Heating complete. Move the lamp away to start cooling.'),
    wash:tr('Deja que los dos matraces recuperen la temperatura ambiente.','Let both flasks return to room temperature.'),
    done:tr('Dos repeticiones terminadas. Estudia cada una por separado.','Both experiments are complete. Analyse them separately.')
  };
  const gestures={
    salt:tr('Bicarbonato · ½ cucharada rasa (7,5 mL)','Baking soda · ½ level tablespoon (7.5 mL)'),
    vinegar:tr('Vinagre · 10 mL sobre el bicarbonato','Vinegar · 10 mL onto the baking soda'),
    stopper:tr('Se introduce la sonda sin tocar el fondo.','Inserting the probe clear of the bottom.'),
    move:tr('Lámpara apagada. Se separan los matraces.','Lamp off. Moving the flasks apart.')
  };
  function status(){
    const collecting=inSeries(),pending=waiting(),phase=S.phase;
    const label=phase==='hot'||phase==='move'?heat:apart()?cool:prepare;
    by('stageName').textContent=(S.index+1)+' / 2   ·   '+label;
    by('progress').hidden=!(collecting||phase==='react');
    by('roomRow').hidden=phase!=='salt';
    by('room').value=run().room;syncSlider('room');
    by('recordRow').hidden=!collecting&&phase!=='ready'&&phase!=='move';
    by('auto').checked=S.auto;by('rate').value=String(S.speed);
    by('step').hidden=!collecting;by('step').disabled=pending;
    const count=S.runs.reduce((n,r)=>n+r.hot.length+r.cold.length,0);
    ui.count(count);by('export').disabled=!count;
    let caption=hints[phase],name=actionText[phase],ic=phase==='ready'||phase==='move'?'lamp':phase==='done'?'book':'';
    if(collecting){
      const n=run()[phase].length;
      caption=n+' / '+times.length+'   ·   '+(pending?tr('Lectura pendiente','Reading due'):tr('Próxima lectura','Next reading')+'   '+clock(next()));
      name=pending?tr('Anotar las dos T','Record both'):running?tr('Pausa','Pause'):tr('Continuar','Resume');
      ic=pending?'add':running?'pause':'play';
      if(pending&&!usable()){
        caption=tr('Sin anotar. Comprueba ON, °C y HOLD.','Not saved. Check ON, °C and HOLD.');
        name=tr('Preparar los termómetros en °C','Set both thermometers to °C');
        ic='';
      }
    }
    by('go').disabled=phase==='react';
    by('go').innerHTML=(ic?icon(ic,15):'')+name;
    by('caption').textContent=caption;
    display();save();redraw();
  }
  function stage(phase,operation){
    preparationShot?.finish();
    S.phase=phase;S.sec=0;ticks=0;
    running=inSeries()||phase==='react';
    if(inSeries()){
      if(S.auto)record();else running=false;
    }
    const change=!pre()&&['tray','therm','head1'].includes(B.view());
    layout(B.tall());
    status();
    if(phase==='react'&&['','tray'].includes(B.view()))B.focus('base');
    else if(change||phase==='cold'||phase==='salt'||B.view()===''||phase==='ready'&&B.view()==='base')B.focus('');
    if(operation)preparationShot?.play(operation);
  }
  function record(){
    if(!waiting())return;
    if(!usable()){running=false;ticks=0;return}
    run()[S.phase].push({sec:S.sec,T:readings()});
    if(S.sec===END){
      S.phase=S.phase==='hot'?'move':S.index?'done':'wash';
      running=false;ticks=0;
    }
  }
  function advance(delta){
    const old=next(),initial=S.phase;
    for(let i=0;i<delta;i++){
      if(initial==='react'){
        evolve(run(),S.phase,S.sec);
        if(++S.sec>=reactionTime){stage('stopper');return}
      }else if(inSeries()){
        if(waiting())break;
        evolve(run(),S.phase,S.sec);
        S.sec++;
        if(waiting()){
          if(S.auto)record();
          else{running=false;ticks=0;break}
          if(!inSeries())break;
        }
      }else break;
    }
    if(next()!==old||waiting()||S.phase!==initial)status();
    else display();
  }
  function tick(dt,ts){
    if(controls.open||ui.book.open||by('ask').open||document.body.classList.contains('guide-on'))return false;
    if(preparationShot?.busy())return preparationShot.step(dt)||running;
    if(!running)return false;
    const bubbling=S.phase==='react';
    ticks+=dt*(bubbling?8:S.speed);
    const n=Math.floor(ticks);
    if(n){ticks-=n;advance(n)}
    if(bubbling&&S.phase==='react'){
      bubTime+=dt;
      reaction.foam(bubTime,(S.sec+ticks)/reactionTime);
      redraw(false,[gas.g.position.x-51,bottom,-50,gas.g.position.x+51,bottom+23,50]);
    }
    return running;
  }
  function activate(kind) {
    if(kind==='lamp'&&!['ready','move'].includes(S.phase)||kind!=='lamp'&&kind!==S.phase){
      ui.msg(inSeries()?tr('Mantén el montaje hasta los 25 min.','Keep the setup until 25 min.'):hints[S.phase],2200);
      return;
    }
    by('go').click();
  }
  attach(tip.g,'therm',()=>pre()?activate('stopper'):B.focus('therm'));
  by('go').onclick=()=>{
    preparationShot?.finish();
    ui.msg('');
    if(inSeries()){
      if(waiting()){
        if(!usable()){resetUnits();return}
        record();running=inSeries()&&!waiting();
      }else running=!running;
      ticks=0;status();return;
    }
    switch(S.phase){
      case 'salt':stage('vinegar','salt');break;
      case 'vinegar':bubTime=0;stage('react','vinegar');break;
      case 'stopper':stage('ready','stopper');break;
      case 'ready':stage('hot');break;
      case 'move':stage('cold','move');break;
      case 'wash':
        S.runs.push(experiment(run().room));S.index=selected=1;stage('salt');
        ui.msg(tr('Material limpio y a temperatura ambiente.','Clean glassware at room temperature.'),2150);break;
      case 'done':ui.open();break;
    }
  };
  by('room').oninput=e=>{if(S.phase==='salt'){S.runs[S.index]=experiment(+e.target.value);status()}};
  by('rate').onchange=e=>{S.speed=+e.target.value;save()};
  by('auto').onchange=e=>{
    S.auto=e.target.checked;
    if(S.auto&&waiting()){record();running=inSeries()&&!waiting()}
    status();
  };
  by('step').onclick=()=>{
    if(!inSeries()||waiting())return;
    running=false;ticks=0;advance(next()-S.sec);status();
  };
  ui.onReset=()=>ui.confirm(tr('Se borrarán las lecturas de los dos experimentos.','This will clear the readings from both experiments.'),
    ()=>{S=fresh();selected=0;stage('salt');ui.msg('')});
  const restart=()=>redraw();
  by('ask').addEventListener('close',restart);
  by('backGuide').addEventListener('click',restart);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')restart()});
  ui.onClose=restart;
  ui.beforeChange=fn=>{save();fn()};
  B.ambient('invernadero',ambient.holder,gas.holder,ambient.probe.g,gas.probe.g,lamp.g,tray.g);
  const preparationShot=B.renderer&&window.MetPour?.(B,{ui,tray,gas,tip,lip,salt,vinegar,reaction,
    stands,lamp,axis,dist,bottom,layout,random:rng,caption:kind=>{
      const el=by('caption'),before=el.textContent;
      el.textContent=gestures[kind];
      return ()=>{if(el.textContent===gestures[kind])el.textContent=before};
    }});
  const inPreparation=()=>preparationShot?.busy();
  B.start({views:allViews,layout,tick,framing:inPreparation,moving:()=>inPreparation()||S.phase==='react'});
  running=S.phase==='react';
  status();


  // Cada punto conserva las dos lecturas indicadas por las pantallas, con
  // resolución 0,1 °C. Los ajustes de los dos ensayos nunca comparten filas.
  const ranges=times.map(s=>[s,sig(s/60)+' min']);
  by('limits').innerHTML=[['first',tr('Desde','From'),0],['last',tr('Hasta','To'),END]]
    .map(([id,t,s])=>'<label>'+t+' '+select(id,t,ranges,s)+'</label>').join('');
  function logValue(p,i,r){
    const d=roundT(p.T[i]-r.room);
    return {d,x:p.sec/60,y:d>0?Math.log(d):NaN,dy:d>0?errD/d:NaN,inside:p.sec>=r.first&&p.sec<=r.last};
  }
  function showBook(){
    const r=S.runs[selected]||run(),names=[air,'B · CO₂'];
    for(let i=0;i<2;i++){
      by('exp'+(i+1)).disabled=!S.runs[i];
      by('exp'+(i+1)).setAttribute('aria-pressed',String(i===selected));
    }
    by('status').textContent=trial+' '+(selected+1)+'   ·   T₀ = ('+fmt(r.room,1)+' ± '+fmt(errT,1)+') °C   ·   εT = '+fmt(errT,1)+' °C   ·   '+(r.hot.length+r.cold.length)+' / 72';
    for(const id of ['first','last']){
      by(id).value=r[id];
      for(const o of by(id).options)o.disabled=id==='first'?+o.value>=r.last:+o.value<=r.first;
    }
    // Replicar la evolución en una copia permite dibujar el modelo sin
    // unir lecturas y sin modificar los estados de los sensores reales.
    const model={...r,chambers:r.chambers.map(c=>({...c,temp:r.room,sensor:r.room}))};
    for(let t=0;t<reactionTime;t++)evolve(model,'react',t);
    const series=[];
    for(const [j,phase] of ['hot','cold'].entries()){
      const traces=[[],[]],stop=r[phase].at(-1)?.sec??-1;
      for(let t=0;t<=stop;t++){
        if(t%6===0)traces.forEach((v,i)=>v.push({x:(t+j*END)/60,y:model.chambers[i].sensor}));
        if(t<stop)evolve(model,phase,t);
      }
      for(const [i,name] of names.entries()){
        const title=name+' · '+(j?cool:heat);
        const points=r[phase].map(p=>({x:(p.sec+j*END)/60,y:p.T[i],dy:errT,
          label:title+' · '+clock(p.sec)+' · '+fmt(p.T[i],1)+' °C'}));
        const color=colors[i+2*j];
        series.push({style:'line',points:traces[i],inspect:false,width:1.55,color},
          {name:title,color,points,radius:2.55,square:!!i});
      }
    }
    plot('curves',{x:tr('Tiempo total (min)','Elapsed time (min)'),y:'T (°C)',xmin:0,xmax:50,bands:[{from:0,to:25,color:colors[1]}],refs:[r.room],
      ...(r.hot.length?{}:{ymin:r.room-1,ymax:r.room+10}),series});
    const context=trial+' '+(selected+1)+'    ·    T₀ = '+pm(r.room,errT,'°C');
    const base='invernadero-'+(selected+1);
    MetData.figure('curves',base+'-temperaturas',tr('Calentamiento y enfriamiento','Heating and cooling'),
      [context+'    ·    '+tr('Foco encendido de 0 a 25 min','Lamp on from 0 to 25 min'),
        tr('Los puntos son las lecturas y las líneas muestran el modelo térmico.','Points show readings and lines show the thermal model.')]);
    const rows=[];
    for(let i=0;i<2;i++){
      const values=r.cold.map(p=>logValue(p,i,r)).filter(v=>v.d>0);
      const outside=values.filter(p=>!p.inside),points=values.filter(p=>p.inside);
      const f=fit(points);
      plot(i?'gasFit':'airFit',{x:tr('Enfriamiento (min)','Cooling time (min)'),y:'ln(ΔT/K)',xmin:0,xmax:25,
        series:[
          ...(outside.length?[{color:colors[5],points:outside,name:tr('Fuera del ajuste','Excluded from fit')}]:[]),
          {name:names[i],color:colors[i],points,radius:2.9,square:!!i},
          ...(f?[{color:colors[2+i],style:'line',points:f.line,inspect:false,name:tr('Ajuste','Fit')}]:[])
        ]});
      MetData.figure(i?'gasFit':'airFit',base+(i?'-co2':'-aire'),cool+' · '+names[i],
        [context+'    ·    t = '+sig(r.first/60)+' – '+sig(r.last/60)+' min',MetData.equation(f,'ln(ΔT/K)','t')]);
      rows.push([names[i],points.length,
        f?sig(f.min)+' – '+sig(f.max):'—',f?pm(f.a,f.da):'—',f?pm(f.b,f.db):'—',fmt(f?.r2,5),
        f?pm(-f.a,f.da):'—',r.cold.length-values.length]);
    }
    by('results').innerHTML=table([tr('Matraz','Flask'),'n','t (min)','m (min⁻¹)','b','R²','k (min⁻¹)','ΔT ≤ 0'],rows);
    if(r.cold.length){
      const j=r.cold.findIndex(p=>p.T[0]>r.room&&p.sec>=r.first&&p.sec<=r.last);
      const v=j>=0?logValue(r.cold[j],0,r):null;
      by('examples').textContent=v?air+' · '+sig(v.x)+' min.   ΔT = ('+fmt(r.cold[j].T[0],1)+' − '+fmt(r.room,1)+') K = '+fmt(v.d,1)+' K.   εΔT = '+fmt(errD,3)+' K.   ln(ΔT/K) = '+pm(v.y,v.dy)+'.':
        tr('No hay exceso de temperatura positivo del aire en el intervalo elegido.','No positive excess air temperature within the selected range.');
    }else by('examples').textContent=tr('Al retirar el foco aparecerán aquí los datos de enfriamiento.','Cooling data appear here once the lamp is removed.');
    const heads=['t (min)','T · '+air,'T · B'];
    const line=p=>[sig(p.sec/60),...p.T.map(t=>fmt(t,1))];
    by('hotGrid').innerHTML=table(heads,r.hot.map(line));
    by('coldGrid').innerHTML=table([...heads,'ΔT · '+air,'ln · '+air,'εln · '+air,'ΔT · B','ln · B','εln · B'],
      r.cold.map(p=>[...line(p),...[0,1].flatMap(i=>{
        const v=logValue(p,i,r);
        return [fmt(v.d,1),fmt(v.y,3),fmt(v.dy,3)];
      })]));
  }
  ui.onBook=()=>{selected=S.index;showBook()};
  for(let i=0;i<2;i++)by('exp'+(i+1)).onclick=()=>{selected=i;showBook()};
  for(const id of ['first','last'])by(id).onchange=e=>{S.runs[selected][id]=+e.target.value;showBook();save()};
  by('export').onclick=()=>{
    const rows=[];
    for(const [index,r] of S.runs.entries()){
      for(const phase of ['hot','cold'])for(const p of r[phase]){
        const isCold=phase==='cold';
        const extra=[0,1].flatMap(i=>{
          if(!isCold)return ['','','',''];
          const v=logValue(p,i,r);
          return [v.d,v.y,v.dy,+!!(v.d>0&&v.inside)];
        });
        rows.push([index+1,isCold?cool:heat,p.sec/60,p.sec/60+(isCold?25:0),r.room,errT,...p.T,errT,...extra]);
      }
    }
    csv('invernadero',[trial,tr('Fase','Phase'),'t_min','t_total_min','T0_C','e_T0_C','T_air_C','T_B_C','e_T_C',
      'dT_air_K','ln_air','e_ln_air','fit_air','dT_B_K','ln_B','e_ln_B','fit_B'],rows);
  };
})();
