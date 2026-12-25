/* ================= aparatos que comparten las prácticas de Física Cuántica ================= */
// Copiados de las fotos de las fichas y de las del fabricante, a su tamaño, sin marcas y con los rótulos en español. En todos, el origen es el borde de abajo del frente, en el centro, y el eje z sale hacia quien mira
const CU={
 ind:mat('#272a3b',.40,.03,{grain:.000042,gs:.024,cloud:.20,scr:.18,wear:.16,wcol:'#484b60'}),   // marco de los aparatos, azul marino casi negro
 ant:mat('#34373c',.55,.04,{grain:.000050,gs:.026,cloud:.25,scr:.25,wear:.35,wcol:'#75787c'}),   // carcasa, antracita
 pan:mat('#f1f1ec',.42,0,{grain:.000008,gs:.02,cloud:.2}),                                        // frente, blanco
 neg:mat('#17181a',.42,0,{grain:.000018,gs:.022,cloud:.25,scr:.2}),                               // plástico negro liso
 tap:mat('#7b7c7d',.42,.08,{grain:.000006,gs:.016,cloud:.18,scr:.22}),                           // tapa gris de los mandos
 hol:mat('#3b465c',.62,0,{grain:.000060,gs:.030,cloud:.25,scr:.15,wear:.25,wcol:'#77839b'}),      // goma del polímetro
 ner:mat('#55617c',.62,0,{id:'ner'}),                                                             // y sus nervios
 bla:mat('#e9ebe6',.44,0,{grain:.000020,gs:.022,cloud:.2,scr:.2})};                               // frente del polímetro
// divide los triángulos largos: la luz se calcula en los vértices y una cara grande necesita algunos por dentro
function cuDiv(P,L){for(let it=0;it<7;it++){const O=[];let ch=false;for(let i=0;i<P.length;i+=9){const a=P.slice(i,i+3),b=P.slice(i+3,i+6),c=P.slice(i+6,i+9),d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]),m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],k=(d(a,b)>L?1:0)+(d(b,c)>L?2:0)+(d(c,a)>L?4:0),t=(...v)=>{for(const p of v)O.push(p[0],p[1],p[2])};
   if(!k){t(a,b,c);continue}ch=true;const ab=m(a,b),bc=m(b,c),ca=m(c,a);
   if(k===7)t(a,ab,ca, ab,b,bc, ca,bc,c, ab,bc,ca);else if(k===1)t(a,ab,c, ab,b,c);else if(k===2)t(a,b,bc, a,bc,c);else if(k===4)t(a,b,ca, ca,b,c);
   else if(k===3)t(ab,b,bc, a,ab,c, ab,bc,c);else if(k===6)t(bc,c,ca, a,b,ca, b,bc,ca);else t(a,ab,ca, ab,b,ca, b,c,ca)}P=O;if(!ch)break}return P}
// malla de una cara plana. V: puntos [x, y], T: triángulos que la cubren (con el interior a la izquierda), L: lado de las celdas. Los bordes largos se parten por la mitad, igual que en cuDiv, para que casen con las caras de al lado; por dentro se añaden puntos cada L y todo se une con los triángulos menos alargados posibles
function cuMalla(V,T,L){const E=new Map(),k=(a,b)=>a*65536+b,U=V.map(p=>[p[0]/L,p[1]/L]),add=(a,b,c)=>{E.set(k(a,b),c);E.set(k(b,c),a);E.set(k(c,a),b)},del=(a,b,c)=>{E.delete(k(a,b));E.delete(k(b,c));E.delete(k(c,a))},
  or=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),cir=(a,b,c,d)=>{const x=a[0]-d[0],y=a[1]-d[1],u=b[0]-d[0],v=b[1]-d[1],s=c[0]-d[0],t=c[1]-d[1];return (x*x+y*y)*(u*t-v*s)-(u*u+v*v)*(x*t-y*s)+(s*s+t*t)*(x*v-y*u)},
  // gira las diagonales que dejan triángulos más alargados de lo necesario
  leg=S=>{let n=0;while(S.length&&n++<20000){const [a,b]=S.pop(),c=E.get(k(a,b)),d=E.get(k(b,a));if(c===undefined||d===undefined||c===d)continue;const A=U[a],B=U[b],C=U[c],D=U[d];if(cir(A,B,C,D)<1e-7||or(A,D,C)<1e-6||or(D,B,C)<1e-6)continue;del(a,b,c);del(b,a,d);add(a,d,c);add(d,b,c);S.push([a,d],[d,b],[b,c],[c,a])}},
  nuevo=(x,y,u,v)=>{V.push([x,y]);U.push([u,v]);return V.length-1};
 for(const [a,b,c] of T)add(a,b,c);leg([...E.keys()].map(q=>[Math.floor(q/65536),q%65536]));
 // bordes: las aristas con triángulo a un solo lado
 let bor=[];for(const q of E.keys()){const a=Math.floor(q/65536),b=q%65536;if(!E.has(k(b,a)))bor.push([a,b])}
 {const o=[],p=bor.map(e=>[...e,0]);while(p.length){const [a,b,n]=p.pop(),A=V[a],B=V[b];if(n>6||Math.hypot(A[0]-B[0],A[1]-B[1])<=L){o.push([a,b]);continue}const c=E.get(k(a,b)),x=(A[0]+B[0])/2,y=(A[1]+B[1])/2,m=nuevo(x,y,x/L,y/L);del(a,b,c);add(a,m,c);add(m,b,c);leg([[b,c],[c,a],[m,c]]);p.push([a,m,n+1],[m,b,n+1])}bor=o}
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const [x,y] of U){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const h=.88,nx=Math.max(1,Math.round(x1-x0)),ny=Math.max(1,Math.round((y1-y0)/h)),dx=(x1-x0)/nx,dy=(y1-y0)/ny,W=bor.map(([a,b])=>[U[a],U[b]]);let ini=null;
 const dentro=p=>{let e=ini&&E.has(k(...ini))?ini:null;if(!e){const q=E.keys().next().value;e=[Math.floor(q/65536),q%65536]}for(let n=0;n<400;n++){const [a,b]=e,c=E.get(k(a,b));if(c===undefined)break;const s=or(U[a],U[b],p),t=or(U[b],U[c],p),u=or(U[c],U[a],p);if(s>=0&&t>=0&&u>=0)return ini=e;e=s<=t&&s<=u?[b,a]:t<=u?[c,b]:[a,c]}
  for(const [q,c] of E){const a=Math.floor(q/65536),b=q%65536;if(a<b&&a<c&&or(U[a],U[b],p)>=0&&or(U[b],U[c],p)>=0&&or(U[c],U[a],p)>=0)return ini=[a,b]}return null};
 for(let j=1;j<ny;j++)for(let i=0;i<=nx;i++){const p=[x0+(i+(j%2?.5:0))*dx,y0+j*dy];let m=1e9;for(const [a,b] of W){const ux=b[0]-a[0],uy=b[1]-a[1],t=cl(((p[0]-a[0])*ux+(p[1]-a[1])*uy)/(ux*ux+uy*uy),0,1);m=Math.min(m,Math.hypot(p[0]-a[0]-t*ux,p[1]-a[1]-t*uy));if(m<.45)break}if(m<.45)continue;
  const e=dentro(p);if(!e)continue;const [a,b]=e,c=E.get(k(a,b)),A=U[a],B=U[b],C=U[c];if(Math.min(or(A,B,p),or(B,C,p),or(C,A,p))<1e-6)p[0]+=.013,p[1]+=.007;if(Math.min(or(A,B,p),or(B,C,p),or(C,A,p))<1e-7)continue;const q=nuevo(p[0]*L,p[1]*L,p[0],p[1]);del(a,b,c);add(a,b,q);add(b,c,q);add(c,a,q);ini=[a,b];leg([[a,b],[b,c],[c,a]])}
 const O=[];for(const [q,c] of E){const a=Math.floor(q/65536),b=q%65536;if(a<b&&a<c)O.push([a,b,c])}return O}
