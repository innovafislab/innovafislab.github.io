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
      draw(c.getContext('2d'), w, h);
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
    const floorColor = new T.Color(dark ? '#323d49' : '#d6d7d4');
    const airColor = new T.Color(dark ? '#141e2b' : '#abc1d3');
    scene.background = airColor;
    const lights = {point:{value:vec(0,0,0)}, intensity:{value:0}, color:{value:new T.Color('#ffd594')}};
    const uniforms = {paper:{value:floorColor},sky:{value:airColor},noiseMap:{value:grain},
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
      'uniform float power;',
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
      'return t;}'
    ].join('\n')+'\n';
    const bench = new T.Mesh(new T.PlaneGeometry(32,32), new T.ShaderMaterial({
      uniforms, vertexShader:vs, toneMapped:false,
      fragmentShader:env+[
        'void main(){vec2 p=wp.xz;',
        'float d=length(p);',
        'vec3 n=texture2D(noiseMap,p*1.35).rgb-.5;',
        'vec3 f=texture2D(noiseMap,p*.14).rgb-.5;',
        'float g=dot(n,vec3(.040,.024,.016))+dot(f,vec3(.016,.011,.006));',
        'g+=.009*(texture2D(noiseMap,vec2(p.x*.009,p.y*5.)).x-.5);',
        'vec3 v=normalize(cameraPosition-wp);',
        'float k=.96+.11*exp(-dot(p+vec2(.34,.18),p+vec2(.34,.18))*2.4)-.09*smoothstep(.5,2.,d);',
        'float gloss=pow(max(0.,dot(v,normalize(vec3(.64,.42,.71)))),22.);',
        'vec3 c=paper*(k+g)+.056*gloss*vec3(.91,.97,1.);',
        'vec3 l=lamp-wp;',
        'float pool=power*max(0.,l.y)/max(.08,length(l))*exp(-dot(l.xz,l.xz)*21.);',
        'c+=shine*pool*.34;',
        'gl_FragColor=vec4(mix(c,sky,smoothstep(1.05,4.,d)),1.);}'
      ].join('\n')
    }));
    bench.rotation.x=-Math.PI/2;
    bench.userData.noFit=true;
    scene.add(bench);
    // ShadowMaterial conserva el alfa de la sombra. El tablero recibe además
    // penumbra ambiental bajo los apoyos y una cáustica en cada fondo de vidrio.
    const shade = new T.Mesh(new T.PlaneGeometry(3.2,3.2),new T.ShadowMaterial({
      transparent:true,depthWrite:false,opacity:dark?.26:.128, color:0x101925
    }));
    shade.rotation.x = -Math.PI/2; shade.position.y=.000035;
    shade.receiveShadow=true; shade.userData.noFit=true;
    shade.renderOrder=-5; scene.add(shade);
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
          'vec3 L=lamp-wp;float r=dot(R,normalize(L));',
          'h+=power*shine*(6.*smoothstep(.955,.9999,r)+1.2*pow(max(0.,r),16.));',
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
    // una sola vez por cuadro, después de los sólidos y de las caras internas.
    // No se necesita un segundo render de la escena ni una textura por vaso.
    let background=null,lastFrame=-1;
    const origin=new T.Vector2(),size=new T.Vector2();
    function refractWall(o,mm){
      const mat=o.material;
      const scale={value:new T.Vector2()},backgroundMap={value:null};
      Object.assign(mat.uniforms,{backgroundMap,pixelSize:{value:new T.Vector2()},gain:scale});
      const {pixelSize}=mat.uniforms;
      mat.fragmentShader=mat.fragmentShader
        .replace('uniform vec4 film;', 'uniform sampler2D backgroundMap; uniform vec2 pixelSize,gain; uniform vec4 film;')
        .replace('gl_FragColor=vec4(c,f);',[
          'vec3 D = refract(-V,N,0.679);',
          'vec3 bend = (mat3(viewMatrix)*(D+V))/max(.6,-dot(D,N));',
          'vec2 offset = gain * bend.xy * gl_FragCoord.w;',
          'vec2 uv=gl_FragCoord.xy*pixelSize;',
          'vec3 behind=texture2D(backgroundMap,clamp(uv+offset,vec2(.001),vec2(.999))).rgb;',
          'gl_FragColor=vec4(mix(behind,c,f),1.);'
        ].join('\n'));
      o.onBeforeRender=(renderer,scene,camera)=>{
        renderer.getDrawingBufferSize(size);
        const {x:w,y:h}=size;
        if(!background||w!==background.image.width||h!==background.image.height){
          if(background)background.dispose();
          background=new T.DataTexture(null,w,h,T.RGBFormat);
          background.minFilter=background.magFilter=T.LinearFilter;
          background.needsUpdate=true;lastFrame=-1;
        }
        if(lastFrame!==renderer.info.render.frame){
          renderer.copyFramebufferToTexture(origin,background);
          lastFrame=renderer.info.render.frame;
        }
        backgroundMap.value=background;
        pixelSize.value.set(1/w,1/h);
        const p=camera.projectionMatrix.elements;
        scale.value.set(mm*.0005*p[0],mm*.0005*p[5]);
      };
    }
    function wall(parent,geo,opts={}) {
      const g=new T.Group();
      for (const back of [true,false]) {
        const mat=glass(back?{...opts,side:T.BackSide,a0:(opts.a0??.042)*.45,a1:(opts.a1??.65)*.7}:opts);
        const b=new T.Mesh(geo,mat);
        b.renderOrder=(opts.ro??6)+(back?0:1); g.add(b);
        if(opts.wallMM&&!back)refractWall(b,opts.wallMM);
      }
      if(parent)parent.add(g);return g;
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
    function environment(ready,resource='luz') {
      const envMap=new T.TextureLoader().load('lib/meteo/'+resource+'.webp',ready);
      envMap.mapping=T.CubeUVReflectionMapping;
      envMap.encoding=T.RGBM7Encoding;
      envMap.minFilter=envMap.magFilter=T.LinearFilter;
      envMap.generateMipmaps=false;
      scene.environment=envMap;
      return envMap;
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
    return {bench,grain,foot,base,glass,wall,lights,texture,random,lin,port,environment,fit};
  }
  window.MeteoStudio=studio;
})();
