/* ================= medir con el calibre o con una regla, en la propia escena ================= */
// calAqui(o): el aparato deja su sitio en la mesa, va hasta lo que se mide y la cámara se acerca; un recuadro enseña ampliado lo que hay que leer (el nonio; o, cuando ya están en su sitio, los dos extremos junto a la regla). Al cerrar, vuelve a la mesa. El calibre es el de cal.js, y su sitio en la mesa, CAL_T; con calibre hace falta S.q (su abertura, mm). Si solo se usan reglas, cal.js no hace falta. Si se miden varias cosas, S.m dice cuál.
// o.P: lo que se puede medir. De cada cosa: m(), el sitio del aparato (matriz; en el calibre: origen en la cara de la pata fija, en el canto de abajo de la regla; x, hacia donde se abre; z, la cara rotulada); sal, hacia dónde se aparta antes de irse (m); v(), la vista [punto, distancia, giro, altura]
//  con el calibre: lo(), lo que mide la cosa (mm); in: 1, si es un hueco y se mide con las orejas; q0, la abertura al llegar; a y b, los topes del deslizador
//  con una regla: rg, {g: su grupo, rest(): su sitio en la mesa (matriz), k: su clave de KEYS, sal: hacia dónde se aparta al dejar ese sitio, si no es hacia arriba}; sl, su deslizador ({l, n, a, b, s, f, g, w}, como en mcSl), que la desplaza a lo largo de x; ex, los dos extremos: [{t: rótulo, c(): punto, ancho: m}…]; ok(), si le falta algo para poder leer (una cinta que aún está saliendo)
// o.open(), o.close(): lo que cambia en el montaje; o.esp: segundos que tarda en llegar la pieza a su sitio; o.listo(i): si ya puede salir
// Devuelve C: on; m, lo que se está midiendo; u[i], de 0 a 1, cuánto ha llegado a su sitio la pieza i; s, de 0 a 1, el camino del aparato; show(), hide(), ir(i), set(v), sync() (recolocar), paso(dt) (true mientras se mueva algo), sl() (el deslizador del panel), keys (entradas de KEYS), dentro() (true si ya se puede leer)
const CMV=new THREE.Group(),HCAL=typeof CAL!=='undefined';SC.add(CMV);if(HCAL){CMV.add(CAL);tag(CSL,'csl')}
const calAqui=o=>{const n=o.P.length,C={on:false,u:Array(n).fill(0),P:o.P},QR=18,TE=o.esp??.55,UP=V3(0,.045,0),s_=V3(),card=$('.left .card');let qa=QR;
 const pose=m=>{const p=V3(),q=new THREE.Quaternion();m.decompose(p,q,s_);return {p,q}},im=()=>S.m||0,cur=()=>o.P[im()];
 // los aparatos: el calibre y las reglas. s: su camino; A y B: de dónde sale y adónde va; fu: está fuera de la mesa
 const CI={g:CMV,rest:()=>{CAL_T.updateMatrixWorld(true);return CAL_T.matrixWorld}},IN=HCAL?[CI]:[];for(const q of o.P)if(q.rg&&!IN.includes(q.rg)){IN.push(q.rg)}for(const I of IN)Object.assign(I,{s:1,A:null,B:null,fu:false});const ins=q=>q.rg||CI,usa=I=>C.on&&ins(cur())===I;
 const pon=(I,e)=>{I.g.position.copy(e.p);I.g.quaternion.copy(e.q);I.g.updateMatrixWorld(true)};
 // de donde esté a donde toque: se aparta, va por encima y baja
 const ve=()=>{for(const I of IN){const h=usa(I);if(!h&&!I.fu)continue;const e=pose(h?cur().m():I.rest());e.sal=h&&cur().sal||I.sal||UP;I.A={p:I.g.position.clone(),q:I.g.quaternion.clone(),sal:I.B?I.B.sal:I.sal||UP};I.B=e;I.s=0;I.fu=h}if(HCAL)qa=CALU.uSl.value;invalidate()};
 C.paso=dt=>{let mv=false;for(let i=0;i<n;i++){const t=C.on&&i===im()?1:0;if(C.u[i]!==t){if(t&&o.listo&&!o.listo(i)){mv=true;continue}C.u[i]=t?Math.min(1,C.u[i]+dt/TE):Math.max(0,C.u[i]-dt/TE);mv=true}}
  for(const I of IN)if(I.s<1){mv=true;if(I.fu&&C.u[im()]<.75&&I.s>=.42)continue;I.s=Math.min(1,I.s+dt/(TE+.45));const s=ease(I.s),A=I.A,B=I.B;if(I.s>=1)pon(I,B);else pon(I,{p:ruta([A.p,A.p.clone().add(A.sal),B.p.clone().add(B.sal),B.p],s),q:A.q.clone().slerp(B.q,ease(cl((s-.18)/.6,0,1)))});if(I===CI)calSet(qa+((I.fu?S.q:QR)-qa)*s)}
  ver();return mv};
 Object.defineProperty(C,'s',{get:()=>Math.min(...IN.map(I=>I.s))});
 // el sitio del aparato cambia (otra pieza en el mismo sitio, otra medida): se recoloca sin camino si no se estaba moviendo
 C.sync=()=>{for(const I of IN)if(I.s>=1){const h=usa(I);pon(I,pose(h?cur().m():I.rest()));if(I===CI)calSet(h?S.q:QR)}};
 C.dentro=()=>C.on&&C.s>=1&&C.u[im()]>=1&&(!cur().ok||cur().ok());
 C.set=v=>{const P=cur(),l=P.lo();v=P.in?cl(v,P.a??0,l):cl(v,l,P.b);v=Math.abs(v-l)<.024?l:Math.round(v*100)/100;if(v===S.q)return;S.q=v;if(CI.s>=1)calSet(v);sig()};
 let F=[],vi=null;const ver=()=>{const v=C.dentro();if(v!==vi){vi=v;card.classList.toggle('medl',v)}},cls=()=>{const h=!!(C.on&&cur().rg);card.classList.toggle('medr',h);if(h)cur().ex.forEach((x,i)=>{const c=F[i].querySelector('figcaption');if(c.innerHTML!==x.t)c.innerHTML=x.t})},ini=()=>{if(!cur().rg)S.q=cur().q0;cls()};
 const ME=medirAqui({vista:()=>cur().v(),open(){if(o.open)o.open();C.on=true;ini();ve()},close(){C.on=false;card.classList.remove('medc');cls();if(o.close)o.close();ve()}});
 C.ME=ME;C.show=()=>{if(ME.on)return;card.classList.add('medc');ME.show()};C.hide=q=>ME.hide(q);
 C.ir=i=>{if(i===im())return;S.m=i;if(C.on){ini();if(o.ir)o.ir(i);ve();ME.va()}sig()};
 C.sl=()=>{const P=cur();return P.sl||{l:()=>'Abertura',n:'Abertura del calibre',a:P.a,b:P.b,s:.05,f:.05,g:()=>S.q,w:C.set}};
 // lo que se arrastra a lo largo de la regla: la parte móvil del calibre, o la regla entera
 // tocar un aparato que está en la mesa abre lo que se mide con él
 const abre=I=>{if(C.on)return;if(ins(cur())!==I)S.m=o.P.findIndex(q=>ins(q)===I);C.show()},tira=(I,g,w)=>({tap(){abre(I)},dbl:()=>usa(I)?[...cur().v()]:false,grab(h){if(!usa(I)||!C.dentro())return null;const e=I.g.matrixWorld.elements,nz=V3(e[8],e[9],e[10]).normalize(),x=V3(e[0],e[1],e[2]).normalize(),p0=planePt(nz,h.point),q0=g();if(!p0)return null;return {move(){const p=planePt(nz,h.point);if(p)w(q0+p.sub(p0).dot(x)*1000)}}}});
 C.keys=HCAL?{cal:{tap(){abre(CI)},dbl:()=>usa(CI)?[...cur().v()]:false},csl:tira(CI,()=>S.q,v=>C.set(v))}:{};for(const q of o.P)if(q.rg)C.keys[q.rg.k]=tira(q.rg,()=>q.sl.g(),v=>q.sl.w(v));
 // los recuadros: el nonio, del cero a la última raya, con las cifras de la regla; y los dos extremos de lo que se mide con una regla
 const rz=(l,c='')=>{const d=document.createElement('div');d.className='rz '+c;d.setAttribute('role','img');d.setAttribute('aria-label',l);return d},fig=(t,e)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(e);return g};
 const eje=(g,i)=>{const e=g.matrixWorld.elements;return V3(e[4*i],e[4*i+1],e[4*i+2]).normalize()},sinAug=f=>{const v=typeof AG!=='undefined'&&AG.visible;if(v)AG.visible=false;f();if(v)AG.visible=true};
 if(HCAL){const R0=rz('El nonio del calibre, ampliado'),PN=mkPin('pinN','','El nonio del calibre, de cerca',{cls:'lect fix',draw(br){if(!C.on||cur().rg)return;const q=rectIn(R0,br);if(q.w<20)return;const r=nzRect(q.w,q.h,CALU.uSl.value);sinAug(()=>{CALU.uFr.value=1;drawOrtho(q,V3(mm(r.x),mm(r.y),.0032).applyMatrix4(CMV.matrixWorld),eje(CMV,2).negate(),eje(CMV,1),mm(r.sx),{near:.012,far:.0050,bg:CLARO});CALU.uFr.value=0})}});PN.el.append(fig('Nonio (0,05 mm)',R0))}
 if(o.P.some(q=>q.rg)){const E=[rz('Un extremo, junto a la regla, ampliado','r1'),rz('El otro extremo, junto a la regla, ampliado','r2')];F=E.map(e=>fig('',e));const PE=mkPin('pinE','','Los dos extremos, junto a la regla, de cerca',{cls:'lect fix',draw(br){const P=C.dentro()&&cur();if(!P||!P.rg)return;sinAug(()=>P.ex.forEach((x,i)=>{const q=rectIn(E[i],br);if(q.w<20)return;drawOrtho(q,x.c(),eje(P.rg.g,2).negate(),eje(P.rg.g,1),x.ancho,{near:x.near||.03,far:x.far||.012,bg:CLARO})}))}});PE.el.append(...F)}
 for(const I of IN)pon(I,pose(I.rest()));if(HCAL)calSet(QR);return C};
