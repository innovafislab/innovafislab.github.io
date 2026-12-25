/* ================= la ayuda: qué es cada cosa del montaje y qué papel tiene ================= */
// El mismo aro y el mismo recuadro que en Manejo del equipo básico (emo_ayu.js), para cualquier pieza y no solo para los mandos de un frente. Con «Mostrar ayuda», al parar el ratón en algo (o al tocarlo) queda rodeado y un recuadro, a un lado, dice qué es, qué hace y qué pinta en el experimento. Todo sigue funcionando igual. Va detrás de fai_sil.js, que saca el contorno. Trae sus estilos y pone su botón junto al naranja: en app.json basta con añadir los dos a mods; al final de c.js (y detrás de emo_viv.js, si lo lleva), //@@FILE ayu.js con los textos y los sitios. Ejemplo, af/fai-rlc/ayu.js. Se comprueba cosa por cosa con af/t/fai_ayuda.js
// ayudaF({A, T, L, ini}). A: aparatos, {clave: [nombre, en inglés]}. T: textos, {clave: [aparato, nombre, texto, nombre en inglés, texto en inglés]}. ini: [qué hacer con el ratón, qué hacer con el dedo, y las dos en inglés]
// L[id], cada cosa que se puede señalar:
//  x: la clave de su texto (si no es id); n: nivel (0, el aparato entero; 1, una parte; 2, un mando): si el puntero cae en varias, gana el mayor y, a igualdad, la más pequeña
//  z: dónde se señala, si no es lo mismo que lo que rodea el aro (p)
//  k: claves de sus piezas (KEYS; de una pieza viva, «aparato.nombre»); p: su sitio, como en sila, o una función que lo devuelva (null: ahora no está)
//  v: función con lo que marca, que sale arriba a la derecha; t: función con el nombre, si cambia ([es, en]); si: función que dice si ahora se puede señalar
// los estilos, los mismos que los de emo_css.html
const AYU_CSS=`.ayr{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:0;transition:opacity .15s}.ayr.on{opacity:1}.ayr path{fill:none;stroke-linejoin:round;stroke-linecap:round}.ayr .h{stroke:rgba(255,255,255,.88);stroke-width:5.6}.ayr .c{stroke:#f5821f;stroke-width:2.8}
.ayu{position:absolute;z-index:1;box-sizing:border-box;display:grid;padding:10px 15px 13px;border:1.6px solid #f5821f;border-radius:13px;background:#fff;box-shadow:0 6px 20px rgba(20,30,45,.20);color:var(--ink);font:400 15px/1.4 Inter,system-ui,sans-serif;opacity:0;visibility:hidden;transition:opacity .16s;cursor:default}.ayu.on{opacity:1;visibility:visible}.ayu>div{grid-area:1/1;visibility:hidden}.ayu.on>div.v{visibility:visible}
.ayu .ap{display:flex;justify-content:space-between;gap:12px;font-size:13px;font-weight:600;line-height:1.35;color:var(--slate)}.ayu .ap i{font-style:normal;font-weight:700;color:#b4530a;white-space:nowrap;font-variant-numeric:tabular-nums}.ayu b{display:block;margin:1px 0 3px;font-size:16.5px;font-weight:700;line-height:1.25;color:var(--navy)}.ayu p{margin:0;text-wrap:pretty}html.dk .ayu{background:#161d26}html.dk .ayu .ap i{color:#ffb978}
body.ayuda .pin.lect,body.ayuda .pin.lect figure{visibility:hidden!important}
@media (max-width:820px),(max-height:520px){.ayu{padding:7px 12px 9px;border-radius:11px;font-size:14px;line-height:1.33}.ayu b{font-size:15.5px;margin:0 0 2px}.ayu .ap{font-size:12px;line-height:1.3}}
@media (max-height:520px){.ayu{font-size:13px}.ayu b{font-size:14px}}
@media (min-width:1500px) and (min-height:800px){.ayu{font-size:16px}.ayu b{font-size:17.5px}.ayu .ap{font-size:13.5px}}`;
let AYU=null;function ayudaF({A,T,L,ini}){const SV='http://www.w3.org/2000/svg',sv=document.createElementNS(SV,'svg'),ca=document.createElement('div'),bt=document.createElement('button'),NO={},V=V3(),W=V3(),I4=new THREE.Matrix4(),IL=['','',''],EN=()=>typeof LNG==='object'&&LNG.en();
 {const st=document.createElement('style');st.textContent=AYU_CSS;document.head.appendChild(st)}
 let on=false,act='ini',ar=null,tm=0,th=0,pos=null,H0=null,tr=0,cam='';
 bt.type='button';bt.id='ayBtn';bt.className='fbtn tog';bt.setAttribute('aria-pressed','false');bt.innerHTML='<svg width="21" height="19" viewBox="0 0 21 19" aria-hidden="true"><path d="M4 1.4 H17 a2.6 2.6 0 0 1 2.6 2.6 V11 a2.6 2.6 0 0 1 -2.6 2.6 H10 L6.2 17.2 V13.6 H4 a2.6 2.6 0 0 1 -2.6 -2.6 V4 a2.6 2.6 0 0 1 2.6 -2.6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 5.7 a2 2 0 1 1 3 1.8 c-.7 .4 -1 .7 -1 1.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="9.6" y="10.1" width="1.8" height="1.8" rx=".9" fill="currentColor"/></svg><span class="two">Mostrar<br>ayuda</span>';
 {const a=$('#augBtn');(a||$('#vwBtn')).after(bt)}
 sv.setAttribute('class','ayr');sv.setAttribute('aria-hidden','true');sv.innerHTML='<path class="h"/><path class="c"/>';const [a1,a2]=sv.children;ca.className='ayu';ca.setAttribute('role','note');box.append(sv,ca);
 for(const n of['pointerdown','pointermove','pointerup','click','dblclick','wheel'])ca.addEventListener(n,e=>e.stopPropagation(),{passive:true});
 // el recuadro lleva dentro todos los textos, uno encima de otro, y enseña el que toca: así mide siempre lo mismo
 const tac=matchMedia('(hover:none)').matches,nb=s=>s.replace(/(\d) (?=(?:[VAΩMmkHµnpg%]|cm|°))/g,'$1\u00a0'),tx=id=>L[id]?L[id].x||id:'ini',
  llena=()=>{ca.textContent='';const e=EN()?1:0,X=Object.assign({ini:['',['Ayuda','Help'][0],ini[tac?1:0],'Help',ini[tac?3:2]]},T);for(const k in X){const [a,t,d,te,de]=X[k],q=document.createElement('div');q.lang=e?'en':'es';q.innerHTML='<div class="ap"><span>'+(a?A[a][e]:'')+'</span><i></i></div><b>'+(e?te:t)+'</b><p>'+nb(e?de:d)+'</p>';NO[k]=q;ca.appendChild(q)}NO[tx(act)].classList.add('v')};
 /* ----- qué hay debajo del puntero ----- */
 const px=v=>{W.copy(v).project(CAM);return [(W.x+1)/2*box.clientWidth,(1-W.y)/2*box.clientHeight,W.z<1]},sp=id=>{const p=L[id].p;return typeof p==='function'?p():p},hay=id=>!L[id].si||L[id].si(),lis=p=>p?Array.isArray(p)?p:[p]:[],
  m4=m=>typeof m==='function'?m4(m()):m.isObject3D?m.matrixWorld:m,cue=o=>{const M=typeof o.mallas==='function'?o.mallas():o.mallas||[],R=[];for(const q of M)if(q)for(const e of q.casters||q.B&&q.B.casters||[q])R.push(e.me?e:{me:e});return R},
  // ¿es esa malla (o ese trozo de ella) lo que ha tocado el rayo?
  es=(M,h)=>M.some(e=>e.me===h.object&&(!e.n||h.face&&h.face.a>=e.a&&h.face.a<e.a+e.n)),
  cla=k=>{if(!k)return '';if(!/^viv\d/.test(k)||typeof PVIV==='undefined')return k;const p=PVIV[+k.slice(3)];return p.k+'.'+p.n},
  den=(c,p,e=.0006)=>{V.copy(p).applyMatrix4(I4.copy(m4(c.m)).invert());const b=c.b;return V.x>b[0]-e&&V.x<b[1]+e&&V.y>b[2]-e&&V.y<b[3]+e&&V.z>b[4]-e&&V.z<b[5]+e},tam=c=>c?(c.b[1]-c.b[0])*(c.b[3]-c.b[2])*(c.b[5]-c.b[4]):1,
  // lo que ha tocado el rayo: [nivel, tamaño, id]
  mejor=(a,b)=>!a||b[0]>a[0]||b[0]===a[0]&&b[1]<a[1]?b:a,
  toca1=(x,y,tol)=>{const r=box.getBoundingClientRect(),h=pick({clientX:x,clientY:y}),X=x-r.left,Y=y-r.top;let b=null;const k=h?cla(h.object.userData.k):'',O=ray.ray.origin,di=h?h.distance:1e9;
   for(const id in L){if(!hay(id))continue;const q=L[id],n=q.n??1;if(h&&k&&q.k&&q.k.includes(k)){b=mejor(b,[n,q.g||1e-7,id]);continue}
    for(const o of lis(q.z?typeof q.z==='function'?q.z():q.z:sp(id))){const M=cue(o);if(M.length){if(h&&es(M,h)&&(!o.caja||den(o.caja,h.point)))b=mejor(b,[n,q.g||tam(o.caja),id]);else if(h&&o.caja&&o.k&&o.k.includes(k)&&den(o.caja,h.point))b=mejor(b,[n,q.g||tam(o.caja),id])}
     // un hilo o un cable: lo que queda de él en la imagen, si nada lo tapa
     if(o.linea){const P=typeof o.linea==='function'?o.linea():o.linea;let d0=1e9,z0=0;for(let i=1;i<P.length;i++){const a=px(P[i-1]),c=px(P[i]);if(!a[2]||!c[2])continue;const dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((X-a[0])*dx+(Y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),d=Math.hypot(X-a[0]-dx*t,Y-a[1]-dy*t);if(d<d0){d0=d;z0=V.copy(P[i-1]).lerp(P[i],t).distanceTo(O)}}
      const e=(o.r||0)*CAM.projectionMatrix.elements[5]*box.clientHeight/2/Math.max(.05,z0);if(d0<e+tol&&z0<di+(o.r||0)*2+.006)b=mejor(b,[n,q.g||1e-7*(1+d0),id])}
     // lo que no tiene cuerpo: su caja, si está por delante de lo demás
     else if(o.caja&&!M.length){I4.copy(m4(o.caja.m)).invert();const a=O.clone().applyMatrix4(I4),d=ray.ray.direction.clone().transformDirection(I4),B=o.caja.b;let t0=0,t1=1e9;for(const [s,u,i] of[[a.x,d.x,0],[a.y,d.y,2],[a.z,d.z,4]]){if(Math.abs(u)<1e-9){if(s<B[i]||s>B[i+1])t1=-1;continue}const p=(B[i]-s)/u,c=(B[i+1]-s)/u;t0=Math.max(t0,Math.min(p,c));t1=Math.min(t1,Math.max(p,c))}if(t1>=t0&&(o.tras||t0<di))b=mejor(b,[n,q.g||tam(o.caja),id])}}}
   return b},
  // con el dedo se mira también alrededor: gana la parte o el mando que quede más cerca
  que=(x,y,tol=3)=>{let b=toca1(x,y,tol);if(tol>5&&(!b||b[0]<1))for(const f of[.55,1]){let m=null;for(let i=0;i<8;i++){const a=i*Math.PI/4,c=toca1(x+tol*f*Math.cos(a),y+tol*f*Math.sin(a),1);if(c&&(!m||c[0]>m[0]))m=c}if(m&&(!b||m[0]>b[0])){b=m;break}}return b&&b[2]};
 /* ----- dónde va el recuadro ----- */
 // En un lateral, donde tape lo menos posible del montaje, y nunca lo que se está explicando. Mientras valga, no se mueve de ahí
 const nube=()=>{camSet();CAM.updateMatrixWorld();const N=[];for(const p of DESK.pts||[]){const q=px(p);if(q[2])N.push(q)}return N},toca=(p,m,r)=>p[0]>r[0]-m&&p[0]<r[0]+r[2]+m&&p[1]>r[1]-m&&p[1]<r[1]+r[3]+m,
  coste=(r,N)=>{let c=0;const P=ar?ar.P:[];if(P.length){let n=0,t=0;for(const p of P)if(p[0]>0&&p[1]>0&&p[0]<box.clientWidth&&p[1]<box.clientHeight){t++;if(toca(p,8,r))n++}if(n)c+=L[act]&&!(L[act].n??1)?6*n/Math.max(1,t):1000*n/Math.max(1,t)+20}let n=0;for(const p of N)if(toca(p,0,r))n++;return c+n/Math.max(1,N.length)*4},
  mide=w=>{ca.style.width=w+'px';return ca.offsetHeight},
  sitios=()=>{const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),F=PM()&&TALL,m=PM()?6:10,t=Math.max(0,...[...document.querySelectorAll('.ctls .ctl>*')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect().bottom-b.top))+7,q=F?null:mcBox.getBoundingClientRect(),p=q&&q.width&&q.right>b.left+4&&q.left<b.right-4&&q.bottom>b.top+4&&q.top<b.bottom-4?[q.left-b.left,q.top-b.top,q.width,q.height]:null,R=[],hue=r=>!p||r[0]>=p[0]+p[2]+7||r[0]+r[2]<=p[0]-7||r[1]>=p[1]+p[3]+7||r[1]+r[3]<=p[1]-7;
   for(const w of F?[W-2*m]:[W-2*m,480,430,390,350,316,286].filter((w,i)=>w>=280&&(!i&&W<600||w<W*.62))){const h=mide(w);for(const [i,r] of[[m,H-m-h],[W-m-w,H-m-h],[m,t],[W-m-w,t]].entries()){let y=r[1];if(!hue([r[0],y,w,h])){if(!p)continue;y=p[1]+p[3]/2<H/2?p[1]+p[3]+8:p[1]-8-h;if(!hue([r[0],y,w,h]))continue}if(y<t-.5||y+h>H-m+.5)continue;R.push({r:[r[0],y,w,h],p:i*.02+Math.abs(w-(F?w:400))*.0003,i})}}return R},
  pon=q=>{pos=q;ca.style.cssText='width:'+q.r[2]+'px;left:'+q.r[0]+'px;top:'+q.r[1]+'px'},
  // fijo: solo se cambia de sitio si tapa lo que se explica
  coloca=fijo=>{if(!on||!box.clientWidth)return;const N=nube();if(fijo&&pos&&coste(pos.r,[])<3)return;let b=null;for(const q of sitios()){const c=coste(q.r,N)+q.p-(pos&&pos.i===q.i&&pos.r[2]===q.r[2]?.20:0);if(!b||c<b.c)b=Object.assign(q,{c})}if(!b){const m=6,h=mide(box.clientWidth-2*m);b={r:[m,box.clientHeight-m-h,box.clientWidth-2*m,h],i:0}}pon(b)},
  // el aro: el contorno de la pieza. Sigue pegado a ella cuando se mueve; si la vista cambia, se vuelve a sacar
  aro=()=>{const p=act!=='ini'&&hay(act)?sp(act):null;ar=null;if(!p)return;const s=sila(p,5);if(!s.n)return;ar={s,P:s.puntos()}},
  traza=()=>{const d=ar?ar.s.camino():'';if(d!==cam){cam=d;a1.setAttribute('d',d);a2.setAttribute('d',d)}},
  // en cada imagen
  sigue=()=>{if(!on)return;const q=L[act]||{},n=NO[tx(act)],i=n.querySelector('i'),s=q.v?String(q.v()):'';if(i._s!==s){i._s=s;i.innerHTML=s}if(q.t){const t=q.t()[EN()?1:0],e=n.querySelector('b');if(e._s!==t){e._s=t;e.innerHTML=t}}
   sv.setAttribute('viewBox','0 0 '+box.clientWidth+' '+box.clientHeight);const t=performance.now();if(act!=='ini'&&(!ar||!ar.s.vale(fly||mode?5:2.5)||!hay(act))&&t-tr>(fly||mode?160:60)){tr=t;aro();clearTimeout(tm);tm=setTimeout(()=>{if(!on)return;aro();traza();coloca(false)},300)}traza()},
  va=(id,fijo=true)=>{if(!on)return;if(!id||id!=='ini'&&(!L[id]||!hay(id)))id='ini';if(tx(id)!==tx(act)){NO[tx(act)].classList.remove('v');NO[tx(id)].classList.add('v')}act=id;SC.updateMatrixWorld();aro();traza();sigue();coloca(fijo)};
 {const f=insDraw;insDraw=(...a)=>{const r=f(...a);sigue();return r}}{const f=HL.show;HL.show=k=>{if(!on)f(k)}}
 /* ----- con qué se elige: el ratón, al pararse encima; un toque; y al empezar a mover algo ----- */
 {const f=hover;hover=e=>{f(e);clearTimeout(th);if(on&&e.pointerType!=='touch')th=setTimeout(()=>{const id=que(e.clientX,e.clientY,3);if(id&&id!==act)va(id)},90)}}
 box.addEventListener('pointerdown',e=>{clearTimeout(th);H0=null;if(!on||PTR.size>1||!down)return;H0={x:e.clientX,y:e.clientY,t:e.pointerType==='touch'};if(mode==='obj'){const id=que(e.clientX,e.clientY,H0.t?13:3);if(id)va(id)}});
 box.addEventListener('pointerup',e=>{const q=H0;H0=null;if(!on||!q||PTR.size||Math.hypot(e.clientX-q.x,e.clientY-q.y)>6)return;va(que(q.x,q.y,q.t?13:3))});box.addEventListener('pointerleave',()=>clearTimeout(th));
 new ResizeObserver(()=>{if(on)setTimeout(()=>{aro();traza();coloca(false)},60)}).observe(box);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(on)coloca(false)});
 const P={va,que,pon(x){on=!!x;document.body.classList.toggle('ayuda',on);for(const e of[ca,sv])e.classList.toggle('on',on);bt.classList.toggle('on',on);bt.setAttribute('aria-pressed',on);clearTimeout(th);clearTimeout(tm);if(on){ar=pos=null;va('ini',false)}else{NO[tx(act)].classList.remove('v');act='ini';NO.ini.classList.add('v');ar=null;traza()}invalidate()},get on(){return on},get act(){return act},get pos(){return pos},get aro(){return ar&&ar.P},L,T,A,sp,hay,tx,coloca,llena};
 bt.onclick=()=>P.pon(!on);llena();if(typeof LNG==='object'){LNG.mas({'Mostrar':'Show','ayuda':'help'});LNG.cambio.push(()=>{llena();if(on){const a=act;act='ini';for(const k in NO)NO[k].classList.toggle('v',k==='ini');va(a,false)}})}
 {const f=reinicio;reinicio=()=>{f();if(on)va('ini',false)}}
 return AYU=P}
// La caja de una pieza viva (emo_viv.js): sus propios vértices, dentro de la malla de su aparato
const vivaP=(a,n)=>{const v=PVIV.find(q=>q.k===a&&q.n===n);return v?{mallas:v.P.map(q=>({me:q.me,a:q.a,n:q.n}))}:null};
// una caja en milímetros dentro del marco m: [x0, x1, y0, y1, z0, z1]
const cajaF=(m,x0,x1,y0,y1,z0,z1)=>({m,b:[x0,x1,y0,y1,z0,z1].map(v=>v/1000)});
