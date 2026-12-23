/* Puesto de calibración por comparación. Medidas del montaje en mm.
 * La cabeza del circulador se apoya en el marco. Ambas sondas quedan
 * suspendidas en la zona de trabajo, separadas de paredes y calefactor. */
(() => {
  'use strict';
  function waterBath(B,H){
    const W=MetThermal,A=MetInstruments(B);
    const {T,V,pi,rad,m,root,texture,lin,group,mesh,mat,flat,finish,box,cyl,ring,ball,turn,
      foot,screw,knob,wire,plane,label,text,world,batch,live,studio,redraw,attach,tube}=B;
    const frame=finish(0xdce1df),pearl=finish(0xecefe9);
    const shell=finish(0x393e47),teal=finish(0x4c8387,'paint'),dark=finish(0x272d32);
    const blue=finish(0x455b82),grip=finish(0x515b67,'rubber');
    const ink='#293742',pale='#edf4f6';
    const bath=group(),stand=group(),head=group(),meter=group();
    const cord=wire(m.cord,3.55,72),mains=wire(m.cord,2.85,64),signal=wire(m.cord,1.97,110);
    const sx=-13,sz=91,px=43,pz=63,postX=-174,postZ=66;
    const heatLight=flat(0x5a2020);
    // Contorno de esquinas tangentes. Las secciones externas, el fondo,
    // el reborde de llenado y el volumen de agua comparten la misma forma.
    function vessel(rows,n=8){
      const xyz=[],uv=[],index=[],count=4*(n+1);
      for(const [j,[w,d,r,y]] of rows.entries()){
        for(let k=0;k<4;k++){
          const x=(k<2?1:-1)*(w/2-r),z=(k===0||k===3?1:-1)*(d/2-r);
          for(let i=0;i<=n;i++){
            const a=(k+i/n)*pi/2;
            xyz.push(x+r*Math.sin(a),y,z+r*Math.cos(a));
            uv.push((k+i/n)*.25,j/rows.length);
            const t=k*(n+1)+i,h=j*count+t,u=j*count+(t+1)%count;
            if(j)index.push(h-count,u-count,h,u-count,u,h);
          }
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(index);g.computeVertexNormals();
      return g;
    }
    function edge(parent,w,d,r,y,t,material){
      const curve=[];
      for(let k=0;k<4;k++){
        const x=(k<2?1:-1)*(w/2-r),z=(k===0||k===3?1:-1)*(d/2-r);
        for(let i=0;i<=9;i++){
          const a=(k+i/9)*pi/2;curve.push(V(x+r*Math.sin(a),y,z+r*Math.cos(a)));
        }
        const end=curve.at(-1),line=k%2?w-2*r:d-2*r;
        const direction=k%2?V(k===1?-1:1,0,0):V(0,0,k===0?-1:1);
        curve.push(end.clone().addScaledVector(direction,line*.16),end.clone().addScaledVector(direction,line*.84));
      }
      return tube(parent,new T.CatmullRomCurve3(curve,true),t,material,124,5);
    }
    // La pared y la lámina de agua pueden mostrar vistas distintas de un
    // mismo elemento sumergido. La posición aparente se calcula con Snell
    // para cada superficie. No cambia la geometría física ni la inmersión.
    const level={value:.130};
    function optics(...objects){
      if(!B.renderer)return;
      const {capabilities,extensions,software}=B.renderer;
      if(!software&&(capabilities.maxVaryings<11||(!capabilities.isWebGL2&&!extensions.get('ANGLE_instanced_arrays'))))return;
      const common=`
        uniform float waterHeight;
        uniform vec3 bathEye;
        varying vec3 underwater,apparent;
        varying float viewFace;
        vec4 boundary(float i) {
          if(i>2.5)return vec4(0.,1.,0.,waterHeight);
          vec3 n=i<1.5?vec3(sign(bathEye.x),-.050,0.):vec3(0.,-.050,sign(bathEye.z));
          return vec4(n,i<1.5?.0721:.12805)/length(n);
        }
        bool inWater(vec3 v) {
          vec2 b=vec2(.0721,.12805)+.05*v.y;
          vec2 d=max(abs(v.xz)-b+.022,vec2(0.));
          return v.y<waterHeight&&v.y>.009&&dot(d,d)<.022*.022;
        }`;
      const vertex=common+`
        attribute float faceIndex;
        varying vec2 cornerClip;
        vec3 virtualPoint(vec3 v,vec4 wall){
          vec3 n=wall.xyz;
          float air=dot(bathEye,n)-wall.w;
          float deep=wall.w-dot(v,n);
          vec3 u=bathEye-v-n*(air+deep);
          float chordSq=dot(u,u);
          // tan(θagua)/tan(θaire), con n = 1,333 para la luz visible.
          // Método de Halley para q - z / √(n²z²+(n²-1)c²) = 0.
          // La sustitución directa se estanca al mirar a ras del agua.
          // Prolongar la tangente en los vértices por encima del baño.
          float q=.75,k=.77778*chordSq,d=max(0.,deep);
          for(int i=0;i<7;i++){
            float z=max(.000001,air)+q*d;
            float inv=inversesqrt(1.77778*z*z+k),u=z*inv;
            float e=q-u,g=d*k*inv*inv*inv,t=1.-g;
            q=clamp(q-e*t/max(1.e-10,t*t-2.66667*e*g*d*u*inv),0.,.75);
            if((i==1&&air>.35*d)||(i==2&&air>.025*d)||(i==4&&air>.00065*d))break;
          }
          return (v+n*deep)-n*(q*deep);
        }
        // El arco de la esquina actúa como una lente cilíndrica. Se busca
        // la tangente cuyo rayo sale por el propio arco de radio 22 mm.
        float tangency(vec3 v,float angle){
          vec2 b=normalize(vec2(angle,1.-angle));
          vec2 dir=sign(bathEye.xz);
          vec2 center=vec2(.0501,.10605);
          vec3 n=vec3(dir.x*b.x,-.05*(b.x+b.y),dir.y*b.y);
          vec4 wall=vec4(n,.022+dot(b,center))/length(n);
          apparent=virtualPoint(v,wall);
          float air=dot(bathEye,wall.xyz)-wall.w;
          float t=air/max(.000001,dot(bathEye-apparent,wall.xyz));
          vec3 p=mix(bathEye,apparent,t);
          cornerClip.y=p.y;
          return dot(p.xz*dir-center-.05*p.y,vec2(b.y,-b.x));
        }
        void waterImage(vec3 v){
          viewFace=faceIndex;
          underwater=v;
          apparent=v;
          cornerClip=vec2(1.);
          if(faceIndex<.5)return;
          if(faceIndex>4.5)v.y=.018-v.y;
          if(abs(faceIndex-4.)>.5&&faceIndex<6.5){
            // A incidencia rasante hay reflexión interna en el fondo.
            bool reflected=faceIndex>4.5;
            vec4 wall=boundary(reflected?faceIndex-4.:faceIndex);
            if(dot(bathEye,wall.xyz)<=wall.w){gl_Position=vec4(0.,0.,2.,1.);return;}
            apparent=virtualPoint(v,wall);
          }else{
            vec2 eye=abs(bathEye.xz)-.05*bathEye.y;
            if(eye.x<=.0721||eye.y<=.12805){gl_Position=vec4(0.,0.,2.,1.);return;}
            float left=0.,right=1.;
            float a=tangency(v,left),b=tangency(v,right);
            cornerClip.x=min(-a,b);
            if(cornerClip.x<0.){
              tangency(v,a>0.?0.:1.);
            }else{
              for(int i=0;i<5;i++){
                float halfWay=.5*(left+right);
                float e=tangency(v,halfWay);
                if(e>0.){right=halfWay;b=e;}else{left=halfWay;a=e;}
              }
              tangency(v,mix(left,right,-a/max(.000001,b-a)));
            }
          }
          gl_Position=projectionMatrix*viewMatrix*vec4(apparent,1.);
        }`;
      const fragment=common+`
        varying vec2 cornerClip;
        void checkImage(){
          bool wet=inWater(underwater)&&!inWater(bathEye);
          if(viewFace<.5){if(wet)discard;return;}
          if(!wet)discard;
          if(abs(viewFace-4.)<.5||viewFace>6.5){
            if(cornerClip.x<-.0002||cornerClip.y>waterHeight||cornerClip.y<.009)discard;
            return;
          }
          vec4 wall=boundary(viewFace>4.5?viewFace-4.:viewFace);
          float t=(wall.w-dot(bathEye,wall.xyz))/dot(apparent-bathEye,wall.xyz);
          vec3 p=mix(bathEye,apparent,t);
          if(!inWater(p-.00002*wall.xyz))discard;
        }`;
      const reflectCoil=`
        // El acero de la espira recoge la sombra de las vueltas contiguas.
        if(underwater.y<.06){
          vec3 w=vec3(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix);
          vec2 r=normalize(underwater.xz+vec2(0.,.074));
          float mask=abs(dot(w.xz,r))/max(.001,abs(w.y));
          outgoingLight*=.22+.78*smoothstep(.33,.56,mask);
          outgoingLight*=mix(.32,1.,smoothstep(-.86,-.38,dot(w.xz,r)));
        }
        `;
      const cache=new Map();
      function opticalMaterial(material){
        if(cache.has(material))return cache.get(material);
        const mat=material.clone();
        if(mat.isMeshStandardMaterial)mat.side=T.DoubleSide;
        if(material.uniforms)mat.uniforms=material.uniforms;
        mat.defaultAttributeValues=material.defaultAttributeValues;
        mat.onBeforeCompile=shader=>{
          if(mat.isMeshStandardMaterial){
            shader.fragmentShader=shader.fragmentShader
              .replace('void main() {','void main() {\nif((viewFace>3.5&&viewFace<6.5)==gl_FrontFacing)discard;')
              .replace('gl_FragColor = vec4( outgoingLight,',(material===m.chrome?reflectCoil:'')+'gl_FragColor = vec4( outgoingLight,')
              .replace('#include <encodings_fragment>','#include <encodings_fragment>\nif(viewFace>4.5)gl_FragColor.rgb=mix(vec3(.54,.62,.65),gl_FragColor.rgb,.64);');
            shader.vertexShader=shader.vertexShader.replace('vViewPosition = - mvPosition.xyz;',`
              vViewPosition = - mvPosition.xyz;
              if(faceIndex>3.5&&faceIndex<6.5)vNormal=-vNormal;
              if(faceIndex>.5&&abs(faceIndex-4.)>.5&&faceIndex<6.5){
                bool reflected=faceIndex>4.5;
                vec3 n=boundary(reflected?faceIndex-4.:faceIndex).xyz;
                vec3 ray=refract(normalize(apparent-cameraPosition),n,.75);
                if(reflected)ray.y=-ray.y;
                vViewPosition=-mat3(viewMatrix)*ray*length(mvPosition.xyz);
              }`);
          }
          const project='#include <project_vertex>';
          shader.uniforms.waterHeight=level;
          // r128 no carga cameraPosition en las tintas sin iluminación.
          // Todas las marcas y el vidrio comparten el mismo ojo óptico.
          shader.uniforms.bathEye={value:B.camera.position};
          if(shader.vertexShader.includes(project)){
            shader.vertexShader=vertex+'\n'+shader.vertexShader.replace(project,project+'\nwaterImage((modelMatrix*vec4(transformed,1.)).xyz);');
          }else{
            shader.vertexShader=vertex+'\n'+shader.vertexShader.replace('gl_Position=projectionMatrix*viewMatrix*p;', 'gl_Position=projectionMatrix*viewMatrix*p; waterImage(p.xyz);');
          }
          shader.fragmentShader=fragment+'\n'+shader.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/, 'void main(){checkImage();');
        };
        mat.customProgramCacheKey=()=>material===m.chrome?'snellCoil':'snell';
        cache.set(material,mat);return mat;
      }
      const faces=new T.InstancedBufferAttribute(new Float32Array([0,1,2,3,4,5,6,7]),1);
      const box=new T.Box3();
      for(const parent of objects){
        parent.updateWorldMatrix(true,true);
        parent.traverse(o=>{
          if(!o.isMesh||o===thermo.cap||o.isInstancedMesh||o.userData.noPick)return;
          const source=o.geometry;
          if(!source.boundingBox)source.computeBoundingBox();
          box.copy(source.boundingBox).applyMatrix4(o.matrixWorld);
          if(box.min.y>(parent===head?.16:.137))return;
          const geo=new T.InstancedBufferGeometry();
          geo.index=source.index;geo.instanceCount=1;
          const copies=o.material.isMeshStandardMaterial?(parent===rotor?8:7):5;
          for(const [name,attr] of Object.entries(source.attributes))geo.setAttribute(name,attr);
          // El motor ligero y la previsualización al girar necesitan el
          // nivel en tiempo real y la misma geometría que la vista WebGL.
          o.userData.bathImage={level,copies,coil:o.material===m.chrome,side:o.material.side};
          o.geometry=geo;
          if(!software){
            geo.setAttribute('faceIndex',faces);
            o.material=opticalMaterial(o.material);
          }
          // Las imágenes virtuales no proyectan sombras. La única copia
          // que necesita el mapa de la luz es la del objeto real.
          o.onBeforeRender=(renderer,scene,camera)=>{
            geo.instanceCount=camera.isOrthographicCamera?1:copies;
          };
          o.onAfterRender=()=>{geo.instanceCount=1};
          if(parent===head)o.frustumCulled=false;
          else{
            const volume=new T.Box3(V(-.08,.007,-.137),V(.08,.137,.137));
            volume.union(box).applyMatrix4(o.matrixWorld.clone().invert());
            geo.boundingSphere=volume.getBoundingSphere(new T.Sphere());
          }
        });
      }
    }
    function tank(){
      const g=group(bath);
      foot(g,4,-3,236,415,.34,'box');
      foot(g,6,-3,232,402,.38,'focus');
      foot(g,3,-4,210,355,.29,'ring');
      const acetal=mat(0x757c7c,.35,.08);
      for(const x of [-55,55])for(const z of [-108,108]){
        foot(g,x,z,41,38,.68);
        cyl(g,8.2,4,acetal,x,2,z,'y',24,7.2);
        cyl(g,8.4,1,m.rubber,x,.53,z);
        ring(g,7.5,.72,m.zinc,x,3.6,z);
      }
      const clear=vessel([[.1,.1,.036,4],[119,226,14,4],[133,240,16,4.2],[143,250,20,5.6],
        [150,257,22,9],[153,260,23,14],[154,261,23,18],[167.5,280,28,149],[168,281,28,156],
        [169,282,29,157.5],[171,284,30,158]]);
      const panel=studio.wall(g,clear,{ro:10,wallMM:6.4,a0:.065,a1:.61,spec:1.04,pw:2.43,color:0xbee0e7});
      // Policarbonato transparente. La pared frontal y las aristas pulidas
      // reflejan el laboratorio incluso cuando el agua está en reposo.
      const surface=panel.children[1].material;
      surface.uniforms.waterHeight=level;
      surface.fragmentShader=surface.fragmentShader
        .replace('uniform vec4 film;', 'uniform float waterHeight;uniform vec4 film;')
        .replace('0.679','0.631')
        .replace('vec3 D = refract',`
          float side=smoothstep(.72,.93,length(N.xz));
          float edgeFade=side*smoothstep(.01,.55,2.*abs(N.x*N.z));
          float wet=1.-smoothstep(waterHeight-.001,waterHeight+.0008,wp.y);
          float seam=side*(1.-smoothstep(.0,.00115,abs(waterHeight-wp.y)));
          float shade=1.-smoothstep(.008,.015,wp.y);
          float strength=(.095+.31*edgeFade+.18*shade)*wet;
          vec3 shine2=room(reflect(-V,normalize(N+.054*vec3(N.z,0.,-N.x))));
          float glare=dot(shine2,vec3(.18,.65,.17));
          float k2=clamp(strength*(.38+glare*.58)+.59*seam,0.,.68);
          vec3 tint=vec3(.69,.85,.89);
          c=mix(c,min(vec3(1.),tint*(.27+.79*shine2)),k2/max(.001,k2+f));
          f+=k2*(1.-f);
          vec3 D = refract`);
      const edgeMat=studio.glass({color:0x9bc1c7,a0:.42,a1:.62,spec:1.12});
      const rim=edge(g,148,255,21,9,1.8,edgeMat);rim.renderOrder=12;
      edge(g,137,244,20,5.08,.86,edgeMat).renderOrder=12;
      // Interior útil de la cuba. Las aristas del agua se mantienen dentro
      // del policarbonato. El nivel sube con la dilatación del agua.
      const liquid=group(g,0,9,0);
      const side=vessel([[1,1,.4,0],[127,234,16,0],[139,247,18,2],[145,252,19,6],[146,253,19,11],
        [157.2,269,23,119.7],[157.35,269.15,23,121],[157.35,269.15,23,121.8]]);
      studio.wall(liquid,side,{color:0x739ab0,ro:4,a0:.064,a1:.38,pw:2.55,spec:.48});
      const top=vessel([[157.42,269.22,23,121.8],[156.2,268,22,121.34],[153.5,265.3,21,121.02],
        [151,262.8,20,121],[.1,.1,.04,121]]);
      const water=studio.glass({side:T.DoubleSide,color:0x80a7af,a0:.087,a1:.63,spec:.96});
      const tick={value:0},drive={value:0};
      Object.assign(water.uniforms,{tick,drive});
      water.fragmentShader=water.fragmentShader
        .replace('uniform vec4 film;', 'uniform float tick,drive;uniform vec4 film;')
        .replace('if(dot(V,N)<0.) N=-N;',[
          'vec2 u=wp.xz*1000.;',
          'vec2 w=normalize(u+vec2(13.,52.));',
          'float d=length(u+vec2(13.,52.));',
          'vec2 wave=vec2(sin(u.x*.11+u.y*.16-tick*1.41),cos(u.y*.21-tick*3.1));',
          'vec2 ripple=wave*.015+.056*w*cos(d*.41-tick*4.2)/(1.+.013*d);',
          'N=normalize(N+drive*vec3(ripple.x,0.,ripple.y));',
          'if(dot(V,N)<0.) N=-N;'
        ].join('\n'));
      mesh(liquid,top,water,0,0,0,false).renderOrder=7;
      const seam=studio.glass({a0:.48,a1:.36,color:0x668d99,spec:1.1});
      edge(liquid,157,269,22.9,121.27,.68,seam).renderOrder=8;
      const rings=[];
      for(const [x,z,r] of [[sx,sz,3.08],[px,pz,3.1],[-1,-78,14.4],[-44,-74,3.35],[44,-74,3.35],[30,-46,3.85]]){
        const o=ring(liquid,r+.45,.62,seam,x,121.25,z,'y',28,6);
        o.renderOrder=8;rings.push(o);
      }
      for(const z of [-1,1]){
        const marks=label(g,30,44,36,117,z*136.5,z===1?'z':'-z',(c,w,h)=>{
          for(let i=0;i<8;i++){
            const y=3+i*5;
            c.fillStyle='#414e54';c.fillRect(1,y,i%2?6:11,.36);
            if(i===0||i===7)text(c,i?'MIN':'MAX',14,y,3,'#33414b',650,'left');
          }
        },10);
        marks.rotation.x=-z*.071;
        marks.renderOrder=13;
      }
      // Marco, junta y asideros laterales. El cajetín superior se sujeta
      // al travesaño trasero, sin cerrar la boca de trabajo.
      const trim=vessel([[169.5,283,29,150],[182,298,30,151],[210,347,34,152],[220,364,31,154],
        [226,371,30,158],[226,371,30,164],[222,365,31,168],[212,350,34,170],[180,303,30,170],
        [168,289,28,168],[163,282,27,165],[161,279,26,160],[161,279,26,153],[161,279,26,150],
        [169.5,283,29,150]]);
      mesh(g,trim,frame);
      edge(g,162,280,27,162,1.3,m.steel);
      for(const side of [-1,1]){
        box(g,9,14,244,3,grip,111*side,158,0);
        box(g,2,7,228,1,m.black,115*side,157,0);
        for(const y of [155,158,161])box(g,1.8,.7,214,.32,shell,116*side,y,0);
        for(const z of [-110,110])screw(g,115.5*side,158,z,2.1,side>0?'x':'-x');
        for(const z of [-114,114])screw(g,93*side,169.91,z,2.4,'y');
      }
      label(g,78,11,-4,170.12,159,'y',(c,w,h)=>{
        text(c,'5 L    /    PC    ·    100 °C',w*.5,h*.49,4.2,'#556673',640);
      },8);
      box(g,102,12,25,3,shell,0,172,-158);
      box(g,51,29,21,4,dark,0,179,-169);
      box(g,37,28,13,3,m.black,0,161,-184);
      for(const x of [-39,39])screw(g,x,174,-153,3,'y');
      batch(g);
      return {liquid,tick,drive};
    }
    const pool=tank();
    function pump(){
      const g=group(bath);
      // La resistencia es un tubo continuo con dos extremos verticales.
      // Las espiras se mantienen bajo el nivel mínimo de llenado.
      const coil=[],n=4.5;
      for(let j=0;j<=180;j++){
        const a=j/180*2*pi*n;
        coil.push([34*Math.cos(a),57-j/180*32,-74+34*Math.sin(a)]);
      }
      tube(g,[[44,194,-74],[44,85,-74],[44,67,-74],[42,60,-78],[38,57,-79],...coil,
        [-39,25,-79],[-43,28,-79],[-44,39,-74],[-44,70,-74],[-44,194,-74]],3.06,m.chrome,246,10);
      for(const x of [-44,44]){
        cyl(g,4.7,27,m.alloy,x,173,-74);
        cyl(g,7.5,10,m.steel,x,178,-74,'y',6);
      }
      const p=group(g,-1,0,-78);
      cyl(p,14.4,109,shell,0,133,0);
      cyl(p,19.5,12,dark,0,92,0);
      cyl(p,23,11,shell,0,82,0);
      cyl(p,29,9,dark,0,73,0);
      ring(p,26,2,m.black,0,78,0);
      cyl(p,20,7,m.hole,0,65,0);
      for(let i=0;i<13;i++){
        const a=i/13*2*pi;
        box(p,3.8,13,7.4,1,m.black,25*Math.cos(a),69,25*Math.sin(a),1).rotation.y=-a;
      }
      cyl(p,8.5,12,dark,-8,74,26,'z');
      cyl(p,7.4,12,m.black,-8,74,35,'z');
      cyl(p,5.6,1,m.hole,-8,74,41,'z');
      cyl(p,17,14,dark,0,178,0);
      for(const x of [-14,14])box(p,3.2,68,6,1.1,m.black,x,135,0);
      cyl(g,3.8,119,m.steel,30,123,-46);
      ball(g,3.8,m.steel,30,63.5,-46);
      cyl(g,7,9,m.zinc,30,174,-46);
      box(g,118,17,126,6,m.black,0,182,-96);
      box(g,110,14,62,4,shell,0,188,-127);
      return batch(g);
    }
    const rotor=pump();
    function screen(p,w,h,x,y,z,kind){
      const textureMap=texture(Math.round(w*10),Math.round(h*10),()=>{});
      const obj=plane(p,w,h,flat(0xffffff,{map:textureMap}),x,y,z);
      const c=textureMap.image.getContext('2d'),ref=kind==='ref';
      let before='';
      function write(value,tag='',unit='°C'){
        if(before===value+tag+unit)return;before=value+tag+unit;
        c.save();c.scale(10,10);
        const grad=c.createLinearGradient(w,0,w*.35,h);
        grad.addColorStop(0,ref?'#021024':'#091015');
        grad.addColorStop(.59,ref?'#041528':'#0e1618');
        grad.addColorStop(.735,ref?'#0c273d':'#1c2528');
        grad.addColorStop(1,ref?'#06172c':'#13191f');
        c.fillStyle=grad;c.fillRect(0,0,w,h);
        const col=ref?'#88d7ff':'#def9ff';
        c.shadowBlur=10;c.shadowColor=ref?'#38b9ff':'#bcf9ff';
        const d=ref?Math.max(5,String(value).replace('.','').length):(String(value).length>=5?4:3);
        A.digits(c,value,ref?25:10,4,w-(ref?37:19),h-8,d,col,'#00000000');
        if(value&&unit)text(c,unit,w-5.3,6.7,4.25,col,650);
        if(tag)text(c,tag,ref?12:5.7,h/2,ref?4.2:3.1,col,650);
        c.shadowBlur=0;
        const shine=c.createLinearGradient(0,0,0,h);
        shine.addColorStop(0,'#0007');shine.addColorStop(.15,'#0000');shine.addColorStop(.96,'#ffffff0a');shine.addColorStop(1,'#0005');
        c.fillStyle=shine;c.fillRect(0,0,w,h);
        c.restore();textureMap.needsUpdate=true;redraw(false,obj);
      }
      return {obj,write};
    }
    function vents(g,x,y,z,n,vertical=1){
      for(let i=0;i<n;i++)
        box(g,2.5,vertical*11.2,1.1,.55,m.hole,x+(i-(n-1)/2)*5.8,y,z,1);
    }
    function heater(){
      const g=group(bath,0,193,-18);
      g.rotation.x=-4.5*rad;
      box(g,129,182,156,11,shell,0,91,-78,4);
      box(g,131,181,41,10,frame,0,91,-16,4);
      box(g,132,180.7,126,9.5,pearl,0,92,-86,4);
      for(const x of [-1,1]){
        box(g,1.9,165,118,.93,shell,65.6*x,87,-97,2);
        box(g,1.2,148,94,.6,dark,66.4*x,87,-100);
      }
      box(g,105,154,3.6,1.6,m.grey,0,91,4.7);
      box(g,103.8,152.6,3,1.4,frame,0,91,5.9);
      box(g,82,113,2.5,1.2,shell,0,88,7.35);
      box(g,70,26,1.5,.75,m.black,0,124.5,8.8);
      const read=screen(g,66,23,0,124.5,9.65,'bath');
      attach(read.obj,'thermo',H.targetView);
      const sw=group(g,55,167,-6);
      box(sw,14,18,18,4,m.dark,0,0,0);
      const cap=box(sw,11.8,15.2,17.4,3.1,m.red,0,.7,1.8);
      attach(cap,'thermo',H.toggle);
      label(g,85,14,-4,154,7.5,'z',(c,w,h)=>{
        text(c,'CIRCULATOR',3,6,6,'#435364',750,'left');
        text(c,'5 L',w-1.6,6.4,5,'#615f5a',650,'right');
      });
      label(g,77,12,0,103.7,8.67,'z',(c,w,h)=>{
        text(c,'HEAT',13,5.5,3.2,pale,600,'left');
        text(c,'SET',68,5.5,3.2,pale,600,'right');
      });
      cyl(g,2.03,1.5,heatLight,-30,104,8.7,'z');
      ring(g,2.3,.46,m.black,-30,104,9.2,'z');
      ring(g,20.5,.48,m.grey,0,74,8.9,'z');
      for(const [x,y,msg,act] of [[-11,82,'−',()=>H.adjust(-1)],[11,82,'+',()=>H.adjust(1)],[0,65,'OK',H.run]]){
        const b=group(g,x,y,9);
        cyl(b,9.4,1.1,m.hole,0,0,0,'z');
        cyl(b,8.8,2,frame,0,0,1.1,'z');
        label(b,13,12,0,0,2.16,'z',(c,w,h)=>text(c,msg,w*.5,h*.51,msg.length>1?4.8:9,ink,740));
        attach(b,'thermo',act,null,H.adjust);
      }
      label(g,68,12,0,42,8.74,'z',(c,w,h)=>text(c,'WATER  ·  2 kW',w/2,h/2,4.1,pale));
      const rear=group(g,0,0,-156);
      rear.rotation.y=pi;
      for(const y of [22,90,159])vents(rear,0,y,.27,16);
      for(const x of [-50,50])for(const y of [31,150])screw(rear,x,y,0,3.4,'z');
      label(rear,76,15,0,137,.14,'z',(c,w,h)=>{
        c.fillStyle='#b8bdbc';c.fillRect(0,0,w,h);
        text(c,'230 V ~ 50 / 60 Hz',w/2,h/2,5.5);
      },6,true);
      box(rear,25,30,5,2,dark,-28,59,1.3);
      box(rear,20,24,3,1.5,m.rubber,-28,59,3.4);
      for(const x of [4,28]){
        box(rear,15,18,5,1.8,m.black,x,59,1.6);
        box(rear,12,13,2,1,m.hole,x,59,4.4);
        screw(rear,x,59,5.4,3,'z');
      }
      box(rear,20,13,4,1,m.alloy,28,112,1.5);
      box(rear,16,9,2,1,m.hole,28,112,3.6);
      cyl(rear,9,10,dark,-33,112,3.8,'z');
      knob(rear,7,5,m.zinc,-33,112,8.48,'z');
      box(rear,18,20,31,3,m.cord,-28,59,19);
      cyl(rear,6,27,m.cord,-28,59,44,'z',24,7);
      for(let i=0;i<6;i++)ring(rear,6.2-i*.13,.68,m.rubber,-28,59,38+3.4*i,'z',20,5);
      batch(g);
      attach(g,'thermo');
      return {read,cap,wire:d=>world(rear,-28,59,56+d)};
    }
    const control=heater();
    function tripod(){
      const g=group(stand,postX,0,postZ);
      foot(g,2,2,139,250,.37,'box');
      for(const x of [-35,35])for(const z of [-75,75]){
        cyl(g,8,7,m.rubber,x,3.5,z);
        foot(g,x,z,31,34,.81);
      }
      box(g,100,18,184,6,teal,0,15,0,4);
      box(g,98,8,181,4,teal,0,21,0,3);
      box(g,81,1.3,163,.58,grip,0,7,0);
      cyl(g,20,7,m.zinc,0,27,0,'y',6);
      cyl(g,15,9,m.alloy,0,32,0);
      ring(g,9.1,1.5,m.steel,0,36.1,0);
      cyl(g,6,387,m.steel,0,229.5,0);
      cyl(g,6.35,4,shell,0,423,0);
      for(const z of [-68,68])for(const x of [-31,31])screw(g,x,25,z,2.7,'y');
      label(g,62,18,0,25.15,54,'y',(c,w,h)=>{
        text(c,'LABORATORIO',w/2,4.7,3.35,'#d9e6e5',650);
        text(c,'Ø 12  ·  400 mm',w/2,12.1,3.8,'#d9e6e5');
      });
      batch(g);
    }
    tripod();
    const scaleInk='#151717';
    function dial(){
      const g=group(head,sx,0,sz);
      const red=mat(0xc31115,.22,.02,{emissive:lin(0x720505),emissiveIntensity:.49});
      const shape=[[.05,.05],[1.45,.64],[2.37,1.4],[2.66,2.9],[2.68,15.2],[2.81,17.1],[2.96,19.5],
        [3,20],...[35,50,65,76,88,102,120,160,210,290].map(y=>[3,y]),[2.84,292],[2.15,293.1],[1.05,293.8],[.04,294.5]];
      // Esmalte blanco tras el capilar y trazos sobre la superficie de
      // vidrio. La escala llega hasta 110 °C y deja libre la zona de pinza.
      const wall=B.glass(g,shape,{ro:1,a0:.035,a1:.63,spec:.79,pw:2.48,color:0xe4f6fb},48);
      const bulb=turn(g,[[.01,1.1],[1.2,1.56],[2,2.3],[2.24,3.6],[2.23,14],[1.9,15.4],[.59,16.3],[W.apparentRadius,17.45],[W.bore,17.6]],red,0,0,0,32);
      const column=MetStem.stem(B,g,wall,red,{radius:3,bore:W.bore,index:W.glassIndex,neck:17.42,first:20,end:289,sections:14});
      const mark=flat(0x84261d,{transparent:true,depthWrite:false});
      cyl(g,3.018,.49,mark,0,W.mark,0,'y',48,3.018,true).renderOrder=3;
      MetStem.print(B,g,3.022,16,82,2.28,(c,w,h)=>{
        text(c,'76',w*.5+1.78,h*.42,1.96,'#6b2019',700);
        text(c,'mm',w*.5+1.78,h*.58,1.43,'#6b2019',650);
      },36);
      MetStem.print(B,g,3.027,191,185,2.84,(c,w,h)=>{
        for(let i=-10;i<=110;i++){
          const y=185+h*.5-W.position(i),big=i%10===0,mid=i%5===0;
          const thickness=big?.19:mid?.17:.135;
          c.fillStyle=scaleInk;
          c.fillRect(w*.5-(big?3.75:mid?3.12:2.28),y-thickness*.5,(big?3.32:mid?2.69:1.85),thickness);
          if(big)text(c,String(i),w*.5+2.01,y,i>=100?1.64:1.89,scaleInk,660);
          else if(mid)c.fillRect(w*.5+.52,y-.087,1.58,.174);
        }
        text(c,'°C',w*.5,.92,1.66,scaleInk,700);
      },25);
      ring(g,3.05,.75,studio.glass({color:0xb8cdda,a0:.58}),0,296,0,'z',28,8).renderOrder=2;
      // Soporte deslizante. El vástago y la pinza se trasladan como una
      // única pieza a lo largo de la varilla, sin alterar la altura del pie.
      const holder=group(head,0,288,0);
      const boss=group(holder,postX,0,postZ);
      box(boss,25,29,25,4,grip,0,0,0);
      for(const y of [-14.6,14.6]){
        ring(boss,7.1,1,m.zinc,0,y,0);
        ring(boss,6.2,.3,m.hole,0,y+.34,0);
      }
      cyl(boss,3.8,14,m.steel,0,0,18,'z');
      knob(boss,8.4,9,dark,0,0,23,'z',14);
      box(boss,19,24,20,3,m.zinc,18,0,0);
      cyl(boss,3.2,15,m.steel,19,15,0);
      knob(boss,7.8,9,dark,19,21,0,'y',14);
      cyl(holder,4.2,sx-postX-20,m.steel,(postX+20+sx)*.5,0,postZ,'x');
      const clamp=group(holder,sx,0,sz);
      box(clamp,23,12,10,2,m.zinc,0,0,-22.3);
      for(const i of [-1,1]){
        box(clamp,5.3,11,30,1.7,m.steel,7.46*i,0,-8);
        box(clamp,2.13,10,9,1.02,m.rubber,3.975*i,0,0);
      }
      cyl(clamp,2.6,30,m.steel,4,0,-12,'x');
      knob(clamp,5.8,10,grip,17,0,-12,'x',13);
      batch(head);
      let offset=0;
      function drag(dx,dy,_,down){
        if(!down.dist)offset=0;
        down.dist=true;
        const a=world(g),b=world(g,0,100,0);
        offset-=100*B.along(a,b,dx,dy);
        const delta=Math.trunc(offset);
        if(delta){offset-=delta;H.move(delta)}
      }
      attach(head,'scale',H.read,drag,H.move);
      return {g,...column,bulb,holder};
    }
    head.position.y=54;
    const thermo=dial();
    function reference(){
      const g=group(bath,px,0,pz);
      // Sonda de inmersión con transición roscada a cable de cuatro hilos.
      const tip=live(group(g));
      cyl(tip,3.12,245,m.steel,0,179.6,0);
      ball(tip,3.12,m.steel,0,57.1,0,18);
      for(const y of [65,78])cyl(tip,3.19,.47,m.zinc,0,y,0);
      cyl(g,3.19,.47,m.zinc,0,290,0);
      batch(tip);
      turn(g,[[3,292],[5.3,293],[6.6,295],[6.6,300],[5.6,301],[5.6,307],
        [7.6,308],[7.7,312],[7.2,315],[7.15,336],[7.7,337],[7.65,344],[6,345],[4.92,347],[4.9,352]],m.alloy);
      for(let j=0;j<7;j++)ring(g,7.68,.33,m.chrome,0,337+j,0,'y',32,5);
      cyl(g,6.1,6,shell,0,304,0);
      cyl(g,7.22,18,m.steel,0,325,0);
      label(g,9.1,10,0,325,7.34,'z',(c,w,h)=>{
        text(c,'Pt',w*.5,2.5,3.9);
        text(c,'100',w*.5,7.1,3.23);
      },18);
      cyl(g,4.55,20,m.rubber,0,356,0,'y',32,5);
      for(let j=0;j<5;j++)ring(g,4.71-.114*j,.43,m.cord,0,353+j*2.7,0,'y',20,6);
      const s=group(g,0,0,-16);
      // Mordaza fijada al reborde derecho, fuera del nivel del agua.
      box(s,42,7,24,2.1,dark,58,173.4,0);
      box(s,7,32,24,1.8,dark,77,160,0);
      box(s,22,6,24,1.3,dark,68.6,143.5,0);
      cyl(s,3.15,19,m.steel,62,142,0);
      cyl(s,6,3,m.zinc,62,150,0);
      knob(s,7.3,7.8,grip,62,125,0,'y',14);
      cyl(s,4.6,42,m.steel,53,196,0);
      cyl(s,6.8,6,m.zinc,53,179,0,'y',6);
      box(s,70,12,11,2.7,m.alloy,24,214,0);
      cyl(s,6,16,m.zinc,53,214,0);
      screw(s,53,221.96,0,3.1,'y');
      for(const i of [-1,1]){
        box(s,5,11,27,1.7,m.zinc,7.39*i,214,9);
        box(s,2.05,9,8,.95,grip,4.02*i,214,16);
      }
      cyl(s,2.3,25,m.steel,3,214,6,'x');
      knob(s,4.9,8,dark,14,214,6,'x',12);
      batch(g);attach(g,'probe');
      return {g,tip,wire:t=>world(g,0,364.6+t,0)};
    }
    const ref=reference();
    function reader(){
      const g=meter;
      const body=finish(0xdcdad0),panel=finish(0xe4e4dc),sock=finish(0x2d3136);
      // Indicador de sobremesa de dos canales. Carcasa 168 × 108 × 215,
      // cinco teclas de función y tres de menú en la columna derecha.
      foot(g,0,0,253,314,.34,'box');
      for(const z of [-82,79])for(const x of [-65,65]){
        cyl(g,9.3,9,m.rubber,x,4.5,z);
        cyl(g,10.3,3,dark,x,8.5,z);
        foot(g,x,z,36,38,.68);
      }
      box(g,167,98,204,8.4,body,0,57,-5.5,4);
      box(g,167.7,3.8,203,1.8,m.grey,0,59,-5.5);
      box(g,167.9,1.1,203,.54,m.zinc,0,60,-5.5);
      for(const i of [-1,1]){
        for(const y of [26,32,38,44,50,82,88]){
          box(g,1.28,2.1,130,.63,m.grey,i*83.26,y,-15,1);
          box(g,.45,1.03,128,.18,m.zinc,i*83.92,y+.75,-15,1);
        }
        for(const z of [-93,82])screw(g,83.5*i,55,z,2.5,i===1?'x':'-x');
      }
      const f=group(g,0,57.4,95.3);
      f.rotation.x=-4*rad;
      box(f,168,99.6,15,7,panel,0,0,0,4);
      box(f,163.7,95.3,3.1,1.51,m.grey,0,0,6.6);
      box(f,161.4,93,3.7,1.71,pearl,0,0,6.92);
      for(const y of [22.8,25.9,29,32.1])
        for(const i of [-1,1])box(f,31,1.23,.7,.33,m.grey,i*64.2,y,8.75,1);
      box(f,97.8,30.7,3.4,1.62,blue,-3,25.5,9.48);
      box(f,95.6,28.5,3.1,1.48,dark,-3,25.5,9.99);
      const screenOut=screen(f,94,27,-3,25.5,11.67,'ref');
      attach(screenOut.obj,'meter',()=>B.focus('meter'));
      box(f,155.1,35.9,.95,.46,finish(0xb1b5b4),0,-9,8.84);
      box(f,120,21,.75,.35,finish(0x92979b),-16.6,-7.2,9.33);
      label(f,116,6,-17,5.27,9.52,'z',(c,w,h)=>{
        text(c,'Pt 100',1,3.28,4.37,'#2d4b68',740,'left');
        text(c,'4 WIRE   /   2 CH',w-1.6,3.21,3.8,'#354658',630,'right');
      });
      const marks=['Ch','A-B','Zero','Hold','Units','Menu','Clear','Enter'],keys=[];
      for(let j=0;j<marks.length;j++){
        const menu=j>=5,x=menu?54:-43+j*18.6,y=menu?1.7-(j-5)*10.7:-8.5;
        box(f,15.2,8.4,2.3,1,grip,x,y,10.13,1);
        const key=box(f,13.4,7,3.6,1.48,blue,x,y,11.38);
        keys.push(key);
        attach(key,'meter',()=>H.key(j));
        label(f,menu?17:18,6,menu?68.8:x,menu?y:y+7.82,menu?9.47:9.85,'z',(c,w,h)=>{
          text(c,marks[j],w*.5,h*.5,menu?2.99:3.37,ink,710);
        },12);
      }
      for(const y of [-33,-36.7,-40.4]){
        for(const [x,w] of [[-65.4,24],[-3.4,94],[61,28.5]]){
          box(f,w,1.68,.7,.34,m.grey,x,y,8.81,1);
          box(f,w-.5,.59,.65,.29,m.zinc,x,y+.55,9.1,1);
        }
      }
      const socket=group(g,-49,106,-57);
      cyl(socket,13,3.1,m.steel,0,1.3,0);
      cyl(socket,10,7,m.alloy,0,5.6,0,'y',6);
      cyl(socket,8.1,10,m.chrome,0,12,0);
      cyl(socket,9,16,m.zinc,0,24,0);
      for(let j=0;j<9;j++)ring(socket,9,.31,m.steel,0,17.4+j*1.35,0,'y',22,4);
      cyl(socket,9.2,14,sock,0,38,0);
      cyl(socket,4.5,23,m.cord,0,54,0,'y',24,7.7);
      for(let j=0;j<6;j++)ring(socket,7.2-j*.45,.45,m.rubber,0,46+j*3,0,'y',20,6);
      const spare=group(g,-13,106,-57);
      cyl(spare,10,5,m.zinc,0,2.5,0,'y',6);
      cyl(spare,8.25,8,m.steel,0,8,0);
      cyl(spare,7.23,2,m.hole,0,11.44,0);
      // Cuatro contactos de medida y toma de pantalla del DIN de 5 polos.
      for(const [x,z] of [[-3.68,-2],[3.68,-2],[3.68,2],[-3.68,2],[0,-4.24]]){
        cyl(spare,1.19,.4,m.brass,x,12.55,z,'y',12);
        cyl(spare,.8,.42,m.hole,x,12.61,z,'y',12);
      }
      box(spare,3.17,.54,1.45,.24,m.steel,0,12.61,6.09);
      label(g,82,13,-30,106.14,-32,'y',(c,w,h)=>{
        text(c,'A',22,h*.45,4.4,ink);text(c,'B',58,h*.45,4.4,ink);
        text(c,'4 WIRE',40,h*.5,2.93,ink);
      },8);
      label(g,47,30,44,106.11,-60,'y',(c,w,h)=>{
        c.fillStyle='#cee0d4';c.fillRect(0,0,w,h);
        text(c,'LAB · 021',w/2,5,4.4,'#22453f',710);
        c.fillStyle='#315f53';c.fillRect(3,8,w-6,.33);
        text(c,'Pt 100   /   4 WIRE',w/2,13,3.6,'#24493b');
        const rand=MetData.rng(414);
        for(let x=4;x<w-3;x+=1.17)c.fillRect(x,18,.28+rand()*.65,7);
      },9,true);
      box(g,24,28,5,2,shell,39,45,-109);
      box(g,17.5,21,27,3,m.cord,39,45,-121);
      cyl(g,5.65,22,m.cord,39,45,-142,'z',24,5.2);
      for(let j=0;j<5;j++)ring(g,5.54-.1*j,.59,m.rubber,39,45,-137-3.1*j,'z',16,5);
      vents(g,-18,76,-107.48,15);
      // Conector de comunicaciones sin cable.
      const rear=group(g,-27,44,-107.6);rear.rotation.y=pi;
      box(rear,32,13,1.2,.51,m.zinc,0,0,.4);
      box(rear,19.5,9.2,5.5,2,m.steel,0,0,3.2);
      box(rear,17.6,7.4,5.4,1.6,dark,0,0,3.67);
      for(const i of [-1,1])screw(rear,i*12.7,0,.98,2.08,'z');
      for(let j=0;j<2;j++)for(let n=0;n<5-j;n++)
        cyl(rear,.49,2.57,m.brass,2.71*(n-2+.5*j),1.39-j*2.78,6.5,'z',9);
      label(rear,32,6,0,-12,.02,'z',(c,w,h)=>text(c,'RS–232',w*.5,h*.5,3.65,ink,650));
      for(const x of [-74,74])for(const y of [23,73])screw(g,x,y,-107.50,2.4,'-z');
      batch(g);attach(g,'meter');
      return {out:screenOut,keys,mains:t=>world(g,39,45,-151-t),lead:t=>world(socket,0,64.5+t,0)};
    }
    const readerUnit=reader();
    const bathFeed=B.port(41,-333,3.55),meterFeed=B.port(324,-221,2.85);
    const heaterStart=control.wire(0);
    cord.set([heaterStart,control.wire(26),[29,220,-319],[30,165,-344],[36,85,-345],[40,35,-335],[41,17,-333],[41,4.2,-333]]);
    function layout(tall){
      if(tall){
        meter.position.set(123,0,356);
        meter.rotation.y=-.19;
        meterFeed.position.set(234,0,33);
      }else{
        meter.position.set(321,0,109);
        meter.rotation.y=-.52;
        meterFeed.position.set(476,0,-157);
      }
      const to=meterFeed.position;
      const tail=readerUnit.mains(0);
      const entry=meterFeed.entry(.87,1);
      mains.slack(244,u=>[tail,readerUnit.mains(18),
        [tail.x+11+u*33,33,tail.z-43],[to.x+u*54,7,(tail.z+to.z)*.5+3],
        [to.x+24+u*12,12,to.z+37],...entry],0,1.3);
      const a=ref.wire(0),b=readerUnit.lead(0);
      // El cable cae por fuera del marco, reposa en la mesa y asciende
      // hasta el conector. La reserva de cable permanece sobre el tablero.
      if(tall){
        signal.slack(904,u=>[a,ref.wire(24),[56,410,73],[82,412,88],[111,386,102],
          [137,280,122],[151,77,136-36*u],[146,25,142-41*u],[137,9,147-43*u],[123,3,155-48*u],
          [94-45*u,2.1,183],[67-42*u,4,197],[53-39*u,12,204],[48-33*u,27,210],[57,159,230],
          [65,194,249],[74,207,268],[83,201,284],readerUnit.lead(18),b]);
      }else{
        signal.slack(904,u=>[a,ref.wire(24),[55,411,61],[88,418,58],[122,388,54],
          [145,276,51],[142,94,58],[140,34,65+29*u],[142,15,75+33*u],
          [148,5.3,87+33*u],[157,2.1,95+33*u],[169,2.1,97+33*u],
          [181,5.3,93+33*u],[191,15,85+33*u],[199,51,78+12*u],
          [212,127,67],[240,192,53],[279,220,37],[300,209,35],readerUnit.lead(18),b]);
      }
      redraw(true);
    }
    let tip=W.position(W.room+.58)+54;
    function update(q,r,clock=0,run=false){
      const base=q.base,stem=W.position(r.glass);
      const shifted=Math.abs(head.position.y-base)>.001;
      head.position.y=base;tip=base+stem;
      thermo.set(stem);
      level.value=.001*r.water;
      pool.liquid.scale.y=(r.water-9)/121;
      pool.tick.value=clock;pool.drive.value=q.on?1:0;
      control.cap.rotation.x=q.on?-.18:.16;
      heatLight.color.copy(lin(q.on&&r.power>1?0xff5425:0x5d1f24));
      control.read.write(q.on?q.bath.toFixed(1):q.target.toFixed(1),q.on?'':'SET');
      const screen=r.screen||{value:r.ref.toFixed(3),tag:'1·Pt4',unit:'°C'};
      readerUnit.out.write(screen.value,screen.tag,screen.unit);
      redraw(shifted,[-99,3,-157,99,390,157]);
    }
    function extent(x,y,z,w,h,d){
      const list=[];
      for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])
        list.push([x+a*w*.5,y+b*h*.5,z+c*d*.5]);
      return list;
    }
    function views(){
      return {
        '':tall=>({obj:[bath,stand,head,meter,signal.o,cord.o,mains.o,bathFeed,meterFeed],az:tall?-.58:-.714,
          el:tall?.52:.212,margin:1.011,height:.16}),
        thermo:{points:extent(0,274,-23,154,200,40),el:.055,az:-.59,height:.27,margin:1.03},
        bath:{points:extent(0,94,0,250,195,320),el:.155,az:-.165,height:.094,margin:1.03},
        probe:{points:extent(17,182,74,106,323,60),el:.17,az:-.45,height:.182},
        depth:()=>({points:extent(sx,130,sz,41,38,7),el:.018,az:.051,height:.13,pivot:[sx,130,sz],range:.085}),
        scale:()=>({points:extent(sx,tip,sz,12,24,8),el:0,az:0,height:tip/1000,margin:1.015,pivot:[sx,tip,sz]}),
        meter:()=>({obj:meter,el:.277,az:meter.rotation.y-.02,height:.06,margin:1.045})
      };
    }
    B.ambient('bano',bath,stand,head,meter);
    optics(rotor,head,ref.tip);
    return {layout,update,views:views(),bath,thermo,head,stand,meter,cord,mains,signal,ref,control,readerUnit};
  }
  window.MetBath=waterBath;
})();
