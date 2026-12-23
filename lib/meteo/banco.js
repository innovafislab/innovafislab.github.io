/* Geometría y cámara de las mesas ópticas y térmicas. Las dimensiones de
 * las piezas se dan en mm. La escena de iluminación trabaja en metros. */
(() => {
  'use strict';
  function bench(ui,config={}) {
    const T=THREE, {by,tr}=MetData, cv=ui.scene, dark=document.documentElement.classList.contains('dk');
    const pi=Math.PI, rad=pi/180, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(config.fov||34,1,.005,32);
    const studio=MeteoStudio(T,scene,dark), {texture,lin}=studio;
    const root=new T.Group();root.scale.setScalar(.001);scene.add(root);
    let renderer,frame=0,last=0,dirty=true,shadowDirty=true,active=true;
    renderer=MeteoStudio.renderer(T,cv,!!config.regions);
    if(renderer){
      renderer.outputEncoding=T.sRGBEncoding;
      renderer.physicallyCorrectLights=true;
      renderer.toneMapping=T.ACESFilmicToneMapping;
      renderer.toneMappingExposure=config.exposure||1.06;
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate=false;
      studio.environment(()=>redraw(),'reflectores');
    }else{
      const cover=document.createElement('div');
      cover.className='fallback';
      cover.innerHTML='<img alt=""><p>'+tr('Vista fija sin WebGL. Los mandos y las medidas siguen activos.','Static view without WebGL. Controls and readings still work.')+'</p>';
      cover.firstChild.src='lib/meteo/'+config.poster+'.webp';cv.after(cover);cv.hidden=true;
      for(const id of ['home','view']){const el=by(id);if(el)(id==='view'?el.parentNode:el).hidden=true}
    }
    const resolution=renderer&&studio.resolution(renderer,redraw,config.pixels);
    const hemi=new T.HemisphereLight(0xf6faff,0xf2e5cf,.78);
    const key=new T.DirectionalLight(0xfff6e5,1.96);key.position.set(-1.3,2.95,1.3);
    const fill=new T.DirectionalLight(0xcde3ff,.67);fill.position.set(1.6,1.2,-.55);
    const bounce=new T.DirectionalLight(0xfffdfb,.32);bounce.position.set(.56,.85,1.8);
    key.castShadow=true;key.shadow.mapSize.set(1024,1024);
    Object.assign(key.shadow.camera,{left:-.87,right:.87,top:.84,bottom:-.83,near:.5,far:6});
    key.shadow.bias=-.0002;key.shadow.normalBias=.00055;key.shadow.radius=2;
    scene.add(hemi,key,fill,bounce,key.target);
    // La lámpara con reflector proyecta un cono paralelo al carril.
    // Una bombilla sin pantalla, en cambio, ilumina todo el entorno.
    const amber=config.spot?new T.SpotLight(0xffd49f,0,0,.645,.49,2):new T.PointLight(0xffc080,0,.92,2);
    if(config.spot){
      studio.bench.material.defines.OPTICAL_BENCH=1;
      scene.add(amber.target);
    }
    scene.add(amber);
    function lamp(pos,intensity=1,power=.045,dim=0) {
      amber.position.copy(pos).multiplyScalar(.001);
      amber.intensity=power*intensity;
      if(config.spot)amber.target.position.copy(amber.position).add(V(-1,0,0));
      studio.lights.point.value.copy(amber.position);studio.lights.intensity.value=intensity;
      hemi.intensity=.78*(1-dim);key.intensity=1.96*(1-dim);fill.intensity=.67*(1-dim);bounce.intensity=.32*(1-dim);
      redraw();
    }
    function group(parent=root,x=0,y=0,z=0){
      const o=new T.Group();if(parent)parent.add(o);o.position.set(x,y,z);return o;
    }
    function mat(hex,rough=.44,metal=.01,more={}){
      return new T.MeshStandardMaterial({color:lin(hex),roughness:rough,metalness:metal,envMapIntensity:metal>.45?.72:.37,...more});
    }
    const flat=(hex,more={})=>new T.MeshBasicMaterial({color:lin(hex),toneMapped:false,...more});
    function finish(hex,kind='plastic'){
      const metallic=kind==='metal', cast=kind==='paint',rubber=kind==='rubber';
      const r=metallic?.25:cast?.42:rubber?.74:.38;
      return mat(hex,r,metallic?.86:cast?.21:rubber?0:.027,
        {bumpMap:studio.grain,bumpScale:metallic?.000006:cast?.000016:.000011});
    }
    const m={
      steel:mat(0xb1b9be,.205,.917,{bumpMap:studio.grain,bumpScale:.000005}), chrome:mat(0xe4e7e8,.138,.96),
      alloy:mat(0xb2c0c6,.35,.68),zinc:mat(0x8b9292,.338,.73),
      brass:mat(0xcb9b4e,.25,.78), copper:mat(0xbd6240,.33,.79),
      black:finish(0x272d34),dark:mat(0x171b1f,.49),hole:mat(0x0d1116,.84),
      rubber:finish(0x171b20,'rubber'),cord:mat(0x24262b,.54),
      grey:finish(0xb1b5b2,'paint'),white:finish(0xe2e1d7),
      blue:finish(0x2d5075,'paint'),jade:finish(0x73989b,'paint'),
      red:finish(0xc02e27),lead:mat(0xc22b20,.48),navy:mat(0x264f92,.39),
      yellow:finish(0xf0b132),ivory:mat(0xe6e5d6,.59)
    };
    function mesh(p,g,material,x=0,y=0,z=0,shadow=true) {
      const o=new T.Mesh(g,material);o.position.set(x,y,z);
      o.castShadow=!!shadow&&!material.transparent&&!material.isMeshBasicMaterial;
      o.receiveShadow=!material.transparent&&!!material.isMeshStandardMaterial;
      if(p)p.add(o);return o;
    }
    const cache=new Map();
    function shape(id,make){
      if(!cache.has(id))cache.set(id,make());
      return cache.get(id);
    }
    // Redondeo con normales continuas en las aristas y caras planas. Todas las
    // dimensiones indican el contorno final, incluido el radio del molde.
    function rounded(w,h,d,r,n=2){
      r=Math.min(w*.499,h*.499,d*.499,r);
      if(!r)return new T.BoxGeometry(w,h,d);
      const divisions=n*2+1;
      const g=new T.BoxGeometry(1,1,1,divisions,divisions,divisions);
      const a=g.attributes.position,b=g.attributes.normal;
      const core=[w/2-r,h/2-r,d/2-r];
      for(let i=0;i<a.count;i++){
        const f=[a.getX(i),a.getY(i),a.getZ(i)];
        const q=f.map(v=>Math.sign(v)*Math.max(0,(Math.abs(v)*divisions-.5)/n));
        const l=Math.hypot(...q);
        b.setXYZ(i,q[0]/l,q[1]/l,q[2]/l);
        a.setXYZ(i,...f.map((v,j)=>Math.sign(v)*core[j]+r*q[j]/l));
      }
      return g;
    }
    function box(p,w,h,d,r,material,x=0,y=0,z=0,n=2) {
      return mesh(p,shape(['b',w,h,d,r,n].join('/'),()=>rounded(w,h,d,r,n)),material,x,y,z);
    }
    function axis(o,dir){
      if(dir==='x')o.rotation.z=-pi/2;
      if(dir==='z')o.rotation.x=pi/2;
      return o;
    }
    function cyl(p,r,h,material,x=0,y=0,z=0,dir='y',sides=32,bottom=r,open=false) {
      return axis(mesh(p,shape(['c',r,h,sides,bottom,open].join('/'),()=>new T.CylinderGeometry(r,bottom,h,sides,1,open)),material,x,y,z),dir);
    }
    function ring(p,r,t,material,x=0,y=0,z=0,dir='y',sides=40,section=8) {
      const o=mesh(p,shape(['o',r,t,section,sides].join('/'),()=>new T.TorusGeometry(r,t,section,sides)),material,x,y,z);
      if(dir==='x')o.rotation.y=pi/2;
      if(dir==='y')o.rotation.x=-pi/2;
      return o;
    }
    function ball(p,r,material,x=0,y=0,z=0,sides=24){
      return mesh(p,shape('s'+r+'/'+sides,()=>new T.SphereGeometry(r,sides,Math.ceil(sides*.65))),material,x,y,z);
    }
    const lathe=(points,n=52)=>new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),n);
    function turn(p,points,material,x=0,y=0,z=0,n=52){
      return mesh(p,lathe(points,n),material,x,y,z);
    }
    function glass(p,points,opts={},n=64){return studio.wall(p,lathe(points,n),opts)}
    function foot(p,x,z,w,d,a=.56,k='oval',y=.12){
      const o=studio.foot(p,x,z,w,d,a,k,y);o.userData.noPick=true;return o;
    }
    function pad(p,x,z,r) {
      foot(p,x+.06*r,z-.05*r,r*3.65,r*3.6,.27);
      foot(p,x,z,r*3.05,r*3.05,.54,'ring');
      foot(p,x+r*.23,z-r*.18,r*3.2,r*3,.53,'focus');
    }
    function port(x,z,p=root){
      const o=studio.port(p);o.scale.setScalar(1000);o.position.set(x,0,z);return o;
    }
    function screw(p,x,y,z,r=2.7,dir='z',angle=0) {
      const g=group(p,x,y,z);
      if(dir==='y')g.rotation.x=-pi/2;
      if(dir==='x'||dir==='-x')g.rotation.y=(dir==='x'?1:-1)*pi/2;
      if(dir==='-z')g.rotation.y=pi;
      g.rotateZ(.81+angle+Math.sin(x+y*.37+z)*1.3);
      cyl(g,r,.78,m.steel,0,0,.34,'z',16,r*1.12);
      for(const a of [0,pi/2])box(g,r*1.54,r*.25,.16,0,m.hole,0,0,.76).rotation.z=a;
      return g;
    }
    function knob(p,r,h,material,x,y,z,dir='y',n=24) {
      const g=axis(group(p,x,y,z),dir);
      cyl(g,r,h,material,0,h*.5,0,'y',n*2);ring(g,r-.45,.47,material,0,h-.3,0,'y',n*2,5);
      for(let i=0;i<n;i++){
        const a=i*pi*2/n;
        box(g,.95,h*.82,.9,0,material,r*Math.sin(a),h*.49,r*Math.cos(a)).rotation.y=a;
      }
      batch(g);return g;
    }
    function plane(p,w,h,material,x,y,z,face='z'){
      const o=mesh(p,shape('d/'+w+'/'+h,()=>new T.PlaneGeometry(w,h)),material,x,y,z,false);
      if(face==='y')o.rotation.x=-pi/2;
      if(face==='x')o.rotation.y=pi/2;
      if(face==='-x')o.rotation.y=-pi/2;
      if(face==='-z')o.rotation.y=pi;
      return o;
    }
    function label(p,w,h,x,y,z,face,draw,res=6,solid=false){
      const scale=Math.min(res,2048/Math.max(w,h));
      const tex=texture(Math.max(8,Math.ceil(w*scale)),Math.max(8,Math.ceil(h*scale)),(ctx,width,height)=>{
        ctx.scale(width/w,height/h);draw(ctx,w,h);
      });
      const mat=flat(0xffffff,{map:tex,transparent:!solid,depthWrite:solid});
      const o=plane(p,w,h,mat,x,y,z,face);
      if(!solid)o.renderOrder=2;
      return o;
    }
    function text(ctx,s,x,y,size,color='#202a32',weight=600,align='center',family='Arial, sans-serif'){
      ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+family;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y);
    }
    function roundedRect(ctx,x,y,w,h,r){
      ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
      ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
    }
    function world(p,x=0,y=0,z=0){p.updateWorldMatrix(true,false);return p.localToWorld(V(x,y,z)).multiplyScalar(1000)}
    const vec=v=>v.isVector3?v.clone():V(...v);
    function tube(p,points,r,material,n=48,section=10) {
      const path=points.isCurve||points.getPointAt?points:new T.CatmullRomCurve3(points.map(vec),false,'centripetal');
      return mesh(p,new T.TubeGeometry(path,n,r,section,false),material);
    }
    // El manguito y la clavija son parte del aparato. Las primeras y últimas
    // tangentes del cable siguen el eje de salida de esos conectores.
    function wire(material=m.cord,r=1.9,segments=72,base=root){
      const o=mesh(base,new T.BufferGeometry(),material);
      const shading=mesh(base,new T.BufferGeometry(),flat(0xffffff,{
        vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.MultiplyBlending
      }));
      o.userData.live=shading.userData.live=shading.userData.noPick=shading.userData.noFit=true;
      shading.renderOrder=-2;
      class Cord extends T.Curve {
        constructor(points){
          super();this.path=new T.CatmullRomCurve3(points.map(vec),false,'centripetal');
          this.arcLengthDivisions=segments*2;
        }
        getPoint(t,out=V()){
          this.path.getPoint(t,out);
          out.y=Math.max(r+.12,out.y);return out;
        }
      }
      function set(points){
        const path=new Cord(points);
        const g=new T.TubeGeometry(path,segments,r,9,false);
        const positions=[], colors=[], idx=[],p=V();
        for(let i=0;i<=segments;i++){
          path.getPointAt(i/segments,p);const v=g.tangents[i],l=Math.hypot(v.x,v.z)||1;
          const a=.27*Math.exp(-(p.y-r)/8),w=r*(1.9+Math.min(3,p.y/r)*.23);
          for(const j of [-1,0,1]){
            positions.push(p.x+j*w*v.z/l,.15,p.z-j*w*v.x/l);
            const c=1-a*(1-Math.abs(j));colors.push(c,c,c);
          }
          if(i<segments){
            const k=i*3;idx.push(k,k+3,k+1,k+3,k+4,k+1,k+1,k+4,k+2,k+4,k+5,k+2);
          }
        }
        const geom=new T.BufferGeometry();
        geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.setIndex(idx);
        o.geometry.dispose();shading.geometry.dispose();o.geometry=g;shading.geometry=geom;
        redraw(true);
      }
      // Ajusta la reserva de cable sin alargar la funda al desplazar un
      // instrumento. La curva de prueba y la visible usan el mismo suelo.
      function slack(length,make,low=0,high=1){
        let curve;
        for(let i=0;i<11;i++){
          const t=(low+high)*.5;
          curve=make(t);
          const L=new Cord(curve).getLength();
          if(Math.abs(length-L)<.18)break;
          if(L<length)low=t;else high=t;
        }
        set(curve);
      }
      return {o,set,slack,shading,visible:v=>{o.visible=shading.visible=v}};
    }
    function live(o){o.userData.live=true;return o}
    // Fusionar solo piezas rígidas del mismo acabado. Los mandos, indicadores,
    // cables y elementos registrables mantienen su transformación individual.
    function batch(p) {
      const sets=new Map();
      function scan(o){
        if(!o.visible||o.userData.live||o.userData.action||o.userData.noPick)return;
        if(o.isMesh&&!o.isInstancedMesh&&!o.children.length&&o.material.isMeshStandardMaterial&&!o.material.transparent&&!o.material.map){
          const k=[o.material.id,o.castShadow,o.receiveShadow,o.renderOrder].join('/');
          if(!sets.has(k))sets.set(k,[]);sets.get(k).push(o);
        }
        for(const q of o.children)scan(q);
      }
      for(const q of p.children)scan(q);
      p.updateWorldMatrix(true,true);
      const inv=p.matrixWorld.clone().invert();
      for(const all of sets.values()){
        if(all.length<2)continue;
        const first=all[0],xyz=[],normals=[],uv=[],index=[];
        for(const q of all){
          const g=q.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,q.matrixWorld));
          const {position:a,normal:b,uv:d}=g.attributes,offset=xyz.length/3;
          for(let i=0;i<a.count;i++){
            xyz.push(a.getX(i),a.getY(i),a.getZ(i));normals.push(b.getX(i),b.getY(i),b.getZ(i));
            uv.push(d?d.getX(i):0,d?d.getY(i):0);
          }
          if(g.index){for(let i=0;i<g.index.count;i++)index.push(offset+g.index.getX(i))}
          else for(let i=0;i<a.count;i++)index.push(offset+i);
          q.parent.remove(q);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
        geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
        const q=mesh(p,geo,first.material,0,0,0,first.castShadow);q.receiveShadow=first.receiveShadow;q.renderOrder=first.renderOrder;
      }
      return p;
    }
    // Visibilidad hemisférica de las piezas rígidas, calculada fuera del
    // navegador. Un valor por vértice, agrupado por aparato. Independiente
    // de la cámara y compatible con el movimiento del conjunto. Si cambia
    // la malla, se conservan la iluminación dinámica y las sombras de apoyo.
    function ambient(name,...groups){
      if(!renderer)return;
      const sets=groups.map(parent=>{
        const parts=[];
        parent.traverse(o=>{
          if(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent&&
             !o.material.map&&!o.userData.noFilm&&o.geometry.attributes.normal)parts.push(o);
        });
        return {parent,parts};
      });
      const im=new Image();
      const colors=[];
      let size=0,order=0;
      for(const o of sets.flatMap(s=>s.parts)){
        // Atributos compartidos salvo el sombreado local. El material conserva
        // sus referencias para poder variar la luz del filamento y los visores.
        const src=o.geometry,geo=new T.BufferGeometry(),n=src.attributes.position.count;
        geo.index=src.index;
        for(const [k,v] of Object.entries(src.attributes))geo.setAttribute(k,v);
        const color=new T.Uint8BufferAttribute(new Uint8Array(3*n).fill(255),3,true);
        geo.setAttribute('color',color);o.geometry=geo;
        o.material.vertexColors=true;o.material.defaultAttributeValues={color:[1,1,1]};
        colors.push(color);size+=n;order=(order+colors.length*n)%16777216;
      }
      im.onload=()=>{
        const c=document.createElement('canvas'),ctx=c.getContext('2d');
        c.width=im.width;c.height=im.height;
        ctx.drawImage(im,0,0);
        const raw=ctx.getImageData(0,0,c.width,c.height).data;
        const code=i=>raw[i*4]+256*raw[i*4+4]+65536*raw[i*4+8];
        let offset=6;
        if(code(0)!==size||code(3)!==order||size+offset>raw.length/4)return;
        for(const attribute of colors){
          const color=attribute.array;
          for(let j=0;j<color.length;j+=3){
            color[j]=color[j+1]=color[j+2]=raw[4*offset++];
          }
          attribute.needsUpdate=true;
        }
        redraw();
      };
      im.src='lib/meteo/'+name+'-luz.png';
    }
    const pointer=new T.Raycaster(),ndc=new T.Vector2();
    let w=0,h=0,tall=null,animator=null,arrange=null,view='',fly=null,ready=false,focusMap={};
    const current={az:0,el:.45,dist:1.55,tg:V(0,.1,0)};
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const pointers=new Map();
    function bounds(subject) {
      const out=[];
      root.updateMatrixWorld(true);
      function walk(o){
        if(!o.visible||o.userData.noFit)return;
        if(o.isMesh&&o.geometry.attributes.position){
          const g=o.geometry;
          if(!g.boundingBox)g.computeBoundingBox();
          const b=g.boundingBox;
          if(!b.isEmpty()){
            const m=o.matrixWorld;
            if(o.userData.live&&g.type==='TubeGeometry'){
              const a=g.attributes.position;
              for(let i=0;i<a.count;i+=8)out.push(V().fromBufferAttribute(a,i).applyMatrix4(m));
            }else{
              for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])
                out.push(V(x,y,z).applyMatrix4(m));
            }
          }
        }
        for(const child of o.children)walk(child);
      }
      for(const o of [].concat(subject))if(o)walk(o);
      return out;
    }
    function padding() {
      const rect=cv.getBoundingClientRect();
      const p=by('panel').getBoundingClientRect(),r=by('reading').getBoundingClientRect();
      const ctl=by('toolbar').getBoundingClientRect();
      const below=Math.max(0,rect.bottom-r.top)*(r.height?1:0);
      const overlay=p.width&&p.top<rect.bottom-1&&p.left<rect.right-1?rect.bottom-p.top:0;
      const pad=Math.min(w,h)*.022;
      return {left:pad,right:pad,top:Math.min(h*.29,ctl.bottom-rect.top+pad),bottom:Math.min(h*.42,Math.max(below,overlay)+pad),overlay,below};
    }
    function pose(key=''){
      let rule=focusMap[key];
      if(typeof rule==='function')rule=rule(tall);
      const o=rule||{},p=padding();
      const pad={...p,...(o.pad||{})},el=o.el??.48,az=o.az??-.31;
      let pts=o.points?o.points.map(v=>vec(v).multiplyScalar(.001)):bounds(o.obj||root);
      if(!pts.length)pts=[V(-.4,.4,0),V(.4,0,0)];
      const target=studio.fit(pts,az,el,camera.fov,w,h,pad,o.height??.12);
      if(o.margin)target.dist*=o.margin;
      target.dist=Math.max(.075,target.dist);return target;
    }
    function moveTo(goal,now=false) {
      if(now||reduce.matches){fly=null;Object.assign(current,goal);cameraPose()}
      else fly={from:{...current,tg:current.tg.clone()},to:goal,start:performance.now()};
      redraw();
    }
    function focus(key='',instant=false) {
      if(!renderer||!ready||!w||!h)return;
      if(!(key in focusMap))key='';
      view=key;moveTo(pose(key),instant);
    }
    ui.onHome=()=>focus('');
    ui.onView=k=>focus(k);
    function cameraPose(){
      const {az,el,tg,dist}=current;
      // Mejor resolución de profundidad para textos y visores en bancos altos.
      const near=Math.min(config.near||.028,Math.max(.005,dist*.016));
      if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}
      // Al desplazar o ampliar en un borde la cámara no cruza el tablero.
      tg.y=Math.max(tg.y,near-dist*Math.sin(el));
      camera.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(tg);
      camera.lookAt(tg);camera.updateMatrixWorld();
    }
    function resize(){
      if(!ready)return;
      const stage=by('laboratory'),W=stage.clientWidth,H=stage.clientHeight;
      if(W<32||H<32)return;
      const next=W/H<(config.portraitAt||.88);
      const changed=tall!==next;
      w=W;h=H;tall=next;
      resolution?.size(w,h);
      camera.aspect=w/h;camera.updateProjectionMatrix();
      if(changed){arrange?.(tall);shadowDirty=true;view=''}
      if(view!==null)focus(view,true);redraw();
    }
    // Los visores, el rotor y el agua cambian en zonas pequeñas. En una
    // toma fija conservamos el resto del encuadre. Se vuelven a dibujar
    // todas las superficies que tapen la zona, incluidas las dos caras
    // del vidrio. Al mover cámara, sombras o luces se pinta el plano entero.
    const areas=new Set(),p=V(),space=new T.Box3();
    let whole=true;
    function projection(item){
      if(item.isMesh){
        item.updateWorldMatrix(true,false);
        const g=item.geometry;
        if(!g.boundingBox)g.computeBoundingBox();
        space.copy(g.boundingBox).applyMatrix4(item.matrixWorld);
      }else if(item.isObject3D){
        item.updateWorldMatrix(true,true);
        space.setFromObject(item);
        if(space.isEmpty())return null;
      }else{
        space.min.fromArray(item).multiplyScalar(.001);
        space.max.fromArray(item,3).multiplyScalar(.001);
      }
      if(!fringe.intersectsBox(space))return null;
      const {min:a,max:b}=space;
      let l=w,r=0,t=h,u=0;
      for(const x of [a.x,b.x])for(const y of [a.y,b.y])for(const z of [a.z,b.z]){
        p.set(x,y,z).applyMatrix4(camera.matrixWorldInverse);
        if(p.z>=-camera.near)return [0,w,0,h];
        p.applyMatrix4(camera.projectionMatrix);
        const i=(1+p.x)*w*.5,j=(1+p.y)*h*.5;
        l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);u=Math.max(u,j);
      }
      return [l-5,r+5,t-5,u+5];
    }
    const crop=new T.Matrix4(),fringe=new T.Frustum(),skipped=[];
    function renderArea(){
      let l=w,r=0,t=h,u=0;
      function include([x0,x1,y0,y1]){
        l=Math.min(l,x0);r=Math.max(r,x1);t=Math.min(t,y0);u=Math.max(u,y1);
      }
      fringe.setFromProjectionMatrix(crop.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      for(const region of areas){
        const rect=projection(region);if(rect)include(rect);
      }
      if(l>=r||t>=u)return;
      // El vidrio puede desviar un rayo que partía de un píxel vecino.
      // Si se ve afectado, incluir la pared completa en la actualización.
      const fronts=studio.fronts.map(projection).filter(Boolean);
      let changed=true;
      while(changed){
        changed=false;
        for(let i=fronts.length-1;i>=0;i--){
          const [a,b,c,d]=fronts[i];
          if(a>r||b<l||c>u||d<t)continue;
          include(fronts[i]);fronts.splice(i,1);changed=true;
        }
      }
      l=Math.max(0,Math.floor(l));r=Math.min(w,Math.ceil(r));
      t=Math.max(0,Math.floor(t));u=Math.min(h,Math.ceil(u));
      if(l>=r||t>=u)return;
      if((r-l)*(u-t)>w*h*.64){renderer.render(scene,camera);return}
      // Descarta también los objetos que no entran en la franja. No
      // se recorta la matriz de cámara, para obtener los mismos subpíxeles.
      const m=crop.set(w/(r-l),0,0,(w-r-l)/(r-l), 0,h/(u-t),0,(h-u-t)/(u-t), 0,0,1,0, 0,0,0,1);
      fringe.setFromProjectionMatrix(m.multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse));
      root.updateMatrixWorld(true);
      root.traverseVisible(o=>{
        if(o.isMesh&&o.frustumCulled&&!o.children.length&&!fringe.intersectsObject(o)){
          o.visible=false;skipped.push(o);
        }
      });
      renderer.setScissor(l,t,r-l,u-t);
      renderer.setScissorTest(true);
      try{renderer.render(scene,camera)}finally{
        renderer.setScissorTest(false);
        for(const o of skipped)o.visible=true;
        skipped.length=0;
      }
    }
    function redraw(shadow=false,region=null){
      if(shadow||!region||!config.regions)whole=true;
      else if(!whole)areas.add(region);
      dirty=true;if(shadow)shadowDirty=true;
      if(!frame&&ready&&active&&!document.hidden)frame=requestAnimationFrame(loop);
    }
    function loop(ts){
      if(!active||document.hidden){frame=last=0;return}
      const dt=last?Math.max(0,Math.min(.5,(ts-last)/1000)):0;
      last=ts;
      const more=!!animator?.(dt,ts);
      if(fly){
        const {from:a,to:b,start}=fly;
        const f=Math.min(1,Math.max(0,(ts-start)/380)),u=f*f*(3-2*f);
        current.az=a.az+Math.atan2(Math.sin(b.az-a.az),Math.cos(b.az-a.az))*u;
        current.el=a.el+(b.el-a.el)*u;current.dist=a.dist+(b.dist-a.dist)*u;
        current.tg.copy(a.tg).lerp(b.tg,u);whole=dirty=true;
        if(f>=1)fly=null;
      }
      if(renderer&&dirty){
        if(resolution.frame(ts,!!fly))whole=true;
        cameraPose();
        renderer.shadowMap.needsUpdate=shadowDirty;
        if(whole){renderer.render(scene,camera)}else renderArea();
        areas.clear();whole=shadowDirty=dirty=false;
      }
      frame=fly||more?requestAnimationFrame(loop):0;
      if(!frame)last=0;
    }
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){cancelAnimationFrame(frame);frame=last=0}else redraw()
    });
    cv.addEventListener('webglcontextrestored',()=>redraw(true));
    function start(spec={}){
      arrange=spec.layout;focusMap=spec.views||{};animator=spec.tick;
      ready=true;resize();
      const observer=new ResizeObserver(resize);
      for(const id of ['laboratory','toolbar','panel','reading'])observer.observe(by(id));
    }
    function attach(o,id,click,drag,wheel){
      o.userData.action={id,click,drag,wheel};return o;
    }
    const pickList=[];
    function hit(x,y){
      const b=cv.getBoundingClientRect();
      cameraPose();pointer.setFromCamera(ndc.set((x-b.left)*2/w-1,1-(y-b.top)*2/h),camera);
      root.updateMatrixWorld(true);
      pickList.length=0;
      root.traverseVisible(o=>{if(o.isMesh&&!o.userData.noPick)pickList.push(o)});
      for(const item of pointer.intersectObjects(pickList,false)){
        let q=item.object;
        while(q){if(q.userData.action)return q.userData.action;q=q.parent}
        if(!item.object.material.transparent)break;
      }
      return null;
    }
    function pan(dx,dy){
      const r=2*current.dist*Math.tan(camera.fov*rad/2)/h;
      current.tg.addScaledVector(V().setFromMatrixColumn(camera.matrixWorld,0),-dx*r);
      current.tg.addScaledVector(V().setFromMatrixColumn(camera.matrixWorld,1),dy*r);
      current.tg.clampScalar(-1.6,1.6);
    }
    function zoom(factor,x=w/2,y=h/2) {
      resolution?.move(pointers.size>0);
      const d=current.dist;current.dist=Math.min(config.maxDistance||5,Math.max(.065,d*factor));
      const k=1-d/current.dist;pan((x-w/2)*k,(y-h/2)*k);redraw();
    }
    function orbit(dx,dy){
      current.az-=dx*.008;
      current.el=Math.max(config.minElevation??.035,Math.min(pi/2-.012,current.el+dy*.007));
    }
    const multi=()=>{
      const [a,b]=Array.from(pointers.values());
      return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
    };
    let down=null,prev=null,tap=null;
    cv.oncontextmenu=e=>e.preventDefault();
    cv.onpointerdown=e=>{
      cv.setPointerCapture(e.pointerId);cv.focus({preventScroll:true});
      const x=e.clientX,y=e.clientY;
      pointers.set(e.pointerId,{x,y});fly=null;
      if(pointers.size===1){
        const pan=e.button!==0||e.shiftKey;
        down={x,y,px:x,py:y,pan,hit:pan?null:hit(x,y),moved:false};
      }else{down=null;prev=multi()}
    };
    cv.onpointermove=e=>{
      if(!pointers.has(e.pointerId))return;
      const x=e.clientX,y=e.clientY;
      pointers.set(e.pointerId,{x,y});
      if(pointers.size>=2&&prev){
        const b=cv.getBoundingClientRect(),now=multi();
        pan(now.x-prev.x,now.y-prev.y);zoom(prev.d/now.d,now.x-b.left,now.y-b.top);
        prev=now;view=null;return;
      }
      if(!down)return;
      if(!down.moved&&Math.hypot(x-down.x,y-down.y)<4)return;
      const dx=x-down.px,dy=y-down.py;
      resolution?.move(pointers.size>0);
      if(down.hit?.drag)down.hit.drag(dx,dy,e,down);
      else{view=null;if(down.pan)pan(dx,dy);else orbit(dx,dy)}
      down.px=x;down.py=y;down.moved=true;redraw();
    };
    function up(e){
      if(!pointers.has(e.pointerId))return;
      pointers.delete(e.pointerId);prev=null;
      if(!pointers.size)resolution?.stop();
      if(e.type==='pointerup'&&down&&!down.moved&&!down.pan){
        const t=performance.now(),a=down.hit;
        if(tap&&t-tap.t<340&&Math.hypot(down.x-tap.x,down.y-tap.y)<27&&tap.id===a?.id){
          if(!a?.click)focus(a?.id===view?'':a?.id||'');tap=null;
        }else{
          if(a?.click){a.click(e);tap=null}
          else tap={id:a?.id,x:down.x,y:down.y,t};
        }
      }
      down=null;
    }
    cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=up;
    cv.addEventListener('wheel',e=>{
      if(e.ctrlKey||!document.querySelector('dialog[open]')){
        e.preventDefault();
        if(config.wheels&&!e.ctrlKey){
          const q=hit(e.clientX,e.clientY);
          if(q?.wheel&&e.deltaY){q.wheel(e.deltaY<0?1:-1,e);redraw();return}
        }
        fly=null;view=null;
        const b=cv.getBoundingClientRect();
        zoom(Math.exp(Math.min(.45,Math.max(-.45,e.deltaY*(e.deltaMode?.04:.00125)))),e.clientX-b.left,e.clientY-b.top)
      }
    },{passive:false});
    cv.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      const f={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
      if(f||['+','-','=','Home','0'].includes(e.key)){
        e.preventDefault();fly=null;view=null;
        if(f)(e.shiftKey?pan:orbit)(...f);
        else if(e.key==='Home'||e.key==='0')focus('');
        else zoom(e.key==='-'?1.14:.88);redraw()
      }
    };
    // Coordenadas de pantalla útiles al arrastrar un carro o un indicador.
    function project(pos){
      cameraPose();
      const p=vec(pos).multiplyScalar(.001).project(camera),rect=cv.getBoundingClientRect();
      return {x:rect.left+(p.x+1)*w/2,y:rect.top+(1-p.y)*h/2};
    }
    function along(a,b,dx,dy){
      const p=project(a),q=project(b),u=q.x-p.x,v=q.y-p.y;
      return (u*dx+v*dy)/Math.max(1,u*u+v*v);
    }
    return {T,V,pi,rad,m,root,scene,camera,renderer,studio,texture,lin,lamp,hemi,key,fill,bounce,
      group,mesh,mat,flat,finish,box,cyl,ball,ring,turn,lathe,glass,foot,pad,port,screw,knob,
      tube,wire,plane,label,text,roundedRect,world,batch,live,attach,focus,redraw,resize,start,
      project,along,ambient,view:()=>view,tall:()=>tall,pose,moveTo,dim:()=>({w,h}),bounds};
  }
  window.MetBench=bench;
})();
