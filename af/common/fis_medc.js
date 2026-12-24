/* ================= medir con el calibre en el propio montaje (prácticas del Laboratorio de Física) ================= */
// calFis(o): el calibre deja su sitio en la mesa (CAL_T, de cal.js), va por el aire hasta la pieza y se cierra solo sobre ella; la cámara se acerca y un recuadro enseña el nonio ampliado. Al cerrar, se abre y vuelve a la mesa. Es como calAqui (medc.js), pero con un camino propio y sin tener que cerrarlo a mano, aunque la corredera también se puede arrastrar.
// o.m(): dónde mide (matriz; origen en la cara de la pata fija, en el canto de abajo de la regla; x, hacia donde se abre; z, la cara rotulada); o.lo(): lo que mide la pieza (mm); o.ab: lo que llega abierto de más (mm); o.sal: hacia dónde se aparta antes de irse (m); o.via(): puntos por los que pasa, de la mesa a la pieza; o.v(): la vista [punto, distancia, giro, altura]; o.open(), o.close(): lo que cambia en el montaje; o.listo(): si la pieza ya está en su sitio; o.toca(): se acaba de cerrar
// Devuelve C: on; s, de 0 a 1, el camino; c, de 0 a 1, lo cerrado que está; x, lo que lo ha abierto quien lo arrastra (mm); show(), hide(), ir() (medir otra pieza), sync() (recolocar), paso(dt) (true mientras se mueva), dentro() (true si ya se puede leer), keys (entradas de KEYS)
const calFis=o=>{const G=new THREE.Group(),QR=16,TV=o.tv??1.15,UP=V3(0,.045,0),AB=o.ab??11,s_=V3(),card=$('.left .card');SC.add(G);G.add(CAL);tag(CSL,'csl');
 const pose=m=>{const p=V3(),q=new THREE.Quaternion();m.decompose(p,q,s_);return {p,q}},rest=()=>{CAL_T.updateMatrixWorld(true);return pose(CAL_T.matrixWorld)},pon=e=>{G.position.copy(e.p);G.quaternion.copy(e.q);G.updateMatrixWorld(true)},sua=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 const C={on:false,s:1,c:0,x:0,q:QR,g:G};let fu=false,pe=false,R=null; // fu: está en la pieza y no en la mesa; pe: tiene que irse de donde está; R: el camino: puntos, giros, aberturas
 const ab=v=>{C.q=v;calSet(v)};
 // sale: de donde está a donde toca. Si iba de camino, da la vuelta por donde venía
 const sale=()=>{if(C.s<1&&R&&R.h!==C.on){R.P.reverse();[R.qa,R.qb]=[R.qb,R.qa];[R.a,R.b]=[R.b,R.a];R.h=C.on;C.s=1-C.s;fu=C.on;return}
  const h=C.on,e=h?pose(o.m()):rest(),A=G.position.clone(),v=o.via&&fu!==h?o.via():[],sl=o.sal||UP;if(!h)v.reverse();
  R={h,P:[A,A.clone().add(fu?sl:UP),...v,e.p.clone().add(h?sl:UP),e.p],qa:G.quaternion.clone(),qb:e.q,a:C.q,b:h?o.lo()+AB:QR};C.s=0;fu=h};
 C.paso=dt=>{let mv=false;
  if(pe){mv=true;C.x=Math.max(0,C.x-dt*120);if(C.c>0){C.c=Math.max(0,C.c-dt/.20);ab(o.lo0+AB*(1-ease(C.c))+C.x)}if(C.c<=0){pe=false;sale()}}
  else if(C.s<1){mv=true;if(!(C.on&&o.listo&&!o.listo()&&C.s>=.55)){C.s=Math.min(1,C.s+dt/TV);const s=ease(C.s);if(C.s>=1)pon({p:R.P[R.P.length-1],q:R.qb});else pon({p:ruta(R.P,s),q:R.qa.clone().slerp(R.qb,sua(.14,.62,s))});ab(R.a+(R.b-R.a)*sua(.30,.75,s))}}
  else if(C.on&&C.c<1){mv=true;C.c=Math.min(1,C.c+dt/.42);o.lo0=o.lo();ab(o.lo0+AB*(1-ease(C.c)));if(C.c>=1&&o.toca)o.toca()}
  ver();return mv};
 C.dentro=()=>C.on&&!pe&&C.s>=1&&C.c>=1;
 C.set=v=>{if(!C.dentro())return;const l=o.lo();C.x=v-l<.05?0:Math.min(60,Math.round((v-l)*100)/100);ab(l+C.x);sig()};
 // ha cambiado el sitio de la mesa o la pieza: si no se estaba moviendo, se recoloca sin camino
 C.sync=()=>{if(C.s<1||pe)return;pon(C.on?pose(o.m()):rest());if(C.on&&C.c>=1){o.lo0=o.lo();ab(o.lo0+C.x)}};
 let vi=null;const ver=()=>{const v=C.dentro();if(v!==vi){vi=v;card.classList.toggle('medl',v)}};
 const ME=medirAqui({vista:()=>o.v(),open(){if(o.open)o.open();C.on=true;C.x=0;pe=C.s>=1;if(!pe)sale()},close(){C.on=false;card.classList.remove('medc');if(o.close)o.close();pe=C.s>=1;if(!pe)sale()}});
 C.show=()=>{if(ME.on)return;card.classList.add('medc');ME.show()};C.hide=q=>ME.hide(q);C.ir=()=>{if(!C.on)return;pe=true;ME.va();invalidate()};
 // al abrir la práctica, en la mesa
 C.fuera=()=>{if(ME.on)ME.hide(false);C.on=fu=pe=false;C.s=1;C.c=C.x=0;R=null;pon(rest());ab(QR);ver()};
 C.keys={cal:{tap(){if(!C.on&&(!o.puede||o.puede()))C.show()},dbl:false},csl:{tap(){if(!C.on&&(!o.puede||o.puede()))C.show()},dbl:false,grab(h){if(!C.dentro())return null;const e=G.matrixWorld.elements,nz=V3(e[8],e[9],e[10]).normalize(),x=V3(e[0],e[1],e[2]).normalize(),p0=planePt(nz,h.point),q0=C.q;if(!p0)return null;return {move(){const p=planePt(nz,h.point);if(p)C.set(q0+p.sub(p0).dot(x)*1000)}}}}};
 // el nonio: del cero a la última raya, con las cifras de la regla
 {const d=document.createElement('div'),g=document.createElement('figure');d.className='rz';d.setAttribute('role','img');d.setAttribute('aria-label','El nonio del calibre, ampliado');g.innerHTML='<figcaption>Nonio (0,05 mm)</figcaption>';g.prepend(d);const eje=i=>{const e=G.matrixWorld.elements;return V3(e[4*i],e[4*i+1],e[4*i+2]).normalize()};
 const PN=mkPin('pinN','','El nonio del calibre, de cerca',{cls:'lect fix',draw(br){if(!C.on)return;const q=rectIn(d,br);if(q.w<20)return;const r=nzRect(q.w,q.h,CALU.uSl.value),v=AG.visible;AG.visible=false;CALU.uFr.value=1;drawOrtho(q,V3(mm(r.x),mm(r.y),.0032).applyMatrix4(G.matrixWorld),eje(2).negate(),eje(1),mm(r.sx),{near:.012,far:.0050,bg:CLARO});CALU.uFr.value=0;AG.visible=v}});PN.el.append(g)}
 pon(rest());calSet(QR);return C};
