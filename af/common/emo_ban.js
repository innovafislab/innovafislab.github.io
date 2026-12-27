/* ================= la plataforma blanca del fondo ================= */
// El banco elevado de Ampliación (amp_ban.js, con la caja clara de motor/canal.js), en una práctica de este bloque: los aparatos que no se tocan, en fila y en alto por detrás, y lo que se estudia, delante. Aquí la sombra de lo que está encima la da la luz calculada del motor, no amp_som.js
// Va detrás de emo_fle.js y delante de emo_cab.js, que tiende los cables con SCN.flexa para que respeten el banco. banco({z, h, xe}) y BAN, como en amp_ban.js; banEn(xe): otro doble enchufe en la cara de detrás, con sus dos clavijas puestas: sus dos entradas de cable, la de la derecha y la de la izquierda vistas de frente. BAN.baja(k, x, z): por dónde baja un cable de red desde la tapa a la entrada k
const {canaleta,enchufe,CNLT,ENCH,MCAN}=(()=>{
// de mec_piezas.js, solo lo que usa la caja
const junta=g=>{const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array,I=g.index?g.index.array:null,N=I?I.length:p.length/3,H=new Map(),P=[],M=[],U=[],J=[];
 for(let k=0;k<N;k++){const i=I?I[k]:k,q=Math.round(p[3*i]*1e6)+','+Math.round(p[3*i+1]*1e6)+','+Math.round(p[3*i+2]*1e6)+','+Math.round(n[3*i]*99)+','+Math.round(n[3*i+1]*99)+','+Math.round(n[3*i+2]*99);let j=H.get(q);
  if(j===undefined){j=P.length/3;H.set(q,j);P.push(p[3*i],p[3*i+1],p[3*i+2]);M.push(n[3*i],n[3*i+1],n[3*i+2]);U.push(u[2*i],u[2*i+1])}J.push(j)}
 return geo(P,M,J,U)};
const parte=(g,L=.014)=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,I=g.index;let T=[];const v=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),u.getX(i),u.getY(i)],N=I?I.count:p.count;for(let k=0;k<N;k+=3)T.push([0,1,2].map(j=>v(I?I.getX(k+j):k+j)));
 const md=(a,b)=>a.map((x,i)=>(x+b[i])/2),lg=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])>L;
 for(let q=0;q<9;q++){const O=[];let c=false;for(const t of T){const [a,b,d]=t,f=[lg(a,b),lg(b,d),lg(d,a)],s=f[0]+f[1]+f[2];if(!s){O.push(t);continue}c=true;const m=md(a,b),e=md(b,d),w=md(d,a);
   if(s===3)O.push([a,m,w],[m,b,e],[w,e,d],[m,e,w]);else if(s===1)f[0]?O.push([a,m,d],[m,b,d]):f[1]?O.push([a,b,e],[a,e,d]):O.push([a,b,w],[w,b,d]);
   else if(!f[2])O.push([m,b,e],[a,m,e],[a,e,d]);else if(!f[0])O.push([w,e,d],[a,b,e],[a,e,w]);else O.push([a,m,w],[m,b,d],[m,d,w])}T=O;if(!c)break}
 const P=[],M=[],U=[],J=[];for(const t of T)for(const q of t){J.push(P.length/3);P.push(q[0],q[1],q[2]);const l=Math.hypot(q[3],q[4],q[5])||1;M.push(q[3]/l,q[4]/l,q[5]/l);U.push(q[6],q[7])}return geo(P,M,J,U)};
const redon=(P,r=2,k=4)=>{const o=[],n=P.length;P.forEach((b,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],q=b[2]??r;if(q<.02){o.push([b[0],b[1]]);return}const ux=a[0]-b[0],uy=a[1]-b[1],vx=c[0]-b[0],vy=c[1]-b[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy),an=Math.acos(Math.max(-1,Math.min(1,(ux*vx+uy*vy)/(lu*lv)))),t=Math.min(q/Math.tan(an/2),lu*.48,lv*.48);
  for(let j=0;j<=k;j++){const s=j/k,w=1-s;o.push([w*w*(b[0]+ux/lu*t)+2*w*s*b[0]+s*s*(b[0]+vx/lv*t),w*w*(b[1]+uy/lu*t)+2*w*s*b[1]+s*s*(b[1]+vy/lv*t)])}});return o};
const hoyo=(x,y,r,n=28)=>{const c=new THREE.Path();c.setFromPoints(Array.from({length:n},(_,k)=>new THREE.Vector2(mm(x+r*Math.cos(-k/n*2*Math.PI)),mm(y+r*Math.sin(-k/n*2*Math.PI)))));return c};
const placaR=(pts,t,b=.0008,h=[],s=3,L=.016,an=42)=>{const S=new THREE.Shape(pts.map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));for(const q of h)S.holes.push(q);const g=new THREE.ExtrudeGeometry(S,{depth:t-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:s,curveSegments:14}).translate(0,0,b);return junta(parte(crease(g,an),L))};
//@@FILE canal.js
return {canaleta,enchufe,CNLT,ENCH,MCAN}})();
const SOM={lee(){}};
//@@FILE amp_ban.js
const banEn=xe=>{const {z,h}=BAN,q=ENCH.z+.0118,B=new Body(SC),cl=[[0,-.0110],[.0186,-.0110],[.0186,.0006],[.0197,.0024],[.0197,.0130],[.0150,.0200],[0,.0200]],cu=[[0,.0080],[.0082,.0080],[.0076,.0200],[.0050,.0225],[.0046,.0400],[0,.0400]];enchufe(B,MX(xe,.0425,z-h,0,Math.PI));
 const R=[1,-1].map(s=>{const e=xe+s*ENCH.x;B.push(MX(e,.0425,z-h-ENCH.z,0,Math.PI)).add(lathe(cl,.0022,56,{fs:4,cell:.006}),M.pla,AZ).add(lathe(cu,.0010,32,{fs:3,cell:.004}),M.pla,MX(0,0,.0118));B.pop();return {p:V3(e,.0815,z-h-q),d:V3(0,1,0)}});B.done();B.g.userData.noFit=true;BAN.red.push(...R);return R};
