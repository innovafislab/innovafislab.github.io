/* ================= los cables de un montaje ================= */
// Todos van en un cuerpo (uno por color al dibujar) y cada uno se puede volver a tender: al mover un aparato o una clavija se recalcula su curva. D: {nombre: [color, tramos]}
// H.set(nombre, A, Z, v, o): tiende el cable entre dos salidas pasando por v (como en cabo); H.c[nombre]: su curva
// tubo de n tramos y k lados que cambia de forma: sus cuatro versiones con menos triángulos saltan anillos y lados
const G_TUB=(n,r,k)=>{const g=new THREE.TubeGeometry(new THREE.LineCurve3(V3(0,.02,0),V3(.1,.02,0)),n,r,k,false),q=(a,b)=>{const I=[],A=[],C=[];for(let i=0;i<n;i+=a)A.push(i);A.push(n);for(let j=0;j<k;j+=b)C.push(j);C.push(k);const v=(i,j)=>i*(k+1)+j;for(let i=1;i<A.length;i++)for(let j=1;j<C.length;j++){const w=v(A[i-1],C[j-1]),x=v(A[i],C[j-1]),y=v(A[i],C[j]),z=v(A[i-1],C[j]);I.push(w,x,z,x,y,z)}return new Uint32Array(I)};g.userData.lo=[q(1,1),q(1,2),q(2,2),q(3,2)];return g};
function haz(par,D,o={}){const K=o.k||8,RC=o.r||CABR,B=Object.assign(new Body(par,{mov:!!o.mov}),{haz:true}),H={B,c:{},r:{}},by=new Map();for(const [n,[c,s]] of Object.entries(D)){const g=G_TUB(s||90,RC,K),mt=CLC[c][1],L=by.get(mt)||by.set(mt,{n:0}).get(mt);H.r[n]={mt,o:L.n,s:s||90,c};L.n+=g.attributes.position.count;B.add(g,mt);if(window.__PH)H.r[n].q=B.m.get(mt).slice(-1)[0].attributes.position.array}B.done();
 const pone=(R,f)=>{const me=H.malla(R.mt),g=me.geometry;f(g.attributes,R.o);g.boundingBox=null;g.computeBoundingSphere();B.L.N.set(g.attributes.normal.array,3*me.userData.v0);if(B.D)B.D.r.geometry.attributes.normal.needsUpdate=true;B.deforma(me);B.L.box=null};
 H.malla=mt=>B.casters.find(q=>q.material===mt);
 H.pon=(n,c)=>{const R=H.r[n],g=new THREE.TubeGeometry(c,R.s,RC,K,false);pone(R,(A,o)=>{for(const k of['position','normal']){A[k].array.set(g.attributes[k].array,o*3);A[k].needsUpdate=true}});if(R.q)R.q.set(g.attributes.position.array);g.dispose();c.L=c.getLength();H.c[n]=c;if(H.on)H.on(n,c)};
 // con emo_fle.js delante, además, ningún cable se dobla más de lo que le deja su grosor (o.R: radio mínimo, o 0 para dejarlo como está)
 H.set=(n,A,Z,v,q={})=>{const c=cabC(A,Z,v,o.r?Object.assign({r:RC},q):q);H.pon(n,typeof flexa==='function'&&(q.R??o.R)!==0?flexa(c,RC,Object.assign({R:o.R},q)):c)};
 // cable que no se usa: se recoge en un punto, dentro de un aparato (p)
 H.quita=(n,p)=>{const R=H.r[n],k=(R.s+1)*(K+1);pone(R,(A,o)=>{for(let i=0;i<k;i++)A.position.setXYZ(o+i,p.x,p.y,p.z);A.position.needsUpdate=true});if(R.q)for(let i=0,q=R.q;i<q.length;i+=3){q[i]=p.x;q[i+1]=p.y;q[i+2]=p.z}H.c[n]=null};return H}
