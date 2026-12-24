/* ================= medir con el calibre, en la propia escena ================= */
// calAqui(o): el calibre deja su sitio en la mesa (CAL_T), va hasta lo que se mide y la cámara se acerca; un recuadro enseña el nonio ampliado. Al cerrar, vuelve a la mesa. Necesita cal.js y S.q (abertura, mm) y, si se miden varias cosas, S.m (cuál).
// o.P: lo que se puede medir. De cada cosa: m(), el sitio del calibre (matriz: origen en la cara de la pata fija, en el canto de abajo de la regla; x, hacia donde se abre; z, la cara rotulada); lo(), lo que mide la cosa (mm); in: 1, si es un hueco y se mide con las orejas; q0, la abertura al llegar; a y b, los topes del deslizador; sal, hacia dónde se aparta el calibre antes de irse (m); v(), la vista [punto, distancia, giro, altura]
// o.open(), o.close(): lo que cambia en el montaje; o.esp: segundos que tarda en llegar la pieza a su sitio; o.listo(i): si ya puede salir
// Devuelve C: on; m, lo que se está midiendo; u[i], de 0 a 1, cuánto ha llegado a su sitio la pieza i; s, de 0 a 1, el camino del calibre; show(), hide(), ir(i), set(v), paso(dt) (true mientras se mueva algo), sl() (el deslizador del panel), keys (entradas de KEYS), dentro() (true si ya se puede leer)
const CMV=new THREE.Group();SC.add(CMV);CMV.add(CAL);tag(CSL,'csl');
const calAqui=o=>{const n=o.P.length,C={on:false,s:1,u:Array(n).fill(0),P:o.P},QR=18,TE=o.esp??.55,UP=V3(0,.045,0),p_=V3(),s_=V3();let A=null,B=null,qa=QR;
 const pose=m=>{const p=V3(),q=new THREE.Quaternion();m.decompose(p,q,s_);return {p,q}},rest=()=>{CAL_T.updateMatrixWorld(true);return pose(CAL_T.matrixWorld)},im=()=>S.m||0,cur=()=>o.P[im()];
 const pon=e=>{CMV.position.copy(e.p);CMV.quaternion.copy(e.q);CMV.updateMatrixWorld(true)};
 // de donde esté a donde toque: se aparta, va por encima y baja
 const ve=()=>{const e=C.on?pose(cur().m()):rest();e.sal=C.on&&cur().sal||UP;A={p:CMV.position.clone(),q:CMV.quaternion.clone(),sal:B?B.sal:UP};B=e;qa=CALU.uSl.value;C.s=0;invalidate()};
 C.paso=dt=>{let mv=false;for(let i=0;i<n;i++){const t=C.on&&i===im()?1:0;if(C.u[i]!==t){if(o.listo&&!o.listo(i)){mv=true;continue}C.u[i]=t?Math.min(1,C.u[i]+dt/TE):Math.max(0,C.u[i]-dt/TE);mv=true}}
  if(C.s<1&&B&&!(C.on&&C.u[im()]<.75&&C.s>=.42)){C.s=Math.min(1,C.s+dt/(TE+.45));const s=ease(C.s);if(C.s>=1)pon(B);else{pon({p:ruta([A.p,A.p.clone().add(A.sal),B.p.clone().add(B.sal),B.p],s),q:A.q.clone().slerp(B.q,ease(cl((s-.18)/.6,0,1)))})}calSet(qa+((C.on?S.q:QR)-qa)*s);mv=true}
  return mv};
 // el sitio del calibre cambia (otra pieza en el mismo sitio, otra medida): se recoloca sin camino si no se estaba moviendo
 C.sync=()=>{if(C.s>=1){pon(C.on?pose(cur().m()):rest());calSet(C.on?S.q:QR)}};
 C.dentro=()=>C.on&&C.s>=1;
 C.set=v=>{const P=cur(),l=P.lo();v=P.in?cl(v,P.a??0,l):cl(v,l,P.b);v=Math.abs(v-l)<.024?l:Math.round(v*100)/100;if(v===S.q)return;S.q=v;if(C.s>=1)calSet(v);sig()};
 const ME=medirAqui({vista:()=>cur().v(),open(){if(o.open)o.open();C.on=true;S.q=cur().q0;ve()},close(){C.on=false;$('.left .card').classList.remove('medc');if(o.close)o.close();ve()}});
 C.ME=ME;C.show=()=>{if(ME.on)return;$('.left .card').classList.add('medc');ME.show()};C.hide=q=>ME.hide(q);
 C.ir=i=>{if(i===S.m)return;S.m=i;if(C.on){S.q=cur().q0;if(o.ir)o.ir(i);ve();ME.va()}sig()};
 C.sl=()=>{const P=cur();return {l:()=>'Abertura',n:'Abertura del calibre',a:P.a,b:P.b,s:.05,f:.05,g:()=>S.q,w:C.set}};
 C.keys={cal:{tap(){if(!C.on)C.show()},dbl:()=>C.on?[...cur().v()]:false},csl:{tap(){if(!C.on)C.show()},dbl:()=>C.on?[...cur().v()]:false,
  // la parte móvil se arrastra a lo largo de la regla
  grab(h){if(!C.dentro())return null;const e=CMV.matrixWorld.elements,nz=V3(e[8],e[9],e[10]).normalize(),x=V3(e[0],e[1],e[2]).normalize(),p0=planePt(nz,h.point),q0=S.q;if(!p0)return null;return {move(){const p=planePt(nz,h.point);if(p)C.set(q0+p.sub(p0).dot(x)*1000)}}}}};
 // el nonio, de cerca: del cero a la última raya, con las cifras de la regla
 const rz=document.createElement('div'),fg=document.createElement('figure');rz.className='rz';rz.setAttribute('role','img');rz.setAttribute('aria-label','El nonio del calibre, ampliado');fg.innerHTML='<figcaption>Nonio (0,05 mm)</figcaption>';fg.prepend(rz);
 const PN=mkPin('pinN','','El nonio del calibre, de cerca',{cls:'lect fix',draw(br){if(!C.on)return;const q=rectIn(rz,br);if(q.w<20)return;const r=nzRect(q.w,q.h,CALU.uSl.value),e=CMV.matrixWorld.elements,v=typeof AG!=='undefined'&&AG.visible;if(v)AG.visible=false;CALU.uFr.value=1;drawOrtho(q,V3(mm(r.x),mm(r.y),.0032).applyMatrix4(CMV.matrixWorld),V3(-e[8],-e[9],-e[10]).normalize(),V3(e[4],e[5],e[6]).normalize(),mm(r.sx),{near:.012,far:.0050,bg:CLARO});CALU.uFr.value=0;if(v)AG.visible=true}});PN.el.append(fg);
 pon(rest());calSet(QR);return C};
