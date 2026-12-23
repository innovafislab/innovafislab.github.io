/* Hielo picado. En el navegador solo se instancian los fragmentos. Las dos
 * cargas se han asentado previamente por gravedad (cuerpos rígidos, Bullet)
 * en la balanza y alrededor del termómetro, agitador y resistencia del Dewar.
 * Datos propios al pie del archivo, little-endian. Cada forma lleva sus
 * vértices i16 en centésimas de mm e índices u8. Cada lecho lleva N poses
 * (forma, centro en las mismas unidades y cuaternión i16 normalizado). */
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
      const pos=[],norm=[],edge=[],neighbours=new Map(),normal=[];
      const key=(a,b)=>Math.min(a,b)*nv+Math.max(a,b);
      const cross=V(),u=V(),v=V();
      for(const [a,b,c] of faces){
        volume+=p[a].dot(cross.crossVectors(p[b],p[c]))/6;
        const n=cross.crossVectors(u.subVectors(p[b],p[a]),v.subVectors(p[c],p[a])).normalize().clone();
        normal.push(n);
        for(const [i,j] of [[a,b],[b,c],[c,a]]){
          const k=key(i,j);
          if(!neighbours.has(k))neighbours.set(k,[]);
          neighbours.get(k).push(n);
        }
      }
      // Distancia a cada arista de fractura. Se descartan las diagonales
      // interiores de las caras coplanarias de la triangulación.
      for(const [j,face] of faces.entries()){
        const d=face.map((v,k)=>{
          const a=face[(k+1)%3],b=face[(k+2)%3];
          const [m,n]=neighbours.get(key(a,b));
          return m.dot(n)>.987?0:cross.crossVectors(u.subVectors(p[v],p[a]),V().subVectors(p[b],p[a])).length()/p[a].distanceTo(p[b]);
        });
        for(const [k,id] of face.entries()){
          const q=p[id],n=normal[j];
          pos.push(q.x,q.y,q.z);norm.push(n.x,n.y,n.z);
          for(let t=0;t<3;t++)edge.push(d[t]?(t===k?d[t]:0):8);
        }
      }
      const geo=new T.BufferGeometry();
      for(const [k,v] of [['position',pos],['normal',norm],['edge',edge]])
        geo.setAttribute(k,new T.Float32BufferAttribute(v,3));
      return {geo,p,volume,slots:0};
    });
    const layers=[0,1].map(()=>{
      const num=new Uint16Array(crystals.length),tmp=V();
      let total=0;
      return Array.from({length:word()},()=>{
        const id=byte(),slot=num[id]++,c=crystals[id];
        c.slots=Math.max(c.slots,num[id]);
        const center=xyz(),q=new T.Quaternion(signed(),signed(),signed(),signed()).normalize();
        let bottom=Infinity,top=-Infinity;
        for(const pt of c.p){
          const y=tmp.copy(pt).applyQuaternion(q).y;
          bottom=Math.min(bottom,y);top=Math.max(top,y);
        }
        const start=total;
        total+=c.volume*.000917;
        return {id,slot,center,q,bottom,top,start,end:total,prev:0};
      });
    });
    return {crystals,layers};
  }

  function material(B) {
    const {T,studio}=B;
    const u=studio.bench.material.uniforms;
    return new T.ShaderMaterial({
      uniforms:{env:u.environmentMap,grain:u.noiseMap,flood:{value:0},top:{value:50},wet:{value:0}},
      vertexShader:`
        attribute vec3 edge;
        uniform float flood,top;
        varying vec3 eye,n,d,p;
        varying vec4 chip;
        void main(){
          vec4 pos=instanceMatrix*vec4(position,1.);
          vec4 world=modelMatrix*pos;
          eye=cameraPosition-world.xyz;
          n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
          d=edge;
          p=pos.xyz;
          chip=vec4(instanceColor,clamp((top-pos.y)/16.,0.,1.));
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,
      fragmentShader:`
        uniform sampler2D env,grain;
        uniform float flood,wet;
        varying vec3 eye,n,d,p;
        varying vec4 chip;
        void main(){
          vec2 uv=vec2(p.x+p.z*.64,p.y+p.z*.81);
          vec3 fine=texture2D(grain,uv*.024).rgb-.5;
          vec3 scrap=texture2D(grain,uv*.006).rgb-.5;
          float water=1.-smoothstep(flood-.32,flood+.26,p.y);
          vec3 N=normalize(n+fine*.126+scrap*.156);
          vec3 V=normalize(eye);
          vec3 R=reflect(-V,N);
          float angle=abs(dot(N,V));
          float edge=1.-smoothstep(.005,.174,min(min(d.x,d.y),d.z));
          float r=length(p.xz);
          float depth=chip.w*clamp((36.-r)*.078,.28,1.);
          vec3 wall=texture2D(env,vec2(atan(R.x,-R.z)*.15915494,asin(clamp(R.y,-1.,1.))*.31830989)+.5).rgb;
          float sparkle=smoothstep(.934,.999,dot(R,vec3(-.43,.815,.39)));
          float key=dot(N,vec3(-.44,.81,.39));
          float mica=smoothstep(.702,.957,wall.g)*.49+sparkle*.68;
          float dust=pow(max(0.,2.*fine.r),4.)*.42;
          float frost=(.27*scrap.r+.18*fine.g+dust)*smoothstep(.06,.68,chip.z);
          float seam=smoothstep(.3,.48,abs(scrap.b+fine.r*.18))*.17;
          float haze=.038+.061*chip.z;
          float airy=1.-.81*water;
          float cracks=edge*(.032+.136*chip.z+.14*fine.g);
          float l=.785+.222*(chip.x-.45)+.054*key+.030*N.y-.172*depth;
          l+=airy*(frost*.51+seam+haze);
          l+=.217*(wall.g-.38)+.062*fine.r+.107*scrap.g;
          l-=.081*water+.027*wet;
          vec3 body=mix(vec3(.929,.97,1.),vec3(.999,.988,.948),chip.y);
          vec3 ice=body*l+vec3(mica*(1.-.49*water)+cracks)+vec3(.052,.073,.085)*pow(1.-angle,2.);
          gl_FragColor=vec4(ice,1.);
        }`
    });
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
      const o=new T.InstancedMesh(c.geo,m,c.slots);
      o.setColorAt(0,new T.Color());
      o.frustumCulled=false;o.count=0;
      o.instanceMatrix.setUsage(T.DynamicDrawUsage);
      g.add(o);return o;
    });
    const rand=MetData.rng(781);
    for(const a of layers)for(const e of a)e.tint=new T.Color(rand(),rand(),rand());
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
          dummy.scale.setScalar(s);
          dummy.position.copy(c.center);
          dummy.position.y+=c.bottom*(1-s);
          dummy.quaternion.copy(c.q);
          dummy.updateMatrix();
          o.setMatrixAt(c.slot,dummy.matrix);
          o.instanceMatrix.needsUpdate=true;
          c.low=c.center.y+c.bottom;c.high=c.low+(c.top-c.bottom)*s;
          c.volume=crystals[c.id].volume*f;
        }
        top=Math.max(top,c.high);
      }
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
    return {g,update};
  }
  window.MetCrystals=make;
})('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');
