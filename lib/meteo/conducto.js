/* Conducto vertical para convección natural y forzada.
 * Geometría en mm. Placa de dos caras, termopares de tipo K, anemómetro,
 * calefactor, admisión inferior y ventilador axial de extracción. */
(() => {
  'use strict';
  function apparatus(ui,get,action,tick){
    const {tr,by,rng}=MetData,model=MetConvection;
    // En la vista general, la caja de mandos solo ocupa la mitad
    // inferior. Si cabe, colocar la lectura encima de ella sin tapar
    // el conducto. Al acercarse, recuperar la esquina inferior habitual.
    function locateReading(view,w,h){
      const read=by('reading'),tools=by('toolbar');
      const top=tools.offsetTop+tools.offsetHeight+8;
      const room=!view&&read.offsetWidth&&read.offsetWidth+16<w*.53&&
        read.offsetHeight+5<(h-top)*.37;
      read.style.top=room?top+'px':'';
      read.style.bottom=room?'auto':'';
    }
    const B=MetBench(ui,{regions:true,poster:'conducto',wheels:true,onFocus:locateReading,portraitAt:1,fov:33,maxDistance:10,near:.042,exposure:.986}),A=MetInstruments(B);
    const {T,pi,rad,V,m,group,live,root,mat,flat,finish,mesh,box,cyl,ball,ring,turn,
      label,text,texture,world,foot,wire,attach,redraw,studio,knob,screw,batch,tube,plane,lin}=B;
    const white=finish(0xdedfdc,'paint'),enamel=finish(0xcfd2d1,'paint');
    const slate=finish(0x465366,'paint'),frame=finish(0x424a55,'metal'),coat=finish(0x252930,'paint');
    const red=finish(0xb22b23,'paint'),green=finish(0x14794d),grey=finish(0x96a1a5);
    const ink='#192b38',accent='#24578a',line='#717d81';
    const X=318,Y=model.plateY*1000,W=model.width*1000,Y3=model.probeY*1000;
    const dark=document.documentElement.classList.contains('dk');
    B.key.position.set(-1.72,3.54,2.4);B.key.target.position.set(0,.66,0);
    Object.assign(B.key.shadow.camera,{left:-1.1,right:1.04,top:1.14,bottom:-1.17,near:.57,far:7});
    B.key.shadow.camera.updateProjectionMatrix();B.key.shadow.normalBias=.001;
    B.fill.intensity=.84;
    const bolt=(p,x,y,z,r,axis='z')=>{
      screw(p,x,y,z,r,axis);
    };
    function segment(p,a,b,r,k,n=12){
      const start=V(...a),end=V(...b);
      const c=start.clone().lerp(end,.5),d=end.sub(start);
      const o=cyl(p,r,d.length(),k,c.x,c.y,c.z,'y',n);
      o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
    }
    function base(){
      const g=group();
      for(const x of [-546,497]){
        for(const z of [-320,235]){
          foot(g,x,z,121,118,.77);
          cyl(g,21.5,15,m.black,x,7.5,z,'y',28,25);
          ring(g,23,1.4,m.rubber,x,4.7,z);
          cyl(g,6.1,29,m.zinc,x,25,z);
          for(let j=0;j<7;j++)ring(g,6.04,.55,m.steel,x,17+1.85*j,z,'y',16,4);
          cyl(g,11,6,m.zinc,x,31.5,z,'y',6);
          cyl(g,11.8,7.8,m.steel,x,80.8,z,'y',6);
          cyl(g,6.1,8,m.zinc,x,86,z);
        }
        foot(g,x,-42,158,875,.54,'box');
        box(g,48,42,653,3,frame,x,56,-42);
        for(const s of [-1,1]){
          box(g,48.2,42.2,5,1.6,m.black,x,56,-42+s*328.5);
          box(g,4,.86,643,.34,m.zinc,x+s*14.8,77,-42);
        }
        box(g,46,791,46,2.9,frame,x,471.8,-222);
        box(g,47,5.1,47,2,m.black,x,869,-222);
        for(const s of [-1,1]){
          box(g,1,781,6,0,m.hole,x+23*s,471,-222);
          box(g,5.9,783,1,0,m.hole,x+13*s,472,-245);
          const bracket=group(g,x+23*s,77,-222);
          bracket.rotation.y=s*pi/2;
          const triangle=new T.Shape();
          triangle.moveTo(-101,0);triangle.lineTo(-23,78);triangle.lineTo(-23,135);triangle.lineTo(22,135);
          triangle.lineTo(22,0);triangle.closePath();
          mesh(bracket,new T.ExtrudeGeometry(triangle,{depth:3.2,bevelEnabled:false}),coat);
          for(const dy of [26,101])bolt(bracket,0,dy,3.15,6);
        }
      }
      for(const y of [273,798]){
        box(g,1092,43,32,1.6,frame,-24.5,y,-183);
        for(const x of [-546,497])for(const dx of [-13,13])bolt(g,x+dx,y,-245,5,'-z');
        for(const x of [-452,12]){
          box(g,67,44,8,2,m.zinc,x,y,-163);
          for(const dx of [-25,25])bolt(g,x+dx,y,-199,5,'-z');
        }
        for(const x of [193,444]){
          box(g,58,47,13,2,m.zinc,x,y,-160.5);
          for(const dx of [-21,21])bolt(g,x+dx,y,-199,5.2,'-z');
        }
      }
      foot(g,-21,-148,1615,732,.165,'box');
      batch(g);
      return g;
    }
    const stand=base();

    function panel(){
      // Las coordenadas de la cara frontal se conservan al agrupar las
      // piezas. El panel está unido a ambos travesaños del bastidor.
      const g=group(root,0,0,-12);
      box(g,686,638,142,7.2,enamel,-245,535,-76);
      box(g,688,638.8,8,2,slate,-245,535,-5);
      box(g,689,637,7.2,3.6,white,-245,535,-3.6);
      for(const x of [-574,85])for(const y of [232,436,638,838]){
        cyl(g,7,1.34,m.zinc,x,y,.55,'z');bolt(g,x,y,1,4.87);
      }
      for(const s of [-1,1]){
        const x=s>0?98.08:-588.1;
        label(g,91,397,x,549,-84,s>0?'x':'-x',ctx=>{
          for(let j=0;j<3;j++)for(let i=0;i<17;i++){
            const l=8+i*4.5;
            ctx.fillStyle='#252830';ctx.fillRect(l,8+j*141,2.6,98);
            ctx.fillStyle='#afb9bd';ctx.fillRect(l,105+j*141,2.64,1.52);
          }
        },2);
      }
      label(g,630,56,-244,802,.3,'z',(ctx,w)=>{
        text(ctx,tr('CONVECCIÓN LIBRE Y FORZADA','FREE AND FORCED CONVECTION'),6,13,20.5,ink,740,'left');
        text(ctx,tr('PLACA PLANA    /    DOS CARAS','FLAT PLATE    /    BOTH FACES'),7,36,11.1,accent,720,'left');
        text(ctx,tr('TRANSFERENCIA DE CALOR','HEAT TRANSFER'),w-6,32,12.5,line,660,'right');
        ctx.fillStyle=accent;ctx.fillRect(6,47,w-12,2.4);
      },3);
      // Pantalla de adquisición. Solo se sube una textura cuando cambia
      // algún dígito. El blanco del LCD varía suavemente de arriba a abajo.
      const D=group(g,-329,622,0);
      box(D,453,246,14,7,m.black,0,0,6);
      box(D,442,233,6.4,3.2,m.dark,0,0,13.2);
      const display=texture(1260,624,()=>{});
      const lcd=plane(D,420,208,flat(0xffffff,{map:display}),0,0,16.54);
      for(const x of [-215,215])for(const y of [-111,111])bolt(D,x,y,16.2,3.4);
      let prev='';
      function write(a,enabled,stable){
        const values=[a.air.toFixed(1),a.surface.toFixed(2),a.out.toFixed(2),a.v.toFixed(2),a.electric.toFixed(2)];
        const id=enabled?values.join('/')+stable:'OFF';if(id===prev)return;
        prev=id;
        const x=display.image.getContext('2d');
        x.save();x.scale(3,3);
        const bg=x.createLinearGradient(0,0,141,217);
        for(const [t,col] of [[0,'#677261'],[.084,'#acb8a5'],[.42,'#c7cdbc'],[1,'#abbda4']])bg.addColorStop(t,col);
        x.fillStyle=enabled?bg:'#747e73';x.fillRect(0,0,420,208);
        if(enabled){
          const c='#1e2c29',faint='#6f8373';
          x.fillStyle=faint;
          x.fillRect(6,94,408,1.33);x.fillRect(132,5,1.4,84);x.fillRect(285,5,1.4,84);
          x.fillRect(183,100,1.4,100);
          const markers=[
            [tr('T₁   ENTRADA','T₁   INLET'),'°C',6,1,119,3],
            [tr('T₂   PLACA','T₂   PLATE'),'°C',138,1,141,4],
            [tr('T₃   SALIDA','T₃   OUTLET'),'°C',291,1,122,4],
            [tr('AIRE','AIR'),'m/s',6,98,170,3],
            [tr('CALEFACTOR','HEATER'),'W',191,98,224,6]
          ];
          markers.forEach(([s,u,l,t,w,n],i)=>{
            text(x,s,l+5,t+16,i===0?10.9:12.7,c,720,'left');text(x,u,l+w-5,t+16,14.4,c,660,'right');
            const value=values[i],digits=Math.max(n,value.replace('.','').length);
            const dw=i===3?116:w-9;
            A.digits(x,value,l+(w-dw)*.5,t+30,dw,i>=3?61:54,digits,c,'#89998233');
          });
          x.fillStyle=c;x.beginPath();x.arc(354,114,4.4,0,2*pi);
          if(stable)x.fill();else{x.lineWidth=1.42;x.stroke()}
          text(x,stable?'OK':'…',371,114,12.6,c,740);
        }
        const shade=x.createLinearGradient(0,0,0,208);
        shade.addColorStop(0,'#06141765');shade.addColorStop(.042,'#09121305');
        shade.addColorStop(.97,'#e1fbfe06');shade.addColorStop(1,'#fff6');
        x.fillStyle=shade;x.fillRect(0,0,420,208);
        x.restore();display.needsUpdate=true;redraw(false,lcd);
      }
      attach(D,'display');
      const alarm=group(g,-97,354,0);
      cyl(alarm,51.7,4.5,m.yellow,0,0,2.21,'z',56);
      label(alarm,101,101,0,0,4.62,'z',ctx=>{
        const s=tr('PARADA · PARADA · PARADA · ','STOP · STOP · STOP · STOP · ');
        for(let i=0;i<s.length;i++){
          ctx.save();ctx.translate(50.5,50.5);ctx.rotate(i/s.length*2*pi);
          text(ctx,s[i],0,-44,8.5,ink,800);ctx.restore();
        }
      },4);
      cyl(alarm,31,20,m.black,0,0,12.7,'z');
      const stop=live(group(alarm,0,0,19));
      cyl(stop,22,17,red,0,0,8,'z');
      cyl(stop,38,12,red,0,0,21,'z',46,33);
      cyl(stop,36.8,6,m.red,0,0,29,'z',46,38);
      ring(stop,34,2,red,0,0,31,'z',48);
      label(stop,63,63,0,0,32.4,'z',ctx=>{
        for(let j=0;j<2;j++){
          ctx.save();ctx.translate(31.5,31.5);ctx.rotate(j*pi-.95);
          ctx.lineWidth=1.94;ctx.strokeStyle='#f6eeee';ctx.beginPath();
          ctx.arc(0,0,24,0,2.03);ctx.stroke();text(ctx,'▸',-12.5,20.5,14,'#f9eeee');ctx.restore();
        }
      },4);
      attach(alarm,'controls',()=>action('stop'));
      const main=group(g,-92,443,0);
      box(main,36,52,10,5,m.black,0,0,3.98);
      const rocker=group(main,0,0,10.4);
      box(rocker,26.6,41.1,16,3,coat);
      label(rocker,25,40,0,0,8.16,'z',ctx=>{
        text(ctx,'I',12.5,10,12.6,'#f5f4ed');text(ctx,'O',12.5,30.5,11.8,'#f5f4ed');
      },6);
      const pilot=mat(0x14523e,.24,0,{emissive:0x55eb9a,emissiveIntensity:0});
      cyl(main,8.6,7,m.black,36,0,3,'z');
      ball(main,6.63,pilot,36,0,6,18).scale.z=.54;
      attach(main,'controls',()=>action('switch'));
      function powerState(on,blocked){
        pilot.emissiveIntensity=on?1.34:0;
        rocker.rotation.x=on?-.22:.22;stop.position.z=blocked?9:19;
        stop.rotation.z=blocked?-.58:0;
      }


      function control(x,wind){
        const id=wind?'wind':'heat';
        const k=group(g,x,390,0);
        const max=wind?16:9;
        const scale=label(k,178,204,0,-13,.37,'z',(ctx,w)=>{
          const center=89;
          text(ctx,wind?tr('VENTILADOR','FAN'):tr('CONSIGNA','SET POINT'),w/2,179,13.2,ink,770);
          text(ctx,wind?'m/s':'ΔT    (K)',w/2,195,11.8,line,640);
          for(let j=0;j<=max;j++){
            const angle=(j/max-.5)*4.66;
            ctx.save();ctx.translate(w/2,center);ctx.rotate(angle);
            ctx.fillStyle=ink;ctx.fillRect(-1.3,-60,2.6,wind&&j%2?7:11);ctx.restore();
            if(!wind||j%2===0)text(ctx,''+(wind?j/2:j*5),w/2+71.5*Math.sin(angle),center-71.5*Math.cos(angle),13,ink);
          }
        },4);
        cyl(k,41.8,6.94,m.black,0,0,3.34,'z');
        cyl(k,39.6,3,m.zinc,0,0,7,'z');
        const index=group(k,0,0,7);
        knob(index,34.4,28.9,coat,0,0,0,'z',62);
        cyl(index,32.4,3.1,slate,0,0,29,'z',52,34);
        ring(index,30.5,1.3,m.dark,0,0,30.4,'z',56);
        cyl(index,28.2,1.4,m.black,0,0,31.1,'z',56);
        box(index,4.1,21.5,2.2,1,m.ivory,0,23.1,32);
        box(index,4.1,2.6,26,1,m.ivory,0,34,17);
        batch(index);
        const value=()=>wind?get().wind*2:get().level;
        const change=n=>{if(n)action(id,n*(wind?.5:1))};
        const clamp=n=>Math.min(max,Math.max(0,n));
        // Coordenadas sobre el plano real del selector. Mantiene el sentido
        // de giro también si se observa la consola desde un lateral.
        function dial(X,Y,depth){
          const rect=ui.scene.getBoundingClientRect();
          const eye=B.camera.position;
          const ray=V(2*(X-rect.left)/rect.width-1,1-2*(Y-rect.top)/rect.height,.5)
            .unproject(B.camera).sub(eye);
          const origin=world(k,0,0,depth).multiplyScalar(.001);
          if(Math.abs(ray.z)<1e-8)return {a:0,r:0};
          ray.multiplyScalar((origin.z-eye.z)/ray.z).add(eye).sub(origin);
          return {a:Math.atan2(ray.x,ray.y),r:Math.hypot(ray.x,ray.y)*1000};
        }
        function point(e){
          const q=dial(e.clientX,e.clientY,.37);
          if(q.r>=41&&q.r<=86&&Math.abs(q.a)<2.57)
            change(Math.round(clamp(max*(q.a/4.66+.5)))-value());
        }
        attach(scale,'controls',point,(dx,dy,e)=>point(e),change);
        attach(k,'controls',null,(dx,dy,e,d)=>{
          if(d.start===undefined){
            const q=dial(d.x,d.y,38);
            d.start=value();d.previous=q.a;d.linear=q.r<15;
          }
          if(d.linear)d.start=clamp(d.start+(dx-dy)*.103);
          else{
            const q=dial(e.clientX,e.clientY,38);
            if(q.r<7)return;
            const arc=q.a-d.previous;
            d.previous=q.a;
            d.start=clamp(d.start+Math.atan2(Math.sin(arc),Math.cos(arc))*max/4.66);
          }
          change(Math.round(d.start)-value());
        },change);
        return n=>index.rotation.z=(.5-n/(wind?8:9))*4.66;
      }
      const heat=control(-461,false),wind=control(-262,true);
      // Clavijas miniatura polarizadas para los tres termopares.
      label(g,103,450,10,530,.41,'z',(ctx,w,h)=>{
        ctx.strokeStyle='#7d888d';ctx.lineWidth=1.6;
        B.roundedRect(ctx,3,2,w-6,h-5,6);ctx.stroke();
        for(const [j,t] of [tr('SALIDA','OUTLET'),tr('PLACA','PLATE'),tr('ENTRADA','INLET')].entries()){
          const y=22+j*113;
          text(ctx,'T'+(3-j)+'  '+t,w/2,y,11.7,ink,730);
        }
        ctx.fillStyle='#748086';ctx.fillRect(7,343,89,1);
        text(ctx,tr('TIPO K','TYPE K'),w/2,366,14,ink);
        text(ctx,'NiCr / NiAl',w/2,391,11.63,line);
        text(ctx,'−40 … 125 °C',w/2,414,10.6,line);
      },4);
      const TC=[478,591,704].map(y=>{
        const socket=group(g,10,y-9,.38);
        box(socket,62,54,10,2.8,m.black,0,0,4.8);
        box(socket,56,48,8.5,2.7,green,0,0,8.86);
        for(const x of [-21,21])bolt(socket,x,0,13,3.2);
        box(socket,35,23,3,1.1,m.hole,0,0,13.5);
        for(const x of [-9,9])box(socket,x<0?6:9,3,14,.34,m.zinc,x,0,19);
        box(socket,38,28,47,5,green,0,0,43.2);
        for(let i=0;i<5;i++)box(socket,39,29,2.1,1,green,0,0,41.8+i*4.85);
        label(socket,33,23,0,0,66.94,'z',ctx=>text(ctx,'−       +',16.5,10,12.4,'#e7fbf0',700),5);
        cyl(socket,6.1,11,green,0,0,71,'z',16,8);
        cyl(socket,4.65,8.4,m.rubber,0,0,80,'z');
        return d=>world(socket,0,0,83+(d||0));
      });
      // Salidas de los mazos de potencia y medida por el panel trasero.
      const rear=[[-399,314],[-122,692],[5,395],[-227,742]].map(([x,y],j)=>{
        const k=group(g,x,y,-147);
        const r=[10.4,14.4,9,10.1][j];
        const collar=j===1?m.zinc:m.black;
        cyl(k,r+6,3,collar,0,0,-1,'z',8);
        cyl(k,r+3.1,11,m.black,0,0,-6,'z',20);
        for(let i=0;i<4;i++)ring(k,r+1-i*.61,1.54,collar,0,0,-13-i*4,'z',20,6);
        cyl(k,r+.79,17.2,collar,0,0,-19.35,'z',20,r-1.72);
        cyl(k,r-1.96,7.37,collar,0,0,-29.44,'z',20,r-2.95);
        return (d=0)=>world(k,0,0,-32-d);
      });
      // Cada salida está identificada también cuando se observa el reverso.
      for(const [i,t] of ['230 V  ~',tr('PLACA','PLATE'),tr('SONDA','PROBE'),tr('VENTILADOR','FAN')].entries()){
        const c=rear[i]();
        label(g,114,24,c.x,c.y-31,-147.19,'-z',ctx=>text(ctx,t,57,12,11.6,ink,760),4);
      }
      label(g,490,28,-228,248,.51,'z',ctx=>{
        text(ctx,'230 V ~   50 Hz     /     10 A       •       0 – 1,2 kW        •        0 – 8 m/s',245,15,12.25,ink,630);
        ctx.fillStyle=line;ctx.fillRect(0,0,490,1.25);
      },3);
      const sign=group(g,-533,246,.7);
      box(sign,41,38,1.7,.76,m.yellow);
      label(sign,41,37,0,0,1.12,'z',ctx=>{
        ctx.fillStyle=ink;ctx.beginPath();
        for(const [u,v] of [[22,2],[9,21],[19,19],[15,34],[32,14],[22,16]])ctx.lineTo(u,v);
        ctx.fill();
      },3);
      batch(g);attach(g,'controls');
      return {g,rear,TC,write,heat,wind,powerState};
    }
    const cabinet=panel();

    function inletMesh(p,y){
      // La malla de entrada es porosa. Los huecos se resuelven con alfa en
      // lugar de dibujar por separado los hilos de toda la rejilla.
      const tex=texture(512,512,(ctx,w,h)=>{
        const n=20,d=w/n;
        for(let j=0;j<=n;j++){
          ctx.fillStyle='#353b43';ctx.fillRect(j*d-2.3,0,4.6,h);ctx.fillRect(0,j*d-2.3,w,4.6);
          ctx.fillStyle='#afb9bc';ctx.fillRect(j*d-.86,0,1.34,h);ctx.fillRect(0,j*d-.89,w,1.34);
        }
      });
      const screen=flat(0xffffff,{map:tex,alphaTest:.32,side:T.DoubleSide});
      const mesh=plane(p,303,303,screen,0,y,0,'y');
      mesh.receiveShadow=true;
    }
    // Aberturas reales en la tapa transparente y en la pletina de T₃.
    function drilled(width,height,thickness,holeY,radius,curve=1.2){
      const shape=new T.Shape(),bore=new T.Path();
      const a=width/2-.16,b=height/2-.16,c=curve;
      shape.moveTo(c-a,-b);shape.lineTo(a-c,-b);shape.quadraticCurveTo(a,-b,a,c-b);
      shape.lineTo(a,b-c);shape.quadraticCurveTo(a,b,a-c,b);
      shape.lineTo(c-a,b);shape.quadraticCurveTo(-a,b,-a,b-c);
      shape.lineTo(-a,c-b);shape.quadraticCurveTo(-a,-b,c-a,-b);
      bore.absarc(0,holeY,radius+.16,0,2*pi,true);shape.holes.push(bore);
      const shape3=new T.ExtrudeGeometry(shape,{depth:thickness-.4,curveSegments:18,
        bevelSize:.16,bevelThickness:.2,bevelSegments:1});
      return shape3.translate(0,0,.2-thickness/2);
    }
    function channel(){
      const g=group(root,X,0,0);
      // Entrada inferior abierta. Las cantoneras y el panel trasero soportan
      // el peso. La tapa frontal es acrílica y va atornillada sobre la junta.
      box(g,308,1271,4,1.16,white,0,784.5,-152);
      for(const s of [-1,1]){
        if(s<0)box(g,4,1271,302,1.2,enamel,s*152,784.5,0);
        else{
          // Mirilla lateral de metacrilato, enrasada con la pared.
          // Permite seguir la punta de la sonda sin abrir el conducto.
          const h=108,z=284;
          const lo=Y3-h/2,hi=Y3+h/2;
          box(g,4,lo-149,302,.68,enamel,152,(lo+149)/2,0);
          box(g,4,1420-hi,302,.68,enamel,152,(hi+1420)/2,0);
          for(const j of [1,-1])box(g,4,h,9,.48,enamel,152,Y3,j*146.5);
          const cut=studio.wall(g,box(null,4,h,z,.41,enamel).geometry,{spec:.307,a0:.027,a1:.38,ro:8});
          cut.position.set(152,Y3,0);
          for(const part of cut.children)part.userData.noPick=true;
          for(const j of [-1,1]){
            box(g,1.3,4.4,281,.61,m.rubber,154.57,Y3+j*48.02,0);
            box(g,1.3,95,3.8,.61,m.rubber,154.57,Y3,j*139.9);
            box(g,2.4,11,281,.86,white,155,Y3+j*h/2,0);
            for(const z of [-115,-45,45,115])bolt(g,156.1,Y3+j*h/2,z,3.8,'x');
          }
        }
        box(g,24,1270,7,1.8,white,s*157,784.5,-153);
        // Rebaje de las cantoneras a la altura de la mirilla.
        if(s<0)box(g,9,1270,29,1.6,white,s*154,784.5,-142);
        else{
          box(g,9,1270,17,1.6,white,154,784.5,-148);
          box(g,9,1132,13,.81,white,154,715.5,-133.9);
          box(g,9,32,13,.81,white,154,1403.5,-133.9);
        }
        box(g,25,1270,6,1.4,white,s*144,784.5,150);
        box(g,11,1260,3.28,1.31,m.rubber,s*141,784,154);
        if(s<0)box(g,2,1245,12,.87,m.grey,s*154.7,788,137);
        else{
          box(g,2,1116,12,.87,m.grey,154.7,723.5,137);
          box(g,2,24,12,.87,m.grey,154.7,1399,137);
        }
        for(const y of [177,375,577,785,992,1193,1392]){
          cyl(g,7.36,2.6,m.zinc,s*141,y,162.6,'z');
          bolt(g,s*141,y,163.7,4.25);
        }
        for(const y of [173,537,909,1390]){
          bolt(g,158.38*s,y,-139,4.47,s>0?'x':'-x');
          bolt(g,155.59*s,y,137,4.47,s>0?'x':'-x');
        }
        for(const z of [-121,121])box(g,5,31,42,.7,slate,s*152,151,z);
      }
      for(const y of [161,1402]){
        box(g,298,23,6,1.32,white,0,y,150);
        box(g,287,8,3.28,.65,m.rubber,0,y,154);
        for(const x of [-84,0,84])bolt(g,x,y,161.52,4.42);
      }
      const frameGeo=drilled(301,1266,6,Y3-784.5,8.35);
      // Ventana plana de caras paralelas. A esta distancia el desplazamiento
      // en la vista inicial es subpíxel. Basta Fresnel en las dos caras y
      // se evita una copia de pantalla por cada fotograma del ventilador.
      const cover=studio.wall(g,frameGeo,{spec:.44,a0:.041,a1:.42,ro:8});
      cover.position.set(0,784.5,158.55);
      for(const o of cover.children)o.userData.noPick=true;
      for(const x of [-146,146])box(g,9,5,289,.8,frame,x,154,0);
      inletMesh(g,157);
      // Inserción central desde el perfil trasero. El cable y el termopar
      // llegan a la placa por este soporte, sin cruzar la corriente a la vista.
      const socket=group(g,0,Y-59,-154);
      cyl(socket,29,8,m.zinc,0,0,-3.9,'z',8);
      cyl(socket,21,24,slate,0,0,-12,'z',24);
      cyl(socket,15,23,m.black,0,0,-28,'z');
      for(let j=0;j<4;j++)ring(socket,13.6-j*.68,2,m.rubber,0,0,-38-j*4.1,'z',22,6);
      cyl(socket,13.43,18,m.rubber,0,0,-44,'z',22,10.48);
      cyl(socket,10,9,m.rubber,0,0,-56.5,'z',22,8.75);
      box(g,77,164,9,4,m.zinc,0,Y,-146);
      for(const y of [-66,66])for(const x of [-23,23])bolt(g,x,Y+y,-141.52,5);
      box(g,36,134,129,4.2,m.black,0,Y,-77.4);
      box(g,61,148,15,3.2,vinyl,0,Y,-11);
      for(const x of [-23,23])for(const y of [-62.5,62.5])
        cyl(g,5.1,14.2,m.steel,x,Y+y,-4.7,'z');
      batch(g);attach(g,'duct');
      return {g,heat:d=>world(socket,0,0,-60-(d||0))};
    }
    const vinyl=finish(0x282e36,'rubber');
    const duct=channel();


    function foil(){
      const g=group(root,X,Y,0);
      const brush=texture(512,512,(ctx,w,h)=>{
        const random=rng(3875);
        ctx.fillStyle='#b2b7ba';ctx.fillRect(0,0,w,h);
        for(let i=0;i<4150;i++){
          ctx.fillStyle=i%2?'#ffffff08':'#151d2708';
          ctx.fillRect(random()*w-126,random()*h,35+random()*327,.3+random()*.62);
        }
        for(let j=0;j<20;j++){
          ctx.fillStyle='#45423a30';
          ctx.fillRect(random()*w,random()*h,7+random()*114,.5);
        }
        const shade=ctx.createLinearGradient(0,0,w,0);
        [[0,'#2c303437'],[.02,'#41474c12'],[.32,'#ecf2f754'],[.54,'#ecf2fa15'],[.76,'#4e586638'],[.94,'#e1e4eb3b'],[1,'#5954482b']].forEach(t=>shade.addColorStop(...t));
        ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
      });
      const alloy=mat(0xfffcf6,.285,.72,{map:brush,bumpMap:brush,bumpScale:.000004,envMapIntensity:.82});
      const surface=group(g);
      // El núcleo aísla eléctricamente el calefactor. El modelo concentra la
      // capacidad térmica en las dos láminas de aluminio de 0,9 mm.
      box(surface,W-.9,400,5.2,.39,slate);
      for(const s of [-1,1])box(surface,W,400,.9,.42,alloy,0,0,s*3.05);
      for(const x of [-23,23])for(const y of [-62.5,62.5]){
        cyl(g,8.2,1.3,m.zinc,x,y,4.12,'z');
        bolt(g,x,y,4.75,4.94);
      }
      const C=group(g);
      for(const x of [-111,-56,-19]){
        box(C,12,16,2.1,1,m.zinc,x,0,7.2);
        for(const y of [-5.52,5.52]){
          cyl(C,2.8,4.9,m.zinc,x,y,5.92,'z',16);
          bolt(C,x,y,8.21,2.4);
        }
      }
      cyl(C,2,144,m.steel,-78,0,5.55,'x');
      cyl(C,2.8,12,m.zinc,-6,0,5.61,'x');
      ball(C,2.6,m.copper,.58,0,5.56,14);
      // Punto de contacto bajo presión.
      box(C,17.4,16,1.6,.6,m.brass,1,0,8.63);
      for(const s of [-1,1]){
        cyl(C,2.6,5.7,m.zinc,3,s*5.52,6.32,'z',16);
        bolt(C,3,s*5.5,9.52,2.1);
      }
      batch(C);attach(C,'plate');attach(g,'plate');
      return {g,height:v=>surface.scale.y=(v*1e6/(2*W))/400};
    }
    const plate=foil();
    function sensors(){
      const g=group(root,X,0,0);
      const outputs=[];
      for(const [j,y,z] of [[0,229,66],[1,Y,5.55]]){
        const mount=group(g,-154,y,z);
        cyl(mount,19.5,5,m.zinc,-2.16,0,0,'x',21);
        cyl(mount,15,12,m.steel,-9,0,0,'x',6);
        cyl(mount,10,19,m.black,-18,0,0,'x',20);
        for(let i=0;i<4;i++)ring(mount,9.48-i*.67,.91,m.black,-27-3.15*i,0,0,'x',18,6);
        cyl(mount,9.34,12.76,m.black,-31.44,0,0,'x',18,7.02);
        cyl(mount,5.87,5,green,-38,0,0,'x',16,5.1);
        const length=j===1?10:158;
        cyl(mount,2.63,length,m.steel,length/2-.07,0,0,'x',16);
        if(j!==1){
          cyl(mount,2,17,m.zinc,length+7,0,0,'x',16);
          ball(mount,2.24,m.copper,length+16,0,0,14);
        }
        box(mount,1.96,32,55,.98,white,-.91,0,54);
        label(mount,50,27,-2.02,0,54,'-x',ctx=>text(ctx,'T'+(j+1),25,13,16.3,ink),5);
        outputs.push(d=>world(mount,-40-(d||0),0,0));
      }
      const gage=group(g,154,297,-27);
      box(gage,5,63,69,2.14,grey,1.8,0,0);
      for(const y of [-23,23])for(const z of [-25,25])bolt(gage,4.3,y,z,4,'x');
      cyl(gage,16.9,14,m.zinc,11,0,0,'x',6);
      cyl(gage,10.3,33,m.dark,23,0,0,'x');
      cyl(gage,6.46,207,m.black,-61,0,0,'x');
      // Sonda de hilo caliente en la corriente de entrada. La pequeña
      // horquilla deja el filamento perpendicular a la corriente vertical.
      for(const s of [-1,1]){
        cyl(gage,1.1,19,m.zinc,-173,0,4*s,'x',12);
      }
      cyl(gage,.43,8,m.steel,-182.13,0,0,'z',9);
      cyl(gage,12.8,116,vinyl,90,0,0,'x',24);
      for(let j=0;j<15;j++)ring(gage,12.9,.94,m.dark,87+j*3,0,0,'x',18,6);
      cyl(gage,20,15,grey,146,0,0,'x');
      cyl(gage,28,40,white,171,0,0,'x');
      cyl(gage,22.72,2.54,m.grey,192,0,0,'x');
      label(gage,40,36,193.5,0,0,'x',ctx=>{
        text(ctx,tr('AIRE','AIR'),20,14.4,8.8);text(ctx,'m/s',20,24,7.6);
      },5);
      cyl(gage,7.74,18,m.black,173,0,-34,'z');
      for(let i=0;i<4;i++)ring(gage,6.98-i*.47,1.13,m.black,173,0,-41-i*3.74,'z',22,6);
      cyl(gage,6.72,17.6,m.black,173,0,-47.7,'z',22,4.83);
      batch(gage);attach(gage,'air');
      batch(g);attach(g,'duct');
      return {g,outputs,wind:d=>world(gage,173,0,-56-(d||0))};
    }
    const probes=sensors();
    // Termopar de salida con guía frontal graduada. La profundidad
    // se mide desde la cara interior del conducto hasta el centro de la
    // unión. La carrera deja 10 mm libres en cada extremo del ensayo.
    function traverse(){
      const g=group(root,X,Y3,0);
      const brass=mat(0xc19654,.32,.71),grip=finish(0x282e33);
      mesh(g,drilled(299,48,7.6,0,8.35,3.8),enamel,0,0,165.34);
      for(const s of [-1,1])for(const j of [-1,1]){
        cyl(g,6.53,1.33,m.zinc,s*141,j*12,169.7,'z');
        bolt(g,s*141,j*12,170.28,4.24);
      }
      label(g,56,28,-62,0,169.24,'z',(ctx,w)=>{
        text(ctx,'T₃',w/2,13.8,16.3,ink);
      },6);
      // Casquillo hueco con dos guías y junta interior.
      turn(g,[[2.16,151.6],[7.2,151.6],[7.96,152.4],[7.96,169],
        [12.4,169],[12.4,174.8],[10.28,175.01],[10.28,181.6],[9.6,182.5],
        [2.83,182.5],[2.16,181.84],[2.16,151.6]],brass,0,0,0,47).rotation.x=pi/2;
      ring(g,8.18,1.12,m.black,0,0,155.64,'z');
      ring(g,9.95,1.09,m.rubber,0,0,180.7,'z');
      box(g,44,22,339.7,1.85,brass,0,-24.6,338.84);
      for(const i of [-1,1]){
        box(g,6.8,4.35,339.3,.86,brass,i*18,-11.7,338.8);
        for(const z of [180,501.5])bolt(g,i*18,-9.6,z,3.31,'y');
      }
      // Escala grabada a 1 mm e índice solidario con el patín.
      label(g,322,19.5,22.07,-24.4,342,'x',(ctx,w,h)=>{
        const wash=ctx.createLinearGradient(0,0,0,h);
        [[0,'#a58144'],[.11,'#ebcc8d'],[.55,'#fae2ad'],[.89,'#d7ad69'],[1,'#b3894a']].forEach(t=>wash.addColorStop(...t));
        ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
        const grain=rng(125);
        for(let i=0;i<620;i++){
          ctx.fillStyle=i%2?'#ffffff1d':'#3e2a140e';
          ctx.fillRect(grain()*w-13,grain()*h,.5+grain()*46,.08+grain()*.09);
        }
        for(let i=0;i<=300;i++){
          const x=i+11;
          ctx.fillStyle='#281e10';ctx.fillRect(x-.127,.04,.254,i%10===0?8.3:i%5===0?6.28:3.72);
          if(i%20===0)text(ctx,''+i,x,12.88,5.32,'#281e10',660);
        }
        text(ctx,'mm',22.1,13.37,3.71,'#463620',650);
      },6.3,true);
      // El extremo de la bandeja se cierra con topes elásticos.
      for(const z of [188.15,495.85]){
        box(g,27,5.6,6,.83,m.black,0,-11.25,z);
      }
      const carriage=group(root,X,Y3,342);
      ball(carriage,1.72,m.copper,0,0,-342,18);
      cyl(carriage,1.36,5.5,m.zinc,0,0,-339.04,'z',20);
      cyl(carriage,2.01,334.22,m.steel,0,0,-169.37,'z',28);
      cyl(carriage,3.03,8.75,brass,0,0,-9.44,'z',24);
      cyl(carriage,9.73,21.82,grip,0,0,0,'z',34);
      for(const z of [-8.7,8.7])ring(carriage,9.27,.85,m.black,0,0,z,'z');
      cyl(carriage,7.25,1.6,m.zinc,0,0,11.44,'z',32);
      box(carriage,28.96,9.2,21.3,.82,slate,0,-9.12,0);
      box(carriage,26.8,3.26,16.58,.65,m.zinc,10,-6.61,0);
      cyl(carriage,3.15,5.4,m.steel,19.01,-4.76,0);
      knob(carriage,7.81,10.8,grip,19.01,-2.36,0,'y',22);
      box(carriage,2.11,9,13.66,.47,m.zinc,23.44,-9.37,0);
      for(const z of [-3.88,3.88])bolt(carriage,24.49,-8.77,z,1.67,'x');
      const tip=new T.Shape();
      tip.moveTo(-6.48,1);tip.lineTo(6.48,1);tip.lineTo(0,-6.38);tip.closePath();
      mesh(carriage,new T.ExtrudeGeometry(tip,{depth:.8,bevelThickness:.14,
        bevelSize:.11,bevelSegments:1}),red,22.59,-13.7,0).rotation.y=pi/2;
      // Salida lateral con alivio de tensión y espiga de retención.
      cyl(carriage,7.43,17,green,-13.35,0,0,'x',22);
      cyl(carriage,5.57,19.4,vinyl,-30.06,0,0,'x',19,4.35);
      for(let j=0;j<4;j++)ring(carriage,5.52-.26*j,.85,m.rubber,-23.9-j*3.67,0,0,'x',19,6);
      batch(g);batch(carriage);
      // Invertir la perspectiva con los extremos y el punto medio. El
      // patín debe permanecer bajo el dedo incluso con la regla oblicua.
      const drag=(dx,dy,e,d)=>{
        const point=z=>B.project(V(X+17,Y3,492-z));
        if(!d.rail){
          const a=point(10),b=point(290),u=b.x-a.x,v=b.y-a.y,len=u*u+v*v;
          if(len<36)return;
          const frac=p=>((p.x-a.x)*u+(p.y-a.y)*v)/len;
          d.rail={u,v,len,m:frac(point(150)),t:frac(point(get().depth))};
        }
        const {u,v,len,m,t}=d.rail;
        const f=Math.min(1,Math.max(0,t+((e.clientX-d.x)*u+(e.clientY-d.y)*v)/len));
        action('depth',10+Math.round(280*f*(1-m)/(m+f*(1-2*m))));
      };
      const wheel=step=>action('depth',Math.round(get().depth)+(B.view()==='graduation'?1:5)*step);
      attach(carriage,'probe',()=>action('explore'),drag,wheel);
      attach(g,'probe',()=>action(get().exploring&&B.view()!=='graduation'?'scale':'explore'),drag,wheel);
      return {g,carriage,out:(d=0)=>world(carriage,-39.55-d,0,0)};
    }
    const rail=traverse();



    function extractor(){
      const g=group(root,X,1420,0);
      // Aro con luz de paso real. Las palas no cruzan los radios de soporte.
      const flange=new T.Shape();
      flange.moveTo(-162,-172);flange.lineTo(162,-172);flange.quadraticCurveTo(172,-172,172,-162);
      flange.lineTo(172,162);flange.quadraticCurveTo(172,172,162,172);flange.lineTo(-162,172);
      flange.quadraticCurveTo(-172,172,-172,162);flange.lineTo(-172,-162);flange.quadraticCurveTo(-172,-172,-162,-172);
      const hole=new T.Path();hole.absarc(0,0,146,0,2*pi,true);flange.holes.push(hole);
      const casing=new T.ExtrudeGeometry(flange,{depth:77,bevelSegments:2,bevelSize:1.55,bevelThickness:1.61,curveSegments:44});
      mesh(g,casing,red,0,1.35,0).rotation.x=-pi/2;
      turn(g,[[149,78],[146,78],[144,76],[144,6],[146,2],[149,2]],coat,0,0,0,78);
      for(const x of [-149,149])for(const z of [-149,149]){
        cyl(g,9.3,1.7,m.zinc,x,80.8,z);bolt(g,x,81.7,z,5.83,'y');
      }
      const grille=mat(0x838991,.23,.88);
      for(let j=0;j<4;j++){
        const s=group(g);
        s.rotation.y=(j+.5)*pi*.5;
        box(s,24,7,128,2,coat,0,8.2,87);
        tube(s,[[0,84,210.7],[0,84,185],[0,90,166],[0,91,144],[0,91,72],[0,91,6]],2.34,grille,32,8);
      }
      for(let j=0;j<13;j++)ring(g,15+11.1*j,1.62,grille,0,94.52,0,'y',68,8);
      cyl(g,17.4,4,m.zinc,0,93.64,0,'y',32);
      cyl(g,46.33,26,vinyl,0,19,0,'y',38);
      cyl(g,14.4,36,m.steel,0,37,0);
      const rotor=group(g,0,46,0);
      const impeller=mat(0x30363c,.31,.16);
      // Siete palas de paso positivo. Las secciones se cierran por las
      // dos caras y adelgazan en la punta. La holgura radial es de 5 mm.
      const positions=[],indices=[],period=2*pi/7;
      const n=16,h=18;
      for(let k=0;k<7;k++){
        const offset=positions.length/3;
        for(let i=0;i<=n;i++)for(let j=0;j<h;j++){
          const s=i/n,theta=j/h*2*pi,f=-.5*Math.cos(theta);
          const radius=48+s*91-7*s**6*(f*2)**2;
          const a=k*period+.46*s*s+f*(.67-.18*s);
          const camber=4*(1-4*f*f);
          const y=-f*(33-9*s)+camber+(1.92-.86*s)*(1-.69*f)*Math.sin(theta);
          positions.push(radius*Math.sin(a),y,radius*Math.cos(a));
          const id=offset+i*h+j,after=offset+i*h+(j+1)%h;
          if(i<n)indices.push(id,id+h,after,id+h,after+h,after);
          else if(j>0&&j<h-1)indices.push(offset+n*h,id,after);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setIndex(indices);geo.computeVertexNormals();
      const prop=mesh(rotor,geo,impeller,0,0,0,false);
      // Integración de la exposición del rotor. Las ocho posiciones de
      // una pala en movimiento comparten geometría, material y una llamada.
      const samples=8;
      const blur=impeller.clone();blur.transparent=true;blur.opacity=.165;blur.depthWrite=false;
      const ghosts=new T.InstancedMesh(geo,blur,samples),angle=new T.Matrix4();
      ghosts.visible=false;ghosts.receiveShadow=true;ghosts.renderOrder=2;
      ghosts.instanceMatrix.setUsage(T.DynamicDrawUsage);
      rotor.add(ghosts);
      attach(rotor,'fan');
      cyl(g,52,43,m.black,0,47,0,'y',56);
      ring(g,50,2.1,vinyl,0,68,0,'y',52);
      cyl(g,46,5.7,slate,0,69,0,'y',52);
      cyl(g,15,4.7,m.zinc,0,73.6,0,'y',6);
      bolt(g,0,76,0,5,'y');
      // Abrazadera de la alimentación en la cara posterior.
      cyl(g,14.5,17,m.black,0,33,-179,'z',6);
      cyl(g,9.16,28,m.rubber,0,33,-193,'z');
      for(let j=0;j<4;j++)ring(g,8.4-j*.51,.98,m.black,0,33,-201-3*j,'z',18,6);
      cyl(g,8.35,15,m.black,0,33,-207,'z',20,5.94);
      // Señal de advertencia del extractor.
      label(g,57,51,173.74,39,-82,'x',ctx=>{
        ctx.fillStyle='#efece5';ctx.fillRect(0,0,57,51);
        ctx.fillStyle='#f9c438';ctx.strokeStyle='#1c2024';ctx.lineJoin='round';ctx.lineWidth=2.84;
        ctx.beginPath();ctx.moveTo(28.5,4);ctx.lineTo(52.5,46);ctx.lineTo(4.5,46);
        ctx.closePath();ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.fillStyle=ctx.strokeStyle;
        for(const [x,y] of [[31,13],[25.5,32.7],[29.5,31],[26.5,43],[34.3,26.8],[29.6,28.2],[32.8,17.4]])ctx.lineTo(x,y);
        ctx.fill();
      },5,true);
      label(g,192,50,0,39,173.7,'z',(ctx,w)=>{
        text(ctx,tr('EXTRACCIÓN','EXHAUST'),w/2,24,17,'#fff6ed',710);
        for(const x of [18,w-18]){
          ctx.lineWidth=2.3;ctx.strokeStyle='#fff6ed';ctx.beginPath();
          ctx.moveTo(x,36);ctx.lineTo(x,12);ctx.lineTo(x-7,19);ctx.moveTo(x,12);ctx.lineTo(x+7,19);ctx.stroke();
        }
      },4);
      batch(g);attach(g,'fan');
      let span=0;
      function rotate(dt,speed){
        const rate=speed*18.7;
        // A más de medio paso entre fotogramas se integra el giro completo
        // para que la rueda no parezca retroceder en un equipo lento.
        const arc=Math.min(period,rate*Math.max(.035,dt*2));
        const fast=arc>.174;
        prop.visible=!fast;ghosts.visible=fast;
        if(fast&&span!==arc){
          span=arc;
          for(let j=0;j<samples;j++)
            ghosts.setMatrixAt(j,angle.makeRotationY(-arc*(j+.5)/samples));
          ghosts.instanceMatrix.needsUpdate=true;
          blur.opacity=.165+.084*(1-arc/period);
        }
        rotor.rotation.y=(rotor.rotation.y+Math.min(.38,dt*rate))%period;
      }
      return {g,rotate,exit:(d=0)=>world(g,0,33,-213-d)};
    }
    const fan=extractor();


    const leads={};
    function wiring(){
      const ktype=mat(0x219957,.43,.01);
      const mains=mat(0x272d32,.52),flex=mat(0x5d656d,.46);
      function route(key,material,r,points,n=96){
        const w=wire(material,r,n);w.set(points);leads[key]=w;
      }
      const [a,b]=cabinet.TC,[e,f]=probes.outputs;
      route('in',ktype,2.77,[a(),a(26),V(12,447,127),V(19,312,124),V(45,206,97),V(69,205,81),e(34),e(9),e()]);
      route('plate',ktype,2.77,[b(),b(41),V(38,569,154),V(71,594,148),V(78,671,109),
        V(53,755,38),V(68,786,12),f(31),f(11),f()]);
      leads.out=wire(ktype,2.77,141);
      const [ac,heater,air,motor]=cabinet.rear;
      const gland=B.port(-721,-134,5.04);
      route('ac',mains,5.04,[ac(),ac(48),V(-414,272,-327),V(-484,90,-409),V(-534,19,-429),
        V(-577,5.22,-426),V(-690,5.6,-376),V(-771,5.48,-271),V(-756,21,-212),...gland.entry(-.43,-1)],128);
      const coil=duct.heat;
      route('heater',flex,6.42,[heater(),heater(35),V(-96,650,-293),V(-2,521,-306),V(144,478,-286),
        V(259,570,-264),V(309,707,-281),coil(38),coil(12),coil()]);
      const wind=probes.wind;
      route('gage',mains,3.83,[air(),air(38),V(31,322,-326),V(176,157,-394),V(391,112,-376),
        V(570,143,-332),V(644,266,-222),wind(47),wind(16),wind()],126);
      const end=fan.exit;
      // Salida de la última abrazadera y bucle de retorno al conector
      // del motor. El radio de los dos codos es de 38 mm.
      const bend=[];
      for(let j=0;j<=6;j++){
        const a=j*pi/12;
        bend.push(V(X,1339+38*Math.sin(a),-162.1-38*(1-Math.cos(a))));
      }
      bend.push(V(X,1377,-216));
      for(let j=0;j<=12;j++){
        const a=j*pi/12;
        bend.push(V(X,1415-38*Math.cos(a),-231-38*Math.sin(a)));
      }
      route('fan',mains,4.4,[motor(),motor(48),V(-173,744,-330),V(24,764,-395),V(203,855,-311),
        V(296,941,-209),V(312,979,-174),V(318,1004,-162.1),V(318,1016,-162.1),
        V(318,1039,-162.1),V(318,1204,-162.1),V(318,1306,-162.1),V(318,1327,-162.1),
        ...bend,end(8.5),end()],198);
      leads.ac.o.userData.noFit=false;
      const clips=group();
      for(const y of [1026,1204,1318]){
        mesh(clips,drilled(42,16.4,12,0,4.93,1.9),m.black,X,y,-162.1).rotation.x=pi/2;
        for(const x of [-14,14])bolt(clips,X+x,y,-170.29,3.3,'-z');
      }
      batch(clips);
    }
    wiring();
    let lastDepth;
    function setProbe(depth=150){
      if(lastDepth===depth)return;
      lastDepth=depth;
      const z=492-depth;
      rail.carriage.position.z=z;
      if(B.view()==='graduation')B.focus('graduation',true);
      const c=cabinet.TC[2],u=rail.out,f=(z-342)/140;
      leads.out.slack(1010,t=>[
        c(),c(21),V(3,672,135),V(4,658-t*.56,188+t*.3),
        V(31,653-t*.83,240+f*32+t*.61),V(90,707-t*.64,282+f*54+t*.67),
        V(126,905-t*.41,294+f*96+t*.61),V(158,1120,327+f*123+t*.21),
        V(201,1297,z+5),u(37),u(16),u()
      ],-44,243);
    }


    // Trazadores didácticos de velocidad reducida. Siguen líneas suaves
    // alrededor de la instrumentación. El tono muestra el calentamiento
    // acumulado en cada hilo, no una medida puntual de la sonda de salida.
    function tracers(){
      const g=group(root,X,0,0),n=106,segments=8,random=rng(413);
      const h=new T.BufferGeometry(),lines=new Float32Array(n*(segments+1)*6);
      const attr=(k,array,size,live=false)=>{
        const a=new T.BufferAttribute(array,size);
        if(live)a.setUsage(T.DynamicDrawUsage);
        h.setAttribute(k,a);
      };
      const temp=new Float32Array(lines.length/3),ribbon=[],indices=[],params=[];
      for(let j=0;j<n;j++){
        const side=j%4?1:-1,z=12+random()**1.95*115;
        params.push({x:(random()-.5)*247,z:side*z,phase:random()*pi*2,height:random()*1296,
          edge:Math.exp(-(z-12)/46),scale:random()*.23+.89});
        for(let i=0;i<=segments;i++){
          const start=ribbon.length/2;
          ribbon.push(-1,i/segments,1,i/segments);
          if(i<segments)indices.push(start,start+1,start+2,start+1,start+3,start+2);
        }
      }
      attr('position',lines,3,true);attr('ribbon',new Float32Array(ribbon),2);
      attr('heat',temp,1,true);h.setIndex(indices);
      const mat=new T.ShaderMaterial({
        side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false,
        uniforms:{px:{value:.001},blue:{value:new T.Color(dark?0x50c5fd:0x0878d4)}},
        vertexShader:`
          uniform float px;
          attribute vec2 ribbon;
          attribute float heat;
          varying vec2 uv0;
          varying float hot;
          void main(){
            vec4 p=modelViewMatrix*vec4(position,1.);
            vec2 ax=(mat3(modelViewMatrix)*vec3(0.,1.,0.)).xy;
            vec2 side=vec2(ax.y,-ax.x)/max(.00001,length(ax));
            float width=max(.00191,-px*p.z);
            p.xy+=width*side*ribbon.x*(.52+.64*ribbon.y);
            gl_Position=projectionMatrix*p;
            uv0=ribbon;hot=heat;
          }`,
        fragmentShader:`
          uniform vec3 blue;
          varying vec2 uv0;
          varying float hot;
          void main(){
            vec3 c=mix(blue,vec3(.29,.746,.839),smoothstep(.0,.32,hot));
            c=mix(c,vec3(1.,.625,.072),smoothstep(.25,.55,hot));
            c=mix(c,vec3(.982,.173,.013),smoothstep(.44,.9,hot));
            float a=1.-smoothstep(.17,1.,abs(uv0.x));
            a*=smoothstep(.0,.81,uv0.y)*(1.-smoothstep(.90,1.,uv0.y));
            gl_FragColor=vec4(c,.964*a);
          }`
      });
      const flow=mesh(g,h,mat,0,0,0,false);
      flow.frustumCulled=false;flow.renderOrder=6;flow.userData.noPick=flow.userData.noFit=true;
      flow.onBeforeRender=()=>{
        mat.uniforms.px.value=2.74/(B.camera.projectionMatrix.elements[5]*Math.max(1,B.dim().h));
      };
      g.visible=false;
      const clamp=x=>Math.max(0,Math.min(1,x));
      const smooth=t=>t*t*(3-2*t);
      const away=(p,r)=>Math.sign(p||1)*Math.max(0,r-Math.abs(p));
      const falloff=(d,w)=>1-smooth(clamp(Math.abs(d)/w));
      function animate(dt,show,v,dp,area){
        g.visible=show&&v>.0006;
        if(!g.visible)return;
        const length=area*1e6/(2*W),start=Y-length/2;
        const t=Math.sqrt(v),lift=dt*(170*t+43*v),delta=clamp(Math.sqrt(Math.max(dp,0)/20));
        for(let i=0;i<n;i++){
          const a=params[i],rate=a.scale*(.83+.41*a.edge);
          a.height=(a.height+lift*rate)%1296;
          for(let j=0;j<=segments;j++){
            const l=(i*(segments+1)+j)*6;
            const y=Math.min(1410,Math.max(165,110+a.height+j/segments*(41+11*t)));
            const hot=clamp((y-start)/length)*a.edge*delta;
            let x=a.x+(3.8+6.6*hot)*Math.sin(y*.009+a.phase);
            let z=a.z+Math.sign(a.z)*(.6+Math.sin(y*.012+a.phase))*(3.25*hot+1);
            if(a.z>0){
              // Sonda de entrada en la pared izquierda.
              const bend=falloff(y-229,43);
              z+=away(a.z-66,10)*bend*smooth(clamp((37-x)/16));
              z+=falloff(y-Y,43)*a.edge*7;
            }else{
              // Vástago del anemómetro y soporte posterior de la placa.
              z+=away(a.z+27,15)*falloff(y-297,56)*smooth(clamp((x+58)/19));
              x+=away(a.x,50)*smooth(clamp((185-Math.abs(y-Y))/108));
            }
            // Separar las líneas de corriente en torno a la varilla
            // horizontal de T₃ desde la unión hasta el casquillo.
            const tip=150-(get().depth??150);
            const radius3=10*falloff(y-Y3,39)*smooth(clamp((z-tip+18)/18));
            if(radius3>0){
              const side=Math.sign(a.x+((3.8+6.6*a.edge*delta)*Math.sin(Y3*.009+a.phase))||1);
              x=side*Math.max(radius3,side*x);
            }
            const radius=Math.hypot(x,z);
            const gate=1-smooth(clamp((y-1352)/56))*clamp(1-136/radius);
            lines[l]=lines[l+3]=x*gate;lines[l+1]=lines[l+4]=y;lines[l+2]=lines[l+5]=z*gate;
            temp[l/3]=temp[l/3+1]=Math.min(1,hot*1.35);
          }
        }
        h.attributes.position.needsUpdate=h.attributes.heat.needsUpdate=true;
      }
      return {animate,g};
    }
    const flow=tracers();
    const views={
      '':t=>{
        const {w,h}=B.dim();
        const pad=by('reading').style.top?{bottom:Math.min(w,h)*.022}:{};
        return {obj:[stand,cabinet.g,duct.g,probes.g,rail.g,fan.g,leads.ac.o],az:t?-.31:-.39,
          el:t?.155:.196,height:.716,margin:1.034,pad};
      },
      display:()=>({points:[[-568,483,-12],[-91,762,5]],az:-.067,el:.052,height:.62,margin:1.016}),
      controls:()=>({obj:cabinet.g,az:-.14,el:.119,height:.525,margin:1.048}),
      plate:()=>{
        const h=get().p.area*1e6/(4*W);
        return {points:[[X-158,Y-h-22,-11],[X+158,Y+h+22,9]],az:-.083,el:.072,height:.793,margin:1.04};
      },
      duct:()=>({obj:[duct.g,fan.g],az:-.371,el:.155,height:.79,margin:1.012}),
      air:()=>({points:[[X-193,135,-77],[X+361,348,110],[X-193,337,78],[X+325,119,72]],az:.23,el:.092,height:.237,margin:1.047}),
      probe:t=>({points:[[X-24,Y3-41,516],[X+42,Y3+36,519],[X+145,Y3-64,168],
        [X+153,Y3+54,-149],[X+153,Y3-47,-146],[X-14,Y3+42,-150]],
        az:pi/2+Math.min(.088,.13*B.dim().w/B.dim().h),el:.126,height:1.328,margin:1.035}),
      graduation:()=>{
        const z=492-(get().depth??150);
        return {points:[[X+21,Y3-41,z+55],[X+21,Y3+17,z+55],[X+22,Y3-41,z-55],[X+22,Y3+17,z-55]],
          az:pi/2,el:.052,height:1.319,margin:1.073};
      },
      fan:()=>({obj:fan.g,az:.23,el:1.028,height:1.46,margin:1.065}),
      rear:()=>({obj:root,az:pi-.287,el:.153,height:.704,margin:1.035})
    };
    let prevArea,prevLevel,prevWind,prevOn,prevStopped,lastFlow=false;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let rpm=0;
    function draw(full=false){
      const s=get(),d=s.delta,k=s.on?s.level:0;
      setProbe(s.depth);
      const a=model.readings(s.p,k,d,s.rows[k-1],s.stable);
      const change=full||prevArea!==s.p.area||prevLevel!==k||prevWind!==s.p.wind||prevOn!==s.on||prevStopped!==s.stopped;
      if(change){
        const changedArea=prevArea!==s.p.area;
        prevLevel=k;prevArea=s.p.area;prevWind=s.p.wind;prevOn=s.on;prevStopped=s.stopped;
        cabinet.powerState(s.on,s.stopped);cabinet.heat(s.level);cabinet.wind(s.wind);
        plate.height(prevArea);
        if(changedArea&&B.view()==='plate')B.focus('plate',true);
        redraw(true);
      }
      a.out=s.tip??model.distribution(s.p,d).at(s.depth??150);
      cabinet.write(a,s.on,s.stable);
      if(lastFlow!==s.traces||full||reduced.matches){
        flow.animate(0,s.traces,a.v,d,s.p.area);lastFlow=s.traces;redraw();
      }
    }
    let elapsed=0;
    function animate(dt,ts){
      if(document.querySelector('dialog[open]')||document.body.classList.contains('guide-on'))return false;
      const moving=tick(dt,ts);
      const {p,delta,traces}=get();
      if(reduced.matches)return moving;
      elapsed+=dt;
      if(delta<.003&&!p.wind&&!rpm&&!moving){if(flow.g.visible){flow.g.visible=false;redraw()}return false}
      const target=p.wind;
      if(elapsed>=1/30||dt===0){
        const deltaT=Math.min(.14,elapsed);elapsed=0;
        if(rpm||target){
          rpm+=(target-rpm)*(-Math.expm1(-deltaT/.23));
          if(Math.abs(rpm-target)<.015)rpm=target;
          fan.rotate(deltaT,rpm);redraw(false,[X-141,1447,-141,X+141,1486,141]);
        }
        if(traces){
          flow.animate(deltaT,true,model.flow(p,delta).v,delta,p.area);
          redraw(false,[X-145,159,-145,X+145,1411,145]);
        }
      }
      return moving||!!rpm||!!target||traces&&delta>.002;
    }
    B.ambient('conducto',stand,cabinet.g,duct.g,probes.g,fan.g,rail.g,rail.carriage);
    B.start({views,tick:animate,moving:()=>!!get().scanning,layout:()=>{
      const v=B.view();
      if(get().exploring)queueMicrotask(()=>{
        if(B.view()===''&&get().exploring)B.focus(v==='graduation'?v:'probe',true);
      });
    }});draw(true);
    document.addEventListener('close',()=>redraw(),true);
    new MutationObserver(()=>redraw()).observe(document.body,{attributes:true,attributeFilter:['class']});
    return {B,draw};
  }
  window.MetDuct=apparatus;
})();
