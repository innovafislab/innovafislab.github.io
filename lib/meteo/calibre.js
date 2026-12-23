/* Calibre de exteriores (0–157 mm). Las vistas ortogonales del cuerpo,
 * el cursor y el cilindro proceden del modelo 3D del instrumental.
 * El nonio, la regla y su ampliación comparten una sola escala en mm. */
(function(){
'use strict';
window.MeteoCalibre=function({button,diameter,freeze,english}){
 const tr=(es,en)=>english?en:es;
 const dialog=document.createElement('dialog');
 dialog.className='calov';
 dialog.setAttribute('aria-labelledby','calTitle');
 dialog.innerHTML=`<div class="ch">
  <h3 id="calTitle">${tr('Diámetro del cilindro','Cylinder diameter')}</h3>
  <span>${tr('Medida previa · montaje en pausa','Before assembly · experiment paused')}</span>
  <button class="x" type="button" autofocus>${tr('Cerrar','Close')}</button>
 </div>
 <div class="vstage">
  <canvas class="cs" tabindex="0" aria-label="${tr('Calibre con ampliación del nonio. Flechas para desplazar la mordaza.','Calliper with magnified vernier. Move the sliding jaw with the arrow keys.')}"></canvas>
  <button type="button" class="vframe">${tr('Vista inicial','Reset view')}</button>
  <span class="vstatus" role="status"></span>
 </div>
 <div class="vrow">
  <div class="vslide">
   <button type="button" class="vn" aria-label="${tr('Cerrar 0,05 mm','Close by 0.05 mm')}">−</button>
   <input type="range" min="0" max="157" step=".05" aria-label="${tr('Mover mordaza','Slide the jaw')}">
   <button type="button" class="vp" aria-label="${tr('Abrir 0,05 mm','Open by 0.05 mm')}">+</button>
  </div>
  <button type="button" class="vcontact"></button>
  <button type="button" class="vobject"></button>
 </div>
 <div class="vhint">${tr('Cuenta los milímetros anteriores al cero del nonio. Añade 0,05 mm por división del nonio hasta la raya que mejor coincida.','Read the lower main scale in centimetres. Each vernier division up to the matching mark adds 0.05 mm.')} <a href="calibre.html" target="_blank" rel="noopener">${tr('Cómo leer el calibre','Reading a calliper')}</a></div>`;
 document.body.appendChild(dialog);
 const get=s=>dialog.querySelector(s),cv=get('canvas'),x=cv.getContext('2d',{alpha:false});
 const clamp=(a,b,c)=>Math.min(c,Math.max(a,b)),limit=157,mark=6.8;
 const atlas=new Image(),range=get('input'),state=get('.vstatus');
 let on=false,loaded=false,inPlace=true,gap=20,offset=0,dirty=0,tween=null;
 let W,H,px,field,base,lens,zoom=1,shift=[0,0],lensZoom=1,lensCenter=9.5,lensY=0;
 let mat=null,noise=null;
 function bed(){
  const g=x.createRadialGradient(W*.27,H*.18,.1,W*.29,H*.3,Math.max(W,H)*.83);
  g.addColorStop(0,'#738eae');g.addColorStop(.55,'#617da2');g.addColorStop(1,'#47648c');mat=g;
  if(noise)return;
  const tile=document.createElement('canvas');tile.width=tile.height=132;
  const a=tile.getContext('2d'),img=a.createImageData(132,132);
  let seed=5;
  for(let i=0;i<img.data.length;i+=4){
   seed=Math.imul(seed,1664525)+1013904223>>>0;
   const v=seed>>>24;
   img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=12
  }
  a.putImageData(img,0,0);noise=x.createPattern(tile,'repeat')
 }
 function dimensions(){
  const w=cv.clientWidth,h=cv.clientHeight;
  if(!w||!h)return false;
  const scale=Math.min(2.5,devicePixelRatio||1,Math.sqrt(2350000/(w*h)));
  if(w===W&&h===H&&px===scale)return true;
  W=w;H=h;px=scale;cv.width=Math.round(px*w);cv.height=Math.round(px*h);
  x.setTransform(px,0,0,px,0,0);bed();resetView(false);
  return true
 }
 function resetView(refresh=true){
  zoom=lensZoom=1;shift=[0,0];lensCenter=9.5;lensY=0;
  if(refresh)request()
 }
 function layout(){
  const edge=clamp(W*.018,7,18),wide=W/H>=1.55;
  const head=H<344?31:40;
  const ph=wide?Math.min(H*.34,W*.207):Math.min(W*.414,H*.396);
  const pw=Math.min(W-2*edge,ph*2.293);
  const a=H-head-(wide?0:ph+edge);
  const length=Math.max(84,64+gap);
  const s=Math.min(W/length,a/76);
  const x0=wide?edge+14.5*s:Math.max(17*s,Math.min(W-50*s-gap*s,W/2-24*s));
  const y0=head+(a-8.6*s)/2;
  base={s,x:x0,y:y0};
  field={s:s*zoom,x:x0+shift[0],y:y0+shift[1]};
  const lx=wide?W-pw-edge:(W-pw)/2;
  const center=wide&&gap*s>pw+(inPlace?16:4)*s&&x0+(gap+16)*s>lx;
  lens={w:pw,h:ph,x:center?x0+((gap+(inPlace?12:0))*s-pw)/2:lx,y:H-edge-ph};
  lens.s=Math.min(pw/26,ph/11.38)*lensZoom;
  lens.cx=lens.x+pw/2;lens.cy=lens.y+ph*.529
 }
 // Las tres imágenes no contienen graduaciones. La resolución de los
 // trazos solo depende del tamaño del visor, también al usar la lupa.
 function imageAt(ax,ay,w,h,dx,dy,dw,dh){
  x.drawImage(atlas,ax,ay,w,h,dx,dy,dw,dh)
 }
 function numbers(text,xp,yp,h,heavy=false){
  x.font=(heavy?'600 ':'500 ')+h+'px Arial, sans-serif';
  x.fillText(text,xp,yp)
 }
 function stroke(xp,y,dy,w=.09){
  x.fillRect(xp-w/2,y,w,dy)
 }
 function mainScale(){
  x.fillStyle='#182127';x.textAlign='center';x.textBaseline='middle';
  for(let n=0;n<=180;n++){
   const a=mark+n,major=n%10===0;
   const len=major?3.53:n%5===0?2.95:2.22;
   stroke(a,-len,len-.04,major?.117:.097);
   if(major)numbers(n/10,a,-4.75,2.33)
  }
  numbers('cm',-6.92,-3.18,2.28,true);
  // Escala superior en pulgadas. Su nonio de 8 trazos cubre 15/16 in.
  for(let k=0;k<=116;k++){
   const a=mark+k*25.4/16,major=k%16===0;
   const len=major?3.29:k%8===0?2.79:k%4===0?2.41:k%2===0?1.99:1.55;
   stroke(a,-10.07,len,major?.112:.085);
   if(major)numbers(k/16,a,-6.87,1.72)
  }
  numbers('in',-6.91,-8.16,1.86,true);
  numbers('INOX',-7.28,-12.33,1.86);
  numbers('0 – 157 mm',196.37,-4.99,1.65);
  numbers('1/20',196.25,-2.62,1.32)
 }
 function vernier(){
  x.fillStyle='#14202a';
  for(let i=0;i<=20;i++){
   const a=mark+gap+i*19/20,even=i%2===0;
   stroke(a,.044,even?2.37:1.654,even?.101:.089);
   if(even)numbers(i/2,a+(i===20?.17:0),3.655,1.81)
  }
  numbers(english?'0.05 mm':'0,05 mm',gap+34.63,3.38,1.83);
  for(let i=0;i<=8;i++){
   const a=mark+gap+i*15*25.4/128;
   stroke(a,-(i%4?12.14:12.61),i%4?1.96:2.43,.101);
   if(i%4===0)numbers(i,a,-13.75,1.68)
  }
  numbers('1/128″',gap+36.33,-13.61,1.57)
 }
 function draw(x0,y0,scale,detail=false){
  x.save();x.setTransform(px*scale,0,0,px*scale,px*x0,px*y0);
  x.imageSmoothingQuality=tween||grip.size?'low':'high';
  function cast(n){
   x.shadowBlur=n*scale*px;
   x.shadowOffsetX=.34*n*scale*px;x.shadowOffsetY=.76*n*scale*px;
   x.shadowColor=n?'rgba(15,21,32,.59)':'transparent'
  }
  // Corredera y varilla de profundidad avanzan lo mismo.
  if(!detail){
   cast(1.05);
   const steel=x.createLinearGradient(0,-9.5,0,-6.3);
   ['#454a52','#a6aeb5','#d8ddd8','#abb2b7','#5c5b61'].forEach((q,i)=>steel.addColorStop(i*.25,q));
   x.fillStyle=steel;x.fillRect(209,-9.5,gap+1,3.2);
   if(inPlace){
    cast(1.8);
    imageAt(872,744,224,512,-diameter()/11.9,8+offset,14*diameter()/11.9,32);
    cast(0)
   }
   cast(1.43)
  }
  imageAt(0,0,2280,740,-16,-32,228,74);
  cast(0);mainScale();
  cast(detail?.17:.69);
  imageAt(0,744,864,1184,gap-7,-32,54,74);
  cast(0);vernier();
  x.restore()
 }

 function paint(){
  dirty=0;
  if(!on||!loaded||!dimensions())return;
  layout();x.setTransform(px,0,0,px,0,0);x.fillStyle=mat;x.fillRect(0,0,W,H);
  x.fillStyle=noise;x.fillRect(0,0,W,H);
  draw(field.x,field.y,field.s);
  const a=lens;x.save();x.beginPath();
  if(x.roundRect)x.roundRect(a.x,a.y,a.w,a.h,7);
  else x.rect(a.x,a.y,a.w,a.h);
  x.shadowColor='#172b46a9';x.shadowBlur=10*px;x.shadowOffsetY=3*px;
  x.fillStyle='#8098b1';x.fill();x.shadowColor='transparent';
  x.clip();
  draw(a.cx-(gap+mark+lensCenter)*a.s,a.cy-lensY*a.s,a.s,true);
  x.strokeStyle='#e7effb';x.lineWidth=3.5;x.stroke();x.restore()
 }
 function request(){if(on&&!dirty)dirty=requestAnimationFrame(paint)}
 const close=get('.vcontact'),object=get('.vobject'),minus=get('.vn'),plus=get('.vp');
 function sync(){
  const min=inPlace?diameter():0,held=gap<=min+1e-6;
  range.min=min.toFixed(2);range.value=gap.toFixed(2);
  const msg=tween?'':held?(inPlace?tr('En contacto · lee el nonio','In contact · read the vernier'):tr('Cero · las marcas coinciden','Zero · the marks line up')):
   inPlace?tr('Desliza la mordaza hasta el cilindro','Slide the jaw up to the cylinder'):tr('Cierra las mordazas para verificar el cero','Close the jaws to check zero');
  range.setAttribute('aria-valuetext',msg||tr('En movimiento','Moving'));
  state.textContent=msg;state.hidden=!msg;
  close.textContent=inPlace?tr('Ajustar','Fit jaws'):tr('Cerrar a cero','Check zero');
  object.textContent=inPlace?tr('Retirar cilindro','Remove cylinder'):tr('Colocar cilindro','Insert cylinder');
  range.disabled=object.disabled=!!tween;
  close.disabled=minus.disabled=!!tween||held;
  plus.disabled=!!tween||gap>=limit-1e-6;
  request()
 }
 function set(value){
  if(tween)return;
  gap=clamp(Math.round(value*20)/20,inPlace?diameter():0,limit);
  sync()
 }
 function move(steps){
  if(tween||!on)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function next(){
   if(!steps.length){tween=null;sync();return}
   const [key,dest,dur]=steps.shift();
   if(key==='part'){inPlace=dest;next();return}
   const t0=performance.now(),from=key==='gap'?gap:offset;
   function step(t){
    if(!on||!tween)return;
    const u=reduce?1:clamp((t-t0)/dur,0,1),v=from+(dest-from)*u*u*(3-2*u);
    if(key==='gap'){gap=v;range.value=gap}else offset=v;
    if(u<1){paint();tween=requestAnimationFrame(step)}
    else next()
   }
   tween=requestAnimationFrame(step);sync()
  }
  next()
 }
 range.oninput=()=>{resetView(false);set(+range.value)};
 minus.onclick=()=>set(gap-.05);plus.onclick=()=>set(gap+.05);
 close.onclick=()=>{resetView(false);move([['gap',inPlace?diameter():0,clamp(gap*16,190,640)]])};
 object.onclick=()=>{
  resetView(false);
  const free=Math.max(gap,diameter()+5);
  const steps=free>gap?[['gap',free,240]]:[];
  move(steps.concat(inPlace?[['offset',148,420],['part',false]]:[['part',true],['offset',0,420]]))
 };
 get('.vframe').onclick=()=>resetView();
 const point=e=>{const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 const inLens=([u,v])=>lens&&u>=lens.x&&u<=lens.x+lens.w&&v>=lens.y&&v<=lens.y+lens.h;
 function jaw(p){
  if(!field)return false;
  const i=(p[0]-field.x)/field.s-gap,j=(p[1]-field.y)/field.s;
  return i>=-4&&i<47&&j>-31&&j<41&&(j<9||i<16)
 }
 function keepLens(){
  lensCenter=clamp(lensCenter,-2.5+12/lensZoom,21.5-12/lensZoom);
  lensY=clamp(lensY,-2.5+2.5/lensZoom,2.5-2.5/lensZoom)
 }
 function pan(u,v){
  shift=[clamp(shift[0]+u,-W*(zoom-.7),W*.78),clamp(shift[1]+v,-H*(zoom-.7),H*.8)]
 }
 function magnify(p,f,glass){
  if(!field||!lens)return;
  if(glass){
   const z=lensZoom;lensZoom=clamp(z*f,1,7);
   lensCenter+=(p[0]-lens.cx)/lens.s*(1-z/lensZoom);
   lensY+=(p[1]-lens.cy)/lens.s*(1-z/lensZoom);keepLens()
  }else{
   const z=zoom;zoom=clamp(z*f,1,9);
   if(zoom===1)shift=[0,0];
   else pan((p[0]-field.x)*(1-zoom/z),(p[1]-field.y)*(1-zoom/z))
  }
  layout();request()
 }
 const grip=new Map(),length=([a,b],[c,d])=>Math.hypot(c-a,d-b);
 let mode='',lastSpan=0,firstGap=0,firstX=0,initialScale=1,detail=false;
 cv.addEventListener('pointerdown',e=>{
  if(!loaded||!field||tween)return;
  const p=point(e);cv.setPointerCapture(e.pointerId);grip.set(e.pointerId,p);
  if(grip.size===2){mode='zoom';lastSpan=length(...grip.values());return}
  if(grip.size!==1)return;
  detail=inLens(p);mode=detail?(lensZoom>1?'pan':'jaw'):jaw(p)&&e.button===0&&!e.shiftKey?'jaw':'pan';
  firstGap=gap;firstX=p[0];initialScale=detail?lens.s:field.s
 });
 cv.addEventListener('pointermove',e=>{
  const p=point(e),prev=grip.get(e.pointerId);
  if(!prev){
   cv.style.cursor=inLens(p)?lensZoom>1?'grab':'ew-resize':jaw(p)?'ew-resize':'grab';return
  }
  if(!on||tween)return;
  grip.set(e.pointerId,p);
  if(mode==='zoom'&&grip.size===2){
   const [a,b]=grip.values(),d=length(a,b);
   if(d>5&&lastSpan>5)magnify([(a[0]+b[0])/2,(a[1]+b[1])/2],d/lastSpan,detail);
   lastSpan=d;return
  }
  if(mode==='jaw'){set(firstGap+(p[0]-firstX)/initialScale);return}
  if(mode!=='pan')return;
  const u=p[0]-prev[0],v=p[1]-prev[1];
  if(detail){lensCenter-=u/lens.s;lensY-=v/lens.s;keepLens()}
  else pan(u,v);
  request()
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(type,e=>{
  if(!grip.delete(e.pointerId))return;
  if(!grip.size){mode='';request()}
 });
 cv.addEventListener('wheel',e=>{
  e.preventDefault();
  const p=point(e);
  magnify(p,Math.exp(-e.deltaY*(e.ctrlKey?.009:.0018)),inLens(p))
 },{passive:false});
 cv.oncontextmenu=e=>e.preventDefault();
 cv.ondblclick=()=>resetView();
 cv.onkeydown=e=>{
  const delta={ArrowLeft:-.05,ArrowRight:.05,ArrowUp:1,ArrowDown:-1,Home:-limit,End:limit};
  if(e.key in delta){e.preventDefault();set(gap+delta[e.key])}
  else if(['+','=','-'].includes(e.key))magnify([lens.cx,lens.cy],e.key==='-'?.77:1.3,true);
  else if(e.key==='0')resetView()
 };
 new ResizeObserver(request).observe(cv);
 function show(){
  if(on)return;
  on=true;freeze(true);resetView(false);
  dialog.classList.add('on');
  if(typeof dialog.showModal==='function')dialog.showModal();
  else dialog.setAttribute('open','');
  if(!loaded){
   atlas.onload=()=>{loaded=true;if(on)sync()};
   atlas.onerror=()=>{state.textContent=tr('No se pudo cargar el calibre. Cierra y vuelve a abrir.','The calliper could not load. Close and reopen it.')};
   state.textContent=tr('Preparando calibre…','Preparing calliper…');
   atlas.src='lib/meteo/calibre.webp'
  }
  if(loaded)sync()
 }
 function hide(){
  if(!on)return;
  on=false;freeze(false);grip.clear();mode='';
  if(tween){cancelAnimationFrame(tween);tween=null;gap=20;inPlace=true;offset=0}
  cancelAnimationFrame(dirty);dirty=0;
  dialog.classList.remove('on');
  if(dialog.open&&dialog.close)dialog.close();
  else dialog.removeAttribute('open');
  button.focus({preventScroll:true})
 }
 get('.x').onclick=hide;dialog.oncancel=e=>{e.preventDefault();hide()};
 dialog.onclose=()=>{if(!dialog.open)hide()};button.onclick=show;
 return {show,hide,reset(){resetView(false);gap=20;inPlace=true;offset=0},el:dialog}
}
})();
