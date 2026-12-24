/* ================= lo que las piezas de este bloque esperan del motor ================= */
// Las prácticas de Electromagnetismo usan el motor 2 (af/motor), el de Acústica y Fluidos: su sala, su luz de ventana, su mesa y su cámara. Aquí, solo lo que falta
class Cuerpo extends Body{}
const lados=(r,k)=>Math.ceil(k*Math.sqrt(Math.max(r,1e-5)*1000)); // lados que hacen falta para que un círculo de radio r se vea redondo
// Al reflejar una forma en un espejo, el sentido de sus caras (y el de sus versiones con menos triángulos) se corrige solo
{const P=THREE.BufferGeometry.prototype,A=P.applyMatrix4,f=a=>{const b=a.slice();for(let i=0;i<b.length;i+=3){const u=b[i];b[i]=b[i+1];b[i+1]=u}return b};P.applyMatrix4=function(m){if(this.index&&m.determinant()<0){this.index.array.set(f(this.index.array));this.index.needsUpdate=true;if(this.userData.lo)this.userData=Object.assign({},this.userData,{lo:this.userData.lo.map(f)})}return A.call(this,m)}}
// Los mandos, agujas y demás piezas que giran o se deslizan cuelgan de un grupo dentro de su aparato: esos son los que se mueven. Se llama al final del montaje
const mueven=(...G)=>{for(const b of BODIES){let n=0;for(let o=b.g;o&&o!==SC;o=o.parent)n++;if(n>2)b.mov=true}if(G.length)movil(...G)};
