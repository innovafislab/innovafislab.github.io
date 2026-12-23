/* Alternativa cuando no funcionan ni WebGL ni WebAssembly. La vista se obtuvo del propio
 * montaje. Se proyectan las lecturas y piezas móviles sobre la misma cámara.
 * El integrador, las medidas y los mandos son comunes con la vista libre. */
(() => {
 'use strict';
 const poses=[
  [1696,1184,.1428553,.847125,1.2586069,.0271457,.2054845,-.0994016],
  [1008,1440,-.0317829,1.3258075,1.1827272,.0645409,.0529953,-.049688],
  [1920,1144,-.0299402,.487316,1.2552633,-.0143299,.2626696,-.0455347],
  // Tomas de los mandos en coordenadas del soporte de cada aparato.
  [1170,900,.1328876,.7693664,0,.045625,.42875,0],
  [784,980,0,.207962,.0148234,0,.019,-.002]
 ];
 window.MeteoFlFlat=function(app){
  const {cv,box,mm,by,gate,AUG,OS,OG,SC,BAR,BOT,VAL,OGL,SWT,GATE,DRY,PUMP,HS}=app;
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),pi=Math.PI,clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
  const camera=new THREE.PerspectiveCamera(34,1,.008,30);
  const ctx=cv.getContext('2d',{alpha:false}),plate=document.createElement('canvas'),back=plate.getContext('2d');
  const posters=poses.map(()=>new Image()),blur=document.createElement('canvas');
  blur.width=25;blur.height=18;
  const dark=document.documentElement.classList.contains('dk');
  const ring=BAR.userData,knob=VAL.userData.kn;
  let slot=-1,still=null,ready=false,focus='',zoom=1,cx=0,cy=0,sw=0,sh=0,scale=1,tx=0,ty=0;
  let w=0,h=0,top=0,bottom=0,pixel=1,matte=true,streams=[],previous='';
  const screen=p=>{
   p.project(camera);return [(p.x+1)*sw*.5,(1-p.y)*sh*.5]
  };
  const at=(obj,x=0,y=0,z=0)=>screen(V(mm(x),mm(y),mm(z)).applyMatrix4(obj.matrixWorld));
  function setup(){
   const [width,height,X,Y,Z,x,y,z]=poses[slot];
   sw=width;sh=height;camera.aspect=sw/sh;
   SC.updateMatrixWorld(true);
   const mount=slot===3?GATE:slot===4?SWT.parent:SC;
   camera.position.copy(mount.localToWorld(V(X,Y,Z)));
   camera.lookAt(mount.localToWorld(V(x,y,z)));
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   streams=slot>=3?[]:['h1','h2','h3','h4'].map(k=>{
    const path=HS[k].geometry.parameters.path,length=path.getLength();
    const pts=path.getSpacedPoints(Math.max(28,Math.ceil(length/.0035))).map(screen);
    return {pts,length}
   });
   still=posters[slot];
   if(!still.src){
    still.onload=()=>{matte=true};
    still.src='lib/meteo/oscilador-'+'stfgw'[slot]+(dark?'-osc':'')+'.webp?v=3'
   }
   reset();
  }
  function frame(){
   const b=box.getBoundingClientRect(),width=box.clientWidth,height=box.clientHeight;
   const ctrl=by('.ctls').getBoundingClientRect(),ins=by('.ins').getBoundingClientRect();
   const panel=by('#mctl').getBoundingClientRect();
   top=Math.max(0,ctrl.bottom-b.top)+5;
   bottom=height-Math.min(height,Math.max(0,ins.top-b.top-4));
   if(panel.top>=b.top+height*.52&&panel.top<b.bottom)bottom=Math.max(bottom,b.bottom-panel.top+5);
   w=width;h=height;
   pixel=Math.min(2,window.devicePixelRatio||1,Math.sqrt(1450000/Math.max(1,w*h)));
   const W=Math.max(1,Math.round(w*pixel)),H=Math.max(1,Math.round(h*pixel));
   if(!plate.dataset.ready||cv.width!==W||cv.height!==H){
    cv.width=plate.width=W;cv.height=plate.height=H;plate.dataset.ready='true'
   }
   ready=true;matte=true;
  }
  function reset(){
   focus='';zoom=1;cx=sw/2;cy=sh/2;matte=true;previous=''
  }
  function aim(key){
   if(!key||key===focus){reset();return}
   const centers={osc:[OGL,0,276,0,191],valve:[VAL,0,23,0,112],
    bottle:[BOT,0,126,0,317],pump:[PUMP,0,36,0,184],
    globe:[OGL,0,94,0,255],dryer:[DRY,0,9.5,0,213]};
   focus=key;matte=true;
   if(slot>=3||key==='gate'||key==='watch'||key==='baro')return;
   const target=centers[key];
   if(!target){reset();return}
   const [o,x,y,z,reach]=target;
   if(!ready)frame();
   [cx,cy]=at(o,x,y,z);
   const v=o.localToWorld(V(mm(x),mm(y),mm(z))).applyMatrix4(camera.matrixWorldInverse);
   const span=mm(reach)*sh/(-2*v.z*Math.tan(17*pi/180));
   zoom=clamp(Math.min(w-12,h-top-bottom)/span/base(),1,8)
  }
  function base(){
   return Math.min(w/sw,Math.max(36,h-top-bottom)/(sh*(slot===0?.91:1)),(h-top)/sh)
  }
  function locate(){
   scale=base()*zoom;
   tx=w*.5-cx*scale;
   ty=top+(h-top-bottom)*.5-cy*scale;
   if(zoom===1)ty=top+Math.max(0,(h-top-bottom-sh*scale)*.5);
  }
  function background(){
   locate();
   const x=back;
   x.setTransform(pixel,0,0,pixel,0,0);
   x.fillStyle=dark?'#26303b':'#dbdbd8';x.fillRect(0,0,w,h);
   if(!still.complete||!still.naturalWidth)return;
   x.imageSmoothingQuality='high';
   if(slot>=3){
    // Solo se trae el detalle cuando se acerca este aparato. No estirar
    // el borde de un instrumento para rellenar una pantalla panorámica.
    const base=posters[app.sheet()?2:+app.tall()];
    blur.getContext('2d').drawImage(base.complete&&base.naturalWidth?base:still,0,0,25,18);
    x.save();x.imageSmoothingQuality='low';x.drawImage(blur,0,0,w,h);
    x.fillStyle='rgba(16,23,33,.52)';x.fillRect(0,0,w,h);x.restore();
    x.save();x.shadowColor='#080c1266';x.shadowBlur=14*pixel;
    x.drawImage(still,tx,ty,sw*scale,sh*scale);x.restore();
    matte=false;return
   }
   const right=tx+sw*scale,bot=ty+sh*scale;
   const xs=[[0,1,0,tx],[0,sw,tx,right-tx],[sw-1,1,right,w-right]];
   const ys=[[0,1,0,ty],[0,sh,ty,bot-ty],[sh-1,1,bot,h-bot]];
   for(const [a,b,c,d] of xs)for(const [e,f,g,j] of ys)if(d>0&&j>0)
    x.drawImage(still,a,e,b,f,c-.3,g-.3,d+.6,j+.6);
   matte=false;
  }
  function disc(x,y,r,fill){
   ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fill()
  }
  function line(a,b,width,color){
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
   ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
  }
  function plane(obj,width,height,draw){
   const [x,y]=at(obj);
   const [x1,y1]=at(obj,-width/2),[x2,y2]=at(obj,width/2);
   const [x3,y3]=at(obj,0,height/2),[x4,y4]=at(obj,0,-height/2);
   ctx.save();ctx.transform((x2-x1)/2,(y2-y1)/2,(x4-x3)/2,(y4-y3)/2,x,y);
   draw();ctx.restore()
  }
  function hands(){
   ctx.save();ctx.rotate(-ring.nd.rotation.z);
   ctx.fillStyle='#18202a';ctx.beginPath();
   ctx.moveTo(0,-.815);ctx.lineTo(.013,0);ctx.lineTo(.104,.244);
   ctx.lineTo(0,.27);ctx.lineTo(-.104,.244);ctx.lineTo(-.013,0);ctx.fill();
   ctx.restore();
   ctx.save();ctx.rotate(-ring.index.rotation.z);
   line([0,0],[0,-.812],.0145,'#c29b3b');ctx.restore();
   disc(0,0,.074,'#a6782e');disc(-.005,-.003,.067,'#e1c264')
  }
  function dialRect(){
   const radius=Math.max(28,Math.min(w-20,h-top-bottom-12)*.429);
   return [w/2,top+(h-top-bottom)/2,radius]
  }
  function bigDial(){
   const [x,y,r]=dialRect();
   ctx.save();ctx.setTransform(pixel,0,0,pixel,0,0);
   ctx.fillStyle='rgba(20,25,31,.74)';ctx.fillRect(0,0,w,h);
   ctx.translate(x,y);ctx.scale(r,r);
   const rim=ctx.createLinearGradient(-1,-1,.88,1);
   ['#a57835','#e5c688','#fff1a7','#a67926','#e1b664','#805d1a','#fdeda1'].forEach((c,i)=>rim.addColorStop(i/6,c));
   disc(0,0,1.121,rim);disc(0,0,1.06,'#5c441c');disc(0,0,1.052,rim);
   ctx.beginPath();ctx.arc(0,0,1,0,2*pi);ctx.clip();
   ctx.drawImage(ring.dial.material.map.image,-1,-1,2,2);
   hands();ctx.restore()
  }
  function slider(o){
   o.updateWorldMatrix(true,false);
   const rect=y=>[[-2,-1.5],[2,-1.5],[2,1.5],[-2,1.5]].map(([x,z])=>at(o,x,y,z));
   const a=rect(-1.7),b=rect(1.9);
   function face(p,fill){
    ctx.beginPath();ctx.moveTo(...p[0]);
    for(let i=1;i<p.length;i++)ctx.lineTo(...p[i]);
    ctx.closePath();ctx.fillStyle=fill;ctx.fill()
   }
   for(let i=0;i<4;i++){const j=(i+1)%4;face([a[i],a[j],b[j],b[i]],'#737876')}
   face(b,'#acb0ac');
   if(slot===3)for(const x of [-1,0,1]){
    line(at(o,x,2,-1.2),at(o,x,2,1.2),2,'#818686');
    line(at(o,x+.18,2,-1.2),at(o,x+.18,2,1.2),1,'#caccc9')
   }
  }
  function cylinder(){
   const y=276+OS.y*1000,[X,Y]=at(OGL,0,y),[u,v]=at(OGL,0,y+30);
   const R=Math.hypot(...at(OGL,5.95,y).map((a,i)=>a-[X,Y][i])),H=Math.hypot(u-X,v-Y);
   // Altura aparente de las dos caras circulares. La toma frontal
   // queda casi a la altura de la barrera y los bordes se ven de canto.
   const eye=OGL.worldToLocal(camera.position.clone()),d=Math.hypot(eye.x,eye.z);
   const ratio=h=>{const a=eye.y-mm(h);return a/Math.hypot(a,d)};
   ctx.save();ctx.translate(X,Y);ctx.rotate(Math.atan2(u-X,Y-v));
   const g=ctx.createLinearGradient(-R,0,R,0);
   ['#8c3220','#f26c47','#c63b27','#932519'].forEach((c,i)=>g.addColorStop([0,.27,.68,1][i],c));
   ctx.globalAlpha=.89;ctx.fillStyle=g;
   ctx.beginPath();ctx.ellipse(0,0,R,R*ratio(y),0,0,pi);ctx.lineTo(-R,-H);
   ctx.lineTo(R,-H);ctx.fill();ctx.fillStyle='#d05139';
   ctx.beginPath();ctx.ellipse(0,-H,R,R*ratio(y+30),0,0,2*pi);ctx.fill();
   ctx.strokeStyle='#c2dfeb82';ctx.lineWidth=.11*R;
   line([-.74*R,-H],[-.74*R,0],.1*R,'#c6e7ed61');
   for(const dy of [-30,-20,20,30]){
    const a=H*(y-276-dy)/30;
    if(a>R*2||a<-H-R*2)continue;
    ctx.strokeStyle='#2157b9';ctx.lineWidth=.17*R;
    ctx.beginPath();ctx.ellipse(0,a,1.31*R,R*1.31*ratio(dy+276),0,0,pi);ctx.stroke()
   }
   ctx.restore()
  }
  function overlay(){
   ctx.save();
   if(OS.q>2e-8){
    ctx.lineWidth=4.5;ctx.lineCap='round';ctx.strokeStyle='white';
    for(const {pts,length} of streams){
     for(let j=1;j<pts.length;j++){
      const n=(j-.5)*length/.055/(pts.length-1)-AUG.ph;
      ctx.globalAlpha=.53*Math.pow(Math.sin(n*pi),2);
      ctx.beginPath();ctx.moveTo(...pts[j-1]);ctx.lineTo(...pts[j]);ctx.stroke()
     }
    }
   }
   const [a,b]=at(OGL,0,OG.yc/mm(1)),[x,y]=at(OGL,0,276+OS.y*1000);
   const R=Math.abs(at(OGL,57,OG.yc/mm(1))[0]-a);
   const color=OS.p>app.ph().peq?'#df4121':'#206ee9';
   ctx.globalAlpha=AUG.mG.opacity;disc(a,b,R,color);line([a,b],[x,y],R*.16,color);
   for(const m of AUG.puff){
    ctx.globalAlpha=m.material.opacity;disc(...screen(OGL.localToWorld(m.position.clone())),m.scale.x*3,OS.Qv<0?'#40b8d5':'#4889fa')
   }
   ctx.restore()
  }
  function draw(){
   const key=focus,activeSlot=key==='gate'?3:key==='watch'?4:app.sheet()?2:+app.tall();
   if(activeSlot!==slot){slot=activeSlot;setup();ready=false}
   else if(!ready&&slot>=3)setup();
   if(!ready||w!==box.clientWidth||h!==box.clientHeight){
    frame();
    if(key){focus='';aim(key)}
   }
   if(!w||!h)return;
   const state=[zoom,cx,cy,focus,ring.nd.rotation.z,ring.index.rotation.z,OS.y,app.state().n,
     gate.choice,gate.mode,gate.value,Math.floor(app.watchT()*100),app.state().u,AUG.on].join(',');
   if(!matte&&!AUG.on&&state===previous)return;
   previous=state;
   if(matte){background();if(matte)return}
   ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(plate,0,0);
   ctx.setTransform(pixel*scale,0,0,pixel*scale,pixel*tx,pixel*ty);
   const wrist=SWT.userData,counter=GATE.userData;
   if(slot!==3)plane(wrist.lcd,46,22,()=>ctx.drawImage(wrist.cv,-1,-1,2,2));
   if(slot!==4){
    plane(counter.disp,33,14,()=>ctx.drawImage(counter.cv,-1,-1,2,2));
    slider(counter.sw);
    if(slot<3){
     plane(ring.dial,89.72,89.72,hands);
     knob.updateWorldMatrix(true,false);
     line(at(knob,0,6,-1),at(knob,0,6,-8.8),2.6,'#f4f2dc');
     if(AUG.on)overlay()
    }
    cylinder()
   }
   if(focus==='baro')bigDial()
  }

  function local(e){
   const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]
  }
  function dist(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1])}
  function onscreen(o,x=0,y=0,z=0){
   const [u,v]=at(o,x,y,z);return [tx+scale*u,ty+scale*v]
  }
  function track(p,drag){
   const o=GATE.userData.top;
   return app.gateTrack(p,onscreen(o,24,2.2,27),onscreen(o,36,2.2,27),drag)
  }
  function action(p){
   if(focus==='baro')return 'index';
   if(slot!==4&&track(p)>=0)return 'gmode';
   for(const [k,obj] of [['valve',knob],['wss',SWT.userData.bS],['wrs',SWT.userData.bR],
    ['grst',GATE.userData.btn],['gmode',GATE.userData.sw]]){
    if(slot===3&&k[0]!=='g'||slot===4&&k[0]!=='w')continue;
    const r=slot===4?66:slot===3?(k==='grst'?26:12):k==='valve'?17:11;
    if(dist(p,onscreen(obj))<Math.max(7,r*scale))return k
   }
   return ''
  }
  function center(x,y){cx=clamp(x,0,sw);cy=clamp(y,0,sh);matte=true}
  function enlarge(p,f){
   if(focus==='baro')return;
   const a=(p[0]-tx)/scale,b=(p[1]-ty)/scale;
   zoom=clamp(zoom*f,1,9);
   if(zoom===1){if(slot>=3)center(sw/2,sh/2);else reset();locate();return}
   center(a-(p[0]-w/2)/(zoom*base()),b-(p[1]-top-(h-top-bottom)/2)/(zoom*base()));
   locate()
  }
  cv.addEventListener('wheel',e=>{
   e.preventDefault();e.stopPropagation();
   const p=local(e);
   if(!e.ctrlKey&&action(p)==='valve')app.valve(app.state().u-Math.sign(e.deltaY)*.01);
   else enlarge(p,Math.exp(-e.deltaY*.0017))
  },{passive:false});
  const ptr=new Map();
  let active='',origin=null,moved=false,prev=0,control=false;
  cv.addEventListener('pointerdown',e=>{
   e.stopPropagation();
   const p=local(e);
   cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,p);
   origin=p;moved=false;
   active=ptr.size===1?action(p):'pinch';
   control=['wss','wrs','grst','gmode','valve'].includes(active);
   if(ptr.size===2)prev=dist(...ptr.values())
  });
  cv.addEventListener('pointermove',e=>{
   e.stopPropagation();
   const p=local(e),last=ptr.get(e.pointerId);
   if(!last){cv.style.cursor=action(p)?'pointer':zoom>1?'grab':'zoom-in';return}
   ptr.set(e.pointerId,p);
   if(!moved&&dist(p,origin)>4)moved=true;
   if(active==='pinch'){
    if(ptr.size===2){
     const [a,b]=ptr.values(),next=dist(a,b);
     if(prev>4&&next>4)enlarge([(a[0]+b[0])/2,(a[1]+b[1])/2],next/prev);
     prev=next
    }return
   }
   if(active==='gmode'){if(moved)app.slideMode(track(p,true));return}
   if(active==='index'){
    const [x,y]=dialRect();
    if(dist(p,[x,y])>8)app.index(-Math.atan2(p[0]-x,y-p[1]));
   }else if(active==='valve'){
    const c=onscreen(knob);
    if(dist(p,c)>5){
     const angle=a=>Math.atan2(a[1]-c[1],a[0]-c[0]),d=angle(p)-angle(last);
     app.valve(app.state().u-Math.atan2(Math.sin(d),Math.cos(d))/(3*pi))
    }
   }else if(zoom>1&&moved)center(cx-(p[0]-last[0])/scale,cy-(p[1]-last[1])/scale)
  });
  function up(e){
   e.stopPropagation();ptr.delete(e.pointerId);
   if(e.type==='pointerup'&&!moved&&['wss','wrs','grst','gmode'].includes(active))app.act(active);
   if(!ptr.size)active=''
  }
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('dblclick',e=>{
   e.stopPropagation();
   if(control)return;
   if(focus||zoom>1)return reset();
   const p=local(e);
   if(dist(p,onscreen(ring.dial))<Math.max(24,92*scale))return aim('baro');
   enlarge(p,3.8)
  });
  return {draw,reset,aim,resize:()=>{ready=false}}
 }
})();
