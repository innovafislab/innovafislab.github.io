/* Irradiación solar. El centro del filamento y la superficie sensible
 * comparten eje. La célula trabaja sobre una carga fija de baja resistencia. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,stats,csv,fit,summary,plot,chart,table,colors,residuals}=MetData;
  const {page,btn,icon,slider,select,eq,syncSlider}=MetUI;
  const angles=[0,15,30,45,60,75,90],F=MetPhoto;
  const notes=tr(
    `<h2>Qué se mide</h2>
      <p>La lámpara representa al Sol. La célula alimenta una resistencia fija y el polímetro mide la tensión en sus extremos. En este intervalo de trabajo la señal es casi proporcional a la potencia recibida.</p>
      <h2>1. Orientación</h2>
      <p>Deja la fuente a 1,000 m. Gira la célula de 0° a 90° en pasos de 15°. Anota cinco lecturas en cada posición. El ángulo α se mide desde la superficie de la célula. La normal forma un ángulo de 90° − α con el haz.</p>`,
    `<h2>Measurement</h2>
      <p>The lamp represents the Sun. The cell drives a fixed load and the multimeter reads the voltage across it. In this range the signal is nearly proportional to the power received.</p>
      <h2>1. Orientation</h2>
      <p>Keep the lamp at 1.000 m. Turn the cell from 0° to 90° in 15° steps. Record five readings at each position. The angle α is measured from the surface. Its normal makes an angle of 90° − α with the beam.</p>`) +
    eq(String.raw`V=V_0\sin\alpha,\quad \varepsilon_x=|\cos\alpha|\,\varepsilon_\alpha`,'V = V₀ sin α')+
    tr(`<p>Usa radianes en la propagación. Pulsa «Ángulos» para ver el rayo axial y la normal.</p>
      <h2>2. Distancia</h2>
      <p>Selecciona «Distancia». La célula vuelve a 90°. Arrastra el foco por el banco o usa el deslizador. Mide desde la superficie sensible hasta el índice del filamento.</p>
      <p>Elige cinco distancias bien repartidas. En cada una guarda cinco tensiones. Cambia la célula por la sonda del fotómetro y anota una lectura en lx y otra en fc. Ambos detectores encajan en el mismo soporte. En «Acercar» elige «Cambio de detector» para ver cómo se intercambian. Con «Omitir» puedes pasar al final del movimiento.</p>`,
      `<p>Use radians in the uncertainty calculation. Select “Angles” to show the axial ray and the normal.</p>
      <h2>2. Distance</h2>
      <p>Choose “Distance”. The cell returns to 90°. Drag the source along the bench or use the slider. Measure from the sensitive surface to the filament index.</p>
      <p>Choose five well-spaced distances. Record five voltages at each. Swap the cell for the light sensor and record one reading in lx and one in fc. Both detectors fit the same mount. Choose “Detector swap” in “Zoom in” to watch, or use “Skip” to go to the end of the move.</p>`)+
    eq(String.raw`V=V_{\mathrm e0}/d^2,\quad \varepsilon_x=2\varepsilon_d/d^3`,'V = Vₑ₀ / d²')+
    tr(`<h2>3. Interpretación</h2><p>En «Datos» compara las gráficas antes y después de linealizar. Revisa las ordenadas en el origen y los residuos. Apaga la lámpara para medir la luz de fondo. En «Escalas» puedes apagar las luces del aula y comprobar cómo cambia la ordenada. Mantén la misma iluminación durante cada serie.</p>
      <p>El fotómetro mide iluminancia. La ficha llama «sc» a la segunda escala. Este aparato usa pie-candelas (fc), como los fotómetros con selector lx/fc. Obtén la conversión ajustando la lectura en lx frente a la lectura en fc.</p>
      <h2>Resolución y límites</h2><p>La escala del banco tiene divisiones de 5 mm y el disco, de 1°. Usa media división. En la posición de 2 V, el polímetro aprecia 1 mV. Gira el selector con la rueda o toca la marca de tensión continua. En «Escalas» puedes accionar los dos instrumentos.</p>
      <p>En el fotómetro, el conmutador izquierdo cambia de escala y el derecho, de unidad y tiempo de respuesta. El ajuste inicial elige la escala más sensible para cada medida. «1» a la izquierda indica que debes subir de escala. Aplica el multiplicador del aparato antes de comparar los valores. HOLD fija la pantalla.</p>
      <p>Para comprobar el cero, tapa el difusor y selecciona la escala de 2000 lx. Retira la tapa antes de medir. Los terminales de salida analógica quedan libres.</p>
      <p class="note">Se simulan una fuente de tamaño finito, luz difusa y pequeñas fluctuaciones. La tensión en circuito abierto de una célula real no suele ser proporcional a la irradiancia. La respuesta en lux depende del espectro de la fuente.</p>
      <p class="note">Arrastra para girar, usa la rueda o dos dedos para acercar la vista y haz doble clic en una pieza para verla de cerca.</p>`,
      `<h2>3. Interpretation</h2><p>In “Data”, compare the plots before and after linearisation. Check intercepts and residuals. Switch off the lamp to measure background light. In “Ranges”, turn the room lights off and see how this affects the intercept. Keep the same lighting throughout each series.</p>
      <p>The meter measures illuminance. The worksheet calls the second scale “sc”. This instrument uses foot-candles (fc), as on a dual lx/fc light meter. Fit lx against fc to estimate the conversion.</p>
      <h2>Resolution and limitations</h2><p>The bench is marked every 5 mm and the disk every 1°. Use half a division. The 2 V range resolves 1 mV. Use the wheel on the dial or tap a DC voltage mark. Both instruments are accessible in “Ranges”.</p>
      <p>The left switch on the light meter sets the range and the right switch sets the unit and response time. The initial setting selects the most sensitive suitable range. A leftmost “1” indicates overload. Apply the multiplier shown before comparing readings. HOLD freezes the display.</p>
      <p>To check for zero, fit the sensor cap and select 2000 lx. Remove the cap before measuring. The analogue output terminals are unused.</p>
      <p class="note">The model includes finite source size, diffuse light and small fluctuations. A real cell's open-circuit voltage is generally not proportional to irradiance. Lux readings depend on the source spectrum.</p>
      <p class="note">Drag to orbit, use wheel or pinch to zoom, and double-click an instrument for a closer look.</p>`);
  const tools=btn('rays',tr('Ángulos','Angles'),'warm')+btn('scaleBtn',tr('Escalas','Ranges'));
  const panel=`<div class="segment">${btn('angles',tr('1. Orientación','1. Orientation'))}${btn('range',tr('2. Distancia','2. Distance'))}</div>
    <div id="angleRow">${slider('alpha','α',0,90,1,90,'°')}</div>
    <div id="distRow" hidden>${slider('dist','d',350,1000,5,1000,' mm')}</div>
    <div class="row even">${btn('on',tr('Lámpara','Lamp'),'warm','lamp')}
      ${select('meter',tr('Detector y escala','Detector and unit'),[['V',tr('Célula · V','Cell · V')],['lx',tr('Sonda · lx','Sensor · lx')],['fc',tr('Sonda · fc','Sensor · fc')]],'V')}</div>
    <div class="row spread"><span id="progress" role="status"></span>${btn('read',tr('Anotar','Record'),'primary','add')}${btn('skip',tr('Omitir','Skip'))}</div>`;
  const reading='<small id="head"></small><div class="meter-val"><b class="big" id="value"></b><span id="unit"></span></div><small id="geom"></small>';
  const book=`<article class="panel"><div class="row"><h3 id="series-title" style="margin-top:0"></h3>
      <div class="segment end">${btn('aData',tr('Orientación','Orientation'))}${btn('dData',tr('Distancia','Distance'))}</div></div>
      <div id="grid"></div><div class="row"><p class="note grow" id="unc"></p>${btn('undo',tr('Deshacer lectura','Undo reading'))}</div></article>
    <div class="book-grid">
      <section class="panel"><h3 id="fitTitle"></h3><div id="mainPlot"></div><div id="fitInfo"></div><div class="small-plot" id="resPlot"></div></section>
      <section class="panel"><h3 id="otherTitle"></h3><div id="directPlot"></div>
        <div id="conversion"><h3>${tr('Escalas del fotómetro','Light meter scales')}</h3><div id="photoPlot"></div><div id="photoInfo"></div></div>
        <p id="cross" class="note"></p>
      </section>
    </div>`;
  const ui=page({name:'Irradiación solar',heading:tr('Irradiación solar','Solar irradiation'),guide:notes,tools,panel,reading,book,
    bookActions:btn('export','CSV','','save'),sheet:'irradiacion-solar',
    views:[['pv',tr('Célula y ángulo','Cell and angle')],['change',tr('Cambio de detector','Detector swap')],['source',tr('Lámpara','Lamp')],['sensor',tr('Sonda','Sensor')],['dmm',tr('Polímetro','Multimeter')],['light',tr('Fotómetro','Light meter')],['ruler',tr('Regla del banco (cm)','Bench scale (cm)')],['top',tr('Desde arriba','Top view')]],
    alt:tr('Banco óptico con lámpara, célula solar, polímetro y fotómetro.','Optical bench with a lamp, photovoltaic cell, multimeter and light meter.')});
  const B=MetBench(ui,{poster:'solar',portraitAt:.97,fov:41,wheels:true,regions:true,spot:true});
  const A=MetInstruments(B);
  const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
    foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw}=B;
  const initial=()=>({mode:'a',alpha:90,dist:1000,unit:'V',power:true,rays:false,room:1,log:[],
    volts:2,range:-1,fc:false,slow:false,held:null,cap:false,zero:0});
  const lighting=[tr('A oscuras','Dark room'),tr('Luz tenue','Dim light'),tr('Aula iluminada','Room lights on')];
  const S=initial(),key='ifl:met:solar:1';
  try{
    const value=JSON.parse(sessionStorage.getItem(key));
    if(value&&['a','d'].includes(value.mode)&&['V','lx','fc'].includes(value.unit)&&value.dist>=350&&value.dist<=1000&&value.alpha>=0&&value.alpha<=90&&Array.isArray(value.log))Object.assign(S,value);
  }catch{}
  if(![0,1,2].includes(S.room))S.room=1;
  if(!F.rangesV.includes(S.volts))S.volts=2;
  if(![-1,0,1,2,3].includes(S.range))S.range=-1;
  const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(S))}catch{}};
  window.addEventListener('pagehide',save);
  const Z=-92,Y=221,X=-500;
  const railMetal=finish(0x303b45,'paint'), enamel=finish(0x275782,'paint');
  function benchRail(){
    const g=group(root,0,0,Z);
    for(const x of [-482,482]){
      box(g,61,17,159,5,railMetal,x,14.7,0);
      for(const s of [-1,1]){
        cyl(g,15,7,m.rubber,x,3.5,s*59,'y',32,16);
        ring(g,14.7,1,m.dark,x,4,s*59);
        foot(g,x,s*59,61,58,.81);
        screw(g,x,23.18,s*59,3.8,'y');
      }
      foot(g,x,0,115,234,.54,'box');
    }
    box(g,1160,24,55,1.3,m.alloy,0,31,0);
    for(const s of [-1,1]){
      box(g,1158,4.6,13,1,m.steel,0,46,s*24.5);
      box(g,1160,3.8,4,.65,m.zinc,0,22,s*28);
      box(g,8,36,64,2.4,m.black,s*582,35,0);
      for(const z of [-17,17])screw(g,s*586,36,z,3.2,s>0?'x':'-x');
    }
    box(g,1160,4.4,32,.8,railMetal,0,44.3,0);
    box(g,1152,1.8,9,.4,m.hole,0,46.6,0);
    box(g,1158,19,1,.2,m.ivory,0,33,28);
    // Dos tramos de escala. La graduación no se estira al mover el foco.
    for(const j of [0,1]){
      label(g,550,18,-275+550*j,33,28.57,'z',(x,w,h)=>{
        x.fillStyle='#efece2';x.fillRect(0,0,w,h);
        if(!j)text(x,'cm',11,12,6);
        for(let i=0;i<=110;i++){
          const d=j*550+i*5-50;if(d<0||d>1040)continue;
          x.fillStyle=d%100===0?'#a5271a':'#27302d';
          x.fillRect(i*5-.31,0,.62,d%20===0?8:d%10===0?6:4.1);
          if(d%20===0)text(x,String(d/10),i*5,12.7,6.83,x.fillStyle,700);
        }
      },4,true);
    }
    foot(g,0,0,1530,181,.24,'box');
    return batch(g);
  }
  const rail=benchRail();
  // Portaobjetos para vástagos de 16 mm. La profundidad y el tope son
  // iguales en el carro de medida y en las dos bases de descanso.
  function socket(g){
    turn(g,[[.004,69.91],[11.3,69.91],[12,70.56],[12,94.5],[12.68,95.18],
      [12.68,98.8],[11.95,99.5],[8.65,99.5],[8.13,98.92],[8.13,71.5],[.004,71.5],[.004,69.91]],m.steel,0,0,0,48);
    ring(g,12,.58,m.black,0,93.62,0);
    ring(g,11.98,.44,m.zinc,0,72.4,0);
    // El tornillo de apriete se retira 0,2 mm antes de sacar el vástago.
    const block=live(group(g,0,84,0));
    cyl(block,2.38,11.37,m.steel,0,0,13.69,'z',24);
    knob(block,6.42,9.52,m.black,0,0,15.24,'z',17);
    box(block,1.04,4,.34,.15,m.ivory,0,2.51,24.78);
    batch(block);
    g.release=t=>{block.rotation.z=t*pi/2;block.position.z=t*.2};
  }
  function stem(g,r,top){
    turn(g,[[.001,71.5],[r-.5,71.5],[r,72],[r,top-.24],[r-.23,top],[.001,top],[.001,71.5]],m.steel,0,0,0,42);
  }
  function rider(removable=false){
    const g=group();
    box(g,74,14,78,2.8,enamel,0,55.2,0);
    for(const s of [-1,1]){
      box(g,74,9,7,1.4,enamel,0,46.5,s*35.5);
      for(const i of [-1,1])screw(g,i*27,62.2,s*25,2.6,'y');
    }
    cyl(g,5,25,m.steel,18,51,43,'z');
    knob(g,10.8,15,m.black,18,51,53,'z');
    // Indicador en voladizo. Su punta alcanza las divisiones sin
    // ocultar los números de la regla cuando se consulta de frente.
    const tip=new T.Shape();
    tip.moveTo(-3.4,47);tip.lineTo(-3.4,40.48);tip.lineTo(0,35.9);
    tip.lineTo(3.4,40.48);tip.lineTo(3.4,47);tip.closePath();
    mesh(g,new T.ExtrudeGeometry(tip,{depth:.91,bevelSize:.28,bevelThickness:.14,
      bevelSegments:1}),m.steel,0,0,38.98);
    box(g,.78,9.23,.33,.13,m.red,0,41.42,40.15);
    cyl(g,18,8,m.black,0,66,0);
    if(removable)socket(g);
    else{
      cyl(g,12,31,m.steel,0,84,0);
      cyl(g,12.7,3,m.zinc,0,96,0);
      screw(g,0,84,12,2.4);
    }
    return batch(g);
  }
  const fixed=rider(true);fixed.position.set(X,0,Z);
  const basePaint=finish(0x364250,'paint');
  function stand(x,z){
    const g=group(root,x,0,z);
    cyl(g,61,18,basePaint,0,11,0,'y',56,70);
    ring(g,63,2.4,m.rubber,0,2.4,0,'y',56);
    foot(g,0,0,226,226,.64);
    cyl(g,18,15,basePaint,0,26,0);
    cyl(g,8.5,39.6,m.steel,0,50.2,0);
    ring(g,10.7,.84,m.zinc,0,33.55,0);
    socket(g);return batch(g);
  }
  const holder=stand(-460,157),cradle=stand(-423,-299);
  // El balance de blancos y la exposición de la escena se adaptan
  // al aula. La luz del foco permanece cálida, centrada en el carril.
  const roomLevels=studio.bench.material.uniforms;
  const paper=roomLevels.paper.value.clone(),day=roomLevels.lightMode.value;
  const materialLevels=new Map();
  let lightingKey;
  function illuminate(x){
    const value=S.room+'-'+S.power;
    const dark=S.room===0,dim=S.room===1;
    const fill=dark?(S.power?.042:.112):dim?(S.power?.734:1):1.31;
    B.lamp(V(x,Y,Z),S.power?(dark?5.12:dim?2.36:.94):0,dark?.38:.39,1-fill);
    if(lightingKey===value)return;
    lightingKey=value;
    roomLevels.paper.value.copy(paper).multiplyScalar(dark?(S.power?.284:.39):dim?(S.power?.93:1):1.052);
    roomLevels.lightMode.value=day*(dark?.21:dim?.93:1.04);
    studio.lights.color.value.setHex(dark?0xffbb71:0xffcb82);
    root.traverse(o=>{
      const a=o.material;
      if(!a||o.userData.noFit||a.transparent&&!a.map)return;
      if(a.isMeshStandardMaterial){
        if(!materialLevels.has(a))materialLevels.set(a,a.envMapIntensity);
        a.envMapIntensity=materialLevels.get(a)*fill;
      }else if(a.isMeshBasicMaterial&&a.map&&a.blending===T.NormalBlending){
        if(!materialLevels.has(a))materialLevels.set(a,a.color.clone());
        a.color.copy(materialLevels.get(a)).multiplyScalar(dark?.149:dim?.94:1);
      }
    });
  }
  function source(){
    const g=rider();
    cyl(g,8,69,m.steel,0,131,0);
    cyl(g,13.2,12,m.zinc,0,162,0);
    const coat=finish(0x252a30,'paint'),black=finish(0x161b22,'paint');
    // La caja y el diafragma se abren hacia la izquierda. El borde frontal
    // queda a unos 54 mm del filamento y no define el origen de d.
    // Chapa ventilada de 1,4 mm. Las ranuras dejan ver el deflector
    // interior sin que el filamento deslumbre por los laterales.
    box(g,38,111,113,4.7,coat,87,Y,0);
    const vent=(left,right,lo,hi,x0,y0,step,length)=>{
      const s=new T.Shape(),r=1.56;
      s.moveTo(left+r,lo);s.lineTo(right-r,lo);s.quadraticCurveTo(right,lo,right,lo+r);
      s.lineTo(right,hi-r);s.quadraticCurveTo(right,hi,right-r,hi);
      s.lineTo(left+r,hi);s.quadraticCurveTo(left,hi,left,hi-r);
      s.lineTo(left,lo+r);s.quadraticCurveTo(left,lo,left+r,lo);
      for(let j=0;j<13;j++){
        const a=x0+step*j,b=length*.5-1.82,h=new T.Path();
        h.absarc(a,y0-b,1.82,pi,2*pi,false);
        h.absarc(a,y0+b,1.82,0,pi,false);h.closePath();
        s.holes.push(h);
      }
      return new T.ExtrudeGeometry(s,{depth:1.04,curveSegments:2,bevelSegments:1,bevelThickness:.19,bevelSize:.18});
    };
    const screen=texture(128,128,(x,w,h)=>{
      const glow=x.createRadialGradient(w*.354,h*.463,3,w*.354,h*.467,w*.62);
      for(const [k,c] of [[0,'#fff6d8'],[.23,'#f1cb9a'],[.47,'#c18450'],[.72,'#783e23'],[.91,'#341d12'],[1,'#180d09']])glow.addColorStop(k,c);
      x.fillStyle=glow;x.fillRect(0,0,w,h);
    });
    const shroud=mat(0x131519,.64,.06,{emissive:0xff984a,emissiveMap:screen});
    const side=vent(-41.3,71.5,-54.62,54.6,-18,17,6.6,43);
    for(const z of [-1,1]){
      mesh(g,side,coat,0,Y,z>0?55.63:-56.67);
      const liner=box(g,104,97,.92,0,shroud,17,Y,50.4*z);
      if(z<0)liner.rotation.x=pi;
      for(const x of [-30,57])box(g,6,104,5,.5,black,x,Y,53.35*z,1);
    }
    const lid=vent(-42.82,72.82,-55.14,55.14,-23,0,7,73);
    mesh(g,lid,coat,0,Y+55.02,0).rotation.x=-pi/2;
    box(g,104,97,.92,0,shroud,17,Y+50.4,0).rotation.x=-pi/2;
    for(const z of [-1,1])box(g,110,4.4,6,.45,black,16,Y+53,51.25*z,1);
    box(g,116,6.1,112,2.1,coat,15,Y-53.2,0);
    for(const x of [-32,96])for(const y of [-46,46])for(const s of [-1,1])
      screw(g,x,Y+y,(x>80?56.51:56.86)*s,2.6,s>0?'z':'-z');
    // Frontal calado y tornillos de la caja. La boca no se tapa con un
    // disco opaco, ni queda una rendija entre el reflector y el objetivo.
    const bezel=new T.Shape(),aperture=new T.Path();
    bezel.moveTo(-50.8,-54.4);bezel.lineTo(50.8,-54.4);
    bezel.quadraticCurveTo(55, -54.4,55,-50.2);bezel.lineTo(55,50.2);
    bezel.quadraticCurveTo(55,54.4,50.8,54.4);bezel.lineTo(-50.8,54.4);
    bezel.quadraticCurveTo(-55,54.4,-55,50.2);bezel.lineTo(-55,-50.2);
    bezel.quadraticCurveTo(-55,-54.4,-50.8,-54.4);
    aperture.absarc(0,0,48.65,0,2*pi,true);bezel.holes.push(aperture);
    mesh(g,new T.ExtrudeGeometry(bezel,{depth:3.85,curveSegments:19,bevelSegments:1,
      bevelSize:.52,bevelThickness:.6}),black,-44.3,Y,0).rotation.y=pi/2;
    for(const s of [-1,1])for(const j of [-1,1])screw(g,-44.88,Y+45*s,45*j,2.59,'-x');
    box(g,77,8,72,2,railMetal,0,Y-59,0);
    // Reflector parabólico, portalámparas cerámico y filamento de tungsteno.
    const reflector=turn(g,[[6,-24],[13,-22],[23,-17],[33,-8],[40,4],[45,22],[46,39],[46.5,42]],m.chrome,0,Y,0,64);
    reflector.rotation.z=pi/2;
    const mirrored=m.chrome.clone();mirrored.side=T.DoubleSide;mirrored.roughness=.21;reflector.material=mirrored;
    cyl(g,50,24,black,-41,Y,0,'x',56,50,true);
    ring(g,47.73,1.84,m.chrome,-42,Y,0,'x',60);
    for(const d of [-53,-47,-42])ring(g,49.2,1.8,m.black,d,Y,0,'x',60);
    cyl(g,12,22,m.ivory,17,Y,0,'x',32);
    const bulbMat=mat(0xeae6d2,.2,0,{transparent:true,opacity:.37,depthWrite:false,emissive:0xffb255,emissiveIntensity:0});
    const bulb=ball(g,16,bulbMat,0,Y,0,36);bulb.scale.x=1.28;bulb.renderOrder=5;
    const hot=mat(0x9b7a56,.48,.62,{emissive:0xffd796});
    const fil=[];
    for(let i=0;i<=150;i++){const a=i*.78;fil.push(V(Math.cos(a)*1.5,Y-8+16*i/150,Math.sin(a)*1.5))}
    B.tube(g,fil,.39,hot,160,6);
    for(const s of [-1,1])B.tube(g,[[12,Y+s*4,0],[6,Y+s*4,0],[3,Y+s*8,0],fil[s<0?0:fil.length-1]],.5,m.steel,12,6);
    const glass=mesh(g,new T.CircleGeometry(48.62,64),studio.glass({a0:.04,a1:.47,spec:.45}),-52,Y,0);
    glass.rotation.y=-pi/2;glass.renderOrder=8;
    const haloTex=texture(256,256,(x)=>{
      const r=x.createRadialGradient(128,128,3,128,128,128);
      r.addColorStop(0,'rgba(255,250,214,1)');r.addColorStop(.31,'rgba(255,202,105,.79)');r.addColorStop(.61,'rgba(255,195,86,.23)');r.addColorStop(1,'rgba(254,165,79,0)');
      x.fillStyle=r;x.fillRect(0,0,256,256);
    });
    const lit=plane(g,159,159,flat(0xffffff,{map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),-54,Y,0,'-x');
    lit.userData.noFit=true;lit.renderOrder=10;
    const glint=flat(0xffcd6c);
    const line=live(ring(g,46.94,1.11,glint,-53.83,Y,0,'x',64));
    const sw=live(group(g,75,Y-30,58.4));
    box(g,22,17,2,1,black,75,Y-30,57.5);
    const indicator=mat(0x9b1310,.31,.05,{emissive:0xff230a});
    box(sw,17,13,4,1,indicator,0,0,1.32);
    label(sw,16,12,0,0,3.41,'z',x=>{text(x,'I   O',8,6,5,'#fff')},10);
    label(g,78,17,4,Y-32,57.13,'z',(x,w,h)=>{
      x.fillStyle='#353b42';x.fillRect(0,0,w,h);
      text(x,'HALOGEN   230 V ~   60 W',w/2,5.5,4.2,'#edeae0');
      text(x,'50 / 60 Hz    •    IP20',w/2,12,3.65,'#d4d7d4');
    },7,true);
    cyl(g,7.23,4.41,m.rubber,107.57,Y-27,-24,'x');
    cyl(g,3.83,16.7,m.rubber,116.97,Y-27,-24,'x',22,4.21);
    for(let j=0;j<5;j++)cyl(g,6-j*.42,2.25,m.black,110.72+j*3.13,Y-27,-24,'x',20);
    batch(g);
    const lead=wire(m.cord,2.88,142),port=B.port(259,-415,2.88);
    const entry=port.entry(-1,-.05);
    let lastDist;
    function set(){
      const x=X+S.dist;
      g.position.set(x,0,Z);
      if(S.dist!==lastDist){
        const q=world(g,124.91,Y-27,-24);
        lead.slack(1250,t=>{
          const u=x+121-t;
          return [q,q.clone().add(V(16,-1,-1)),q.clone().add(V(33,-17,-9)),
            V(x+160,105,-160),V(x+156,28,-205),V(x+139,7.6,-228),
            V(x+119,3,-236),V(x+91,3,-242),V(u+63,3,-264),V(u+9,3,-299),
            V(u+12,3,-350),V(u+73,3,-393),V((u+258)/2,3,-422),
            V(166,3,-425),V(191,3.4,-421),V(213,14,-418),...entry];
        },102,835);
        lastDist=S.dist;
      }
      lit.visible=line.visible=S.power;sw.rotation.y=S.power?.19:-.19;
      indicator.emissiveIntensity=S.power?.51:0;shroud.emissiveIntensity=S.power?.56:0;
      hot.emissiveIntensity=S.power?6:0;bulbMat.emissiveIntensity=S.power?2.45:0;
      illuminate(x);
    }
    return {g,sw,set,lead};
  }
  const lamp=source();
  function cell(){
    const g=group(),rotor=live(group(g,0,0,0));
    const ink=finish(0x20303f,'paint');
    stem(g,8.01,118.3);
    cyl(g,17.9,7,m.zinc,0,115,0);
    cyl(g,85,5.6,railMetal,0,121,0,'y',82);
    ring(g,83.5,1.42,m.steel,0,123,0,'y',82);
    // Cero a la derecha del disco, 90° hacia el frente del banco.
    const disk=label(g,164,164,0,124.01,0,'y',(x,w,h)=>{
      x.translate(w/2,h/2);x.fillStyle='#e5e3d6';x.beginPath();x.arc(0,0,82,0,pi*2);x.fill();
      x.lineWidth=.42;x.strokeStyle='#455260';
      for(const r of [45,80]){x.beginPath();x.arc(0,0,r,0,pi*2);x.stroke()}
      for(let i=0;i<360;i++){
        x.save();x.rotate(i*rad);
        const j=i%180;
        x.fillStyle='#152a3a';x.fillRect(i%10===0?68:i%5===0?72:75,-.26,i%10===0?12:i%5===0?8:5,.52);
        if(i%10===0){
          x.translate(61.5,0);x.rotate(-i*rad);text(x,String(Math.min(j,180-j)),0,0,5.4,i%90===0?'#ab2f17':'#1f3042',700);
        }
        x.restore();
      }
      text(x,'α',0,34,11,'#303a3e',600);
    },7);
    disk.material.alphaTest=.4;disk.material.depthWrite=true;disk.material.transparent=false;
    cyl(g,11.73,6.6,m.steel,0,124.45,0);
    ring(g,15,.74,m.black,0,124.28,0);
    cyl(rotor,17,7,ink,0,128.2,0);
    box(rotor,73,2.8,5.8,1,ink,-39,126.1,0);
    box(rotor,20,1,1,.4,m.red,-69,127.85,0);
    cyl(rotor,9,47,m.steel,0,153.6,0);
    cyl(rotor,13,14,ink,0,169,0);
    knob(rotor,7.1,9.5,m.black,0,161,9,'z');
    box(rotor,110,99,10,3.6,m.alloy,0,Y,-5.7);
    box(rotor,104,93,4,1.3,ink,0,Y,-2.14);
    box(rotor,84,59,15,4,ink,0,Y,-17);
    const cells=texture(896,790,(x,w,h)=>{
      const rnd=studio.random(38),c=['#0f223c','#0b1c34','#112542','#142f4d','#0d2548','#0f203a'];
      x.fillStyle='#e5e5dc';x.fillRect(0,0,w,h);
      for(let j=0;j<6;j++){
        const a=j*h/6;
        x.save();x.translate(0,a);
        x.fillStyle=c[j];x.fillRect(2,2,w-4,h/6-4);
        for(let i=0;i<620;i++){
          const ox=4+rnd()*(w-8),oy=3+rnd()*(h/6-6);
          x.fillStyle='rgba(86,144,211,'+(rnd()*.18)+')';
          x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+rnd()*27,oy-rnd()*19);x.lineTo(ox+rnd()*32,oy+rnd()*11);x.fill();
        }
        x.fillStyle='#b8c5c6';for(let i=12;i<w-10;i+=17)x.fillRect(i,2,1.07,h/6-4);
        for(const y of [31,98])x.fillRect(2,y,w-4,2.1);
        x.restore();
      }
      for(const i of [184,711]){
        x.fillStyle='#d2d3cd';x.fillRect(i,0,6,h);
        x.fillStyle='#898e98';x.fillRect(i+6,0,2,h);
      }
    });
    const pv=mat(0xffffff,.24,.14,{map:cells,envMapIntensity:.35,emissiveMap:cells,emissive:0xffffff});
    // El reflejo se desplaza por el cristal al girar el disco. En
    // el modo ligero se interpola la luz dentro de cada cara.
    mesh(rotor,new T.PlaneGeometry(99,88,12,10),pv,0,Y,0,false);
    const top=mesh(rotor,new T.PlaneGeometry(100,89,16,14),
      studio.glass({a0:.018,a1:.24,spec:.78}),0,Y,.64,false);
    top.renderOrder=7;
    const sockets=group(rotor,0,Y,-24.3);sockets.rotation.y=pi;
    const pos=A.post(sockets,-23,0,0,m.red),neg=A.post(sockets,23,0,0,m.black);
    label(sockets,78,51,0,0,.33,'z',(x,w)=>{
      text(x,'+',16,11,7,'#eee');text(x,'−',62,11,7,'#fff');
      text(x,'PV   ·   R = 22 Ω',w/2,42.5,4.7,'#e1e4ea');
    },6);
    for(const i of [-1,1])for(const j of [-1,1])screw(rotor,i*51.5,Y+j*46,-10.67,1.74,'-z');
    batch(rotor);batch(g);return {g,rotor,pv,neg,pos,disk};
  }
  const pv=cell();
  function photo(){
    const g=group();
    // Sonda independiente de 85 × 55 × 12 mm. La horquilla apoya en
    // las dos esquinas y deja libre la salida inferior del cable.
    stem(g,8.01,154.5);
    cyl(g,10.45,12,railMetal,0,150,0);
    box(g,9.7,14,42,1.9,m.zinc,0,156,0);
    knob(g,5.51,6.35,m.black,9.38,149,0,'x',15);
    for(const s of [-1,1]){
      const arm=group(g,0,0,16.3*s);
      box(arm,30.1,5.34,12,1.17,m.zinc,-10.51,160.19,0);
      box(arm,17.2,1.85,11,.77,m.rubber,-16.1,163.13,0);
      box(arm,3.8,12,11,1.12,m.zinc,-24.3,166.32,0);
      box(arm,1.58,8,10,.63,m.rubber,-22.29,168.5,0);
      box(arm,11,10.43,11,1,m.zinc,-2.62,166.8,0);
      box(arm,1.71,7.7,10,.59,m.rubber,-9,168.12,0);
      screw(arm,2.86,166.97,0,2.89,'x');
    }
    const ap=19.5*.367,head=group(g,-1.23-ap,0,0),baseY=164,mid=baseY+42.5;
    const inset=finish(0x25282b,'rubber');
    box(head,11.38,85,55,5.45,m.black,-7.72,mid,0,4);
    box(head,6.31,84.8,54.89,3.08,m.dark,-4.76,mid,0,3);
    box(head,4.52,83.82,53.42,2.2,inset,-3.69,mid,0,3);
    cyl(head,24,3.87,m.dark,.351,Y,0,'x',64);
    cyl(head,21.01,2.59,m.ivory,1.34,Y,0,'x',52);
    ring(head,21.62,2.06,m.black,2,Y,0,'x',64);
    const dome=ball(head,19.5,mat(0xecefe2,.38,.01,{emissive:0xffe6bc}),1.23,Y,0,48);
    dome.scale.x=.367;
    // Clase de difusor y zona de sujeción estriada del cabezal.
    const grip=group(head,0,181,0);
    cyl(grip,11.54,.51,m.hole,-1.368,0,0,'x',42);
    for(let i=-5;i<=5;i++)
      box(grip,.8,1.31,2*Math.sqrt(11.34**2-4.39*i*i),.37,m.dark,-.829,i*2.08,0);
    for(const j of [173,239])for(const s of [-1,1])screw(head,-13.4,j,s*18.6,1.97,'-x');
    const boot=group(head,-7.38,baseY,0);
    cyl(boot,4.2,3,m.black,0,-.96,0);
    cyl(boot,3.64,14,m.rubber,0,-8,0,'y',22,2.52);
    for(let j=0;j<4;j++)cyl(boot,4.12-j*.38,1.68,m.dark,0,-3.62-j*2.91,0,'y',20);
    const cap=group();
    turn(cap,[[24.48,0],[25.75,0],[26.09,.6],[26.09,10.76],[25,12.41],[23,12.77],
      [.001,12.77],[.001,11.34],[22.08,11.34],[24.48,10.11],[24.48,0]],m.black,0,0,0,60);
    ring(cap,25.9,.51,m.dark,0,8.73,0,'y',60);
    ring(cap,23.18,.36,inset,0,12.61,0,'y',60);
    cyl(cap,18.75,.41,m.dark,0,12.74,0,'y',56);
    const blot=foot(root,-88,209,84,84,.57,'ring');
    batch(cap);batch(g);
    function cover(on){
      if(on){
        g.add(cap);cap.position.set(-9.78,Y,0);cap.rotation.z=-pi/2;
      }else{
        root.add(cap);cap.position.set(-88,0,209);cap.rotation.z=0;
      }
      blot.visible=!on;
    }
    // El vértice del difusor coincide con el plano de lectura de la
    // célula. Al intercambiarlos la distancia al filamento es la misma.
    return {g,dome,cap,cover,head,out:(d=0)=>world(boot,0,-14.68-d,0)};
  }
  const light=photo();
  function lightMeter(){
    const g=group(),b=A.tiltStand(g,70,163,30,0,5,false);
    const paint=finish(0x075641,'paint'),edge=finish(0x114835),lip=finish(0x196757);
    box(b,70,163,29,4.7,edge,0,0,-.5);
    box(b,70.44,162.6,7.37,3.54,paint,0,0,9.95);
    box(b,68.77,159.75,7.51,2.52,paint,0,0,11.245);
    for(let j=0;j<6;j++)box(b,65,1.43,1.48,.63,edge,0,60.9-2.27*j,15.46);
    box(b,66.3,31.8,4,1.93,lip,0,24.3,15.97);
    box(b,62,27.28,3,1.38,edge,0,24.3,16.85);
    box(b,57.5,23.87,1.82,.83,m.black,0,24.3,17.76);
    const screen=A.display(b,54.1,20.54,0,24.3,18.75);
    const positions=[-11.49,-18.54,-25.59,-32.64];
    label(b,66,156,0,0,15.07,'z',(x,w,h)=>{
      const f='#ebefea',y='#ffca4c';
      text(x,'DIGITAL LIGHT METER',w/2,8.5,4.05,f,710);
      text(x,'DATA',17.2,74.9,3.03,f,710,'left');text(x,'HOLD',17.2,78.35,3.03,f,710,'left');
      text(x,'OFF',12.22,82.33,2.91,f,720);
      x.strokeStyle=f;x.lineWidth=.39;x.strokeRect(17.59,83.5,23.92,31.2);
      x.fillStyle=y;x.fillRect(17.59,83.5,11.96,6.18);
      x.fillStyle=f;x.fillRect(29.55,83.5,11.96,6.18);
      text(x,'Lux',23.52,86.49,3.28,'#112723');text(x,'Fc',35.5,86.49,3.28,'#112723');
      const labels=['2000','20000','50000'],fc=['200','2000','5000'];
      for(let j=0;j<3;j++){
        const py=78+positions[j+1]*-1;
        text(x,labels[j],23.46,py-.76,3.18,y,660);
        text(x,fc[j],35.5,py-.76,3.16,f,680);
        text(x,['× 1','× 10','× 100'][j],23.46,py+2.32,2.31,y);
        text(x,['× 1','× 1','× 10'][j],35.5,py+2.32,2.31,f);
      }
      for(let j=0;j<4;j++)text(x,j%2?'Slow':'Fast',42.43,78-positions[j],2.96,j<2?y:f,700,'left');
      text(x,'ANALOG OUTPUT',43.52,119.7,3.04,f);
      text(x,'ZERO',13,136.24,3.5,f);text(x,'ADJUST',13,140.15,3.37,f);
      text(x,'0.1 mV / digit',44.3,137.53,3.28,f);text(x,'MAX.   200 mV',44.3,141.41,2.69,f);
      text(x,'LUX   /   Fc',w/2,150,3.84,f);
    },10);
    const selectButtons=[];
    for(const s of [-1,1]){
      const x=s>0?24.67:-21.44;
      const slot=live(group(b,x,0,0));
      box(slot,9.72,31.51,1.52,.68,m.hole,0,-22.01,15.71);
      const thumb=live(group(slot,0,-18.54,16.39));
      box(thumb,8.71,9.99,4.57,1.17,m.black,0,0,1.77);
      for(let i=-1;i<=1;i++)box(thumb,8.38,.75,.93,.33,m.dark,0,i*2.53,4.11);
      box(thumb,7.84,.56,.45,.16,m.ivory,0,0,4.51);
      batch(thumb);selectButtons.push(thumb);
    }
    const hold=live(group(b,-21.44,1.28,15.35));
    box(hold,10.43,6.7,1.34,.66,m.hole);
    const latch=live(group(hold,-2.31,0,1.77));
    box(latch,5.63,5.92,4.2,1.41,m.black);
    box(latch,1.04,4.8,.57,.23,m.ivory,0,0,2.12);
    A.socket(b,20,-51,15,m.red);A.socket(b,1.5,-51,15,m.black);
    cyl(b,4.25,1.56,m.black,-19.94,-51,15.5,'z');
    const zero=live(group(b,-19.94,-51,16.3));
    cyl(zero,2.87,.88,m.zinc,0,0,.37,'z',24);box(zero,4.84,.76,.26,.1,m.hole,0,0,.815);
    cyl(b,5.99,4.74,m.black,-12,82.38,0,'y',22);
    cyl(b,2.76,11.07,m.rubber,-12,88.36,0,'y',22,4.84);
    for(let i=0;i<3;i++)cyl(b,4.89-i*.74,1.42,m.black,-12,85.53+i*3.1,0,'y',22);
    batch(g);
    return {g,b,screen,hold,latch,zero,positions,range:selectButtons[0],unit:selectButtons[1],
      out:(d=0)=>world(b,-12,93.6+d,0)};
  }
  const lm=lightMeter(),dmm=A.dmm('2V',19);
  const cords=[wire(m.lead,1.99,124),wire(m.cord,1.99,124),wire(m.cord,1.73,120)];
  function optics() {
    // El disco y la normal comparten el eje real de la célula. La flecha
    // tiene un extremo fijo en ella y otro en la boca móvil del foco.
    const g=group(root,X,Y,Z);g.userData.noFit=g.userData.noPick=true;
    const axis=group(g),cell=group(g);
    const beam=flat(0xffaf21,{transparent:true,opacity:.93}),norm=flat(0x0065a3);
    const sector=new T.RingGeometry(65,85,58,1,0,pi/2);
    const arc=mesh(g,sector,flat(0xf89115,{side:T.DoubleSide,transparent:true,opacity:.62}));
    arc.rotation.x=-pi/2;
    const vertices=sector.attributes.position.setUsage(T.DynamicDrawUsage);
    function seg(frame,a,b,material,r=1.6){
      const o=B.tube(frame,[a,b],r,material,2,7);o.renderOrder=10;return o;
    }
    const ray=seg(axis,V(1,0,0),V(),beam);
    ray.position.x=1;
    for(const s of [-1,1])seg(axis,V(113,0,0),V(129,0,s*6),beam);
    for(let j=0;j<11;j++)seg(cell,V(0,0,18*j),V(0,0,18*j+9),norm,1.25);
    seg(cell,V(),V(137,0,0),norm,1.14);
    let last=-1;
    function draw(){
      g.visible=!trading&&S.rays&&S.unit==='V';if(!g.visible)return;
      axis.visible=S.power;ray.scale.x=S.dist-55;
      if(last===S.alpha)return;
      last=S.alpha;
      const a=S.alpha*rad;
      cell.rotation.y=a;arc.visible=a>0;
      for(let j=0;j<=58;j++){
        const angle=j/58*a,c=Math.cos(angle),s=Math.sin(angle);
        vertices.setXYZ(j,65*c,65*s,0);vertices.setXYZ(59+j,85*c,85*s,0);
      }
      vertices.needsUpdate=true;
      sector.boundingBox=sector.boundingSphere=null;
    }
    return {draw};
  }
  const rays=optics();
  function layout(tall){
    dmm.g.position.set(tall?-246:-229,0,tall?138:177);
    lm.g.position.set(tall?141:144,0,tall?143:168);
    lm.g.rotation.y=tall?-.38:-.11;dmm.g.rotation.y=tall?-.29:.14;
    arrange();
  }
  const ramp=(x,start,end)=>{
    const t=Math.max(0,Math.min(1,(x-start)/(end-start)));
    return t*t*(3-2*t);
  };
  // Coordenada del cambio manual. Primero se retira la célula hacia el
  // soporte delantero y después se inserta la sonda desde el trasero.
  // El recorrido inverso devuelve cada detector a su posición inicial.
  function dock(t){
    const pvStep=Math.min(1,2*t),probeStep=Math.min(1,2-2*t);
    const pvFree=ramp(pvStep,0,.12),pvLock=ramp(pvStep,.88,1);
    const headFree=ramp(probeStep,0,.12),headLock=ramp(probeStep,.88,1);
    fixed.release(pvFree*headFree);holder.release(1-pvLock);cradle.release(1-headLock);
    function carry(g,base,u,yaw,rise){
      const offset=ramp(u,.3,.7);
      const lift=rise*(ramp(u,.12,.3)-ramp(u,.7,.88))+14*Math.sin(pi*offset);
      g.position.lerpVectors(fixed.position,base.position,offset);
      g.position.y=lift;
      g.rotation.y=yaw*offset;
      return offset;
    }
    const a=carry(pv.g,holder,pvStep,-pi/2,52);
    const b=carry(light.g,cradle,probeStep,-2.36,54);
    pv.rotor.rotation.y=S.alpha*rad;
    pv.pv.emissiveIntensity=S.power?.091*Math.sin(S.alpha*rad)*(1-a):0;
    light.dome.material.emissiveIntensity=S.power&&!S.cap?.053*(1-b):0;
    leads(a,b);
  }
  let trading=null;
  function arrange(){
    const shift=lamp.g.position.x!==X+S.dist;
    light.cover(S.cap);
    by('rays').disabled=!!trading||S.unit!=='V';by('rays').hidden=!B.renderer;
    rays.draw();lamp.set();dock(trading?.t??(S.unit==='V'?0:1));redraw(true);
    if(shift&&['ruler','source'].includes(B.view()))B.focus(B.view(),true);
  }
  let lastCable='',lastHead='';
  function leads(cell,probe){
    const tall=B.tall(),lift=pv.g.position.y,rise=light.g.position.y;
    const v=[tall,cell,S.alpha,lift].join('-'),photo=[tall,probe,rise].join('-');
    if(v!==lastCable)for(let i=0;i<2;i++){
      const get=i?pv.neg:pv.pos,plug=i?dmm.black:dmm.red;
      const a=get(),b=plug(),c=plug(19),j=1-i,u=cell;
      cords[i].slack(i?1150:1390,t=>[
        a,get(20),get(44).add(V(-6-13*u,-18,-8*j)),
        V(-639-22*j-12*u,119+lift*.28+11*u,-117-45*j+135*u),
        V(-662-38*j,22,-52-48*j+116*u),V(-652-43*j,2.4,64+83*u),
        V(-623-29*j,2.4,181+49*j+22*u),
        V(-512-25*j,2.4,276+34*j+t),V(-413-12*j,2.4,309+43*j+t),
        V(b.x-65,2.4,321+41*j+t),V(b.x+(tall?-9:9)+17*j,3,b.z+56+36*j),c,b
      ],-60,230);
    }
    lastCable=v;
    if(lastHead===photo)return;
    const a=light.out(),b=lm.out(),u=probe,h=4*u*(1-u),angle=light.g.rotation.y;
    cords[2].slack(1190,t=>[
      a,light.out(17),V(a.x-29*Math.cos(angle),114+rise,a.z+21*Math.sin(angle)-27*(1-u)),
      V(-527+163*u,92+rise*.85,-174-97*u-35*h),
      V(-451+83*u,43+rise*.66,-205-14*u-26*h),
      V(-339,7.3,-199),V(-312,2.5,-175),
      V(-282,2.4,-126+t*.48),V(-243,2.4,-72+t),
      V(-184,2.4,-56+t),V(-91,2.4,-75+t),V(-58,2.4,-125+t*.41),
      V(-27,2.4,-163),V(56,2.4,-159),
      V(103,2.4,-76),lm.out(65).add(V(-25,-8,-2)),lm.out(26),b
    ],-55,157);
    lastHead=photo;
  }
  // Solo se piden muestras nuevas cuando cambia el flujo o el alumno
  // anota una lectura. En reposo no se anima el visor ni el resto del banco.
  let voltage,illuminance,signal,goal,setting,after=0;
  const waiting=()=>!!after;
  function sample(lux){
    const changed=lux!==goal||setting!==S.slow;
    if(!changed)return;
    const init=goal==null;
    goal=lux;setting=S.slow;
    clearTimeout(after);after=0;
    if(init||!S.range||signal===goal){
      signal=goal;return;
    }
    // Muestreo de 0,4 s. El modo rápido responde en la primera lectura.
    // El lento se estabiliza en la primera muestra posterior a 1 s.
    const start=signal,total=S.slow?3:1;
    let step=0;
    function next(){
      step++;
      signal=step===total?goal:goal+(start-goal)*Math.exp(-2.3*step*.4);
      after=step<total?setTimeout(next,400):0;
      showLight();present();status();
    }
    after=setTimeout(next,400);
  }
  function showLight(){
    const v=signal*(1+MetData.gaussian()*.0026);
    const fc=S.unit==='V'?S.fc:S.unit==='fc';
    const sensed=F.photometer(v,fc,S.range,S.zero);
    illuminance=S.held&&S.range?S.held:sensed;
    const {screen,unit,status}=illuminance;
    lm.screen.write(screen,unit,[S.held?'HOLD':'',status].filter(Boolean).join(' '));
    lm.latch.position.x=S.held?2.31:-2.31;
    lm.zero.rotation.z=.87+S.zero*.31;
    for(const [slider,index] of [[lm.unit,2*Number(fc)+Number(S.slow)],[lm.range,sensed.range]]){
      const y=lm.positions[index];
      if(slider.position.y!==y){
        slider.position.y=y;redraw(true);
      }
    }
  }
  function showVoltage(v){
    const dc=v+(.00054+v*.0031)*MetData.gaussian();
    voltage=F.multimeter(dc,S.volts);
    dmm.screen.write(voltage.screen,voltage.unit,voltage.status);
    dmm.selector.rotation.set(pi/2,0,0);
    dmm.selector.rotateY(-(14+F.rangesV.indexOf(S.volts))*pi/10);
  }
  function refresh(){
    if(!trading){
      const {voltage:v,lux}=F.light(S);
      showVoltage(v);sample(lux);showLight();
    }
    present();
  }
  function block(){
    if(trading){
      if(trading.to)return trading.second?tr('Colocando sonda','Fitting sensor'):tr('Retirando célula','Removing cell');
      return trading.second?tr('Colocando célula','Fitting cell'):tr('Retirando sonda','Removing sensor');
    }
    const pv=S.unit==='V',display=pv?voltage:illuminance;
    if(!display.on)return pv?tr('Polímetro apagado','Multimeter off'):tr('Fotómetro apagado','Light meter off');
    if(!pv){
      if(S.held)return tr('Desactiva HOLD','Release HOLD');
      if(waiting())return tr('Muestreando…','Sampling…');
      if(S.cap)return tr('Retira la tapa','Remove cap');
    }
    if(display.over)return tr('Sube la escala','Increase range');
    return '';
  }
  function copy(q){
    if(!q.on)return 'OFF';
    if(q.over)return '1   '+tr('Fuera de escala','Overload');
    return [fmt(+q.screen,q.digits),q.status==='DC'?'':q.status,q.unit].filter(Boolean).join(' ');
  }
  function present(){
    if(trading){
      by('head').textContent=tr('Cambio de detector','Detector swap');
      by('value').textContent='—';by('unit').textContent='';
      by('geom').textContent='d = '+fmt(S.dist/1000,3)+' m';
      return;
    }
    const cell=S.unit==='V',q=cell?voltage:illuminance;
    by('head').textContent=cell?tr('Polímetro · CC','Multimeter · DC'):
      tr('Fotómetro','Light meter')+(S.held?' · HOLD':q.on&&waiting()?' · …':q.on?' · res. '+sig(q.step)+' '+q.unit:'');
    by('value').textContent=!q.on?'OFF':q.over?'1    ':fmt(+q.screen,q.digits);
    by('unit').textContent=!q.on?'':q.over?tr('Fuera de escala','Overload'):
      (!cell&&q.status?q.status+' ':'')+q.unit;
    by('geom').textContent='α = '+S.alpha+'°   ·   d = '+fmt(S.dist/1000,3)+' m';
    if(pane.open)updateSettings();
  }
  const sets=mode=>{
    const log=S.log.filter(p=>p.mode===mode),rows=mode==='a'?angles:[...new Set(log.map(p=>p.dist))].sort((a,b)=>a-b);
    return rows.map(key=>{
      const all=log.filter(e=>(mode==='a'?e.alpha:e.dist)===key);
      const readings=all.filter(e=>e.unit==='V'),values=readings.map(e=>e.v);
      const scale=readings.length?Math.max(...readings.map(e=>e.res)):.001;
      const lx=all.find(p=>p.unit==='lx'),fc=all.find(p=>p.unit==='fc');
      const avg=stats(values,scale);
      const angle=mode==='a'?key:90,d=mode==='a'?1:key/1000;
      const x=mode==='a'?Math.sin(angle*rad):1/(d*d);
      const dx=mode==='a'?Math.abs(Math.cos(angle*rad))*.5*rad:2*.0025/d**3;
      return {key,angle,d,values,readings,scale,lx,fc,avg,x,dx,y:avg.mean,dy:avg.error,complete:avg.n===5&&(mode==='a'||!!(lx&&fc))};
    });
  };
  function situation(){
    const log=S.log.filter(p=>p.mode===S.mode);
    const ok=S.mode==='d'||angles.includes(S.alpha);
    const next=log.filter(p=>S.mode==='a'?p.alpha===S.alpha:p.dist===S.dist);
    const count=next.filter(p=>p.unit===S.unit).length;
    const cap=S.unit==='V'?5:1;
    const full=S.mode==='d'&&!next.length&&new Set(log.map(p=>p.dist)).size>=5;
    return {ok,count,cap,full};
  }
  function status(){
    const {ok,count,cap,full}=situation();
    const offline=!S.power,issue=block();
    by('read').disabled=offline||!!issue||!ok||full||count>=cap;
    let hint=S.unit+' · '+count+' / '+cap;
    if(!ok)hint=tr('Usa pasos de 15°','Use 15° steps');
    if(full)hint=tr('Ya hay cinco distancias','Five distances chosen');
    if(offline)hint=tr('Lámpara apagada','Lamp off');
    if(count===cap)hint+='  ✓';
    if(issue)hint=issue;
    by('progress').textContent=hint;
    ui.count(S.log.length);
    by('undo').disabled=!S.log.some(p=>p.mode===dataMode);
    by('export').disabled=!S.log.length;
  }
  function sync(){
    const first=S.mode==='a';
    for(const [id,state] of [['angles',first],['range',!first],['on',S.power],['rays',S.rays&&S.unit==='V']])by(id).setAttribute('aria-pressed',String(state));
    by('angleRow').hidden=!first;by('distRow').hidden=first;
    by('meter').value=S.unit;by('meter').disabled=first||!!trading;
    by('read').hidden=!!trading;by('skip').hidden=!trading;
    for(const el of interlocked)el.disabled=!!trading;
    for(const id of ['dist','alpha']){by(id).value=S[id];syncSlider(id)}
    arrange();refresh();status();save();
  }
  function measure(){
    const {ok,count,cap,full}=situation();
    if(!ok||full||count>=cap||!S.power||block())return;
    const {value:v,step:res,screen,unit:face,range}=S.unit==='V'?voltage:illuminance;
    const scale=face==='mV'?200:face==='V'?S.volts:(face==='fc'?F.rangesFc:F.rangesLx)[range];
    S.log.push({room:S.room,alpha:S.alpha,dist:S.dist,mode:S.mode,unit:S.unit,v,res,screen:+screen,face,scale});
    status();save();
    const done=count+1===cap;
    if(done){
      const row=sets(S.mode).find(t=>t.key===(S.mode==='a'?S.alpha:S.dist));
      if(sets(S.mode).filter(r=>r.complete).length===(S.mode==='a'?7:5))ui.msg(tr('Serie completa. Abre «Datos» para ver los ajustes.','Set complete. Open “Data” to view the fits.'),2800);
      else if(row.complete)ui.msg(tr('Serie completa. Cambia de posición.','Set complete. Change position.'),1900);
      else ui.msg(!row.lx?tr('Falta la lectura en lx.','Record the lx reading.'):!row.fc?tr('Falta la lectura en fc.','Record the fc reading.'):tr('Faltan lecturas de tensión.','Voltage readings pending.'),2100);
    }
    refresh();status();
  }
  let dataMode=S.mode;
  function notebook(){
    const a=dataMode==='a',rows=sets(dataMode),pvData=rows.filter(p=>p.avg.n===5);
    const f=fit(pvData);
    by('series-title').textContent=(a?tr('Orientación','Orientation'):tr('Distancia','Distance'))+' · '+rows.filter(r=>r.complete).length+' / '+(a?7:5);
    by('aData').setAttribute('aria-pressed',String(a));by('dData').setAttribute('aria-pressed',String(!a));
    const cols=[a?'α (°)':'d (m)',a?'sin α':'1/d² (m⁻²)','εx','V₁','V₂','V₃','V₄','V₅','εV (V)','V̄ (V)','ΔV (V)'];
    if(!a)cols.push('E (lx)','E (fc)');
    by('grid').innerHTML=table(cols,rows.map(r=>{
      const line=[a?r.key:fmt(r.d,3),fmt(r.x,4),fmt(r.dx,4),...Array.from({length:5},(_,i)=>fmt(r.values[i],r.readings[i]?-Math.log10(r.readings[i].res):3)),r.avg.n?sig(r.scale):'—',fmt(r.avg.mean,4),fmt(r.avg.error,4)];
      if(!a)line.push(fmt(r.lx?.v,0),fmt(r.fc?.v,r.fc?.res<1?1:0));
      return line;
    }));
    by('unc').textContent=(a?'d = 1,000 m · εα = 0,5°':'α = 90° · εd = 2,5 mm').replaceAll(',',en?'.':',')+
      tr(' · Tensiones en V. εV es el mayor paso de las escalas empleadas. El ajuste usa las medias de series completas.',' · All voltages in V. εV is the coarsest step in five readings. The fit uses complete sets of five voltages.');
    const lights=[...new Set(S.log.filter(p=>p.mode===dataMode).map(p=>p.room??1))];
    if(lights.length===1)by('unc').textContent+=' '+tr('Iluminación del aula','Room lighting')+' · '+lighting[lights[0]]+'.';
    if(lights.length>1)by('unc').textContent+=tr(' Hay lecturas con distinta luz de fondo. Revisa la columna de iluminación del CSV antes de interpretar el ajuste.',' Readings include different background levels. Check the lighting column in the CSV before interpreting the fit.');
    by('fitTitle').textContent=a?'V̄ = a sin α + b':'V̄ = a / d² + b';
    by('otherTitle').textContent=a?tr('Tensión frente al ángulo','Voltage vs. angle'):tr('Tensión frente a la distancia','Voltage vs. distance');
    by('fitInfo').innerHTML=summary(f,a?'V':'V·m²','V');
    const x=a?'sin α':'1/d² (m⁻²)';
    const opt=pvData.length?{}:{xmin:0,xmax:a?1.05:9,ymin:0,ymax:a?.2:1.5};
    chart('mainPlot',pvData,f,x,'V̄ (V)',opt);residuals('resPlot',f,x,tr('Residuo (V)','Residual (V)'));
    const direct=rows.filter(r=>r.avg.n).map(r=>({x:a?r.angle:r.d,y:r.avg.mean,dx:a?.5:.0025,dy:r.avg.error}));
    // La recta de las variables transformadas se lleva a las coordenadas
    // originales. Se limita la curva al tramo con series completas.
    const transform=x=>a?Math.asin(Math.min(1,Math.max(0,x)))*180/Math.PI:1/Math.sqrt(x);
    const line=f?Array.from({length:151},(_,i)=>{
      const x=transform(f.min)+(transform(f.max)-transform(f.min))*i/150;
      return {x,y:f.a*(a?Math.sin(x*Math.PI/180):1/(x*x))+f.b};
    }):[];
    plot('directPlot',{x:a?'α (°)':'d (m)',y:'V̄ (V)',xmin:a?-2:.32,xmax:a?92:1.03,ymin:-.006,ymax:direct.length?undefined:a?.2:1.5,
      series:[...(f?[{points:line,style:'line',inspect:false,color:colors[1],name:tr('Ajuste','Fit')}]:[]),
        {points:direct,color:colors[0],name:tr('Media de las lecturas disponibles','Mean of available readings')}]});
    const label=a?'solar-angulo':'solar-distancia',law=MetData.equation(f,'V̄',a?'sin α':'(1/d²)');
    const setting=(a?'d = 1 m':'α = 90°')+(lights.length===1?'    ·    '+lighting[lights[0]]:
      lights.length>1?'    ·    '+tr('Iluminación variable','Variable lighting'):'');
    MetData.figure('directPlot',label,by('otherTitle').textContent,[setting,law]);
    MetData.figure('mainPlot',label+'-ajuste',a?
      tr('Tensión frente a sin α','Voltage vs. sin α'):tr('Tensión frente a 1/d²','Voltage vs. 1/d²'),[setting,law]);
    MetData.figure('resPlot',label+'-residuos',tr('Residuos del ajuste','Fit residuals'),[setting,law]);
    by('conversion').hidden=a;
    if(!a){
      const pairs=rows.filter(r=>r.lx&&r.fc).map(r=>({x:r.fc.v,y:r.lx.v,dx:r.fc.res,dy:r.lx.res}));
      const f2=fit(pairs);
      chart('photoPlot',pairs,f2,'E (fc)','E (lx)');
      MetData.figure('photoPlot','solar-fotometro',tr('Relación entre lux y pies-candela','Lux and foot-candles'),
        [setting,MetData.equation(f2,'E (lx)','E (fc)')]);
      by('photoInfo').innerHTML=summary(f2,'lx/fc','lx','c','d₀');
    }
    by('cross').textContent=a?tr('Compara esta curva con la recta frente a sin α. La barra horizontal usa media división del disco.','Compare this curve with the fit against sin α. Horizontal bars use half a dial division.'):tr('Cada par de iluminancias se toma a la misma distancia. Los cambios de escala del fotómetro modifican su resolución.','Each pair of readings shares a distance. Meter resolution changes with the selected range.');
    status();
  }
  ui.onBook=()=>{dataMode=S.mode;notebook()};
  by('aData').onclick=()=>{dataMode='a';notebook()};
  by('dData').onclick=()=>{dataMode='d';notebook()};
  by('undo').onclick=()=>{
    for(let i=S.log.length-1;i>=0;i--)if(S.log[i].mode===dataMode){S.log.splice(i,1);break}
    save();notebook();
  };
  by('export').onclick=()=>csv('irradiacion-solar',
    ['n','serie','alpha_deg','epsilon_alpha_deg','d_m','epsilon_d_m','V_V','E_lx','E_fc','resolucion','unidad','sin_alpha','inv_d2_m-2',
      'escala','visor','unidad_visor','factor_a_unidad','iluminacion'],
    S.log.map((p,i)=>{
      const factor=p.face==='mV'?.001:Math.max(p.res,1);
      return [i+1,p.mode==='a'?'alpha':'d',p.alpha,.5,p.dist/1000,.0025,p.unit==='V'?p.v:'',
        p.unit==='lx'?p.v:'',p.unit==='fc'?p.v:'',p.res,p.unit,Math.sin(rad*p.alpha),1e6/p.dist**2,
        p.scale??'',p.screen??(p.v/factor),p.face??p.unit,factor,lighting[p.room??1]];
    }));
  const reset=()=>{trading=null;Object.assign(S,initial());dataMode=S.mode;sync();ui.msg('');B.focus()};
  ui.onReset=()=>S.log.length?ui.confirm(tr('Se borrarán las lecturas del cuaderno.','The readings in your notebook will be cleared.'),reset):reset();
  const interlocked=[...document.querySelectorAll('#angles,#range,#on,#alpha,#dist,#panel [data-adjust],#scaleBtn')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function endTrade(){
    if(!trading)return;
    const {view}=trading,restore=document.activeElement===by('skip');
    trading=null;
    sync();
    if(view&&B.view()==='change')B.focus(view);
    else if(['pv','sensor'].includes(B.view()))B.focus(B.view());
    if(restore)(S.mode==='a'?by('angles'):by('meter')).focus({preventScroll:true});
  }
  function tradeTick(dt){
    if(!trading)return false;
    const q=trading;
    q.elapsed+=dt;
    const f=Math.max(0,(q.elapsed-q.delay)/2.84);
    if(f>=1||reduced.matches){endTrade();return false}
    if(f>=.5&&!q.second){q.second=true;status()}
    const t=q.to?f:1-f;
    if(t===q.t)return true;
    q.t=t;dock(t);
    // El polímetro y el fotómetro se actualizan a cadencias distintas.
    // Impedimos anotar una lectura hasta que el vástago quede sujeto.
    if(f>=q.nextV||f>=q.nextL){
      const {voltage:v,lux}=F.moving(S,lamp.g.position,pv.g,light.g);
      if(f>=q.nextV){showVoltage(v);q.nextV=f+.2/2.84}
      if(f>=q.nextL){
        signal=S.slow?lux+(signal-lux)*Math.exp(-2.3*.4):lux;
        showLight();q.nextL=f+.4/2.84;
      }
    }
    redraw(true);return true;
  }
  function swap(unit){
    if(trading)return;
    if(S.mode!=='d'&&unit!=='V')mode('d');
    const to=unit==='V'?0:1,from=S.unit==='V'?0:1;
    S.unit=unit;if(to)S.fc=unit==='fc';
    ui.msg('');
    if(from!==to&&B.renderer&&!reduced.matches){
      const current=B.view(),view=current&&current!=='change'&&current!=='top'?current:null;
      trading={to,t:from,view,elapsed:0,delay:view?.36:0,second:false,nextV:0,nextL:0};
      clearTimeout(after);after=0;goal=NaN;
      const focus=document.activeElement===by('meter')||document.activeElement===by('angles');
      sync();
      if(view)B.focus('change');
      if(focus)by('skip').focus({preventScroll:true});
    }else{
      sync();
      if(from!==to&&['pv','sensor'].includes(B.view()))B.focus(B.view());
    }
  }
  function mode(a){
    if(trading||S.mode===a)return;
    S.mode=a;S.alpha=90;S.dist=1000;
    swap('V');
    if(!trading&&B.view()==='pv')B.focus('pv');
  }
  by('skip').onclick=endTrade;
  document.addEventListener('keydown',e=>{
    if(trading&&e.key==='Escape'&&!document.querySelector('dialog[open]'))endTrade();
  });
  by('alpha').onchange=e=>{
    const v=Math.round(+e.target.value/15)*15;
    if(Math.abs(S.alpha-v)<=2&&!e.target.matches(':focus-visible')&&e.isTrusted){S.alpha=v;sync()}
  };
  by('angles').onclick=()=>mode('a');by('range').onclick=()=>mode('d');
  by('read').onclick=measure;
  by('on').onclick=()=>{S.power=!S.power;sync()};
  by('rays').onclick=()=>{S.rays=!S.rays;sync()};
  by('meter').onchange=e=>swap(e.target.value);
  for(const id of ['alpha','dist'])by(id).oninput=e=>{if(!trading){S[id]=+e.target.value;ui.msg('');sync()}};
  const pane=MetUI.dialog('meters',tr('Escalas y mandos','Instrument controls'),
    `<div class="row spread"><strong>${tr('Polímetro','Multimeter')}</strong><output id="dcLive"></output></div>
    <div class="row spread"><label for="dcRange">${tr('Tensión continua','DC voltage')}</label>
      ${select('dcRange',tr('Escala de tensión','Voltage range'),F.rangesV.map(v=>[v,!v?'OFF':v<1?'200 mV':v+' V']),2)}</div>
    <div class="row spread"><strong>${tr('Fotómetro','Light meter')}</strong><output id="lxLive"></output></div>
    <div class="row spread"><label for="switchMode">${tr('Unidad y respuesta','Unit and response')}</label>
      ${select('switchMode',tr('Selector derecho','Right switch'),['lx','fc'].flatMap((u,i)=>
        [[2*i,u+' · '+tr('Rápida','Fast')],[2*i+1,u+' · '+tr('Lenta','Slow')]]),0)}</div>
    <div class="row spread"><label for="lightRange">${tr('Escala','Range')}</label>
      ${select('lightRange',tr('Selector izquierdo','Left switch'),[[-1,tr('Automática','Automatic')],[0,'OFF'],[1,'2000 lx'],[2,'20000 lx'],[3,'50000 lx']],-1)}</div>
    <div class="row even">${btn('hold','HOLD')}${btn('cover',tr('Tapa','Cap'))}${btn('zero',tr('Ajustar cero','Set zero'))}</div>
    <div class="row spread"><label for="room">${tr('Iluminación','Lighting')}</label>
      ${select('room',tr('Iluminación del aula','Room lighting'),lighting.map((t,i)=>[i,t]),1)}</div>
    <p id="backgroundHelp" class="note" hidden></p>
    <p id="rangeHelp" class="note"></p>
    <div class="row even">${btn('defaults',tr('Ajustes iniciales','Defaults'))}${btn('done',tr('Volver','Back'),'primary')}</div>`);
  function updateSettings(){
    by('dcLive').textContent=copy(voltage);
    by('lxLive').textContent=copy(illuminance)+(S.held?' · HOLD':waiting()?' …':'');
    by('dcRange').value=S.volts;
    by('room').value=S.room;
    const changed=S.log.some(p=>p.mode===S.mode&&(p.room??1)!==S.room);
    by('backgroundHelp').hidden=!changed;
    if(changed)by('backgroundHelp').textContent=tr('Has cambiado la luz del aula respecto a otras medidas de esta serie.','Room lighting differs from previous readings in this series.');
    by('switchMode').value=2*Number(S.fc)+Number(S.slow);
    by('lightRange').value=S.range;
    const steps=S.fc?F.rangesFc:F.rangesLx;
    for(let i=1;i<=3;i++)by('lightRange').options[i+1].textContent=steps[i]+(S.fc?' fc':' lx');
    by('hold').disabled=!S.range;
    by('hold').setAttribute('aria-pressed',String(!!S.held));
    by('cover').setAttribute('aria-pressed',String(S.cap));
    by('zero').disabled=!canZero();
    by('rangeHelp').textContent=S.held?tr('Desactiva HOLD para medir de nuevo.','Release HOLD before measuring again.'):
      S.cap?tr('Selecciona 2000 lx y espera a que se estabilice la lectura para ajustar el cero. Después retira la tapa.','Select 2000 lx and wait for the reading to settle before zeroing. Then remove the cap.'):
      tr('En automático, el selector izquierdo se coloca en la escala más sensible posible. En el cuaderno se aplica el multiplicador del visor y se convierten los mV a V.',
      'Automatic mode sets the left switch to the most sensitive suitable range. The notebook applies the display multiplier and converts mV to V.');
  }
  function settings(){
    updateSettings();pane.showModal();
  }
  by('scaleBtn').setAttribute('aria-haspopup','dialog');
  by('scaleBtn').onclick=settings;
  by('done').onclick=()=>pane.close();
  by('defaults').onclick=()=>{
    Object.assign(S,{room:1,volts:2,range:-1,fc:false,slow:false,held:null,cap:false,zero:0});
    if(S.unit!=='V')S.unit='lx';sync();
  };
  function chooseV(index){
    const val=F.rangesV[Math.max(0,Math.min(index,5))];
    if(val!==S.volts){S.volts=val;sync()}
  }
  function chooseRange(r){
    r=Math.max(-1,Math.min(3,r));
    if(r===S.range)return;
    if(!r)S.held=null;
    S.range=r;sync();
  }
  function chooseUnit(r){
    r=Math.min(3,Math.max(0,r));
    S.fc=r>=2;S.slow=!!(r%2);
    if(S.unit!=='V')S.unit=S.fc?'fc':'lx';
    sync();
  }
  function toggleHold(){
    if(!S.range)return;
    S.held=S.held?null:{...illuminance};sync();
  }
  function cover(){
    S.cap=!S.cap;sync();
  }
  function canZero(){
    return S.cap&&!S.fc&&!!S.range&&illuminance.range===1&&!S.held&&!waiting();
  }
  function zero(turn=0){
    if(!canZero()){
      ui.msg(tr('Para ajustar el cero usa 2000 lx con el sensor tapado.','Select 2000 lx and cover the sensor to zero the meter.'));return;
    }
    S.zero=turn?Math.min(9,Math.max(-9,S.zero+turn)):0;sync();
  }
  by('room').onchange=e=>{S.room=Number(e.target.value);sync()};
  by('dcRange').onchange=e=>chooseV(F.rangesV.indexOf(+e.target.value));
  by('lightRange').onchange=e=>chooseRange(+e.target.value);
  by('switchMode').onchange=e=>chooseUnit(+e.target.value);
  by('cover').onclick=cover;
  by('hold').onclick=toggleHold;
  by('zero').onclick=()=>zero();

  // Proyecta el puntero sobre el plano real de cada mando, incluso con
  // la cámara oblicua o después de girar el banco en el móvil.
  const cursor=new T.Raycaster(),local=new T.Ray(),inverse=new T.Matrix4();
  function point(e,frame,normal,h){
    const b=ui.scene.getBoundingClientRect();
    const ndc={x:(e.clientX-b.left)*2/b.width-1,y:1-(e.clientY-b.top)*2/b.height};
    cursor.setFromCamera(ndc,B.camera);
    frame.updateWorldMatrix(true,false);
    local.copy(cursor.ray).applyMatrix4(inverse.copy(frame.matrixWorld).invert());
    const d=local.direction[normal];
    if(Math.abs(d)<.057)return null;
    const t=(h-local.origin[normal])/d;
    return t>0?local.at(t,V()):null;
  }
  function attach(obj,id,...events){
    return B.attach(obj,id,...events.map(fn=>fn&&((...args)=>{if(!trading)return fn(...args)})));
  }
  attach(lamp.sw,'source',by('on').onclick);
  const position=(key,n)=>{
    n=key==='dist'?5*Math.round(Math.max(350,Math.min(1000,n))/5):
      Math.round(Math.max(0,Math.min(90,n)));
    if(n===S[key])return;
    S[key]=n;sync();
  };
  attach(lamp.g,'source',null,(dx,dy,e,d)=>{
    if(S.mode!=='d'){ui.msg(tr('Selecciona «Distancia» para mover el foco.','Choose “Distance” to move the lamp.'),1500);return}
    const k=B.along(V(X,Y,Z),V(X+1000,Y,Z),dx,dy);
    d.mm=Math.min(1000,Math.max(350,(d.mm??S.dist)+k*1000));
    position('dist',d.mm);
  });
  const wheelA=(step,e)=>{
    if(S.mode==='a')position('alpha',S.alpha+step*(e.shiftKey?1:15));
    else ui.msg(tr('El ángulo está fijo en 90°.','The angle is fixed at 90°.'),1500);
  };
  function turnPV(dx,dy,e,d){
    if(S.mode!=='a'){ui.msg(tr('Selecciona «Orientación» para girar la célula.','Choose “Orientation” to turn the cell.'),1500);return}
    d.a=Math.min(90,Math.max(0,(d.a??S.alpha)+(dx-dy)*.62));
    position('alpha',d.a);
  }
  function mark(e){
    if(S.mode!=='a')return;
    const p=point(e,pv.g,'y',124);
    if(!p||Math.hypot(p.x,p.z)<34)return;
    const a=Math.atan2(Math.abs(p.z),Math.abs(p.x))/rad;
    const fixed=Math.round(a/15)*15;
    position('alpha',Math.abs(fixed-a)<2?fixed:a);
  }
  attach(pv.g,'pv',null,turnPV,wheelA);
  attach(pv.disk,'pv',mark,(_,dy,e)=>mark(e),wheelA);
  attach(rail,'ruler');attach(lm.g,'light');attach(light.g,'sensor');attach(dmm.g,'dmm');
  attach(light.cap,'sensor',cover);
  attach(lm.hold,'light',toggleHold,(x,y,e,d)=>{
    if(Math.abs(e.clientX-d.x)>5&&!!S.held!==(e.clientX>d.x))toggleHold();
  });
  attach(lm.zero,'light',()=>zero(),null,step=>zero(step));
  for(const [slider,choose,slot] of [[lm.unit,chooseUnit,()=>2*Number(S.fc)+Number(S.slow)],
    [lm.range,chooseRange,()=>illuminance.range]]){
    const shift=(e,drag)=>{
      const p=point(e,lm.b,'z',20);
      if(!p)return;
      const i=Math.max(0,Math.min(3,Math.round((lm.positions[0]-p.y)/7.05)));
      if(i!==slot())choose(i);
      else if(!drag)choose((i+1)%4);
    };
    attach(slider.parent,'light',e=>shift(e,false),(dx,dy,e)=>shift(e,true),step=>choose(slot()-step));
  }
  const dial=e=>{
    const p=point(e,dmm.shell,'z',20.62);
    if(!p||Math.hypot(p.x,p.y+9)<5)return false;
    const k=(Math.round(Math.atan2(p.x,p.y+9)*10/pi)+20)%20;
    if(k===0||k>=14){chooseV(k===0?5:k-14);return true}
    ui.msg(tr('Usa V ⎓ con las puntas en V y COM.','Use V ⎓ with the leads in V and COM.'),1800);return true;
  };
  const wheelV=step=>chooseV(F.rangesV.indexOf(S.volts)+step);
  attach(dmm.selector,'dmm',settings,(dx,dy,e)=>dial(e),wheelV);
  attach(dmm.shell,'dmm',e=>{
    const p=point(e,dmm.shell,'z',20.62);
    if(p&&Math.hypot(p.x,p.y+9)<34.24)dial(e);
    else B.focus(B.view()==='dmm'?'':'dmm');
  },null,wheelV);
  const close=(obj,az,el)=>({obj,az,el,margin:1.05});
  B.ambient('solar',rail,fixed,holder,cradle,pv.g,light.g,lamp.g,lm.g,dmm.g);
  B.start({layout,tick:tradeTick,moving:()=>!!trading,views:{
    '':t=>({points:t?[[-699,0,342],[-275,0,523],[617,0,352],[675,0,-374],[-501,0,-370],[-463,273,-340],[211,7,-444],[668,188,-120],[590,280,-165],[-588,280,-158],[-562,290,9],[454,273,261]]:
      [[-708,0,262],[-511,0,425],[550,0,392],[681,0,-287],[-694,0,-163],[-455,259,-329],[667,202,-97],[611,283,-29],[-578,281,-149],[604,281,-149],[452,281,262],[-590,281,0]],
      az:t?-1.408:.455,el:t?.97:.742,height:.12,pad:t?{}:{bottom:Math.min(B.dim().h*.126,76)}}),
    change:t=>({points:[[-547,0,-365],[-390,0,-321],[-472,320,-348],[-396,319,-352],
      [-564,348,-125],[-545,0,225],[-405,0,228],[-540,290,196],[-379,266,195],[-550,343,94]],
      az:t?.524:.761,el:t?.837:.756,height:.175,margin:1.042}),
    pv:()=>close(pv.g,pv.g.rotation.y+pv.rotor.rotation.y-.39,.58),
    source:()=>close(lamp.g,-.94,.39),
    dmm:()=>close(dmm.g,dmm.g.rotation.y,1.19),
    light:()=>close(lm.g,lm.g.rotation.y,1.48),
    sensor:()=>({obj:light.g,az:light.g.rotation.y+1.05,el:.32,height:.19,margin:1.074}),
    ruler:()=>{
      // Mirada perpendicular. La cámara queda entre la escala y los
      // instrumentos de la mesa y sigue la marca al mover el carro.
      const x=X+S.dist,{w,h}=B.dim(),r=Math.max(19.2,45.4*w/h);
      return {points:[[x-r,26,Z+28.57],[x+r,57,Z+28.57]],az:0,el:.055,height:.1};
    },
    top:t=>({obj:root,az:t?-pi/2:0,el:1.556,margin:1.04})
  }});
  sync();
})();
