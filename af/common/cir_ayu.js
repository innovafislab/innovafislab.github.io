/* ================= la ayuda de este bloque ================= */
// Los textos y los sitios de los aparatos están en cir_ayt.js y cir_ayo.js, y los de cada práctica, en su ayu.js: los aparatos y las piezas sueltas, en AYP, y sus partes, en AYL. Aquí se pasan a la ayuda común a todos los bloques (tfe_ayu.js), que pone el botón, el aro y el recuadro
// hl: {lo que mueve el panel (su clave en HLG): lo que se explica entonces}; mas: qué más se distingue al acercar la vista
function ayCir(hl={},mas='las columnas de la placa'){const AP={},L={},k=.001,UNO=new THREE.Matrix4(),en=m=>()=>({matrixWorld:m()}),
 // cuántos puntos de la imagen mide ahora un milímetro, en el centro de una pieza
 ppmm=p=>box.clientHeight/(2*Math.tan(CAM.fov*DEG/2))/Math.max(.02,p.distanceTo(CAM.position))*k,
 // los sitios, de milímetros a las zonas de la ayuda común
 zonas=(q,m)=>{const e=en(m),Z=[];if(q.b)for(const b of Array.isArray(q.b[0])?q.b:[q.b])Z.push(zCaja(b[0]*k,b[3]*k,b[1]*k,b[4]*k,b[2]*k,b[5]*k,e));if(q.r){const [x,y,r,a,b]=q.r;Z.push(zCil('z',a*k,b*k,r*k,x*k,y*k,e))}if(q.r3){const [x,y,z,r,h]=q.r3;Z.push(zCil('y',y*k,(y+h)*k,r*k,x*k,z*k,e))}for(const [a,b,r] of q.z||[])Z.push(zCil('z',a*k,b*k,r*k,0,0,e));
  if(q.s){const [x,y,r0,r1,a,b]=q.s,n=Math.max(1,Math.round((b-a)/.30)),w=2*r1*Math.tan((b-a)/n/2);for(let i=0;i<n;i++)Z.push(zCaja(-w/2*k,w/2*k,r0*k,r1*k,-.002,.004,e,mul(new THREE.Matrix4().makeTranslation(x*k,y*k,0),new THREE.Matrix4().makeRotationZ(-(a+(b-a)*(i+.5)/n)))))}return Z.length?Z:undefined},
 texto=(q,o)=>{o.d=q.d;if(q.i)o.i=q.i;if(q.v)o.v=q.v;if(q.si)o.si=q.si;return o},nom=new Map(),nombre=n=>{if(!nom.has(n)){nom.set(n,'_'+nom.size);AP[nom.get(n)]={n}}return nom.get(n)};
 for(const id in AYP){const q=AYP[id],p=q.B?q.B():q.H?[q.H().B]:[];
  // un aparato, o una pieza con partes, cuyo nombre es lo que se titula; lo demás lleva encima, en pequeño, qué es
  if(q.gr&&q.n===q.t)AP[id]=texto(q,{n:q.n,p,z:zonas(q,q.m)});else{const o=L[id]=texto(q,{p,t:q.t});if(q.gr||q.z)AP[id]={n:q.n,p};if(q.n!==q.t)o.a=q.gr?id:nombre(q.n);if(q.c){o.tr=()=>q.c().getPointAt(.5).toArray();if(q.red)o.z=zCaja(-2,2,-.012,.6,-2,2,en(()=>UNO))}else o.z=zonas(q,q.m)}}
 for(const id in AYL){const q=AYL[id],P=AYP[q.a],o=L[id]=texto(q,{a:AP[q.a]?q.a:nombre(P.n),p:P.B(),t:q.t});if(q.f){o.z=q.f;continue}o.z=zonas(q,q.m||P.m);
  if(q.mi){const z=o.z[0],c=V3();const f=o.si;o.si=()=>{const a=z.f==='caja'?c.set((z.q[0]+z.q[1])/2,(z.q[2]+z.q[3])/2,(z.q[4]+z.q[5])/2):c.set(z.u,z.v,(z.a+z.b)/2);return ppmm(a.applyMatrix4(z.en().matrixWorld))>q.mi&&(!f||f())}}}
 // con la ayuda puesta, las lecturas ampliadas no se ven (emo_css.html): su sitio queda libre para el recuadro, que se fija en si tienen offsetParent
 {const d=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'offsetParent').get;for(const f of box.querySelectorAll('.pin.lect figure'))Object.defineProperty(f,'offsetParent',{get(){return AYU&&AYU.on?null:d.call(this)}})}
 ayuda({AP,L,ini:['Pon el ratón sobre un aparato, o sobre una de sus piezas, y aquí verás qué es y qué hace.','Toca un aparato, o una de sus piezas, y aquí verás qué es y qué hace.'].map(t=>t+' Al acercar la vista se distinguen más, como '+mas+'.')});AYU.ppmm=ppmm;{const f=HL.show;HL.show=j=>{if(AYU.on&&hl[j])AYU.va(hl[j]);else f(j)}}}
