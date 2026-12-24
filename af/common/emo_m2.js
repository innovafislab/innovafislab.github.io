/* ================= lo que las piezas de este bloque esperan del motor ================= */
// Las prácticas de Electromagnetismo usan el motor 2 (af/motor), el de Acústica y Fluidos: su sala, su luz de ventana, su mesa y su cámara. Aquí, solo lo que falta
// Un Cuerpo puede llevar piezas vivas: teclas, palancas, interruptores y mandos que se dibujan con él, en su misma malla, y que emo_viv.js mueve al tocarlos. viva(o, f): lo que añada f es una de ellas; o.m, su sitio en el marco del momento (z, hacia fuera); lo demás de o, en emo_viv.js. MANDOS: los mandos giratorios que van aparte (mandoG)
const MANDOS=[];
class Cuerpo extends Body{
 add(g,mt,m){if(this.vv){const L=this.m.get(mt);this.vv.q.push([mt,L?L.length:0])}return super.add(g,mt,m)}
 viva(o,f){const M=new THREE.Matrix4();for(const q of this.M)M.multiply(q);M.multiply(o.m);const v=Object.assign({},o,{M,q:[],B:this});(this.V=this.V||[]).push(v);this.vv=v;f();this.vv=null;return this}
 done(){const V=this.V,C=V&&new Map([...this.m].map(([mt,L])=>{let a=0;return [mt,L.map(g=>{const n=g.attributes.position.count;a+=n;return [a-n,n]})]}));super.done();
  if(V)for(const v of V){v.P=[];for(const [mt,i] of v.q){const [a,n]=C.get(mt)[i],me=this.g.children.find(q=>q.material===mt),u=v.P[v.P.length-1];u&&u.me===me&&u.a+u.n===a?u.n+=n:v.P.push({me,a,n})}v.q=null}return this}}
const lados=(r,k)=>Math.ceil(k*Math.sqrt(Math.max(r,1e-5)*1000)); // lados que hacen falta para que un círculo de radio r se vea redondo
// Al reflejar una forma en un espejo, el sentido de sus caras (y el de sus versiones con menos triángulos) se corrige solo
{const P=THREE.BufferGeometry.prototype,A=P.applyMatrix4,f=a=>{const b=a.slice();for(let i=0;i<b.length;i+=3){const u=b[i];b[i]=b[i+1];b[i+1]=u}return b};P.applyMatrix4=function(m){if(this.index&&m.determinant()<0){this.index.array.set(f(this.index.array));this.index.needsUpdate=true;if(this.userData.lo)this.userData=Object.assign({},this.userData,{lo:this.userData.lo.map(f)})}return A.call(this,m)}}
// Los mandos, agujas y demás piezas que giran o se deslizan cuelgan de un grupo dentro de su aparato: esos son los que se mueven. Se llama al final del montaje
const mueven=(...G)=>{for(const b of BODIES){let n=0;for(let o=b.g;o&&o!==SC;o=o.parent)n++;if(n>2)b.mov=true}if(G.length)movil(...G)};
