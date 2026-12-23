/* Óptica y acabados de los montajes de Meteorología. Escena en metros.
 * Las luces del laboratorio se reflejan en las dos paredes del vidrio.
 * No hay mapas de entorno remotos ni posprocesado de pantalla completa. */
(function () {
  'use strict';
  function studio(T, scene, dark) {
    const vec = (x, y, z) => new T.Vector3(x, y, z);
    const lin = c => new T.Color(c).convertSRGBToLinear();
    function texture(w, h, draw) {
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      draw(c.getContext('2d',{willReadFrequently:!!scene.userData.software}), w, h);
      const t = new T.CanvasTexture(c);
      t.encoding = T.sRGBEncoding;
      t.anisotropy = 4;
      return t;
    }
    function random(seed) {
      return () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
    }
    const rng = random(16);
    const grain = texture(256, 256, (x, w, h) => {
      const pic = x.createImageData(w, h), d = pic.data;
      for (let i=0; i<d.length; i+=4) {
        d[i]=rng()*255; d[i+1]=rng()*255; d[i+2]=rng()*255; d[i+3]=255;
      }
      x.putImageData(pic,0,0);
    });
    grain.wrapS = grain.wrapT = T.RepeatWrapping;
    grain.encoding = T.LinearEncoding;
    const floorColor = new T.Color(dark ? '#384450' : '#cecfd0');
    const airColor = new T.Color(dark ? '#141e2b' : '#abc1d3');
    scene.background = airColor;
    // Entorno de luz precalculado a partir de «Vintage Measuring Lab»,
    // Oliksiy Yakovlyev, CC0 · https://polyhaven.com/a/vintage_measuring_lab
    // Se usan la radiancia filtrada y el fondo desenfocado. No se descargan
    // HDR ni se convoluciona un mapa de entorno en el equipo del alumno.
    const environmentMap={value:null},loaded={value:0};
    const lights = {point:{value:vec(0,0,0)}, intensity:{value:0}, color:{value:new T.Color('#ffd594')}};
    const uniforms = {environmentMap,loaded,lightMode:{value:dark?.52:1},paper:{value:floorColor},sky:{value:airColor},noiseMap:{value:grain},
      lamp:lights.point,power:lights.intensity,shine:lights.color};
    const vs = [
      'varying vec3 wp, wn;',
      'void main(){',
      'vec4 p = modelMatrix * vec4(position,1.); wp=p.xyz;',
      'wn = vec3(vec4(normalMatrix*normal,0.) * viewMatrix);',
      'gl_Position=projectionMatrix*viewMatrix*p; }'
    ].join('\n');
    const env = [
      'varying vec3 wp, wn;',
      'uniform vec3 paper, sky, lamp, shine;',
      'uniform float power,loaded,lightMode;',
      'uniform sampler2D environmentMap;',
      'vec2 sphereUV(vec3 D){',
      ' return vec2(atan(D.x,-D.z)*.159154943,asin(clamp(D.y,-1.,1.))*.318309886)+.5;}',
      'vec3 outside(vec3 ray){',
      ' vec3 c=texture2D(environmentMap,sphereUV(ray)).rgb;',
      ' c=c*lightMode*(1.-.076*power);',
      ' return mix(sky,c,loaded);}',
      'uniform sampler2D noiseMap;',
      'float panel(vec2 p, vec2 h, float b){',
      'vec2 d=smoothstep(h-vec2(b),h+vec2(b),abs(p));return (1.-d.x)*(1.-d.y);}',
      'vec3 room(vec3 r) {',
      'vec3 t=mix(paper*.68,sky*.48,smoothstep(-.4,.15,r.y));',
      'float side=step(0.,r.x);',
      'vec2 w=vec2(r.z,r.y)/max(.001,abs(r.x));',
      'float line=panel(w-vec2(.14,.46),vec2(.49,.58),.035);',
      'float slit=smoothstep(.011,.026,abs(fract(w.x*3.+.16)-.5));',
      'vec2 u=vec2(r.x,r.z)/max(r.y,.001);',
      'float ceiling=panel(vec2(abs(u.x)-.55,u.y+.26),vec2(.085,.56),.021);',
      'float front=panel(r.xy/max(.001,r.z)-vec2(-.34,.66),vec2(.31,.17),.035);',
      't*=.64+.32*smoothstep(-.1,.07,-r.y)+.38*smoothstep(.0,.45,r.y);',
      't+=vec3(.82,.93,1.)*line*slit*mix(2.42,1.05,side);',
      't+=(ceiling*3.2+front*1.72)*vec3(1.,.98,.92);',
      'vec3 wall=texture2D(environmentMap,sphereUV(r)).rgb;',
      'vec3 pano=mix(wall*wall*1.04,paper*.54,smoothstep(.08,.42,-r.y));',
      'pano+=3.8*vec3(.93,.985,1.)*smoothstep(.85,1.,wall.g);',
      'return mix(t,pano+.27*t,loaded);}'
    ].join('\n')+'\n';
    // Un único fondo al infinito. La intersección exacta del rayo con la
    // mesa evita que la profundidad redondeada de un plano grande esconda
    // sus sombras, cables y apoyos. Solo se sombrean los píxeles libres.
    const rayMatrix={value:new T.Matrix4()};
    const bench = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      uniforms:{...uniforms,rayMatrix},toneMapped:false,depthWrite:false,
      vertexShader:[
        'uniform mat4 rayMatrix; varying vec3 wp, wn;',
        'void main(){',
        'gl_Position=vec4(position.xy,1.,1.);',
        'wp=(rayMatrix*gl_Position).xyz;wn=vec3(0.,1.,0.);}'
      ].join('\n'),
      fragmentShader:env+[
        '#ifdef LAMP_SHADOW',
        'uniform sampler2D frameDepth; uniform mat4 frameMatrix;',
        'float occluder(vec3 q,vec2 offset){',
        'const vec4 unpackZ=vec4(1./16777216.,1./65536.,1./256.,1.)*(255./256.);',
        'float z=dot(texture2D(frameDepth,q.xy+offset),unpackZ);',
        // El mapa está inclinado respecto a la mesa. Compensar el
        // cambio de profundidad al desplazar la muestra verticalmente.
        'float dy=(floor((q.y+offset.y)*512.)+.5)/512.-q.y;',
        'return q.z+.09759*dy/lamp.y-z;}',
        'float stopLight(vec3 pt){',
        'vec4 p=frameMatrix*vec4(pt,1.);vec3 q=p.xyz/p.w;',
        'if(abs(q.x-.5)>.5||abs(q.y-.5)>.5||q.z<0.||q.z>=1.)return 1.;',
        // La diferencia en Z proyectada equivale a .06486 (1/b − 1/d)
        // para el obstáculo a distancia b y el tablero a distancia d.
        // Muestrear un filamento de 3 × 16 mm con el centro en el eje.
        'float gap=max(0.,max(occluder(q,vec2(0.)),',
        ' max(occluder(q,vec2(0.,-.00586)),occluder(q,vec2(0.,.00586)))));',
        'vec2 radius=min(vec2(.0039,.0234),vec2(.01537,.08197)*gap);',
        'radius=sqrt(radius*radius+vec2(.00000121));',
        'float sum=0.;',
        'for(int i=0;i<8;i++){',
        'float h=(float(i)+.5)/8.;',
        'vec2 offset=radius*(2.*vec2(fract(3.*h),h)-1.);',
        'sum+=smoothstep(-.0001,.0001,occluder(q,offset));}',
        'return 1.-sum*(.89/8.);}',
        '#endif',
        '#ifdef INCANDESCENT',
        'uniform sampler2D irradianceMap;uniform float withField;',
        '#endif',
        'void main(){',
        'vec3 v=-normalize(wp);',
        'float edge=max(.98,length(cameraPosition)*.57);',
        'vec2 p=cameraPosition.xz-v.xz*cameraPosition.y/max(.0001,v.y);',
        'float farEdge=max(abs(p.x)*.69,abs(p.y));',
        'if(v.y<=.0001||farEdge>=edge+.026){gl_FragColor=vec4(outside(-v),1.);return;}',
        'float d=length(p);',
        'vec3 n=texture2D(noiseMap,p*1.35).rgb-.5;',
        'vec3 f=texture2D(noiseMap,p*.14).rgb-.5;',
        'float g=dot(n,vec3(.025,.018,.012))+dot(f,vec3(.013,.009,.005));',
        'g+=.009*(texture2D(noiseMap,vec2(p.x*.009,p.y*5.)).x-.5);',
        'float k=.925+.133*exp(-dot(p+vec2(.43,.11),p+vec2(.43,.11))*1.6)-.16*smoothstep(.43,1.7,d);',
        'float gloss=pow(max(0.,dot(v,normalize(vec3(.64,.42,.71)))),22.);',
        'vec3 c=paper*(k+g)+.056*gloss*vec3(.91,.97,1.);',
        'vec3 l=lamp-vec3(p.x,0.,p.y);',
        '#ifdef OPTICAL_BENCH',
        'float d2=max(.01,dot(l,l));vec3 dir=l*inversesqrt(d2);',
        'float pool=power*.147*max(0.,dir.y)*smoothstep(.799,.946,dir.x)/d2;',
        '#ifdef LAMP_SHADOW',
        'if(pool>.0001)pool*=stopLight(vec3(p.x,0.,p.y));',
        '#endif',
        '#else',
        'float pool=power*max(0.,l.y)/max(.08,length(l))*exp(-dot(l.xz,l.xz)*21.);',
        '#endif',
        '#ifdef INCANDESCENT',
        // Huella de un foco extenso. El canal almacena la raíz de E/E₀.
        'if(withField>.5&&power>0.){',
        'float d0=max(abs(p.x),abs(p.y));',
        'float flux=texture2D(irradianceMap,p/.896+.5).r/.87;',
        'pool=mix(power*1.41*flux*flux,pool,smoothstep(.372,.444,d0));}',
        '#endif',
        'if(pool>0.){',
        'float spec=pow(max(0.,dot(normalize(l),v*vec3(-1.,1.,-1.))),42.);',
        'c+=shine*pool*(.34+.076*spec+g*.64);}',
        'float blend=smoothstep(edge-.025,edge+.025,farEdge);',
        'if(blend>0.)c=mix(c,outside(-v),blend);',
        'gl_FragColor=vec4(c,1.);}'
      ].join('\n')
    }));
    // El reflector se mueve respecto al carril y a los fotodetectores.
    // Reutilizar la misma profundidad que para las sombras de las piezas.
    let projector=null;
    function spot(light){
      projector=light.shadow;
      light.castShadow=true;
      projector.camera.near=.063;projector.camera.far=2.2;
      projector.mapSize.set(512,512);
      projector.bias=-.00015;projector.normalBias=.00029;
      bench.material.defines.LAMP_SHADOW=1;
      bench.material.uniforms.frameDepth={value:null};
      bench.material.uniforms.frameMatrix={value:projector.matrix};
    }
    bench.onBeforeRender=(renderer,scene,camera)=>{
      rayMatrix.value.copy(camera.matrixWorld).setPosition(0,0,0).multiply(camera.projectionMatrixInverse);
      if(projector?.map)bench.material.uniforms.frameDepth.value=projector.map.texture;
    };
    bench.frustumCulled=false;bench.renderOrder=990;bench.raycast=()=>{};
    bench.userData.noPick=bench.userData.noFit=true;scene.add(bench);
    // ShadowMaterial conserva el alfa de la sombra. El tablero recibe además
    // penumbra ambiental bajo los apoyos y una cáustica en cada fondo de vidrio.
    const shade = new T.Mesh(new T.PlaneGeometry(3.2,3.2),new T.ShadowMaterial({
      transparent:true,depthWrite:false,opacity:dark?.42:.253, color:0x101925
    }));
    shade.rotation.x = -Math.PI/2; shade.position.y=.000035;
    shade.receiveShadow=true; shade.userData.noFit=true;
    shade.renderOrder=-5; scene.add(shade);
    // Una fuente extensa proyecta una sombra estrecha cerca del tablero
    // y más ancha a mayor altura. Muestreo estratificado de la profundidad
    // real en el mapa de la luz principal, sin volver a dibujar el montaje.
    const lightScale={value:new T.Vector2(3000,.56)};
    shade.onBeforeRender=()=>{
      const key=scene.children.find(o=>o.isDirectionalLight&&o.castShadow);
      if(!key)return;
      const c=key.shadow.camera,d=key.position;
      lightScale.value.set((c.far-c.near)*key.shadow.mapSize.x/(c.right-c.left),Math.hypot(d.x,d.z)/d.y);
    };
    shade.material.onBeforeCompile=shader=>{
      shader.uniforms.lightScale=lightScale;
      shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmask_pars_fragment>',`
        uniform vec2 lightScale;
        float getShadowMask(){
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
            vec4 pos=vDirectionalShadowCoord[0];
            vec3 q=pos.xyz/pos.w;
            q.z+=directionalLightShadows[0].shadowBias;
            if(q.x<=0.||q.y<=0.||q.x>=1.||q.y>=1.||q.z>1.)return 1.;
            vec2 texel=1./directionalLightShadows[0].shadowMapSize;
            float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
            vec2 disk=vec2(cos(seed*6.283),sin(seed*6.283));
            float sum=0.;
            for(int i=0;i<16;++i){
              float u=float(i)+.5;
              float r=.404*u+.0063*u*u*u;
              float stepSize=.404+.0189*u*u;
              vec2 v=disk*r;
              vec4 z=texture2D(directionalShadowMap[0],q.xy+v*texel);
              float dz=(q.z-unpackRGBAToDepth(z))*lightScale.x+v.y*lightScale.y;
              float sigma=clamp(1.37+.133*dz,1.35,12.5);
              float b=1./(sigma*sigma);
              float amount=b*r*stepSize*exp2(-.721348*r*r*b);
              sum+=step(0.,dz)*amount;
              disk=mat2(-.73737,.67549,-.67549,-.73737)*disk;
            }
            return 1.-min(1.,sum);
          #else
            return 1.;
          #endif
        }`);
    };
    const pads=new Map();
    function foot(parent,x,z,w,d,opacity=.56,kind='oval',y=.00014) {
      if(!pads.has(kind)) {
        const tex=texture(192,192,(ctx,w,h)=>{
          const a=ctx.createImageData(w,h);
          for(let yy=0,i=0;yy<h;yy++) for(let xx=0;xx<w;xx++,i+=4) {
            const X=(xx+.5)/w*2-1, Y=(yy+.5)/h*2-1;
            const r=kind==='box'?Math.pow(X**6+Y**6,1/6):Math.hypot(X,Y);
            let v=Math.max(0,1-r*r)**2;
            if(kind==='box')v=.5*v+.5*Math.exp(-Math.pow(r/.66,10));
            if(kind==='ring')v=.28*v+.7*Math.exp(-(((r-.615)/.08)**2));
            if(kind==='focus')v=Math.exp(-(((r-.68)/.069)**2))*(.5+.47*Math.cos(Math.atan2(Y,X)*2+.75));
            const col=kind==='focus'?[240,250,255]:[12,19,26];
            a.data.set([...col,Math.round(v*255)],i);
          }
          ctx.putImageData(a,0,0);
        });
        pads.set(kind,tex);
      }
      const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
        transparent:true,depthWrite:false,map:pads.get(kind),opacity,toneMapped:false
      }));
      m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.userData.noFit=true;
      m.renderOrder=kind==='focus'?0:-1;parent.add(m);return m;
    }
    function base(parent,x,z,r) {
      foot(parent,x+.06*r,z-.05*r,r*3.65,r*3.6,.27);
      foot(parent,x,z,r*3.05,r*3.05,.54,'ring');
      foot(parent,x+r*.23,z-r*.18,r*3.2,r*3,.53,'focus');
    }
    // El shader usa intensidades compartidas. Un solo programa para todos los
    // radios, espesores y orientaciones, incluidos los de las sondas.
    function glass(o={}) {
      const side=o.side??T.FrontSide;
      return new T.ShaderMaterial({
        side, transparent:true, depthWrite:false,toneMapped:false,vertexShader:vs,
        uniforms:{...uniforms,
          film:{value:new T.Vector4(o.a0??.042,o.a1??.65,o.spec??1,o.pw??2.6)},
          hue:{value:new T.Color(o.color??0x98babc)},
          inner:{value:side===T.BackSide?1:0}},
        fragmentShader:env+[
          'uniform vec4 film;uniform vec3 hue;uniform float inner;',
          'void main(){',
          'vec3 V=normalize(cameraPosition-wp), N=normalize(wn);',
          'if(dot(V,N)<0.) N=-N;',
          'float a=clamp(dot(N,V),0.,1.); vec3 R=reflect(-V,N);',
          'float k=pow(1.-a,film.w);',
          'vec3 h=room(R);',
          'vec3 L=normalize(lamp-wp);float r=dot(R,L);float direct=power;',
          bench.material.defines.OPTICAL_BENCH?'direct*=smoothstep(.799,.946,L.x);':'',
          'h+=direct*shine*(6.*smoothstep(.955,.9999,r)+1.2*pow(max(0.,r),16.));',
          'float s=max(max(h.r,h.g),h.b);',
          'float g=smoothstep(.43,3.7,s)*(.78-.49*inner)*film.z;',
          'float f=clamp(film.x*(.72+.75*(1.-a)) + k*film.y*1.78 + g,0.,.96);',
          'vec3 edge=mix(hue*.24, hue*.64, smoothstep(.0,.22,a));',
          'vec3 c=mix(mix(hue,.56*h+.31*hue,.37),edge,smoothstep(.04,.77,k));',
          'c=mix(c,min(h,vec3(1.)),clamp(g*1.65,0.,1.));',
          'gl_FragColor=vec4(c,f);}'
        ].join('\n')
      });
    }
    // Desplazamiento por la pared de borosilicato (n ≈ 1,47). Se lee el fondo
    // una vez por cuadro, tras los sólidos. En las envolventes huecas
    // se aplica en el reverso, antes del instrumental situado dentro.
    // No se necesita un segundo render de la escena ni una textura por vaso.
    const fronts=[];
    let background=null,lastFrame=-1,lastPass=-1;
    const origin=new T.Vector2(),size=new T.Vector2();
    // En el Dewar se puede ver la resistencia también entre los granos
    // de hielo ya sumergidos. Reutiliza el mismo fondo antes del vidrio.
    function backdrop(renderer,pass,backgroundMap,pixelSize){
      renderer.getDrawingBufferSize(size);
      const {x:w,y:h}=size;
      if(!background||w!==background.image.width||h!==background.image.height){
        if(background)background.dispose();
        background=new T.DataTexture(null,w,h,T.RGBFormat);
        background.minFilter=background.magFilter=T.LinearFilter;
        background.needsUpdate=true;lastFrame=-1;
      }
      if(lastFrame!==renderer.info.render.frame||pass!==lastPass){
        renderer.copyFramebufferToTexture(origin,background);
        lastFrame=renderer.info.render.frame;lastPass=pass;
      }
      backgroundMap.value=background;
      pixelSize.value.set(1/w,1/h);
    }
    function refractWall(o,mm,shell){
      fronts.push(o);
      const mat=o.material;
      if(mm)mat.userData.wallMM=mm;
      const scale={value:new T.Vector2()},backgroundMap={value:null};
      Object.assign(mat.uniforms,{backgroundMap,pixelSize:{value:new T.Vector2()},gain:scale});
      const {pixelSize}=mat.uniforms;
      if(shell){
        mat.uniforms.centre={value:new T.Vector3()};
        mat.uniforms.shell={value:shell.shape};
        mat.fragmentShader='uniform vec3 centre; uniform vec4 shell;\n'+mat.fragmentShader;
      }
      mat.fragmentShader=mat.fragmentShader
        .replace('uniform vec4 film;', 'uniform sampler2D backgroundMap; uniform vec2 pixelSize,gain; uniform vec4 film;')
        .replace('gl_FragColor=vec4(c,f);',shell?shell.shader:[
          'vec3 D = refract(-V,N,0.679);',
          'vec3 bend = (mat3(viewMatrix)*(D+V))/max(.6,-dot(D,N));',
          'vec2 offset = gain * bend.xy * gl_FragCoord.w;',
          'vec2 uv=gl_FragCoord.xy*pixelSize;',
          'vec3 behind=texture2D(backgroundMap,clamp(uv+offset,vec2(.001),vec2(.999))).rgb;',
          'gl_FragColor=vec4(mix(behind,c,f),1.);'
        ].join('\n'));
      o.onBeforeRender=(renderer,scene,camera)=>{
        backdrop(renderer,1,backgroundMap,pixelSize);
        const p=camera.projectionMatrix.elements;
        if(shell){
          mat.uniforms.centre.value.set(0,shell.shape.x,0).applyMatrix4(o.matrixWorld);
          scale.value.set(.5*p[0],.5*p[5]);
        }else scale.value.set(mm*.0005*p[0],mm*.0005*p[5]);
      };
    }
    function wall(parent,geo,opts={}) {
      const g=new T.Group();
      for (const back of [true,false]) {
        const mat=glass(back?{...opts,side:T.BackSide,a0:(opts.a0??.042)*.45,a1:(opts.a1??.65)*.7}:opts);
        const b=new T.Mesh(geo,mat);
        b.renderOrder=(opts.ro??6)+(back?0:1); g.add(b);
        if(opts.shell&&back){b.renderOrder=2;refractWall(b,0,opts.shell)}
        else if(opts.wallMM&&!back)refractWall(b,opts.wallMM);
      }
      if(parent)parent.add(g);return g;
    }
    // El portalámparas, los soportes y los dos matraces mantienen sus
    // posiciones mientras el filamento emite. Se carga solo al encenderlo.
    function field(name,refresh){
      const u=bench.material.uniforms;
      bench.material.defines.INCANDESCENT=1;
      u.irradianceMap={value:null};u.withField={value:0};
      let loading=false;
      return ()=>{
        if(loading)return;
        loading=true;
        new T.TextureLoader().load('lib/meteo/'+name+'.webp',map=>{
          map.flipY=false;map.minFilter=T.LinearFilter;map.generateMipmaps=false;
          u.irradianceMap.value=map;u.withField.value=1;refresh();
        },undefined,()=>{loading=false});
      };
    }
    // Pasacables de sobremesa. La manguera penetra en el centro del ojal.
    function port(parent) {
      const holder=new T.Group();
      const ring=new T.Mesh(new T.TorusGeometry(.012,.00122,9,36),
        new T.MeshStandardMaterial({color:lin(0x697077),roughness:.36,metalness:.61}));
      const hole=new T.Mesh(new T.CircleGeometry(.012,36),
        new T.MeshBasicMaterial({color:lin(0x0d1116),toneMapped:false}));
      const seal=new T.Mesh(new T.RingGeometry(.0057,.0117,36),
        new T.MeshStandardMaterial({color:lin(0x37383b),roughness:.77}));
      ring.rotation.x=hole.rotation.x=seal.rotation.x=-Math.PI/2;
      ring.position.y=.00074;hole.position.y=.00032;seal.position.y=.00051;
      holder.add(ring,hole,seal);
      foot(holder,0,0,.043,.043,.62); parent.add(holder);
      return holder;
    }
    function environment(ready,resource='reflectores') {
      const room=new T.TextureLoader().load('lib/meteo/luz.webp',()=>{
        environmentMap.value=room;loaded.value=1;ready();
      });
      room.wrapS=T.RepeatWrapping;
      room.minFilter=room.magFilter=T.LinearFilter;
      room.generateMipmaps=false;
      // El modo por CPU evalúa los reflejos con la panorámica anterior.
      if(scene.userData.software)return null;
      const envMap=new T.TextureLoader().load('lib/meteo/'+resource+'.webp',ready);
      envMap.mapping=T.CubeUVReflectionMapping;
      envMap.encoding=T.RGBM7Encoding;
      envMap.minFilter=envMap.magFilter=T.LinearFilter;
      envMap.generateMipmaps=false;
      scene.environment=envMap;
      return envMap;
    }
    // Three r128 vuelve a crear sus almacenes al recuperar WebGL. Si
    // quedan registrados los anteriores, al sustituir un cable o la
    // textura del vidrio intentarán liberar objetos del contexto perdido.
    // dispose() retira esos enlaces y conserva los datos de las mallas.
    function releaseGL(){
      const resources=new Set();
      function keep(t){if(t?.isTexture)resources.add(t)}
      keep(scene.environment);keep(background);
      scene.traverse(o=>{
        if(o.geometry)resources.add(o.geometry);
        if(o.isInstancedMesh)resources.add(o);
        if(o.material){
          const material=o.material;
          for(const a of Array.isArray(material)?material:[material]){
            if(resources.has(a))continue;
            resources.add(a);
            for(const v of Object.values(a))keep(v);
            for(const v of Object.values(a.uniforms||{}))keep(v?.value);
          }
        }
        if(o.shadow?.map){
          resources.add(o.shadow.map);o.shadow.map=null;
        }
      });
      for(const item of resources)item.dispose();
      background=null;lastFrame=lastPass=-1;
    }
    // Mantener la resolución de lectura. Solo cuando se detectan varios
    // cuadros lentos seguidos, bajar la carga durante el giro y el zoom.
    // El último cuadro, incluso tras soltar el puntero, es de detalle.
    function resolution(renderer,refresh,limit=1550000,poster){
      const primary=renderer,canvas=primary.domElement;
      let ratio=1,w=0,h=0,last=0,pressure=0,drag=false,alarm=0;
      let slow=0,grade=0,lost=false;
      if(!primary.software){
        // Al agotar los contextos gráficos, el navegador puede dejar una
        // pestaña sin WebGL hasta que se cierre otra. En una interrupción
        // larga, dibujar la misma escena con la CPU, sin recargar la práctica
        // ni sustituir el lienzo que recibe los gestos del alumno.
        let timer=0,layer=null,note=null;
        function use(device){
          renderer=device;
          last=slow=grade=pressure=0;
          renderer.shadowMap.needsUpdate=true;
          if(w&&h)size(w,h);
          refresh(true);
        }
        function remove(){
          if(layer){layer.remove();layer.width=layer.height=1;layer=null}
          if(note){note.remove();note=null}
        }
        function unavailable(){
          remove();
          note=document.createElement('span');
          note.setAttribute('role','status');
          note.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:9px;cursor:default;padding:32px 16px 66px;text-align:center;font:500 13px/1.4 system-ui;'+
            (dark?'background:#182431;color:#eef6ff':'background:#f1f5f8;color:#12344b');
          const picture=new Image();
          picture.alt='';picture.style.cssText='max-width:96%;max-height:66%;min-height:0;border-radius:8px;object-fit:contain';
          picture.onerror=()=>picture.remove();
          picture.src='lib/meteo/'+(typeof poster==='function'?poster():poster)+'.webp';
          note.append(picture,document.documentElement.lang==='en'?
            'Reference view. Waiting for 3D to resume. Your readings are retained.':
            'Vista de referencia. El 3D está en espera. Las medidas se conservan.');
          for(const type of ['pointerdown','wheel','dblclick'])note.addEventListener(type,e=>e.stopPropagation());
          canvas.after(note);
        }
        function backup(){
          if(!lost||layer||note||document.hidden)return;
          if(!supportsCPU){unavailable();return}
          const node=layer=document.createElement('canvas');
          node.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
          node.setAttribute('aria-hidden','true');
          const alt=studio.software(T,node,()=>{
            if(renderer===alt)refresh(true);
          },()=>{
            if(layer!==node)return;
            renderer=primary;unavailable();
          });
          if(!alt){unavailable();return}
          alt.temporary=true;
          alt.ready.then(device=>{
            if(!device||!lost||layer!==node)return;
            canvas.after(node);use(device);
          });
        }
        function visible(){
          clearTimeout(timer);
          if(!document.hidden)timer=setTimeout(backup,320);
        }
        canvas.addEventListener('webglcontextlost',e=>{
          e.preventDefault();
          lost=true;
          releaseGL();
          document.addEventListener('visibilitychange',visible);
          visible();
        });
        canvas.addEventListener('webglcontextrestored',()=>{
          lost=false;clearTimeout(timer);
          document.removeEventListener('visibilitychange',visible);
          remove();use(primary);
        });
      }
      function scale(next,timed=false){
        let changed=false;
        if(renderer.software){
          const fast=!timed&&next<ratio;
          changed=!!renderer.fast!==fast||!!renderer.timed!==timed;
          renderer.fast=fast;renderer.timed=timed;
        }
        if(renderer.getPixelRatio()===next)return changed;
        renderer.setPixelRatio(next);
        return true;
      }
      function size(width,height){
        w=width;h=height;
        if(lost&&renderer===primary)return;
        const max=renderer.software?Math.min(limit,1010000):limit;
        ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(max/(w*h)));
        scale(ratio);
        if(renderer.domElement.width!==Math.floor(w*ratio)||renderer.domElement.height!==Math.floor(h*ratio))
          renderer.setSize(w,h,false);
      }
      function stop(){
        clearTimeout(alarm);
        drag=false;last=0;
        if(renderer.getPixelRatio()!==ratio)refresh();
      }
      function move(held=false){
        drag=true;
        clearTimeout(alarm);
        if(!held)alarm=setTimeout(stop,pressure>=2?370:185);
      }
      function frame(ts,flight=false,action=false,running=false){
        if(lost){
          if(renderer===primary)return false;
          renderer.toneMappingExposure=primary.toneMappingExposure;
          if(primary.shadowMap.needsUpdate){
            renderer.shadowMap.needsUpdate=true;
            primary.shadowMap.needsUpdate=false;
          }
        }
        if(!running||drag||flight||action)slow=grade=0;
        if(!drag&&!flight&&!action){
          last=0;
          // Durante un ensayo lento no sirve el tiempo entre cuadros:
          // puede ser el intervalo intencionado del instrumento. Usar lo
          // que costó dibujar, conservando el vidrio y la refracción.
          if(renderer.software&&running){
            const cost=renderer.info.render.drawTime||0;
            // En una vista de primer plano costosa se puede preparar el
            // fondo de la animación desde el primer cuadro del ensayo.
            if(!grade&&renderer.foreground&&cost>165)slow=2;
            else slow=cost>(grade?83:68)?slow+1:0;
            if(grade<2&&slow>=(grade?3:2)){grade++;slow=0}
            if(grade){
              const budget=grade===1?334000:207000;
              return scale(Math.min(ratio,Math.sqrt(budget/(w*h))),true);
            }
          }
          return scale(ratio);
        }
        const dt=ts-last;
        if(last&&dt>0&&dt<2000){
          pressure=Math.max(0,Math.min(7,pressure+(dt>85?2:dt>41?1:dt<22?-.12:0)));
        }
        last=ts;
        // En modo ligero ajustar desde el primer gesto, sin esperar a
        // que se acumulen fotogramas largos. Recuperar la resolución
        // completa al soltar y al pausar o finalizar la medición.
        const camera=renderer.software&&(drag||flight);
        const budget=camera?(pressure>=5?156000:pressure>=2?212000:296000):
          pressure>=4?220000:pressure>=2?490000:limit;
        const preview=Math.min(camera?ratio*.965:ratio,Math.sqrt(budget/(w*h)));
        return scale(Math.min(renderer.getPixelRatio(),preview));
      }
      return {move,stop,size,frame,get display(){return lost&&renderer===primary?null:renderer}};
    }
    // Encuadre en perspectiva con espacio reservado para las lecturas.
    // Para cada eje, la intersección de las cotas de todos los puntos en
    // el plano de la cámara da la distancia mínima sin búsquedas iterativas.
    function fit(points,az,el,fov,w,h,pad={},height=.1) {
      const m=Math.tan(fov*Math.PI/360);
      const left=m*(w-2*(pad.left||0))/h, right=m*(w-2*(pad.right||0))/h;
      const bottom=m*(1-2*(pad.bottom||0)/h),top=m*(1-2*(pad.top||0)/h);
      const se=Math.sin(el),ce=Math.cos(el),sa=Math.sin(az),ca=Math.cos(az);
      let hiX=-Infinity,hiY=-Infinity,loX=Infinity,loY=Infinity,near=-Infinity;
      for(const p of points){
        const x=p.x*ca-p.z*sa,z=p.x*sa+p.z*ca,y=p.y*ce-z*se,g=p.y*se+z*ce;
        hiX=Math.max(hiX,x+g*right);loX=Math.min(loX,x-g*left);
        hiY=Math.max(hiY,y+g*top);loY=Math.min(loY,y-g*bottom);
        near=Math.max(near,g);
      }
      const d=Math.max((hiX-loX)/Math.max(left+right,.01),(hiY-loY)/Math.max(top+bottom,.01),near+.02);
      const a=(hiX+loX+d*(left-right))/2,b=(hiY+loY+d*(bottom-top))/2;
      const offset=se>.05?Math.min(d-.12,(height-b*ce)/se):0;
      const tg=vec(a*ca-b*se*sa+offset*ce*sa,b*ce+offset*se,-a*sa-b*se*ca+offset*ce*ca);
      return {tg,az,el,dist:d-offset};
    }
    // Visibilidad hemisférica de las piezas rígidas, calculada fuera del
    // navegador. Un valor por vértice, agrupado por aparato. Independiente
    // de la cámara y compatible con el movimiento del conjunto. Si cambia
    // la malla, se conservan la iluminación dinámica y las sombras de apoyo.
    function ambient(renderer,name,redraw,groups){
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
    // Los visores, el rotor y el agua cambian en zonas pequeñas. En una
    // toma fija conservamos el resto del encuadre. Se vuelven a dibujar
    // todas las superficies que tapen la zona, incluidas las dos caras
    // del vidrio. Al mover cámara, sombras o luces se pinta el plano entero.
    const p=vec(),space=new T.Box3();
    function projection(item,camera,w,h){
      if(item.isMesh){
        item.updateWorldMatrix(true,false);
        const g=item.geometry;
        if(!g.boundingBox)g.computeBoundingBox();
        space.copy(g.boundingBox).applyMatrix4(item.matrixWorld);
        // Reservar el fondo contiguo que se ve por el canto refractado.
        const wall=item.material.userData.wallMM;
        if(wall)space.expandByScalar(item.material.userData.fringe||.0015*wall);
        const shell=item.material.uniforms?.shell?.value;
        if(shell){
          // Por Snell, los rayos del matraz vacío, incluido el borde,
          // muestrean como máximo a 1,28 R del eje. Acotar la imagen
          // por las tangentes evita incluir el largo cuello del matraz.
          const {x:yc,y:R,w:h0}=shell;
          if(!h0){
            p.set(0,yc,0).applyMatrix4(item.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
            const r=R*1.31,z=-p.z;
            if(z+r<camera.near)return null;
            if(z-r<=camera.near)return [0,w,0,h];
            const m=camera.projectionMatrix.elements,d=z*z-r*r;
            const x=(1-m[8]+m[0]*z*p.x/d)*w/2,y=(1-m[9]+m[5]*z*p.y/d)*h/2;
            const a=m[0]*w*.5*r*Math.sqrt(d+p.x*p.x)/d+3;
            const b=m[5]*h*.5*r*Math.sqrt(d+p.y*p.y)/d+3;
            return [x-a,x+a,y-b,y+b];
          }
          // Cuerpo cilíndrico entre el talón y los hombros del frasco.
          const r=1.61*R;
          p.setFromMatrixPosition(item.matrixWorld);
          space.min.set(p.x-r,p.y+yc-1.05*h0,p.z-r);
          space.max.set(p.x+r,p.y+yc+1.05*h0,p.z+r);
        }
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
    function renderArea(renderer,camera,root,w,h,areas){
      let l=w,r=0,t=h,u=0;
      function include([x0,x1,y0,y1]){
        l=Math.min(l,x0);r=Math.max(r,x1);t=Math.min(t,y0);u=Math.max(u,y1);
      }
      fringe.setFromProjectionMatrix(crop.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      for(const region of areas){
        const rect=projection(region,camera,w,h);if(rect)include(rect);
      }
      if(l>=r||t>=u)return;
      // El vidrio puede desviar un rayo que partía de un píxel vecino.
      // Si se ve afectado, incluir la pared completa en la actualización.
      const affected=[];
      for(const o of fronts){
        if(renderer.software&&(renderer.fast||(!o.material.uniforms.shell&&!o.material.userData.wallMM)))continue;
        const rect=projection(o,camera,w,h);
        if(rect)affected.push(rect);
      }
      let changed=true;
      while(changed){
        changed=false;
        for(let i=affected.length-1;i>=0;i--){
          const [a,b,c,d]=affected[i];
          if(a>r||b<l||c>u||d<t)continue;
          include(affected[i]);affected.splice(i,1);changed=true;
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
        if(!o.isMesh||!o.frustumCulled||o.children.length)return;
        if(fringe.intersectsObject(o)){
          if(o.isInstancedMesh||o.isSkinnedMesh||o.morphTargetInfluences||o.userData.bathImage)return;
          if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
          if(fringe.intersectsBox(space.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)))return;
        }
        o.visible=false;skipped.push(o);
      });
      renderer.setScissor(l,t,r-l,u-t);
      renderer.setScissorTest(true);
      try{renderer.render(scene,camera)}finally{
        renderer.setScissorTest(false);
        for(const o of skipped)o.visible=true;
        skipped.length=0;
      }
    }
    return {bench,fronts,backdrop,ambient,field,spot,renderArea,grain,foot,base,glass,wall,lights,texture,random,lin,port,environment,resolution,fit};
  }
  // Elegir solo al abrir el montaje. En algunos portátiles WebGL se
  // ejecuta por software. El motor local de esos equipos usa las mismas
  // piezas y medidas, sin compilar los programas de sombreado en la CPU.
  const options=window.MetGraphics;
  const preference=options?.preference||'auto';
  const supportsCPU=typeof WebAssembly==='object'&&/^https?:$/.test(location.protocol);
  let available=false;
  studio.renderer=function(T,canvas,preserveDrawingBuffer=false,replace){
    const opt={antialias:true,alpha:false,depth:true,stencil:false,
      preserveDrawingBuffer,powerPreference:'low-power'};
    let context=null;
    try{
      for(const type of ['webgl2','webgl','experimental-webgl']){
        context=canvas.getContext(type,opt);
        if(context)break;
      }
    }catch{ /* Continuar con el equipo de dibujo disponible. */ }
    if(!context)return null;
    available=!!replace&&supportsCPU&&!!options;
    if(!available||!options.light(context)){
      try{return new T.WebGLRenderer({canvas,context,...opt})}catch{available=false}
    }
    // Un lienzo que ya tenga un contexto GL no puede recibir uno 2D.
    // Sustituirlo antes de enlazar los mandos y liberar el contexto de prueba.
    if(replace){
      const other=canvas.cloneNode(false);
      canvas.replaceWith(other);replace(other);
      try{context.getExtension('WEBGL_lose_context')?.loseContext()}catch{ /* Ya liberado. */ }
    }
    return null;
  };
  studio.graphics=function(renderer,save){
    if(available&&renderer)options.menu(!!renderer.software,save);
  };
  // Respaldo si falla WebGL o si dibuja demasiado despacio. Se mantiene
  // la cámara y el árbol de objetos, también en las mediciones y en la lupa.
  studio.software=function(T,canvas,refresh,failed){
    if(typeof WebAssembly!=='object')return null;
    let engine=null,ratio=1,width=0,height=0,stopped=false;
    const size=()=>{
      const w=Math.max(1,Math.floor(width*ratio)),h=Math.max(1,Math.floor(height*ratio));
      if(canvas.width!==w)canvas.width=w;
      if(canvas.height!==h)canvas.height=h;
    };
    const stop=error=>{
      canvas.removeAttribute('aria-busy');engine=null;
      r.info.error=String(error);
      if(stopped)return;
      stopped=true;
      if(available&&!r.preview&&!r.temporary&&!r.info.render.frame&&preference!=='webgl'){
        // Si el servidor bloquea Wasm conservar una vista 3D con WebGL.
        options.changeRenderer('webgl');return;
      }
      failed()
    };
    const r={software:true,domElement:canvas,info:{render:{frame:0}},
      capabilities:{maxVaryings:0,getMaxAnisotropy:()=>1},shadowMap:{needsUpdate:true},
      setSize(w,h){width=w;height=h;size()},
      getPixelRatio(){return ratio},setPixelRatio(v){ratio=v;if(width)size()},
      setScissor(...a){engine?.scissor(...a)},setScissorTest(v){engine?.useScissor(v)},
      render(scene,camera){
        if(!engine)return;
        try{engine.render(r,scene,camera)}catch(error){stop(error)}
      }
    };
    canvas.setAttribute('aria-busy','true');
    // Si la luz del metal llega después del primer dibujo, también hay
    // que renovar los elementos quietos de los bancos de animación continua.
    const relight=()=>{r.shadowMap.needsUpdate=true;refresh(true)};
    r.ready=import('./cpu.js?v=12').then(m=>m.create(T,canvas,relight)).then(result=>{
      engine=result;canvas.removeAttribute('aria-busy');refresh(true);return r
    }).catch(error=>{stop(error);return null});
    return r;
  };
  window.MeteoStudio=studio;
})();
