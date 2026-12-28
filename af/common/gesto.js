/* ================= lo que se arrastra solo en una dirección ================= */
// El profesor, 28 dic 2026: «quiero pinchar para rotar y […] estoy pinchando encima de la puerta fotoeléctrica y entonces directamente me recoge la cuerda […] para mover la puerta tiene que haber un movimiento claro vertical»; y de lo que cuelga: «el alumno de primeras no sabe dónde tiene que pinchar […] que la zona de pinchaje del dedo sea más amplia».
// porGesto({v, h}): un grab (KEYS) que espera a ver hacia dónde va el gesto. v(h, e) coge la pieza si va de arriba abajo; h(h, e), si va de lado. Si nadie recoge ese gesto, gira la vista, como en cualquier otro sitio, y la pieza ni se entera. Se decide a los 9 puntos con el dedo y a los 5 con el ratón
const porGesto=({v,h:l})=>(h,e)=>{const x=e.clientX,y=e.clientY,t=e.pointerType==='touch'?9:5;let d=null;return {move(q){if(d){d.move(q);return}const a=Math.abs(q.clientX-x),b=Math.abs(q.clientY-y);if(Math.hypot(a,b)<t)return;
  const f=v&&b>(l?1:1.5)*a?v:l&&a>(v?1:1.5)*b?l:null;if(f){setRay(e);d=f(h,e);setRay(q);if(d){d.move(q);return}}
  mode='orbit';down.d=null;down.x=q.clientX;down.y=q.clientY;touched=true},end(){if(d&&d.end)d.end()}}},
// DED: lo que se separa del eje, para el dedo o para el ratón (m)
DED=matchMedia('(pointer:coarse)').matches?.034:.018,
// zonaG(par, k, lim, r): alrededor de lo que cuelga, un cilindro invisible en el eje vertical de par, para que se coja también sin acertarle justo. lim(): desde qué altura hasta cuál (en los ejes de par), o nada, si ahora no hay qué coger. Lo que hay dentro se toca igual que antes
zonaG=(par,k,lim,r=DED)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,14,1),new THREE.MeshBasicMaterial({visible:false}));q.userData={k,pick:true,noFit:true,noFis:true,vid:2*r};q.raycast=function(R,l){const v=lim();if(!v)return;q.scale.y=Math.max(1e-3,v[1]-v[0]);q.position.y=(v[0]+v[1])/2;q.updateMatrixWorld(true);THREE.Mesh.prototype.raycast.call(q,R,l)};par.add(q);return q};
