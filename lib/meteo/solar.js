/* Irradiación solar. El centro del filamento y la superficie sensible
 * comparten eje. La célula trabaja sobre una carga fija de baja resistencia. */
(() => {
  'use strict';
  const {by,tr,en,fmt,sig,stats,csv,fit,summary,plot,chart,table,colors,residuals}=MetData;
  const {page,btn,icon,slider,select,eq,syncSlider}=MetUI;
  const angles=[0,15,30,45,60,75,90], scale=.001;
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
      <p>Elige cinco distancias bien repartidas. En cada una guarda cinco tensiones. Cambia la célula por la sonda del fotómetro y anota una lectura en lx y otra en fc. Ambos detectores encajan en el mismo soporte.</p>`,
      `<p>Use radians in the uncertainty calculation. Select “Angles” to show the axial ray and the normal.</p>
      <h2>2. Distance</h2>
      <p>Choose “Distance”. The cell returns to 90°. Drag the source along the bench or use the slider. Measure from the sensitive surface to the filament index.</p>
      <p>Choose five well-spaced distances. Record five voltages at each. Swap the cell for the light sensor and record one reading in lx and one in fc. Both detectors fit the same mount.</p>`)+
    eq(String.raw`V=V_{\mathrm e0}/d^2,\quad \varepsilon_x=2\varepsilon_d/d^3`,'V = Vₑ₀ / d²')+
    tr(`<h2>3. Interpretación</h2><p>En «Datos» compara las gráficas antes y después de linealizar. Revisa las ordenadas en el origen y los residuos. Apaga la lámpara para estimar la luz de fondo.</p>
      <p>El fotómetro mide iluminancia. La ficha llama «sc» a la segunda escala. Este aparato usa pie-candelas (fc), como los fotómetros con selector lx/fc. Obtén la conversión ajustando la lectura en lx frente a la lectura en fc.</p>
      <h2>Resolución y límites</h2><p>La escala del banco tiene divisiones de 5 mm y el disco, de 1°. Usa media división. El polímetro aprecia 1 mV. En el fotómetro se indica el último dígito útil de cada escala.</p>
      <p class="note">Se simulan una fuente de tamaño finito, luz difusa y pequeñas fluctuaciones. La tensión en circuito abierto de una célula real no suele ser proporcional a la irradiancia. La respuesta en lux depende del espectro de la fuente.</p>
      <p class="note">Arrastra para girar, usa la rueda o dos dedos para acercar la vista y haz doble clic en una pieza para verla de cerca.</p>`,
      `<h2>3. Interpretation</h2><p>In “Data”, compare the plots before and after linearisation. Check intercepts and residuals. Turn off the lamp to estimate background light.</p>
      <p>The meter measures illuminance. The worksheet calls the second scale “sc”. This instrument uses foot-candles (fc), as on a dual lx/fc light meter. Fit lx against fc to estimate the conversion.</p>
      <h2>Resolution and limitations</h2><p>The bench is marked every 5 mm and the disk every 1°. Use half a division. The multimeter resolves 1 mV. The light meter indicates the current resolution.</p>
      <p class="note">The model includes finite source size, diffuse light and small fluctuations. A real cell's open-circuit voltage is generally not proportional to irradiance. Lux readings depend on the source spectrum.</p>
      <p class="note">Drag to orbit, use wheel or pinch to zoom, and double-click an instrument for a closer look.</p>`);
  const tools=btn('rays',tr('Ángulos','Angles'),'warm');
  const panel=`<div class="segment">${btn('angles',tr('1. Orientación','1. Orientation'))}${btn('range',tr('2. Distancia','2. Distance'))}</div>
    <div id="angleRow">${slider('alpha','α',0,90,1,90,'°')}</div>
    <div id="distRow" hidden>${slider('dist','d',350,1000,5,1000,' mm')}</div>
    <div class="row even">${btn('on',tr('Lámpara','Lamp'),'warm','lamp')}
      ${select('meter',tr('Detector y escala','Detector and unit'),[['V',tr('Célula · V','Cell · V')],['lx',tr('Sonda · lx','Sensor · lx')],['fc',tr('Sonda · fc','Sensor · fc')]],'V')}</div>
    <div class="row spread"><span id="progress"></span>${btn('read',tr('Anotar','Record'),'primary','add')}</div>`;
  const reading='<'+'small id="head"></small><div class="meter-val"><b class="big" id="value"></b><span id="unit"></span></div><small id="geom"></small>';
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
    views:[['pv',tr('Célula y ángulo','Cell and angle')],['source',tr('Lámpara','Lamp')],['dmm',tr('Polímetro','Multimeter')],['light',tr('Fotómetro','Light meter')],['ruler',tr('Escala de distancia','Distance scale')],['top',tr('Desde arriba','Top view')]],
    alt:tr('Banco óptico con lámpara, célula solar, polímetro y fotómetro.','Optical bench with a lamp, photovoltaic cell, multimeter and light meter.')});
  const B=MetBench(ui,{poster:'solar',portraitAt:.97,fov:41});
  const A=MetInstruments(B);
  const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
    foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw,attach}=B;
  const initial=()=>({mode:'a',alpha:90,dist:1000,unit:'V',power:true,rays:false,log:[]});
  const S=initial(),key='ifl:met:solar:1';
  try{
    const value=JSON.parse(sessionStorage.getItem(key));
    if(value&&['a','d'].includes(value.mode)&&['V','lx','fc'].includes(value.unit)&&value.dist>=350&&value.dist<=1000&&value.alpha>=0&&value.alpha<=90&&Array.isArray(value.log))Object.assign(S,value);
  }catch{}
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
        screw(g,x,23.3,s*59,3.8,'y');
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
        for(let i=0;i<110;i++){
          const d=j*550+i*5-50;if(d<0||d>1040)continue;
          x.fillStyle=d%100===0?'#a5271a':'#27302d';
          x.fillRect(i*5-.31,0,.62,d%50===0?8:d%10===0?6:3.3);
          if(d%50===0)text(x,String(d/10),i*5,12.7,7.3,x.fillStyle,700);
        }
      },4,true);
    }
    foot(g,0,0,1530,181,.24,'box');
    return batch(g);
  }
  const rail=benchRail();
  function rider(){
    const g=group();
    box(g,74,14,78,2.8,enamel,0,55.2,0);
    for(const s of [-1,1]){
      box(g,74,9,7,1.4,enamel,0,46.5,s*35.5);
      for(const i of [-1,1])screw(g,i*27,62.2,s*25,2.6,'y');
    }
    cyl(g,5,25,m.steel,18,51,43,'z');
    knob(g,10.8,15,m.black,18,51,53,'z');
    box(g,7,15,1,.5,m.steel,0,39,39.6);
    box(g,.93,13.4,.51,0,m.red,0,38.5,40.34);
    cyl(g,18,8,m.black,0,66,0);
    cyl(g,12,31,m.steel,0,84,0);
    cyl(g,12.7,3,m.zinc,0,96,0);
    screw(g,0,84,12,2.4);
    return batch(g);
  }
  const fixed=rider();fixed.position.set(X,0,Z);
  const holder=group(root,367,0,182);
  const basePaint=finish(0x364250,'paint');
  cyl(holder,61,18,basePaint,0,11,0,'y',56,70);
  ring(holder,63,2.4,m.rubber,0,2.4,0,'y',56);
  foot(holder,0,0,226,226,.64);
  cyl(holder,18,15,basePaint,0,26,0);
  cyl(holder,8.5,61,m.steel,0,61,0);
  cyl(holder,13,20,m.zinc,0,89.5,0);
  knob(holder,7,12,m.black,0,87,10,'z');
  batch(holder);
  function source(){
    const g=rider();
    cyl(g,8,69,m.steel,0,131,0);
    cyl(g,13.2,12,m.zinc,0,162,0);
    const coat=finish(0x252a30,'paint'),black=finish(0x161b22,'paint');
    // La caja y el diafragma se abren hacia la izquierda. El borde frontal
    // queda a 61 mm del filamento y no define el origen de d.
    box(g,82,111,113,6,coat,65,Y,0);
    for(const z of [-1,1]){
      box(g,113,110,5.5,2.1,coat,15,Y,54.1*z);
      box(g,96,60,.75,.32,black,20,Y+14,57*z);
      for(let j=0;j<13;j++){
        box(g,3.8,43,.9,.42,m.hole,-18+6.6*j,Y+17,57.48*z,1);
        box(g,1,39,1,.41,railMetal,-16.3+6.6*j,Y+17,57.87*z,1);
      }
    }
    for(const y of [-53.2,53.2])box(g,116,6.1,108,2.5,coat,15,Y+y,0);
    for(let i=0;i<13;i++)box(g,3.7,1,73,.45,m.hole,-23+7*i,Y+56.54,0,1);
    for(const x of [-32,96])for(const y of [-46,46])screw(g,x,Y+y,56.9,2.6);
    box(g,77,8,72,2,railMetal,0,Y-59,0);
    // Reflector parabólico, portalámparas cerámico y filamento de tungsteno.
    const reflector=turn(g,[[6,-24],[13,-22],[23,-17],[33,-8],[40,4],[45,22],[46,39],[46.5,42]],m.chrome,0,Y,0,64);
    reflector.rotation.z=pi/2;
    const mirrored=m.chrome.clone();mirrored.side=T.DoubleSide;mirrored.roughness=.21;reflector.material=mirrored;
    cyl(g,50,24,black,-41,Y,0,'x',56,50,true);
    for(const d of [-53,-47,-42])ring(g,49.2,1.8,m.black,d,Y,0,'x',60);
    cyl(g,12,22,m.ivory,17,Y,0,'x',32);
    const bulbMat=mat(0xeae6d2,.2,0,{transparent:true,opacity:.37,depthWrite:false,emissive:0xffb255,emissiveIntensity:0});
    const bulb=ball(g,16,bulbMat,0,Y,0,36);bulb.scale.x=1.28;bulb.renderOrder=5;
    const hot=mat(0x9b7a56,.48,.62,{emissive:0xffd796});
    const fil=[];
    for(let i=0;i<=150;i++){const a=i*.78;fil.push(V(Math.cos(a)*1.5,Y-8+16*i/150,Math.sin(a)*1.5))}
    B.tube(g,fil,.39,hot,160,6);
    for(const s of [-1,1])B.tube(g,[[12,Y+s*4,0],[6,Y+s*4,0],[3,Y+s*8,0],[0,Y+s*8,0]],.5,m.steel,12,6);
    const glass=mesh(g,new T.CircleGeometry(47,64),studio.glass({a0:.04,a1:.47,spec:.45}),-52,Y,0);
    glass.rotation.y=-pi/2;glass.renderOrder=8;
    const haloTex=texture(256,256,(x)=>{
      const r=x.createRadialGradient(128,128,3,128,128,128);
      r.addColorStop(0,'rgba(255,250,214,1)');r.addColorStop(.31,'rgba(255,202,105,.79)');r.addColorStop(.61,'rgba(255,195,86,.23)');r.addColorStop(1,'rgba(254,165,79,0)');
      x.fillStyle=r;x.fillRect(0,0,256,256);
    });
    const lit=plane(g,159,159,flat(0xffffff,{map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),-54,Y,0,'-x');
    lit.userData.noFit=true;lit.renderOrder=10;
    const glint=flat(0xffcd6c);
    const line=live(ring(g,46.6,.83,glint,-53.4,Y,0,'x',64));
    const sw=live(group(g,75,Y-30,58.4));
    box(g,22,17,2,1,black,75,Y-30,57.5);
    box(sw,17,13,4,1,m.red,0,0,1.32);
    label(sw,16,12,0,0,3.41,'z',x=>{text(x,'I   O',8,6,5,'#fff')},10);
    label(g,78,17,4,Y-32,57.13,'z',(x,w,h)=>{
      x.fillStyle='#353b42';x.fillRect(0,0,w,h);
      text(x,'HALOGEN   230 V ~   60 W',w/2,5.5,4.2,'#edeae0');
      text(x,'50 / 60 Hz    •    IP20',w/2,12,3.65,'#d4d7d4');
    },7,true);
    for(let j=0;j<5;j++)cyl(g,6-j*.49,4,m.rubber,106+j*4.3,Y-27,-24,'x',18);
    batch(g);
    const lead=wire(m.cord,2.88,125);
    B.port(557,-364);
    let lastDist;
    function set(){
      const x=X+S.dist;
      g.position.set(x,0,Z);
      if(S.dist!==lastDist){
        const q=world(g,124,Y-27,-24);
        lead.slack(1250,t=>{
          const u=x+121-t;
          return [q,q.clone().add(V(16,-1,-1)),q.clone().add(V(33,-17,-9)),
            V(x+160,105,-160),V(x+156,28,-205),V(x+136,4,-231),
            V(x+104,3,-239),V(u+63,3,-264),V(u+9,3,-299),
            V(u+12,3,-350),V(u+81,3,-386),V((u+582)/2,3,-391),
            V(435,3,-369),V(510,3,-363),V(539,5,-361),V(552,8,-363),V(557,3,-364)];
        },108,615);
        lastDist=S.dist;
      }
      lit.visible=line.visible=S.power;sw.rotation.y=S.power?.19:-.19;
      hot.emissiveIntensity=S.power?6:0;bulbMat.emissiveIntensity=S.power?2.45:0;
      B.lamp(V(x-56,Y,Z),S.power?.96:0,.076);
    }
    return {g,sw,set,lead};
  }
  const lamp=source();
  function cell(){
    const g=group(),rotor=live(group(g,0,0,0));
    const ink=finish(0x20303f,'paint');
    cyl(g,8.05,22,m.steel,0,108,0);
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
    cyl(rotor,17,7,ink,0,128.2,0);
    box(rotor,73,2.8,5.8,1,ink,-39,126.1,0);
    box(rotor,20,1,1,.4,m.red,-69,127.85,0);
    cyl(rotor,9,47,m.steel,0,153.6,0);
    cyl(rotor,13,14,ink,0,169,0);
    knob(rotor,7.1,9.5,m.black,0,161,9,'z');
    box(rotor,110,99,10,3.6,m.alloy,0,Y,-5.7);
    box(rotor,104,93,4,1.3,ink,0,Y,-1.98);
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
    plane(rotor,99,88,pv,0,Y,.15);
    const top=plane(rotor,100,89,studio.glass({a0:.012,a1:.11,spec:.31}),0,Y,.44);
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
    cyl(g,8,66,m.steel,0,131.5,0);
    cyl(g,14,17,railMetal,0,159,0);
    box(g,32,12,24,1.8,m.zinc,-9,163,0);
    const head=group(g,-8.39,0,0);
    box(head,52,108,19,7,m.black,-14,Y-8,0);
    box(head,52.4,107,9,4,m.dark,-9,Y-8,0);
    box(head,51,106,11,5,m.black,-6.8,Y-8,0);
    cyl(head,24,7,m.dark,-1,Y,0,'x',56);
    cyl(head,20.2,3,m.ivory,.45,Y,0,'x',52);
    ring(head,21.5,2.1,m.black,2,Y,0,'x',56);
    const dome=ball(head,19.5,mat(0xecefe2,.38,.01,{emissive:0xffe6bc}),1.23,Y,0,48);
    dome.scale.x=.367;
    for(let i=0;i<6;i++)box(head,.53,1.3,25.9-i,.22,m.hole,-1.2,Y-34-i*2.9,0);
    for(let j=0;j<5;j++)cyl(head,4.7-j*.4,2.4,m.rubber,-23.9-j*2.6,Y-27,0,'x',18);
    // El disco difusor sobresale. Su vértice, y no la carcasa, define d.
    return {g,dome,out:(d=0)=>world(head,-35-d,Y-27,0)};
  }
  const light=photo();
  function lightMeter(){
    const g=group(),b=A.tiltStand(g,74,164,34,0,5,false);
    const paint=finish(0x136054),edge=finish(0x103734);
    box(b,74,164,34,5,edge);
    box(b,74.9,163,10,4,paint,0,0,13);
    box(b,72,160,6,3,paint,0,0,17);
    for(let j=0;j<5;j++)box(b,65,1.28,1.32,.56,edge,0,66-2.2*j,20);
    box(b,59,28,5,2,edge,0,36,19.3);
    const screen=A.display(b,52,20,0,36,21.94);
    label(b,69,150,0,0,20.15,'z',(x,w,h)=>{
      const f='#ebefea',y='#f5cb5b';
      text(x,'LIGHT METER',w/2,4.5,4.15,f,650);
      x.strokeStyle=f;x.lineWidth=.42;x.strokeRect(17,72,33,36);
      x.fillStyle=y;x.fillRect(17,72,16.5,6);
      x.fillStyle=f;x.fillRect(33.5,72,16.5,6);
      text(x,'LUX',25,75,3.8,'#112723');text(x,'fc',42,75,3.8,'#112723');
      const labels=['2000','20000','50000','×10 / ×100'];
      const fc=['200','2000','5000','×10'];
      for(let j=0;j<4;j++){
        text(x,labels[j],25,82.6+j*6.6,j===3?2.54:3.47,y);
        text(x,fc[j],42,82.6+j*6.6,3.4,f);
      }
      text(x,'RANGE',10,69,3.5,f);text(x,'UNIT',58,69,3.5,f);
      text(x,'ANALOG OUTPUT',45,116,3.27,f);
      text(x,'ZERO',12,138,3.7,f);text(x,'0 ~ 1 V',46,138,3.5,f);
      text(x,'DIGITAL LUX  /  fc',w/2,146,4,f);
      text(x,'PHOTO SENSOR',19,60,2.91,f);
    },8);
    const selectButtons=[];
    for(const s of [-1,1]){
      box(b,9.7,30,1,.43,m.hole,23.5*s,-14,20.6);
      const thumb=live(group(b,23.5*s,-9,21));
      box(thumb,9,10,5.9,1.1,m.black,0,0,2.6);
      for(let i=-1;i<=1;i++)box(thumb,8.5,.9,1,.4,m.dark,0,i*2.5,5.7);
      box(thumb,7,.82,.4,.14,m.white,0,0,6.31);
      batch(thumb);selectButtons.push(thumb);
    }
    A.socket(b,20,-51,20,m.red);A.socket(b,1.5,-51,20,m.black);
    cyl(b,4.32,2,m.black,-22.4,-51,21,'z');
    screw(b,-22.4,-51,22,2.78);
    for(let i=0;i<4;i++)cyl(b,5-i*.53,3.2,m.black,-12,82+i*3.4,0,'y',18);
    batch(g);
    return {g,b,screen,range:selectButtons[0],unit:selectButtons[1],out:(d=0)=>world(b,-12,93+d,0)};
  }
  const lm=lightMeter(),dmm=A.dmm('2V',19);
  const cords=[wire(m.lead,1.99,124),wire(m.cord,1.99,124),wire(m.cord,1.73,120)];
  function optics() {
    const g=group();g.userData.noFit=true;g.userData.noPick=true;
    const beam=flat(0xffaf21,{transparent:true,opacity:.93}), norm=flat(0x0065a3);
    const arc=mesh(g,new T.BufferGeometry(),flat(0xf89115,{side:T.DoubleSide,transparent:true,opacity:.62}));
    let marks=[];
    function draw(){
      g.visible=S.rays&&S.unit==='V';if(!g.visible)return;
      for(const q of marks){q.parent.remove(q);q.geometry.dispose()}marks=[];
      const a=S.alpha*rad;
      const p=V(X,Y,Z),q=V(X+S.dist-54,Y,Z);
      function seg(a,b,mat,r=1.6){
        const o=B.tube(g,[a,b],r,mat,2,7);o.renderOrder=10;marks.push(o)
      }
      for(const dz of [0]){
        const end=p.clone().add(V(1,0,dz));
        if(S.power){
          seg(q,end,beam);
          for(const s of [-1,1])seg(V(X+113,Y,Z),V(X+129,Y,Z+s*6),beam);
        }
      }
      const n=V(Math.sin(a),0,Math.cos(a));
      for(let j=0;j<11;j++)seg(p.clone().addScaledVector(n,18*j),p.clone().addScaledVector(n,18*j+9),norm,1.25);
      seg(p,p.clone().add(V(137*Math.cos(a),0,-137*Math.sin(a))),norm,1.14);
      arc.geometry.dispose();
      arc.geometry=new T.RingGeometry(65,85,58,1,0,Math.max(a,.0001));
      arc.position.copy(p);arc.rotation.x=-pi/2;
    }
    return {draw};
  }
  const rays=optics();
  function layout(tall){
    dmm.g.position.set(tall?-246:-229,0,tall?138:177);
    lm.g.position.set(tall?49:46,0,tall?143:168);
    lm.g.rotation.y=tall?-.38:-.11;dmm.g.rotation.y=tall?-.29:.14;
    holder.position.set(tall?354:367,0,tall?155:178);
    arrange();
  }
  function arrange(){
    const active=S.unit==='V',a=S.alpha*rad;
    holder.position.set(active?(B.tall()?354:367):201,0,active?(B.tall()?155:178):156);
    pv.g.position.copy(active?fixed.position:holder.position);
    light.g.position.copy(active?holder.position:fixed.position);
    // El apoyo de la sonda desplaza el cabezal 8,39 mm para situar en el
    // índice el frente del difusor. El pie y el eje del tubo no se mueven.
    light.g.rotation.y=active?-2.28:0;
    pv.g.rotation.y=active?0:-1.84;
    pv.rotor.rotation.y=active?a:pi/2;
    pv.pv.emissiveIntensity=S.power&&active?.19+.4*(1-S.dist/1000):0;
    light.dome.material.emissiveIntensity=S.power&&!active?.32:0;
    by('rays').disabled=!active;
    rays.draw();lamp.set();leads(active);redraw(true);
  }
  let lastCable='',lastHead='';
  function leads(active){
    const tall=B.tall(),v=[tall,active,S.alpha].join('-'),photo=[tall,active].join('-');
    if(v!==lastCable)for(let i=0;i<2;i++){
      const get=i?pv.neg:pv.pos,plug=i?dmm.black:dmm.red;
      const a=get(),b=plug(),c=plug(19),j=1-i;
      if(active){
        cords[i].slack(i?1195:1390,t=>[
          a,get(20),get(44).add(V(-6,-18,-8*j)),
          V(-639-22*j,119,-117-45*j),V(-662-38*j,22,-52-48*j),
          V(-652-43*j,2.4,64),V(-623-29*j,2.4,181+49*j),
          V(-512-25*j,2.4,276+34*j+t),V(-413-12*j,2.4,309+43*j+t),
          V(b.x-65,2.4,321+41*j+t),V(b.x+(tall?-9:9)+17*j,3,b.z+56+36*j),c,b
        ],0,185);
      }else{
        // Al aparcar la célula, la holgura de la punta roja descansa
        // entre los instrumentos. Conserva su longitud en ambas posiciones.
        if(i)cords[i].slack(1195,t=>[
          a,get(20),get(42).add(V(14,-15,-9)),V(279,142,24),
          V(340,46,87),V(357,2.4,184),V(319,2.4,279+t),
          V(240,2.4,323+t),V(50,2.4,327+t),
          V(b.x+58,2.4,329+t),V(b.x+(tall?-14:5),3,b.z+57),c,b
        ],0,140);
        else cords[i].slack(1390,t=>[
          a,get(20),get(42).add(V(11,-15,0)),V(281,118,62),V(306,32,118),
          V(308,2.4,204),V(252,2.4,272),V(119,2.4,281),
          V(-4,2.4,278),V(-44,2.4,235),V(-45,2.4,158-t),
          V(-84,2.4,126-t),V(-128,2.4,168-t),V(-139,2.4,257),
          V(b.x+42,2.4,298),V(b.x+(tall?-6:6),3,b.z+39),c,b
        ],-36,112);
      }
    }
    lastCable=v;
    if(lastHead===photo)return;
    const a=light.out(),b=lm.out();
    if(active)cords[2].slack(1190,t=>[a,light.out(25),V(468,128,86),V(514,28,68),V(538+t,2.4,119),
      V(526+t,2.4,215),V(487,2.4,221),V(461,2.4,135),V(421,2.4,52),
      V(284,2.4,21),V(177,2.4,18),V(105,2.3,-1),V(65,3,7),lm.out(25),b],10,137);
    else cords[2].slack(1190,t=>[a,light.out(21),V(-607,144,-144),
      V(-647,23,-122),V(-643-t,2.3,-62),V(-626-t*.94,2.3,18),
      V(-493,2.3,67),V(-349,2.3,23),V(-203,2.3,34),V(-71,2.3,2),lm.out(26),b],0,81);
    lastHead=photo;
  }
  let lastV=0,lastLux=0,readingV=0,readingLux=0,resolution=1;
  function refresh(){
    // Intensidad efectiva axial de la fuente y luz residual de la sala.
    // Un disco emisor finito sustituye la singularidad puntual cerca del foco.
    const d=S.dist/1000,a=S.alpha*rad;
    const direct=S.power?1090/(d*d+.00115):0;
    const E=direct*(1+MetData.gaussian()*.0026)+5.2;
    const slope=.000146, diffuse=.0061;
    const Vcell=slope*(direct*((1-diffuse)*Math.sin(a)+diffuse)+5.2);
    const v=S.unit==='V'?Vcell:slope*5.2;
    readingV=Math.max(0,Math.round((v+(.00054+v*.0031)*MetData.gaussian())*1e3)/1e3);
    lastV=readingV.toFixed(3);
    const fc=S.unit==='fc',lux=S.unit==='V'?5.2:E;
    const face=fc?lux*.3048**2:lux;
    resolution=fc?(face<199.95?.1:1):(face<1999.5?1:10);
    readingLux=Math.round(face/resolution)*resolution;
    lastLux=readingLux.toFixed(resolution<1?1:0);
    dmm.screen.write(lastV,'V','DC');
    lm.screen.write(resolution>1?(readingLux/resolution).toFixed(0):lastLux,fc?'fc':'lx',resolution>1?'×10':'');
    lm.unit.position.y=fc?-19:-8;
    lm.range.position.y=resolution===(fc?.1:1)?-8:-15;
    by('head').textContent=S.unit==='V'?tr('Polímetro · CC','Multimeter · DC'):tr('Fotómetro','Light meter')+' · '+tr('res. ','res. ')+fmt(resolution,resolution<1?1:0)+' '+S.unit;
    by('value').textContent=fmt(S.unit==='V'?readingV:readingLux,S.unit==='V'?3:resolution<1?1:0);
    by('unit').textContent=S.unit;
    by('geom').textContent='α = '+S.alpha+'°   ·   d = '+fmt(d,3)+' m';
    redraw();
  }
  const sets=mode=>{
    const log=S.log.filter(p=>p.mode===mode),rows=mode==='a'?angles:[...new Set(log.map(p=>p.dist))].sort((a,b)=>a-b);
    return rows.map(key=>{
      const all=log.filter(e=>(mode==='a'?e.alpha:e.dist)===key);
      const values=all.filter(e=>e.unit==='V').map(e=>e.v);
      const lx=all.find(p=>p.unit==='lx'),fc=all.find(p=>p.unit==='fc');
      const avg=stats(values,scale);
      const angle=mode==='a'?key:90,d=mode==='a'?1:key/1000;
      const x=mode==='a'?Math.sin(angle*rad):1/(d*d);
      const dx=mode==='a'?Math.abs(Math.cos(angle*rad))*.5*rad:2*.0025/d**3;
      return {key,angle,d,values,lx,fc,avg,x,dx,y:avg.mean,dy:avg.error,complete:avg.n===5&&(mode==='a'||!!(lx&&fc))};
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
    const offline=!S.power;
    by('read').disabled=offline||!ok||full||count>=cap;
    let hint=S.unit+' · '+count+' / '+cap;
    if(!ok)hint=tr('Usa pasos de 15°','Use 15° steps');
    if(full)hint=tr('Ya hay cinco distancias','Five distances chosen');
    if(offline)hint=tr('Lámpara apagada','Lamp off');
    if(count===cap)hint+='  ✓';
    by('progress').textContent=hint;
    ui.count(S.log.length);
    by('undo').disabled=!S.log.some(p=>p.mode===dataMode);
    by('export').disabled=!S.log.length;
  }
  function sync(){
    const first=S.mode==='a';
    for(const [id,state] of [['angles',first],['range',!first],['on',S.power],['rays',S.rays&&S.unit==='V']])by(id).setAttribute('aria-pressed',String(state));
    by('angleRow').hidden=!first;by('distRow').hidden=first;
    by('meter').value=S.unit;by('meter').disabled=first;
    for(const id of ['dist','alpha']){by(id).value=S[id];syncSlider(id)}
    arrange();refresh();status();save();
  }
  function measure(){
    const {ok,count,cap,full}=situation();
    if(!ok||full||count>=cap||!S.power)return;
    const v=S.unit==='V'?readingV:readingLux;
    S.log.push({alpha:S.alpha,dist:S.dist,mode:S.mode,unit:S.unit,v,res:S.unit==='V'?scale:resolution});
    status();save();
    const done=count+1===cap;
    if(done){
      const row=sets(S.mode).find(t=>t.key===(S.mode==='a'?S.alpha:S.dist));
      if(sets(S.mode).filter(r=>r.complete).length===(S.mode==='a'?7:5))ui.msg(tr('Serie completa. Abre «Datos» para ver los ajustes.','Set complete. Open “Data” to view the fits.'),2800);
      else if(row.complete)ui.msg(tr('Serie completa. Cambia de posición.','Set complete. Change position.'),1900);
      else ui.msg(!row.lx?tr('Falta la lectura en lx.','Record the lx reading.'):!row.fc?tr('Falta la lectura en fc.','Record the fc reading.'):tr('Faltan lecturas de tensión.','Voltage readings pending.'),2100);
    }
    refresh();
  }
  let dataMode=S.mode;
  function notebook(){
    const a=dataMode==='a',rows=sets(dataMode),pvData=rows.filter(p=>p.avg.n===5);
    const f=fit(pvData);
    by('series-title').textContent=(a?tr('Orientación','Orientation'):tr('Distancia','Distance'))+' · '+rows.filter(r=>r.complete).length+' / '+(a?7:5);
    by('aData').setAttribute('aria-pressed',String(a));by('dData').setAttribute('aria-pressed',String(!a));
    const cols=[a?'α (°)':'d (m)',a?'sin α':'1/d² (m⁻²)','εx','V₁','V₂','V₃','V₄','V₅','V̄ (V)','ΔV (V)'];
    if(!a)cols.push('E (lx)','E (fc)');
    by('grid').innerHTML=table(cols,rows.map(r=>{
      const line=[a?r.key:fmt(r.d,3),fmt(r.x,4),fmt(r.dx,4),...Array.from({length:5},(_,i)=>fmt(r.values[i],3)),fmt(r.avg.mean,4),fmt(r.avg.error,4)];
      if(!a)line.push(sig(r.lx?.v,6),sig(r.fc?.v,6));
      return line;
    }));
    by('unc').textContent=(a?'d = 1,000 m · εα = 0,5°':'α = 90° · εd = 2,5 mm').replaceAll(',',en?'.':',')+
      tr(' · εV = 1 mV. El ajuste usa las medias de cinco tensiones.',' · εV = 1 mV. The fit uses the means of five voltages.');
    by('fitTitle').textContent=a?'V̄ = a sin α + b':'V̄ = a / d² + b';
    by('otherTitle').textContent=a?tr('Tensión frente al ángulo','Voltage vs. angle'):tr('Tensión frente a la distancia','Voltage vs. distance');
    by('fitInfo').innerHTML=summary(f,a?'V':'V·m²','V');
    const x=a?'sin α':'1/d² (m⁻²)';
    const opt=pvData.length?{}:{xmin:0,xmax:a?1.05:9,ymin:0,ymax:a?.2:1.5};
    chart('mainPlot',pvData,f,x,'V̄ (V)',opt);residuals('resPlot',f,x,tr('Residuo (V)','Residual (V)'));
    const direct=rows.filter(r=>r.avg.n).map(r=>({x:a?r.angle:r.d,y:r.avg.mean,dx:a?.5:.0025,dy:r.avg.error}));
    plot('directPlot',{x:a?'α (°)':'d (m)',y:'V̄ (V)',xmin:a?-2:.32,xmax:a?92:1.03,ymin:-.006,ymax:direct.length?undefined:a?.2:1.5,
      series:[{points:direct,style:'both',color:colors[0],name:tr('Media de las lecturas disponibles','Mean of available readings')}]});
    by('conversion').hidden=a;
    if(!a){
      const pairs=rows.filter(r=>r.lx&&r.fc).map(r=>({x:r.fc.v,y:r.lx.v,dx:r.fc.res,dy:r.lx.res}));
      const f2=fit(pairs);
      chart('photoPlot',pairs,f2,'E (fc)','E (lx)');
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
    ['n','serie','alpha_deg','epsilon_alpha_deg','d_m','epsilon_d_m','V_V','E_lx','E_fc','resolucion','unidad','sin_alpha','inv_d2_m-2'],
    S.log.map((p,i)=>[i+1,p.mode==='a'?'alpha':'d',p.alpha,.5,p.dist/1000,.0025,p.unit==='V'?p.v:'',p.unit==='lx'?p.v:'',p.unit==='fc'?p.v:'',p.res,p.unit,Math.sin(rad*p.alpha),1e6/p.dist**2]));
  const reset=()=>{Object.assign(S,initial());dataMode=S.mode;sync();ui.msg('');B.focus()};
  ui.onReset=()=>S.log.length?ui.confirm(tr('Se borrarán las lecturas del cuaderno.','The readings in your notebook will be cleared.'),reset):reset();
  function mode(a){
    if(S.mode===a)return;
    S.mode=a;S.alpha=90;S.dist=1000;S.unit='V';ui.msg('');sync();
  }
  const swap=unit=>{
    if(S.mode!=='d'&&unit!=='V')mode('d');
    S.unit=unit;sync();if(['light','pv'].includes(B.view()))B.focus(B.view());
  };
  by('alpha').onchange=e=>{
    const v=Math.round(+e.target.value/15)*15;
    if(Math.abs(S.alpha-v)<=2&&!e.target.matches(':focus-visible')&&e.isTrusted){S.alpha=v;sync()}
  };
  by('angles').onclick=()=>mode('a');by('range').onclick=()=>mode('d');
  by('read').onclick=measure;
  by('on').onclick=()=>{S.power=!S.power;sync()};
  by('rays').onclick=()=>{S.rays=!S.rays;sync()};
  by('meter').onchange=e=>swap(e.target.value);
  for(const id of ['alpha','dist'])by(id).oninput=e=>{S[id]=+e.target.value;ui.msg('');sync()};
  attach(lamp.sw,'source',by('on').onclick);
  attach(lamp.g,'source',null,(dx,dy,e,d)=>{
    if(S.mode!=='d'){ui.msg(tr('Selecciona «Distancia» para mover el foco.','Choose “Distance” to move the lamp.'),1500);return}
    const k=B.along(V(X,Y,Z),V(X+1000,Y,Z),dx,dy);
    d.mm=Math.min(1000,Math.max(350,(d.mm??S.dist)+k*1000));
    const value=Math.round(d.mm/5)*5;if(value!==S.dist){S.dist=value;sync()}
  });
  attach(pv.g,'pv',null,(dx,dy,e,d)=>{
    if(S.mode!=='a'){ui.msg(tr('Selecciona «Orientación» para girar la célula.','Choose “Orientation” to turn the cell.'),1500);return}
    d.a=Math.min(90,Math.max(0,(d.a??S.alpha)+(dx-dy)*.62));
    const value=Math.round(d.a);if(value!==S.alpha){S.alpha=value;sync()}
  });
  attach(rail,'ruler');attach(lm.g,'light');attach(light.g,'light');attach(dmm.g,'dmm');
  attach(lm.unit,'light',()=>swap(S.unit==='lx'?'fc':'lx'));
  const close=(obj,az,el)=>({obj,az,el,margin:1.05});
  B.ambient('solar',rail,fixed,holder,pv.g,light.g,lamp.g,lm.g,dmm.g);
  B.start({layout,views:{
    '':t=>({points:t?[[-696,0,355],[-432,0,501],[617,0,352],[675,0,-374],[-571,0,-213],[668,188,-120],[590,280,-165],[-588,280,-158],[-562,290,9],[454,273,261]]:
      [[-708,0,262],[-511,0,481],[550,0,392],[681,0,-387],[-694,0,-163],[667,202,-97],[611,283,-29],[-578,281,-149],[604,281,-149],[452,281,262],[-590,281,0]],
      az:t?-1.351:.106,el:t?.924:.665,height:.12,pad:t?{}:{bottom:Math.min(B.dim().h*.18,116)}}),
    pv:()=>close(pv.g,pv.g.rotation.y+pv.rotor.rotation.y-.39,.58),
    source:()=>close(lamp.g,-.94,.39),
    dmm:()=>close(dmm.g,dmm.g.rotation.y,1.19),
    light:()=>close(lm.g,lm.g.rotation.y,1.48),
    ruler:()=>{const x=X+S.dist;return {points:[[x-91,6,Z+30],[x+91,104,Z+55]],az:0,el:.072,height:.05,margin:1.05}},
    top:t=>({obj:root,az:t?-pi/2:0,el:1.556,margin:1.04})
  }});
  sync();
})();
