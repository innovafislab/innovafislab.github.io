/* Ensayo del pluviómetro de balancín por caudal conocido.
 * Las piezas se expresan en milímetros. Todos los movimientos y visores
 * dependen del instante del ensayo y del volumen calculado en idf.js. */
(() => {
  'use strict';
  function build(ui,get,act,tick){
    const R=MetIDF,{tr,fmt}=MetData;
    const B=MetBench(ui,{regions:true,poster:'pluviometro',fov:34,portraitAt:.938,near:.022,exposure:.996});
    const A=MetInstruments(B);
    const {T,pi,rad,V,m,group,live,root,mat,flat,finish,mesh,box,cyl,ball,ring,turn,
      label,text,texture,world,foot,wire,attach,redraw,studio,knob,screw,batch,tube,plane,lin,glass,lathe}=B;
    const white=finish(0xdcdedc,'paint'),enamel=finish(0x596875,'paint'),meterCase=finish(0x30404f,'rubber');
    const slate=finish(0x465366,'paint'),coat=finish(0xe4e2d7,'paint'),cast=finish(0x787f84,'metal');
    const anodized=mat(0xbcc0bc,.32,.78,{bumpMap:studio.grain,bumpScale:.000021});
    const red=mat(0x9a3326,.245,.31),rim=mat(0xe0e2e1,.205,.86);
    const green=finish(0x24604b,'paint'),brass=mat(0xb58a4a,.27,.87);
    const ink='#182831',blue='#244d77',cream='#edf1e9';
    const G=group(root,-52,0,-13),pivot=239,top=393,lip=Math.sqrt(20000/pi);
    const head=group(G,-34,0,9),rodX=-165,rodZ=-88;
    const glassOuter={a0:.077,a1:.63,spec:.79,ro:8};
    function bar(g,a,b,r,k,n=18){
      const start=V(...a),end=V(...b);
      const c=start.clone().lerp(end,.5),d=end.sub(start);
      const o=cyl(g,r,d.length(),k,c.x,c.y,c.z,'y',n);
      o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
    }
    function arc(g,points,k,a,b,n=48){
      const vs=points.map(([r,y])=>new T.Vector2(r,y));
      return mesh(g,new T.LatheGeometry(vs,n,a,b-a),k);
    }
    function pedestal(){
      const g=group(G);
      for(const x of [-176,302])for(const z of [-129,146]){
        foot(g,x,z,68,60,.72);
        cyl(g,15.87,8,m.black,x,4,z,'y',24,14);
        ring(g,14.4,1,m.rubber,x,2.1,z);
      }
      foot(g,63,8,684,413,.44,'box');
      box(g,526,17,318,6,enamel,63,16.41,8);
      box(g,520,5.25,313,2.4,coat,63,25.9,8);
      for(const x of [-180,303])for(const z of [-129,146])screw(g,x,28.46,z,3.8,'y');
      label(g,343,15,62,16,167.12,'z',ctx=>{
        text(ctx,tr('HIDROLOGÍA     /     CALIBRACIÓN POR CAUDAL','HYDROLOGY     /     FLOW CALIBRATION'),171.5,7.44,6.1,cream,660);
      },4);
      cyl(g,23.3,18.3,slate,rodX,37.5,rodZ);
      for(const a of [0,2*pi/3,4*pi/3])screw(g,rodX+16*Math.sin(a),46.7,rodZ+16*Math.cos(a),3.37,'y');
      cyl(g,14.8,13,m.zinc,rodX,53,rodZ);
      cyl(g,9.24,664,m.steel,rodX,389,rodZ);
      cyl(g,9.24,5.4,m.black,rodX,722,rodZ);
      ring(g,8.2,1.08,m.black,rodX,724.5,rodZ);
      function clamp(y,upper){
        const part=group(g,rodX,y,rodZ);
        part.rotation.y=Math.atan2(131,97);
        cyl(part,18.8,38,cast,0,0,0);
        box(part,28.5,37,42,5,cast,0,0,19);
        for(const x of [-1,1])ring(part,10.48,.9,m.steel,0,18.83*x,0);
        cyl(part,4.14,19,m.zinc,-21,0,0,'x');
        const lock=knob(part,12.3,13.7,m.black,-30,0,0,'x',22);
        lock.rotateZ(pi);
        const length=Math.hypot(131,97)-60.22;
        cyl(part,6,9,m.zinc,0,0,43.32,'z');
        cyl(part,5.29,length-43,m.steel,0,0,(length+43)/2,'z');
        cyl(part,7.3,16,cast,0,0,length-3,'z');
        if(upper){
          box(part,25,18.12,8,2,cast,0,0,length);
          for(const x of [-8,8])screw(part,x,0,length-4,2.61,'-z');
        }else box(part,24.5,11,16,1.8,cast,0,0,length-2);
      }
      clamp(492,false);clamp(656,true);
      // Aro inferior con apoyo de caucho, más una abrazadera a media altura.
      const support=group(head);
      turn(support,[[39,487],[62,487],[63,488.5],[63,494],[62,495],[39,495],[39,487]],cast,0,0,0,64);
      ring(support,53.8,2.82,m.rubber,0,496,0,'y',72);
      turn(support,[[60,647.5],[62,647.5],[62,664.5],[60,664.5],[60,647.5]],cast,0,0,0,64);
      for(const y of [650,661])ring(support,59.64,1.63,m.rubber,0,y,0,'y',60);
      for(const s of [-1,1])box(support,2.1,16.7,13,1.01,cast,s*3,656,-67.5);
      cyl(support,2.66,17,m.steel,0,656,-70,'x',12);
      cyl(support,5.1,5.8,m.zinc,6.7,656,-70,'x',6);
      screw(support,-8.4,656,-70,4.5,'-x');
      // Paso sellado del mástil a través de la cubeta de recogida.
      cyl(g,43.5,3.6,m.zinc,0,30.1,0,'y',56);
      cyl(g,30,133,anodized,0,98,0,'y',56);
      ring(g,32.4,2.7,m.rubber,0,34.2,0,'y',44);
      cyl(g,38,69,enamel,0,132.5,0,'y',56);
      ring(g,37,2,m.zinc,0,99.5,0);
      for(const x of [-1,1]){
        cyl(g,5.5,14,m.steel,x*36,119,0,'x',12);
        cyl(g,7.3,5,m.zinc,x*45,119,0,'x',6);
        screw(g,x*47,119,0,4,x>0?'x':'-x');
      }
      label(g,40,17,0,132,38.39,'z',ctx=>text(ctx,'Ø 60',20,8.51,6,cream),5);
      batch(support);batch(g);return {g,support};
    }
    const stand=pedestal();

    function waterCylinder(g,y,r,baseRadius=0){
      const tint=mat(0x82bbcb,.122,.01,{transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide});
      const shell=cyl(g,r,1,tint,0,y,0,'y',72,r,true);shell.renderOrder=3;
      const surf=group(g);
      const disk=mesh(surf,new T.RingGeometry(baseRadius||.001,r,72),
        mat(0xa6d7dc,.127,.21,{transparent:true,opacity:.53,depthWrite:false,side:T.DoubleSide}),0,0,0,false);
      disk.rotation.x=-pi/2;disk.renderOrder=4;
      glass(surf,[[baseRadius||.01,.07],[r-2,.07],[r-.61,.5],[r,1.46]],{a0:.099,a1:.68,spec:.93,ro:5},72);
      const rim=ring(surf,r-.38,.33,flat(0xe3f5fd,{transparent:true,opacity:.79,depthWrite:false}),0,.93,0,'y',72);
      rim.renderOrder=6;
      return h=>{
        shell.visible=surf.visible=h>.02;
        shell.scale.y=Math.max(h,.01);shell.position.y=y+h/2;
        surf.position.y=y+h;
      };
    }
    function recovery(){
      const g=group(G);
      glass(g,[[30.16,28.59],[121,28.6],[126,29],[129,30.44],[130,33],[130,84.6],
        [129.8,86],[127.26,86],[126.59,85]],{...glassOuter,wallMM:3.1},82);
      glass(g,[[30.12,32],[122,32.12],[125.24,32.79],[126.54,34]],{ro:3,spec:.6});
      foot(g,0,0,408,407,.45,'ring',28.63);
      const level=waterCylinder(g,32.18,126.31,30.1);
      const labelA=group(g);
      labelA.rotation.y=-.61;
      const grad=label(labelA,44,48,0,55,0,'z',ctx=>{
        for(let i=1;i<=8;i++){
          const y=79-32.18-i*250000/(pi*(126.31**2-30.1**2));
          ctx.fillStyle=blue;ctx.fillRect(22,y,i%2?7.53:13.33,.58);
          if(!(i%2))text(ctx,String(i*250),20,y,4.5,blue,630,'right');
        }
        text(ctx,'mL',4.6,6.8,4,blue);
      },8);
      wrap(grad,44,48,130.3);grad.renderOrder=10;
      attach(g,'tray');
      return {g,fill:ml=>level(ml*1000/(pi*(126.31**2-30.1**2)))};
    }
    function wrap(o,w,h,r){
      const film=new T.PlaneGeometry(w,h,40,1),p=film.attributes.position;
      for(let j=0;j<p.count;j++){
        const a=p.getX(j)/r;
        p.setXYZ(j,r*Math.sin(a),p.getY(j),r*Math.cos(a));
      }
      o.geometry=film;
    }
    const tray=recovery();


    const jetY=424;
    function reservoir(){
      const g=group(head);
      const shell=[[3.44,490],[10.5,490],[12,497],[20.6,499],[51,499],[56,500],
        [58.77,503],[59.43,508],[59.43,713],[58.41,722],[55.67,726],[28,734],[23,737],
        [22.7,745],[25.5,746],[25.1,750],[23.6,751.4],[19.1,751.3],[18.75,745]];
      glass(g,shell,{...glassOuter,wallMM:2.79},88);
      glass(g,[[3.41,494],[3.46,501],[9.1,502.57],[52.6,502.69],[56.24,505.74],[56.35,511]],
        {ro:4,a0:.068,spec:.59},54);
      const r=56.32;
      const outlet=group(g);
      // El extremo inferior del tubo de aire mantiene la altura de carga
      // sobre la salida incluso al término del mayor ensayo (1,76 L).
      cyl(outlet,22.17,20,slate,0,752,0,'y',42,18.3);
      cyl(outlet,24,7,vinyl,0,760,0);
      ring(outlet,7,1,m.black,0,763,0);
      const tubeWall=[[3.86,513],[4.42,513],[4.53,791],[4.13,792],[3.35,792],[3.27,513],[3.86,513]];
      glass(outlet,tubeWall,{a0:.127,a1:.59,spec:.82,ro:6},24);
      cyl(outlet,3.16,245,flat(0x7296a5,{transparent:true,opacity:.22,depthWrite:false}),0,635,0,'y',16).renderOrder=5;
      const liquid=waterCylinder(g,502.7,r,4.52);
      const air=group(g);
      const bubble=studio.glass({a0:.29,a1:.56,spec:.91});
      const bubbles=Array.from({length:6},()=>ball(air,3.1,bubble,0,0,0,12));
      for(const q of bubbles)q.renderOrder=6;
      const tape=group(g);tape.rotation.y=-.14;
      const marks=label(tape,70,211,0,606,0,'z',ctx=>{
        for(let i=0;i<=40;i++){
          const y=711.5-502.7-i*50000/(pi*(r*r-4.53**2));
          ctx.fillStyle=blue;ctx.fillRect(32,y-.38,i%5?11:22,.73);
          if(!(i%5))text(ctx,String(i*50),29.5,y,6.26,blue,630,'right');
        }
        text(ctx,'mL',61.2,15,6.47,blue);
      },6);
      wrap(marks,70,211,59.64);marks.renderOrder=10;
      // Racor del frasco y válvula de aguja con boquilla desplazada del eje
      // del colector para que el chorro no golpee directamente el desagüe.
      cyl(outlet,9.33,26,brass,0,486,0,'y',8,9.33,true);
      turn(outlet,[[3.47,491],[7.54,494],[7.5,501],[9.28,501.65],[9.28,503.44],
        [8.64,503.83],[3.62,503.83],[3.47,501.38],[3.47,491]],brass,0,0,0,28);
      cyl(outlet,3.43,.57,m.hole,0,494.4,0);
      for(const y of [471,485])cyl(outlet,13,7.36,brass,0,y,0,'y',6);
      turn(outlet,[[1.21,424],[2.2,424],[2.7,433],[4.25,436],[4.25,444],[7.6,446],
        [7.6,452],[9.5,454],[9.5,475]],m.zinc);
      cyl(outlet,10.7,10,brass,0,448.8,0,'y',6);
      box(outlet,24.5,23,27,3,brass,0,462,0);
      const valve=group(outlet,0,462,0);
      cyl(valve,11.44,13,brass,0,0,17,'z',6);
      cyl(valve,5.87,18,m.steel,0,0,28,'z');
      const wheel=live(group(valve,0,0,34));
      knob(wheel,15.46,15,red,0,0,0,'z',24);
      cyl(wheel,14,3.5,m.red,0,0,15.86,'z');
      box(wheel,1.66,9,.6,.28,m.ivory,0,8.52,17.74);
      screw(wheel,0,0,17.66,3.6);
      attach(valve,'valve',()=>act('play'));
      batch(outlet);attach(g,'bottle');
      function draw(run,z,open){
        const h=z.reservoir*1000/(pi*(r*r-4.53**2));
        liquid(h);
        wheel.rotation.z=open?-.87-run.q*1.67:0;
        wheel.position.z=open?36.4:34;
        const maxY=h+502.7;
        for(const [j,obj] of bubbles.entries()){
          const t=z.s*.82*run.q-j*.15;
          const age=(t%1)/(.82*run.q);
          const y=512.5+age*162;
          obj.visible=t>=0&&y<maxY-2.8&&z.s-age<run.duration;
          obj.position.set(6.7+Math.sin(j*3.2+y*.087)*2.1,y,3.33+Math.cos(j*2.7+y*.116)*2.7);
          obj.scale.set(.74,.66,.91);
        }
      }
      return {g,outlet,draw};
    }
    const vinyl=finish(0x343a3e,'rubber');
    const bottle=reservoir();


    const funnelAt=r=>316+(r-9)*.591;
    function collector(){
      const g=group(G),base=group(g);
      // El alojamiento se puede seccionar. La boca y el embudo conservan
      // su geometría para que el agua siempre llegue por la misma salida.
      const wedge=1.64;
      const shell=group(g);
      const shellProfile=[[93.12,166],[94.4,166],[95.7,167.3],[95.7,288],[94.3,289.53],
        [91.48,290],[91.48,365.5],[81.3,392],[lip+.13,393],[lip,392.12],
        [89.72,364.23],[89.72,289.57],[90.8,287.3],[93.12,286],[93.12,166]];
      const coating=finish(0xc8cccf,'metal');
      const outside=group(shell);
      const back=group(g);
      for(const [p,a,b] of [[outside,-wedge,wedge],[back,wedge,2*pi-wedge]]){
        arc(p,shellProfile,coating,a,b,58);
        arc(p,[[92.2,287.08],[95.93,287.08],[95.93,288],[92.2,288]],slate,a,b,48);
        arc(p,[[93.5,169.3],[96.1,169.3],[96.1,170.8],[93.5,170.8]],m.zinc,a,b,48);
        arc(p,[[89.8,364.5],[lip-.12,391.6],[lip-.15,354.8],[82.4,355.4],[89.8,364.5]],
          white,a,b,48);
      }
      for(const a of [-wedge,wedge]){
        const side=group(back);
        side.rotation.y=a;
        box(side,1.81,119.7,2.77,.5,white,0,226.98,94.46);
        box(side,1.81,75.2,1.82,.5,white,0,327.6,90.68);
        bar(side,[0,365,90.68],[0,392,80.43],1.06,white);
      }
      ring(g,lip+.28,.62,rim,0,392.61,0,'y',92);
      turn(g,[[lip,393],[lip,354.82],[81.4,354.84],[81.4,388],[80.83,391],[lip,393]],anodized,0,0,0,94);
      ring(g,80.03,1.49,white,0,356,0,'y',90);
      ring(g,82.04,2.18,m.rubber,0,354.33,0,'y',92);
      const funnel=group(g);
      turn(funnel,[[9.25,313.65],[80.6,354.07],[80.6,357.97],[lip,funnelAt(lip)],
        [9,316],[8.56,314],[8.56,303.86],[10,301.73],[10,312.9],[9.25,313.65]],red,0,0,0,92);
      turn(funnel,[[2.6,284.48],[9.6,291.7],[10.49,293.8],[10.49,305.8],[9.3,306.7],[8.47,305.6],
        [8.36,294],[2,287.5],[2,284.46],[2.6,284.48]],anodized);
      cyl(funnel,11.87,8.2,brass,0,303.54,0,'y',8,11.87,true);
      cyl(funnel,2.64,4.78,m.zinc,0,284.52,0,'y',16,2.21,true);
      // Espiral atrapasuciedad en el orificio del embudo.
      const spiral=[];
      for(let j=0;j<=232;j++){
        const f=j/232,a=f*pi*28,r=7.6-5.3*f;
        spiral.push([r*Math.sin(a),302.7+f*32,r*Math.cos(a)]);
      }
      tube(funnel,spiral,.66,m.steel,240,6);
      const face=group(outside);face.rotation.y=-.31;
      const plate=label(face,123,54,0,238,0,'z',ctx=>{
        ctx.fillStyle='#b8bfc1';B.roundedRect(ctx,0,0,123,54,3);ctx.fill();
        ctx.fillStyle='#1f4058';ctx.fillRect(4,4,115,16);
        text(ctx,tr('PRECIPITACIÓN','PRECIPITATION'),61.5,12,8.7,cream,730);
        text(ctx,'200 cm²      •      4 cm³',61.5,30.5,7.56,ink,740);
        text(ctx,tr('0,2 mm / impulso','0.2 mm / pulse'),61.5,43.5,6.43,ink,630);
      },5);
      wrap(plate,123,54,95.96);plate.renderOrder=3;
      for(const a of [1.32,-1.32,pi]){
        const part=group(Math.abs(a)<wedge?outside:back);part.rotation.y=a;
        cyl(part,5.25,2.33,m.zinc,0,181,96,'z');
        screw(part,0,181,96.9,3.8);
      }
      // Dos conducciones de salida a ambos lados del mástil dejan libre el
      // eje. Los orificios atraviesan la placa portante hasta la cubeta.
      const floor=new T.Shape();floor.absarc(0,0,93.69,0,2*pi,false);
      for(const sign of [-1,1]){
        const h=new T.Path();h.absarc(60*sign,0,8.1,0,2*pi,true);floor.holes.push(h);
      }
      const main=new T.ExtrudeGeometry(floor,{depth:7.6,bevelSize:.72,bevelThickness:.66,bevelSegments:1,curveSegments:26});
      mesh(base,main,enamel,0,165.4,0).rotation.x=-pi/2;
      turn(base,[[93.2,168.12],[95.46,168.1],[95.36,164.5],[93.44,162.6],[91,162.6],[91,164.96],[93.19,165],[93.2,168.12]],
        slate,0,0,0,78);
      // El sumidero inclina el agua hacia cada salida.
      for(const sign of [-1,1]){
        const part=group(base,sign*60,0,0);
        turn(part,[[6.43,143],[8.14,143],[8.14,174],[18.2,183.2],[17.71,185.1],
          [6.43,174.78],[6.43,143]],anodized,0,0,0,48);
        ring(part,9.45,1.63,m.rubber,0,162.34,0);
        bar(part,[-39*sign,172,0],[-39*sign,190.5,0],3.7,cast);
        cyl(part,5.1,2.4,cast,-39*sign,174.35,0);
        const rail=box(part,8,1.4,24,.7,cast,-39*sign,190.78,0);
        rail.rotation.z=sign*(-.342);
      }
      const basinMat=mat(0x9ca5a5,.352,.694,{side:T.DoubleSide});
      for(const sign of [-1,1]){
        const positions=[];
        // Canal de recogida con embocadura abierta. Se construye de cuatro
        // faldones que comparten los bordes, sin tapar la boca del sumidero.
        const lower=[],upper=[];
        for(let j=0;j<=48;j++){
          const a=j*pi/24,x=Math.sin(a),z=Math.cos(a);
          const f=1/Math.max(Math.abs(x),Math.abs(z));
          lower.push([(60+x*13.8)*sign,182.4,z*13.8]);
          upper.push([(40+f*x*40)*sign,199.3,f*z*34.7]);
        }
        for(let j=0;j<48;j++)
          positions.push(...lower[j],...lower[j+1],...upper[j+1],...lower[j],...upper[j+1],...upper[j]);
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geo.computeVertexNormals();mesh(base,geo,basinMat);
      }
      batch(funnel);batch(back);batch(base);
      attach(g,'collector');
      return {g,shell,funnel,base,back};
    }
    const rain=collector();


    const {length:L,width:W,slope,taper,angle}=R.pan;
    const floorAt=r=>1.61+slope*r;
    const half=r=>W/2*(1-taper*r/L);
    const topAt=r=>floorAt(r)+16*(1-r/L);
    function rocker(){
      const g=group(G,0,pivot,0),frame=group(g);
      // Marco de fundición y horquillas. Los dos rodamientos están alineados
      // con el eje z. La varilla pasa por debajo de la lámina de cada cubeta.
      for(const s of [-1,1]){
        for(const z of [-43.5,43.5]){
          cyl(frame,6.74,33,cast,s*55,189.88-pivot,z,'y',8);
          screw(frame,s*55,207-pivot,z,4.27,'y');
        }
        box(frame,120,7.3,12,2,cast,0,-36.4,s*43.5);
        box(frame,10.6,7.3,86.5,2,cast,55*s,-36.4,0);
        box(frame,24.3,35,13.4,2.6,cast,0,-16.13,s*42.92);
        cyl(frame,9.43,17.1,cast,0,0,s*42,'z');
        cyl(frame,5.88,18.3,white,0,0,s*42,'z',22);
        box(frame,24,3.8,16.9,.97,m.zinc,0,7.33,s*42.24);
        for(const x of [-7.47,7.47])screw(frame,x,9.32,s*42.24,2.78,'y');
        // El extremo de cada tornillo limita la inclinación del tabique.
        const h=23.18,end=h*Math.tan(angle)+.35;
        box(frame,10.3,63,12.5,1.87,cast,s*27.5,-4.32,-43.1);
        box(frame,9.5,7.4,51.9,1.35,cast,s*27.5,24.9,-19.55);
        cyl(frame,2.06,34.65-end,m.steel,s*(37.35+end)/2,h,0,'x',18);
        for(let i=0;i<18;i++)ring(frame,2.04,.26,m.zinc,s*(31.62-i*1.09),h,0,'x',13,4);
        cyl(frame,4.61,4.65,m.zinc,s*19.4,h,0,'x',6);
        screw(frame,s*36,h,0,3.78,s>0?'x':'-x');
        ball(frame,.98,m.dark,s*(end+.97),h,0,12);
      }
      // Interruptor magnético y borna de salida remota, detrás del balancín.
      const pcb=group(frame,0,15.2,-54.4);
      box(pcb,49,32,1.8,.31,green);
      for(const x of [-17,17]){
        box(pcb,8.1,33,5.7,1,m.zinc,x,-8.7,3.46);
        screw(pcb,x,9,6.37,2.3);screw(pcb,x,-13.5,6.37,2.3);
      }
      box(pcb,12,8.43,12.7,1,vinyl,0,2.4,6);
      cyl(pcb,3.34,14,vinyl,0,2.4,16,'z');
      for(let j=0;j<4;j++)for(const x of [-10.8,10.8]){
        box(pcb,3.78,1.8,1.6,.38,m.black,x,10-j*5.2,1.65);
      }
      box(frame,7.13,27.7,15.2,1.3,cast,55,-21.6,-40.3);
      screw(frame,55,-10.65,-47.94,3.8,'-z');
      const node=group(frame,62.5,-13,-23);
      box(node,18,28,25,1.9,m.grey,0,0,0);
      cyl(node,7.3,15,vinyl,0,-20,0);
      for(const dx of [-5,5]){
        cyl(node,3.1,7,m.zinc,dx,15,-.54);
        screw(node,dx,18.4,-.54,2.5,'y');
      }
      for(const [i,k] of [[-1,m.red],[1,m.black]]){
        tube(frame,[[i*9,8,-54.7],[i*9,9,-62],[14,5+i*2,-67],[39,1+i*3,-62],
          [55+i*3,-6,-45],[62.5+5*i,-7,-35]],.84,k,51,7);
      }
      cyl(frame,5,39.6,m.cord,62.5,-49,-23);
      const stem=group(frame,62.5,-71,-23);
      cyl(stem,8.4,16,m.zinc,0,-4,0,'y',6);
      cyl(stem,7.4,16,m.black,0,-15,0);
      for(let j=0;j<4;j++)ring(stem,6.84-j*.7,.7,vinyl,0,-21-j*2.7,0);
      cyl(stem,4.87,22,m.rubber,0,-22.3,0);
      const pan=group(g);
      cyl(pan,1.64,104,rim,0,0,0,'z',20);
      for(const s of [-1,1]){
        cyl(pan,3.73,7,anodized,0,0,25*s,'z',18);
        cyl(pan,3.1,3,m.zinc,0,0,52*s,'z');
      }
      box(pan,.63,27.7,44,.3,anodized,0,13.55,0);
      box(pan,.58,19.5,6.9,.24,anodized,0,10.4,-24);
      cyl(pan,2.95,6.57,m.zinc,0,17.8,-27.42,'z');
      cyl(pan,2.91,1.3,vinyl,0,17.8,-30.75,'z');
      const tin=mat(0xb9c2ca,.255,.79,{side:T.DoubleSide});
      for(const s of [-1,1]){
        // Lámina doblada. Vertedero abierto hacia el extremo exterior.
        const xyz=[];
        const quad=(a,b,c,d)=>xyz.push(...a,...b,...c,...c,...d,...a);
        const point=(r,t,y=floorAt(r))=>[s*r,y,t*half(r)];
        quad(point(0,-1),point(L,-1),point(L,1),point(0,1));
        for(const z of [-1,1]){
          const a=point(0,z),b=point(L,z),c=point(0,z,topAt(0));
          xyz.push(...a,...b,...c);
          bar(pan,c,b,.51,rim,9);bar(pan,a,b,.42,rim,9);
        }
        bar(pan,point(L,1),point(L,-1),.43,rim,10);
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.computeVertexNormals();
        mesh(pan,geo,tin);
      }
      batch(pan);batch(frame);attach(g,'rocker');
      // Polígono del líquido y sus dos testeros. La línea libre se mantiene
      // horizontal aunque cambie la inclinación de las dos cazoletas.
      const geom=new T.BufferGeometry(),pts=new Float32Array(24*3);
      geom.setAttribute('position',new T.BufferAttribute(pts,3).setUsage(T.DynamicDrawUsage));
      const liquid=mesh(pan,geom,mat(0x519bbb,.105,.08,{side:T.DoubleSide,transparent:true,
        opacity:.74,depthWrite:false,envMapIntensity:.97}),0,0,0,false);
      liquid.frustumCulled=false;liquid.renderOrder=4;
      function level(ml,s,a){
        const {reach:r,depth:h,ml:volume}=R.pool(ml,a,s);
        liquid.visible=h>.03;
        if(!liquid.visible)return volume;
        const u=.33,v=Math.max(u+.001,r);
        const y=1.61+h-Math.tan(a)*s*u;
        const q=[s*u,y,half(u)],w=[s*u,y,-half(u)],e=[s*v,floorAt(v)+.08,-half(v)],d=[s*v,floorAt(v)+.08,half(v)];
        const p=[s*u,floorAt(u),half(u)],b=[s*u,floorAt(u),-half(u)];
        pts.set([...q,...w,...e,...q,...e,...d,...q,...d,...p,...w,...b,...e,...q,...p,...w,...p,...b,...w,
          ...p,...b,...d,...b,...e,...d]);
        geom.attributes.position.needsUpdate=true;geom.computeVertexNormals();
        return volume;
      }
      function draw(state){
        const a=state.tilt*angle;
        pan.rotation.z=a;
        return state.f<1?level(4,-state.side,a):level(state.left,state.side,a);
      }
      return {g,frame,pan,draw,lead:d=>world(stem,0,-32-(d||0),0)};
    }
    const balance=rocker();


    function receiver(){
      const g=group(G,228,28.59,39);
      const shell=A.tiltStand(g,144,177,49,39,10);
      box(shell,144,177,49,10,meterCase);
      box(shell,142.2,175.8,20.44,7.8,m.black,0,0,14.7);
      box(shell,138.6,173,13.8,6,slate,0,0,19.5);
      box(shell,129,161,7,3.8,white,0,0,23.98);
      for(const s of [-1,1]){
        for(const y of [-73,73])screw(shell,s*56.8,y,27.47,2.77);
        for(let j=0;j<13;j++)box(shell,4.2,3.2,29,1.56,vinyl,70.78*s,27.1-7.5*j,-1.7,1);
      }
      const top=group(shell,0,87,-1);
      cyl(top,11.31,5.6,vinyl,0,.4,0);
      cyl(top,10.4,6,m.zinc,0,5.4,0,'y',6);
      cyl(top,8.5,12,m.steel,0,13.2,0);
      knob(top,10.7,12,m.black,0,14.4,0,'y',17);
      cyl(top,6.1,14.44,vinyl,0,32.1,0,'y',19,7.37);
      for(let j=0;j<5;j++)ring(top,7.17-j*.27,.73,m.rubber,0,28.2+2.32*j,0,'y',20,6);
      box(shell,114.6,76,6.6,3,m.black,0,21.64,28.56);
      box(shell,108.7,70.34,2,1.02,m.rubber,0,21.64,31.28);
      const mm=A.display(shell,103.3,36,0,36.69,32.42);
      const timer=A.display(shell,50.51,25.15,-26.44,3.8,32.42);
      const tips=A.display(shell,50.51,25.15,26.44,3.8,32.42);
      label(shell,118,149,0,0,27.69,'z',ctx=>{
        text(ctx,tr('PLUVIÓMETRO','RAIN GAUGE'),36.91,7,6.61,blue,770);
        text(ctx,'PP  •  200',92.37,7,5.37,ink,740);
        text(ctx,tr('CONTACTO','CONTACT'),74,100.51,4.52,ink,630,'right');
        text(ctx,tr('0,2 mm  /  IMP','0.2 mm  /  TIP'),24,100.51,4.18,blue,720);
        text(ctx,'12 V  ⎓',101,100.51,3.92,ink,740);
        text(ctx,tr('REGISTRO DE PRECIPITACIÓN','PRECIPITATION LOGGER'),59,144,4.27,blue,650);
      },6);
      cyl(shell,4.07,1.6,m.black,24.3,-26,28,'z');
      const pilot=flat(0x592416);
      const lamp=ball(shell,3.27,pilot,24.3,-26,28.37,18);
      lamp.scale.z=.78;
      for(const [x,k,name,color] of [[-25,'play',tr('MEDIR  /  II','RUN  /  II'),green],
        [25,'reset',tr('CERO','ZERO'),red]]){
        const b=group(shell,x,-50,27.62);
        box(b,42.71,21.7,1.82,.91,m.black);
        box(b,39.56,19.32,6.77,3.16,color,0,0,2.04);
        label(b,38,16,0,0,5.56,'z',ctx=>text(ctx,name,19,8,4.74,cream,750),9);
        attach(b,'logger',()=>act(k));
      }
      batch(g);attach(g,'logger');
      function draw(z){
        mm.write(z.mm.toFixed(1),'mm',tr('PRECIPITACIÓN','PRECIPITATION'),4);
        timer.write(R.clock(z.clock),'','min   s');
        tips.write(z.count,'',tr('IMPULSOS','PULSES'));
        pilot.color.copy(lin(z.f>=.5&&z.since<.24?0xff6532:0x592416));
      }
      return {g,draw,lead:d=>world(top,0,39+(d||0),0)};
    }
    const meter=receiver();
    const cable=wire(m.cord,2.87,67);
    cable.set([balance.lead(),balance.lead(11),world(G,74,107,-28),world(G,112,101,-51),
      world(G,143,108,-90),world(G,161,144,-119),world(G,191,181,-121),meter.lead(20),meter.lead()]);


    function stream(){
      // Las gotas de calibración se siguen desde la aguja hasta el balancín.
      // Las de salida se instancian en un solo pase incluso al volcar.
      const unit=.042,gravity=9810;
      const droplet=mat(0x71bad6,.078,.115,{transparent:true,opacity:.84,depthWrite:false,envMapIntensity:1.55});
      const drops=new T.InstancedMesh(new T.SphereGeometry(1,12,8),droplet,80);
      drops.renderOrder=5;drops.frustumCulled=false;drops.userData.noPick=drops.userData.noFit=true;
      drops.instanceMatrix.setUsage(T.DynamicDrawUsage);G.add(drops);
      const center=V(),axes=V(),rot=new T.Quaternion(),mix=new T.Matrix4(),vertical=V(0,1,0),velocity=V();
      const rr=Math.hypot(34,9),landing=funnelAt(rr)+.58;
      const outSpeed=(jetY-landing-.5*gravity*R.fall*R.fall)/R.fall;
      function drop(x,y,z,ml,stretch=1,vx=0,vy=1,vz=0){
        if(ml<.00002)return;
        const r=Math.cbrt(750*ml/pi),flat=1/Math.sqrt(stretch);
        center.set(x,y,z);
        axes.set(r*flat,r*stretch,r*flat);
        rot.setFromUnitVectors(vertical,velocity.set(vx,vy,vz).normalize());
        drops.setMatrixAt(drops.count++,mix.compose(center,rot,axes));
      }
      function fall(a,b,t,h){
        const speed=(a-b-.5*gravity*h*h)/h;
        return a-speed*t-.5*gravity*t*t;
      }
      // Parcela que rebosa el borde libre al rotar el conjunto. El instante
      // se obtiene de la capacidad que aún cabe a esa inclinación.
      const n=19;
      const packets=Array.from({length:n},(_,i)=>{
        let a=0,b=1;
        const left=R.capacity*(1-(i+.5)/n);
        for(let j=0;j<20;j++){
          const f=(a+b)/2,alpha=angle*(1-2*f*f*(3-2*f));
          if(R.pool(R.capacity,alpha,1).ml>left)a=f;else b=f;
        }
        const alpha=angle*(1-2*b*b*(3-2*b));
        const x=L*Math.cos(alpha)-floorAt(L)*Math.sin(alpha);
        const y=L*Math.sin(alpha)+floorAt(L)*Math.cos(alpha)+pivot;
        return {born:b*R.dead,x,y,z:Math.sin(i*1.94)*6.72};
      });
      function update(run,z){
        const q=run.q,period=unit/q;
        drops.count=0;
        const last=Math.floor(z.clock/period+1e-8);
        if(z.controlled)drop(-34,jetY-1.11,9,(z.clock-last*period)*q,1.14);
        for(let j=last;j>=1;j--){
          const age=z.s-j*period;
          if(age>R.lag)break;
          if(age<R.fall)drop(-34,jetY-outSpeed*age-.5*gravity*age*age,9,unit,1.16+age*2.7);
          else if(age<R.fall+R.travel){
            const f=(age-R.fall)/R.travel;
            const r=rr-(rr-8.22)*Math.min(1,f/.61)**1.44;
            if(f<=.61)drop(-34*r/rr,funnelAt(r)+1.08,9*r/rr,unit,2.4,1,-.591,-9/34);
            else{
              const l=(f-.61)/.39;
              drop(-7.93*(1-l),316-34*l,2.1*(1-l),unit,1.63);
            }
          }else{
            const h=age-R.fall-R.travel;
            const depth=R.pool(z.left,angle,1).depth;
            drop(0,fall(282,pivot+2+depth*Math.cos(angle),h,R.drop),0,unit,1.42);
          }
        }
        let pending=0;
        if(z.started&&z.since<.89){
          const sign=-z.side;
          // El caudal entrante durante la basculación se incluye en el
          // efluente. El receptor no registra ese volumen de nuevo.
          const lost=q*Math.min(R.dead,z.since,Math.max(0,z.arrived-z.started*run.period+R.dead));
          const vol=(R.capacity+lost)/n;
          const depth=Math.max(0,z.drain-vol*n)*1000/(pi*(126.31**2-30.1**2));
          const outletTime=Math.sqrt(2*(143-32.18-depth)/gravity);
          for(const [i,p] of packets.entries()){
            const age=z.since-p.born;
            if(age<0){pending+=vol;continue}
            // Dos sumideros independientes desembocan en el mismo vaso.
            const exit=.227+i*.0057,inside=age-exit;
            if(inside>=outletTime)continue;
            pending+=vol;
            if(age<.095){
              const d=age/.095;
              drop(sign*(p.x+8*d),fall(p.y,187,age,.095),p.z,vol,1.57,8,-52,0);
            }else if(age<.157){
              const a=(age-.095)/.062;
              drop(sign*(p.x+8+(52-p.x)*a),187-12*a,p.z*(1-a),vol,1.61,sign,-1,0);
            }else if(inside>=0){
              drop(sign*60,143-.5*gravity*inside*inside,p.z*.31,vol,2.01);
            }
          }
        }
        tray.fill(Math.max(0,z.drain-pending));
        drops.visible=drops.count>0;drops.instanceMatrix.needsUpdate=true;
      }
      return {update,drops};
    }
    const flow=stream();
    const views={
      '':t=>({obj:[stand.g,stand.support,rain.g,bottle.g,meter.g,cable.o],
        az:t?-.119:-.263,el:t?.155:.209,height:.379,margin:1.047,
        pad:B.dim().w>B.dim().h*1.08&&MetData.by('reading').offsetWidth?{left:62,bottom:9}:{}}),
      bottle:()=>({obj:bottle.g,az:-.146,el:.072,height:.606,margin:1.044}),
      valve:()=>({points:[[-163,348,-34],[6,493,67],[-141,501,76]],az:.43,el:.307,height:.43,margin:1.12}),
      collector:()=>({obj:rain.g,az:.6,el:.985,height:.327,margin:1.03}),
      rocker:()=>({points:[[-139,178,-46],[32,307,21],[-136,288,31],[26,187,33]],
        az:-.304,el:.337,height:.247,margin:.984}),
      tray:()=>({obj:tray.g,az:-.33,el:.313,height:.08,margin:1.096}),
      logger:()=>({obj:meter.g,az:.021,el:.821,height:.104,margin:1.059}),
      rear:()=>({obj:root,az:pi-.44,el:.206,height:.346,margin:1.03})
    };
    let cut,tilt,open;
    function draw(full=false){
      const s=get(),z=s.run.state(s.time),valve=(s.running||s.time>0)&&z.controlled;
      const change=full||cut!==s.cut||open!==valve||Math.abs(tilt-z.tilt)>.08;
      cut=s.cut;open=valve;
      rain.shell.visible=!cut;
      bottle.draw(s.run,z,valve);balance.draw(z);meter.draw(z);flow.update(s.run,z);
      if(change)tilt=z.tilt;
      redraw(change,[-185,28,-147,82,724,121]);
    }
    B.ambient('pluviometro',stand.g,stand.support,bottle.outlet,rain.base,rain.back,rain.funnel,balance.frame,balance.pan,meter.g);
    B.start({views,tick});draw(true);
    ui.onView=k=>{
      if(k==='rocker'&&!get().cut)act('cut');
      B.focus(k);
    };
    return {B,draw};
  }
  window.MetRainGauge=build;
})();
