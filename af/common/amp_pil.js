/* ================= pilas y pinzas de cocodrilo ================= */
// Pila de petaca (3LR12, 62 × 22 × 67 mm), como la de la foto: vaso plateado, tapa negra y dos lengüetas, la corta (+) y la larga (−). Pila de 9 V (6LR61, 26,5 × 17,5 × 48,5 mm), con sus dos bornes de corchete. Sin marcas
const PIM={tap:mat('#1d1c1b',.46,0,{grain:.000030,gs:.014,cloud:.22,scr:.30,id:'pit'}),len:mat('#ab9d7c',.36,.92,{cloud:.45,scr:.70,id:'pil'}),
 qui:mat('#c4c6c4',.26,.92,{cloud:.35,scr:.40,id:'piq'})};
// vaso de contorno out (mm, cerrado) y alto h (m), con los cantos redondeados f; el dibujo da la vuelta entera, empezando por el centro de la espalda
function vaso3(out,h,f){const n=out.length,g=[];let a=0;for(let i=0;i<n;i++){const p=out[i],q=out[(i+1)%n];a+=p[0]*q[1]-q[0]*p[1]}const N=out.map((p,i)=>{const u=out[(i+n-1)%n],v=out[(i+1)%n],x=v[1]-u[1],y=u[0]-v[0],l=Math.hypot(x,y)||1,s=a>0?1:-1;return [s*x/l,s*y/l]});
 for(const [e,z] of[[f*2.2,0],[f,.00005],[f*.3,f*.3],[0,f],[0,h*.2],[0,h*.4],[0,h*.6],[0,h*.8],[0,h-f*1.2],[f*.3,h-f*.3],[f,h],[f*2.2,h]])g.push(out.map((p,i)=>[mm(p[0])-N[i][0]*e,z,mm(p[1])-N[i][1]*e]));
 const G=loft(g),U=G.attributes.uv,P=G.attributes.position,m=g.length,ac=[0];for(let i=0;i<n;i++){const p=out[i],q=out[(i+1)%n];ac.push(ac[i]+Math.hypot(q[0]-p[0],q[1]-p[1]))}for(let i=0;i<=n;i++)for(let j=0;j<m;j++)U.setXY(i*m+j,ac[i]/ac[n],P.getY(i*m+j)/h);G.per=ac[n];return G}
