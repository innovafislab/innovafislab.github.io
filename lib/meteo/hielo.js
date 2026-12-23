/* Hielo picado. En el navegador solo se instancian los fragmentos. Las dos
 * cargas se han asentado previamente por gravedad (cuerpos rígidos, Bullet)
 * en la balanza y alrededor del termómetro, agitador y resistencia del Dewar.
 * Datos propios al pie del archivo, little-endian. Cada forma lleva sus
 * vértices i16 en centésimas de mm e índices u8. Cada lecho lleva N poses
 * (forma y bit de unión, centro en 2/4/2 µm, cuaternión i16 normalizado
 * y apoyo local en 1/15 mm). Orden de caída por intersección de las
 * proyecciones verticales. Se mueven juntos los grupos entrelazados. */
((packed)=>{
  'use strict';
  function unpack(B) {
    const {V,T}=B;
    const raw=atob(packed);
    let at=0;
    const byte=()=>raw.charCodeAt(at++),word=()=>byte()+byte()*256;
    const signed=()=>word()<<16>>16;
    const xyz=()=>V(signed(),signed(),signed()).multiplyScalar(.01);
    const crystals=Array.from({length:byte()},()=>{
      const nv=byte(),nt=byte();
      const p=Array.from({length:nv},xyz);
      const faces=Array.from({length:nt},()=>[byte(),byte(),byte()]);
      let volume=0;
      const pos=[],norm=[],planes=[],cross=V(),u=V(),v=V();
      for(const [a,b,c] of faces){
        volume+=p[a].dot(cross.crossVectors(p[b],p[c]))/6;
        const n=cross.crossVectors(u.subVectors(p[b],p[a]),v.subVectors(p[c],p[a])).clone();
        const area=n.length();
        n.normalize();
        for(const i of [a,b,c]){
          pos.push(p[i].x,p[i].y,p[i].z);norm.push(n.x,n.y,n.z);
        }
        planes.push({n,area});
      }
      // Las coordenadas de las roturas se redondearon a 0,01 mm. Para
      // trazar el rayo interior se agrupan los triángulos casi coplanarios
      // y se desplaza cada plano hasta el vértice extremo. No se toca la
      // malla de contacto ni el volumen que determina la masa del hielo.
      const support=[],hull=new Float32Array(24*4);
      planes.sort((a,b)=>b.area-a.area);
      for(const {n} of planes){
        if(support.some(d=>d.dot(n)>.999))continue;
        const at=support.length*4;
        n.toArray(hull,at);
        hull[at+3]=Math.max(...p.map(v=>v.dot(n)));
        support.push(n);
      }
      for(let i=support.length;i<24;i++)hull[i*4+3]=64;
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
      return {geo,p,volume,slots:0,hull,planes:support.length};
    });
    const layers=[0,1].map(()=>{
      const num=new Uint16Array(crystals.length),tmp=V();
      let total=0;
      return Array.from({length:word()},()=>{
        const code=byte(),id=code&127,slot=num[id]++,c=crystals[id];
        c.slots=Math.max(c.slots,num[id]);
        const center=V(signed()*.002,signed()*.004,signed()*.002);
        const q=new T.Quaternion(signed(),signed(),signed(),signed()).normalize();
        const pivot=V(byte()<<24>>24,byte()<<24>>24,byte()<<24>>24).multiplyScalar(1/15);
        let bottom=Infinity,top=-Infinity;
        for(const pt of c.p){
          const y=tmp.copy(pt).applyQuaternion(q).y;
          bottom=Math.min(bottom,y);top=Math.max(top,y);
        }
        const start=total;
        total+=c.volume*.000917;
        return {id,slot,center,q,pivot,bottom,top,start,end:total,joined:code>127,prev:0};
      });
    });
    return {crystals,layers};
  }

  function material(B) {
    const {T,studio}=B;
    const u=studio.bench.material.uniforms;
    const uniforms={
      env:u.environmentMap,grain:u.noiseMap,flood:{value:0},top:{value:50},wet:{value:0},
      sceneMap:{value:null},pixel:{value:new T.Vector2()},lens:{value:new T.Vector2()}
    };
    function before(renderer,scene,camera){
      if(uniforms.wet.value<=0){uniforms.sceneMap.value=null;return}
      studio.backdrop(renderer,0,uniforms.sceneMap,uniforms.pixel);
      const p=camera.projectionMatrix.elements;
      uniforms.lens.value.set(p[0]*.0005,p[5]*.0005);
    }
    function make(c){
      // Los equipos WebGL 1 con el mínimo de 16 uniformes no pueden
      // alojar el casco. Solo en ellos se usa el espesor medio (5,1 mm).
      const reduced=B.renderer?.capabilities?.maxFragmentUniforms<42;
      const m=new T.ShaderMaterial({
        defines:reduced?{SLIM_ICE:1}:{},
        uniforms:{...uniforms,hull:{value:c.hull}},
        vertexShader:`
          attribute vec4 neighbours;
          varying vec3 eye,n,p,axisX,axisY;
          varying vec4 local,chip;
          void main(){
            vec4 pos=instanceMatrix*vec4(position,1.);
            vec4 world=modelMatrix*pos;
            mat3 axes=mat3(modelMatrix)*mat3(instanceMatrix);
            eye=cameraPosition-world.xyz;
            n=normal;
            p=pos.xyz;
            local=vec4(position,length(instanceMatrix[0].xyz));
            axisX=normalize(axes[0]);
            axisY=normalize(axes[1]);
            vec3 dir=normalize(axes*(.36*n+.64*normalize(position)));
            chip=vec4(instanceColor,.25*neighbours.w+.65*dot(neighbours.xyz,dir));
            gl_Position=projectionMatrix*viewMatrix*world;
          }`,
        fragmentShader:`
          uniform sampler2D env,grain,sceneMap;
          uniform vec2 pixel,lens;
          uniform float flood,top,wet;
          #ifndef SLIM_ICE
          uniform vec4 hull[24];
          #endif
          varying vec3 eye,n,p,axisX,axisY;
          varying vec4 local,chip;
          float lab(vec3 d){
            vec2 uv=vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
            return texture2D(env,uv).g;
          }
          void main(){
            mat3 axes=mat3(axisX,axisY,cross(axisX,axisY));
            vec3 V=normalize(eye),E=V*axes;
            vec3 an=abs(n);
            vec2 coords=an.x>max(an.y,an.z)?local.zy:(an.y>an.z?local.xz:local.xy);
            vec2 uv=coords+chip.xy*51.;
            vec3 micro=texture2D(grain,uv*.0174).rgb-.5;
            vec3 flaws=texture2D(grain,uv*.0038).rgb-.5;
            float water=1.-smoothstep(flood-.18,flood+.15,p.y);
            float frost=(1.-water)*(1.-.56*wet);
            vec3 N=normalize(n+(micro*.164+flaws*.085)*(.36+.73*frost));
            float cosine=clamp(dot(N,E),.0,1.);
            float eta=mix(1.,1.333,water)/1.309;
            float k=1.-eta*eta*(1.-cosine*cosine);
            vec3 ray=-eta*E+(eta*cosine-sqrt(max(0.,k)))*N;

            // Salida de cada grano convexo. Las caras casi tangentes
            // no limitan el segmento. Se mide también la distancia a
            // la rotura vecina para dar relieve al borde del cristal.
            float lengthMM=32.,seam=8.;
            vec3 back=-n;
            #ifdef SLIM_ICE
            lengthMM=5.1;
            #else
            for(int i=0;i<24;i++){
              vec4 plane=hull[i];
              float distanceMM=plane.w-dot(local.xyz,plane.xyz);
              float projected=dot(ray,plane.xyz);
              if(projected>.001&&distanceMM<lengthMM*projected){
                lengthMM=max(.0,distanceMM)/projected;
                back=plane.xyz;
              }
              if(dot(n,plane.xyz)<.997)seam=min(seam,distanceMM);
            }
            #endif
            lengthMM*=local.w;
            vec3 travel=axes*ray;
            float exitY=p.y+travel.y*lengthMM;
            float n2=mix(1.333,1.,smoothstep(flood-.18,flood+.15,exitY));
            float ratio=1.309/n2;
            float c=clamp(dot(ray,back),0.,1.);
            float j=1.-ratio*ratio*(1.-c*c);
            vec3 outRay=ratio*ray+(sqrt(max(0.,j))-ratio*c)*back;
            if(j<0.)outRay=reflect(ray,back);
            vec3 behind=axes*outRay;
            vec3 mirror=axes*reflect(-E,N);
            float wall=lab(mirror),inside=lab(behind);

            // Iluminación difusa de los granos vecinos y de las caras
            // ocultas. La escarcha dispersa mucho más que el hielo mojado.
            vec3 key=vec3(-.43,.815,.39);
            float rim=1.-cosine;
            float edge=(1.-smoothstep(.008,.142,seam*local.w))*(.73+.58*micro.g);
            float sparkle=smoothstep(.954,.999,dot(mirror,key))+.61*smoothstep(.78,.97,wall);
            float glint=smoothstep(.941,.998,dot(behind,key))+.47*smoothstep(.72,.94,inside);
            float depth=clamp((top-p.y)*.048,0.,1.)*clamp((36.-length(p.xz))*.073,.24,1.);
            float shade=smoothstep(.04,1.21,chip.w);
            float scattered=.791-.13*depth+.184*(chip.x-.45)+.126*dot(axes*N,key)+.062*(axes*N).y;
            float vein=1.-smoothstep(.006,.148,abs(flaws.x+.112*micro.y));
            float dust=.232*micro.r+.261*flaws.g+.067*vein;
            float rayL=.625+.417*inside+.125*behind.y+.05*glint;
            float l=mix(rayL,scattered,.32+.23*chip.z+.18*frost)+dust*(.32+.51*frost);
            l+=.26*(wall-.38)+.083*rim*rim+.034*edge;
            l+=.071*(.53-chip.y)+.124*chip.z*frost;
            l-=.071*water+.047*wet+(.127+.079*frost)*shade;
            vec3 ice=mix(vec3(.936,.966,1.),vec3(1.,.992,.977),chip.y)*l;

            // La pequeña diferencia de índice agua-hielo permite ver
            // la espira tras la parte inundada del lecho.
            if(water>.0&&wet>.0){
              vec3 delta=(travel+V)*lengthMM+(behind+V)*.64;
              vec2 offset=(mat3(viewMatrix)*delta).xy*lens*gl_FragCoord.w;
              vec2 screen=gl_FragCoord.xy*pixel;
              vec3 base=texture2D(sceneMap,clamp(screen+offset,vec2(.001),vec2(.999))).rgb;
              float power=water*(.37+.39*wet)*(.96-.36*chip.z-.13*edge);
              power*=1.-smoothstep(.0,.48,rim-.52);
              ice=mix(ice,base,power);
            }
            ice+=vec3(.41*sparkle+.121*glint+.051*edge*edge)*(.37+.63*(1.-water))*(1.-.41*shade);
            if(k<0.)ice=mix(ice,vec3(.51+.45*wall),.81);
            // Compresión suave de altas luces, conservando el detalle
            // de las fracturas claras sin iluminar las caras en sombra.
            vec3 high=max(vec3(.0),ice-.83);
            ice=min(ice,vec3(.83))+high/(1.+high*4.74);
            gl_FragColor=vec4(ice,1.);
          }`
      });
      m.userData.iceFaces=new T.BufferAttribute(c.hull,4);
      m.userData.iceCount=c.planes;
      return m;
    }
    return {make,uniforms,before};
  }

  // Capacidad útil hasta la cota y (mm³), restando el bulbo, los
  // conductores, la espira y el volumen de la varilla en reposo.
  function capacity(y) {
    function frustum(h,h1,r,r1=r){
      const d=Math.min(h1-h,Math.max(0,y-h)),b=r+(r1-r)*d/(h1-h);
      return Math.PI/3*d*(r*r+r*b+b*b);
    }
    const interior=frustum(0,.7,28.8,30.8)+frustum(.7,2.6,30.8,31.65)+frustum(2.6,90,31.65);
    const probe=frustum(3.44,5.7,0,2.89)+frustum(5.7,16,2.89,2.84)+frustum(16,17.41,2.84,3.16)+frustum(17.41,90,3.16);
    const leads=2*(frustum(11.47,14.71,2.27)+frustum(14.71,90,1.71));
    const coil=81*Math.max(0,Math.min(1,(y-9.6)/5.88));
    const rod=frustum(8.7,90,2.38)+293*Math.max(0,Math.min(1,(y-3.54)/5.25));
    return interior-probe-leads-coil-rod;
  }
  function root(a,b,fn){
    for(let i=0;i<14;i++){
      const c=(a+b)*.5;
      if(fn(c)>0)b=c;else a=c;
    }
    return (a+b)*.5;
  }
  function make(B,flask,cup,base) {
    const {T,group,redraw}=B;
    const {crystals,layers}=unpack(B);
    const g=group(flask,0,base,0),m=material(B),dummy=new T.Object3D();
    const meshes=crystals.map(c=>{
      const o=new T.InstancedMesh(c.geo,m.make(c),c.slots);
      c.geo.setAttribute('neighbours',new T.InstancedBufferAttribute(new Float32Array(4*c.slots),4).setUsage(T.DynamicDrawUsage));
      o.renderOrder=2;
      o.onBeforeRender=m.before;
      o.setColorAt(0,new T.Color());
      o.frustumCulled=false;o.count=0;
      o.instanceMatrix.setUsage(T.DynamicDrawUsage);
      g.add(o);return o;
    });
    const rand=MetData.rng(781);
    for(const a of layers)for(const e of a)e.tint=new T.Color(rand(),rand(),rand());
    // Aproximación de la luz difusa que llega a cada grano. Los vecinos
    // se buscan solo al cargar. Suma el ángulo sólido que cubren y su
    // dirección media con la posición y el tamaño que tienen ahora.
    for(const cells of layers){
      for(const c of cells){
        c.radius=Math.cbrt(crystals[c.id].volume*(.75/Math.PI));
        c.near=[];
        for(let i=0;i<cells.length;i++){
          if(c!==cells[i]&&c.center.distanceToSquared(cells[i].center)<256)c.near.push(i);
        }
      }
    }
    function occlusion(cells,count){
      for(let i=0;i<count;i++){
        const c=cells[i],o=meshes[c.id],p=o.instanceMatrix.array,at=c.slot*16+12;
        let x=0,y=0,z=0,w=0;
        for(const j of c.near){
          if(j>=count)break;
          const d=cells[j],q=meshes[d.id].instanceMatrix.array,k=d.slot*16+12;
          const dx=q[k]-p[at],dy=q[k+1]-p[at+1],dz=q[k+2]-p[at+2];
          const r=c.r+d.r,L=dx*dx+dy*dy+dz*dz;
          if(L>=3.24*r*r||L<.001)continue;
          const dist=Math.sqrt(L);
          const f=Math.min(.52,d.r*d.r/L)*Math.min(1,2.25-1.25*dist/r);
          x+=f*dx/dist;y+=f*dy/dist;z+=f*dz/dist;w+=f;
        }
        o.geometry.attributes.neighbours.setXYZW(c.slot,x,y,z,w);
      }
      for(const o of meshes)o.geometry.attributes.neighbours.needsUpdate=true;
    }
    let place=-1,previous=-1,oldMass=-1,level=0,free=0;
    function update(inJar,total,fraction){
      const id=+inJar,cells=layers[id],change=place!==id;
      if(oldMass!==total){previous=-1;oldMass=total;free=root(0,60,h=>capacity(h)-1000*total)}
      const mass=total*(1-fraction);
      if(!change&&previous===mass)return level;
      previous=mass;
      if(change){
        (inJar?flask:cup).add(g);place=id;
        for(const c of cells){c.prev=-1;meshes[c.id].setColorAt(c.slot,c.tint)}
        for(const o of meshes)o.instanceColor.needsUpdate=true;
      }
      // La masa de cada fragmento procede de su volumen. Una franja de
      // fusión continua reparte la fracción residual entre granos vecinos.
      // El factor de escala lineal es la raíz cúbica de la masa restante.
      const threshold=Math.max(7,mass),k=mass/threshold;
      const a=1.5*Math.min(1,fraction*3);
      const rem=x=>x<=0?0:x>=2*a?x-a:x*x/(4*a);
      for(const o of meshes)o.count=0;
      let count=0,top=0;
      for(const c of cells){
        if(c.start>=threshold+a||!k)break;
        const o=meshes[c.id];
        const f=c.end<=threshold-a?k:k*(rem(threshold+a-c.start)-rem(threshold+a-c.end))/(c.end-c.start);
        o.count++;count++;
        if(change||c.prev!==f){
          c.prev=f;
          const s=Math.cbrt(Math.max(0,f));
          c.r=c.radius*s;
          dummy.scale.setScalar(s);
          // El último fragmento se reduce alrededor de su apoyo real.
          dummy.position.copy(c.center).addScaledVector(c.pivot,1-s);
          dummy.quaternion.copy(c.q);
          dummy.updateMatrix();
          o.setMatrixAt(c.slot,dummy.matrix);
          o.instanceMatrix.needsUpdate=true;
          c.low=dummy.position.y+c.bottom*s;c.high=dummy.position.y+c.top*s;
          c.volume=crystals[c.id].volume*f;
        }
        top=Math.max(top,c.high);
      }
      occlusion(cells,count);
      // Aproximación continua del volumen sumergido de cada grano por
      // secciones elipsoidales. El agua llena primero los intersticios.
      function submerged(h){
        let v=0;
        for(let i=0;i<count;i++){
          const c=cells[i];
          if(h>=c.high)v+=c.volume;
          else if(h>c.low){
            const r=(h-c.low)/(c.high-c.low);
            v+=c.volume*r*r*(3-2*r);
          }
        }
        return v;
      }
      let rise=0;
      if(!inJar||!fraction)level=0;
      else if(submerged(free)>=1000*mass){
        // A flote desplaza exactamente su peso. A partir de aquí la
        // superficie libre permanece al mismo nivel que tras la fusión.
        level=free;
        if(mass)rise=free-root(0,free,h=>submerged(h)-1000*mass);
      }else level=root(0,free,h=>capacity(h)-submerged(h)-1000*(total-mass));
      g.position.y=(inJar?base:2.79)+rise;
      m.uniforms.top.value=top;
      m.uniforms.wet.value=fraction;
      m.uniforms.flood.value=level-rise;
      redraw(false,inJar?[18,4,-105,110,115,-13]:null);
      return level;
    }
    // La llegada respeta el orden de apoyo. Para dos granos que se
    // proyectan uno sobre otro, el superior nunca ha descendido más
    // que el inferior. La separación sigue una caída con g en mm/s².
    function pour(inJar,mass){
      update(inJar,mass,0);
      const cells=layers[+inJar],duration=.56+.0082*mass,lead=.46;
      const speed=.305,v=2780,gravity=9810,apex=v/gravity;
      let count=0,time=0;
      for(const c of cells){
        if(c.start>=mass)break;
        if(!c.joined){
          const p=Math.min(1,(c.start+c.end)/2/mass);
          time=lead+duration*Math.acos(1-2*p)/Math.PI;
        }
        c.when=time;
        c.rest=meshes[c.id].instanceMatrix.array[16*c.slot+13];
        c.shift=0;count++;
      }
      function at(t){
        for(const o of meshes)o.count=0;
        let settled=0,top=0,shown=0;
        for(let i=0;i<count;i++){
          const c=cells[i],u=Math.max(0,c.when-t)*speed;
          if(u>=apex)break;
          const o=meshes[c.id],dy=u*(v-.5*gravity*u);
          o.count++;shown++;
          if(c.shift!==dy){
            o.instanceMatrix.array[16*c.slot+13]=c.rest+dy;
            o.instanceMatrix.needsUpdate=true;
            c.shift=dy;
          }
          if(!u){
            settled=c.end;
            top=Math.max(top,c.high);
          }
        }
        occlusion(cells,shown);
        m.uniforms.top.value=top;
        redraw();
        return Math.min(mass,settled);
      }
      return {at,end:lead+duration};
    }
    return {g,update,pour};
  }
  window.MetCrystals=make;
})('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');
