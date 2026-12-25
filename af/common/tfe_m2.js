/* ================= lo que las prácticas de Termodinámica ponen al motor 2 ================= */
// La mesa de madera va en tfe_mad.js, y la pared de paneles, en tfe_panel.js. Aquí va lo que las piezas del bloque esperan del motor
if(SCN.pared&&Math.abs(TBL.z0-ROOM.a[2]-SCN.pared)>.005)console.error('tfe_pared.js: la pared no está a la distancia que dice SCN.pared');

function sigue(){invalidate()}
const ATRAS=[];
/* ----- piezas que giran o se hunden ----- */
// movs(): cada una lleva su número i. mt(...): material, como mat(); add(B, i, g, m, P, E): añade al aparato B la forma g de la pieza i, colocada con P; E: matriz de su eje (el eje z), en B; gira(i, a, z): la gira a radianes y la desplaza z a lo largo del eje. B.done() las termina
const movs=()=>{const L=[],A=[];return {L,mt:mat,add(B,i,g,mt,m,p){let b=L[i];if(!b){const o=new THREE.Group();o.applyMatrix4(p);B.g.add(o);b=L[i]=new Body(o,{mov:true});b.inv=p.clone().invert();(B.mvs=B.mvs||[]).push(b)}b.add(g,mt,m?mul(b.inv,m):b.inv)},
  gira(i,a,z=0){const b=L[i],o=A[i];if(!b||o&&Math.abs(o[0]-a)<1e-5&&Math.abs(o[1]-z)<1e-6)return false;A[i]=[a,z];b.g.rotation.z=a;b.g.position.z=z;return true}}};
{const d=Body.prototype.done;Body.prototype.done=function(){const r=d.call(this);if(this.mvs){for(const b of this.mvs)d.call(b);this.mvs=null}return r}}