// el contorno se recorre de modo que, visto de frente, el dibujo se lee de izquierda a derecha
const estadio=(a,r,k=16)=>{const o=[[0,-r],[-a*.5,-r]];for(let i=0;i<=k;i++){const t=-Math.PI/2-Math.PI*i/k;o.push([-a+r*Math.cos(t),r*Math.sin(t)])}for(let i=1;i<6;i++)o.push([-a+2*a*i/6,r]);for(let i=0;i<=k;i++){const t=Math.PI/2-Math.PI*i/k;o.push([a+r*Math.cos(t),r*Math.sin(t)])}o.push([a*.5,-r]);return o};
const cuadro=(w,d,r,k=5)=>{const o=[[0,-d/2]],c=[[-w/2+r,-d/2+r,-Math.PI/2],[-w/2+r,d/2-r,-Math.PI],[w/2-r,d/2-r,-1.5*Math.PI],[w/2-r,-d/2+r,-2*Math.PI]];c.forEach(([x,z,a],j)=>{for(let i=0;i<=k;i++){const t=a-Math.PI/2*i/k;o.push([x+r*Math.cos(t),z+r*Math.sin(t)])}if(j===1)for(let i=1;i<4;i++)o.push([-w/2+r+(w-2*r)*i/4,d/2])});return o};
/* ----- pinza de cocodrilo: dos quijadas de chapa con dientes y su funda de plástico. P: donde muerde; dir: hacia dónde apunta; nor: dirección en la que abre. ab: lo que abre la punta de cada quijada. Devuelve por dónde sale el cable ----- */
const PZL=.0460,G_QUI=(()=>{const z=[[-13,0],[-13,3.2],[-9,3.7],[-4,3.2],[-.6,2.1],[0,1.0]];for(let i=0;i<5;i++){z.push([-.3-1.5*i,.12],[-1.05-1.5*i,.85])}z.push([-8,.5]);const l=sheet(z,.0005,.0001).translate(0,0,-.00025),t=[[-13,3.2],[-9,3.7],[-4,3.2],[-.6,2.1],[0,1.0]],P=[],N=[],I=[],U=[];t.forEach(([a,b],i)=>{const u=t[Math.max(0,i-1)],v=t[Math.min(t.length-1,i+1)],nx=-(v[1]-u[1]),ny=v[0]-u[0],q=Math.hypot(nx,ny);for(const s of[-1,1]){P.push(mm(a),mm(b),s*.0029);N.push(nx/q,ny/q,0);U.push(i/4,(s+1)/2)}});for(let i=0;i<t.length-1;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}const tp=geo(P,N,I,U),n0=P.length/3;for(let i=0;i<n0;i++){P.push(P[3*i],P[3*i+1]-.0005,P[3*i+2]);N.push(-N[3*i],-N[3*i+1],0);U.push(0,0)}for(let i=0;i<t.length-1;i++){const a=n0+2*i;I.push(a,a+2,a+1,a+1,a+2,a+3)}return {l,t:geo(P,N,I,U)}})();
const G_FUN=lathe([[.0043,-.0090],[.0051,-.0096],[.0057,-.0150],[.0062,-.0215],[.0060,-.0285],[.0050,-.0340],[.0044,-.0352],[.0046,-.0366],[.0040,-.0378],[.0042,-.0392],[.0035,-.0404],[.0036,-.0418],[.0029,-.0432],[.0025,-.0460],[.0012,-.0460]].reverse(),.0006,30),
 G_FUI=lathe([[.0036,-.0200],[.0041,-.0094]],.0002,24);
function pinzaCo(B,P,dir,nor,c,ab=.00015){const Z=dir.clone().normalize(),Y=nor.clone().addScaledVector(Z,-nor.dot(Z)).normalize(),X=Y.clone().cross(Z),m=new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(P),mt=CLC[c][0],R=new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)); // lámina: x a lo largo de la pinza
 for(const s of[1,-1]){const q=mul(m,s>0?MX():MX(0,0,0,0,0,Math.PI),MX(0,0,-.0105,.035-Math.asin(ab/.0105)),MX(0,.0001,.0105),R);for(const e of[-1,1])B.add(G_QUI.l,PIM.qui,mul(q,MX(0,0,e*.0026)));B.add(G_QUI.t,PIM.qui,q)}
 B.add(cyl(.0011,-.0040,.0040,.0003,14),PIM.qui,mul(m,MX(0,0,-.0105),MX(0,0,0,0,0,Math.PI/2)));const f=mul(m,new THREE.Matrix4().makeScale(1,.86,1),AZ);B.add(G_FUN,mt,f);
 // boca de la funda, oscura por dentro
 B.add(lathe([[0,-.0170],[.0038,-.0170],[.0044,-.0091]],.0003,24),M.blk2,f);return {p:hacia(m,0,0,-PZL),d:rumbo(m,0,0,-1),c}}
