/* Ensayo del pluviómetro de balancín por caudal conocido.
 * Las piezas se expresan en milímetros. Todos los movimientos y visores
 * dependen del instante del ensayo y del volumen calculado en idf.js. */
(() => {
  'use strict';
  function build(ui,get,act,tick){
    const R=MetIDF,{tr,fmt}=MetData;
    const B=MetBench(ui,{regions:true,wheels:true,poster:'pluviometro',fov:34,portraitAt:.938,near:.022,exposure:.996});
    const A=MetInstruments(B);
    const {T,pi,rad,V,m,group,live,root,mat,flat,finish,mesh,box,cyl,ball,ring,turn,
      label,text,texture,world,foot,wire,attach,redraw,studio,knob,screw,batch,tube,plane,lin,glass,lathe}=B;
    const white=finish(0xdcdedc,'paint'),enamel=finish(0x596875,'paint'),meterCase=finish(0x30404f,'rubber');
    const slate=finish(0x465366,'paint'),coat=finish(0xe4e2d7,'paint');
    const cast=mat(0x898c8e,.54,.67,{bumpMap:studio.grain,bumpScale:.000097});
    const anodized=mat(0xbcc0bc,.32,.78,{bumpMap:studio.grain,bumpScale:.000021});
    const red=mat(0x9a3326,.245,.31),rim=mat(0xe0e2e1,.205,.86);
    const green=finish(0x24604b,'paint'),brass=mat(0xb58a4a,.27,.87);
    const ink='#182831',blue='#244d77',cream='#edf1e9';
    const G=group(root,-52,0,-13),pivot=239,top=393,lip=Math.sqrt(20000/pi);
    const head=group(G,-34,0,9),rodX=-165,rodZ=-88,strap=618.4;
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
      clamp(492,false);clamp(strap,true);
      // Aro inferior con apoyo de caucho, más una abrazadera a media altura.
      const support=group(head);
      turn(support,[[39,487],[62,487],[63,488.5],[63,494],[62,495],[39,495],[39,487]],cast,0,0,0,64);
      ring(support,53.8,2.82,m.rubber,0,496,0,'y',72);
      turn(support,[[60,strap-8.5],[62,strap-8.5],[62,strap+8.5],[60,strap+8.5],[60,strap-8.5]],cast,0,0,0,64);
      for(const y of [strap-6,strap+5])ring(support,59.64,1.63,m.rubber,0,y,0,'y',60);
      for(const s of [-1,1])box(support,2.1,16.7,13,1.01,cast,s*3,strap,-67.5);
      cyl(support,2.66,17,m.steel,0,strap,-70,'x',12);
      cyl(support,5.1,5.8,m.zinc,6.7,strap,-70,'x',6);
      screw(support,-8.4,strap,-70,4.5,'-x');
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

    // Gotas y aire, cada fase en una única llamada de dibujo. En la
    // interfaz agua/aire el borde de la burbuja presenta reflexión total.
    function pearls(parent,count,air=false){
      const mat=new T.ShaderMaterial({
        uniforms:{env:studio.bench.material.uniforms.environmentMap,inside:{value:air?1:0}},
        transparent:true,depthWrite:false,toneMapped:false,
        vertexShader:`
          varying vec3 eye,n;
          void main(){
            vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
            mat3 m=mat3(instanceMatrix);
            vec3 scale=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
            n=normalize(mat3(modelMatrix)*m*(normal/max(scale,vec3(.00001))));
            eye=cameraPosition-p.xyz;
            gl_Position=projectionMatrix*viewMatrix*p;
          }`,
        fragmentShader:`
          uniform sampler2D env;
          uniform float inside;
          varying vec3 eye,n;
          vec3 room(vec3 r){
            vec2 uv=vec2(atan(r.x,-r.z)*.15915494,asin(clamp(r.y,-1.,1.))*.31830989)+.5;
            return texture2D(env,uv).rgb;
          }
          void main(){
            vec3 V=normalize(eye),N=normalize(n),R=reflect(-V,N);
            float a=clamp(dot(N,V),0.,1.);
            float ratio=mix(.7502,1.333,inside);
            float ct=sqrt(max(0.,1.-ratio*ratio*(1.-a*a)));
            float rs=(ratio*a-ct)/max(.0001,ratio*a+ct);
            float rp=(a-ratio*ct)/max(.0001,a+ratio*ct);
            float fresnel=.5*(rs*rs+rp*rp);
            float glow=smoothstep(.828,.968,dot(R,vec3(-.44,.81,.39)));
            vec3 light=room(R);
            float spec=glow+.84*smoothstep(.68,.964,light.g);
            vec3 lower=vec3(.12,.286,.376),upper=vec3(.739,.904,.964);
            vec3 c=mix(lower,upper,smoothstep(-.76,.045,-R.y));
            c=mix(c,light*.93+.074,.41+.47*fresnel);
            c+=vec3(.104,.134,.16)*pow(1.-a,2.1)+vec3(spec);
            float opacity=mix(.684,.193,inside)+.715*fresnel+spec;
            gl_FragColor=vec4(c,clamp(opacity,0.,.986));
          }`
      });
      const dots=new T.InstancedMesh(new T.SphereGeometry(1,14,9),mat,count);
      dots.renderOrder=air?6:5;
      dots.frustumCulled=false;
      dots.userData.noPick=dots.userData.noFit=true;
      dots.instanceMatrix.setUsage(T.DynamicDrawUsage);
      parent.add(dots);
      return dots;
    }
    function waterShine(top,rings){
      top.uniforms.ringA={value:rings[0]};
      top.uniforms.ringB={value:rings[1]};
      top.vertexShader='varying vec2 liquidPoint;\n'+
        top.vertexShader.replace('wp=p.xyz;', 'wp=p.xyz;liquidPoint=position.xz;');
      top.fragmentShader=top.fragmentShader
        .replace('uniform vec4 film;',`
          uniform vec4 film;
          uniform vec4 ringA,ringB;
          varying vec2 liquidPoint;
          vec2 ripple(vec4 ring){
            if(ring.w<=0.)return vec2(0.);
            vec2 d=liquidPoint-ring.xy;
            float r=length(d),s=(r-1.23*ring.z)*.086;
            float slope=ring.w* sin((r-ring.z)*.62832)/(1.+s*s*s*s);
            return slope*d/max(1.,r);
          }`)
        .replace('if(dot(V,N)<0.) N=-N;',`
          vec2 rise=ripple(ringA)+ripple(ringB);
          N=normalize(N+vec3(rise.x,0.,rise.y));
          if(dot(V,N)<0.) N=-N;`);
    }
    function waterCylinder(g,y,r,baseRadius=0,waves=null){
      let shell;
      const surf=group(g);
      if(waves){
        // El reflejo superficial se superpone después de la imagen
        // transmitida. Evita volver a muestrear su propio menisco.
        // La atenuación ya forma parte del recorrido óptico en el agua.
        const top=studio.glass({side:T.DoubleSide,a0:.022,a1:.124,spec:.63,pw:4.1,color:0x89b4ba});
        waterShine(top,waves);
        turn(surf,[[baseRadius,.84],[baseRadius+.35,.38],[baseRadius+1.4,.08],[baseRadius+3.1,0],[baseRadius+4,0],
          [r-5,0],[r-4,0],[r-2,.087],[r-1,.34],[r-.38,.79],[r,1.46]],top,0,0,0,88).renderOrder=9.22;
        ring(surf,r-.23,.22,flat(0xd0eef3,{transparent:true,opacity:.46,depthWrite:false}),0,1.23,0,'y',88).renderOrder=9.31;
      }else{
        const tint=mat(0x90b9cc,.127,.02,{transparent:true,opacity:.217,depthWrite:false,side:T.DoubleSide});
        shell=cyl(g,r,1,tint,0,y,0,'y',72,r,true);shell.renderOrder=3;
        const disk=mesh(surf,new T.RingGeometry(baseRadius||.001,r,72),
          mat(0xa6d7dc,.127,.21,{transparent:true,opacity:.365,depthWrite:false,side:T.DoubleSide}),0,0,0,false);
        disk.rotation.x=-pi/2;disk.renderOrder=4;
        glass(surf,[[baseRadius||.01,.07],[r-2,.07],[r-.61,.5],[r,1.46]],{a0:.099,a1:.68,spec:.93,ro:5},72);
        const rim=ring(surf,r-.38,.33,flat(0xe3f5fd,{transparent:true,opacity:.79,depthWrite:false}),0,.93,0,'y',72);
        rim.renderOrder=6;
      }
      return h=>{
        surf.visible=h>.02;
        if(shell){
          shell.visible=surf.visible;
          shell.scale.y=Math.max(h,.01);shell.position.y=y+h/2;
        }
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
    // Cilindros concéntricos. La cara exterior lleva las graduaciones.
    // Una sola copia del fondo sirve para el tubo, las burbujas y el
    // soporte. El cálculo equivalente del modo ligero está en trazado.c.
    function refractBottle(o,level){
      const mat=o.material,origin=V(),draw=o.onBeforeRender;
      mat.userData.fringe=.016;
      mat.uniforms.mariotte=level;
      mat.uniforms.bottleOrigin={value:origin};
      mat.uniforms.bottleLens={value:B.camera.projectionMatrix};
      o.onBeforeRender=function(...args){
        origin.setFromMatrixPosition(this.matrixWorld);
        draw.apply(this,args);
      };
      mat.fragmentShader=mat.fragmentShader
        .replace('uniform vec4 film;',`
          uniform vec4 film;
          uniform float mariotte;
          uniform vec3 bottleOrigin;
          uniform mat4 bottleLens;
          void coat(inout vec3 c,inout float f,vec3 tone,float t){
            float a=t*(1.-f);
            f+=a;c=mix(c,tone,a/max(.00001,f));
          }
          void columnView(vec3 P,vec3 i,vec2 uv,inout vec2 offset,inout vec3 c,inout float f){
            const float r=59.43,a=56.32,delta=r*r-a*a,glassIndex=1.473;
            float weight=smoothstep(501.,509.,P.y)*(1.-smoothstep(712.,723.,P.y))*
                         smoothstep(.08,.36,dot(i.xz,i.xz));
            if(weight<=0.)return;
            vec3 n=normalize(vec3(P.x,0.,P.z));
            vec3 p=vec3(r*n.x,P.y,r*n.z);
            vec3 glass=refract(i,n,1./glassIndex);
            float b=-dot(p.xz,glass.xz);
            float t=delta/(b+sqrt(max(0.,b*b-dot(glass.xz,glass.xz)*delta)));
            vec3 at=p+glass*t,front=vec3(at.x,0.,at.z)/a;
            float level=at.y-mariotte;
            bool wet=level<0.;
            float eta=glassIndex/(wet?1.333:1.);
            vec3 mid=refract(glass,front,eta);
            float ca=-dot(mid,front);
            float rim=1.-smoothstep(.027,.284,ca);
            coat(c,f,vec3(.095,.177,.193),.85*rim*weight);
            if(rim>=1.)return;
            float toAxis=a*ca/max(.0001,dot(mid.xz,mid.xz));
            vec3 axis=at+mid*toAxis,back=axis+mid*toAxis;
            vec3 rear=vec3(-back.x,0.,-back.z)/a;
            vec3 through=refract(mid,rear,1./eta);
            b=dot(back.xz,through.xz);
            t=delta/(b+sqrt(b*b+dot(through.xz,through.xz)*delta));
            vec3 beyond=back+through*t;
            vec3 outDir=refract(through,vec3(-beyond.x,0.,-beyond.z)/r,glassIndex);
            float radius=length(axis.xz);
            vec2 g=.5*vec2(bottleLens[0][0],bottleLens[1][1]);
            float pixel=clamp(1000.*pixelSize.y/(gl_FragCoord.w*g.y),.19,1.63);
            float fill=1.-smoothstep(-.62*pixel,.62*pixel,level);
            weight*=1.-rim;
            coat(c,f,vec3(.455,.66,.722)*(.65+.35*lightMode),.103*weight*fill);
            vec3 hit=mix(axis,beyond,(1.-.49*fill)*smoothstep(17.,34.,radius));
            float intersect=smoothstep(-pixel,pixel,(back.y-mariotte)*(wet?1.:-1.));
            if(intersect>0.){
              float len=min(2.*toAxis,abs(level)/max(.0001,abs(mid.y)));
              hit=mix(hit,at+mid*len,intersect);
              vec3 tone=vec3(.047,.082,.093)+.86*outside(vec3(mid.x,-mid.y,mid.z));
              float reflected=wet?1.:.0204+.9796*pow(max(0.,1.-abs(mid.y)),5.);
              coat(c,f,tone,weight*intersect*(.12+.55*reflected));
            }
            vec3 dev=mat3(viewMatrix)*((hit-P)*.001);
            vec2 dx=(g*dev.xy+(uv-.5)*dev.z)/max(.001,1./gl_FragCoord.w-dev.z);
            vec2 margin=(min(uv,1.-uv)-.5*pixelSize)/(abs(dx)+pixelSize*2.);
            offset=mix(offset,dx*min(1.,min(margin.x,margin.y)),weight);
            float side=smoothstep(19.,43.,radius)*fill*(1.-intersect);
            if(side>0.){
              vec3 wall=vec3(.024,.057,.065)+.924*outside(outDir);
              coat(c,f,wall,weight*side*(.317+.55*smoothstep(38.,46.2,radius)));
            }
            float dark=1.-smoothstep(.09,.47+.58*pixel,abs(level+.32));
            float line=1.-smoothstep(.06,.53+.41*pixel,abs(level-1.08));
            coat(c,f,vec3(.068,.128,.148),.86*dark*weight);
            coat(c,f,vec3(.803,.944,.976),.8*line*weight);
          }`)
        .replace('vec2 uv=gl_FragCoord.xy*pixelSize;',`
          vec2 uv=gl_FragCoord.xy*pixelSize;
          columnView((wp-bottleOrigin)*1000.,-V,uv,offset,c,f);`);
    }
    function reservoir(){
      const g=group(head);
      const shell=[[3.44,490],[10.5,490],[12,497],[20.6,499],[51,499],[56,500],
        [58.77,503],[59.43,508],[59.43,713],[58.41,722],[55.67,726],[28,734],[23,737],
        [22.7,745],[25.5,746],[25.1,750],[23.6,751.4],[19.1,751.3],[18.75,745]];
      const walls=glass(g,shell,{...glassOuter,a0:.052,spec:1.04,wallMM:3.11},88);
      const front=walls.children[1],level={value:0};
      walls.children[0].renderOrder=3.87;
      refractBottle(front,level);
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
      const waves=[new T.Vector4(),new T.Vector4()];
      const liquid=waterCylinder(g,502.7,r,4.52,waves);
      // Al salir agua, el aire entra por el tubo. Mientras se separa
      // una burbuja la cámara de aire se expande ligeramente. La siguiente
      // crece cuando la primera ya ha despejado la boca. Al cerrar la llave
      // se congela la admisión, pero las burbujas libres siguen subiendo.
      const bubbles=pearls(g,20,true),airMatrix=new T.Matrix4();
      const unit=.123,detach=.046;
      // En la vista del tubo solo se mueven las burbujas si quedan
      // fuera del campo el menisco, el chorro y el balancín.
      bubbles.renderOrder=6.01;
      const area=new T.Box3(),inView=(fr,x,y,z,X,Y,Z)=>{
        area.min.set(x,y,z);area.max.set(X,Y,Z);
        return fr.intersectsBox(area.applyMatrix4(root.matrixWorld));
      };
      let layer;
      if(B.renderer?.software)B.renderer.foreground=fr=>{
        if(B.view()!=='tube'||inView(fr,-146,level.value-5,-64,-26,791,56)||
           inView(fr,-92,390,-10,-80,427,2)||inView(fr,-185,0,-147,82,302,121))return null;
        // En pantallas estrechas asoma la rueda por el borde inferior.
        const angle=wheel.rotation.z;
        if(!layer||layer.angle!==angle)layer={renderOrder:bubbles.renderOrder,angle};
        return layer;
      };
      function aerate(run,z,maxY){
        const delivered=(z.clock-run.start)*run.q,n=Math.floor(delivered/unit);
        const period=unit/run.q,lag=Math.min(detach,period*.69);
        bubbles.count=0;
        for(const v of waves)v.w=0;
        let pulses=0;
        for(let i=n+1;i>0&&i>n-19;i--){
          const delay=i===1?0:lag;
          const elapsed=z.clock-run.start-(i-1)*period;
          const ml=unit*Math.min(1,(elapsed-delay)/(period-delay));
          if(ml<1e-8)continue;
          const born=Math.min(run.stop,run.start+i*period);
          const age=Math.max(0,z.s-born);
          const seed=i*2.39996323,a=Math.min(1,age/.067),u=a*a*(3-2*a);
          const rise=Math.max(0,age-.067);
          let travel=rise<.018?rise*rise/.036:rise-.009;
          const r=Math.cbrt(750*ml/pi);
          const y=513-r*(.824+.41*u)+travel*191;
          // El primer contacto con la superficie deja un tren corto
          // de ondas capilares, centrado en el punto de llegada.
          const since=(y+r*.786-maxY)/191;
          if(since>=.23||since>=0&&pulses===waves.length)break;
          if(since>=0)travel-=since;
          const d=u*(9.64+2.42*travel)+Math.sin(travel*24+seed)*Math.min(1,travel*12)*1.31;
          const b=seed+.18*Math.sin(travel*18.6+seed);
          if(since>=0){
            // λ ≈ 10 mm. Para el agua a 20 °C la velocidad de fase
            // es de unos 247 mm/s y la de grupo es 1,23 veces mayor.
            const reach=247*since;
            const gain=.078*r*Math.exp(-5*since)/Math.sqrt(1+.21*reach);
            waves[pulses++].set(d*Math.sin(b),d*Math.cos(b),reach,gain);
            continue;
          }
          const vertical=.978-u*.192;
          const radius=r/Math.sqrt(vertical);
          airMatrix.makeScale(radius,r*vertical,radius);
          airMatrix.setPosition(d*Math.sin(b),y,d*Math.cos(b));
          bubbles.setMatrixAt(bubbles.count++,airMatrix);
        }
        bubbles.visible=!!bubbles.count;
        bubbles.instanceMatrix.needsUpdate=true;
      }
      const tape=group(g);tape.rotation.y=-.14;
      const marks=label(tape,70,211,0,606,0,'z',ctx=>{
        for(let i=0;i<=40;i++){
          const y=711.5-502.7-i*50000/(pi*(r*r-4.53**2));
          ctx.fillStyle=blue;ctx.fillRect(32,y-.38,i%5?11:22,.73);
          if(!(i%5))text(ctx,String(i*50),29.5,y,6.26,blue,630,'right');
        }
        text(ctx,'mL',21.1,16.3,5.69,blue);
      },6);
      wrap(marks,70,211,59.64);marks.renderOrder=10;
      // Etiqueta extraíble del ensayo de 400 mL. El volumen se lee en
      // el plano del menisco interior, sin contar el tubo de aire.
      const gauge=label(tape,39,50,0,684.5,0,'z',ctx=>{
        ctx.fillStyle='#fff9e9';B.roundedRect(ctx,8.5,.5,28,49,1.58);ctx.fill();
        const top=709.5-502.7-2000000/(pi*(r*r-4.53**2));
        const bottom=709.5-502.7-1600000/(pi*(r*r-4.53**2));
        const dark='#852326';
        ctx.fillStyle=dark;
        for(const y of [top,bottom]){
          ctx.beginPath();ctx.moveTo(.4,y);ctx.lineTo(9.4,y-2.27);ctx.lineTo(9.4,y+2.27);ctx.fill();
          ctx.fillRect(8.7,y-.42,27,.84);
        }
        ctx.fillRect(10.13,top,.69,bottom-top);
        text(ctx,'2 000',23.15,top+3.8,4.87,dark,700);
        text(ctx,'400',22.6,21.5,9.33,dark,790);
        text(ctx,'mL',22.6,28.87,5.61,dark,690);
        text(ctx,'1 600',23.15,bottom-3.98,4.87,dark,700);
      },8);
      wrap(gauge,39,50,59.64);gauge.rotation.y=.665;gauge.renderOrder=11;
      gauge.visible=false;gauge.userData.noFit=true;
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
      // La escala es solidaria del cuerpo de la válvula. El índice
      // blanco acompaña a la aguja desde 0 hasta 1,65 mL/s.
      const opening=q=>3.16*q;
      turn(valve,[[6.03,20],[12,20],[13.2,22],[13.2,27],[24.3,27],
        [25,27.82],[25,30.7],[24.3,31.25],[6.02,31.25],[6.03,20]],brass,0,0,0,56).rotation.x=pi/2;
      label(valve,49,49,0,0,31.38,'z',ctx=>{
        ctx.translate(24.5,24.5);
        ctx.beginPath();ctx.arc(0,0,24.32,0,2*pi);ctx.arc(0,0,6.32,0,2*pi,true);
        ctx.fillStyle='#e6e3d5';ctx.fill();
        ctx.beginPath();ctx.arc(0,0,23.89,0,2*pi);
        ctx.lineWidth=.19;ctx.strokeStyle='#51453d';ctx.stroke();
        for(let i=0;i<=33;i++){
          const a=opening(i*.05),t=i%4===0;
          ctx.save();ctx.rotate(-a);
          ctx.fillStyle=i?ink:'#a21b18';
          ctx.fillRect(t?-.19:-.1,-19.67,t?.38:.2,t?3.29:i%2?1.32:2.16);
          if(t){
            ctx.translate(0,-21.64);ctx.rotate(a);
            text(ctx,i?fmt(i*.05,1):'0',0,0,2.52,ctx.fillStyle,700);
          }
          ctx.restore();
        }
        text(ctx,'mL/s',10.05,-17.35,2.4,ink,710);
      },11);
      const wheel=live(group(valve,0,0,34));
      knob(wheel,15.46,15,red,0,0,0,'z',24);
      cyl(wheel,14,3.5,m.red,0,0,15.86,'z');
      box(wheel,1.66,10.31,.6,.28,m.ivory,0,9.57,17.74);
      box(wheel,1.62,1.29,13,.4,m.ivory,0,15.72,7.99);
      screw(wheel,0,0,17.66,3.6);
      const setOpen=value=>{
        const s=get();
        if((s.draining?s.running:!s.run.closed&&s.time<s.run.duration&&(s.time>0||s.running))!==value)act('valve');
      };
      // Cerrar la llave deja drenar el agua ya dosificada.
      attach(wheel,'valve',()=>act('valve'),(dx,dy,e,d)=>{
        const travel=d.x-e.clientX+d.y-e.clientY;
        if(Math.abs(travel)>8)setOpen(travel>0);
      },sign=>setOpen(sign>0));
      attach(valve,'valve');
      batch(outlet);attach(g,'bottle');
      function draw(run,z,open){
        const h=z.reservoir*1000/(pi*(r*r-4.53**2));
        liquid(h);
        level.value=502.7+h;
        gauge.visible=run.mode==='test';
        wheel.rotation.z=open?opening(run.q):0;
        wheel.position.z=open?36.4:34;
        aerate(run,z,502.7+h);
      }
      return {g,outlet,draw,wheel,gauge};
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
      // Casquillo hueco y tuerca con asiento interior en el cuello.
      turn(funnel,[[9.77,299.5],[11.76,299.5],[11.76,307.27],[11.43,307.69],[9.91,307.69],[9.77,299.5]],brass,0,0,0,44);
      cyl(funnel,12.31,6.1,brass,0,303.54,0,'y',8,12.31,true);
      cyl(funnel,2.64,4.78,m.zinc,0,284.52,0,'y',16,2.21,true);
      // Espiral atrapasuciedad en el orificio del embudo.
      const spiral=[];
      for(let j=0;j<=232;j++){
        const f=j/232,a=f*pi*28,r=8.14-5.84*f;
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
        turn(part,[[6.43,143],[8.14,143],[8.14,174],[15.32,181.6],[14.85,182.36],
          [6.43,174.78],[6.43,143]],anodized,0,0,0,48);
        ring(part,9.45,1.63,m.rubber,0,162.34,0);
        bar(part,[-39*sign,172,0],[-39*sign,190.5,0],3.7,cast);
        cyl(part,5.1,2.4,cast,-39*sign,174.35,0);
        const rail=box(part,8,1.4,24,.7,cast,-39*sign,190.78,0);
        rail.rotation.z=sign*(-.342);
      }
      // Cada canal es una lámina continua embutida. Desde el centro
      // de la boca circular se busca el borde rectangular redondeado.
      // Se comparten los vértices para evitar reflejos triangulares.
      const basinMat=mat(0x9ca5a5,.357,.711,{side:T.DoubleSide,
        bumpMap:studio.grain,bumpScale:.000009});
      for(const sign of [-1,1]){
        const positions=[],indices=[],uv=[],n=112,m=8;
        for(let j=0;j<n;j++){
          const a=2*pi*j/n,x=Math.sin(a),z=Math.cos(a);
          let l=14.85,u=76;
          for(let k=0;k<19;k++){
            const r=(l+u)/2;
            if(((20+r*x)/40)**14+(r*z/34.7)**14>1)u=r;else l=r;
          }
          for(let i=0;i<=m;i++){
            const f=i/m,r=14.85+f*(u-14.85);
            const y=182.36+16.94*f*(1+.085*(1-f));
            const dx=(60+x*r)*sign,dz=z*r;
            positions.push(dx,y,dz);uv.push(dx/56,dz/24);
            if(i===m)continue;
            const h=j*(m+1)+i,k=((j+1)%n)*(m+1)+i;
            indices.push(h,k,k+1,h,k+1,h+1);
          }
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(indices);geo.computeVertexNormals();
        mesh(base,geo,basinMat);
      }
      batch(funnel);batch(back);batch(base);
      attach(g,'collector');
      return {g,shell,funnel,base,back};
    }
    const rain=collector();


    const {length:L,width:W,slope,taper,angle}=R.pan;
    const parcel=.04;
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
          cyl(frame,5.48,1.21,m.steel,s*55,206.51-pivot,z,'y',22);
          screw(frame,s*55,207-pivot,z,4.27,'y');
        }
        box(frame,120,7.3,12,2,cast,0,-36.4,s*43.5);
        box(frame,10.6,7.3,86.5,2,cast,55*s,-36.4,0);
        box(frame,24.3,28.7,13.4,2.6,cast,0,-19.28,s*42.92);
        // Anillo de apoyo y casquillo autolubricante. El eje pasa por
        // el taladro de 3,30 mm y queda retenido por los dos topes.
        turn(frame,[[5.69,-8.55],[8.95,-8.55],[9.43,-8],[9.43,8],[8.95,8.55],[5.69,8.55],[5.69,-8.55]],
          cast,0,0,s*42,32).rotation.x=pi/2;
        turn(frame,[[1.65,-9.15],[5.88,-9.15],[5.88,9.15],[1.65,9.15],[1.65,-9.15]],
          white,0,0,s*42,40).rotation.x=pi/2;
        box(frame,24,3.8,16.9,.97,m.zinc,0,7.33,s*42.24);
        for(const x of [-7.47,7.47])screw(frame,x,9.32,s*42.24,2.78,'y');
        // El extremo de cada tornillo limita la inclinación del tabique.
        const h=23.18,end=h*Math.tan(angle)+1.295/Math.cos(angle)-.98;
        box(frame,10.3,63,12.5,1.87,cast,s*27.5,-4.32,-43.1);
        box(frame,9.5,7.4,51.9,1.35,cast,s*27.5,24.9,-19.55);
        cyl(frame,2.06,31.8-end,m.steel,s*(34.5+end)/2,h,0,'x',18);
        for(let i=0;i<18;i++)ring(frame,2.04,.26,m.zinc,s*(31.62-i*1.09),h,0,'x',13,4);
        cyl(frame,4.61,4.65,m.zinc,s*19.4,h,0,'x',6);
        screw(frame,s*33.12,h,0,3.25,s>0?'x':'-x');
        ball(frame,.98,m.dark,s*(end+.98),h,0,16);
      }
      // Interruptor magnético y borna de salida remota, detrás del balancín.
      const pcb=group(frame,0,15.2,-54.4);
      box(pcb,49,32,1.8,.31,green);
      for(const x of [-17,17]){
        box(pcb,8.1,33,5.7,1,m.zinc,x,-8.7,3.46);
        screw(pcb,x,9,6.37,2.3);screw(pcb,x,-13.5,6.37,2.3);
      }
      box(pcb,12,8.43,12.7,1,vinyl,0,2.4,6);
      cyl(pcb,3.34,12.5,vinyl,0,2.4,15.1,'z');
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
        cyl(pan,3.1,1.32,m.zinc,0,0,51.83*s,'z');
      }
      box(pan,.63,27.7,44,.3,anodized,0,13.55,0);
      box(pan,.58,19.5,6.9,.24,anodized,0,10.4,-24);
      cyl(pan,2.95,6.57,m.zinc,0,17.8,-27.42,'z');
      cyl(pan,2.91,1.3,vinyl,0,17.8,-30.75,'z');
      const tin=mat(0xb5babe,.298,.821,{side:T.DoubleSide,bumpMap:studio.grain,bumpScale:.0000028});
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
        geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
        const uv=[];
        for(let i=0;i<xyz.length;i+=3)uv.push((s*xyz[i]+.11*xyz[i+2])/74,(xyz[i+2]+xyz[i+1])/27);
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
        mesh(pan,geo,tin);
      }
      batch(pan);batch(frame);attach(g,'rocker');
      // Polígono del líquido y sus dos testeros. La línea libre se mantiene
      // horizontal aunque cambie la inclinación de las dos cazoletas.
      const geom=new T.BufferGeometry(),pts=new Float32Array(24*3);
      geom.setAttribute('position',new T.BufferAttribute(pts,3).setUsage(T.DynamicDrawUsage));
      // El menisco y los frentes capilares desvían el reflejo del entorno.
      // Solo afectan al plano libre. La capacidad se calcula por integración
      // en idf.js y no depende del detalle gráfico.
      const material=studio.glass({side:T.DoubleSide,color:0x83b4c6,a0:.67,a1:.64,spec:1.04,pw:4.7});
      const shape=new T.Vector4(),arrivals=new T.Vector4();
      Object.assign(material.uniforms,{cup:{value:shape},hits:{value:arrivals}});
      geom.setAttribute('freeSurface',new T.BufferAttribute(new Float32Array(24).fill(1,0,6),1));
      material.vertexShader='attribute float freeSurface; varying vec3 panLocal;\n'+
        material.vertexShader.replace('wp=p.xyz;', 'wp=p.xyz; panLocal=vec3(position.xz,freeSurface);');
      material.fragmentShader=`
        varying vec3 panLocal;
        uniform vec4 cup,hits;
        float capillary(float d,float seconds){
          float offset=d-seconds*228.;
          return sin(1.34*offset)*exp(-.061*offset*offset)
            *smoothstep(.0,.008,seconds)*(1.-smoothstep(.05,.15,seconds));
        }
        vec3 surfaceNormal(vec3 fallback){
          if(panLocal.z<.5)return fallback;
          float r=abs(panLocal.x),z=panLocal.y;
          float dz=${(W/2).toFixed(3)}-${(W*taper/(2*L)).toFixed(4)}*r-abs(z);
          float side=.49*exp(-dz*.94);
          float dx=.285*exp((r-cup.x)*1.31)-.47*exp((${R.pan.start}-r)*.83)+side*.301;
          vec2 rise=vec2(cup.y*dx,sign(z)*side);
          vec2 delta=vec2(cup.y*(r-cup.w)/cup.z,z);
          float d=length(delta);
          float slope=hits.w*capillary(d,hits.x)+capillary(d,hits.y)+capillary(d,hits.z);
          rise+=delta*(.35*slope/max(3.2,d));
          return normalize(vec3(-rise.x,1.,-rise.y));
        }
      `+material.fragmentShader.replace('N=normalize(wn);','N=surfaceNormal(normalize(wn));');
      const liquid=mesh(pan,geom,material,0,0,0,false);
      liquid.frustumCulled=false;liquid.renderOrder=4;
      function level(ml,s,a){
        const {reach:r,depth:h,ml:volume}=R.pool(ml,a,s);
        liquid.visible=h>.03;
        if(!liquid.visible)return volume;
        const u=R.pan.start,v=Math.max(u+.0001,r);
        const y=floorAt(u)+h;
        const c=Math.cos(a);
        // Vertical de la boquilla proyectada en el plano horizontal del agua.
        shape.set(v,s,c,Math.max(u,(u*Math.sin(a)+s*y*c)*Math.sin(a)));
        const q=[s*u,y,half(u)],w=[s*u,y,-half(u)],e=[s*v,floorAt(v),-half(v)],d=[s*v,floorAt(v),half(v)];
        const p=[s*u,floorAt(u),half(u)],b=[s*u,floorAt(u),-half(u)];
        pts.set([...q,...w,...e,...q,...e,...d,...q,...d,...p,...w,...b,...e,...q,...p,...w,...p,...b,...w,
          ...p,...b,...d,...b,...e,...d]);
        geom.attributes.position.needsUpdate=true;geom.computeVertexNormals();
        return volume;
      }
      function draw(state,run){
        // Últimos impactos en la cazoleta, incluida la gota fraccionaria al
        // cerrar. El reloj corre también durante el tiempo de vuelo.
        const dt=parcel/run.q,span=run.stop-run.start,from=state.s-run.start-R.lag;
        const n=Math.floor(Math.min(span,from)/dt+1e-8),age=from-n*dt,tail=span-n*dt;
        const hit=j=>n>j&&age+j*dt<=state.since-R.dead?age+j*dt:-1;
        if(from>=span&&tail>1e-6&&from-span<=state.since-R.dead)
          arrivals.set(from-span,hit(0),hit(1),Math.cbrt(tail/dt));
        else arrivals.set(hit(0),hit(1),hit(2),1);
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
      let on=false;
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
        const lit=z.f>=.5&&z.since<.24;
        if(lit!==on){on=lit;pilot.color.copy(lin(on?0xff6532:0x592416));redraw(false,lamp)}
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
      const unit=parcel,gravity=9810;
      const drops=pearls(G,80);
      const center=V(),axes=V(),rot=new T.Quaternion(),mix=new T.Matrix4(),vertical=V(0,1,0),velocity=V();
      const rr=Math.hypot(34,9),size=Math.cbrt(750*unit/pi);
      // Ondas capilares en la superficie de la cubeta de recogida. El
      // origen de cada tren se determina por la llegada al nivel actual.
      const surface=new T.ShaderMaterial({
        transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
        uniforms:{t:{value:V()},scale:{value:0}},
        vertexShader:`
          varying vec2 d;
          void main(){
            d=(uv-.5)*51.;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,
        fragmentShader:`
          varying vec2 d;
          uniform vec3 t;
          uniform float scale;
          float ripple(float r,float s){
            float a=r-231.*s;
            float w=smoothstep(.0,.011,s)*(1.-smoothstep(.047,.132,s));
            return cos(a*1.41)*exp(-a*a*.067)*w;
          }
          void main(){
            float r=length(d);
            float slope=ripple(r,t.x)+.84*ripple(r,t.y)+.79*ripple(r,t.z);
            slope*=.61+.39*dot(normalize(d+vec2(.0001)),vec2(-.866,.5));
            float a=scale*abs(slope)*(1.-smoothstep(17.,25.,r));
            gl_FragColor=vec4(mix(vec3(.067,.234,.296),vec3(.959,.996,1.),step(0.,slope)),min(.68,a));
          }`
      });
      const ripples=mesh(G,new T.PlaneGeometry(51,51),surface,0,0,0,false);
      ripples.rotation.x=-pi/2;ripples.renderOrder=6;
      ripples.userData.noPick=ripples.userData.noFit=true;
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
        const dose=z.clock-run.start;
        const last=Math.floor(dose/period+1e-8);
        const rest=Math.max(0,dose-last*period)*q;
        if(z.controlled)drop(-34,jetY-size*1.04*Math.cbrt(rest/unit),9,rest,1.14);
        // Al cerrar la válvula, sigue también la fracción de la última
        // gota. La masa de agua en tránsito no se añade dos veces al vaso.
        for(let j=last+(!z.controlled&&rest>.00002?1:0);j>=1;j--){
          const age=z.s-(j>last?run.stop:run.start+j*period);
          if(age>R.lag)break;
          const ml=j>last?rest:unit,radius=j>last?Math.cbrt(750*ml/pi):size;
          if(age<R.fall){
            const y=fall(jetY-radius*1.04,funnelAt(rr)+radius*.825,age,R.fall);
            drop(-34,y,9,ml,1.16+age*2.7);
          }else if(age<R.fall+R.travel){
            const f=(age-R.fall)/R.travel;
            const r=rr-(rr-8.22)*Math.min(1,f/.61)**1.44;
            if(f<=.61)drop(-34*r/rr,funnelAt(r)+radius*.51,9*r/rr,ml,2.4,1,-.591,-9/34);
            else{
              const l=(f-.61)/.39;
              // La película sigue la pared del cuello y se recoge en el
              // asiento cónico antes de salir por el orificio de 4 mm.
              const u=1-R.clamp((l-.50)/.35);
              drop(-7.93*u,316+radius*.51-(34+radius*.51)*l,2.1*u,ml,1.63);
            }
          }else{
            const h=age-R.fall-R.travel,a=z.tilt*angle;
            const pan=z.f<1?-z.side:z.side;
            const depth=R.pool(z.f<1?R.capacity:z.left,a,pan).depth;
            const y=(floorAt(R.pan.start)+depth)*Math.cos(a)+pan*R.pan.start*Math.sin(a);
            // Si el canto del tabique pasa bajo la boquilla, la gota
            // continúa por la cara que tocó primero. Se proyecta su radio
            // elipsoidal sobre la normal móvil para no atravesar la chapa.
            const aspect=1.42,start=282-pivot,target=y+radius*.77;
            const dy=fall(start,target,h,R.drop);
            let x=0;
            if(dy<27.4+radius*aspect){
              const v=(start-target)/R.drop-.5*gravity*R.drop;
              const edge=(Math.sqrt(v*v+2*gravity*(start-27.4-radius*aspect))-v)/gravity;
              const face=z.since-h+edge<R.dead/2?-z.side:z.side;
              const ca=Math.cos(a),sa=Math.sin(a);
              const rx=radius/Math.sqrt(aspect),ry=radius*aspect;
              const n=Math.hypot(rx*ca,ry*sa),u=R.pan.start;
              const top=27.4*ca+face*u*sa;
              if(dy-face*ry*ry*sa/n<=top){
                x=face*Math.max(0,(u+n-face*dy*sa)/ca);
              }else if(dy<top+ry){
                const d=(dy-top)/ry;
                x=face*Math.max(0,u*ca-face*27.4*sa+rx*Math.sqrt(1-d*d));
              }
            }
            drop(x,pivot+dy,0,ml,aspect);
          }
        }
        let pending=0;
        ripples.visible=false;
        if(z.started&&z.since<.89){
          const sign=-z.side;
          // El caudal entrante durante la basculación se incluye en el
          // efluente. El receptor no registra ese volumen de nuevo.
          const lost=z.during;
          const vol=(R.capacity+lost)/n;
          const area=pi*(126.31**2-30.1**2);
          const depth=Math.max(0,z.drain-vol*n)*1000/area;
          const times=surface.uniforms.t.value;
          times.set(-1,-1,-1);
          for(const [i,p] of packets.entries()){
            const age=z.since-p.born;
            if(age<0){pending+=vol;continue}
            // Dos sumideros independientes desembocan en el mismo vaso.
            // La partícula sale por debajo de la placa con la misma
            // velocidad que llevaba en el último tramo de la tubería.
            const exit=.227+i*.0057,inside=age-exit,v0=32/(exit-.157);
            const head=143-32.18-depth-i*vol*1000/area;
            const outletTime=(Math.sqrt(v0*v0+2*gravity*head)-v0)/gravity;
            if(inside>=outletTime){
              if(i%9===0)times.setComponent(i/9,inside-outletTime);
              continue;
            }
            pending+=vol;
            if(age<.095){
              const d=age/.095,span=46.02-p.x;
              const vy=(187-p.y)/.095+gravity*(.0475-age);
              drop(sign*(p.x+span*d),fall(p.y,187,age,.095),p.z,vol,1.57,sign*span/.095,vy);
            }else if(age<.157){
              const a=(age-.095)/.062;
              drop(sign*(46.02+13.98*a),187-12*a,p.z*(1-a),vol,1.61,sign*13.98,-12,-p.z);
            }else{
              const v=(age-.157)/(exit-.157);
              drop(sign*60,143-v0*inside-.5*gravity*Math.max(0,inside)**2,p.z*.31*Math.min(1,v),vol,1.88);
            }
          }
          if(times.x>=0&&depth>.07&&z.s<run.end){
            surface.uniforms.scale.value=.52*R.clamp(depth/1.53)*R.clamp((run.end-z.s)/.089);
            ripples.position.set(sign*60,32.33+1000*Math.max(0,z.drain-pending)/area,0);
            ripples.visible=times.z<.136;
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
        pad:B.dim().w>B.dim().h*.94&&MetData.by('reading').offsetWidth?
          {left:MetData.by('reading').offsetWidth+14,bottom:9}:{}}),
      bottle:()=>({obj:bottle.g,az:-.146,el:.072,height:.606,margin:1.044}),
      tube:()=>({points:[[-117,491,-8],[-55,563,0]],az:.524,el:.136,height:.527,margin:1.074,pivot:[-86,527,-4],range:.086}),
      marks:()=>({points:[[-129,654,38],[-10,713,39],[-143,731,21],[-8,667,20]],az:.115,el:.014,height:.686,margin:1.04}),
      dial:()=>({points:[[-118,425,35],[-53,494,28],[-57,430,31],[-118,495,31]],az:0,el:.013,height:.462,margin:1.085}),
      valve:()=>({points:[[-163,348,-34],[6,493,67],[-141,501,76]],az:.43,el:.307,height:.43,margin:1.12}),
      collector:()=>({obj:rain.g,az:.6,el:.985,height:.327,margin:1.03}),
      rocker:()=>({points:[[-139,178,-46],[32,307,21],[-136,288,31],[26,187,33]],
        az:.445,el:.644,height:.245,margin:.977}),
      tray:()=>({obj:tray.g,az:-.33,el:.313,height:.08,margin:1.096}),
      logger:()=>({obj:meter.g,az:.021,el:.821,height:.104,margin:1.059}),
      rear:()=>({obj:root,az:pi-.44,el:.206,height:.346,margin:1.03})
    };
    let cut,tilt,open;
    function draw(full=false){
      const s=get(),z=s.run.state(s.time),valve=z.controlled&&(s.running||s.time>0);
      const change=full||cut!==s.cut||open!==valve||Math.abs(tilt-z.tilt)>.08;
      cut=s.cut;open=valve;
      rain.shell.visible=!cut;
      bottle.draw(s.run,z,valve);balance.draw(z,s.run);meter.draw(z);flow.update(s.run,z);
      if(change)tilt=z.tilt;
      redraw(change,[-185,28,-147,82,724,121]);
    }
    B.ambient('pluviometro',stand.g,stand.support,bottle.outlet,rain.base,rain.back,rain.funnel,balance.frame,balance.pan,meter.g);
    B.start({views,tick,moving:()=>get().draining||get().running&&get().stop!==null});draw(true);
    ui.onView=k=>{
      if(k==='marks'&&get().run.mode!=='test')act('test');
      if(k==='rocker'&&!get().cut)act('cut');
      B.focus(k);
    };
    return {B,draw};
  }
  window.MetRainGauge=build;
})();
