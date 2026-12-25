/* ================= la ayuda: qué es y qué hace cada cosa del montaje ================= */
// Con el botón «Mostrar ayuda» encendido, lo que se señala con el ratón, o se toca con el dedo, queda rodeado por un aro, y un recuadro dice qué es, de qué está hecho, qué hace o qué le pasa ahí a la corriente. Los mandos siguen haciendo lo suyo: el efecto se ve a la vez que se lee
// Hay dos niveles: el aparato entero (AYP) y cada una de sus partes (AYL). El formato de los textos y de los sitios, en cir_ayt.js. El aspecto, el de la ayuda de Manejo del equipo básico (emo_ayu.js)
// o: ini, [qué hacer con el ratón, qué hacer en el móvil]; hl, {pieza que se mueve desde el panel: lo que se explica}; toca, las claves (KEYS) de lo que, en el móvil, el primer toque solo explica, y el segundo mueve
let AYU=null;function ayuda(o){const SV='http://www.w3.org/2000/svg',sv=document.createElementNS(SV,'svg'),ca=document.createElement('div'),bt=document.createElement('button'),NO={},I=new THREE.Matrix4(),v=V3(),MM=new THREE.Matrix4().makeScale(.001,.001,.001),val=x=>typeof x==='function'?x():x,tac=matchMedia('(hover:none)').matches;
 let on=false,act='ini',PT=null,cam='',tm=0,th=0,pos=null,H0=null,mio=-1;const L=Object.assign({ini:{n:'',t:'Ayuda',d:o.ini[tac?1:0]}},AYP,AYL);for(const id in AYL)if(!AYL[id].n)AYL[id].n=AYP[AYL[id].a].n;
 /* ----- el botón, el aro y el recuadro ----- */
 bt.id='ayuBtn';bt.type='button';bt.className='fbtn tog ayb';bt.title='Mostrar ayuda';bt.setAttribute('aria-pressed','false');bt.innerHTML='<svg width="19" height="17" viewBox="0 0 21 19" aria-hidden="true"><path d="M4 1.4 H17 a2.6 2.6 0 0 1 2.6 2.6 V11 a2.6 2.6 0 0 1 -2.6 2.6 H10 L6.2 17.2 V13.6 H4 a2.6 2.6 0 0 1 -2.6 -2.6 V4 a2.6 2.6 0 0 1 2.6 -2.6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 5.7 a2 2 0 1 1 3 1.8 c-.7 .4 -1 .7 -1 1.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="9.6" y="10.1" width="1.8" height="1.8" rx=".9" fill="currentColor"/></svg><span>Mostrar ayuda</span>';
 $('#augBtn').after(bt);
 sv.setAttribute('class','ayr');sv.setAttribute('aria-hidden','true');sv.innerHTML='<path class="h"/><path class="c"/>';const [a1,a2]=sv.children;ca.className='ayu';ca.setAttribute('role','note');
 // el recuadro lleva dentro todos los textos, uno encima de otro, y enseña el que toca: así mide siempre lo mismo. Los que cambian con lo que esté puesto se vuelven a escribir al enseñarlos
 const uni=s=>s.replace(/(\d) (?=(?:[kMmµ]?(?:V|A|Ω|H|F|Hz|Vpp)|%|µF)(?![a-zá-ú]))/g,'$1\u00a0').replace(/([×=]) (?=\d)/g,'$1\u00a0').replace(/± (?=\d)/g,'±\u00a0'),pone=(e,s)=>{if(e._s!==s){e._s=s;e.innerHTML=uni(s)}},
  escribe=id=>{const q=L[id],e=NO[id];const n=val(q.n)===val(q.t)?'':val(q.n)||'',x=q.v?val(q.v):'';pone(e.children[0].children[0],n);pone(e.children[0].children[1],x);if(e.children[0].hidden!==!(n||x))e.children[0].hidden=!(n||x);pone(e.children[1],val(q.t));pone(e.children[2],val(q.d))};
 for(const id in L){const e=document.createElement('div');e.innerHTML='<div class="ap"><span></span><i></i></div><b></b><p></p>';NO[id]=e;ca.appendChild(e);escribe(id)}
 box.append(sv,ca);for(const n of['pointerdown','pointermove','pointerup','click','dblclick','wheel'])ca.addEventListener(n,e=>e.stopPropagation(),{passive:true});ca.addEventListener('click',()=>{const C=nube(),r=pos.r;let b=null;for(const q of sitios()){const k=q.r;if(k[0]<r[0]+r[2]&&k[0]+k[2]>r[0]&&k[1]<r[1]+r[3]&&k[1]+k[3]>r[1])continue;const c=coste(k,C)+q.p;if(!b||c<b.c)b=Object.assign(q,{c})}if(b){mio=b.i;pon(b)}else pon(pos)});
 /* ----- dónde está cada cosa ----- */
 const W_=()=>box.clientWidth,H_=()=>box.clientHeight,inv=m=>{I.copy(m);return I.invert?I.invert():I.getInverse(m)},
  // punto de la escena → imagen [x, y, a qué distancia queda]
  px=p=>{const d=p.distanceTo(CAM.position);v.copy(p).project(CAM);return [(v.x+1)/2*W_(),(1-v.y)/2*H_(),v.z<1?d:1e9]},
  // puntos de la imagen por milímetro, en un punto de la escena
  esc=p=>H_()/(2*Math.tan(CAM.fov*DEG/2))/Math.max(.02,v.copy(p).applyMatrix4(CAM.matrixWorldInverse).z*-1)/1000,
  marco=q=>mul((q.m||AYP[q.a].m)(),MM),
  // sus cajas y sus cilindros: [matriz, x0, y0, z0, x1, y1, z1, eje del cilindro]
  cajas=q=>{const m=marco(q),R=[],b=val(q.b);if(b)for(const c of Array.isArray(b[0])?b:[b])R.push([m,...c]);for(const [x,y,r,z0,z1] of (q.z||[]).concat(q.r?[q.r]:[]))R.push([m,x-r,y-r,z0,x+r,y+r,z1,'z']);if(q.r3){const [x,y,z,r,h]=q.r3;R.push([m,x-r,y,z-r,x+r,y+h,z+r,'y'])}return R},
  // un sector de corona, [x, y, radio de dentro, radio de fuera, ángulo de un lado, ángulo del otro] (0, arriba; como las agujas del reloj): sus puntos en la imagen
  corona=q=>{const [x,y,r0,r1,a,b]=q.s,m=marco(q),n=Math.max(4,Math.ceil((b-a)/.09)),P=[];for(let k=0;k<2;k++)for(let i=0;i<=n;i++){const u=k?b-(b-a)*i/n:a+(b-a)*i/n,r=k?r0:r1;P.push(px(V3(x+r*Math.sin(u),y+r*Math.cos(u),.4).applyMatrix4(m)))}return P},
  // ¿está el punto p (escena) dentro, con g milímetros de holgura? Devuelve lo que ocupa lo que lo contiene: gana lo más pequeño
  dentro=(q,p,g)=>{let s=0;if(q.s){const [x,y,r0,r1,a,b]=q.s;v.copy(p).applyMatrix4(inv(marco(q)));const r=Math.hypot(v.x-x,v.y-y);let u=Math.atan2(v.x-x,v.y-y);while(u<a-.02)u+=2*Math.PI;return Math.abs(v.z)<4&&r>r0&&r<r1&&u<b+.02?(b-a)*(r1*r1-r0*r0)/2:0}for(const [m,x0,y0,z0,x1,y1,z1,e] of cajas(q)){v.copy(p).applyMatrix4(inv(m));if(v.x<x0-g||v.x>x1+g||v.y<y0-g||v.y>y1+g||v.z<z0-Math.max(g,1)||v.z>z1+Math.max(g,1))continue;if(e){const c=(x0+x1)/2,r=(x1-x0)/2+g,d=e==='z'?Math.hypot(v.x-c,v.y-(y0+y1)/2):Math.hypot(v.x-c,v.z-(z0+z1)/2);if(d>r)continue}const t=(x1-x0)*(e==='y'?z1-z0:y1-y0);if(!s||t<s)s=t}return s},
  // nubes de puntos de lo que se rodea: una por trozo
  nubes=q=>{const R=[],y0=q.yM?val(q.yM):-1;if(q.s)return [corona(q)];if(q.pf){const m=marco(q),P=[];for(const [z,r] of q.pf)for(let i=0;i<24;i++){const a=i/12*Math.PI;P.push(px(V3(r*Math.cos(a),r*Math.sin(a),z).applyMatrix4(m)))}return [P]}if(q.B&&!q.z){const P=[];for(const b of q.B())for(const k of b.casters){let u=k;while(u&&u.visible)u=u.parent;if(u)continue;const A=k.geometry.attributes.position,s=Math.max(1,Math.floor(A.count/700));for(let i=0;i<A.count;i+=s){const p=V3().fromBufferAttribute(A,i).applyMatrix4(k.matrixWorld);if(p.y>=y0)P.push(px(p))}}return P.length?[P]:[]}
   for(const [m,x0,y0,z0,x1,y1,z1,e] of cajas(q)){const P=[],c=(x0+x1)/2,r=(x1-x0)/2;if(e)for(let i=0;i<30;i++){const a=i/15*Math.PI,C=c+r*Math.cos(a);for(const k of[0,1])P.push(px((e==='z'?V3(C,(y0+y1)/2+r*Math.sin(a),k?z1:z0):V3(C,k?y1:y0,(z0+z1)/2+r*Math.sin(a))).applyMatrix4(m)))}else for(const x of[x0,x1])for(const y of[y0,y1])for(const z of[z0,z1])P.push(px(V3(x,y,z).applyMatrix4(m)));R.push(P)}return R},
  // contorno de lo que encierra una nube de puntos; con g, agrandado g puntos de la imagen, con las esquinas redondas
  cie=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=Q=>{const R=[];for(const p of Q){while(R.length>1&&(R[R.length-1][0]-R[R.length-2][0])*(p[1]-R[R.length-2][1])-(R[R.length-1][1]-R[R.length-2][1])*(p[0]-R[R.length-2][0])<=0)R.pop();R.push(p)}R.pop();return R};return f(P).concat(f(P.reverse()))},
  gord=(P,g)=>{const R=[];for(const p of cie(P))for(let i=0;i<20;i++){const a=i/10*Math.PI;R.push([p[0]+g*Math.cos(a),p[1]+g*Math.sin(a)])}return cie(R)},
  // un cable: sus puntos en la imagen
  linea=c=>{const n=70,R=[];for(let i=0;i<=n;i++)R.push(px(c.getPointAt(i/n)));return R.filter(p=>p[2]<1e8)},
  // el contorno de un cable: una banda a los dos lados de su línea, con las puntas redondas
  banda=(P,g)=>{const A=[],B=[],n=P.length,Q=[];if(n<2)return [];for(const p of P){const q=Q[Q.length-1];if(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>2.5)Q.push(p)}const N=Q.length;if(N<2)return [];for(let i=0;i<N;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(N-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*g,y=(b[0]-a[0])/l*g;A.push([Q[i][0]+x,Q[i][1]+y]);B.push([Q[i][0]-x,Q[i][1]-y])}
   const pu=(p,a,b)=>{const u=Math.atan2(a[1]-p[1],a[0]-p[0]),R=[];for(let i=1;i<8;i++)R.push([p[0]+g*Math.cos(u-i/8*Math.PI),p[1]+g*Math.sin(u-i/8*Math.PI)]);return R};return A.concat(pu(Q[N-1],A[N-1]),B.reverse(),pu(Q[0],B[N-1]))},
  aro=q=>{if(q.c){const c=q.c();if(!c)return null;const P=linea(c),r=(q.H().r0||.0018)*1000*esc(c.getPointAt(.5));return [banda(P,Math.max(5,r+3.6))]}const R=nubes(q).filter(P=>P.every(p=>p[2]<1e8));return R.length?q.s?R:R.map(P=>gord(P,q.a?4.5:5.5)):null},
  tr=R=>R.map(P=>'M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z').join('');
 /* ----- qué hay donde se señala ----- */
 // El dueño de lo que ha tocado el rayo: el cuerpo que lo contiene dice qué aparato o qué pieza es; en un haz de cables, el más cercano al punto. Después, dentro de él, la parte más pequeña en la que cae el punto
 let DU=null;const duenos=()=>{DU=new Map();for(const id in AYP){const q=AYP[id];if(q.c){const g=q.H().B.g,l=DU.get(g)||[];l.push(id);DU.set(g,l)}else{if(q.g)DU.set(q.g(),id);for(const b of q.B?q.B():[])DU.set(b.g,id)}}},GRA=id=>!!AYP[id].gr,
  cerC=(c,p)=>{let d=1e9;for(let i=0;i<=60;i++)d=Math.min(d,c.getPointAt(i/60).distanceTo(p));return d},
  dueno=h=>{for(let u=h.object;u;u=u.parent){const e=DU.get(u);if(!e)continue;if(typeof e==='string')return e;let b=null,m=1e9;for(const id of e){const c=AYP[id].c();if(!c)continue;const d=cerC(c,h.point);if(d<m){m=d;b=id}}return b}return null},
  segm=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=x*x+y*y,t=l?cl(((p[0]-a[0])*x+(p[1]-a[1])*y)/l,0,1):0;return [Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t),a[2]+(b[2]-a[2])*t]},
  // p: el puntero, en la imagen; tol: a cuántos puntos de una pieza fina vale
  que=(h,p,tol)=>{if(!DU)duenos();let a=h&&dueno(h),e=0;if(h){e=esc(h.point);
   // lo que está dibujado en el cuerpo de otro aparato: las sondas y las pinzas de la placa
   let s=0;for(const id in AYP)if(AYP[id].z&&(!a||GRA(a))){const t=dentro(AYP[id],h.point,.8);if(t&&(!s||t<s)){s=t;a=id}}
   if(a){const P=AYP[a],g=Math.min(6,tol/e);let b=null;s=0;
    if(P.ayu){v.copy(h.point).applyMatrix4(inv(marco(P)));const id=P.ayu(v.clone(),h.point);if(id&&!(L[id].mi&&e<L[id].mi))b=id}
    if(!b)for(const id in AYL){const q=AYL[id];if(q.a!==a||q.so||q.mi&&e<q.mi)continue;const t=dentro(q,h.point,q.mi?.2:g);if(t&&(!s||t<s)){s=t;b=id}}
    if(b)return b;if(!GRA(a))return a}}
   // una pieza fina que pasa cerca del puntero, si no la tapa nada
   let b=null,m=tol;const lej=h?h.distance:1e9;for(const id in AYP){const q=AYP[id];if(q.gr)continue;let d=1e9,z=0;if(q.c){const c=q.c();if(!c)continue;const Q=linea(c),r=.0018*1000*esc(c.getPointAt(.5));for(let i=1;i<Q.length;i++){const s=segm(p,Q[i-1],Q[i]);if(s[0]<d){d=s[0];z=s[1]}}d-=r}else for(const P of nubes(q)){const C=cie(P);if(C.length<3)continue;let den=true,D=1e9;for(let i=0;i<C.length;i++){const a=C[i],b=C[(i+1)%C.length];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<0)den=false;D=Math.min(D,segm(p,a,b)[0])}if(den)D=0;if(D<d){d=D;z=P.reduce((s,q)=>s+q[2],0)/P.length}}
    if(d<m&&z<lej+.012){m=d;b=id}}
   return b||a||null};
 /* ----- dónde va el recuadro ----- */
 // En un lateral, donde menos estorbe: se prueban las cuatro esquinas, más ancho o más estrecho; nunca encima de lo que se está explicando. Mientras valga, no se mueve de ahí. Si tapa algo, al tocarlo se va a otro sitio (mio)
 const toca=(p,m,r)=>p[0]>r[0]-m&&p[0]<r[0]+r[2]+m&&p[1]>r[1]-m&&p[1]<r[1]+r[3]+m,
  // los puntos del aro, cada pocos puntos de la imagen
  puntos=R=>{const Q=[];for(const P of R||[])P.forEach((a,i)=>{const b=P[(i+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/14));for(let j=0;j<n;j++)Q.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return Q},
  coste=(r,C)=>{let c=0,n=0;for(const p of C.A)if(toca(p,8,r))n++;if(n)c+=900+n;for(const [p,k] of C.P)if(toca(p,2,r))c+=k;n=0;for(const p of C.N)if(toca(p,-2,r))n++;return c+(n?.1+Math.min(1.4,n/C.N.length*22):0)},
  nube=()=>{const N=[],P=[],A=L[act].a||act;for(const p of DESK.pts||[]){const q=px(p);if(q[2]<1e8)N.push(q)}const W=W_(),H=H_();for(const id in AYL){const q=AYL[id];if(id===act||q.so||q.mi)continue;const c=q.s?[]:cajas(q);if(!c.length)continue;const [m,x0,y0,z0,x1,y1,z1]=c[0],p=px(V3((x0+x1)/2,(y0+y1)/2,z1).applyMatrix4(m));if(p[2]<1e8&&p[0]>0&&p[0]<W&&p[1]>0&&p[1]<H)P.push([p,q.a===A?.35:.06])}return {A:puntos(PT),P,N}},
  mide=w=>{ca.style.width=w+'px';return ca.offsetHeight},
  sitios=()=>{const W=W_(),H=H_(),b=box.getBoundingClientRect(),F=PM()&&TALL,m=PM()?6:10,t=Math.max(0,...[...document.querySelectorAll('.ctls .ctl>*')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect().bottom-b.top))+7,q=PM()?null:mcBox.getBoundingClientRect(),p=q&&q.width?[q.left-b.left,q.top-b.top,q.width,q.height]:null,R=[],hue=r=>!p||r[0]>=p[0]+p[2]+7||r[0]+r[2]<=p[0]-7||r[1]>=p[1]+p[3]+7||r[1]+r[3]<=p[1]-7;
   for(const w of F?[W-2*m]:[520,460,410,370,330,296].filter(w=>w<W*.62)){const h=mide(w);for(const [i,r] of[[m,H-m-h],[W-m-w,H-m-h],[m,t],[W-m-w,t]].entries()){let y=r[1];if(!hue([r[0],y,w,h])){y=p[1]+p[3]/2<H/2?p[1]+p[3]+8:p[1]-8-h;if(!hue([r[0],y,w,h]))continue}if(y<t-.5||y+h>H-m+.5)continue;R.push({r:[r[0],y,w,h],p:i*.03+Math.abs(w-(F?w:410))*.0003,i})}}return R},
  pon=q=>{pos=q;ca.style.cssText='width:'+q.r[2]+'px;left:'+q.r[0]+'px;top:'+q.r[1]+'px'},
  coloca=fijo=>{if(!on||!box.clientWidth)return;camSet();CAM.updateMatrixWorld();const C=nube();if(fijo&&pos&&!C.A.some(p=>toca(p,8,pos.r)))return;let b=null;for(const q of sitios()){const c=coste(q.r,C)+q.p-(pos&&pos.i===q.i&&pos.r[2]===q.r[2]?.25:0)-(q.i===mio?1.5:0);if(!b||c<b.c)b=Object.assign(q,{c})}if(!b){const m=6,h=mide(W_()-2*m);b={r:[m,H_()-m-h,W_()-2*m,h],i:0}}pon(b);cam=''},
  // en cada imagen: el aro sigue a la pieza, y se pone al día lo que marca
  sitio=q=>{if(q.B&&!q.z)return q.B().map(b=>b.g.matrixWorld.elements.map(x=>x.toFixed(4)).join()).join();if(q.c){const c=q.c();return c?c.uuid||(c.uuid=Math.random()):''}return ''},
  sigue=()=>{if(!on)return;const q=L[act];escribe(act);const c=[...CAM.matrixWorld.elements].map(x=>x.toFixed(5)).join()+CAM.aspect.toFixed(4),k=c+act+sitio(q)+(typeof q.b==='function'?JSON.stringify(q.b()):'');if(k===cam)return;const gira=sigue.c&&sigue.c!==c;sigue.c=c;cam=k;if(gira){clearTimeout(tm);tm=setTimeout(()=>coloca(false),280)}
   sv.setAttribute('viewBox','0 0 '+W_()+' '+H_());PT=act==='ini'?null:aro(q);const d=PT?tr(PT):'';a1.setAttribute('d',d);a2.setAttribute('d',d)},
  va=(id,fijo=true)=>{if(!on)return;id=id||'ini';if(!L[id])return;if(id!==act){NO[act].classList.remove('v');act=id;NO[id].classList.add('v')}cam='';camSet();CAM.updateMatrixWorld();sigue();coloca(fijo);sigue()};
 NO.ini.classList.add('v');{const f=insDraw;insDraw=(...a)=>{const r=f(...a);sigue();return r}}
 // lo que mueve el panel de mandos lo explica también la ayuda, en vez de iluminarse
 {const f=HL.show;HL.show=k=>{if(!on)f(k);else if((o.hl||{})[k])va(o.hl[k])}}
 // lo que se está explicando; en la caja de décadas, también qué interruptor
 const cual=id=>id+(id==='caj.int'?ayIn:'');
 /* ----- con qué se elige ----- */
 const en=e=>{const b=box.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
 hover=e=>{const h=pick(e),k=h&&KEYS[h.object.userData.k];box.classList.toggle('grab',!!(k&&k.grab));box.classList.toggle('ptr',!!(k&&k.tap&&!k.grab));clearTimeout(th);if(on&&e.pointerType!=='touch'){const p=en(e);th=setTimeout(()=>{const id=que(h,p,4);if(id)va(id)},90)}};
 box.addEventListener('pointerdown',e=>{clearTimeout(th);H0=null;if(!on||PTR.size>1||!down)return;H0={h:down.h,x:e.clientX,y:e.clientY,t:e.pointerType==='touch',p:en(e)};if(mode==='obj'){const id=que(H0.h,H0.p,H0.t?13:4);if(id)va(id)}});
 box.addEventListener('pointerup',e=>{const q=H0;H0=null;if(!on||!q||PTR.size||Math.hypot(e.clientX-q.x,e.clientY-q.y)>6)return;va(que(q.h,q.p,q.t?13:4))});box.addEventListener('pointerleave',()=>clearTimeout(th));
 // en el móvil, el primer toque en un componente dice qué es; el segundo hace lo suyo
 for(const k of o.toca||[]){const f=KEYS[k].tap;KEYS[k].tap=h=>{if(on&&H0&&H0.t){const a=cual(act);if(cual(que(h,H0.p,13))!==a)return}f(h)}}
 new ResizeObserver(()=>{if(on)setTimeout(()=>{coloca(false);cam='';sigue()},60)}).observe(box);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(on)coloca(false)});
 bt.onclick=()=>AYU.pon(!on);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&on&&!WIN&&!MDAQ&&$('#dlg').hidden)AYU.pon(false)});{const f=reinicio;reinicio=()=>{f();AYU.pon(false)}}
 return AYU={va,pon(x){x=!!x;if(x===on)return;on=x;bt.classList.toggle('on',on);bt.setAttribute('aria-pressed',on);document.body.classList.toggle('ayuda',on);ca.classList.toggle('on',on);sv.classList.toggle('on',on);clearTimeout(th);clearTimeout(tm);if(on){PT=null;pos=null;mio=-1;va('ini',false)}else{NO[act].classList.remove('v');act='ini';NO.ini.classList.add('v');PT=null;a1.setAttribute('d','');a2.setAttribute('d','')}invalidate()},get on(){return on},get act(){return act},get pos(){return pos},get aro(){return PT},que:(x,y,tol=4)=>{const b=box.getBoundingClientRect(),h=pick({clientX:b.left+x,clientY:b.top+y});return que(h,[x,y],tol)},L,esc,nubes:id=>{camSet();CAM.updateMatrixWorld();return L[id].c?[linea(L[id].c())]:nubes(L[id])},coloca,texto:id=>{escribe(id);return [...NO[id].children].map(e=>e.innerText||e.textContent)},alto:()=>ca.offsetHeight}}