/* ----- pila de petaca. cl: pinzas {nombre: [polo (1 o −1), a qué distancia de la tapa muerde, dirección, color]} ----- */
// tab: de cada lengüeta, su ranura (x), el ángulo con el que sale, lo que se curva hacia la punta y su largo: la corta (+) sale por un extremo de la tapa y la larga (−), por el otro, dobladas a mano hacia arriba
const PTC={h:.0600,ht:.0670,a:20,r:11,w:.0066,tab:{'1':[.0238,80*DEG,-14*DEG,.0170],'-1':[-.0238,66*DEG,-30*DEG,.0365]}};
// lengüeta de chapa fina que sale de (x0, y0), con la punta redonda. at(q): el punto a la distancia q de la tapa; dir(q): hacia dónde va ahí
function tira(x0,y0,an,cu,l,w,t){const T=[],d=.0002;let x=x0,y=y0-.0030;for(let i=0;i*d<=l+.0030+1e-9;i++){const q=i*d-.0030,k=sst(-.0012,.0026,q),e=cl(q/l,0,1),th=Math.PI/2+(an-Math.PI/2)*k+cu*e*e;T.push([x,y,th]);x+=Math.cos(th)*d;y+=Math.sin(th)*d}
 const en=q=>T[Math.round(cl((q+.0030)/d,0,T.length-1))],r=w/2,Q=[-.0030];for(let q=-.0010;q<.0032;q+=.0006)Q.push(q);for(let q=.0040;q<l-r;q+=.0018)Q.push(q);for(let i=0;i<=9;i++)Q.push(l-r+r*Math.sin(Math.PI/2*i/9));const h=t/2,b=t*.3,L=Q.map(q=>{const [x,y,a]=en(q),v=q<=l-r?r:Math.sqrt(Math.max(1e-9,r*r-(q-l+r)**2)),c=Math.min(b,v*.6),nx=-Math.sin(a),ny=Math.cos(a);return [[-v+c,h],[v-c,h],[v,h-b],[v,-h+b],[v-c,-h],[-v+c,-h],[-v,-h+b],[-v,h-b]].map(([z,n])=>[x+nx*n,y+ny*n,z])});
 return {g:crease(loft(L),30),at:q=>V3(en(q)[0],en(q)[1],0),nor:q=>V3(-Math.sin(en(q)[2]),Math.cos(en(q)[2]),0)}}
