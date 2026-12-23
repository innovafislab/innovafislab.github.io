/* Calorímetro, balanza, fuente de seguridad y circuito de medida.
 * Todas las cotas se expresan en mm. La muestra cambia de recipiente,
 * nunca hay dos copias visibles en la misma pesada. */
(() => {
  'use strict';
  function calorimeter(ui,get,action,tick) {
    const {tr,by,rng}=MetData;
    const B=MetBench(ui,{regions:true,poster:'calorimetro',fov:36,portraitAt:.98,exposure:.99}),A=MetInstruments(B);
    const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
      foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw,attach,tube,glass,pad}=B;
    const slate=finish(0x28354a,'paint'),face=finish(0xdcdedc,'paint'),vinyl=finish(0x303034,'rubber');
    const ink='#192329',white='#eaf0ed',oxide='#b83321',blue='#133f7d';
    const mark=(p,x,y,z,w,h,str,pt,color=ink)=>label(p,w,h,x,y,z,'z',ctx=>text(ctx,str,w/2,h/2,pt,color),8);
    const at=(p,from,to,w,k)=>{
      const d=new T.Vector3().subVectors(to,from),c=from.clone().lerp(to,.5);
      const q=cyl(p,w,d.length(),k,c.x,c.y,c.z,'y',14);
      q.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return q;
    };
    function supply(){
      const g=group(root,-213,0,-170);
      for(const x of [-89,89])for(const z of [-95,95]){
        cyl(g,12,8,m.rubber,x,4,z,'y',24,10.4);
        foot(g,x,z,52,48,.84,'oval');
      }
      foot(g,0,0,326,346,.58,'box');
      box(g,227,169,235,5,slate,0,92,0);
      box(g,229,169.5,10,3.8,m.black,0,92,114);
      box(g,212,153,3,2,face,0,92,119);
      for(const s of [-1,1]){
        for(const y of [26,158])screw(g,s*96,y,120.46,2.24);
        label(g,176,87,113.58*s,91,0,s===1?'x':'-x',(ctx,w,h)=>{
          for(let j=0;j<4;j++)for(let i=0;i<32;i++){
            const l=i*5.4+2,t=1+22*j;
            ctx.fillStyle='#0c131c';ctx.fillRect(l,t,2.51,16.3);
            ctx.fillStyle='#5e6970';ctx.fillRect(l,t+16.2,2.6,.47);
          }
        },4);
      }
      for(const dz of [-76,67]){
        box(g,151,.84,30,1,m.hole,0,176.8,dz);
        for(let i=0;i<26;i++)box(g,3.4,1.5,31,.6,slate,i*5.9-74,177.15,dz,1);
      }
      box(g,162,4.7,30,1,m.black,0,177,-8);
      box(g,151,6.1,23,2,slate,0,180,-8);
      for(const x of [-72,72])screw(g,x,183,-8,2.5,'y');
      label(g,199,142,0,92,120.62,'z',(ctx,w,h)=>{
        text(ctx,tr('FUENTE DE ALIMENTACIÓN','BENCH POWER SUPPLY'),101,10,5.9,ink,740);
        text(ctx,'0 – 12 V    /    2 A     ⎓                      6 · 12 V    /    5 A     ~',101,18,4,ink);
        ctx.strokeStyle='#68767c';ctx.lineWidth=.54;ctx.strokeRect(4,97,96,42);ctx.strokeRect(123,97,71,42);
        text(ctx,tr('RED','POWER'),27,42,4.9);
        text(ctx,'6 V  /  12 V      ~      5 A',52,102,4.8);
        text(ctx,'0 – 12 V      ⎓      2 A',158,102,4.8);
        for(const [x,s] of [[15.5,'0'],[48.5,'6'],[81.5,'12'],[141,'+'],[175,'−']])text(ctx,s,x,111,5.15);
        for(const [x,name,v] of [[95,'V',12],[161,'A',2]]){
          const y=63;
          text(ctx,name,x,86.5,5.7);
          for(let i=0;i<=20;i++){
            const a=(i/20-.5)*4.63,b=i%5?2.45:4.45;
            ctx.save();ctx.translate(x,y);ctx.rotate(a);
            ctx.fillStyle=ink;ctx.fillRect(-.35,-20.4,.7,b);ctx.restore();
            if(i%5===0)text(ctx,''+(i/20*v),x+25.8*Math.sin(a),y-25.8*Math.cos(a),4.6);
          }
        }
      },5);
      // Los dos potenciómetros corresponden a la salida continua, sin usar.
      for(const x of [-4.5,61.5]){
        cyl(g,14.4,2.3,m.black,x,100,121.8,'z');
        const q=knob(g,12.6,18.3,slate,x,100,122,'z',26);
        cyl(q,10,1.4,m.grey,0,18.55,0);
        box(q,1.4,1,8,.35,m.hole,0,19.5,-8.2);
        q.rotateY(2.31);
        attach(q,'supply',()=>action('dc'));
      }
      const sw=live(group(g,-72.5,99.5,121));
      box(sw,17,26,4,2,m.rubber);
      const key=group(sw,0,0,3.28);
      box(key,13.4,21.8,8.2,1.55,m.black);
      mark(key,0,5,4.16,12,8,'I',4.72,white);mark(key,0,-5,4.16,12,8,'O',4.72,white);
      cyl(g,4.2,3,m.zinc,-72.5,135,121.5,'z');
      const pilot=mat(0x155535,.24,0,{emissive:0x5ff29d,emissiveIntensity:0});
      const led=live(ball(g,3.28,pilot,-72.5,135,123.4,16));
      led.scale.z=.53;
      function outlet(x,k) {
        const part=group(g,x,38,120.45);
        cyl(part,7.15,3.41,m.rubber,0,0,1.67,'z');
        cyl(part,6,6.2,k,0,0,4.6,'z');
        ring(part,4.87,.6,k,0,0,7.68,'z');
        cyl(part,3.21,.4,m.hole,0,0,7.74,'z');
        ring(part,2.15,.39,m.brass,0,0,7.97,'z');
      }
      function plug(x,k){
        const part=live(group(g,x,38,128.6));
        cyl(part,2.1,5.3,m.steel,0,0,1.91,'z');
        cyl(part,5.22,19,k,0,0,12.5,'z',24,5.35);
        for(let j=0;j<6;j++)ring(part,5.13,.53,k,0,0,6+j*2.35,'z',18,5);
        cyl(part,3,9,k,0,0,26.35,'z',24,4.7);
        batch(part);
        return {part,lead:d=>world(part,0,0,30+(d||0))};
      }
      for(const x of [-84,-51,-18])outlet(x,m.black);
      outlet(41.5,m.red);outlet(75.5,m.navy);
      const ac=plug(-51,m.red),zero=plug(-84,m.black);
      cyl(g,7,13,m.rubber,-56,31,-121,'z');
      cyl(g,4.5,19,m.black,-56,31,-134,'z');
      for(let j=0;j<4;j++)ring(g,4.4,.74,m.black,-56,31,-131-j*2.75,'z',20,6);
      const mains=wire(m.cord,3.12,89),port=B.port(-392,-176,3.12);
      mains.set([world(g,-56,31,-142),world(g,-56,31,-173),V(-287,17,-373),V(-343,4,-382),V(-395,3.6,-355),
        V(-422,3.38,-284),V(-419,4,-243),V(-411,12,-222),...port.entry(-.4,-1)]);
      attach(sw,'supply',()=>action('power'));
      batch(g);attach(g,'supply');
      function on(lit){
        key.rotation.x=lit?-.21:.21;
        pilot.emissiveIntensity=lit?1.31:0;
        redraw();
      }
      return {g,mains,zero,ac,on};
    }
    const source=supply();

    // Dos multímetros con el conmutador y las clavijas en escalas distintas.
    // En CA se indican valores eficaces. Los cables salen por la parte alta.
    function meter(amps,x,z) {
      const g=group(root,x,0,z),base=A.tiltStand(g,106,171,45,19,6);
      box(base,106,171,44,6,m.rubber);
      box(base,105.6,170.8,18,4,m.black,0,0,14);
      box(base,100,164,7,2.3,m.dark,0,0,21.7);
      box(base,93,43,3.8,1.5,m.grey,0,31.2,25.9);
      box(base,86,35,3.1,1.45,m.black,0,31.8,27.5);
      const screen=A.display(base,81,30,0,32.2,29.24);
      const sockets=[];
      const names=amps?['10 A','mA','COM','V Ω']:['V Ω','COM','mA','10 A'];
      const positive=0,neg=amps?2:1;
      for(let j=0;j<4;j++)sockets.push(A.socket(base,(j-1.5)*22.5,70,25,j===neg?m.black:m.red,j===positive||j===neg,pi));
      label(base,97,159,0,0,25.28,'z',ctx=>{
        names.forEach((s,j)=>text(ctx,s,48.5+(j-1.5)*22.5,18.8,3.94,j===neg?white:'#ff9687',740));
        text(ctx,'DIGITAL MULTIMETER    •    TRUE RMS',48.5,23,3.06,white);
        const dial=['OFF','2','20','200','750','10','200m','20m','2m','OFF','200','2k','20k','200k','2M','200m','2','20','200','1000'];
        for(let i=0;i<dial.length;i++){
          const a=i/10*pi;
          ctx.save();ctx.translate(48.5,112.5);ctx.rotate(a);ctx.fillStyle=white;ctx.fillRect(-.4,-30,.8,2.4);ctx.restore();
          text(ctx,dial[i],48.5+35*Math.sin(a),112.5-35*Math.cos(a),3.7,(i>0&&i<9)?'#ffd78d':white);
        }
        for(const [s,x,y] of [['V ~',81,81],['A ~',85,140],['Ω',14,141],['V ⎓',14,81]])
          text(ctx,s,x,y,5.1,x>30?'#ffcd79':white,700);
        text(ctx,'FUSED     •     CAT II   600 V',48.5,154.6,3.34,white);
      },7);
      cyl(base,26,2,m.black,0,-33,26,'z',48);
      ring(base,26.53,.61,m.zinc,0,-33,26.8,'z',56);
      const knobA=knob(base,23.5,8,vinyl,0,-33,26,'z',48);
      box(knobA,13,13.7,44,4,m.black,0,10.1,0);
      box(knobA,2,.61,12,.29,m.ivory,0,17.1,-13);
      // Índice en la misma graduación que la leyenda del selector.
      function select(range){
        const i=amps?(range?5:0):[0,2,20,200,750].indexOf(range);
        knobA.rotation.set(pi/2,0,0);
        knobA.rotateY(-i*pi/10);
      }
      select(amps?10:20);
      attach(knobA,amps?'amps':'volts',()=>action('ranges'));
      for(const s of [-1,1])for(const y of [-77,77])screw(base,s*45,y,25.16,1.8);
      batch(g);attach(g,amps?'amps':'volts');
      return {g,screen,knobA,select,red:sockets[positive],black:sockets[neg]};
    }
    const ammeter=meter(true,-212,161),voltmeter=meter(false,160,169);


    const bottom=17,inner=31.65,lidTop=123,tx=-14,tz=11.5;
    const thermoY=t=>138+2.42*(t+20);
    const innerWall=[[.01,13.4],[28,13.4],[31,14.2],[32.5,15.7],[33.4,19],[33.4,105.5],[34.2,108.7],[33.6,109.8],[32,109.5],[31.65,105.8]];
    const outerWall=[[.01,.5],[34.2,0],[37,1],[39.2,2.95],[40,6.1],[40,101.2],[40.6,104.7],[42.1,107],
      [43.1,108.7],[42.6,109.4],[41.4,109.2],[40.2,108.4],[38.3,104.4],[38.1,101.1],[38.1,7.2],[36.4,4.36],[34,2.74],[.01,2.66]];
    const flask=group(root,64,0,-59);
    const feltTexture=texture(384,192,(ctx,w,h)=>{
      const rand=rng(317);
      ctx.fillStyle='#416456';ctx.fillRect(0,0,w,h);
      const n=ctx.getImageData(0,0,w,h);
      for(let j=0;j<w*h;j++){
        const d=rand()**3*66-16;
        n.data[4*j]+=d;n.data[4*j+1]+=d;n.data[4*j+2]+=d;
      }
      ctx.putImageData(n,0,0);
      for(let i=0;i<18000;i++){
        const x=rand()*w,y=rand()*h;
        ctx.strokeStyle=i%3?'#1e322e55':'#c6cfb341';
        ctx.lineWidth=.48+rand()*.65;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+7*rand()-3.5,y+7*rand()-3.5);ctx.stroke();
      }
    });
    const fabric=mat(0xffffff,.91,0,{map:feltTexture,bumpMap:studio.grain,bumpScale:.000063,side:T.DoubleSide});
    // En el corte del Dewar se ve la imagen de las piezas sumergidas
    // a través del agua. Intersección con el cilindro, dirección de Snell
    // y profundidad representativa próxima al eje de la resistencia.
    const visibleLevel={value:0};
    function opticalColumn(mat) {
      mat.uniforms.surfaceY=visibleLevel;
      mat.uniforms.cylinder={value:new T.Vector4(flask.position.x*.001,bottom*.001,flask.position.z*.001,inner*.001)};
      mat.uniforms.cameraLens={value:B.camera.projectionMatrix};
      mat.fragmentShader=mat.fragmentShader
        .replace('uniform vec4 film;',`
          uniform float surfaceY;
          uniform vec4 cylinder;
          uniform mat4 cameraLens;
          uniform vec4 film;`)
        .replace('vec2 uv=gl_FragCoord.xy*pixelSize;',`
          vec2 uv=gl_FragCoord.xy*pixelSize;
          if(surfaceY>0.){
            vec3 q=wp-cylinder.xyz;
            float b=dot(q.xz,V.xz),dd=max(.001,dot(V.xz,V.xz));
            float det=b*b-dd*(dot(q.xz,q.xz)-cylinder.w*cylinder.w);
            if(det>0.&&b>0.){
              vec3 hit=q-V*((b-sqrt(det))/dd);
              if(hit.y>=0.&&hit.z>.003&&hit.y<surfaceY+.0012){
                vec3 normal=normalize(vec3(hit.x,0.,hit.z));
                vec3 ray=refract(-V,normal,.7502);
                float path=-.91*dot(ray.xz,hit.xz)/max(.001,dot(ray.xz,ray.xz));
                float plunge=max(.0001,-ray.y);
                path=min(path,.83*hit.y/plunge);
                vec4 projected=cameraLens*viewMatrix*vec4(cylinder.xyz+hit+ray*path,1.);
                vec2 target=projected.xy/projected.w*.5+.5;
                float mixFactor=smoothstep(.003,.006,hit.z)*smoothstep(.0,.002,hit.y);
                float band=hit.y-surfaceY;
                mixFactor*=1.-smoothstep(-.00022,.00074,band);
                offset+=mixFactor*(target-uv);
                float seam=1.-smoothstep(.0,.00115,abs(band));
                vec3 gleam=room(reflect(-V,normalize(normal+vec3(0.,.42,0.))));
                float shine=(.45*seam+.042)*mixFactor;
                c=mix(c,min(vec3(1.),gleam*.76+vec3(.11,.145,.16)),shine/max(.001,f+shine));
                f+=shine*(1.-f);
              }
            }
          }`);
    }
    function jar(){
      const g=group(flask),window=live(group(g)),rear=group(g);
      // Para inspeccionar la muestra se oculta solo el sector delantero del
      // aislante, conservando el volumen interior y las dos paredes de vidrio.
      const outside=glass(g,outerWall,{a0:.064,a1:.51,spec:.946,ro:8,wallMM:2},84);
      opticalColumn(outside.children[1].material);
      glass(g,innerWall,{a0:.07,a1:.38,spec:.5,ro:6},80);
      glass(g,[[.02,bottom],[28.8,bottom],[30.8,bottom+.7],[31.65,bottom+2.6],[31.65,105.8]],{a0:.1,spec:.41,ro:3},64);
      const rim=ring(g,40.5,1.3,studio.glass({a0:.21,spec:.6}),0,107.95,0,'y',68);
      rim.renderOrder=9;
      const wedge=1.48;
      const wrap=[[33.86,8.5],[37.31,8.5],[37.6,9.5],[37.6,96.3],[37.3,96.9],[33.86,96.9],[33.72,96.1],[33.72,9],[33.86,8.5]];
      for(const [p,a,w] of [[window,-wedge,2*wedge],[rear,wedge,2*(pi-wedge)]]){
        const cloth=new T.LatheGeometry(wrap.map(([x,y])=>new T.Vector2(x,y)),46,a,w);
        const {position,uv}=cloth.attributes;
        for(let i=0;i<position.count;i++)uv.setY(i,(position.getY(i)-8.5)/88.4);
        mesh(p,cloth,fabric,0,0,0,false);
      }
      for(const sign of [-1,1]){
        const middle=group(rear,0,0,0);middle.rotation.y=sign*wedge;
        box(middle,.38,87.7,3.8,.16,mat(0x5a7463,.8),0,52.7,35.42);
      }
      cyl(g,36.9,10.78,fabric,0,8.05,0,'y',56);
      const decal=label(window,86,78,0,53,0,'z',ctx=>{
        ctx.shadowColor='#172429a8';ctx.shadowBlur=1.9;ctx.shadowOffsetY=1.4;
        const c='#f7f5eb';
        ctx.strokeStyle=c;ctx.lineWidth=.56;ctx.strokeRect(4,26,34,37);
        text(ctx,'400',21,33,8,c,670);
        text(ctx,'mL · 3.3',21,41,4.2,c,620);
        ctx.fillStyle='#faf9ed';B.roundedRect(ctx,7.3,46,27.5,14,2.7);ctx.fill();
        text(ctx,'H₂O',20.5,53.8,6.7,'#3f5149',560);
        text(ctx,'Boro 3.3',21,69,3.6,c,520);
        // Marcas aproximadas del vaso exterior, graduadas sin el aislante.
        for(let i=1;i<=7;i++){
          const y=85.6-i*10.94;ctx.fillStyle=c;ctx.fillRect(62,y,i%2?11:21,.67);
          if(!(i%2))text(ctx,String(i*50),59,y,4.1,c,570,'right');
        }
        text(ctx,'mL',71,4,4,c,550);
      },8);
      const film=new T.PlaneGeometry(86,78,42,1),p=film.attributes.position;
      for(let i=0;i<p.count;i++){
        const a=p.getX(i)/40;
        p.setXYZ(i,40.26*Math.sin(a),p.getY(i),40.26*Math.cos(a));
      }
      decal.geometry=film;decal.renderOrder=11;
      pad(g,0,0,39.4);
      return {g,window};
    }
    const beaker=jar();

    function stopper(){
      const g=group(flask),foam=mat(0x383c3d,.82,0,{bumpMap:studio.grain,bumpScale:.0001});
      function disk(r,h,y){
        const shape=new T.Shape();
        shape.absarc(0,0,r,0,pi*2,false);
        for(const [x,z,r] of [[tx,tz,3.65],[15,11,3.28],[0,-19.8,2.06],[-9.5,-10,2.62],[9.5,-10,2.62]]){
          const hole=new T.Path();hole.absarc(x,-z,r,0,2*pi,true);shape.holes.push(hole);
        }
        const plate=new T.ExtrudeGeometry(shape,{depth:h,curveSegments:26,bevelSegments:2,bevelEnabled:true,bevelSize:.28,bevelThickness:.29});
        mesh(g,plate,foam,0,y,0).rotation.x=-pi/2;
      }
      disk(31.35,6.6,102);disk(44.75,13.55,109.13);
      ring(g,42.85,.56,vinyl,0,109.1,0,'y',56);
      // Corte para extraer el calefactor de sus dos taladros.
      box(g,1,.28,34,.13,m.hole,-9.5,123.056,-27);
      for(const [x,z,r] of [[tx,tz,3.126],[15,11,2.35]]){
        // Manguito que centra la varilla en la tapa sin impedir su carrera.
        turn(g,[[r,-2.5],[3.1,-2.5],[3.35,-1],[4.18,-.34],[4.18,1.08],[3.03,1.63],[r,1.45],[r,-2.5]],vinyl,x,lidTop,z,40);
        ring(g,4.06,.96,m.rubber,x,lidTop,z);
        ring(g,4.21,.69,vinyl,x,lidTop+1.32,z);
      }
      return batch(g);
    }
    const cover=stopper();
    function probe(){
      const g=group(flask,tx,0,tz);
      glass(g,[[.01,20.44],[2.12,21],[2.89,22.69],[2.98,29.3],[2.84,33],[3.16,34.41],[3.16,304.2],
        [3.05,306.2],[2.32,307.1],[.02,307.9]],{a0:.106,a1:.67,spec:.73,ro:10},30);
      const spirit=mat(0xc51719,.24,.08);
      turn(g,[[0,21.5],[1.3,21.94],[1.98,22.98],[2,31.25],[.57,33.2],[.02,33.2]],spirit,0,0,.38,18);
      tube(g,[[0,30.77,1.17],[0,31.72,1.87],[0,32.62,2.14],[0,33.54,2.14]],.43,spirit,10,9);
      cyl(g,2,268,m.ivory,0,168.2,-.63,'y',18);
      // Inserto opalino de la escala, anclado en el extremo sellado.
      cyl(g,3.17,1.26,m.ivory,0,302.56,0,'y',28);
      const band=label(g,5.19,173.1,0,216.14,1.49,'z',(ctx,w,h)=>{
        ctx.fillStyle='#f0eee3';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#cccbc0';ctx.fillRect(2.26,0,.67,h);
        for(let j=-105;j<=230;j++){
          const v=j/5,y=216.14+h/2-thermoY(v);
          const len=j%5===0?1.69:Math.abs(j%5)===2?1.08:.79;
          ctx.fillStyle='#191914';ctx.fillRect(3.13,y-.062,len,.124);
          if(j%25===0)text(ctx,''+v,1.07,y,1.44,'#1c1e1b',690);
        }
        text(ctx,'°C',2.62,2.64,2.48,'#841e1c');
      },15,true);
      cyl(g,.41,169,m.grey,0,216,1.76,'y',10);
      const column=live(cyl(g,.43,1,spirit,0,70,2.14,'y',12));
      const cap=live(ball(g,.43,spirit,0,70,2.14,12));
      const set=T=>{
        const top=thermoY(T),h=top-32.45;
        column.scale.y=h;column.position.y=32.45+h/2;
        cap.position.y=top;redraw(false,[46,26,-52,55,306,-41]);
      };
      batch(g);attach(g,'therm');
      return {g,set};
    }
    const thermometer=probe();
    function stirring(){
      const g=live(group(flask,15,0,11));
      const glassMat=studio.glass({a0:.225,a1:.74,spec:1.03});
      const shape=[[0,219,0],[0,38,0],[0,29,0],[-.65,26,0],[-2.2,24,0],[-5,23,0],[-15,23,0]];
      tube(g,shape,2.38,glassMat,52,14).renderOrder=12;
      ball(g,2.38,glassMat,0,219,0,14).renderOrder=12;
      ball(g,2.38,glassMat,-15,23,0,12).renderOrder=12;
      tube(g,shape,1.92,flat(0xc4e4e6,{transparent:true,opacity:.27,depthWrite:false}),38,10).renderOrder=10;
      attach(g,'jar',()=>action('stir'));
      return g;
    }
    const rod=stirring();

    function resistor(){
      const g=group(flask,0,0,-10),output=[];
      box(g,36,14,14,1,vinyl,0,129,0);
      for(const s of [-1,1]){
        const x=s*9.5,y=29.54;
        cyl(g,1.71,90,m.steel,x,74.54,0);
        cyl(g,2.05,5,m.zinc,x,121.6,0);
        cyl(g,2.27,3.24,m.brass,x,y+.55,0);
        screw(g,x,y,2.23,1.75);
        cyl(g,5.17,8,m.black,x,139,0);
        ring(g,3.38,.71,m.brass,x,143.24,0);
        const k=s===-1?m.red:m.black;
        for(const i of [0,1]){
          // Bornes apilables. La conexión inferior conduce la corriente y
          // la superior toma la diferencia de potencial sobre la resistencia.
          const h=144+i*17.4;
          const collar=group(g,x,h+8.9,0);
          collar.rotation.y=i?s*pi/2:pi;
          cyl(g,1.99,5,m.chrome,x,h,0);
          cyl(g,5.07,15.1,k,x,h+8.8,0);
          cyl(collar,4.7,13,k,0,0,7,'z');
          for(let j=0;j<4;j++)ring(collar,4.43-j*.18,.55,k,0,0,12+j*1.72,'z',18,5);
          cyl(collar,3.14,7.57,k,0,0,16.54,'z',22,4.04);
          cyl(g,2.47,.56,m.hole,x,h+16.58,0);
          ring(g,2.15,.22,m.brass,x,h+16.9,0);
          output.push(len=>world(collar,0,0,20+(len||0)));
        }
      }
      const path=[];
      for(let i=0;i<=162;i++){
        const u=i/162,a=u*18*pi;
        path.push([(u-.5)*17,29.54+2.51*Math.sin(a),2.51*Math.cos(a)]);
      }
      tube(g,path,.425,mat(0x897262,.28,.7),168,8);
      batch(g);return {g,fromA:output[0],toV:output[1],zero:output[2],common:output[3]};
    }
    const heater=resistor();
    attach(flask,'jar');


    // Vaho irregular y gotas en la pared exterior del vaso de pesada.
    // La altura depende de la carga. Al vaciarlo, el cristal recupera
    // poco a poco la transparencia. Efecto óptico, sin masa añadida.
    const frost={value:new T.Vector3()};
    function coldGlass(mat){
      mat.uniforms.frost=frost;
      mat.vertexShader='varying vec3 localPos;\n'+mat.vertexShader
        .replace('wp=p.xyz;', 'wp=p.xyz; localPos=position;');
      mat.fragmentShader='varying vec3 localPos; uniform vec3 frost;\n'+mat.fragmentShader
        .replace('vec3 behind=texture2D',`
        if(frost.y>.002&&localPos.y<77.&&localPos.y>2.&&length(localPos.xz)>30.){
          vec2 pos=vec2(atan(localPos.x,localPos.z)*37.,localPos.y);
          vec3 rough=texture2D(noiseMap,pos*.018).rgb-.5;
          vec3 powder=texture2D(noiseMap,pos*.0022).rgb-.5;
          float d=frost.x-pos.y+powder.r*9.+rough.r*4.;
          float haze=smoothstep(-10.,10.,d)*frost.y;
          float fog=clamp(.24+.38*rough.g+.32*powder.g,.0,.48);
          vec2 cell=pos*vec2(.73,.64);
          vec3 seed=texture2D(noiseMap,(floor(cell)+.5)/256.).rgb;
          vec2 q=fract(cell)-.5-(seed.xy-.5)*.48;
          float rad=.04+.23*pow(seed.b,3.);
          float drop=1.-smoothstep(rad*.5,rad,length(q));
          float glint=1.-smoothstep(.0,.11,length(q-vec2(-.42,.34)*rad));
          vec3 mist=mix(vec3(.74,.816,.855),vec3(.91,.935,.97),frost.z);
          mist+=drop*(.19*powder.g-.33*q.y/rad-.09)+.30*glint;
          float layer=haze*clamp(fog+drop*.27+glint*.76,.0,.93);
          offset+=haze*gain*gl_FragCoord.w*(rough.xy*.47+q*drop*1.6);
          c=mix(c,mist,layer/(layer+f+.0001));
          f+=layer*(1.-f);
        }
        vec3 behind=texture2D`);
    }
    function balance(){
      const g=group(root,289,0,-87);
      for(const x of [-60,60])for(const z of [-77,77]){
        cyl(g,8,7.7,m.rubber,x,3.85,z);foot(g,x,z,33,34,.59);
      }
      foot(g,0,0,239,284,.57,'box');
      box(g,157,31,195,7.7,m.grey,0,22.7,0,3);
      box(g,158,5,196,2.1,slate,0,30,0);
      box(g,158.2,19.1,196.1,6.1,m.ivory,0,39.3,0,3);
      cyl(g,66,2,m.zinc,0,49,-24,'y',64);
      cyl(g,34,6,m.black,0,52.7,-24);
      turn(g,[[0,55],[61.5,55],[64,56.9],[64,62],[63,63],[61.8,62.88],[60.4,61.3],[.01,61.3]],
        mat(0xe2e1d8,.29,.88),0,0,-24,72);
      const slope=group(g,0,49,67);
      slope.rotation.x=-.028;
      box(slope,142,40,4,1,m.navy,0,0,0).rotation.x=pi/2;
      box(slope,77,2,27,1,m.black,-13,2.31,0);
      const display=A.display(slope,72,23,-13,3.58,0,'y');
      label(slope,77,6,-13,2.19,16.3,'y',ctx=>text(ctx,'MAX  500 g        d = 0.01 g',38.5,3.3,3.45,white),9);
      const tara=live(group(slope,49,0,0));
      box(tara,28,5.2,19,2.18,m.yellow,0,3.7,0);
      label(tara,27,10,0,6.53,0,'y',ctx=>text(ctx,'TARE',13.5,5.2,5.45,ink),8);
      attach(tara,'balance',()=>action('tare'));
      const power=group(slope,-61,0,0);
      box(power,13.2,5,13.2,2,m.red,0,3.62,0);
      label(power,12,10,0,6.27,0,'y',ctx=>text(ctx,'I/O',6,5.2,4.2,white));
      attach(power,'balance',()=>action('scale'));
      const cup=group(g,0,61.2,-24);
      const shell=[[.02,1],[29,.72],[33,.1],[35,.73],[35.7,2.54],[40.55,77],[41.74,78.69],[41.7,80],[40.42,80.34],
        [39.34,78.87],[38.89,76.4]];
      const walls=glass(cup,shell,{a0:.103,a1:.64,spec:.94,ro:8,wallMM:1.55});
      coldGlass(walls.children[1].material);
      glass(cup,[[.02,2.79],[32,2.79],[34.2,3.44],[34.48,6],[38.89,76.4]],{a0:.08,spec:.45,ro:5});
      foot(cup,0,0,110,110,.42,'ring',.14);
      const markings=label(cup,46,66,0,36,0,'z',ctx=>{
        for(let i=1;i<=5;i++){
          const r=34.28,s=(38.89-r)/(76.4-2.79);
          const height=(Math.cbrt(r**3+3*s*50000*i/pi)-r)/s;
          const y=69-2.79-height;
          ctx.fillStyle='#174778';ctx.fillRect(22,y,.56+17,.46);
          text(ctx,String(i*50),18.6,y,4.8,'#174778',620,'right');
        }
        text(ctx,'mL',30,58.4,4.33,'#174778');
      },10);
      const film=new T.PlaneGeometry(46,66,24,1),p=film.attributes.position;
      for(let i=0;i<p.count;i++){
        const a=p.getX(i)/38+.29,r=35.82+(p.getY(i)+33.46)*4.85/74.46;
        p.setXYZ(i,r*Math.sin(a),p.getY(i),r*Math.cos(a));
      }
      markings.geometry=film;markings.renderOrder=10;
      batch(g);attach(g,'balance');
      return {g,cup,display,wall:walls.children[1]};
    }
    const scale=balance();

    function watch(){
      const g=group(root,316,0,127);
      const p=group(g,0,12,0);
      p.rotation.x=-pi/2;p.rotation.z=-.22;
      const shell=finish(0xb72d1e,'rubber');
      cyl(p,33,1.6,m.rubber,0,0,-11.2,'z',44);
      cyl(p,38,21,shell,0,0,0,'z',56,36);
      ring(p,35,3.45,shell,0,0,9.3,'z',64);
      cyl(p,32.15,3.4,m.black,0,0,10.64,'z',64);
      cyl(p,30,2,m.ivory,0,0,12.58,'z',64);
      foot(g,0,0,117,112,.64);
      for(const a of [-.72,.72]){
        const u=group(p);
        u.rotation.z=a;
        cyl(u,5.9,5,m.zinc,0,39,0);
        const j=group(u,0,42,0);
        attach(j,'clock',()=>action(a>0?'reset':'clock'));
        box(j,17.2,8,12.9,3.1,m.black);
        for(let i=-2;i<=2;i++)box(j,1.3,1,9,.36,slate,2.3*i,4,0);
      }
      box(p,55,22,2.65,1.3,m.rubber,0,1.9,14);
      label(p,36,16,0,-17.5,13.77,'z',ctx=>{
        text(ctx,'1 / 100 s',18,3.7,3.28);text(ctx,'STOPWATCH',18,8.35,3.74);
      },10);
      mark(p,-13.1,17,13.74,19,6,'RESET',2.92);
      mark(p,13.1,17,13.74,19,6,'START',2.92);
      ring(p,4.77,1.76,m.rubber,0,-40,1.3,'z',20);
      const t=texture(524,187,()=>{});
      const lcd=plane(p,52.4,18.7,flat(0xffffff,{map:t}),0,1.9,15.51);
      let prev=-1;
      function write(time){
        const q=Math.floor(time*100+.5);
        if(prev===q)return;
        prev=q;
        const x=t.image.getContext('2d');
        const b=x.createLinearGradient(0,0,0,187);
        b.addColorStop(0,'#677261');b.addColorStop(.14,'#a8b598');b.addColorStop(.8,'#b3bfa8');b.addColorStop(1,'#9aa98e');
        x.fillStyle=b;x.fillRect(0,0,524,187);
        const mins=String(Math.floor(q/6000)).padStart(2,'0'),secs=String(Math.floor(q/100)%60).padStart(2,'0');
        const k=mins.length;
        text(x,'MIN',88,26,28);text(x,'SEC',272,26,28);text(x,'1/100',455,26,26);
        A.digits(x,mins,6,56,158,108,k);
        for(const y of [81,137]){x.fillStyle='#2d392e';x.beginPath();x.arc(178,y,6,0,pi*2);x.fill()}
        A.digits(x,secs,190,56,164,108,2);
        x.fillStyle='#2c352d';x.fillRect(356,146,11,11);
        A.digits(x,String(q%100).padStart(2,'0'),373,82,141,82,2);
        t.needsUpdate=true;redraw(false,lcd);
      }
      batch(g);attach(g,'clock');
      return {g,write};
    }
    const timer=watch();


    const ice=MetCrystals(B,flask,scale.cup,bottom);
    function water(){
      const g=group(flask,0,bottom,0);
      const liquid=mat(0x8db8c6,.18,.02,{transparent:true,opacity:.135,side:T.FrontSide,depthWrite:false});
      const outer=cyl(g,inner-.18,1,liquid,0,.5,0,'y',60,inner-.18,true);outer.renderOrder=3;
      const surface=group(g);
      const skin=cyl(surface,inner-.19,.2,mat(0x95c6d6,.097,.06,{transparent:true,opacity:.28,depthWrite:false}),
        0,-.17,0,'y',60);
      skin.renderOrder=4;
      const reflection=glass(surface,[[.02,0],[12,.05],[29.21,.04],[30.4,.33],[31.49,1.43]],{a0:.092,a1:.63,spec:1.04,ro:5},54);
      const rim=ring(surface,31.05,.51,flat(0xdff4fd,{transparent:true,opacity:.64,depthWrite:false}),0,.93,0,'y',56);
      rim.renderOrder=6;
      const waves=[0,1].map(()=>{
        const o=ring(surface,1,.028,flat(0xe4f8ff,{transparent:true,opacity:.45,depthWrite:false}),14,.32,10,'y',34,5);
        o.renderOrder=6;return o;
      });
      function level(h){
        g.visible=h>.14;
        visibleLevel.value=g.visible&&!beaker.window.visible?h*.001:0;
        outer.scale.y=Math.max(.05,h);
        outer.position.y=h*.5;surface.position.y=h;
      }
      function wave(f){
        for(const [j,o] of waves.entries()){
          const a=(f+j*.5)%1;
          o.visible=f>0&&f<1;
          o.scale.setScalar(3.2+a*9.56);
          o.material.opacity=.55*(1-a);
        }
      }
      return {g,level,wave};
    }
    const liquid=water();
    function contents(s,state) {
      const transfer=['ready','heat','done'].includes(s.mode)&&!s.M.extended;
      const pan=s.mode==='weighed'&&!s.M.extended;
      const m=s.p.mass;
      const fraction=transfer?state.liquid:0;
      ice.g.visible=pan||transfer&&fraction<1;
      liquid.level(pan||transfer?ice.update(transfer,m,fraction):0);
      const wet=pan?1:transfer?Math.round(36*Math.max(0,1-s.time/180)**2)/36:0;
      if(frost.value.y!==wet||frost.value.x!==m*.456+3.1){
        frost.value.set(m*.456+3.1,wet,Math.min(1,-s.p.t0/12));
        redraw(false,scale.wall);
      }
      if(s.scaleOff)scale.display.write('');
      else scale.display.write(s.mode==='tare'||s.M.extended?'63.74':pan?m.toFixed(2):'0.00','g',s.mode==='tare'||s.M.extended?'':'NET',5);
    }


    const leads={
      live:wire(m.lead,1.96,86),toA:wire(m.lead,1.96,94),zero:wire(m.cord,2.01,123),
      toV:wire(m.lead,1.93,86),common:wire(m.cord,1.96,86)
    };
    let lastTap=0;
    function cableLayout(volts){
      const tap=volts===12?12:6;
      if(lastTap===tap)return;
      source.ac.part.position.x=tap===12?-18:-51;
      const a=source.ac.lead,b=ammeter.red;
      leads.live.slack(477,t=>[
        a(),a(21),V(a().x-17,29,39),V(-312-t*.3,8.2,51),V(-342-t,2.44,75),
        V(-352-t,2.29,115),V(-325-t,3.3,143),V(-294,30,118),V(-286,80,74),
        V(-266,116,53),b(20),b()
      ],0,110);
      if(!lastTap)insert(0);
      lastTap=tap;
    }
    const holders=[cover,thermometer.g,heater.g,rod];
    const flexible=[leads.toA,leads.zero,leads.toV,leads.common];
    // Las bananas permanecen enchufadas mientras se asienta la tapa.
    // La comba cambia hasta recuperar la longitud real de cada cable.
    let lift=-1;
    function insert(h){
      if(h===lift)return;
      lift=h;
      for(const o of holders)o.position.y=h;
      const fit=(wire,L,path)=>h?wire.slack(L,u=>path(-u),-1.4,.15):wire.set(path(0));
      const c=ammeter.black,d=heater.fromA;
      fit(leads.toA,500.69,t=>[
        c(),c(17),c(40).add(V(14,-17+14*t,0)),V(-132,32+74*t,28),V(-76,44+86*t,-6),
        V(-42,55+.52*h+48*t,-80),V(-20,84+.78*h+38*t,-128+35*t),
        V(13,128+.93*h+18*t,-145+26*t),d(32),d(12),d()
      ]);
      const e=source.zero.lead,f=heater.zero;
      // El retorno baja inmediatamente al tablero, bajo la punta roja.
      // Deja a la vista las bornas y los dos mandos de la fuente.
      fit(leads.zero,728.39,t=>[
        e(),e(13),V(-296,34,19),V(-289,18,24),V(-269,5,21),V(-237,2.43,14),
        V(-191,2.36,4),V(-136,2.36,2),V(-90,2.52,-12),V(-56,7+.14*h,-54),
        V(-34,28+.32*h,-127+16*t),V(-5,47+.46*h,-189+51*t),V(43,69+.61*h,-225+69*t),
        V(85,106+.82*h,-213+59*t),V(90,139+.95*h,-162+26*t),f(37),f(18),f()
      ]);
      const v=voltmeter.red,w=heater.toV;
      fit(leads.toV,562.57,t=>[
        v(),v(19),V(120,88+6*t,36),V(121,23+18*t,9),V(99,2.24+12*t,-4+8*t),
        V(38,2.24+14*t,-4+12*t),V(-39+37*t,10+19*t,-10+4*t),V(-62+39*t,60+.37*h,-22),
        V(-61+41*t,131+.81*h,-54),V(-19+15*t,162+h,-64),w(18),w()
      ]);
      const j=voltmeter.black,k=heater.common;
      fit(leads.common,322.71,t=>[
        j(),j(12),V(160,93+34*t,42),V(182,57+87*t,11),V(185,65+.45*h+74*t,-33),
        V(159,132+.87*h+33*t,-53),V(134,164+h,-67),k(16),k()
      ]);
    }
    const home=t=>({obj:[source.g,flask,ammeter.g,voltmeter.g,scale.g,timer.g],az:t?.965:-.129,
      el:t?.907:.573,margin:1.034,height:.1});
    const views={
      '':home,
      weigh:()=>{
        const pts=[[-65,42,86],[65,42,86],[-41,159,-57],[41,159,-57],[0,166,-65]];
        return {points:pts.map(p=>world(scale.g,...p)),az:scale.g.rotation.y-.154,el:.55,height:.101,margin:1.074};
      },
      charge:()=>({points:[[20,3,-23],[108,3,-23],[21,137,-92],[107,137,-92]],
        az:-.303,el:.35,height:.071,margin:1.048}),
      seat:()=>({points:[[18,1,-17],[110,1,-17],[19,189,-95],[109,189,-95]],
        az:-.182,el:.279,height:.089,margin:1.024}),
      supply:()=>({points:[[-329,4,-49],[-97,4,-49],[-329,183,-51],[-97,183,-51]],el:.524,az:-.394,height:.088,margin:1.13}),
      balance:t=>({obj:scale.g,el:.742,az:t?.78:.21,height:.066,margin:1.14}),
      jar:()=>({points:[[15,0,-103],[111,0,-14],[17,202,-85],[116,202,-15]],az:-.13,el:.332,height:.099,margin:1.08}),
      coil:()=>({points:[[29,6,-82],[99,8,-33],[29,84,-68],[99,92,-34]],az:-.12,el:.142,height:.047,margin:1.052}),
      therm:()=>{
        const s=get(),temp=s.M.extended||!['ready','heat','done'].includes(s.mode)?22:s.series.reading(s.time);
        const y=thermoY(temp);
        return {points:[[47,y-19,-50],[54,y+19,-42]],az:0,el:.035,height:y/1000,margin:1.046};
      },
      amps:()=>({obj:ammeter.g,az:0,el:1.21,margin:1.031}),
      volts:()=>({obj:voltmeter.g,az:0,el:1.21,margin:1.031}),
      clock:t=>({obj:timer.g,az:t?.89:.22,el:1.445,margin:1.034}),
      top:t=>({obj:root,az:t?pi/2:0,el:1.549,margin:1.03})
    };
    function layout(tall){
      const s=get();
      cableLayout(s.p.volt);
      scale.g.rotation.y=tall?.65:0;
      timer.g.rotation.y=tall?.69:0;
      redraw(true);
    }
    let prevT,prevCut,prevLit,stirPhase=0,lastTime=0;
    function draw(full=false) {
      const s=get(),M=s.M,st=M.state(s.time);
      const connected=!M.extended&&s.mode==='heat'&&!s.isolated;
      const installed=!M.extended&&['ready','heat','done'].includes(s.mode);
      if(!installed&&stirPhase){
        stirPhase=rod.rotation.y=rod.position.y=0;liquid.wave(0);
      }
      const temperature=installed?s.series.reading(s.time):22;
      const cut=s.cut&&!M.extended;
      if(full||prevLit!==connected){
        const {V,A,digits}=M.ranges;
        ammeter.select(A);voltmeter.select(V);
        if(A)ammeter.screen.write((connected?M.observedI:0).toFixed(2),'A','AC   ~');
        else ammeter.screen.write('');
        if(V)voltmeter.screen.write((connected?M.V:0).toFixed(digits),'V','AC   ~');
        else voltmeter.screen.write('');
        source.on(connected);prevLit=connected;
      }
      if(full||prevCut!==cut){
        beaker.window.visible=!cut;
        prevCut=cut;redraw(true);
      }
      if(full||temperature!==prevT){
        thermometer.set(temperature);prevT=temperature;
        if(B.view()==='therm')B.focus('therm',true);
      }
      contents(s,st);
      timer.write(installed?s.time:0);
      if(full){cableLayout(s.p.volt);redraw(true)}
    }
    // Dos primeros planos. Durante la carga el recipiente está abierto.
    // La inserción de las sondas empieza cuando ha llegado el último grano.
    const still=matchMedia('(prefers-reduced-motion: reduce)');
    let shot=null;
    const ease=x=>x*x*x*(10+x*(6*x-15));
    function present(on){
      for(const o of holders)o.visible=on;
      for(const w of flexible)w.visible(on);
      scale.cup.visible=on;
    }
    function charge(jar){
      if(still.matches||!B.renderer)return;
      const mass=get().p.mass,pour=ice.pour(jar,mass);
      const old=['stage','phase','hint','temp','energy'].map(id=>[by(id),by(id).textContent]);
      const until=pour.end+.12;
      shot={jar,pour,old,mass,until,end:until+(jar?1.39:.45),t:0,stamp:-1,after:B.view()};
      by('stage').textContent=jar?tr('Paso al calorímetro','Transfer to the vessel'):tr('Pesada del hielo','Weighing ice');
      by('hint').textContent=tr('Toca el montaje para omitir la animación.','Tap the setup to skip the animation.');
      if(jar){
        present(false);
        by('phase').textContent=tr('Masa pesada','Weighed mass');
        by('temp').textContent=MetData.fmt(mass,2)+' g';
        by('energy').textContent=tr('Fuente apagada','Power off');
        scale.display.write('-63.74','g','NET',5);
      }
      showCharge();
    }
    function showCharge(){
      const {jar,pour,t,until,mass}=shot;
      const closing=jar&&t>=until;
      B.moveTo(B.pose(closing?'seat':jar?'charge':'weigh'),true);
      if(closing){
        if(!cover.visible){
          present(true);scale.display.write('0.00','g','NET',5);
          by('stage').textContent=tr('Colocación de la tapa','Fitting the lid');
        }
        insert(102*(1-ease(Math.min(1,(t-until)/1.22))));
      }
      const net=pour.at(t);
      if(!jar&&(t-shot.stamp>.1||net===mass&&shot.stamp<pour.end)){
        shot.stamp=t;
        scale.display.write(net.toFixed(2),'g','NET',5);
        frost.value.set(net*.456+3.1,Math.min(1,net/33),frost.value.z);
        by('temp').textContent=MetData.fmt(net,2)+' g';
      }
      redraw(closing);
    }
    function stop(instant=true){
      if(!shot)return;
      const {jar,pour,old,after}=shot;
      shot=null;pour.at(Infinity);
      if(jar){present(true);insert(0)}
      for(const [el,label] of old)el.textContent=label;
      draw(true);B.focus(after||'',instant);
    }
    // Cualquier mando termina el plano sin volver a pesar ni adelantar
    // el cronómetro. Un gesto sobre el lienzo no acciona un botón oculto.
    const skip=e=>{
      if(!shot)return;
      stop();
      e.stopImmediatePropagation();
      if(e.cancelable)e.preventDefault();
    };
    for(const ev of ['pointerdown','wheel'])ui.scene.addEventListener(ev,skip,{capture:true,passive:false});
    ui.scene.addEventListener('keydown',()=>stop(),true);
    for(const ev of ['click','change','input'])document.addEventListener(ev,()=>stop(),true);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
    function stir(){if(!stirPhase)stirPhase=.01;redraw()}
    function animate(dt,ts) {
      if(shot){
        shot.t+=Math.min(.125,dt);
        if(shot.t<shot.end&&!still.matches){showCharge();return true}
        stop(false);
      }
      const more=tick(dt,ts);
      if(stirPhase>0){
        stirPhase=Math.min(1,stirPhase+dt*1.07);
        const u=Math.sin(pi*stirPhase);
        rod.position.y=8.5*u*u;
        // Con hielo la carrera es axial. El codo puede girar libremente
        // una vez que la resistencia queda rodeada de agua.
        const s=get(),free=s.M.state(s.time).liquid>=1;
        rod.rotation.y=free?.398*Math.sin(stirPhase*4*pi)*u:0;
        liquid.wave(stirPhase);
        redraw(false,[17,0,-107,111,235,-10]);
        if(stirPhase>=1){stirPhase=0;rod.position.y=rod.rotation.y=0}
      }
      return more||!!stirPhase;
    }
    B.ambient('calorimetro',source.g,ammeter.g,voltmeter.g,heater.g,cover,scale.g,timer.g);
    B.start({views,layout,tick:animate,moving:()=>!!shot,framing:()=>!!shot});
    const original=ui.onView;
    ui.onView=k=>{
      if(k==='coil'&&!get().cut)action('cut');
      original(k);
    };
    draw(true);
    return {B,draw,stir,charge,stop};
  }
  window.MetCalorimeter=calorimeter;
})();
