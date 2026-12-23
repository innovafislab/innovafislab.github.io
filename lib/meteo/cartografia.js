/* Cartografía del globo. Una esfera en perspectiva, una sola pasada de
 * sombreado y una versión por CPU para equipos sin aceleración gráfica.
 * Los colores se calculan a partir de las matrices de atmosfera.js. */
(() => {
  'use strict';
  const W=MetWeather,{tr}=MetData,{clamp,link,grid,store}=W;
  const palettes={
    temp:['402974','344da3','1c85be','27aec2','49c69e','bad56b','fed451','f48939','c93834','781b46'],
    blue:['0b2148','194687','186aa4','078fba','20b4c5','59c9a8','aad36b','edcc4a','f3903d'],
    wind:['111f45','244884','0c7294','11908a','44b978','b0d45d','fbd250','f48941','c53a51','b6439a'],
    water:['4a2d21','895126','c08144','caa974','b1cc9a','54bc9d','2199a3','2677a7','373a8e'],
    pressure:['4d2385','325ea8','1285b5','34a3b0','78b798','c0c469','ebbd45','e98c35','b4492a'],
    rain:['172f4a','1968a5','0b9cc5','42c893','8bcb4e','eed348','f39e25','cf4927','95224e'],
    cloud:['081d40','19477a','326f99','518cb4','73a3c4','9fb9cd','c4d2d7','f4f3e8']
  };
  const names={
    earth:tr('Tierra y nubes','Earth and clouds'),
    temp:tr('Temperatura','Temperature'),speed:tr('Viento','Wind speed'),rh:tr('Humedad relativa','Relative humidity'),
    gh:tr('Altura geopotencial','Geopotential height'),mslp:tr('Presión al nivel del mar','Sea-level pressure'),
    water:tr('Agua precipitable','Precipitable water'),cloud:tr('Nubosidad','Cloud cover'),
    rate:tr('Tasa de precipitación','Precipitation rate'),meteosat:'Meteosat · FCI',terra:'MODIS · Terra',aqua:'MODIS · Aqua',viirs:'VIIRS · NOAA-20'
  };
  const isPhoto=mode=>mode==='meteosat'||mode==='terra'||mode==='aqua'||mode==='viirs';
  const aloft=mode=>['temp','speed','rh','gh'].includes(mode);
  const tBands=[[ -35,45],[-35,45],[-40,40],[-50,30],[-50,10],[-75,-25]];
  const zBands=[null,[-400,400],[750,1750],[2200,3400],[4600,6100],[9000,11500]];
  function style(mode,p=0){
    const j=W.levels.indexOf(p)+1;
    const range={
      temp:[...tBands[j],'°C','temp'],speed:[0,[30,30,40,50,60,90][j],'m/s','wind'],
      rh:[0,100,'%','water'],gh:[...(zBands[j]||zBands[4]),'m','pressure'],
      mslp:[960,1050,'hPa','pressure'],water:[0,60,'mm','blue'],
      cloud:[0,100,'%','cloud'],rate:[0,32,'mm/h','rain']
    }[mode];
    if(!range)return {mode,title:names[mode],photo:isPhoto(mode)};
    const [min,max,unit,key]=range;
    const colors=palettes[key].map(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)));
    const rgb=new Uint8Array(256*4);
    for(let i=0;i<256;i++){
      const n=(colors.length-1)*i/255,j=Math.min(colors.length-2,Math.floor(n));
      for(let k=0;k<3;k++)rgb[4*i+k]=Math.round(colors[j][k]+(n-j)*(colors[j+1][k]-colors[j][k]));
      rgb[4*i+3]=255;
    }
    const ratio=v=>mode==='rate'?Math.log1p(Math.max(0,v))/Math.log1p(max):(v-min)/(max-min);
    const ticks=mode==='rate'?[0,1,3,7,15,32]:Array.from({length:6},(_,i)=>min+i*(max-min)/5);
    return {mode,title:names[mode],min,max,unit,rgb,ticks,ratio,colors:palettes[key].map(h=>'#'+h)};
  }
  function reading(o,mode){
    return mode==='temp'?o.t:mode==='gh'?o.z:o[mode];
  }
  // Codificar los campos originales permite interpolar antes de calcular
  // el módulo del viento o aplicar la escala logarítmica de precipitación.
  const precision=key=>key==='gh'?1:key==='mslp'?10:100;
  function buildField(desc,p,i,mask=false){
    const size=grid[i].w*grid[i].h,d=new Uint8Array(4*size),key=desc.mode;
    const get=k=>store[k]?.[i],ps=get('ps'),h=get('z0'),land=get('land');
    const arr=get(({temp:'t'+p,rh:'r'+p,gh:'z'+p})[key]||key),u=get('u'+p),v=get('v'+p),z=get('z'+p);
    const scale=precision(key);
    for(let j=0;j<size;j++){
      if(!mask&&!desc.rgb){d[4*j+3]=Math.round(land[j]*255);continue}
      const q=32768+Math.round(mask?(ps[j]-p)*10:scale*(key==='speed'?u[j]:arr[j]));
      const s=32768+Math.round(mask?z[j]-h[j]:key==='speed'?scale*v[j]:0);
      d[4*j]=q>>>8;d[4*j+1]=q&255;
      d[4*j+2]=s>>>8;d[4*j+3]=s&255;
    }
    return d;
  }
  const sources={regional:'peninsula.webp',surface:'octubre.webp',coverage:'nubes.webp',terra:'modis-terra.webp',aqua:'modis-aqua.webp',viirs:'viirs-noaa20.webp'};
  const vsh=`
    attribute vec2 pos;
    void main(){gl_Position=vec4(pos,0.,1.);}`;
  const fsh=`
    precision highp float;
    uniform vec4 projection;
    uniform vec4 pose;
    uniform vec2 size;
    uniform float kind,split;
    uniform sampler2D topo,clouds,world,area,ramp,swath,maskWorld,maskArea;
    uniform vec4 limits;
    uniform bool inAir,detail,soft;
    const float pi=3.14159265359;
    // Vector solar aproximado para la hora nominal del análisis.
    const vec3 sun=vec3(.970885,-.069196,-.229336);
    float random(vec2 p){
      vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
    }
    vec3 space(vec2 uv,float r,float light){
      float a=clamp(r-1.,0.,1.);
      float stars=smoothstep(.9982,1.,random(floor(uv)))*.32;
      vec3 base=vec3(.012,.029,.059)+vec3(.012,.021,.028)*(1.-a)+stars;
      return base+vec3(.09,.39,.87)*(.22+.78*light)*exp(-a*115.)
        +vec3(.015,.095,.24)*exp(-a*27.)+.2*vec3(.18,.61,1.)*exp(-a*380.);
    }
    vec4 field(vec2 ll,sampler2D globalData,sampler2D localData){
      vec2 uv=vec2(fract(ll.x/360.),(90.-ll.y+.5)/181.);
      uv.x+=.5/361.-uv.x/361.;
      vec4 f=texture2D(globalData,uv);
      vec2 p=vec2(ll.x+22.,55.-ll.y);
      float m=clamp(min(min(p.x,p.y),min(41.-p.x,32.-p.y)),0.,1.);
      if(m>0.)f=mix(f,texture2D(localData,(p*4.+.5)/vec2(165.,129.)),m);
      return f;
    }
    vec2 pair(vec4 q){
      return vec2(dot(q.rg,vec2(65280.,255.)),dot(q.ba,vec2(65280.,255.)))-32768.;
    }
    vec3 atCloud(vec2 p){
      vec2 uv=(p+.5)/vec2(1440.,721.);
      return texture2D(clouds,vec2(fract(uv.x),uv.y)).rgb;
    }
    // B-spline cúbico con cuatro muestras bilineales. Solo para la vista
    // ilustrada. Las variables y toda lectura se interpolan en su malla.
    vec3 cover(vec2 uv){
      vec2 xy=uv*vec2(1440.,720.);
      if(!soft)return atCloud(xy);
      vec2 base=floor(xy),t=xy-base,u=1.-t;
      vec2 a=u*u*u/6.,d=t*t*t/6.;
      vec2 w=a+(4.-6.*t*t+3.*t*t*t)/6.;
      vec2 i=base-a/w,j=base+1.+d/(1.-w);
      return mix(mix(atCloud(j),atCloud(vec2(i.x,j.y)),w.x),
                 mix(atCloud(vec2(j.x,i.y)),atCloud(i),w.x),w.y);
    }
    void main(){
      vec2 uv=gl_FragCoord.xy,screen=vec2(uv.x,size.y-uv.y);
      vec2 p=vec2(screen.x-projection.x,projection.y-screen.y)/projection.z;
      float rr=dot(p,p),r=sqrt(rr),d=projection.w;
      vec3 eye=vec3(pose.y*pose.w,pose.x*pose.w,pose.z);
      vec3 east=vec3(-pose.x,pose.y,0.);
      vec3 north=vec3(-pose.y*pose.z,-pose.x*pose.z,pose.w);
      float k=sqrt(d*d-1.);
      float mu=sqrt(max(0.,1.-rr));
      float z=(d*rr+k*k*mu)/(rr+k*k);
      vec3 normal=eye*z+(east*p.x+north*p.y)*(d-z)/k;
      float day=dot(normal,sun);
      vec3 sky=space(screen,r,smoothstep(-.17,.72,day));
      if(rr>1.){gl_FragColor=vec4(sky,1.);return;}
      float lat=asin(clamp(normal.z,-1.,1.));
      float lon=atan(normal.y,normal.x);
      vec2 ll=vec2(lon,lat)*180./pi;
      vec2 tex=vec2(.5+lon/(2.*pi),.5-lat/pi);
      vec4 f=field(ll,world,area);
      vec3 back=texture2D(topo,tex).rgb;
      float sea=1.-f.a;
      vec3 col;
      if(kind<.5||screen.x<split){
        if(detail){
          // A nivel de suelo se reutiliza el canal de la máscara en altura.
          vec2 n=vec2(ll.x+22.,55.-ll.y),extent=vec2(41.,32.);
          vec2 b=min(n,extent-n);
          float inside=smoothstep(.0,1.3,min(b.x,b.y));
          if(inside>0.)back=mix(back,texture2D(maskWorld,n/extent).rgb,inside);
        }
        float lit=smoothstep(-.1,.12,day);
        float brightness=.24+.76*sqrt(max(day,0.));
        vec3 base=back*vec3(1.03,1.07,1.10)+vec3(.003,.018,.036);
        base+=vec3(.014,.054,.096)*sea;
        vec3 v=normalize(eye*d-normal);
        float gleam=max(0.,dot(normal,normalize(sun+v)));
        float shine=.33*pow(gleam,95.)+.11*pow(gleam,25.);
        base+=vec3(.97,.89,.73)*sea*shine;
        // Nubosidad baja, media y alta del mismo análisis. Se aproxima el
        // espesor óptico para esta vista ilustrativa. El mapa cuantitativo
        // usa directamente la cobertura total de la columna.
        vec3 frac=cover(tex);
        vec2 shift=vec2(dot(sun,vec3(-sin(lon),cos(lon),0.)),dot(sun,vec3(sin(lat)*cos(lon),sin(lat)*sin(lon),-cos(lat))));
        shift*=vec2(.00033/max(.26,cos(lat)),.00066)/max(.37,day);
        vec3 litSide=cover(tex+shift*.55);
        vec3 shaded=vec3(cover(tex+shift*.32).r,cover(tex+shift*.8).g,cover(tex+shift*1.35).b);
        vec3 density=smoothstep(vec3(.045),vec3(.99),frac)*vec3(.78,.74,.57);
        vec3 weight=vec3((1.-density.b)*(1.-density.g),1.-density.b,1.)*density;
        float coverage=dot(weight,vec3(1.));
        float cloudShadow=dot(shaded,vec3(.21,.17,.13));
        float edgeLight=dot(frac-litSide,vec3(.20,.20,.27));
        float bright=dot(weight,vec3(.89,.97,1.08));
        vec3 snow=vec3(.960,.972,.996)*(bright*(1.+edgeLight)+.038*dot(weight,frac));
        col=base*(1.-coverage)*(1.-cloudShadow)+snow;
        col*=brightness*lit+vec3(.065,.098,.16)*(1.-lit);
        vec3 air=vec3(.095,.284,.582)*(.08+.92*lit);
        col+=air*(.19+pow(1.-mu,2.4)*.87);
        col=mix(col,vec3(.81,.914,1.),(.19+.66*lit)*pow(1.-mu,8.));
        col+=vec3(.092,.042,.016)*exp(-abs(day)*19.);
      }else if(kind<1.5){
        vec2 data=pair(f)*limits.z;
        float value=limits.w>1.5?log(1.+max(0.,data.x)):limits.w>.5?length(data):data.x;
        float a=clamp((value-limits.x)/(limits.y-limits.x),0.,1.);
        vec2 ground=vec2(10.);
        if(inAir)ground=pair(field(ll,maskWorld,maskArea));
        vec3 tint=texture2D(ramp,vec2((a*255.+.5)/256.,.5)).rgb;
        float terrain=dot(back,vec3(.23,.66,.11));
        col=tint*(.94+.10*terrain);
        if(min(ground.x,ground.y)<-.01){
          float stripe=step(.73,fract((screen.x+screen.y)*.105));
          col=vec3(.17,.20,.25)+.28*back+.066*stripe;
        }
        col*=.97+.03*mu;
        col+=vec3(.16,.28,.35)*pow(1.-mu,5.);
      }else{
        vec2 q=kind>2.5?tex:vec2((ll.x+14.)/23.,(47.-ll.y)/15.);
        if(q.x>=0.&&q.x<=1.&&q.y>=0.&&q.y<=1.){
          col=texture2D(swath,q).rgb;
          if(kind>2.5&&abs(ll.y)>51.&&dot(col,vec3(1.))<.095){
            float hatch=.045*step(.77,fract((screen.x-screen.y)*.0833));
            col=vec3(.18,.21,.25)+hatch;
          }
        }
        else col=back*.36+vec3(.044,.075,.132);
      }
      float edge=clamp((1.-r)*projection.z+.37,0.,1.);
      gl_FragColor=vec4(mix(sky,col,edge),1.);
    }`;


  function device(gl){
    const program=gl.createProgram();
    function shader(code,type){
      const o=gl.createShader(type);
      gl.shaderSource(o,code);gl.compileShader(o);
      if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));
      gl.attachShader(program,o);
    }
    shader(vsh,gl.VERTEX_SHADER);shader(fsh,gl.FRAGMENT_SHADER);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const quad=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'pos');
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const unit=name=>gl.getUniformLocation(program,name);
    const projection=unit('projection'),pose=unit('pose'),kind=unit('kind'),size=unit('size'),split=unit('split');
    const slots=['topo','clouds','world','area','ramp','swath','maskWorld','maskArea'],textures=[];
    const id=gl.TEXTURE_2D;
    for(const [i,name] of slots.entries()){
      textures[i]=gl.createTexture();
      gl.uniform1i(unit(name),i);gl.activeTexture(gl.TEXTURE0+i);
      gl.bindTexture(id,textures[i]);
      gl.texParameteri(id,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(id,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(id,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(id,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(id,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
    }
    function upload(i,arr,w,h){
      gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(id,textures[i]);
      if(arr.data){
        if(arr.width<=gl.getParameter(gl.MAX_TEXTURE_SIZE)){
          gl.texImage2D(id,0,gl.RGBA,arr.width,arr.height,0,gl.RGBA,gl.UNSIGNED_BYTE,arr.data);
          return;
        }
        const plane=document.createElement('canvas');
        plane.width=arr.width;plane.height=arr.height;
        plane.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(arr.data.buffer),arr.width,arr.height),0,0);
        arr=plane;
      }
      if(w)gl.texImage2D(id,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,arr);
      else{
        const max=gl.getParameter(gl.MAX_TEXTURE_SIZE);
        if(arr.width>max){
          const c=document.createElement('canvas');
          c.width=max;c.height=Math.round(max*arr.height/arr.width);
          c.getContext('2d').drawImage(arr,0,0,c.width,c.height);arr=c;
        }
        gl.texImage2D(id,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,arr);
      }
    }
    let fieldId='',topo,clouds,photo,regional;
    function draw(cam,w,h,k,desc,level,images,fast){
      if(images.surface&&topo!==images.surface){topo=images.surface;upload(0,topo)}
      if(images.coverage&&clouds!==images.coverage){clouds=images.coverage;upload(1,clouds)}
      const frame=desc.frame||images[desc.mode];
      if(desc.photo&&frame&&photo!==frame){photo=frame;upload(5,photo)}
      const code=desc.mode+level+(desc.split!=null?'+':'');
      if(fieldId!==code){
        if(level)regional=null;
        const needsField=desc.mode!=='meteosat'||desc.split!=null;
        if(needsField)for(const mask of (level?[false,true]:[false]))for(let i=0;i<2;i++){
          let data=buildField(desc,level,i,mask);
          const {w,h}=grid[i];
          if(i===0){
            // Añade la columna de 0° para interpolar sin costura en Greenwich.
            const loop=new Uint8Array(4*(w+1)*h);
            for(let y=0;y<h;y++){
              const offset=y*w*4;
              loop.set(data.subarray(offset,offset+w*4),4*y*(w+1));
              loop.set(data.subarray(offset,offset+4),4*(y*(w+1)+w));
            }
            data=loop;
          }
          upload((mask?6:2)+i,data,w+(i===0?1:0),h);
        }
        gl.uniform1i(unit('inAir'),level?1:0);
        if(desc.rgb){
          const method=desc.mode==='rate'?2:desc.mode==='speed'?1:0;
          gl.uniform4f(unit('limits'),desc.min,method===2?Math.log1p(desc.max):desc.max,1/precision(desc.mode),method);
          upload(4,desc.rgb,256,1);
        }
        fieldId=code;
      }
      const shade=desc.mode==='earth'||desc.split!=null;
      if(shade&&images.regional&&regional!==images.regional){
        regional=images.regional;upload(6,regional);
      }
      gl.uniform1i(unit('detail'),shade&&regional?1:0);
      gl.uniform1i(unit('soft'),shade&&!fast&&cam.r>Math.min(w,h)*.73/k?1:0);
      const a=cam.lon*W.deg;
      gl.viewport(0,0,w,h);
      gl.uniform2f(size,w,h);gl.uniform1f(kind,desc.mode==='viirs'?3:desc.photo?2:desc.rgb?1:0);
      gl.uniform1f(split,(desc.split??0)*w);
      gl.uniform4f(pose,Math.sin(a),Math.cos(a),cam.s,cam.c);
      gl.uniform4f(projection,cam.x*k,cam.y*k,cam.r*k,W.distance);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    return {draw};
  }
  // Vía de reserva. La esfera, la proyección inversa y las lecturas son
  // las mismas. Se vuelve a pintar solo al mover el mapa o cambiar de capa.
  function raster(ctx){
    const cache=new WeakMap();
    function pixels(img){
      if(!img)return null;
      if(img.data)return img;
      if(cache.has(img))return cache.get(img);
      const c=document.createElement('canvas');
      c.width=img.width;c.height=img.height;
      const a=c.getContext('2d',{willReadFrequently:true});
      a.drawImage(img,0,0);
      const p=a.getImageData(0,0,c.width,c.height);cache.set(img,p);return p;
    }
    // Equivalente a una lectura LINEAR. El centro de un píxel está en
    // el entero correspondiente, con continuidad de longitud en el globo.
    function sample(o,x,y,v,loop=false){
      const w=o.width,d=o.data;
      if(loop){if(x<0)x+=w;else if(x>=w)x-=w}
      else x=clamp(x,0,w-1);
      y=clamp(y,0,o.height-1);
      const ix=x|0,iy=y|0,a=x-ix,b=y-iy;
      const i=4*(iy*w+ix),j=ix<w-1?i+4:loop?i-4*(w-1):i;
      const line=iy<o.height-1?4*w:0;
      for(let k=0;k<3;k++){
        const s=d[i+k]*(1-a)+d[j+k]*a,t=d[i+k+line]*(1-a)+d[j+k+line]*a;
        v[k]=s+b*(t-s);
      }
    }
    const aa=[0,0,0],ab=[0,0,0],ba=[0,0,0],bb=[0,0,0];
    function cover(o,x,y,v){
      const u=Math.floor(x),w=Math.floor(y),p=x-u,q=y-w;
      const a=(1-p)*(1-p)*(1-p)/6,b=(1-q)*(1-q)*(1-q)/6;
      const m=a+(4-6*p*p+3*p*p*p)/6,n=b+(4-6*q*q+3*q*q*q)/6;
      const x0=u-a/m,y0=w-b/n,x1=u+1+p*p*p/(6*(1-m)),y1=w+1+q*q*q/(6*(1-n));
      sample(o,x0,y0,aa,true);sample(o,x1,y0,ba,true);
      sample(o,x0,y1,ab,true);sample(o,x1,y1,bb,true);
      for(let k=0;k<3;k++)v[k]=(aa[k]*m+ba[k]*(1-m))*n+(ab[k]*m+bb[k]*(1-m))*(1-n);
    }
    const smooth=x=>x*x*(3-2*x);
    const base=[0,0,0],tile=[0,0,0],frac=[0,0,0],shade=[0,0,0];
    function draw(cam,w,h,k,desc,level,images,fast){
      const a=ctx.createImageData(w,h),pixelsOut=a.data,g={},rgb=desc.rgb;
      const topo=pixels(images.surface),cloud=pixels(images.coverage),band=pixels(desc.frame||images[desc.mode]);
      const split=(desc.split??0)*w,regional=pixels(images.regional);
      const cx=cam.x*k,cy=cam.y*k,inv=1/((cam.r*k)**2);
      const soft=!fast&&cam.r>Math.min(w,h)*.73/k;
      const name=({temp:'t'+level,rh:'r'+level,gh:'z'+level})[desc.mode]||desc.mode;
      const val=W.value;
      for(let j=0,i=0;j<h;j++)for(let x=0;x<w;x++,i+=4){
        pixelsOut[i]=4;pixelsOut[i+1]=12;pixelsOut[i+2]=24;pixelsOut[i+3]=255;
        const pos=cam.invert((x+.5)/k,(j+.5)/k,g);
        if(!pos){
          const h=Math.sqrt(((x+.5-cx)**2+(j+.5-cy)**2)*inv)-1;
          if(h<.24){
            const a=.48*Math.exp(-h*110)+.18*Math.exp(-h*24)+.23*Math.exp(-h*375);
            pixelsOut[i]+=32*a;pixelsOut[i+1]+=112*a;pixelsOut[i+2]+=239*a;
          }
          continue;
        }
        const {lon,lat}=g,photo=x+.5<split?null:band;
        const u=.5+lon/360,v=.5-lat/180;
        if(rgb){
          if(level&&W.below(lon,lat,level)){
            const add=(j+x)%12<3?18:0;
            pixelsOut[i]=48+add;pixelsOut[i+1]=60+add;pixelsOut[i+2]=76+add;continue;
          }
          const q=desc.mode==='speed'?Math.hypot(val('u'+level,lon,lat),val('v'+level,lon,lat)):val(name,lon,lat);
          const l=4*Math.round(clamp(desc.ratio(q))*255);
          for(let j=0;j<3;j++)pixelsOut[i+j]=rgb[l+j];
        }else if(photo&&desc.mode==='viirs'){
          sample(photo,u*photo.width-.5,v*photo.height-.5,base,true);
          const gap=Math.abs(lat)>51&&base[0]+base[1]+base[2]<24;
          for(let n=0;n<3;n++)pixelsOut[i+n]=gap?46+n*9+(Math.abs(x-j)%12<3?11:0):base[n];
        }else if(photo&&lon>=-14&&lon<=9&&lat<=47&&lat>=32){
          sample(photo,(lon+14)*photo.width/23-.5,(47-lat)*photo.height/15-.5,base);
          for(let k=0;k<3;k++)pixelsOut[i+k]=base[k];
        }else if(topo){
          sample(topo,u*topo.width-.5,v*topo.height-.5,base,true);
          if(photo){
            for(let k=0;k<3;k++)pixelsOut[i+k]=base[k]*.36+[11,19,34][k];
            continue;
          }
          if(regional){
            const r=lon+22,t=55-lat,edge=Math.min(r,t,41-r,32-t);
            if(edge>0){
              const a=smooth(clamp(edge/1.3));
              sample(regional,r/41*regional.width-.5,t/32*regional.height-.5,tile);
              for(let k=0;k<3;k++)base[k]+=a*(tile[k]-base[k]);
            }
          }
          const la=lat*W.deg,ca=Math.cos(la),sa=Math.sin(la),t=(lon+4.0766)*W.deg;
          const day=ca*.973*Math.cos(t)-sa*.229;
          const lit=smooth(clamp((day+.1)/.22));
          const light=(.24+.76*Math.sqrt(Math.max(day,0)))*lit;
          let sun=0,transmit=1;
          if(cloud){
            const px=u*cloud.width,py=v*(cloud.height-1);
            if(soft)cover(cloud,px,py,frac);
            else sample(cloud,px,py,frac,true);
            const s=.476/Math.max(.37,day);
            sample(cloud,px-s*.973*Math.sin(t)/Math.max(.26,ca),py+s*(.973*sa*Math.cos(t)+.229*ca),shade,true);
            const lo=smooth(clamp((frac[0]-11.475)/240.975))*.78;
            const mid=smooth(clamp((frac[1]-11.475)/240.975))*.74;
            const hi=smooth(clamp((frac[2]-11.475)/240.975))*.57;
            const a=(1-hi)*(1-mid)*lo,b=(1-hi)*mid;
            transmit=(1-a-b-hi)*(1-(.21*shade[0]+.17*shade[1]+.13*shade[2])/255);
            const rim=(.11*(frac[0]+frac[1]-shade[0]-shade[1])+.15*(frac[2]-shade[2]))/255;
            sun=(.89*a+.97*b+1.08*hi)*255*(1+rim)+.038*(a*frac[0]+b*frac[1]+hi*frac[2]);
          }
          const q=1-Math.sqrt(Math.max(0,1-((x+.5-cx)**2+(j+.5-cy)**2)*inv));
          const haze=(.19+.87*Math.pow(q,2.4))*(.08+.92*lit);
          const rim=(.19+.66*lit)*q**8;
          const sea=base[0]<14&&base[1]<18?1:0;
          for(let n=0;n<3;n++){
            const air=(base[n]*[1.03,1.07,1.10][n]+[.76,4.59,9.18][n]+sea*[3.57,13.77,24.48][n])*transmit+
              [.96,.972,.996][n]*sun;
            const c=air*(light+[.065,.098,.16][n]*(1-lit))+haze*[24,72,148][n];
            pixelsOut[i+n]=c+rim*([207,233,255][n]-c);
          }
        }
      }
      ctx.putImageData(a,0,0);
    }
    return {draw};
  }
  function renderer(scene,restore){
    let graphics,gl,hardware=false;
    const queue={},images={};
    try{
      gl=scene.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,
        preserveDrawingBuffer:true,powerPreference:'low-power'});
      if(gl){
        graphics=device(gl);hardware=true;
        scene.addEventListener('webglcontextlost',e=>e.preventDefault());
        scene.addEventListener('webglcontextrestored',()=>{
          graphics=device(gl);restore();
        });
      }
    }catch{
      if(gl){
        const copy=scene.cloneNode(true);scene.replaceWith(copy);scene=copy;
      }
    }
    if(!hardware)graphics=raster(scene.getContext('2d',{alpha:false}));
    function image(id){
      if(queue[id])return queue[id];
      function ordinary(){return new Promise((resolve,reject)=>{
        const im=new Image();
        im.onload=()=>{images[id]=im;resolve(im)};
        im.onerror=()=>{delete queue[id];reject(Error(sources[id]))};
        im.src=link+sources[id];
      })}
      queue[id]=id==='coverage'?W.fetchData('cielo.bin').then(W.decodeSky)
        .then(sky=>images.coverage=sky).catch(ordinary):ordinary();
      return queue[id];
    }
    // El descriptor activo conserva su imagen hasta tener lista la siguiente.
    // Una sola hora en espera evita retener las 24 imágenes decodificadas.
    let ahead;
    function frame(hour){
      if(ahead?.hour===hour)return ahead.job;
      const path=link+'mtg-'+String(hour).padStart(2,'0')+'.webp';
      const im=new Image();
      const job=new Promise((resolve,reject)=>{
        im.onload=()=>resolve(im);
        im.onerror=()=>{if(ahead?.im===im)ahead=null;reject(Error(path))};
        im.src=path;
      });
      ahead={hour,job,im};
      return job;
    }
    function prepare(desc,p){
      const {mode,hour,split}=desc;
      const jobs=[image('surface')];
      if(mode==='meteosat'){
        // La foto y su hora son independientes del modelo GFS. En la
        // comparación se utiliza la máscara de tierra para el brillo del mar.
        if(split!=null)jobs.push(W.load('superficie',['land']));
      }else{
        const values=W.fields.superficie.slice(0,8);
        if(['cloud','water','rate'].includes(mode))values.push(mode);
        jobs.push(W.load('superficie',values));
      }
      if(mode==='earth'||split!=null)jobs.push(image('coverage'));
      if(mode==='meteosat'){
        if(!desc.frame)jobs.push(frame(hour).then(im=>{desc.frame=im}));
      }else if(isPhoto(mode))jobs.push(image(mode));
      if(p)jobs.push(W.load('perfiles',['t'+p,'z'+p]),W.load('altura',['u'+p,'v'+p,'r'+p]));
      return Promise.all(jobs);
    }
    let tiled=false;
    function show(cam,w,h,fast,desc,p){
      if(!w||!h||gl?.isContextLost())return;
      const zoom=Math.min(hardware?1.8:1,devicePixelRatio||1);
      const budget=hardware?(fast?510000:1570000):(fast?47500:365000);
      const k=Math.min(zoom,Math.sqrt(budget/(w*h)));
      const u=Math.max(1,Math.round(w*k)),v=Math.max(1,Math.round(h*k));
      if(scene.width!==u||scene.height!==v){scene.width=u;scene.height=v}
      const field=desc.mode==='earth'||desc.split!=null;
      const scale=cam.r/Math.min(w,h);
      if(!tiled&&field&&!fast&&scale>.85&&Math.abs(cam.lat-39)<16+46/scale&&
          Math.abs(W.wrap(cam.lon+1.5))<21+64/scale){
        // Una ampliación regional es opcional, incluso al fallar la conexión.
        tiled=true;image('regional').then(restore).catch(()=>{});
      }
      graphics.draw(cam,u,v,k,desc,p,images,fast);
    }
    return {scene,hardware,prepare,show,frame};
  }
  window.MetCartography={names,isPhoto,aloft,style,reading,renderer};
})();
