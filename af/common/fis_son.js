/* ================= golpes grabados ================= */
// Un golpe de verdad (metal en el suelo, un clic mecánico) se reconoce mejor que uno calculado. muestras(o): las deja en SON con su nombre, listas para SON.golpe(nombre, …). Van a la mitad de puntos por segundo: se rellenan los de en medio
const muestras=o=>{for(const k in o){const b=atob(o[k]),n=b.length,x=new Float32Array(2*n);let p=0;for(let i=0;i<n;i++){let v=b.charCodeAt(i);if(v>127)v-=256;const y=Math.sign(v)*(Math.pow(256,Math.abs(v)/127)-1)/255*.9;x[2*i]=y;if(i)x[2*i-1]=(p+y)/2;p=y}SON.B[k]=x}};
