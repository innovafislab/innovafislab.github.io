/* ================= los cables de un montaje ================= */
// Todos van en un cuerpo (uno por color al dibujar) y cada uno se puede volver a tender: al mover un aparato o una clavija se recalcula su curva. D: {nombre: [color, tramos]}
// H.set(nombre, A, Z, v, o): tiende el cable entre dos salidas pasando por v (como en cabo); H.c[nombre]: su curva
function haz(par,D,o={}){const K=o.k||9,B=new Body(par),H={B,c:{},r:{}},by=new Map();for(const [n,[c,s]] of Object.entries(D)){const g=new THREE.TubeGeometry(new THREE.LineCurve3(V3(0,.02,0),V3(.1,.02,0)),s||110,CABR,K,false),mt=CLC[c][1];const L=by.get(mt)||by.set(mt,[]).get(mt);H.r[n]={mt,o:L.reduce((a,q)=>a+q,0),n:g.attributes.position.count,s:s||110,c};L.push(H.r[n].n);B.add(g,mt)}B.done();
 let base=0;const bs=new Map();for(const [mt,L] of by){bs.set(mt,base);base+=L.reduce((a,q)=>a+q,0)}const pts=B.g.children.find(q=>q.isPoints);
 H.malla=mt=>B.casters.find(q=>q.material===mt);
 H.pon=(n,c)=>{const R=H.r[n],g=new THREE.TubeGeometry(c,R.s,CABR,K,false),m=H.malla(R.mt).geometry;for(const k of['position','normal']){const a=g.attributes[k].array;m.attributes[k].array.set(a,R.o*3);m.attributes[k].needsUpdate=true;if(pts){pts.geometry.attributes[k].array.set(a,(bs.get(R.mt)+R.o)*3);pts.geometry.attributes[k].needsUpdate=true}}m.boundingBox=m.boundingSphere=null;m.computeBoundingSphere();g.dispose();c.L=c.getLength();H.c[n]=c;if(H.on)H.on(n,c)};
 H.set=(n,A,Z,v,o={})=>H.pon(n,cabC(A,Z,v,o));
 // cable que no se usa: se recoge en un punto, dentro de un aparato (p)
 H.quita=(n,p)=>{const R=H.r[n],m=H.malla(R.mt).geometry,f=()=>(a,o)=>{for(let i=0;i<R.n;i++)a.setXYZ(o+i,p.x,p.y,p.z);a.needsUpdate=true};f()(m.attributes.position,R.o);if(pts)f()(pts.geometry.attributes.position,bs.get(R.mt)+R.o);m.boundingBox=null;m.computeBoundingSphere();H.c[n]=null};return H}
