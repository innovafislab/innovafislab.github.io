/* Dibujo ligero de los bancos de Meteorología. Las coordenadas, escalas
 * y texturas son las de la práctica. Se carga solo si se elige el modo
 * por CPU, si no hay aceleración WebGL o para agilizar gestos lentos.
 */
export async function create(T,canvas,refresh=()=>{}) {
  const ibl=new T.TextureLoader().load(new URL('./brillo.webp',import.meta.url).href,()=>refresh(true));
  const response=await fetch(new URL('./trazado.wasm?v=11',import.meta.url));
  if(!response.ok)throw Error('No se pudo cargar el módulo de dibujo');
  const bytes=await response.arrayBuffer();
  const {instance}=await WebAssembly.instantiate(bytes);
  const api=instance.exports,mem=api.memory;
  const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
  if(!ctx)throw Error('No se ha podido abrir el lienzo');
  const serial=document.createElement('canvas'),pixels=serial.getContext('2d',{willReadFrequently:true});
  // Equipo de cálculo por página. Se conservan las mallas fijas y se
  // copian de nuevo solo los atributos que cambian de versión.
  const base=Number(api.__heap_base);
  let cursor=base,assets=new WeakMap(),screen=null,offset=0;
  let previous='',w=0,h=0,sceneReady=false,rect=null,partial=false,fast=false;
  let samples=1,capacitySamples=1,limit=76*1048576;
  let parameter=0,rgba=0,table=0,depth=0,output=0,work=0,capacity=0,allocated=0;
  function reserve(bytes){
    const p=cursor,end=p+Math.ceil(bytes/16)*16;
    if(end>mem.buffer.byteLength){
      const size=Math.ceil((end-mem.buffer.byteLength)/1048576);
      mem.grow(16*size);
    }
    cursor=end;
    return p;
  }
  // En un encuadre fijo solo cambian unas pocas piezas. Para las demás
  // se reutilizan las proyecciones y la luz de cada vértice. Al variar la
  // cámara, las luces, una malla o su material se vuelven a calcular.
  const ceiling=6*1048576;
  let cache=new WeakMap(),retained=0,stamp=0;
  function projection(o,count,a){
    let c=cache.get(o);
    if(!c||c.count<count){
      const size=count*40;
      if(retained+size>ceiling)return null;
      c={addr:reserve(size),count,stamp:-1,values:new Float32Array(40)};
      cache.set(o,c);retained+=size;
    }
    const p=a.position.version,n=a.normal?.version,t=(a.uv||a.ribbon)?.version,
      l=a.color?.version,b=a.heat?.version;
    let valid=c.stamp===stamp&&c.geometry===o.geometry&&c.p===p&&c.n===n&&c.t===t&&c.l===l&&c.b===b&&
      c.pos===a.position&&c.normal===a.normal&&c.uv===(a.uv||a.ribbon)&&c.ao===a.color&&c.heat===a.heat;
    if(valid){
      for(let j=0;j<40;j++)if(c.values[j]!==data[j]){valid=false;break}
    }
    if(!valid){
      c.values.set(data);c.p=p;c.n=n;c.t=t;c.l=l;c.b=b;
      c.pos=a.position;c.normal=a.normal;c.uv=a.uv||a.ribbon;c.ao=a.color;c.heat=a.heat;
      c.geometry=o.geometry;c.stamp=stamp;
    }
    c.valid=valid;
    return c;
  }
  let filter=0,filterSize=0,filterKey=1,reuse=false,borrowed=false;
  const panels=new WeakMap();
  function panel(o,a,count){
    if(!reuse&&!layer){api.panel(0,0,0,0);return}
    // Al pasar de cuatro muestras a una quedan libres tres cuartos
    // del búfer de imagen y de profundidad. En vez de reservar otra
    // imagen para las paredes se usa temporalmente ese espacio.
    const spare=capacitySamples>samples;
    let addr=filter,size=filterSize;
    if(spare){
      addr=rgba+8*allocated;
      size=Math.min(410000,Math.floor(24*allocated/28));
      if(!borrowed)new Uint8Array(mem.buffer,addr,28*size).fill(0);
      borrowed=true;
    }else if(!filter){
      filterSize=size=Math.min(capacitySamples===4?65536:o.material.uniforms.mariotte?334000:147456,allocated);
      filter=addr=reserve(size*28);
      new Uint8Array(mem.buffer,addr,28*size).fill(0);
    }
    // El efecto del nivel de agua solo se evalúa en la franja móvil.
    const level=data[30],column=data[34],geometry=o.geometry;
    if(level>=.13-1e-6&&level<=.1335)data[30]=1;
    // En el frasco de Mariotte cada píxel tiene su propia clave de
    // aire o agua. En el cruce del nivel se recalcula la transmisión.
    if(o.material.uniforms.mariotte)data[34]=0;
    const fixed=!!layer&&size>=w*h&&!!o.material.uniforms.mariotte;
    const key=[stamp,fixed,o.material.id,geometry.id,a.position.version,a.normal?.version,geometry.index?.version,data.join()].join('|');
    data[30]=level;data[34]=column;
    let cache=panels.get(o);
    if(cache?.key===key&&fixed){
      api.projectGlass(addr,cache.token);
      return true;
    }
    if(cache?.key!==key){
      if(filterKey+count>4294967294){
        new Uint8Array(mem.buffer,addr,28*size).fill(0);
        if(spare&&filter)new Uint8Array(mem.buffer,filter,28*filterSize).fill(0);
        filterKey=1;stamp++;
      }
      cache={key,token:filterKey};panels.set(o,cache);
      filterKey+=count+1;
    }
    api.panel(addr,Math.min(w*h,size),cache.token,+fixed);
  }
  let still=0,stillSize=0,layer=null,cone=0;
  function arena(width,height,n){
    samples=n;borrowed=false;
    w=width;h=height;previous='';screen=null;
    // La resolución baja durante un giro. Conservar las mallas y los
    // visores en la memoria que ya se ha reservado para el plano final.
    if(w*h<=allocated&&capacitySamples>=samples&&cursor<=limit)return;
    assets=new WeakMap();cache=new WeakMap();retained=0;cursor=base;
    filter=filterSize=still=stillSize=cone=0;layer=null;
    allocated=Math.max(allocated,w*h);
    capacitySamples=samples;
    limit=76*1048576+8*allocated*(capacitySamples-1);
    parameter=reserve(40*4);
    const size=allocated*4;
    rgba=reserve(size*capacitySamples*2);output=reserve(size);table=reserve(size);
    capacity=16384;work=reserve(capacity*40);
    sceneReady=false;
  }
  function copy(p,array){
    if(array instanceof Float32Array)new Float32Array(mem.buffer,p,array.length).set(array);
    else new Uint8Array(mem.buffer,p,array.byteLength).set(new Uint8Array(array.buffer,array.byteOffset,array.byteLength));
  }
  function attribute(a,colors=false){
    if(!a)return 0;
    let e=assets.get(a);
    const data=a.array;
    if(!e||e.size!==data.byteLength){
      e={addr:reserve(data.byteLength),size:data.byteLength};assets.set(a,e);
    }
    if(e.version!==a.version){
      if(colors&&data.BYTES_PER_ELEMENT!==1){
        const d=new Uint8Array(mem.buffer,e.addr,data.length);
        for(let i=0;i<d.length;i++)d[i]=Math.round(255*data[i]);
      }else copy(e.addr,data);
      e.version=a.version;
    }
    return e.addr;
  }
  function image(map,panorama=false){
    const el=map?.image;
    if(!el?.width||!el.height)return null;
    let e=assets.get(map);
    if(e?.version===map.version)return e;
    const k=Math.min(1,2048/Math.max(el.width,el.height),Math.sqrt(1840000/(el.width*el.height)));
    const width=Math.max(1,Math.round(el.width*k)),height=Math.max(1,Math.round(el.height*k));
    if(!e||e.w!==width||e.h!==height){
      const addr=reserve(4*Math.ceil(width*height*1.334));
      e={addr,w:width,h:height};assets.set(map,e);
    }
    if(serial.width<width)serial.width=width;
    if(serial.height<height)serial.height=height;
    // Durante la recuperación los visores pueden proceder del banco
    // WebGL. Leerlos desde el mismo lienzo auxiliar que las fotografías
    // evita forzar a cada visor a cambiar su superficie de dibujo.
    const input=k===1&&el instanceof HTMLCanvasElement?el.getContext('2d'):null;
    if(input&&input.getContextAttributes?.()?.willReadFrequently!==false){
      copy(e.addr,input.getImageData(0,0,width,height).data);
    }else{
      pixels.clearRect(0,0,width,height);
      pixels.drawImage(el,0,0,width,height);
      copy(e.addr,pixels.getImageData(0,0,width,height).data);
    }
    e.version=map.version;
    let mip=0;
    if(!panorama){
      let a=width,b=height,p=e.addr;
      while(a>=4&&b>=4){
        api.reduce(p,a,b);
        p+=a*b*4;a>>=1;b>>=1;mip++;
      }
    }
    e.levels=mip;
    return e;
  }
  const corner=new T.Vector3(),position=new T.Vector3(),size=new T.Vector3(),rotation=new T.Quaternion();
  const local=new T.Matrix4(),world=new T.Matrix4(),frustum=new T.Frustum();
  const sprite=new T.PlaneGeometry(1,1);
  const opaque=[],transparent=[],shadows=[];
  const data=new Float32Array(40),matrix=new T.Matrix4();
  const lamp=new T.Vector3(),key=new T.Vector3();
  const white=new T.Color(0xffffff),black=new T.Color(0);
  function collect(scene,camera,relight){
    opaque.length=transparent.length=shadows.length=0;
    scene.updateMatrixWorld();
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    let sun,background,projector;
    scene.traverseVisible(o=>{
      if(o.isSpotLight)projector=o;
      if(o.isDirectionalLight&&o.castShadow)sun=o;
      if(!o.isMesh&&!o.isSprite)return;
      const m=o.material;
      if(!m.visible||m.opacity<.0005||m.isShadowMaterial)return;
      if(m.uniforms?.rayMatrix){background=m;return}
      if(o.isInstancedMesh&&!o.count)return;
      if(!o.isSprite&&!o.geometry.attributes.position)return;
      if(relight&&o.castShadow)shadows.push(o);
      if(!o.isSprite&&o.frustumCulled&&!frustum.intersectsObject(o))return;
      if(m.transparent){
        const z=corner.setFromMatrixPosition(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse).z;
        transparent.push({o,z});
      }else opaque.push(o);
    });
    transparent.sort((a,b)=>a.o.renderOrder-b.o.renderOrder||a.z-b.z||a.o.id-b.o.id);
    opaque.sort((a,b)=>a.renderOrder-b.renderOrder);
    return {sun,background,projector};
  }
  // Solo son visibles las imágenes que salen por alguna pared dentro
  // del encuadre. El recorte de una actualización parcial puede ser aún
  // menor, por ejemplo cuando cambia una cifra de la sonda de referencia.
  const sight=new T.Frustum(),crop=new T.Matrix4(),bounds=new T.Box3();
  const pupil=new T.Vector3();
  let walls=-1,inside=false;
  function see(o){
    const g=o.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    return sight.intersectsBox(bounds.copy(g.boundingBox).applyMatrix4(o.matrixWorld));
  }
  function bathFaces(o){
    const {level,copies}=o.userData.bathImage,h=level.value;
    if(walls<0){
      const {x,y,z}=pupil,X=Math.sign(x),Z=Math.sign(z);
      const a=Math.abs(x)-.05*y,b=Math.abs(z)-.05*y;
      inside=y<h&&y>.009&&Math.max(a-.0501,0)**2+Math.max(b-.10605,0)**2<.022**2;
      walls=0;
      const visible=(u,v,x0,x1,z0,z1)=>{
        bounds.min.set(Math.min(u*x0,u*x1),.008,Math.min(v*z0,v*z1));
        bounds.max.set(Math.max(u*x0,u*x1),h+.001,Math.max(v*z0,v*z1));
        return sight.intersectsBox(bounds);
      };
      if(a>.0721&&visible(X,1,.071,.081,-.115,.115))walls|=34;
      if(b>.12805&&visible(1,Z,-.059,.059,.127,.137))walls|=68;
      if(a>.0721&&b>.12805&&visible(X,Z,.049,.081,.105,.137))walls|=144;
      if(y>h){
        bounds.min.set(-.081,h-.001,-.137);bounds.max.set(.081,h+.001,.137);
        if(sight.intersectsBox(bounds))walls|=8;
      }
    }
    const here=see(o);
    if(inside)return here?1:0;
    let mask=here&&bounds.max.y>=h-.0001?1:0;
    if(bounds.min.y<=h+.0001)mask|=walls&((1<<copies)-1);
    return mask;
  }
  // El lecho puede tener más de diez capas. Primero se dibujan los
  // granos cercanos, de modo que el búfer Z descarte las caras tapadas
  // antes de calcular sus refracciones. Solo se reserva espacio al pesar.
  const grains=[],pending=[],bound=new T.Sphere();
  function drawIce(){
    if(!pending.length)return;
    const params=new Float32Array(mem.buffer,parameter,40);
    pending.sort((a,b)=>a.z-b.z);
    if(pending[0].values[31]>0)api.snapshot(output);
    for(const g of pending){
      params.set(g.values);
      api.mesh(3,parameter,work,g.count,0,g.count,g.pos,g.norm,0,0,g.planes,0,0,g.tex,g.w,g.h,0,0,0,0);
    }
    pending.length=0;
  }
  function draw(o,camera,shadow){
    const geo=o.isSprite?sprite:o.geometry,m=o.material,a=geo.attributes,idx=geo.index;
    const u=m.uniforms,tex=m.map||m.emissiveMap;
    const count=a.position.count,start=geo.drawRange.start,end=Math.min(idx?idx.count:count,start+geo.drawRange.count);
    if(end<=start)return;
    // El baño guarda también la salida de cada rayo. Reutiliza el
    // mismo bloque de trabajo para cada cara visible de la cubeta.
    const bath=shadow?null:o.userData.bathImage,needed=bath?count*2:count;
    const facets=bath?bathFaces(o):0;
    if(bath&&!facets)return;
    if(needed>capacity){capacity=Math.ceil(needed*1.06);work=reserve(capacity*40)}
    const mode=m.isShaderMaterial?(u.stemSpec?8:!fast&&u.shell?9:!fast&&m.userData.blown?10:
      !fast&&m.userData.wallMM?11:!fast&&(u.ringA||u.tick&&u.drive)?12:u.film?2:u.flood?3:u.blue?5:u.inside?(fast?6:13):u.scale&&u.t?7:4):
      m.isMeshBasicMaterial||o.isSprite?1:0;
    const c=u?.hue?.value||u?.blue?.value||m.color||white,em=m.emissive||black;
    const frost=mode===11&&u.frost?.value.y>0,ice=mode===3&&m.userData.iceFaces;
    const surf=shadow?null:ice?image(u.grain.value,true):frost?image(u.noiseMap.value,true):image(tex);
    c.toArray(data,16);data[19]=m.opacity;data[20]=mode;data[21]=bath?.side??m.side;
    data[22]=+m.depthWrite+2*m.depthTest+4*(m.blending===T.AdditiveBlending)+
      8*(tex?.wrapS===T.RepeatWrapping)+16*!!(m.bumpMap||mode===3)+32*(tex?.wrapT===T.RepeatWrapping);
    if(m.emissiveMap&&m.emissiveMap===tex)data[22]+=m.map?1024:2048;
    data[23]=m.roughness??.44;data[24]=m.metalness??0;
    em.toArray(data,25);
    for(let i=25;i<28;i++)data[i]*=m.emissiveIntensity??1;
    data[28]=m.alphaTest||0;
    data[30]=m.envMapIntensity??.37;
    data[31]=data[36]=data[37]=data[38]=data[39]=0;
    data[29]=m.polygonOffset?-m.polygonOffsetUnits*.000002:0;
    const flipY=!!tex?.flipY;
    data[32]=tex?.repeat.x??1;data[33]=(tex?.repeat.y??1)*(flipY?-1:1);
    data[34]=tex?.offset.x??0;data[35]=(flipY?1:0)+(tex?.offset.y||0)*(flipY?-1:1);
    if(mode===2||mode>=8&&mode<13)u.film.value.toArray(data,36);
    if(mode===11){
      data[30]=u.waterHeight?.value||0;data[31]=u.waterHeight ? .631 : .679;
      data[32]=m.userData.wallMM*.001;data[33]=0;
      if(u.mariotte){
        data[22]+=512;
        data[34]=u.mariotte.value;
      }else if(u.flaskView){
        data[22]+=256;
        u.flaskView.value.toArray(data,34);
      }else if(u.surfaceY?.value>0){
        const {x,y,z,w}=u.cylinder.value;
        data[25]=x;data[26]=y;data[27]=z;
        data[33]=u.surfaceY.value;data[34]=w;
      }else if(frost){
        const {x,y,z}=u.frost.value;
        data[33]=-y;data[34]=x;data[35]=z;
      }
    }
    if(mode===12){
      if(u.ringA){
        data[22]+=512;
        u.ringA.value.toArray(data,32);
        u.ringB.value.toArray(data,25);
        data[31]=data[28];data[28]=0;
      }else{data[30]=u.tick.value;data[31]=u.drive.value}
    }
    if(mode===13)data[31]=u.inside.value;
    if(mode===9)u.shell.value.toArray(data,32);
    if(mode===10)data[31]=u.bore?.value||0;
    if(mode===8){
      data[30]=u.fillMM.value;data[31]=u.eta.value;
      u.stemSpec.value.toArray(data,32);
    }
    if(mode===3){
      const p=o.matrixWorld.elements;
      data[36]=p[13]+u.flood.value*.001;
      if(ice){
        data[30]=m.userData.iceCount;data[31]=u.wet.value;
        data[37]=p[13]+u.top.value*.001;
        data[38]=p[12];data[39]=p[14];
        data[23]=+fast;
      }
    }
    if(mode===7){u.t.value.toArray(data,36);data[39]=u.scale.value}
    const pos=attribute(a.position),norm=attribute(a.normal),uv=attribute(a.uv||a.ribbon);
    const color=m.vertexColors?attribute(a.color,true):0,heat=attribute(ice||a.heat),ir=attribute(idx);
    const instances=o.isInstancedMesh?o.count:1;
    if(o.isSprite){
      o.matrixWorld.decompose(position,rotation,size);
      world.compose(position,camera.quaternion,size);
    }
    let fixed=null;
    if(partial&&!shadow&&!bath&&count>=132&&!o.isInstancedMesh&&!o.isSprite){
      o.matrixWorld.toArray(data);
      fixed=projection(o,count,a);
    }
    if(mode===11&&!shadow){
      o.matrixWorld.toArray(data);
      if(panel(o,a,end))return;
    }
    const params=new Float32Array(mem.buffer,parameter,40);
    for(let i=0;i<instances;i++){
      if(o.isInstancedMesh){o.getMatrixAt(i,local);world.multiplyMatrices(o.matrixWorld,local)}
      (o.isInstancedMesh||o.isSprite?world:o.matrixWorld).toArray(data);
      if(ice&&!shadow){
        if(!geo.boundingSphere)geo.computeBoundingSphere();
        bound.copy(geo.boundingSphere).applyMatrix4(world);
        if(!sight.intersectsSphere(bound))continue;
        if(pending.length===grains.length)grains.push({values:new Float32Array(40)});
        const g=grains[pending.length];
        g.z=-bound.center.applyMatrix4(camera.matrixWorldInverse).z;
        g.count=count;g.pos=pos;g.norm=norm;g.planes=heat;
        g.tex=surf.addr;g.w=surf.w;g.h=surf.h;
        for(let k=0;k<3;k++)data[16+k]=o.instanceColor.array[i*3+k];
        for(let k=0;k<4;k++)data[32+k]=a.neighbours.array[i*4+k];
        g.values.set(data);
        pending.push(g);continue;
      }
      params.set(data);
      api.mesh(shadow?1:!fixed?3:fixed.valid?2:0,parameter,fixed?.addr||work,count,start,end,pos,norm,uv,color,heat,ir,
        idx?.array.BYTES_PER_ELEMENT||0,surf?.addr||0,surf?.w||0,surf?.h||0,surf?.levels||0,
        bath?.level.value||0,facets,+!!bath?.coil);
    }
  }
  return {
    scissor(x,y,width,height){rect=[x,y,width,height]},
    useScissor(v){partial=v},
    render(r,scene,camera){
      const t0=performance.now(),ratio=r.getPixelRatio();
      // Los paneles de alta densidad ya tienen varios píxeles por punto.
      fast=r.fast||r.preview;
      const n=fast||r.timed||ratio>=1.55||ratio<.87?1:4;
      if(canvas.width!==w||canvas.height!==h||n!==samples||(!partial&&cursor>limit))arena(canvas.width,canvas.height,n);
      if(!w||!h)return;
      if(!camera.parent)camera.updateMatrixWorld();
      const relight=!sceneReady||r.shadowMap.needsUpdate;
      const {sun,background,projector}=collect(scene,camera,relight);
      const u=background.uniforms,lab=image(u.environmentMap.value,true);
      const metal=image(ibl,true);
      const power=u.power.value,field=power>0?image(u.irradianceMap?.value,true):null;
      const dark=+(u.paper.value.r<.36);
      lamp.copy(u.lamp.value);
      key.copy(sun.position).sub(sun.target.position);
      camera.matrixWorld.toArray(data);
      data[16]=w;data[17]=h;data[18]=h*camera.projectionMatrix.elements[5]/2;data[19]=camera.near;
      data[20]=r.toneMappingExposure;data[21]=power;
      lamp.toArray(data,22);data[25]=dark;data[26]=+(!!background.defines?.OPTICAL_BENCH);
      data[27]=sun.intensity/1.96;key.toArray(data,28);
      data[31]=u.lightMode.value;
      data[38]=+(samples===4);data[39]=projector?.intensity||0;
      u.paper.value.toArray(data,32);u.shine.value.toArray(data,35);
      copy(parameter,data);
      const signature=data.subarray(0,38).join()+' '+data[39]+' '+(lab?.addr||0)+' '+(field?.addr||0)+' '+(metal?.addr||0);
      const update=relight||previous!==signature;
      if(update)stamp++;
      reuse=!update&&!fast;
      let left=0,right=w,top=0,bottom=h;
      if(partial&&rect){
        const [x,y,a,b]=rect;
        left=Math.max(0,Math.floor(x*ratio));right=Math.min(w,Math.ceil((x+a)*ratio));
        top=Math.max(0,h-Math.ceil((y+b)*ratio));bottom=Math.min(h,h-Math.floor(y*ratio));
      }
      depth=rgba+4*allocated*samples;
      // Solo el banco de irradiación necesita la vista desde el foco.
      const spot=data[26]&&power>0;
      if(spot&&!cone)cone=reserve(api.coneSize());
      api.configure(parameter,rgba,table,depth,left,top,right,bottom,lab?.addr||0,lab?.w||0,lab?.h||0,
        field?.addr||0,field?.w||0,field?.h||0,metal?.addr||0,spot?cone:0);
      if(relight){
        api.clearLight();
        for(const o of shadows)draw(o,camera,true);
        api.soften();
        sceneReady=true;r.shadowMap.needsUpdate=false;
      }
      previous=signature;
      walls=-1;pupil.setFromMatrixPosition(camera.matrixWorld);
      const dx=right-left+2,dy=bottom-top+2;
      crop.set(w/dx,0,0,(w-right-left)/dx, 0,h/dy,0,(top+bottom-h)/dy, 0,0,1,0, 0,0,0,1);
      sight.setFromProjectionMatrix(crop.multiply(matrix));
      // Al observar las burbujas a cámara fija no hay que volver a
      // dibujar la mesa y el interior del frasco. Conservar su imagen
      // justo antes de la primera capa móvil y restaurarla en bloque.
      // Solo vale si las capas posteriores no modifican el búfer Z.
      let air=r.timed&&!fast&&!partial?r.foreground?.(frustum):null;
      const start=air?transparent.findIndex(({o})=>o.renderOrder>=air.renderOrder):-1;
      if(start<0||w*h>334000||transparent.some(({o},i)=>i>=start&&o.material.depthWrite))air=null;
      const repeat=air&&layer===air&&!update;
      if(air&&layer!==air&&!update)stamp++;
      layer=air;
      if(!repeat){
        api.background(+update);
        for(const o of opaque)draw(o,camera,false);
        drawIce();
      }
      let saved=false;
      for(let i=repeat?start:0;i<transparent.length;i++){
        const {o}=transparent[i];
        if(air&&i===start){
          if(w*h>stillSize){
            stillSize=Math.min(334000,allocated);
            still=reserve(stillSize*4);
          }
          api.layer(still,repeat?output:0);
        }
        if(o.material.userData.wallMM&&!see(o))continue;
        if(!fast&&!saved&&(o.material.uniforms?.shell||o.material.userData.wallMM)){
          api.snapshot(output);saved=true
        }
        draw(o,camera,false);
      }
      api.finish(output);
      if(!screen||screen.data.buffer!==mem.buffer||offset!==output){
        offset=output;
        screen=new ImageData(new Uint8ClampedArray(mem.buffer,output,w*h*4),w,h);
      }
      if(right>left&&bottom>top)ctx.putImageData(screen,0,0,left,top,right-left,bottom-top);
      const info=r.info.render;
      info.frame++;info.calls=opaque.length+transparent.length;
      info.drawTime=performance.now()-t0;info.bytes=cursor;info.cache=retained;
    }
  };
}
