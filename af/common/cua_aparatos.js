/* ================= aparatos que comparten las prácticas de Física Cuántica ================= */
// Copiados de las fotos de las fichas y de las del fabricante, a su tamaño, sin marcas y con los rótulos en español. En todos, el origen es el borde de abajo del frente, en el centro, y el eje z sale hacia quien mira
const CU={
 ind:mat('#272a3b',.40,.03,{grain:.000042,gs:.024,cloud:.20,scr:.18,wear:.16,wcol:'#484b60'}),   // marco de los aparatos, azul marino casi negro
 ant:mat('#34373c',.55,.04,{grain:.000050,gs:.026,cloud:.25,scr:.25,wear:.35,wcol:'#75787c'}),   // carcasa, antracita
 pan:mat('#f1f1ec',.42,0,{grain:.000008,gs:.02,cloud:.2}),                                        // frente, blanco
 neg:mat('#17181a',.42,0,{grain:.000018,gs:.022,cloud:.25,scr:.2}),                               // plástico negro liso
 tap:mat('#7b7c7d',.42,.08,{grain:.000006,gs:.016,cloud:.18,scr:.22}),                           // tapa gris de los mandos
 roj:mat('#9c2f28',.42,0,{grain:.00001,gs:.02,id:'roj'})};                                        // bornes rojos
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
const rotMesa=(B,x,z,a,l1,l2,id)=>cuRot(B,.120,.030,16,(c,w,h)=>{const f=(d,q)=>{c.fillStyle=q;cuT(c,l1,w/2,12+d,9.4,'center',700);cuT(c,l2,w/2,23+d,7.6,'center',600)};f(.28,'rgba(255,255,255,.30)');f(0,'rgba(32,36,41,.86)')},'me'+id,MX(x,.0004,z,-Math.PI/2,a));
/* ----- polímetro digital de mano: el de las demás prácticas (emo_pol.js), de colores; lo pone tfe_polc.js, que va en mods detrás de cua_in.js ----- */
// PDI: las posiciones del selector, y pdi(id), la de un alcance. polim(rótulo, id, {col}): el aparato, en su grupo, O.G, que apoya en la mesa por su origen (borde de abajo, en el centro); O.at(x, z, giro) lo coloca; O.pon(posición, encendido, lo que enseña); O.jack(borne); O.cerca(): la vista de cerca. pLee(valor, posición): lo que enseña la pantalla. pMando(O, clave, posición, cambiarla, encender): su selector y su tecla
const PDI=[],pdi=id=>PDI.findIndex(p=>p.id===id);let pLee,polim,pMando;
// posición del selector más cercana a un ángulo (grados)
const pCerca=a=>{let b=0,d=1e9;PDI.forEach((p,i)=>{const e=Math.abs(((a-p.an)%360+540)%360-180);if(e<d){d=e;b=i}});return b};