// pieza recortada con los cantos redondeados: contorno en mm, grosor y bisel en m, n pasos del bisel; h: agujeros (contornos en mm); L: tamaño de las celdas
function cuExt(pts,t,b=.001,n=3,h=[],L=.012,ang=38){const v=q=>q.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))),s=new THREE.Shape(v(pts));for(const q of h)s.holes.push(new THREE.Path(v(q)));let g=new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:n,curveSegments:8,steps:Math.max(1,Math.round(t/L))}).translate(0,0,b);
 if(g.index)g=g.toNonIndexed();const Q=g.attributes.position.array,gr=g.groups.find(q=>q.materialIndex===0),i0=gr?gr.start*3:0,i1=gr?i0+gr.count*3:0,P=cuDiv([...Array.from(Q.subarray(0,i0)),...Array.from(Q.subarray(i1))],L);
 // las dos tapas, cada una con su malla. to: superficie por debajo de la cual un triángulo no es más que redondeo
 let e0=1e9,e1=-1e9,to;for(let i=i0;i<i1;i+=3)for(const v of[Q[i],Q[i+1]]){e0=Math.min(e0,v);e1=Math.max(e1,v)}to=2e-7*(e1-e0)**2;
 for(const u of[0,1]){const V=[],T=[],M=new Map(),zt=u?t:0;let z=0,mal=false;const R=[];for(let i=i0;i<i1;i+=9){if(Math.abs(Q[i+2]-zt)>t*.25)continue;z=Q[i+2];for(let j=0;j<9;j++)R.push(Q[i+j]);const q=[0,3,6].map(j=>{const x=Q[i+j],y=Q[i+j+1],k=x+','+y;let n=M.get(k);if(n===undefined){n=V.length;V.push([x,y]);M.set(k,n)}return n});const s=(V[q[1]][0]-V[q[0]][0])*(V[q[2]][1]-V[q[0]][1])-(V[q[1]][1]-V[q[0]][1])*(V[q[2]][0]-V[q[0]][0]);if(u?s<-to:s>to)mal=true;if(s<0)q.reverse();if(q[0]!==q[1]&&q[1]!==q[2]&&q[0]!==q[2])T.push(q)}
  // al hacer el bisel, algún triángulo puede quedar del revés: se vuelve a cubrir el contorno ya movido. Si la punta es más estrecha que el bisel, la tapa está doblada sobre sí misma y se queda como estaba
  if(mal){const E=new Map(),S=[],sg=(a,b,c)=>(V[b][0]-V[a][0])*(V[c][1]-V[a][1])-(V[b][1]-V[a][1])*(V[c][0]-V[a][0]);for(let i=0;i<R.length;i+=9){const q=[0,3,6].map(j=>M.get(R[i+j]+','+R[i+j+1]));for(let j=0;j<3;j++){const a=q[j],b=q[(j+1)%3],k=b*65536+a;if(E.has(k))E.delete(k);else E.set(a*65536+b,[a,b])}}
   const nx=new Map([...E.values()]);while(nx.size){let a=nx.keys().next().value;const l=[];while(nx.has(a)){const b=nx.get(a);nx.delete(a);l.push(a);a=b}S.push(l)}const ar=l=>Math.abs(l.reduce((s,a,i)=>{const b=l[(i+1)%l.length];return s+V[a][0]*V[b][1]-V[b][0]*V[a][1]},0));S.sort((a,b)=>ar(b)-ar(a));
   const C=S.map(l=>l.map(i=>new THREE.Vector2(...V[i]))),I=S.flat(),F=S.length&&S.every(l=>l.length>2)?THREE.ShapeUtils.triangulateShape(C[0],C.slice(1)):[],N=F.map(f=>{const q=f.map(i=>I[i]);return sg(...q)<0?q.reverse():q}).filter(q=>sg(...q)>0),A0=2*Math.abs(ar(S[0])/2-S.slice(1).reduce((s,l)=>s+ar(l)/2,0)),A1=N.reduce((s,q)=>s+sg(...q),0);
   if(N.length&&Math.abs(A1-A0)<1e-4*A0)T.splice(0,T.length,...N);else{for(const v of cuDiv(R,L))P.push(v);continue}}
  for(const [a,b,c] of cuMalla(V,T,L))for(const q of u?[a,b,c]:[a,c,b])P.push(V[q][0],V[q][1],z)}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return crease(o,ang)}
