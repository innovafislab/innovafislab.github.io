/* ================= los cables de un montaje ================= */
// Todos van en un cuerpo (uno por color al dibujar) y cada uno se puede volver a tender: al mover un aparato o una clavija se recalcula su curva. D: {nombre: [color, tramos]}
// H.set(nombre, A, Z, v, o): tiende el cable entre dos salidas pasando por v (como en cabo); H.c[nombre]: su curva
function haz(par,D,o={}){const K=o.k||8,RC=o.r||CABR,B=new Body(par),H={B,c:{},r:{}},by=new Map();for(const [n,[c,s]] of Object.entries(D)){const g=new THREE.TubeGeometry(new THREE.LineCurve3(V3(0,.02,0),V3(.1,.02,0)),s||90,RC,K,false),mt=CLC[c][1],L=by.get(mt)||by.set(mt,[]).get(mt);H.r[n]={mt,i:L.length,s:s||90,c};L.push(n);B.add(g,mt);if(window.__PH)H.r[n].q=B.m.get(mt).slice(-1)[0].attributes.position.array}B.done();
 const pp=B.pts&&B.pts.geometry.attributes,pone=(R,f)=>{const M=B.mt.get(R.mt);for(const [me,d,q] of[[M.hi,M.dh[R.i],0],M.lo?[M.lo,M.dl[R.i],1]:null].filter(Boolean)){const g=me.geometry;f(g.attributes,d.o,d.n,q);if(pp)f(pp,g.base+d.o,d.n,q);g.boundingBox=null;g.computeBoundingSphere()}};
 H.malla=mt=>B.casters.find(q=>q.material===mt);
 H.pon=(n,c)=>{const R=H.r[n],g=new THREE.TubeGeometry(c,R.s,RC,K,false);pone(R,(A,o,n,q)=>{const s=(q?g.lo:g).attributes;for(const k of['position','normal']){A[k].array.set(s[k].array,o*3);A[k].needsUpdate=true}});if(R.q)R.q.set(g.attributes.position.array);g.dispose();c.L=c.getLength();H.c[n]=c;if(H.on)H.on(n,c)};
 H.set=(n,A,Z,v,q={})=>H.pon(n,cabC(A,Z,v,o.r?Object.assign({r:RC},q):q));
 // cable que no se usa: se recoge en un punto, dentro de un aparato (p)
 H.quita=(n,p)=>{pone(H.r[n],(A,o,n)=>{for(let i=0;i<n;i++)A.position.setXYZ(o+i,p.x,p.y,p.z);A.position.needsUpdate=true});if(H.r[n].q)for(let i=0,q=H.r[n].q;i<q.length;i+=3){q[i]=p.x;q[i+1]=p.y;q[i+2]=p.z}H.c[n]=null};return H}
