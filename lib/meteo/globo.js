/* Observación meteorológica. La cámara, las lecturas, los perfiles y el
 * transporte del viento comparten la misma transformación geográfica. */
(() => {
  'use strict';
  const W=MetWeather,C=MetCartography;
  const {by,tr}=MetData,{wrap,clamp,deg}=W;
  const TAU=2*Math.PI,minZoom=.82,maxZoom=28;
  // Centrar el globo sin que la coordenada agarrada se separe del puntero.
  // El norte sigue arriba. En el polo se elige la solución de giro más corta.
  function orient(cam,point,x,y){
    if(!point)return null;
    const d=W.distance,k=Math.sqrt(d*d-1);
    let u=(x-cam.x)/cam.r,v=(cam.y-y)/cam.r,r2=u*u+v*v;
    if(r2>1){u/=Math.sqrt(r2);v/=Math.sqrt(r2);r2=1}
    const z=(d*r2+k*k*Math.sqrt(1-r2))/(r2+k*k);
    u*=(d-z)/k;v*=(d-z)/k;
    const f=Math.asin(clamp(Math.sin(point.lat*deg)/Math.hypot(z,v),-1,1));
    const a=Math.atan2(v,z);
    const alt=wrap(((f>=0?Math.PI:-Math.PI)-f-a)/deg);
    let lat=(f-a)/deg;
    if(Math.abs(alt)<=90&&Math.abs(alt-cam.lat)<Math.abs(lat-cam.lat))lat=alt;
    lat=clamp(lat,-90,90);
    const lon=wrap(point.lon-Math.atan2(u,z*Math.cos(lat*deg)-v*Math.sin(lat*deg))/deg);
    return {lon,lat};
  }
  function globe(ui,S,handlers){
    let frame=0,windFrame=0,finishTimer=0,version=0,changing=false,dirty=false;
    let cam,active=null,level=0,w=0,h=0,top=0,bottom=0,radius=0,k=1;
    const R=C.renderer(ui.scene,()=>redraw(false)),scene=R.scene;
    ui.scene=scene;
    function canvas(after){
      const o=document.createElement('canvas');
      o.className='map-layer';o.setAttribute('aria-hidden','true');
      after.after(o);return o.getContext('2d');
    }
    const flow=canvas(scene),layer=canvas(flow.canvas);
    let coast,coastJob;
    function shores(){
      if(!coastJob)coastJob=W.fetchData('costas.bin').then(buf=>{
        coast=new Int16Array(buf);
      }).catch(e=>{coastJob=null;throw e});
      return coastJob;
    }
    const scratch={};
    const onscreen=(q,m=6)=>q?.front&&q.x>=-m&&q.x<w+m&&q.y>=-m&&q.y<h+m;
    function stroke(c,thick,a,b,extra=1.5){
      c.strokeStyle=a;c.lineWidth=thick+extra;c.stroke();
      c.strokeStyle=b;c.lineWidth=thick;c.stroke();
    }
    function lines(c,fast){
      let last=false;
      function point(lon,lat){
        const q=cam.project(lon,lat,scratch);
        if(q.front){
          if(last)c.lineTo(q.x,q.y);
          else c.moveTo(q.x,q.y);
        }
        last=q.front;
      }
      c.lineJoin='round';c.lineCap='round';
      if(S.grid){
        const z=S.view.zoom;
        const step=z<1.6?30:z<4?10:z<8?5:z<16?2:1;
        const inc=Math.min(2,step/3);
        c.beginPath();
        const spread=z>2?Math.ceil(83/z+step):180;
        const low=Math.max(-90,cam.lat-spread),high=Math.min(90,cam.lat+spread);
        const dl=Math.min(180,spread/Math.max(.02,Math.cos(Math.max(Math.abs(low),Math.abs(high))*deg)));
        for(let lon=Math.ceil((cam.lon-dl)/step)*step;lon<cam.lon+dl;lon+=step){
          last=false;
          for(let lat=low;lat<=high+inc*.01;lat+=inc)point(lon,lat);
        }
        for(let lat=Math.ceil(low/step)*step;lat<high;lat+=step){
          last=false;
          for(let lon=cam.lon-dl;lon<=cam.lon+dl+inc*.01;lon+=inc)point(lon,lat);
        }
        stroke(c,.75,'#0413234e','#f2faff5c',1);
      }
      if(S.coast&&coast){
        c.beginPath();
        for(let j=0;j<coast.length;){
          let count=coast[j++];last=false;
          while(count-->0)point(coast[j++]/160,coast[j++]/160);
        }
        stroke(c,S.view.zoom>=3?1.12:.9,'#06101fa6','#f7fcffe0',1.45);
      }
      if(!fast&&(active.mode==='mslp'||active.mode==='gh'))contours(c);
    }
    // Marching squares en pantalla. El paso es 4 hPa para las isobaras
    // y 60 m para las isohipsas. Se interrumpe el trazo bajo el relieve.
    function contours(c){
      const sea=active.mode==='mslp',step=sea?4:60;
      const cols=Math.ceil(w/6)+1,rows=Math.ceil(h/6)+1;
      const grid=new Float32Array(cols*rows);
      const key=sea?'mslp':'z'+level;
      for(let y=0,i=0;y<rows;y++)for(let x=0;x<cols;x++){
        const q=cam.invert(x*6,y*6,scratch);
        grid[i++]=q&&(sea||!W.below(q.lon,q.lat,level))?W.value(key,q.lon,q.lat)/step:NaN;
      }
      const labels=[];
      c.beginPath();
      for(let y=1;y<rows;y++)for(let x=1;x<cols;x++){
        const i=y*cols+x;
        const a=grid[i-cols-1],b=grid[i-cols],f=grid[i],d=grid[i-1];
        const high=Math.max(a,b,f,d);
        for(let t=Math.floor(Math.min(a,b,f,d))+1;t<=high;t++){
          const l=(x-1)*6,u=(y-1)*6;
          const pts=[];
          if((a<t)!==(b<t))pts.push([l+6*(t-a)/(b-a),u]);
          if((b<t)!==(f<t))pts.push([l+6,u+6*(t-b)/(f-b)]);
          if((f<t)!==(d<t))pts.push([l+6*(t-d)/(f-d),u+6]);
          if((d<t)!==(a<t))pts.push([l,u+6*(t-a)/(d-a)]);
          if(pts.length===4&&((a+b+f+d)/4<t)!==(a<t))pts.unshift(pts.pop());
          for(let j=1;j<pts.length;j+=2){
            c.moveTo(...pts[j-1]);c.lineTo(...pts[j]);
          }
          if(labels.length<24&&l>38&&l<w-32&&u>top+18&&u<h-bottom-17&&
             (x*7+y*13+t)%17===0&&labels.every(q=>Math.hypot(q.x-l,q.y-u)>104))
            labels.push({x:l,y:u,t:t*step});
        }
      }
      stroke(c,.92,'#fafbff52','#071b30a8',1.7);
      c.font='600 11px system-ui';c.textAlign='center';c.textBaseline='middle';
      for(const q of labels){
        c.lineWidth=3.3;c.strokeStyle='#eff7ffeb';c.strokeText(q.t,q.x,q.y);
        c.fillStyle='#132434';c.fillText(q.t,q.x,q.y);
      }
    }
    const highlight=['#95d8ff','#ffbf75','#62efce'];
    function markers(c){
      const labels=[];
      for(let i=0;i<3;i++){
        const s=S.points[i];if(!s)continue;
        const q=cam.project(s.lon,s.lat);if(!onscreen(q))continue;
        const x=clamp(q.x+14,17,w-17);
        let y=clamp(q.y-17,top+9,h-bottom-9);
        if(labels.some(p=>Math.abs(p.x-x)<32&&Math.abs(p.y-y)<20))y=clamp(q.y+19,top+9,h-bottom-9);
        if(labels.some(p=>Math.abs(p.x-x)<32&&Math.abs(p.y-y)<20))y=clamp(q.y-39,top+9,h-bottom-9);
        labels.push({x,y});
        c.beginPath();c.moveTo(q.x,q.y);c.lineTo(x,y);
        stroke(c,1.1,'#001324bc',highlight[i]);
        c.beginPath();c.arc(q.x,q.y,3,0,TAU);c.strokeStyle='#071426';c.lineWidth=2;c.stroke();
        c.fillStyle=highlight[i];c.fill();
        c.fillStyle='#061425e0';c.fillRect(x-13,y-9,26,18);
        c.fillStyle=highlight[i];c.font='bold 12px system-ui';c.textAlign='center';c.textBaseline='middle';
        c.fillText('P'+(i+1),x,y);
      }
      const q=cam.project(S.pin.lon,S.pin.lat);if(!onscreen(q,15))return;
      c.beginPath();c.arc(q.x,q.y,8.5,0,TAU);
      for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){
        c.moveTo(q.x+a*6,q.y+b*6);c.lineTo(q.x+a*13,q.y+b*13);
      }
      stroke(c,2,'#021120','#fff',2.4);
      c.beginPath();c.arc(q.x,q.y,2.1,0,TAU);c.fillStyle='#ff6045';c.fill();
    }
    // El divisor conserva el mismo encuadre y la hora nominal de las dos fuentes.
    const gripY=()=>top+(h-top-bottom)*.71;
    function divider(c){
      if(active.split==null)return;
      const x=w*active.split;
      c.beginPath();c.moveTo(x,0);c.lineTo(x,h);
      stroke(c,1.35,'#081932bd','#ffffff');
      const y=gripY();
      c.beginPath();c.arc(x,y,13,0,TAU);c.fillStyle='#061425e5';c.fill();
      c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();
      c.beginPath();
      for(const d of [-1,1]){
        c.moveTo(x+3*d,y-4);c.lineTo(x+7*d,y);c.lineTo(x+3*d,y+4);
      }
      c.stroke();
      c.font='650 12px system-ui';c.textBaseline='middle';c.textAlign='center';
      for(const [text,u] of [['GFS',x/2],['Meteosat',(w+x)/2]]){
        const half=Math.ceil(c.measureText(text).width/2)+8;
        if(Math.min(u,w-u)<half+2)continue;
        c.fillStyle='#061425d9';c.fillRect(u-half,top+3,2*half,22);
        c.fillStyle='#fff';c.fillText(text,u,top+14);
      }
    }
    function annotations(fast=false){
      if(!cam||!active)return;
      const c=layer;c.save();c.clearRect(0,0,w,h);
      lines(c,fast);divider(c);markers(c);c.restore();
    }
    // Desplazamiento local este/norte en la esfera con una velocidad
    // temporal de visualización común. Se detiene al interceptar el suelo.
    const tracks=[];
    let lastStep=0;
    function advance(q,dt,vector=false){
      if(!q||Math.abs(q.lat)>89.88||W.below(q.lon,q.lat,level))return false;
      const u=W.value('u'+level,q.lon,q.lat),v=W.value('v'+level,q.lon,q.lat);
      if(!Number.isFinite(u+v)||u*u+v*v<.05)return false;
      const t=dt/(6371000*deg);
      const mid=q.lat+v*t*.5;
      q.lon=wrap(q.lon+u*t/Math.max(.002,Math.cos(mid*deg)));q.lat+=v*t;
      if(Math.abs(q.lat)>89.98||(!vector&&W.below(q.lon,q.lat,level)))return false;
      return onscreen(cam.project(q.lon,q.lat,q),2);
    }
    function arrows(c,spacing=43){
      const pt={};c.save();c.beginPath();
      for(let y=spacing/2;y<h;y+=spacing)for(let x=spacing/2;x<w;x+=spacing){
        const q=cam.invert(x,y,pt);
        if(!advance(q,600,true))continue;
        const dx=q.x-x,dy=q.y-y;
        const length=Math.hypot(dx,dy);if(length<.0001)continue;
        const a=dx/length,b=dy/length;
        const r=clamp(5.5+length*2450/cam.r,5.5,spacing*.32);
        const tx=x+r*a,ty=y+r*b;
        c.moveTo(x-r*a,y-r*b);c.lineTo(tx,ty);
        const head=clamp(r*.63,3.8,5.6);
        c.moveTo(tx-head*(a+.58*b),ty-head*(b-.58*a));
        c.lineTo(tx,ty);c.lineTo(tx-head*(a-.58*b),ty-head*(b+.58*a));
      }
      c.lineCap=c.lineJoin='round';
      stroke(c,1.3,'#0214269e','#fffffff0',1.8);
      c.restore();
    }
    function moving(){
      return S.wind&&S.play&&!changing&&!!active&&!document.hidden&&
        !document.querySelector('dialog[open]')&&!document.body.classList.contains('guide-on');
    }
    function moveWind(now){
      windFrame=0;
      if(!moving())return;
      windFrame=requestAnimationFrame(moveWind);
      if(now-lastStep<31)return;
      const dt=clamp((now-lastStep)*.001,.025,.073);lastStep=now;
      const c=flow;
      c.globalCompositeOperation='destination-out';
      c.fillStyle='rgba(0,0,0,'+(1-Math.exp(-dt*2.35))+')';c.fillRect(0,0,w,h);
      c.globalCompositeOperation='source-over';c.beginPath();
      const elapsed=dt*44500/S.view.zoom*(level&&level<=500?.54:1);
      for(const q of tracks){
        if(q.life<=0){
          q.x=clamp(cam.x-cam.r,0,w)+Math.random()*Math.min(2*cam.r,w);
          q.y=clamp(cam.y-cam.r,0,h)+Math.random()*Math.min(2*cam.r,h);
          if(!cam.invert(q.x,q.y,q))continue;
          q.life=.55+1.6*Math.random();
        }
        const x=q.x,y=q.y;
        if(!advance(q,elapsed)){q.life=0;continue}
        c.moveTo(x,y);c.lineTo(q.x,q.y);
        q.life-=dt;
      }
      const alpha=active.mode==='earth'?.66:.87;
      c.globalAlpha=alpha;
      stroke(c,1.2,'#0019325a','#f6fbffcf',1.5);
      c.globalAlpha=1;
    }
    function watch(){
      if(moving()&&!windFrame){lastStep=performance.now();windFrame=requestAnimationFrame(moveWind)}
      else if(!moving()&&windFrame){cancelAnimationFrame(windFrame);windFrame=0}
    }
    function resetWind(){
      flow.clearRect(0,0,w,h);
      tracks.length=0;
      if(!changing&&active&&S.wind){
        if(S.play){
          const n=Math.min(1800,Math.ceil(Math.min(w*h,Math.PI*cam.r**2)/320));
          for(let i=0;i<n;i++)tracks.push({life:0});
        }else arrows(flow,w<450?34:43);
      }
      watch();
    }
    document.addEventListener('visibilitychange',watch);
    const modalObserver=new MutationObserver(watch);
    modalObserver.observe(document.body,{attributes:true,subtree:true,attributeFilter:['class','open']});
    function render(fast){
      if(!cam||!active)return;
      R.show(cam,w,h,fast,active,level);
      annotations(fast);resetWind();
    }
    function requestDraw(){
      frame=0;
      if(dirty){dirty=false;render(changing)}
    }
    function redraw(fast=false){
      if(!size())return;
      changing=fast;dirty=true;
      if(!frame)frame=requestAnimationFrame(requestDraw);
      clearTimeout(finishTimer);
      if(fast)finishTimer=setTimeout(()=>redraw(false),165);
      else handlers.view?.();
    }
    function size(){
      const width=scene.clientWidth,height=scene.clientHeight;
      if(width<1||height<1)return false;
      if(w!==width||h!==height||!cam){
        w=width;h=height;
        k=Math.min(devicePixelRatio||1,2,Math.sqrt(1450000/(w*h)));
        for(const c of [flow,layer]){
          c.canvas.width=Math.round(w*k);c.canvas.height=Math.round(h*k);
          c.setTransform(k,0,0,k,0,0);
        }
      }
      top=by('toolbar').offsetHeight+by('toolbar').offsetTop+3;
      bottom=by('reading').offsetHeight+10;
      const span=Math.max(h*.58,h-top-bottom);
      radius=Math.max(8,Math.min(w*.463,span*.475));
      const {lon,lat,zoom}=S.view;
      cam=W.camera(lon,lat,w/2,(h+top-bottom)/2,radius*zoom);
      return true;
    }
    const resize=new ResizeObserver(()=>redraw());
    for(const node of [scene,by('toolbar'),by('reading')])resize.observe(node);
    async function change(){
      const id=++version;
      const mode=S.mode,p=S.level,desc=C.style(mode,p);
      if(mode==='meteosat'){
        desc.hour=S.hour;desc.split=S.split;
        if(active?.mode===mode&&active.hour===desc.hour)desc.frame=active.frame;
      }
      handlers.loading?.(true);
      try{
        const jobs=[R.prepare(desc,p)];
        if(S.coast)jobs.push(shores());
        await Promise.all(jobs);
        if(id!==version)return;
        if(mode==='meteosat')desc.split=S.split;
        active=desc;level=p;
        handlers.loading?.(false);
        handlers.ready?.(active);
        redraw();
      }catch(e){
        if(id!==version)return;
        handlers.loading?.(false,e);
      }
    }
    function slide(fast=false){
      if(active?.mode!=='meteosat'||active.split==null||S.split==null)return;
      active.split=S.split;redraw(fast);
    }
    function view(lon,lat,zoom=S.view.zoom,fast=false){
      S.view={lon:wrap(lon),lat:clamp(lat,-90,90),zoom:clamp(zoom,minZoom,maxZoom)};
      redraw(fast);
    }
    function zoom(factor,x=cam.x,y=cam.y,fast=false){
      const target=clamp(factor*S.view.zoom,minZoom,maxZoom);
      const r=radius*target;
      const hit=orient({...cam,r},cam.invert(x,y),x,y);
      view(hit?.lon??cam.lon,hit?.lat??cam.lat,target,fast);
    }
    function pin(lon,lat){
      S.pin={lon:wrap(lon),lat:clamp(lat,-90,90)};
      annotations();handlers.pin?.();
    }
    const pressed=new Map();
    const relative=e=>{const box=scene.getBoundingClientRect();return {x:e.clientX-box.left,y:e.clientY-box.top}};
    function where(){
      const [a,b]=pressed.values();
      return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}:{...a,d:1};
    }
    let base,drag,sliding=null;
    const overBar=q=>active?.split!=null&&S.split!=null&&Math.abs(q.x-w*active.split)<(Math.abs(q.y-gripY())<21?23:9);
    function dragBar(e,last=false){
      S.split=clamp(Math.round(relative(e).x/w*100),1,99)/100;
      by('slice').value=Math.round(S.split*100);
      by('slice').setAttribute('aria-valuetext',by('slice').value+' % GFS');
      slide(!last);
    }
    function begin(){
      const p=where();
      base={...p,cam,anchor:cam.invert(p.x,p.y),zoom:S.view.zoom};
    }
    scene.addEventListener('pointerdown',e=>{
      if(!cam||e.button!==0||pressed.size>=2||sliding!=null)return;
      scene.setPointerCapture(e.pointerId);
      if(!pressed.size&&overBar(relative(e))){sliding=e.pointerId;dragBar(e);return}
      pressed.set(e.pointerId,relative(e));
      drag=pressed.size>1;begin();
    });
    scene.addEventListener('pointermove',e=>{
      if(e.pointerId===sliding){if(S.split!=null)dragBar(e);return}
      if(!pressed.has(e.pointerId)){
        scene.style.cursor=overBar(relative(e))?'ew-resize':'';
        return;
      }
      pressed.set(e.pointerId,relative(e));
      const p=where(),dx=p.x-base.x,dy=p.y-base.y;
      if(!drag&&Math.hypot(dx,dy)<4)return;
      drag=true;
      const zoom=clamp(base.zoom*p.d/base.d,minZoom,maxZoom);
      const q=orient({...base.cam,r:radius*zoom},base.anchor,p.x,p.y);
      if(q)view(q.lon,q.lat,zoom,true);
      else view(base.cam.lon-dx*46/base.cam.r,base.cam.lat+dy*46/base.cam.r,zoom,true);
    });
    function end(e){
      if(e.pointerId===sliding){
        sliding=null;scene.style.cursor='';
        if(S.split!=null&&e.type==='pointerup')dragBar(e,true);
        else redraw();
        return;
      }
      if(!pressed.delete(e.pointerId))return;
      if(pressed.size){begin();return}
      if(!drag&&e.type==='pointerup'){
        const {x,y}=relative(e),q=cam.invert(x,y);
        if(q)pin(q.lon,q.lat);
      }
      if(drag)redraw();
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(type,end);
    scene.addEventListener('wheel',e=>{
      if(!cam)return;
      e.preventDefault();
      const {x,y}=relative(e);
      zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?.036:.00185),-.6,.6)),x,y,true);
    },{passive:false});
    scene.addEventListener('dblclick',e=>{
      if(!cam)return;
      const {x,y}=relative(e),q=cam.invert(x,y);
      if(q)view(q.lon,q.lat,S.view.zoom*1.95);
    });
    scene.addEventListener('keydown',e=>{
      if(!cam)return;
      const s=(e.shiftKey?1:9)/S.view.zoom;
      const move={
        ArrowLeft:()=>view(cam.lon-s,cam.lat),ArrowRight:()=>view(cam.lon+s,cam.lat),
        ArrowDown:()=>view(cam.lon,cam.lat-s),ArrowUp:()=>view(cam.lon,cam.lat+s),
        Home:()=>ui.onHome?.(),Enter:()=>pin(cam.lon,cam.lat),
        '+':()=>zoom(1.45),'=':()=>zoom(1.45),'-':()=>zoom(1/1.45)
      }[e.key];
      if(move){e.preventDefault();move()}
    });
    // Para una captura, las flechas conservan la dirección incluso al
    // guardar el fichero inmediatamente después de cambiar de nivel.
    function snapshot(){
      if(!active||active.mode!==S.mode||level!==S.level||!cam||
        (active.mode==='meteosat'&&(active.hour!==S.hour||active.split!==S.split)))return null;
      changing=false;dirty=false;render(false);
      const o=document.createElement('canvas');
      const scale=Math.min(2,Math.max(1,1180/w),Math.sqrt(2700000/(w*h)));
      o.width=Math.round(w*scale);o.height=Math.round(h*scale);
      const c=o.getContext('2d',{alpha:false});
      c.setTransform(scale,0,0,scale,0,0);c.drawImage(R.output,0,0,w,h);
      if(S.wind)arrows(c,w<450?34:43);
      c.drawImage(layer.canvas,0,0,w,h);
      return o;
    }
    size();
    return {change,view,zoom,pin,redraw,annotations,resetWind,snapshot,slide,
      preload:hour=>R.frame(hour).catch(()=>{}),
      visible:s=>cam&&onscreen(cam.project(s.lon,s.lat),0),
      get style(){return active},get cam(){return cam},get hardware(){return R.hardware},dual:R.dual};
  }
  window.MetGlobe=globe;
})();
