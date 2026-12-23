/* Conducto vertical para convección natural y forzada.
 * Geometría en mm. Placa de dos caras, termopares de tipo K, anemómetro,
 * calefactor, admisión inferior y ventilador axial de extracción. */
(() => {
  'use strict';
  function apparatus(ui,get,action,tick){
    const {tr,by,rng}=MetData,model=MetConvection;
    const B=MetBench(ui,{regions:true,poster:'conducto',wheels:true,portraitAt:1,fov:33,maxDistance:10,near:.042,exposure:.986}),A=MetInstruments(B);
    const {T,pi,rad,V,m,group,live,root,mat,flat,finish,mesh,box,cyl,ball,ring,turn,
      label,text,texture,world,foot,wire,attach,redraw,studio,knob,screw,batch,tube,plane,lin}=B;
    const white=finish(0xdedfdc,'paint'),enamel=finish(0xcfd2d1,'paint');
    const slate=finish(0x465366,'paint'),frame=finish(0x424a55,'metal'),coat=finish(0x252930,'paint');
    const red=finish(0xb22b23,'paint'),green=finish(0x14794d),grey=finish(0x96a1a5);
    const ink='#192b38',accent='#24578a',line='#717d81';
    const X=318,Y=792,W=278;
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
          for(const dy of [26,101])bolt(bracket,0,dy,3.4,6);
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
        cyl(g,7,1,m.zinc,x,y,.6,'z');bolt(g,x,y,1,4.87);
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
        const values=[a.air.toFixed(1),a.surface.toFixed(2),a.out.toFixed(1),a.v.toFixed(2),a.electric.toFixed(2)];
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
            [tr('T₃   SALIDA','T₃   OUTLET'),'°C',291,1,122,3],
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
        label(k,178,204,0,-13,.37,'z',(ctx,w)=>{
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
        cyl(k,41.8,6,m.black,0,0,3.8,'z');
        cyl(k,39.6,3,m.zinc,0,0,7,'z');
        const index=group(k,0,0,7);
        knob(index,34.4,28.9,coat,0,0,0,'z',62);
        cyl(index,32.4,3.1,slate,0,0,29,'z',52,34);
        ring(index,30.5,1.3,m.dark,0,0,30.4,'z',56);
        cyl(index,28.2,1.4,m.black,0,0,31.1,'z',56);
        box(index,4.1,21.5,2.2,1,m.ivory,0,23.1,32);
        box(index,4.1,2.6,26,1,m.ivory,0,34,17);
        batch(index);
        const change=(n)=>action(id,n*(wind?.5:1));
        attach(k,'controls',null,(dx,dy,e,d)=>{
          d.total=(d.total||0)+(dx-dy)*.103;
          const n=Math.trunc(d.total);
          if(n){d.total-=n;change(n)}
        },n=>change(n));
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
        cyl(k,r+3.1,15,m.black,0,0,-8,'z',20);
        for(let i=0;i<4;i++)ring(k,r+1-i*.61,1.54,collar,0,0,-13-i*4,'z',20,6);
        cyl(k,r-2,22,collar,0,0,-22.3,'z',20,r-2.95);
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
    function channel(){
      const g=group(root,X,0,0);
      // Entrada inferior abierta. Las cantoneras y el panel trasero soportan
      // el peso. La tapa frontal es acrílica y va atornillada sobre la junta.
      box(g,308,1271,4,1.16,white,0,784.5,-152);
      for(const s of [-1,1]){
        box(g,4,1271,302,1.2,enamel,s*152,784.5,0);
        box(g,24,1270,7,1.8,white,s*157,784.5,-153);
        box(g,9,1270,29,1.6,white,s*154,784.5,-142);
        box(g,25,1270,6,1.4,white,s*144,784.5,150);
        box(g,11,1260,3,1.31,m.rubber,s*141,784,154);
        box(g,2,1245,12,.87,m.grey,s*154.7,788,137);
        for(const y of [177,375,577,785,992,1193,1392]){
          cyl(g,7.36,2.6,m.zinc,s*141,y,162.6,'z');
          bolt(g,s*141,y,163.7,4.25);
        }
        for(const y of [173,537,909,1390])for(const z of [-139,132])bolt(g,155*s,y,z,4.47,s>0?'x':'-x');
        for(const z of [-121,121])box(g,5,31,42,.7,slate,s*152,151,z);
      }
      for(const y of [161,1402]){
        box(g,298,23,6,1.32,white,0,y,150);
        box(g,287,8,2.6,.65,m.rubber,0,y,154);
        for(const x of [-84,0,84])bolt(g,x,y,161.7,4.42);
      }
      const cover=box(g,301,1266,6,1.35,studio.glass({spec:.32,a0:.068,a1:.52}),0,784.5,158.55);
      cover.renderOrder=8;cover.userData.noPick=true;
      for(const x of [-146,146])box(g,9,5,289,.8,frame,x,154,0);
      inletMesh(g,157);
      // Inserción central desde el perfil trasero. El cable y el termopar
      // llegan a la placa por este soporte, sin cruzar la corriente a la vista.
      const socket=group(g,0,Y-59,-154);
      cyl(socket,29,8,m.zinc,0,0,-3.9,'z',8);
      cyl(socket,21,24,slate,0,0,-12,'z',24);
      cyl(socket,15,23,m.black,0,0,-28,'z');
      for(let j=0;j<4;j++)ring(socket,13.6-j*.68,2,m.rubber,0,0,-38-j*4.1,'z',22,6);
      cyl(socket,9.3,30,m.rubber,0,0,-46,'z');
      box(g,77,164,9,4,m.zinc,0,Y,-146);
      for(const y of [-66,66])for(const x of [-23,23])bolt(g,x,Y+y,-141.27,5);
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
      for(const [j,y,z] of [[0,229,66],[1,Y,5.55],[2,1334,66]]){
        const mount=group(g,-154,y,z);
        cyl(mount,19.5,5,m.zinc,-2.16,0,0,'x',21);
        cyl(mount,15,12,m.steel,-9,0,0,'x',6);
        cyl(mount,10,19,m.black,-18,0,0,'x',20);
        for(let i=0;i<4;i++)ring(mount,9.48-i*.67,.91,m.black,-27-3.15*i,0,0,'x',18,6);
        cyl(mount,5.73,19,green,-31,0,0,'x',14,7);
        const length=j===1?10:158;
        cyl(mount,2.63,length,m.steel,length/2-.07,0,0,'x',16);
        if(j!==1){
          cyl(mount,2,17,m.zinc,length+7,0,0,'x',16);
          ball(mount,2.24,m.copper,length+16,0,0,14);
        }
        box(mount,1.96,32,55,.98,white,-1.62,0,54);
        label(mount,50,27,-2.74,0,54,'-x',ctx=>text(ctx,'T'+(j+1),25,13,16.3,ink),5);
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
      cyl(gage,5,23,m.black,173,0,-45,'z');
      batch(gage);attach(gage,'air');
      batch(g);attach(g,'duct');
      return {g,outputs,wind:d=>world(gage,173,0,-56-(d||0))};
    }
    const probes=sensors();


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
      for(let j=0;j<13;j++)ring(g,15+11.1*j,1.62,grille,0,94.84,0,'y',68,6);
      cyl(g,17.4,4,m.zinc,0,93.64,0,'y',32);
      cyl(g,46.33,26,vinyl,0,19,0,'y',38);
      cyl(g,14.4,36,m.steel,0,37,0);
      const rotor=group(g,0,46,0);
      const impeller=mat(0x32383d,.34,.25,{side:T.DoubleSide});
      // Siete palas de cuerda y torsión variables, con holgura radial de 4 mm.
      const positions=[],indices=[];
      const n=15,h=7;
      for(let k=0;k<7;k++){
        const offset=positions.length/3;
        for(let i=0;i<=n;i++)for(let j=0;j<=h;j++){
          const s=i/n,f=j/h-.5;
          const radius=48+s*91-7*s**6*(f*2)**2;
          const a=k*(2*pi/7)+.46*s*s+f*(.67-.18*s);
          const y=-f*(33-9*s)+4*(1-4*f*f);
          positions.push(radius*Math.sin(a),y,radius*Math.cos(a));
          const id=offset+i*(h+1)+j;
          if(i<n&&j<h)indices.push(id,id+h+1,id+1,id+h+1,id+h+2,id+1);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setIndex(indices);geo.computeVertexNormals();
      const prop=mesh(rotor,geo,impeller,0,0,0,false);
      // Las cuatro exposiciones cortas solo se activan al girar deprisa.
      // Se reutiliza el mismo índice y el mismo búfer para todas ellas.
      const ghosts=live(group(rotor));
      const blur=impeller.clone();blur.transparent=true;blur.opacity=.335;blur.depthWrite=false;
      for(let j=0;j<4;j++){
        const blade=mesh(ghosts,geo,blur,0,0,0,false);
        blade.rotation.y=j*.21;
      }
      ghosts.visible=false;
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
      cyl(g,6.65,13,m.black,0,33,-208,'z');
      label(g,192,50,0,39,173.7,'z',(ctx,w)=>{
        text(ctx,tr('EXTRACCIÓN','EXHAUST'),w/2,24,17,'#fff6ed',710);
        for(const x of [18,w-18]){
          ctx.lineWidth=2.3;ctx.strokeStyle='#fff6ed';ctx.beginPath();
          ctx.moveTo(x,36);ctx.lineTo(x,12);ctx.lineTo(x-7,19);ctx.moveTo(x,12);ctx.lineTo(x+7,19);ctx.stroke();
        }
      },4);
      batch(g);attach(g,'fan');
      function rotate(dt,speed){
        const fast=speed>=1.14;
        prop.visible=!fast;ghosts.visible=fast;
        rotor.rotation.y=(rotor.rotation.y+dt*speed*18.7)%(2*pi);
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
      const [a,b,c]=cabinet.TC,[e,f,u]=probes.outputs;
      route('in',ktype,2.77,[a(),a(26),V(12,447,127),V(19,312,124),V(45,206,97),V(69,205,81),e(34),e(9),e()]);
      route('plate',ktype,2.77,[b(),b(41),V(38,569,154),V(71,594,148),V(78,671,109),
        V(53,755,38),V(68,786,12),f(31),f(11),f()]);
      route('out',ktype,2.77,[c(),c(31),V(-13,693,151),V(-48,764,184),V(-39,925,155),V(-7,1107,99),
        V(31,1282,71),V(63,1326,67),u(30),u(13),u()],137);
      const [ac,heater,air,motor]=cabinet.rear;
      const gland=B.port(-721,-134);gland.scale.multiplyScalar(1.58);
      route('ac',mains,5.04,[ac(),ac(48),V(-414,272,-327),V(-484,90,-409),V(-557,5.8,-427),
        V(-690,5.6,-376),V(-763,5.25,-239),V(-739,5.1,-177),V(-723,8,-146),V(-721,4,-134)]);
      const coil=duct.heat;
      route('heater',flex,6.42,[heater(),heater(35),V(-96,650,-293),V(-2,521,-306),V(144,478,-286),
        V(259,570,-264),V(309,707,-281),coil(38),coil(12),coil()]);
      const wind=probes.wind;
      route('gage',mains,3.83,[air(),air(38),V(31,322,-326),V(176,157,-394),V(391,112,-376),
        V(570,143,-332),V(644,266,-222),wind(47),wind(16),wind()],126);
      const end=fan.exit;
      route('fan',mains,4.4,[motor(),motor(48),V(-173,744,-330),V(24,764,-395),V(203,855,-311),
        V(298,956,-208),V(318,1026,-164),V(318,1204,-162),V(318,1364,-164),
        V(318,1402,-230),V(318,1433,-254),V(318,1450,-246),end(15),end()],159);
      leads.ac.o.userData.noFit=false;
      const clips=group();
      for(const y of [1026,1204,1364]){
        box(clips,42,12,17,1.9,m.black,X,y,-162);
        for(const x of [-14,14])bolt(clips,X+x,y,-171,3.3,'-z');
      }
      batch(clips);
    }
    wiring();

    // Trazadores didácticos. La estela nace al pasar por el borde inferior
    // de la placa. Se representa a cámara lenta para poder seguir su ascenso.
    function tracers(){
      const g=group(root,X,0,0);
      const n=104,random=rng(413);
      const h=new T.BufferGeometry(),lines=new Float32Array(n*6),colors=new Float32Array(n*6);
      h.setAttribute('position',new T.BufferAttribute(lines,3).setUsage(T.DynamicDrawUsage));
      h.setAttribute('color',new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage));
      const mat=new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.84,depthWrite:false,toneMapped:false});
      const flow=new T.LineSegments(h,mat);
      flow.frustumCulled=false;flow.renderOrder=10;flow.userData.noPick=true;
      g.add(flow);g.visible=false;
      const params=[];
      for(let j=0;j<n;j++){
        const side=j%5?-1:1;
        const z=8+random()**1.72*120;
        params.push({x:(random()-.5)*250,z:-side*z,phase:random()*pi*2,height:random()*1245,edge:Math.exp(-(z-8)/55)});
      }
      const cool=lin(dark?0x50c5fd:0x0d77bf),warm=lin(0xf34c10),c=new T.Color();
      function animate(dt,show,v,dp,area){
        g.visible=show&&v>.0006;
        if(!g.visible)return;
        const length=area*1e6/(2*W),start=Y-length/2;
        for(let i=0;i<n;i++){
          const a=params[i],p=a.height/1245;
          a.height=(a.height+dt*(140*Math.sqrt(v)+39*v)*(.64+.63*a.edge))%1245;
          for(let j=0;j<2;j++){
            const l=i*6+j*3,y=166+a.height+j*Math.min(1405-166-a.height,21+11*Math.sqrt(v));
            const wave=Math.sin(p*18+a.phase);
            const hot=Math.max(0,Math.min(1,(y-start)/length))*a.edge*Math.min(1,Math.sqrt(Math.max(dp,0)/20));
            lines[l]=a.x+(4.5+10*hot)*Math.sin(y*.009+a.phase);
            lines[l+1]=y;
            lines[l+2]=a.z+(a.z<0?-1:1)*(.5+wave)*Math.min(5,hot*4);
            c.copy(cool).lerp(warm,Math.min(1,hot*1.52));c.toArray(colors,l);
          }
        }
        h.attributes.position.needsUpdate=h.attributes.color.needsUpdate=true;
      }
      return {animate,g};
    }
    const flow=tracers();
    const views={
      '':t=>{
        const {w,h}=B.dim(),horizontal=w>h*1.03&&by('reading').offsetWidth;
        const pad=horizontal?{bottom:8,left:Math.min(w*.31,by('reading').offsetWidth*.92)}:{};
        return {obj:[stand,cabinet.g,duct.g,probes.g,fan.g,leads.ac.o],az:t?-.31:-.39,
          el:t?.155:.196,height:.716,margin:1.034,pad};
      },
      display:()=>({points:[[-568,483,-12],[-91,762,5]],az:-.067,el:.052,height:.62,margin:1.016}),
      controls:()=>({obj:cabinet.g,az:-.14,el:.119,height:.525,margin:1.048}),
      plate:()=>{
        const h=get().p.area*1e6/(4*W);
        return {points:[[X-158,Y-h-22,-11],[X+158,Y+h+22,9]],az:-.083,el:.072,height:.793,margin:1.04};
      },
      duct:()=>({obj:duct.g,az:-.371,el:.155,height:.77,margin:1.012}),
      air:()=>({points:[[X-193,135,-77],[X+361,348,110],[X-193,337,78],[X+325,119,72]],az:.23,el:.092,height:.237,margin:1.047}),
      fan:()=>({obj:fan.g,az:.23,el:1.028,height:1.46,margin:1.065}),
      rear:()=>({obj:root,az:pi-.287,el:.153,height:.704,margin:1.035})
    };
    let prevArea,prevLevel,prevWind,prevOn,prevStopped,lastFlow=false;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let rpm=0;
    function draw(full=false){
      const s=get(),d=s.delta,k=s.on?s.level:0;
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
    B.ambient('conducto',stand,cabinet.g,duct.g,probes.g,fan.g);
    B.start({views,tick:animate});draw(true);
    document.addEventListener('close',()=>redraw(),true);
    new MutationObserver(()=>redraw()).observe(document.body,{attributes:true,attributeFilter:['class']});
    return {B,draw};
  }
  window.MetDuct=apparatus;
})();