// ranura o listón diminuto: una caja sin cantos
const cuTaco=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
// contorno rectangular con las esquinas redondas, de (x0, y0) a (x1, y1), en mm
const cuRR=(x0,y0,x1,y1,r,k=6)=>{const o=[];for(const [x,y,a] of[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=k;i++){const t=(a+i/k)*Math.PI/2;o.push([x+r*Math.cos(t),y+r*Math.sin(t)])}return o};
// rótulo sobre una cara plana, como rotulo(), pero dividido en celdas de c metros para que le llegue la misma luz que a la cara
const cuRot=(B,w,h,k,f,id,m,c=.012)=>{const n=B.m.size,o=new Set(B.m.keys());rotulo(B,w,h,k,f,id,m);for(const [mt,L] of B.m)if(!o.has(mt)){const g=new THREE.PlaneGeometry(w,h,Math.max(1,Math.round(w/c)),Math.max(1,Math.round(h/c)));if(m)g.applyMatrix4(m);for(let i=B.M.length-1;i>=0;i--)g.applyMatrix4(B.M[i]);L[0].dispose();L[0]=g}return B};
// rejilla de ventilación: ranuras negras en una cara plana. Va en un dibujo, para que de lejos se vea gris y no a puntos. L: [x, y, ancho, alto] de cada ranura, en mm desde el centro
const rejIN=(B,w,h,L,id,m,k=6)=>rotulo(B,w,h,k,(x,a,b)=>{x.fillStyle='#15171a';for(const [u,v,p,q] of L){x.beginPath();const X=a/2+u-p/2,Y=b/2-v-q/2;x.roundRect?x.roundRect(X,Y,p,q,Math.min(p,q)/2):x.rect(X,Y,p,q);x.fill()}},'rj'+id,m);
// texto con subíndices: «U_H_ comp.»; l: línea de base
const cuT=(x,t,X,Y,h,al='center',w=600)=>{const P=t.split('_'),f=i=>{x.font=w+' '+h*(i%2?.68:1)+'px '+FONT;return i%2?h*.20:0};let m=0;P.forEach((q,i)=>{f(i);m+=x.measureText(q).width});let u=al==='center'?X-m/2:al==='right'?X-m:X;x.textAlign='left';P.forEach((q,i)=>{const d=f(i);x.fillText(q,u,Y+d);u+=x.measureText(q).width})};
/* ----- caja de sobremesa, como las del laboratorio: marco índigo que sobresale, frente blanco algo hundido, tapa y bandeja índigo con rejilla y costados claros con nervios a lo largo. La pequeña lleva un asa de estribo que gira en los costados; la grande (más de 21 cm de ancho), otra plegada sobre la tapa ----- */
const CUZ=-.0014; // plano del frente
CU.cue=mat('#2a2d3e',.46,.02,{grain:.000055,gs:.028,cloud:.22,scr:.20,wear:.14,wcol:'#4b4e62',id:'cue'});CU.cla=mat('#b2b0a9',.52,0,{grain:.000034,gs:.028,cloud:.20,scr:.18,id:'cla'});
// frente de chapa pintada, metido en su marco: el rincón se oscurece. vUU.x: distancia al marco, hasta 7 mm
CU.fre=mat('#e6e4de',.40,0,{grain:.000006,gs:.018,cloud:.12,scr:.14,uv:true,id:'fre',frag:'{float t=1.-vUU.x;diffuseColor.rgb*=1.-.34*t*t*t;}'});
function frenteIN(B,x0,y0,x1,y1,z){const e=.007,c=.0125,L=(a,b)=>{const n=Math.max(1,Math.round((b-a-2*e)/c)),o=[a];for(let i=0;i<=n;i++)o.push(a+e+(b-a-2*e)*i/n);o.push(b);return o},X=L(x0,x1),Y=L(y0,y1),P=[],U=[],v=(i,j)=>{P.push(X[i],Y[j],z);U.push(i&&j&&i<X.length-1&&j<Y.length-1?1:0,0)};
 for(let i=0;i<X.length-1;i++)for(let j=0;j<Y.length-1;j++){const s=(i===0)===(j===0)||(i===X.length-2&&j===Y.length-2);if((i===0&&j===Y.length-2)||(i===X.length-2&&j===0)||!s){v(i,j);v(i+1,j);v(i,j+1);v(i+1,j);v(i+1,j+1);v(i,j+1)}else{v(i,j);v(i+1,j);v(i+1,j+1);v(i,j);v(i+1,j+1);v(i,j+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeVertexNormals();return B.add(g,CU.fre)}
function cajaIN(B,W,H,D){const w=W*1000/2,h=H*1000,G=W>.21,[ls,lb,lt]=G?[12,10,8]:[9,9,6.5],F=G?.0400:.0300;B.add(cuExt(cuRR(-w,0,w,h,5.5,5),F,.0022,4,[cuRR(-w+ls,lb,w-ls,h-lt,2.4,3).reverse()],.045),CU.ind,MX(0,0,.0030-F));frenteIN(B,-W/2+(ls-.6)/1000,(lb-.6)/1000,W/2-(ls-.6)/1000,H-(lt-.6)/1000,CUZ);B.add(cuTaco(W-.0200,H-.0200,.0016),M.blk2,MX(0,H/2,CUZ-.0012));
 // las dos mitades del marco se juntan a media altura
 for(const s of[-1,1])B.add(cuTaco(mm(ls)-.0006,.0006,F-.0006),M.blk2,MX(s*(W/2-mm(ls)/2-.00025),H*.495,.0030-F/2));
 // cuerpo, y costados claros que sobresalen, con siete nervios finos a lo largo
 const z=-(D+F-.0040)/2,d=D-F+.0040,l=d*.92,zc=-D+.0030+l/2,ha=H*(G?.47:.50),yc=H*.50,xs=W/2+(G?.0018:.0002);B.add(rbox(W-.0040,H-.0036,d,.0045,.024),CU.cue,MX(0,H/2-.0012,z));for(const s of[-1,1]){B.add(rbox(.0060,ha,l,.0018,.020,3),CU.cla,MX(s*(xs-.0030),yc,zc));for(let i=0;i<7;i++)B.add(rbox(.0024,.0030,l*.68,.0011,.040,3),CU.cla,MX(s*(xs-.0002),yc+ha*(i-3)*.118,zc-l*.10))}
 // rejillas de la tapa: una fila detrás; la grande, otra delante
 const n=Math.floor((W-.050)/.0082),k=Math.round(W*1000)+'',ul=G?44:36;for(const [q,l] of G?[[-.0520,36],[-D+.0270,ul]]:[[-D+.0250,ul]])rejIN(B,n*.0082,l/1000+.002,Array.from({length:n},(_,i)=>[(i-(n-1)/2)*8.2,0,3.8,l]),k+l,MX(0,H-.0029,q,-Math.PI/2));
 if(G){ // asa plegada en su hueco: dos brazos y un travesaño
  const y=H-.0030;B.add(cuTaco(W-.0480,.0004,.0560),M.blk2,MX(0,y-.0001,-.1190));B.add(cuExt([[-w+17,-30],[-w+17,30],[w-17,30],[w-17,-30],[w-33,-30],[w-33,11],[-w+33,11],[-w+33,-30]].reverse(),.0076,.0016,2,[],.030),CU.ind,MX(0,y-.0012,-.1190,-Math.PI/2));for(const s of[-1,1])B.add(rbox(.0190,.0050,.0090,.0012,.02),CU.ind,MX(s*(W/2-.0250),y+.0014,-.0850));
  rotulo(B,W-.0140,D-.0220,5,(x,a,b)=>{x.strokeStyle='rgba(8,9,24,.55)';x.lineWidth=.5;for(const u of[24,a-24])for(const v of[26,b-26]){x.beginPath();x.arc(u,v,11,0,7);x.stroke()}},'cir'+k,MX(0,H-.00285,-(D+.0170)/2,-Math.PI/2))}
 else{ // asa de estribo: un botón en cada costado y un arco de pletina por encima de la tapa
  const yp=H*.52,zp=-.0400,e=w+1.6,f=w+5.4,t=h+16.5,o=[[-f,yp*1000-3],[-f,t-5],[-f+1.5,t-1.5],[-f+5,t],[f-5,t],[f-1.5,t-1.5],[f,t-5],[f,yp*1000-3],[e,yp*1000-3],[e,t-7],[e-3,t-4.2],[-e+3,t-4.2],[-e,t-7],[-e,yp*1000-3]];for(const s of[-1,1])B.add(lathe([[0,-.0012],[.0218,-.0012],[.0218,.0040],[.0190,.0062],[0,.0070]],.0008,40),CU.ind,MX(s*(W/2-.0014),yp,zp,0,0,-s*Math.PI/2));B.add(cuExt(o.reverse(),.0170,.0012,2,[],.030),CU.ind,MX(0,0,zp-.0085))}}
// La espalda de una caja índigo, como la de la fuente del laboratorio (foto de su parte de atrás y manuales de las demás): una tapa clara a media altura, entre dos filas de ranuras; a la derecha, la toma de la red y, sobre ella, el interruptor; en el centro, la placa de datos
// q: [x, y] de la toma, vista desde delante (RIG, en la caja grande; RIP, en la pequeña). L: renglones de la placa. o.fus: el fusible que lleva la propia toma: 1, encima; −1, debajo; nada, no lleva. o.par, o.F: el grupo en el que gira la tecla del interruptor y el sitio de la caja en él; sin ellos no hay interruptor. Devuelve la tecla
CU.tra=mat('#e3e8ee',.50,0,{grain:.000030,gs:.026,cloud:.12,scr:.16,id:'tra'}); // clara: queda a contraluz
const RIG=[-.0570,.0686],RIP=[-.0480,.0555],RIS=.0310; // RIS: del centro de la toma al del interruptor
const G_IEC=(()=>{const o=[],c=(x,y,r,a,b,n)=>{for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*DEG;o.push([x+r*Math.cos(t),y+r*Math.sin(t)])}};c(21,0,5,-50.4,50.4,7);c(13.4,9.4,2.6,50.4,90,2);c(-13.4,9.4,2.6,90,129.6,2);c(-21,0,5,129.6,230.4,7);c(-13.4,-9.4,2.6,230.4,270,2);c(13.4,-9.4,2.6,270,309.6,2);return cuExt(o,.0026,.0005,1,[],.014)})();
// interruptor de balancín, tumbado. m: su sitio en el cuerpo B; F: ese mismo sitio en el grupo par, donde va la tecla. pon(1): hundida por el lado de la raya
function basculaIN(par,B,m,F){B.add(rbox(.0220,.0156,.0034,.0014,.006),CU.neg,mul(m,MX(0,0,.0004))).add(cuTaco(.0184,.0120,.0004),M.blk2,mul(m,MX(0,0,.0022)));const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(mul(F,MX(0,0,.0012)));par.add(o);o.add(g);const b=new Body(g);b.add(rbox(.0174,.0110,.0058,.0012,.006),CU.neg);
 rotulo(b,.0150,.0090,16,(x,w,h)=>{x.strokeStyle='#eef0ee';x.lineWidth=.8;x.beginPath();x.moveTo(3.2,h/2-1.9);x.lineTo(3.2,h/2+1.9);x.stroke();x.beginPath();x.arc(w-3.7,h/2,1.8,0,7);x.stroke()},'bas',MX(0,0,.0030));b.done();return {g,B:b,o,pon:on=>{g.rotation.y=on?-.15:.15}}}
// lo que se toca del interruptor: k, su clave en KEYS
const basculaK=(R,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.0230,.0170,.0080).translate(0,0,.0030),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k,noFit:true};R.o.add(m);tag(R.B,k)};
// placa de características, como placaC (phy.js), pero solo con sus renglones: nada de símbolos que no se hayan visto en el aparato
const placaIN=(B,w0,h0,L,id,m)=>rotulo(B,w0,h0,12,(x,w,h)=>{x.fillStyle='#b9bcbd';x.beginPath();x.roundRect?x.roundRect(.2,.2,w-.4,h-.4,1.2):x.rect(.2,.2,w-.4,h-.4);x.fill();x.fillStyle=x.strokeStyle='#23272b';x.lineWidth=.18;x.strokeRect(1.4,1.4,w-2.8,h-2.8);x.textBaseline='alphabetic';x.textAlign='left';L.forEach((t,i)=>{x.font=(i?'500 2.9px ':'700 3.7px ')+FONT;x.fillText(t,3.6,7+i*5.1)})},id,m);
function espaldaIN(B,W,H,D,q,L,id,o={}){const R=MX(0,0,-D,0,Math.PI),x=-q[0],y=q[1],n=Math.floor((W-.050)/.0082),l=H*.16,S=Array.from({length:n},(_,i)=>[(i-(n-1)/2)*8.2,0,3.8,l*1000]);let I=null;B.push(R);B.add(rbox(W*.877,H*.52,.0018,.0008,.024),CU.tra,MX(0,H*.483,.0004));for(const v of[H-.0050-l/2,.0050+l/2])rejIN(B,n*.0082,l+.002,S,'e'+Math.round(H*1000),MX(0,v,.0003));
 B.add(G_IEC,CU.neg,MX(x,y,.0006));for(const s of[-1,1])tornC(B,mul(MX(x+s*.0212,y,.0032),AZ),.0019,'cruz',M.nik,s+x*40);
 if(o.fus)B.add(rbox(.0310,.0112,.0026,.0012,.012),CU.neg,MX(x,y+o.fus*.0162,.0019)).add(rbox(.0264,.0072,.0020,.0006,.012),M.pla,MX(x,y+o.fus*.0165,.0036)).add(cuTaco(.0070,.0013,.0008),M.blk2,MX(x,y+o.fus*.0186,.0045));
 if(o.par)I=basculaIN(o.par,B,MX(x,y+RIS,.0013),mul(o.F,R,MX(x,y+RIS,.0013)));placaIN(B,.0620,.0360,L,'esp'+id,MX(-.0180,y-.0040,.0014));B.pop();return I}
// la espalda gris de los aparatos que no son índigo: chapa atornillada, con su rejilla y su placa. xr, yr: la toma de red, vista desde delante
function espaldaCH(B,W,H,D,xr,yr,L,id,mt){const q=-Math.sign(xr||1);B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(W-.022,H-.028,.0018,.0008,.024),mt,MX(0,H/2,.0004));for(const x of[-1,1])for(const y of[.0205,H-.0205])tornC(B,mul(MX(x*(W/2-.0180),y,.0012),AZ),.0026,'cruz',M.nik,x*2.1+y*31);
 rejIN(B,.0580,.0500,Array.from({length:9},(_,i)=>[0,22.4-5.6*i,56,2.4]),'esp',MX(-q*W*.22,H-.0644,.0014));placaIN(B,.0620,.0360,L,'esp'+id,MX(q*W*.22,H*.50,.0014));B.pop()}
