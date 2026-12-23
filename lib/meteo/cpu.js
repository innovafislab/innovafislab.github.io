/* Adaptador de los bancos de Meteorología para portátiles sin WebGL.
 * Las coordenadas, las escalas y las texturas son las de la práctica.
 * Solo se solicita cuando no se puede crear el contexto 3D o durante
 * movimientos en equipos que tardan demasiado con el contexto nativo.
 */
export async function create(T,canvas) {
  const response=await fetch(new URL('./trazado.wasm?v=3',import.meta.url));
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
  let previous='',w=0,h=0,sceneReady=false,rect=null,partial=false;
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
  function arena(width,height){
    w=width;h=height;previous='';screen=null;
    // La resolución baja durante un giro. Conservar las mallas y los
    // visores en la memoria que ya se ha reservado para el plano final.
    if(w*h<=allocated&&cursor<=76*1048576)return;
    assets=new WeakMap();cursor=base;
    allocated=Math.max(allocated,w*h);
    parameter=reserve(40*4);
    const size=allocated*4;
    rgba=reserve(size);output=reserve(size);table=reserve(size);depth=reserve(size);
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
    if(k===1&&el instanceof HTMLCanvasElement){
      copy(e.addr,el.getContext('2d').getImageData(0,0,width,height).data);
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
    let sun,background;
    scene.traverseVisible(o=>{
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
    return {sun,background};
  }
  function draw(o,camera,shadow){
    const geo=o.isSprite?sprite:o.geometry,m=o.material,a=geo.attributes,idx=geo.index;
    const u=m.uniforms,tex=m.map;
    const count=a.position.count,start=geo.drawRange.start,end=Math.min(idx?idx.count:count,start+geo.drawRange.count);
    if(end<=start)return;
    if(count>capacity){capacity=Math.ceil(count*1.06);work=reserve(capacity*40)}
    const mode=m.isShaderMaterial?(u.stemSpec?8:u.film?2:u.flood?3:u.blue?5:u.inside?6:u.scale&&u.t?7:4):
      m.isMeshBasicMaterial||o.isSprite?1:0;
    const c=u?.hue?.value||u?.blue?.value||m.color||white,em=m.emissive||black;
    const surf=shadow?null:image(tex);
    c.toArray(data,16);data[19]=m.opacity;data[20]=mode;data[21]=m.side;
    data[22]=+m.depthWrite+2*m.depthTest+4*(m.blending===T.AdditiveBlending)+
      8*(tex?.wrapS===T.RepeatWrapping)+16*!!(m.bumpMap||mode===3)+32*(tex?.wrapT===T.RepeatWrapping);
    data[23]=m.roughness??.44;data[24]=m.metalness??0;
    em.toArray(data,25);
    for(let i=25;i<28;i++)data[i]*=m.emissiveIntensity??1;
    data[28]=m.alphaTest||0;
    data[29]=m.polygonOffset?-m.polygonOffsetUnits*.000002:0;
    const flipY=!!tex?.flipY;
    data[32]=tex?.repeat.x??1;data[33]=(tex?.repeat.y??1)*(flipY?-1:1);
    data[34]=tex?.offset.x??0;data[35]=(flipY?1:0)+(tex?.offset.y||0)*(flipY?-1:1);
    if(mode===2||mode===8)u.film.value.toArray(data,36);
    if(mode===8){
      data[30]=u.fillMM.value;data[31]=u.eta.value;
      u.stemSpec.value.toArray(data,32);
    }
    if(mode===3)data[36]=o.matrixWorld.elements[13]+u.flood.value*.001;
    if(mode===7){u.t.value.toArray(data,36);data[39]=u.scale.value}
    const pos=attribute(a.position),norm=attribute(a.normal),uv=attribute(a.uv||a.ribbon);
    const color=m.vertexColors?attribute(a.color,true):0,heat=attribute(a.heat),ir=attribute(idx);
    const instances=o.isInstancedMesh?o.count:1;
    if(o.isSprite){
      o.matrixWorld.decompose(position,rotation,size);
      world.compose(position,camera.quaternion,size);
    }
    const params=new Float32Array(mem.buffer,parameter,40);
    for(let i=0;i<instances;i++){
      if(o.isInstancedMesh){o.getMatrixAt(i,local);world.multiplyMatrices(o.matrixWorld,local)}
      (o.isInstancedMesh||o.isSprite?world:o.matrixWorld).toArray(data);
      params.set(data);
      api.mesh(+shadow,parameter,work,count,start,end,pos,norm,uv,color,heat,ir,
        idx?.array.BYTES_PER_ELEMENT||0,surf?.addr||0,surf?.w||0,surf?.h||0,surf?.levels||0);
    }
  }
  return {
    scissor(x,y,width,height){rect=[x,y,width,height]},
    useScissor(v){partial=v},
    render(r,scene,camera){
      const t0=performance.now(),ratio=r.getPixelRatio();
      if(canvas.width!==w||canvas.height!==h||(!partial&&cursor>76*1048576))arena(canvas.width,canvas.height);
      if(!w||!h)return;
      if(!camera.parent)camera.updateMatrixWorld();
      const relight=!sceneReady||r.shadowMap.needsUpdate;
      const {sun,background}=collect(scene,camera,relight);
      const u=background.uniforms,lab=image(u.environmentMap.value,true);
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
      u.paper.value.toArray(data,32);u.shine.value.toArray(data,35);
      copy(parameter,data);
      const signature=data.subarray(0,38).join()+' '+(lab?.addr||0)+' '+(field?.addr||0);
      const update=relight||previous!==signature;
      let left=0,right=w,top=0,bottom=h;
      if(partial&&rect){
        const [x,y,a,b]=rect;
        left=Math.max(0,Math.floor(x*ratio));right=Math.min(w,Math.ceil((x+a)*ratio));
        top=Math.max(0,h-Math.ceil((y+b)*ratio));bottom=Math.min(h,h-Math.floor(y*ratio));
      }
      api.configure(parameter,rgba,table,depth,left,top,right,bottom,lab?.addr||0,lab?.w||0,lab?.h||0,
        field?.addr||0,field?.w||0,field?.h||0);
      if(relight){
        api.clearLight();
        for(const o of shadows)draw(o,camera,true);
        api.soften();
        sceneReady=true;r.shadowMap.needsUpdate=false;
      }
      previous=signature;
      api.background(+update);
      for(const o of opaque)draw(o,camera,false);
      for(const item of transparent)draw(item.o,camera,false);
      api.finish(output);
      if(!screen||screen.data.buffer!==mem.buffer||offset!==output){
        offset=output;
        screen=new ImageData(new Uint8ClampedArray(mem.buffer,output,w*h*4),w,h);
      }
      if(right>left&&bottom>top)ctx.putImageData(screen,0,0,left,top,right-left,bottom-top);
      const info=r.info.render;
      info.frame++;info.calls=opaque.length+transparent.length;
      info.drawTime=performance.now()-t0;info.bytes=cursor;
    }
  };
}
