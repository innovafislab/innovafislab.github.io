/* ================= perfiles de aluminio extruido ================= */
// MF.anz: anodizado natural, satinado, con una veta muy fina a lo largo de x; MF.anv, el mismo a lo largo de y (una columna)
MF.anz=mat('#bfbfbd',.37,.82,{grain:.000004,gs:.010,cloud:.07,scr:.26,dust:.012,id:'anz',frag:'{float b=texture2D(tN,vec2(vOP.x*2.3+.1,vOP.y*47.+vOP.z*39.)).a;diffuseColor.rgb*=.965+.07*b;roughnessFactor*=.90+.20*b;}'}); // aluminio anodizado, satinado, con una veta muy fina a lo largo
MF.anv=mat('#bfbfbd',.37,.82,{grain:.000004,gs:.010,cloud:.07,scr:.26,dust:.012,id:'anv',frag:'{float b=texture2D(tN,vec2(vOP.y*2.3+.1,vOP.x*47.+vOP.z*39.)).a;diffuseColor.rgb*=.965+.07*b;roughnessFactor*=.90+.20*b;}'});
/* ----- perfil extruido: sección cerrada S, [z, y, radio de la esquina] en mm, en sentido contrario a las agujas (z a la derecha, y arriba), a lo largo de x por las estaciones X ----- */
// fy(x, y, z): altura de cada punto en cada estación, para los extremos recortados; devuelve [y, nx, ny] o nada
function perfilX(S,X,o={}){const R=prof(S.map(p=>p[2]===undefined?[mm(p[0]),mm(p[1])]:[mm(p[0]),mm(p[1]),mm(p[2])]),o.f??.00025,true,o.cell||.012,o.fs||2),m=R.length,P=[],N=[],I=[],U=[];
 for(const x of X)for(const q of R){const c=o.fy&&o.fy(x,q[1]*1000,q[0]*1000);P.push(mm(x),c?mm(c[0]):q[1],q[0]);if(c&&c[1]!==undefined&&q[3]<-.5)N.push(c[1],c[2],0);else N.push(0,q[3],q[2]);U.push(0,0)}
 for(let i=0;i<X.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(a,c,b,b,c,d)}
 // los dos extremos, planos
 for(const e of[0,X.length-1]){const s=e?1:-1,x=X[e],K=[],T=[];for(let j=0;j<m-1;j++){const q=R[j],r=R[(j+m-2)%(m-1)];if(Math.hypot(q[0]-r[0],q[1]-r[1])>1e-6){const c=o.fy&&o.fy(x,q[1]*1000,q[0]*1000);K.push(new THREE.Vector2(q[0],c?mm(c[0]):q[1]))}}
  const b0=P.length/3;for(const k of K){P.push(mm(x),k.y,k.x);N.push(s,0,0);U.push(0,0)}for(const t of THREE.ShapeUtils.triangulateShape(K,[]))T.push(...(s>0?[t[0],t[2],t[1]]:t));for(const t of T)I.push(b0+t)}
 return geo(P,N,I,U)}
const pasosX=(a,b,d)=>{const n=Math.max(1,Math.round((b-a)/d));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)};