// símbolo del contenedor tachado, en milímetros
const conte=(x,X,Y,s,c)=>{x.strokeStyle=c;x.fillStyle=c;x.lineWidth=s*.07;x.strokeRect(X-s*.24,Y-s*.18,s*.48,s*.52);x.fillRect(X-s*.32,Y-s*.32,s*.64,s*.09);x.beginPath();x.arc(X+s*.16,Y+s*.42,s*.085,0,7);x.fill();x.beginPath();x.moveTo(X-s*.44,Y-s*.44);x.lineTo(X+s*.44,Y+s*.50);x.moveTo(X+s*.44,Y-s*.44);x.lineTo(X-s*.44,Y+s*.50);x.stroke();x.fillRect(X-s*.40,Y+s*.60,s*.80,s*.09)};
// O.vuelta(true): la cara con la tensión se dibuja en el otro lado, el que se ve con la pila girada media vuelta; los signos de los extremos no cambian
function petaca(cl_){let vu=false;const O=apa('pil'),B=O.B=new Cuerpo(O.g),{h,ht,a,r,w}=PTC,G=vaso3(estadio(a,r),h,.0009),K=COARSE?9:13,W=Math.round(G.per*K),H=Math.round(h*1000*K);
 // camisa: plateada, con una franja de grafito y los datos; vuelta entera, empezando por el centro de la espalda
 const dib=x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#a3a6a7';x.fillRect(0,0,W,H);
  // cepillado muy fino de la camisa, de arriba abajo
  let q=7;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<W;i+=2){const v=rn();x.fillStyle=v>.5?'rgba(255,255,255,'+(.10*(v-.5)).toFixed(3)+')':'rgba(20,24,28,'+(.12*(.5-v)).toFixed(3)+')';x.fillRect(i,0,2,H)}
  x.setTransform(K,0,0,K,W/2,0);const y=h*1000,p=G.per;x.textBaseline='alphabetic';
  // costura de la camisa, en la espalda
  for(const u of[-1,1]){x.fillStyle='rgba(30,33,36,.38)';x.fillRect(u*p/2-.12,0,.24,y);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(u*p/2+.14,0,.12,y)}
  // franja
  x.fillStyle='#24282d';x.fillRect(-p/2,18.4,p,20.6);x.fillStyle='#a02a2c';x.fillRect(-p/2,39.6,p,1.5);x.fillStyle='rgba(235,236,234,.85)';x.fillRect(-p/2,17.5,p,.45);
  for(const u of vu?[-p/2,p/2]:[0]){x.fillStyle='#eceae2';tx(x,'4,5 V',u,34.0,14.6,'center',800);
   x.fillStyle='#1f2327';tx(x,'ALCALINA',u-19.6,47.4,4.6,'left',800);tx(x,'3LR12',u+19.6,47.4,4.6,'right',700);tx(x,'62 × 22 × 67 mm',u-19.6,51.4,2.0,'left',500);tx(x,'tres elementos de 1,5 V',u+19.6,51.4,2.0,'right',500)}
  // en los extremos, el signo de la lengüeta que sale por ahí
  for(const u of[-1,1]){x.fillStyle='#eceae2';tx(x,u>0?'+':'−',u*36.8,33.2,12.5,'center',700);x.fillStyle='#1f2327';tx(x,u>0?'lengüeta corta':'lengüeta larga',u*36.8,46.0,2.1,'center',600)}
  // espalda: avisos, contenedor tachado, código de barras y caducidad estampada
  const s=p/2;x.save();x.translate(vu?s:0,0);x.fillStyle='#d9d8d1';['No recargar.','No arrojar al fuego.','No cortocircuitar.','Respetar la polaridad.'].forEach((t,i)=>tx(x,t,-s+3.2,23.4+3.5*i,2.25,'left',500));conte(x,-s+20.4,48.6,6.2,'rgba(28,30,33,.85)');x.restore();x.save();x.translate(vu?-s:0,0);
  x.fillStyle='#e9e8e2';x.fillRect(s-26.4,20.8,22.6,15.4);x.fillStyle='#1b1d20';let c=s-24.6;while(c<s-6.2){const k=.22+.22*Math.floor(rn()*3);x.fillRect(c,22.0,k,10.2);c+=k+.25+.25*Math.floor(rn()*2)}tx(x,'4 006381 333931'.replace(/\d/g,()=>Math.floor(rn()*10)),s-15.1,35.2,2.2,'center',500);x.restore();x.save();x.translate(vu?s:0,0);
  x.fillStyle='rgba(28,30,33,.82)';{const T='CAD. 03-2030';let u=-s+3.4;x.font='600 3.0px ui-monospace,Menlo,Consolas,monospace';x.textAlign='left';for(const k of T){x.fillText(k,u,47.0+.18*rn());u+=2.0}}x.restore();x.setTransform(1,0,0,1,0,0)};
 const t=canvasTex(W,H,dib),re=()=>{dib(t.image.getContext('2d'));t.needsUpdate=true};t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=8;FONTS.push(re);O.vuelta=v=>{if(v!==vu){vu=v;re()}};
 B.add(G,mat('#ffffff',.40,.62,{map:t,grain:.000010,gs:.02,cloud:.30,scr:.55,id:'pilv'}));
 // tapa negra que abraza el vaso, con un reborde fino, y el fondo, también negro
 {const e=(k,y)=>estadio(a,r+.45-k).map(p=>[mm(p[0]),y,mm(p[1])]);B.add(loft([e(.45,h-.0085),e(.10,h-.0084),e(0,h-.0080),e(0,h-.0040),e(0,h),e(0,ht-.0013),e(.14,ht-.0006),e(.45,ht-.00015),e(.9,ht),e(1.7,ht),e(1.95,ht-.0002),e(2.15,ht-.0006),e(4,ht-.0006),e(7,ht-.0006),e(r+.45,ht-.0006)]),PIM.tap)}
 // signos en relieve y lengüetas de latón estañado, que salen de sus ranuras
 const yb=ht-.0006,T={};rotulo(B,.0560,.0170,14,(x,A,C)=>{x.fillStyle='rgba(206,206,198,.62)';tx(x,'+',A/2+14.6,C/2+1.8,5.0,'center',700);tx(x,'−',A/2-14.6,C/2+1.8,5.0,'center',700)},'pis',MX(0,yb+.00012,0,-Math.PI/2));
 for(const s of[1,-1]){const [x0,an,cu,l]=PTC.tab[s],q=T[s]=tira(x0,yb,an,cu,l,w,.00045);B.add(q.g,PIM.len).add(rbox(.0021,.0010,w+.0016,.0003,.01),M.blk2,MX(x0,yb-.0003,0))}
 O.cl={};for(const [k,[s,q,d,c]] of Object.entries(cl_))O.cl[k]=pinzaCo(B,T[s].at(q),V3(...d),T[s].nor(q),c);B.done();return O}
