/* ================= la hoja de Plano inclinado: el collar de bolas de Stevin (fis_hoj.js) ================= */
// El collar de catorce bolas de Simon Stevin (1586), colgado de un plano inclinado con un lado el doble de largo que el otro: cuatro bolas en uno, dos en el otro y ocho debajo. «Wonder en is gheen wonder» es lo que puso Stevin junto a su dibujo. No gira solo, y de ahí se deduce lo que se mide en esta práctica: en cada lado, del peso solo cuenta una parte, el seno de su ángulo
function dibStevin(x,W,H,en){const P=PLU(x,71),N='#23262e',R='#c4362b',A='#2b62b4',O='#c98a35';P.cuadros(W,H);const s=26.5,r=9.2,al=26*Math.PI/180,be=Math.asin(2*Math.sin(al)),Ax=27,Ay=91,B=[Ax+4*s*Math.cos(al),Ay-4*s*Math.sin(al)],C=[B[0]+2*s*Math.cos(be),Ay],an=C[0]-Ax;
 // el triángulo, sombreado a lápiz
 P.lapiz(q=>{q.moveTo(Ax,Ay);q.lineTo(...B);q.lineTo(...C);q.closePath()},[Ax,B[1],C[0],Ay],'#7d838c',{ang:-.95,d:1.5,a:.42,g:.5,n:1});
 for(const [a,b] of[[[Ax-1,Ay],[B[0]+.6,B[1]-.3]],[[B[0]-.6,B[1]-.6],[C[0]+.4,Ay+1]],[[Ax-1.5,Ay],[C[0]+1.5,Ay]]])P.raya([a,b],1.75,N);
 // por dónde va el hilo: a lo largo de cada lado, y debajo, la catenaria que hace un trozo de ocho bolas
 let k=1.9;for(let i=0;i<60;i++)k-=(Math.sinh(k)/k-8*s/an)/((Math.cosh(k)*k-Math.sinh(k))/k/k);const c=an/2/k,mx=(Ax+C[0])/2,L=[],cat=l=>{const u=Math.asinh((l-4*s)/c);return [mx+c*u,Ay+c*(Math.cosh(k)-Math.cosh(u))]},l1=i=>[Ax+(i+.5)*s*Math.cos(al)-r*Math.sin(al),Ay-(i+.5)*s*Math.sin(al)-r*Math.cos(al)],l2=i=>[B[0]+(i+.5)*s*Math.cos(be)+r*Math.sin(be),B[1]+(i+.5)*s*Math.sin(be)-r*Math.cos(be)],Q=[...[0,1,2,3].map(i=>[l1(i),R]),...[0,1].map(i=>[l2(i),A]),...[7,6,5,4,3,2,1,0].map(i=>[cat((i+.5)*s),O])];
 {const H_=Q.map(q=>q[0]);P.curva([...H_,H_[0]],1.0,N,{f:0})}
 // las bolas, tapando el hilo
 Q.forEach(([p,col],i)=>{x.fillStyle='#fbfaf5';x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();P.lapiz(q=>q.arc(p[0],p[1],r-.3,0,7),[p[0]-r,p[1]-r,p[0]+r,p[1]+r],col,{ang:-.9+.5*P.r(),a:col===O?.40:.50,d:.60});
  P.lapiz(q=>{q.arc(p[0],p[1],r-.3,.1,2.2);q.arc(p[0]-r*.42,p[1]-r*.42,r*.98,2.05,.25,true);q.closePath()},[p[0]-r,p[1]-r,p[0]+r,p[1]+r],col,{ang:-.7,a:.5,d:.55,n:1});P.aro(p[0],p[1],r,1.4,N,{a0:-2+P.r()*2})});
 // hacia dónde giraría
 P.flecha([[C[0]+27,Ay+6],[C[0]+29,Ay+24],[C[0]+24,Ay+42],[C[0]+13,Ay+58]],1.8,R,8);
 const T=en?['Why doesn’t it','turn by itself?']:['¿Por qué no','gira sola?'];P.letra(T[0],181,40,24,N,{w:104,g:1.0});P.letra(T[1],188,68,24,N,{w:100,g:1.0});
 P.letra('Wonder en is',197,146,17,A,{w:88,g:.75});P.letra('gheen wonder',205,166,17,A,{w:86,g:.75});P.letra('1586',243,190,17,A,{g:.75});P.raya([[206,171.5],[284,169.8]],1.0,A)}
/* ----- un collar de catorce bolas de madera, como el del dibujo: cuatro rojas, dos azules y ocho sin pintar ----- */
// collarM(O, x, z, giro): sobre la mesa, en el grupo O. Un cordón cerrado, con su nudo; las bolas se tocan casi y cada una se apoya en la mesa
function collarM(O,x,z,a){const r=.0088,n=14,Q=[[-.056,.010],[-.040,-.020],[-.008,-.031],[.030,-.024],[.057,-.002],[.047,.026],[.014,.031],[-.022,.034]].map(q=>V3(q[0],r,q[1])),C=new THREE.CatmullRomCurve3(Q,true,'centripetal'),L=C.getLength(),k=n*(2*r+.0032)/L;for(const q of Q){q.x*=k;q.z*=k}C.updateArcLengths();const B=O.C=new Body(O.g),M0=MX(x,0,z,0,a),
 bola=(()=>{const g=lathe([[.00092,-r*.988],[r*.36,-r*.930],[r*.62,-r*.784],[r*.82,-r*.572],[r*.955,-r*.296],[r,0],[r*.955,r*.296],[r*.82,r*.572],[r*.62,r*.784],[r*.36,r*.930],[.00092,r*.988]],.0010,22,{cell:.004});return g})(),
 pin=c=>mat(c,.36,0,{id:'bola'+c,grain:.00004,gs:.008,cloud:.18,dust:.03}),R=pin('#b9342a'),A=pin('#2c5ea8'),N=mat('#cf9f62',.50,0,{id:'bolan',wood:{ax:'y',s:1.6,k:.8},dust:.03});
 for(let i=0;i<n;i++){const t=(i+.5)/n,p=C.getPointAt(t),d=C.getTangentAt(t),q=new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d);B.add(bola,i<4?R:i<6?A:N,mul(M0,new THREE.Matrix4().compose(p,q,V3(1,1,1))))}
 const co=mat('#e8e2d2',.85,0,{id:'cordon',dust:0});B.add(new THREE.TubeGeometry(C,84,.0009,6,true),co,M0);
 // el nudo y los dos cabos, entre la primera bola y la última
 {const p=C.getPointAt(0),d=C.getTangentAt(0),s=V3(-d.z,0,d.x),q=(u,v,y)=>p.clone().addScaledVector(d,u).addScaledVector(s,v).setY(y);B.add(new THREE.SphereGeometry(.0019,10,8),co,mul(M0,MX(p.x,p.y,p.z)));for(const e of[-1,1])B.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p.clone(),q(e*.0010,.0050,r*.9),q(e*.0040,.0120,.0035),q(e*.0090,.0185,.0010)]),12,.0008,6,false),co,M0)}
 B.done();return B}