// cuatro patas de goma; y: altura del borde de abajo del frente
const patasIN=(B,W,D,y)=>{for(const s of[-1,1])for(const z of[-.0200,-D+.0200])B.add(lathe([[0,-y+.0002],[.0082,-y+.0002],[.0094,-y+.0018],[.0094,.0010],[0,.0010]],.0010,28),M.gom,MX(s*(W/2-.0230),0,z))};
// bornes de seguridad de 4 mm: hundido, a ras del frente (los aparatos), y con el casquillo saliente (los módulos), que mide CUS
const CUS=.0062,aroIN=(ri,ro,y0,y1,f,n)=>lathe([[ro,y0],[ro,y1],[ri,y1],[ri,y0]],f,n),discoIN=(r,y,n)=>lathe([[r,y],[0,y]],0,n), // solo las caras que se ven
 sockIN=(B,m,mt)=>B.add(aroIN(.0043,.0060,-.0004,.0012,.0004,24),mt,mul(m,AZ)).add(aroIN(.0021,.0034,-.0004,.0004,.0002,16),mt,mul(m,AZ)).add(discoIN(.0045,.00012,16),M.blk2,mul(m,AZ)),
 sockUP=(B,m,mt)=>B.add(aroIN(.0036,.0050,-.0004,.0008,.0003,24),mt,mul(m,AZ)).add(aroIN(.0021,.0037,-.0004,CUS,.0005,20),mt,mul(m,AZ)).add(discoIN(.0022,.0030,14),M.blk2,mul(m,AZ));
