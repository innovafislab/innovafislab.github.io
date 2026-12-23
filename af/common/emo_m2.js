/* ================= lo que las piezas de este bloque esperan del motor ================= */
// Las prácticas de Electromagnetismo usan el motor 2 (af/motor), el de Acústica y Fluidos: su sala, su luz de ventana, su mesa y su cámara. Aquí, solo lo que falta
class Cuerpo extends Body{}
const lados=(r,k)=>Math.ceil(k*Math.sqrt(Math.max(r,1e-5)*1000)); // lados que hacen falta para que un círculo de radio r se vea redondo
// Al reflejar una forma en un espejo, el sentido de sus caras (y el de sus versiones con menos triángulos) se corrige solo
{const P=THREE.BufferGeometry.prototype,A=P.applyMatrix4,f=a=>{const b=a.slice();for(let i=0;i<b.length;i+=3){const u=b[i];b[i]=b[i+1];b[i+1]=u}return b};P.applyMatrix4=function(m){if(this.index&&m.determinant()<0){this.index.array.set(f(this.index.array));this.index.needsUpdate=true;if(this.userData.lo)this.userData=Object.assign({},this.userData,{lo:this.userData.lo.map(f)})}return A.call(this,m)}}
// Más ligero, con el mismo aspecto: el grano se lee de una vez, en la cara que más mira hacia el punto (antes, en las tres); de las cuentas de los focos, que aquí no hay, no se hace ninguna; y la pared del fondo se pinta la última, solo donde se ve. En el portátil, de 26 a 19 ms por fotograma
const LIGT='vec4 tri(vec3 p,vec3 n){vec3 w=abs(n);float a=max(w.x,max(w.y,w.z)),b=w.x+w.y+w.z-a-min(w.x,min(w.y,w.z));return mix(vec4(.5,.5,0.,.5),texture2D(tN,w.x>=a?p.zy:w.y>=a?p.xz:p.xy),smoothstep(.0,.09,a-b));}',
 LIGB='GeometricContext geometry;geometry.position=-vViewPosition;geometry.normal=normal;geometry.viewDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);vec3 iblIrradiance=vec3(0.),radiance=vec3(0.),clearcoatRadiance=vec3(0.),irradiance=vec3(0.);';
const ligera=m=>{if(m.userData.lig||!m.userData.u)return m;m.userData.lig=true;const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace(/vec4 tri\(vec3 p,vec3 n\)\{[^}]*\}/,LIGT);if(!m.clearcoat)s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',LIGB)};m.customProgramCacheKey=()=>k.call(m)+'|l'+(m.clearcoat?1:0);return m};
if(HQ&&CUBO){for(const m of MATS)ligera(m);mat=(f=>function(...a){return ligera(f(...a))})(mat);FON.renderOrder=100;FON.material.depthTest=true}
// Los mandos, agujas y demás piezas que giran o se deslizan cuelgan de un grupo dentro de su aparato: esos son los que se mueven. Se llama al final del montaje
const mueven=(...G)=>{for(const b of BODIES){let n=0;for(let o=b.g;o&&o!==SC;o=o.parent)n++;if(n>2)b.mov=true}if(G.length)movil(...G)};