/* ----- pila de 9 V ----- */
const P9={w:26.5,d:17.5,h:.0455};
function pila9(cl){let vu=false;const O=apa('pil9'),B=O.B=new Cuerpo(O.g),{w,d,h}=P9,G=vaso3(cuadro(w,d,2.2),h,.0007),K=12,W=Math.round(G.per*K),H=Math.round(h*1000*K),dib=x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2b2d30';x.fillRect(0,0,W,H);x.fillStyle='#2a6f86';x.fillRect(0,0,W,H*.27);x.fillStyle='#b9bdbe';x.fillRect(0,H*.27,W,.5*K);x.setTransform(K,0,0,K,W/2,0);x.fillStyle='#e8e7df';for(const u of vu?[-G.per/2,G.per/2]:[0]){tx(x,'9 V',u,28.6,12.5,'center',800);tx(x,'ALCALINA',u,34.4,2.9,'center',700);tx(x,'6LR61',u,38.4,2.7,'center',600);tx(x,'+',u+(vu?-6.4:6.4),8.6,6.0,'center',700);tx(x,'−',u-(vu?-6.4:6.4),8.6,6.0,'center',700)}x.fillStyle='#a9aeb0';for(const u of[-1,1])['No recargar.','No arrojar al fuego.'].forEach((t,i)=>tx(x,t,u*(w/2+d/2),24+2.6*i,1.55,'center',500));x.setTransform(1,0,0,1,0,0)},t=canvasTex(W,H,dib),re=()=>{dib(t.image.getContext('2d'));t.needsUpdate=true};t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(re);O.vuelta=v=>{if(v!==vu){vu=v;re()}};
 B.add(G,mat('#ffffff',.36,.20,{map:t,grain:.000010,gs:.02,cloud:.25,scr:.45,id:'pil9'})).add(rbox(.0238,.0012,.0148,.0005,.006),PIM.tap,MX(0,h+.0003,0));
 // corchetes: el macho es el positivo y la hembra, de seis pétalos, el negativo
 const y=h+.0008;B.add(lathe([[.0036,0],[.0036,.0004],[.0026,.0010],[.0025,.0018],[.0029,.0026],[.0029,.0032],[.0022,.0037],[0,.0037]],.0004,30),PIM.qui,MX(.00635,y,0)).add(lathe([[.0050,0],[.0050,.0004],[.0043,.0009],[.0045,.0024],[.0041,.0034],[.0033,.0034],[.0030,.0026],[.0030,.0004],[0,.0004]],.0004,48,{mod:t=>1-.05*Math.pow(Math.abs(Math.cos(t*3)),.5),r0:.0031}),PIM.qui,MX(-.00635,y,0));
 O.cl={};for(const [k,[s,dy,dz,q,c]] of Object.entries(cl))O.cl[k]=pinzaCo(B,V3(s*.00635,y+dy,dz),V3(...q),V3(-q[2]*s,0,q[0]*s),c,s>0?.0024:.0040);B.done();return O}
