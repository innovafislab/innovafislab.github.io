/* ================= piezas que giran, en un solo dibujo ================= */
// Las agujas, los volantes y los pomos giran cada uno por su lado sin gastar un dibujo cada uno: cada vértice lleva en uv.x el número de su pieza, y la tarjeta gráfica le aplica el giro de esa pieza.
// movs(n): n piezas. mt(...): material como el de mat(); add(B, i, g, m, P): añade al cuerpo B la forma g de la pieza i, colocada con m; P: matriz de su eje de giro (el eje z) en el cuerpo B; gira(i, a): la gira a radianes
function movs(n){const Q=Array.from({length:n},()=>new THREE.Matrix4()),P=[],u={uMv:{value:Q}};
 return {n,Q,P,mt:(h,r,m,o={})=>mat(h,r,m,Object.assign({},o,{uv:true,uniforms:u,id:'mv'+n+(o.id||''),vhead:'uniform mat4 uMv['+n+'];',vert:'{mat4 qM=uMv[int(uv.x+.5)];transformed=(qM*vec4(transformed,1.)).xyz;vNormal=normalize(normalMatrix*(mat3(qM)*objectNormal));}'})),
  add(B,i,g,mt,m,p){g=g.clone();const U=g.attributes.uv;for(let k=0;k<U.count;k++)U.setXY(k,i,0);if(p&&!P[i])P[i]=[p.clone(),p.clone().invert()];B.add(g,mt,m)},
  gira(i,a,z=0){const p=P[i];if(p)Q[i].copy(p[0]).multiply(MX(0,0,z,0,0,a)).multiply(p[1])}}}
