/* ================= caras de las piezas recortadas, con el canto mayor que el redondeo ================= */
// El motor trocea las caras planas de una pieza recortada (ExtrudeGeometry con el canto matado) por su contorno ya encogido. Si en alguna esquina el redondeo es más cerrado que lo que se encoge, ese contorno se cruza consigo mismo y la cara sale mal: en la mordaza de una nuez, un triángulo tapaba el hueco de la varilla. Aquí se comprueba el resultado: si los triángulos no suman la superficie de la cara, se trocea por el contorno de fuera. Va el primero de los mods
{const U=THREE.ShapeUtils,T=U.triangulateShape,A=r=>{let s=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];s+=a.x*b.y-b.x*a.y}return Math.abs(s/2)};
 U.triangulateShape=(c,h)=>{const F=T(c,h),P=c.concat(...h),S=A(c)-h.reduce((s,r)=>s+A(r),0),s=F.reduce((q,[i,j,k])=>q+Math.abs((P[j].x-P[i].x)*(P[k].y-P[i].y)-(P[j].y-P[i].y)*(P[k].x-P[i].x))/2,0);if(Math.abs(s-S)<=.02*S+1e-9)return F;
  if(window.__caras)__caras.push([c.length,h.length,s*1e6,S*1e6]);
  // una pieza sin canto pone a cero lo que se encoge (motor/eng.js): la segunda vez se usa el contorno de fuera
  new THREE.ExtrudeGeometry(new THREE.Shape([[0,0],[1,0],[0,1]].map(q=>new THREE.Vector2(...q))),{depth:1,bevelEnabled:false,steps:1});return T(c,h)}}