// mando: cuerpo negro acanalado con una raya blanca, y tapa gris con la suya. Gira con su grupo: g.rotation.z
function mandoIN(par,m,r=.0085,h=.0150){const o=new THREE.Group(),g=new THREE.Group();o.applyMatrix4(m);par.add(o);o.add(g);const B=new Body(g);B.add(lathe([[0,.0005],[r,.0005],[r*.94,h-.0010],[r*.90,h],[0,h]],.0005,60,{mod:KN(10,.05),r0:r*.88,cell:.02}),CU.neg,AZ).add(cyl(r*.885,h-.0004,h+.0020,.0006,36),CU.tap,AZ).add(rbox(r*.10,.0004,h*.86,.0001,.02),M.wht,MX(0,r*.965,h*.50,.030)).add(rbox(r*.12,r*.66,.0004,.0001,.01),M.blk2,MX(0,r*.42,h+.0020));B.done();return {g,B,h:h+.0020}}
// escala de un mando: arco de 270°, n marcas (gruesas y numeradas las de L)
function escMando(x,X,Y,r,n,L,h=3.4){x.lineWidth=.45;x.beginPath();x.arc(X,Y,r,(-135-90)*DEG,(135-90)*DEG);x.stroke();for(let i=0;i<=n;i++){const a=(-135+270*i/n)*DEG,s=Math.sin(a),c=-Math.cos(a),t=L[i];x.beginPath();x.moveTo(X+r*s,Y+r*c);x.lineTo(X+(r+(t?2.1:1.3))*s,Y+(r+(t?2.1:1.3))*c);x.stroke();if(t){x.font='600 '+h+'px '+FONT;x.textAlign='center';const q=r+3.6+x.measureText(t).width*.42;x.fillText(t,X+q*s,Y+q*c+h*.36)}}}
/* ----- soporte del laboratorio: base en Y azul marino, de brazos rectos achaflanados, con pies de goma gris y su palanca; y nuez doble gris, con dos tornillos gordos de palomilla ----- */
CU.fun=mat('#161a33',.40,.05,{grain:.000060,gs:.055,cloud:.3,scr:.3,wear:.55,wcol:'#626c84',id:'fun'});CU.pie=mat('#5b6063',.62,0,{grain:.000040,gs:.030,cloud:.25,scr:.25,id:'piet'});CU.nuz=mat('#434a4f',.40,.10,{grain:.000040,gs:.040,cloud:.25,scr:.30,wear:.45,wcol:'#a4abae',id:'nuz'});CU.tor=mat('#74797c',.46,.05,{grain:.000020,gs:.020,cloud:.22,scr:.25,id:'tor'});
const TRY=.0125,TRH=.0290,TRL=124,G_TRY=(()=>{const o=[],w=19;for(let k=0;k<3;k++){const t=k*2*Math.PI/3,c=Math.cos(t),s=Math.sin(t),p=(u,v)=>o.push([u*c-v*s,u*s+v*c]);p(26,-w);p(TRL-13,-w);p(TRL,-9);p(TRL,9);p(TRL-13,w);p(26,w)}return cuExt(o,TRH,.0055,1,[],.020,24).rotateX(-Math.PI/2)})();
function tripPH(B,x,z,a=0){B.push(MX(x,0,z,0,a));B.add(G_TRY,CU.fun,MX(0,TRY,0)).add(ring(.0062,.0088,TRY+TRH-.0010,TRY+TRH+.0004,.0004,30),M.blk2).add(rbox(.0100,.0130,.0220,.0022,.01),CU.pie,MX(-.0300,TRY+TRH-.0060,0));
 for(let k=0;k<3;k++){const t=k*2*Math.PI/3,u=mm(TRL-24);B.add(lathe([[0,.0002],[.0244,.0002],[.0256,.0014],[.0256,.0062],[.0240,.0070],[.0240,TRY+.0010],[0,TRY+.0010]],.0010,46),CU.pie,MX(u*Math.cos(t),0,-u*Math.sin(t)))}B.pop()}
