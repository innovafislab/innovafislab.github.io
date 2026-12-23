/* Óptica de los dos termómetros de líquido orgánico. El bulbo y el
 * capilar son coaxiales. La escala se graba en la superficie exterior
 * y la imagen del menisco se forma al atravesar el vidrio (n = 1,47). */
(() => {
  'use strict';
  function stem(B,g,wall,spirit,config){
    const {T,mesh,live,mat,cyl,turn}=B;
    const {radius,bore,neck,first,end,index=1.47,sections=1}=config;
    const enamel=mat(0xebeade,.51,.01);
    const length=end-first,mid=(end+first)*.5;
    // Banda de esmalte blanco fundida con la varilla en la cara opuesta
    // al observador. El canto sigue el perfil circular del vidrio.
    const sector=new T.Shape(),r=radius*.82;
    const limit=Math.asin(.51/r);
    sector.absarc(0,0,r,Math.PI+limit,2*Math.PI-limit,false);
    sector.closePath();
    const backing=new T.ExtrudeGeometry(sector,{depth:length,steps:sections,curveSegments:9,bevelEnabled:false});
    backing.rotateX(Math.PI*.5);
    mesh(g,backing,enamel,0,end,0);
    // Malla de respaldo para los equipos sin aceleración y los movimientos
    // con resolución reducida. No necesita otra imagen del termómetro.
    const rr=bore*index;
    const channel=(r,h,coat,y,z,n=14)=>mesh(g,new T.CylinderGeometry(r,r,h,n,sections,true),coat,0,y,z);
    channel(rr*1.35,length,mat(0x8e9691,.5),mid,-.49).scale.z=.25;
    channel(rr*1.06,length,mat(0xe4e4d8,.54),mid,-.43).scale.z=.13;
    const line=live(channel(rr,1,spirit,neck,0,22));
    const top=[];
    for(let i=0;i<=12;i++){
      const a=i/12*Math.PI*.5;
      top.push([rr*Math.sin(a),bore*(1-Math.cos(a))]);
    }
    top.push([rr,-.03]);top.reverse();
    const cap=live(turn(g,top,spirit,0,neck,0,24));
    line.userData.noFilm=cap.userData.noFilm=true;
    line.castShadow=cap.castShadow=false;
    const pane=wall.children[1].material,fill={value:neck};
    // Solo se traza el rayo que cruza este pequeño cilindro. La longitud
    // recorrida dentro del capilar determina el color de la columna.
    Object.assign(pane.uniforms,{
      stemSpec:{value:new T.Vector4(radius,bore,first,end)},
      eta:{value:1/index},fillMM:fill
    });
    pane.extensions.derivatives=true;
    pane.vertexShader='varying float stemY;\n'+pane.vertexShader.replace('wp=p.xyz;', 'wp=p.xyz; stemY=position.y;');
    pane.fragmentShader=pane.fragmentShader.replace('uniform vec4 film;',`
      varying float stemY;
      uniform vec4 stemSpec;
      uniform float eta,fillMM;
      uniform vec4 film;`).replace('gl_FragColor=vec4(c,f);',`
      if(stemY>=stemSpec.z && stemY<=stemSpec.w && abs(N.y)<.2){
        float rad=stemSpec.x, tubeR=stemSpec.y;
        vec2 entry=rad*normalize(N.xz);
        vec3 ray=refract(-V,N,eta);
        float q=1./max(.0001,dot(ray.xz,ray.xz));
        float nearT=-dot(entry,ray.xz)*q;
        float z=stemY+ray.y*nearT;
        float b=dot(entry,vec2(-ray.z,ray.x))*sqrt(q);
        float shoulder=abs(b);
        float u=clamp(b/tubeR,-1.,1.);
        float path=sqrt(max(0.,1.-u*u));
        float pixel=.007,dy=.007;
        #if __VERSION__ >= 300 || defined(GL_OES_standard_derivatives)
          pixel=max(pixel,.56*fwidth(b));
          dy=max(dy,.56*fwidth(z));
        #endif
        float wet=fillMM+(.97* tubeR)*(1.-path)-z;
        float endDye=smoothstep(-dy,dy,wet);
        float tube=1.-smoothstep(tubeR-pixel,tubeR+pixel,shoulder);
        float left=1.-smoothstep(tubeR*1.31-pixel,tubeR*1.43+pixel,shoulder);
        float side=clamp(.5+.5*ray.x,-.1,1.);
        float look=-ray.z*sqrt(q);
        float glare=smoothstep(.86,.95,abs(dot(normalize(N.xz),vec2(-.76,.65))));
        float sheen=pow(max(0.,-dot(ray.xz,vec2(.21,1.))),8.);
        vec3 core=vec3(.895,.897,.848)*(.96+.083*side+.042*sheen);
        // La banda blanca no llega al contorno. Los dos últimos
        // décimos de la vista transmiten el canto y las luces de la sala.
        float limb=abs(dot(normalize(N.xz),normalize(vec2(-V.z,V.x))));
        float strip=smoothstep(.625,.853,limb);
        float edgeDark=1.-smoothstep(.0,.116,abs(limb-.828));
        core*=1.-.125*strip-.18*edgeDark;
        core+=.045*glare;
        core=mix(core,clamp(.24+h*.58,.18,.99),strip*.42);
        vec2 uv=vec2(N.x*1.94+N.z*.62,stemY*.019);
        core+=.014*(texture2D(noiseMap,uv).rgb-.5);
        core=mix(core,vec3(.39,.45,.44),.6*left);
        vec3 pigment=vec3(.29,.018,.022)+vec3(.506,.03,.027)*path;
        pigment*=.66+.34*smoothstep(-.02,tubeR,wet);
        float flash=exp(-106.*(u+.54)*(u+.54));
        pigment+=vec3(.28,.225,.171)*flash;
        pigment+=vec3(.39,.33,.32)*exp(-9.*pow(abs(wet)/tubeR,2.)-12.*(u+.32)*(u+.32));
        vec3 liquid=mix(vec3(.92,.924,.877),pigment,endDye);
        core=mix(core,liquid,tube);
        // Reflejos alargados de una ventana y de los difusores a ambos lados.
        float right=1.-smoothstep(.026,.119,abs(R.x-.992));
        float upright=1.-smoothstep(.013,.109,abs(R.x+.916));
        float flare=(.21*right+.39*upright)*smoothstep(.28,.92,R.z+.7);
        flare+=.37*(1.-smoothstep(.0,.029,abs(limb-.867)));
        core=mix(core,vec3(.99,1.,1.),min(.8,flare));
        // El esmalte oculta la columna si se mira la varilla por detrás.
        float backT=(-.51-entry.y)/(abs(ray.z)<.00001?.00001:ray.z);
        float x=abs(entry.x+backT*ray.x);
        float opal=(1.-smoothstep(.775*rad,.83*rad,x))*step(.0,backT)*step(backT,2.*nearT);
        float mask=max(opal,left*smoothstep(-.42,.05,look));
        core=mix(vec3(.83,.839,.797)*(.89+.11*a),core,smoothstep(-.32,.08,look));
        float clear=1.-f;
        c=mix(c,core,mask*clear/max(.0001,f+mask*clear));
        f+=mask*clear;
      }
      gl_FragColor=vec4(c,f);`);
    function set(y){
      fill.value=y;
      line.position.y=(neck+y)*.5;line.scale.y=y-neck;
      cap.position.y=y;
    }
    return {set,cap,line};
  }
  function print(B,g,r,h,y,span,draw,quality=10,ro=3){
    const {texture,mesh,flat,T}=B;
    const w=r*span;
    const tex=texture(Math.round(w*quality),Math.min(4096,Math.round(h*quality)),(c,W,H)=>{
      c.scale(W/w,H/h);draw(c,w,h);
    });
    const ink=flat(0xffffff,{map:tex,transparent:true,depthWrite:false,side:T.FrontSide});
    const o=mesh(g,new T.CylinderGeometry(r,r,h,40,ro===3?Math.ceil(h/18):1,true,-span/2,span),ink,0,y,0,false);
    o.renderOrder=ro;return o;
  }
  window.MetStem={stem,print};
})();
