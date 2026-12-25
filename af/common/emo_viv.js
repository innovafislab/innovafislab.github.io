/* ================= todas las teclas, palancas y mandos responden ================= */
// También los que en la práctica no hacen falta, y los interruptores de detrás. Las piezas vivas (Cuerpo.viva, emo_m2.js) no gastan nada mientras están quietas: al moverse, cambian de sitio sus vértices dentro de la malla de su aparato. Va después de c.js, porque necesita KEYS
// Cada una: n, nombre; t, qué es; w y h, lo que ocupa (m), o r, su radio; z, lo que sobresale; cj, si también se toca de lado, la caja que se toca [ancho, alto, fondo, cuánto sale]; x0, cómo está dibujada; f(v), lo que hace. VIVO['clave.nombre'], en c.js: lo que hace en esa práctica, además
//  tec: tecla. c, lo que se hunde; fija: se queda dentro hasta el toque siguiente; x0, 1 si está dibujada dentro
//  bas: interruptor basculante. a: ángulos de 0 y de 1 (rad), alrededor de eje ('x' o 'y')
//  pal: palanca. pos: sus sitios, [dx, dy] respecto del dibujado; x0, cuál es
//  gir: mando. a0, a1: ángulos de los topes (grados, 0 arriba, como las agujas del reloj); x0, el dibujado; mue: grados de una muesca a otra; paso: con saltos de tantos grados; sale: lo que sale de sus agujeros para cambiar de sitio
const PVIV=[];let vivPaso,vivDes,vivIni,vivPon;{const T=new THREE.Matrix4(),L=new THREE.Matrix4(),R=new THREE.Matrix4(),I=new THREE.Matrix4(),N=new THREE.Matrix3(),ACT=new Set(),HIS=[],inv=m=>{const q=new THREE.Matrix4().copy(m);return q.invert?q.invert():new THREE.Matrix4().getInverse(m)},le=(a,b,t)=>a+(b-a)*t,
 sube=(at,a,n)=>{const r=at.updateRange,o=a*3,c=n*3;if(r.count<0){r.offset=o;r.count=c}else{const e=Math.max(r.offset+r.count,o+c);r.offset=Math.min(r.offset,o);r.count=e-r.offset}at.needsUpdate=true},
 // la pieza v, en x: sus vértices, desde los de partida
 pinta=v=>{const x=v.x;L.identity();if(v.t==='tec')L.makeTranslation(0,0,-v.c*(x-v.x0));else if(v.t==='bas'){const a=le(v.a[0],v.a[1],x)-le(v.a[0],v.a[1],v.x0);v.eje==='x'?L.makeRotationX(a):L.makeRotationY(a)}else if(v.t==='pal'){const i=Math.floor(x),p=v.pos[i],q=v.pos[Math.min(v.pos.length-1,i+1)],o=v.pos[v.x0],k=x-i;L.makeTranslation(le(p[0],q[0],k)-o[0],le(p[1],q[1],k)-o[1],0)}
  else{L.makeRotationZ(-(x-v.x0)*DEG);if(v.sale&&v.d0!==undefined){const k=cl(Math.abs((x-v.d0)/((v.o-v.d0)||1)),0,1);L.elements[14]=v.sale*Math.sin(Math.PI*k)}}
  T.copy(v.M).multiply(L).multiply(v.I);N.setFromMatrix4(T);const e=T.elements,n=N.elements;for(const q of v.P){const p=q.me.geometry.attributes.position,m=q.me.geometry.attributes.normal,A=p.array,B=m.array,o=3*q.a;if(!q.p){q.p=A.slice(o,o+3*q.n);q.m=B.slice(o,o+3*q.n)}const P=q.p,Q=q.m,gi=v.t==='gir'||v.t==='bas';
   for(let i=0;i<3*q.n;i+=3){const X=P[i],Y=P[i+1],Z=P[i+2];A[o+i]=e[0]*X+e[4]*Y+e[8]*Z+e[12];A[o+i+1]=e[1]*X+e[5]*Y+e[9]*Z+e[13];A[o+i+2]=e[2]*X+e[6]*Y+e[10]*Z+e[14];if(gi){const a=Q[i],b=Q[i+1],c=Q[i+2];B[o+i]=n[0]*a+n[3]*b+n[6]*c;B[o+i+1]=n[1]*a+n[4]*b+n[7]*c;B[o+i+2]=n[2]*a+n[5]*b+n[8]*c}}
   sube(p,q.a,q.n);if(gi)sube(m,q.a,q.n)}},
 sitio=v=>hacia(v.me.matrixWorld,0,0,0),
 // a x, poco a poco; h: se apunta, por si era el primer toque de un doble clic
 lleva=(v,x,h=1)=>{if(h){HIS.push([RELOJ,v,v.o]);if(HIS.length>24)HIS.shift()}v.d0=v.x;v.o=x;ACT.add(v);if(v.f)v.f(x);const g=typeof VIVO==='object'&&VIVO[v.k+'.'+v.n];if(g)g(x);invalidate()};
 for(const b of BODIES)for(const v of b.V||[]){const me=v.me=new THREE.Mesh(v.cj?new THREE.BoxGeometry(...v.cj.slice(0,3)):v.r?new THREE.CircleGeometry(v.r+.0016,24):new THREE.PlaneGeometry(v.w+.0028,v.h+.0028),new THREE.MeshBasicMaterial({visible:false})),q=b.casters.find(c=>c.userData.k),k='viv'+PVIV.length;v.k=q?q.userData.k:'';v.x0=v.x0||0;v.x=v.o=v.x0;v.I=inv(v.M);
  // la zona que se toca, justo por fuera de la pieza
  me.applyMatrix4(v.M);me.translateZ(v.cj?v.cj[3]:(v.z||.004)+.0006+(v.t==='tec'&&v.x0?v.c:0));if(v.t==='pal')me.translateY(v.dy||0);me.userData={pick:true,k,noFit:true};b.g.add(me);me.updateMatrixWorld(true);PVIV.push(v);
  const K=KEYS[k]={des:1,dbl:()=>{const d=KEYS[v.k]&&KEYS[v.k].dbl;return typeof d==='function'?d():d||[sitio(v),Math.max(.22,dist*.42),az,el]}},E=()=>rumbo(me.matrixWorld,0,0,1).normalize();
  if(v.t==='gir'){const ang=p=>{const j=p.clone().applyMatrix4(inv(me.matrixWorld));return [Math.atan2(j.x,j.y)/DEG,Math.hypot(j.x,j.y)]},a0=v.a0??-135,a1=v.a1??135,va=x=>{x=v.vuelta?x:cl(x,a0,a1);if(v.mue)x=a0+Math.round((x-a0)/v.mue)*v.mue;if(Math.abs(x-v.x)<1e-6)return;if(v.mue)SON.muesca(sitio(v),.9);if(v.f)v.f(x);v.x=v.o=x;pinta(v);invalidate()};
   if(v.paso)K.tap=h=>{const [a]=ang(h.point);let x=v.o+v.paso;if(!v.vuelta&&x>a1+1e-6)x=a0;SON.saca(sitio(v));lleva(v,x);v.son=1};
   else{K.grab=h=>{const n=E(),p=planePt(n,h.point);if(!p)return null;let a=ang(p)[0],s=v.x;return {move(){const q=planePt(n,h.point);if(!q)return;const b=ang(q)[0],d=((b-a)%360+540)%360-180;a=b;s=v.vuelta?s+d:cl(s+d,a0,a1);va(s)}}};
    // un toque en el borde lleva la marca a ese sitio, sin saltos
    K.tap=h=>{const [a,d]=ang(h.point);if(d<v.r*.45)return;let t=v.vuelta?v.x+((a-v.x)%360+540)%360-180:cl(a,a0,a1);if(v.mue){t=a0+Math.round((t-a0)/v.mue)*v.mue;SON.muesca(sitio(v),.9)}HIS.push([RELOJ,v,v.o]);v.o=t;ACT.add(v);invalidate()}}}
  else K.tap=()=>{const p=sitio(v);if(v.t==='tec'){SON.boton(p,v.vol||.7);if(v.fija)lleva(v,v.o?0:1);else{v.t0=.09;lleva(v,1)}}else if(v.t==='bas'){SON.bascula(p,1);lleva(v,v.o?0:1)}else{const n=v.pos.length;v.s=v.s||1;if(v.o+v.s<0||v.o+v.s>=n)v.s=-v.s;SON.muesca(p,.7);lleva(v,v.o+v.s)}}}
 // los mandos que van aparte y que nadie maneja en esta práctica: giran, y ya está
 MANDOS.forEach((m,i)=>{const k0=m.d.userData.k,q=k0&&KEYS[k0];if(q&&q.grab)return;const a=-m.g.rotation.z/DEG,s={v:cl(m.va(a),Math.min(m.v0,m.v1),Math.max(m.v0,m.v1))},v0=s.v,k='lib'+i;let l=null;mandoK(k,m,{get:()=>s.v,set(v){s.v=v;m.pon(v);const f=typeof VIVO==='object'&&VIVO[(k0||'')+'.mando'];if(f)f(v,m);invalidate()},p:(m.v1-m.v0)/100,r:(m.v1-m.v0)/50},q?q.dbl:()=>[hacia(m.d.matrixWorld,0,0,0),.30,az,el]);m.libre=()=>{s.v=v0;m.pon(v0)}});
 // el control desde fuera: la pieza n del cuerpo B, a x, sin hacer lo suyo; ya, sin recorrido
 vivPon=(B,n,x,ya)=>{const v=(B.V||[]).find(q=>q.n===n);if(!v||!v.me||v.o===x&&v.x===x)return;v.o=x;if(ya){v.x=x;pinta(v)}else ACT.add(v);invalidate()};
 const VEL={tec:16,bas:14,pal:16,gir:640};
 vivPaso=dt=>{if(!ACT.size)return false;for(const v of ACT){const q=dt*(v.t==='pal'?VEL.pal:VEL[v.t]),d=v.o-v.x;v.x=Math.abs(d)<=q?v.o:v.x+Math.sign(d)*q;pinta(v);if(v.t==='gir'&&!v.paso&&v.f)v.f(v.x);if(v.x!==v.o)continue;if(v.t0>0){v.t0-=dt;if(v.t0<=0){v.t0=0;lleva(v,0,0)}continue}if(v.son){v.son=0;SON.enchufa(sitio(v),.8)}ACT.delete(v)}return true};
 // vuelta atrás de los toques de un doble clic; y todo a su sitio, al volver a empezar
 vivDes=d=>{while(HIS.length&&HIS[HIS.length-1][0]>=d.r-1e-9){const [,v,x]=HIS.pop();v.t0=0;lleva(v,x,0)}};
 vivIni=()=>{HIS.length=0;for(const v of PVIV)if(v.o!==v.x0||v.x!==v.x0){v.t0=0;v.x=v.x0;lleva(v,v.x0,0);pinta(v)}for(const m of MANDOS)if(m.libre)m.libre()}}
{const f=paso;paso=dt=>{const a=f(dt);return vivPaso(dt)||a}}{const f=reinicio;reinicio=()=>{vivIni();f()}}
Object.assign(API,{despeja,REPS,alto,PVIV,MANDOS,vivPon,THREE,camSet,cv,dedo:(x,y)=>pick({clientX:x,clientY:y}),pasoV:dt=>paso(dt),reini:()=>reinicio()});