// varilla vertical en el origen (radio 6 mm); la horizontal, a lo largo de x, a la distancia dz por detrás (radio 5 mm)
const G_ROS=(l,r=.0066)=>{const p=[[0,0]],n=Math.round(l/.0021);for(let i=0;i<n;i++)p.push([r*.86,l*i/n+.0002],[r,l*(i+.5)/n]);p.push([r*.86,l],[0,l]);return lathe(p,.0001,20,{cell:.05})};
function nuezGR(B,dz){const N=CU.nuz,b=(x0,x1,y0,y1,z0,z1)=>B.add(rbox(x1-x0,y1-y0,z1-z0,.0018,.014),N,MX((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)),pal=m=>B.add(rbox(.0190,.0210,.0048,.0016,.012),CU.tor,mul(m,MX(-.0085,0,0,.35))).add(cyl(.0074,-.0020,.0036,.0010,24),CU.tor,mul(m,MX(0,0,0,0,0,-Math.PI/2)));
 // boca de la varilla vertical, abierta hacia delante
 b(.0058,.0170,-.0160,.0160,-.0190,.0135);b(-.0310,-.0225,-.0160,.0160,-.0190,.0135);b(-.0310,.0170,-.0160,.0160,-.0190,-.0072);B.add(G_ROS(.0400),CU.tor,mul(MX(-.0062,0,0),MX(0,0,0,0,0,Math.PI/2)));pal(MX(-.0480,0,0));
 // boca de la horizontal, abierta hacia arriba
 const zb=dz-.0260;b(-.0150,.0170,-.0260,.0150,dz+.0050,-.0120);b(-.0150,.0170,-.0260,-.0170,zb-.0080,-.0120);b(-.0150,.0170,-.0260,.0170,zb-.0080,zb);B.add(G_ROS(.0420),CU.tor,mul(MX(.0010,0,dz-.0052),MX(0,0,0,-Math.PI/2)));pal(mul(MX(.0010,0,dz-.0490),MX(0,0,0,0,-Math.PI/2)))}
CU.lvo=mat('#1d3524',.28,0,{id:'lvo'});CU.lve=mat('#1c5c22',.25,0,{id:'lve',frag:'totalEmissiveRadiance+=vec3(.02,.40,.04);'}); // piloto verde, apagado y encendido
// rótulo grabado en la mesa, junto a un aparato: qué mide
const rotMesa=(B,x,z,a,l1,l2,id)=>cuRot(B,.120,.030,16,(c,w,h)=>{const f=(d,q)=>{c.fillStyle=q;cuT(c,l1,w/2,12+d,9.4,'center',700);cuT(c,l2,w/2,23+d,7.6,'center',600)};f(.28,'rgba(255,255,255,.40)');f(0,'rgba(38,44,50,.74)')},'me'+id,MX(x,.0004,z,-Math.PI/2,a));
/* ----- polímetro digital de 3½ cifras: 95 × 179 × 37 mm, de pie sobre su apoyo ----- */
// Selector: [símbolo, función, [[rótulo, alcance, unidad, decimales, escala], …]]
const PDI=(G=>{const n=G.reduce((u,q)=>u+q[2].length,0),k=G.length,st=360/((n-k)+1.6*k),out=[];let an=-(G[0][2].length-1)*st/2;G.forEach(([sym,fn,L],gi)=>{for(const [lab,rg,un,dec,sc] of L){out.push({id:fn+lab,lab,an,fn,rg,un,dec,sc,gi,sym});an+=st}an+=.6*st});out.st=st;return out})
 ([['V','DCV',[['200m',.2,'mV',1,1e3],['2',2,'V',3,1],['20',20,'V',2,1],['200',200,'V',1,1]]],['V~','ACV',[['20',20,'V',2,1],['200',200,'V',1,1]]],['A~','ACA',[['10',10,'A',2,1]]],['A','DCA',[['10',10,'A',2,1]]],['mA','DCA',[['200',.2,'mA',1,1e3],['20',.02,'mA',2,1e3]]],['Ω','OHM',[['200',200,'Ω',1,1],['2k',2e3,'kΩ',3,1e-3]]]]);
const pdi=id=>PDI.findIndex(p=>p.id===id),PU=.38,PCX=125,PCY=268,PKR=42,PJK=[['10A','10 A',44],['mA','mA',98],['COM','COM',152],['V','V·Ω',206]],PJY=422,PW_=.0950,PH_=.1786,PD_=.0370,PMX=(u,v,z=0)=>MX(mm((u-125)*PU),mm((470-v)*PU),PD_+z);
// lectura: val en unidades del alcance p (V, A, Ω); null: fuera de escala. Devuelve lo que enseña la pantalla
function pLee(val,p){const ac=p.fn==='ACV'||p.fn==='ACA'?'AC':p.fn==='OHM'?'':'DC',v=val===null?1e9:val*p.sc,c=Math.round(Math.abs(v)*Math.pow(10,p.dec)),neg=val!==null&&v<0&&c>0&&ac==='DC';if(c>1999)return ['1   ',-1,neg?1:0,ac,p.un].join('|');const s=String(c).padStart(4,'0').split(''),d=3-p.dec;s[0]=s[0]==='1'?'1':' ';for(let i=1;i<d;i++){if(s[i]==='0'&&s.slice(0,i).every(q=>q===' '))s[i]=' ';else break}return [s.join(''),p.dec>0?d:-1,neg?1:0,ac,p.un].join('|')}
const polPt=(r,a)=>{const t=(a-90)*DEG;return [PCX+r*Math.cos(t),PCY+r*Math.sin(t)]};
const G_POL=(()=>{const c=(p,a,b,u,v,n=4)=>{const q=p[p.length-1];for(let i=1;i<=n;i++){const t=i/n,s=1-t;p.push([s*s*q[0]+2*s*t*a+t*t*u,s*s*q[1]+2*s*t*b+t*t*v])}},l=(p,x,y)=>{const q=p[p.length-1],n=Math.max(1,Math.round(Math.hypot(x-q[0],y-q[1])/52));for(let i=1;i<=n;i++)p.push([q[0]+(x-q[0])*i/n,q[1]+(y-q[1])*i/n])},p=[[24,2]];
 l(p,226,2);c(p,242,2,245,18);l(p,248,101);c(p,249,119,241,135);l(p,237,162);c(p,234,184,238,205);l(p,244,252);c(p,246,267,244,289);l(p,237,346);c(p,234,363,237,383);l(p,241,431);c(p,243,459,224,466);c(p,216,469,204,469);l(p,44,469);c(p,15,469,11,453);c(p,8,446,9,430);l(p,13,386);c(p,16,364,13,348);l(p,6,289);c(p,3,270,6,253);l(p,13,202);c(p,17,183,13,163);l(p,9,137);c(p,1,119,2,103);l(p,5,20);c(p,6,2,24,2);p.pop();
 const q=(kx,ky)=>p.map(([x,y])=>[(x-125)*PU*kx,(235-y)*PU*ky]).reverse();return {fuera:q(1,1),dentro:q(.905,.950)}})();
const G_PB={h:null,p:null,a:null};
function pCara(x){x.save();x.scale(PU,PU);const az='#1d2c4f',ro='#a2301f';x.fillStyle=az;x.textAlign='left';x.font='700 11.5px '+FONT;x.fillText('POLÍMETRO DIGITAL',24,32);x.fillStyle='#5d6878';x.font='600 8px '+FONT;x.fillText('3½ cifras',186,31);
 for(let i=0;i<PDI.length;){const G=PDI.filter(p=>p.gi===PDI[i].gi),p=G[0],cu=p.fn==='ACA'||p.fn==='DCA',c=cu?ro:az,a=p.an-PDI.st*.37,b=G[G.length-1].an+PDI.st*.37,md=(a+b)/2;i+=G.length;x.strokeStyle=cu?'#b77a6c':'#7f8a99';x.lineWidth=1.1;x.beginPath();x.arc(PCX,PCY,91,(a-90)*DEG,(b-90)*DEG);x.stroke();for(const t of[a,b]){x.beginPath();x.moveTo(...polPt(87,t));x.lineTo(...polPt(95,t));x.stroke()}
  x.save();x.translate(...polPt(100,md));const w=(md%360+360)%360;x.rotate((w>90&&w<270?md+180:md)*DEG);x.fillStyle=c;x.textAlign='center';x.font='700 14px '+FONT;x.fillText(p.fn==='DCV'||p.fn==='DCA'?p.sym+' ⎓':p.sym.replace('~',' ∼'),0,4.8);x.restore()}
 for(const p of PDI){x.strokeStyle=x.fillStyle=p.fn==='ACA'||p.fn==='DCA'?ro:az;x.lineWidth=1.7;x.beginPath();x.moveTo(...polPt(PKR+7,p.an));x.lineTo(...polPt(PKR+14,p.an));x.stroke();x.textAlign='center';x.font='700 14px '+FONT;const v=polPt(74,p.an);x.fillText(p.lab,v[0],v[1]+4.8)}
 x.fillStyle='#d3d7d2';x.beginPath();x.roundRect?x.roundRect(26,381,198,68,6):x.rect(26,381,198,68);x.fill();for(const [j,t,X] of PJK){x.fillStyle=j==='mA'||j==='10A'?ro:az;x.textAlign='center';x.font='700 13.5px '+FONT;x.fillText(t,X,398)}
 x.fillStyle=az;x.font='600 7.4px '+FONT;for(const [t,X] of[['10 A MÁX.',44],['200 mA MÁX.',98],['COMÚN',152],['750 V MÁX.',206]])x.fillText(t,X,446.5);x.restore()}
// Va en su grupo, O.G, que apoya en la mesa por su origen (borde de abajo, en el centro); O.at(x, z, giro) lo coloca. role: rótulo que lleva debajo de la pantalla; lean: cuánto se echa hacia atrás (rad)
function polim(role,id,o={}){const ln=o.lean??.52,T=MX(0,0,0,-ln),G=new THREE.Group();SC.add(G);const B=new Body(G),O={B,T,G};G_PB.h=G_PB.h||cuExt(G_POL.fuera,PD_-.0012,.0052,3,[],.030,34).translate(0,PH_/2,0);G_PB.p=G_PB.p||cuExt(G_POL.dentro,.0060,.0009,1,[],.022,34).translate(0,PH_/2,PD_-.0060);
 B.push(T);B.add(G_PB.h,CU.hol).add(G_PB.p,CU.bla);
 // la goma lleva nervios en los flancos
 for(const s of[-1,1])for(const [v,u] of[[56,121.8],[67,122.1],[78,122.4],[255,118.8],[266,119],[277,118.7],[405,112.5],[416,113.4]])B.add(cuTaco(.0022,.0019,PD_*.50),CU.ner,MX(s*mm(u*PU),mm((470-v)*PU),PD_*.48));
 // pantalla: marco, y pulsador de encendido
 B.add(rbox(mm(212*PU),mm(92*PU),.0016,.0006,.012),CU.neg,PMX(125,87,.0001)).add(rbox(mm(60*PU),mm(21*PU),.0034,.0009,.01),CU.neg,PMX(54,150,.0010)).add(rbox(mm(66*PU),mm(26*PU),.0010,.0004,.01),M.gry,PMX(54,150,.0001));
 cuRot(B,.0950,.1786,12,pCara,'pol',MX(0,PH_/2,PD_+.00025));rotulo(B,.0216,.0074,16,(x,w,h)=>{x.fillStyle='#e9ecea';x.textAlign='center';x.font='700 4.3px '+FONT;x.fillText('ON / OFF',w/2,5.2)},'polo',PMX(54,150,.0028));
 rotulo(B,.0400,.0090,14,(x,w,h)=>{x.fillStyle='#cfd4cf';x.beginPath();x.roundRect?x.roundRect(.2,.2,w-.4,h-.4,1):x.rect(0,0,w,h);x.fill();x.fillStyle='#22272b';cuT(x,role,w/2,6.4,5.4,'center',700)},'polr'+id,PMX(176,150,.0004));
 for(const [j,,u] of PJK)sockIN(B,PMX(u,PJY,.0002),j==='COM'?CU.neg:CU.roj);
 // espalda: tapa de la pila con su tornillo, placa y apoyo abatible
 B.push(MX(0,0,0,0,Math.PI));B.add(cuExt(cuRR(-31,24,31,126,4,3),.0014,.0005,1,[],.035),CU.neg,MX(0,0,0));for(const [x,y] of[[-29,.012],[29,.012],[-29,.166],[29,.166]])tornC(B,mul(MX(mm(x),y,-.0002),AZ),.0024,'cruz',M.nik,x+y*90);tornC(B,mul(MX(0,.0300,.0013),AZ),.0026,'ran',M.nik,.6);B.pop();B.pop();
 // apoyo: chapa de plástico con ventana, de la bisagra de la espalda a la mesa
 {const yh=.128,a=V3(0,yh,-.0010).applyMatrix4(T),q=V3(0,0,1),b=a.clone().addScaledVector(q,-.052).setY(.0024),d=a.clone().sub(b),l=d.length(),X=V3(1,0,0),Y=d.normalize(),Z=X.clone().cross(Y),R=new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(b);B.add(cuExt(cuRR(-26,-1.6,26,l*1000,3,3),.0032,.0008,1,[cuRR(-17,9,17,l*1000-14,3,3).reverse()],.045),CU.neg,mul(R,MX(0,0,-.0016)))}
 B.done();
 // pantalla de cristal líquido, piloto y selector
 O.D=new Disp(606,246,(x,w,h,s)=>{const on=s!=='off',g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9b7a0');g.addColorStop(.3,'#bfcab1');g.addColorStop(1,'#b0bca2');x.fillStyle=g;x.fillRect(0,0,w,h);const [c,dp,ng,ac,un]=on?s.split('|'):['    ',-1,0,'',''],tk='#16211d',X=[66,190,314,438];x.save();for(let i=0;i<4;i++){x.save();x.translate(X[i],38);x.scale(2.9,2.9);seg7(x,0,0,c[i],tk,'rgba(28,46,36,.045)');x.restore()}x.restore();x.fillStyle=tk;if(+dp>=0){x.beginPath();x.arc(X[dp]+91,190,9.5,0,7);x.fill()}if(+ng)x.fillRect(16,106,34,13);x.textAlign='left';x.font='700 34px '+FONT;x.fillText(ac,12,36);x.textAlign='right';x.font='700 44px '+FONT;x.fillText(un,w-12,h-16)});
 O.P=dispMesh(G,mm(202*PU),mm(82*PU),dispMat(O.D.t),mul(T,PMX(125,87,.00115)));O.P.userData.noFit=true;
 O.L=[new Body(G),new Body(G)];O.L.forEach((b,i)=>{ledAt(b,mul(T,PMX(98,150,.0003)),i?LEDV:LEDO,.0017);b.done()});
 O.K=new THREE.Group();const kg=new THREE.Group();kg.applyMatrix4(mul(T,PMX(PCX,PCY,.0004)));G.add(kg);kg.add(O.K);const k=O.KB=new Body(O.K),r=mm(PKR*PU);k.add(lathe([[0,0],[r*1.03,0],[r*1.03,.0014],[r*.96,.0030],[0,.0030]],.0006,44),M.gry,AZ);
 {const w=r*.40,p=[],n=12,add=(x,y)=>p.push([x*1000,y*1000]);for(let i=0;i<=n;i++){const t=i/n;add(w*(.18+.82*Math.pow(t,.7)),r*(.94-1.10*t))}for(let i=1;i<=n;i++){const a=i/n*Math.PI;add(w*Math.cos(a),-r*.16-w*0-r*.72*Math.sin(a))}for(let i=n-1;i>0;i--){const t=i/n;add(-w*(.18+.82*Math.pow(t,.7)),r*(.94-1.10*t))}add(-w*.18,r*.94);k.add(cuExt(p.reverse(),.0090,.00088,3,[],.014,34),CU.bla,MX(0,0,.0026)).add(rbox(.0011,r*.50,.0005,.0001,.01),CU.azo,MX(0,r*.56,.0116))}k.done();
 // superficie que recoge los toques en la escala del selector
 O.R=new THREE.Mesh(new THREE.CircleGeometry(mm(114*PU),48),new THREE.MeshBasicMaterial({visible:false}));O.R.applyMatrix4(mul(T,PMX(PCX,PCY,.0003)));O.R.userData={pick:true,noFit:true};G.add(O.R);
 O.at=(x,z,a)=>{G.position.set(x,0,z);G.rotation.y=a;const M=O.M=mul(MX(x,0,z,0,a),T);O.n=V3(0,0,1).transformDirection(M);O.c=V3().setFromMatrixPosition(mul(M,PMX(PCX,PCY)));O.x=V3(1,0,0).transformDirection(M);O.y=V3(0,1,0).transformDirection(M)};O.at(0,0,0);
 O.ang=p=>{const v=p.clone().sub(O.c);return [Math.atan2(v.dot(O.x),v.dot(O.y))/DEG,v.length()]};
 O.jack=(j,l=0)=>mul(T,PMX(PJK.find(q=>q[0]===j)[2],PJY,.0002+l));
 O.pon=(i,on,s)=>{O.K.rotation.z=-PDI[i].an*DEG;O.L[0].g.visible=!on;O.L[1].g.visible=on;return O.D.set(on?s:'off')};
 O.cerca=(k=1)=>{const p=V3(0,PH_/2,PD_).applyMatrix4(O.M);return [p,.40*k,Math.atan2(O.n.x,O.n.z),Math.asin(O.n.y)-.04]};return O}
CU.roj=mat('#9c2f28',.42,0,{grain:.00001,gs:.02,id:'roj'});CU.azo=mat('#1d2c4f',.45,0,{id:'azo'});
// posición del selector más cercana a un ángulo (grados)
const pCerca=a=>{let b=0,d=1e9;PDI.forEach((p,i)=>{const e=Math.abs(((a-p.an)%360+540)%360-180);if(e<d){d=e;b=i}});return b};
// lo que se puede hacer con el selector y con el pulsador de encendido de un polímetro O; g(): posición; s(i): la cambia; on(): enciende o apaga; k: su clave
function pMando(O,k,g,s,on){KEYS[k+'s']={grab(h){const w=O.n.clone().multiplyScalar(h.object===O.R?0:.0105),c=O.c.clone().add(w),pt=()=>{const p=planePt(O.n,c);return p&&p.sub(w)},p=pt();if(!p)return null;let a=O.ang(p)[0],u=PDI[g()].an,mv=false;return {move(){const q=pt();if(!q)return;const b=O.ang(q)[0];let d=b-a;d-=360*Math.round(d/360);if(Math.abs(d)>1)mv=true;a=b;u+=d;s(pCerca(u))},end(){if(!mv){const [b,r]=O.ang(p);if(r>mm(PKR*PU))unToque(()=>s(pCerca(b)))}}}},dbl:()=>O.cerca()};
 const enT=h=>{const p=h.point.clone().applyMatrix4(O.M.clone().invert()),u=p.x*1000/PU+125,v=470-p.y*1000/PU;return Math.abs(u-54)<34&&Math.abs(v-150)<14};KEYS[k]={dcl:h=>!enT(h),tap(h){if(h&&enT(h))on()},dbl:()=>O.cerca()};tag(O.B,k);tag(O.KB,k+'s');O.P.userData.k=k;O.P.userData.pick=true;O.R.userData.k=k+'s'}
