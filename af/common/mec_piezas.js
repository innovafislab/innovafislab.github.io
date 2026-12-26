/* ================= piezas de las prácticas de Mecánica Clásica ================= */
// Copiadas de las fotos de las fichas y de los fabricantes, sin marcas y con los rótulos en español. Medidas en milímetros donde se indica; el resto, en metros.
// con mec_ayz.js, cada parte lleva su nombre, para la ayuda; sin él, no hacen nada
const ayz=typeof AYZ==='undefined'?()=>'':AYZ.pon,ayM=typeof AYZ==='undefined'?q=>q:AYZ.malla;
const Mm=(x=0,y=0,z=0,a=0,b=0,c=0)=>MX(x/1000,y/1000,z/1000,a,b,c);
// une los vértices repetidos (misma posición y misma normal)
const junta=g=>{const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array,I=g.index?g.index.array:null,N=I?I.length:p.length/3,H=new Map(),P=[],M=[],U=[],J=[];
 for(let k=0;k<N;k++){const i=I?I[k]:k,q=Math.round(p[3*i]*1e6)+','+Math.round(p[3*i+1]*1e6)+','+Math.round(p[3*i+2]*1e6)+','+Math.round(n[3*i]*99)+','+Math.round(n[3*i+1]*99)+','+Math.round(n[3*i+2]*99);let j=H.get(q);
  if(j===undefined){j=P.length/3;H.set(q,j);P.push(p[3*i],p[3*i+1],p[3*i+2]);M.push(n[3*i],n[3*i+1],n[3*i+2]);U.push(u[2*i],u[2*i+1])}J.push(j)}
 return geo(P,M,J,U)};
// divide los triángulos con lados de más de L metros: la luz se calcula en los vértices y las caras grandes necesitan celdas pequeñas. Cada lado se parte por igual en los dos triángulos que lo comparten
const parte=(g,L=.014)=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,I=g.index;let T=[];const v=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),u.getX(i),u.getY(i)],N=I?I.count:p.count;for(let k=0;k<N;k+=3)T.push([0,1,2].map(j=>v(I?I.getX(k+j):k+j)));
 const md=(a,b)=>a.map((x,i)=>(x+b[i])/2),lg=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])>L;
 for(let q=0;q<9;q++){const O=[];let c=false;for(const t of T){const [a,b,d]=t,f=[lg(a,b),lg(b,d),lg(d,a)],s=f[0]+f[1]+f[2];if(!s){O.push(t);continue}c=true;const m=md(a,b),e=md(b,d),w=md(d,a);
   if(s===3)O.push([a,m,w],[m,b,e],[w,e,d],[m,e,w]);else if(s===1)f[0]?O.push([a,m,d],[m,b,d]):f[1]?O.push([a,b,e],[a,e,d]):O.push([a,b,w],[w,b,d]);
   else if(!f[2])O.push([m,b,e],[a,m,e],[a,e,d]);else if(!f[0])O.push([w,e,d],[a,b,e],[a,e,w]);else O.push([a,m,w],[m,b,d],[m,d,w])}T=O;if(!c)break}
 const P=[],M=[],U=[],J=[];for(const t of T)for(const q of t){J.push(P.length/3);P.push(q[0],q[1],q[2]);const l=Math.hypot(q[3],q[4],q[5])||1;M.push(q[3]/l,q[4]/l,q[5]/l);U.push(q[6],q[7])}return geo(P,M,J,U)};
// contorno (mm) con las esquinas redondeadas; cada vértice puede llevar su radio: [x, y, r]
const redon=(P,r=2,k=4)=>{const o=[],n=P.length;P.forEach((b,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],q=b[2]??r;if(q<.02){o.push([b[0],b[1]]);return}const ux=a[0]-b[0],uy=a[1]-b[1],vx=c[0]-b[0],vy=c[1]-b[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy),an=Math.acos(Math.max(-1,Math.min(1,(ux*vx+uy*vy)/(lu*lv)))),t=Math.min(q/Math.tan(an/2),lu*.48,lv*.48);
  for(let j=0;j<=k;j++){const s=j/k,w=1-s;o.push([w*w*(b[0]+ux/lu*t)+2*w*s*b[0]+s*s*(b[0]+vx/lv*t),w*w*(b[1]+uy/lu*t)+2*w*s*b[1]+s*s*(b[1]+vy/lv*t)])}});return o};
const hoyo=(x,y,r,n=28)=>{const c=new THREE.Path();c.setFromPoints(Array.from({length:n},(_,k)=>new THREE.Vector2(mm(x+r*Math.cos(-k/n*2*Math.PI)),mm(y+r*Math.sin(-k/n*2*Math.PI)))));return c},hueco=q=>{const c=new THREE.Path();c.setFromPoints(q.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))));return c};
// pieza recortada de grosor t (m) con los cantos redondeados (b, en s pasos) y las caras divididas en celdas de L
const placaR=(pts,t,b=.0008,h=[],s=3,L=.016,an=42)=>{const S=new THREE.Shape(pts.map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));for(const q of h)S.holes.push(q);const g=new THREE.ExtrudeGeometry(S,{depth:t-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:s,curveSegments:14}).translate(0,0,b);return junta(parte(crease(g,an),L))};
const circ=(r,n=64,a0=0)=>Array.from({length:n},(_,i)=>[r*Math.cos(a0+i/n*2*Math.PI),r*Math.sin(a0+i/n*2*Math.PI)]);
// cara circular de radio R (m) dividida en cuadritos de lado L, para que la sombra que recibe sea regular. H: agujeros [x, radio] en la línea y = 0, cada uno dentro de su cuadrito. Mira a +z
const tapaR=(R,n=160,L=.010,H=[])=>{const P=[],Q=[],I=[],C=circ(R,n),k=Math.ceil(R/L)+1,V=(x,y)=>{P.push(x,y,0);Q.push(0,0,1);return P.length/3-1},abanico=q=>{const v=q.map(p=>V(...p));for(let i=2;i<v.length;i++)I.push(v[0],v[i-1],v[i])};
 for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++){const x=i*L,y=j*L,h=L/2;let q=[[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]];if(Math.hypot(Math.abs(x)+h,Math.abs(y)+h)>R*.999){if(Math.hypot(Math.max(0,Math.abs(x)-h),Math.max(0,Math.abs(y)-h))>R)continue;for(let e=0;e<n&&q.length;e++){const a=C[e],b=C[(e+1)%n],d=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),o=[];q.forEach((p,m)=>{const r=q[(m+1)%q.length],u=d(p),w=d(r);if(u>=0)o.push(p);if((u>=0)!==(w>=0)){const s=u/(u-w);o.push([p[0]+(r[0]-p[0])*s,p[1]+(r[1]-p[1])*s])}});q=o}if(q.length>2)abanico(q);continue}
  const g=j?null:H.find(g=>Math.abs(g[0]-x)<h);if(!g){abanico(q);continue}
  // el cuadrito con su agujero: cada esquina se une al cuarto de circunferencia que tiene delante, sin vértices nuevos en los lados
  const m=32,A=[],B=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>V(x+u*h,y+v*h));for(let e=0;e<m;e++){const f=e/m*2*Math.PI;A.push(V(g[0]+g[1]*Math.cos(f),g[1]*Math.sin(f)))}for(let e=0;e<m;e++)I.push(B[e>>3],A[(e+1)%m],A[e]);for(let c=0;c<4;c++)I.push(B[c],B[(c+1)%4],A[(8*c+8)%m])}
 return geo(P,Q,I)};

/* ----- materiales ----- */
// los colores, tomados de las fotos de los montajes: ni grises ni chillones
for(const [k,c] of[['red','#ad3b36'],['blu','#386c9e'],['yel','#cfae45']])M[k].color.copy(lin(c));
const MQ={
 neg:mat('#1d1d20',.42,.03,{grain:.000034,gs:.013,cloud:.25,scr:.34,wear:.18,wcol:'#5a5b5e',id:'mqn'}),            // caja de la puerta fotoeléctrica: plástico negro satinado
 gri:mat('#a6a39b',.50,0,{grain:.000022,gs:.022,cloud:.28,scr:.36,wear:.30,wcol:'#c3c0b8',id:'mqg'}),              // plástico gris claro: palomillas
 pie:mat('#8c8882',.58,0,{grain:.000020,gs:.020,cloud:.26,scr:.26,dust:.06,id:'mqj'}),                                // goma gris de los pies
 nav:mat('#2d2d35',.48,.03,{grain:.000088,gs:.0115,cloud:.24,scr:.24,wear:.42,wcol:'#777a89',dust:.06,id:'mqb'}),    // pintura azul marino, de grano fino: trípodes, bases, mordazas y poleas
 pvc:mat('#17181a',.16,0,{grain:.000012,gs:.030,cloud:.35,scr:.35,id:'mqp'}),                                       // tubo de plástico negro brillante
 man:mat('#8b9395',.30,0,{uv:true,cloud:.25,scr:.20,dust:.09,id:'mqm',frag:'{float c=smoothstep(.0,.9,vUU.y);diffuseColor.rgb*=mix(.80,1.16,c);roughnessFactor*=mix(1.15,.80,c);vec4 a=tri(vOP*7.,normalize(vON));diffuseColor.rgb*=.93+.13*a.g;}'}), // manguera acanalada: la espiral, más clara
 man0:mat('#8d9597',.26,0,{grain:.00001,gs:.03,cloud:.3,scr:.3,dust:.05,id:'mqm0'}),                                     // manguito liso de la manguera
 aca:mat('#c3c5c6',.36,.86,{scr:.30,cloud:.20,id:'mqa',frag:'{vec3 n=abs(vON);float b=texture2D(tN,n.y>.7?vec2(vOP.x*2.6,vOP.z*43.):vec2((vOP.x+vOP.z)*2.6,vOP.y*43.)).a;roughnessFactor*=.76+.46*b;diffuseColor.rgb*=.93+.13*b;}'}),                                                    // aluminio cepillado de las cajas
 cob:mat('#c97a4f',.24,.96,{scr:.45,cloud:.30,id:'mqc'}),
 lat:M.bra};
// tornillo, como tornC, con la pieza ya a su tamaño: así el motor sabe qué triángulos le sobran de lejos
const TOR_={},tornM=(B,m,r=.002,t='cruz',mt=M.nik,g=.6)=>{const k=t+r.toFixed(5);let G=TOR_[k];if(!G){G=TOR_[k]=G_TOR[t].clone().applyMatrix4(new THREE.Matrix4().makeScale(r,r,r));G.userData={}}return B.add(G,mt,mul(m,MX(0,0,0,0,g)))};
// rótulo grande con fondos de color: como rotulo, en una malla fina, para que reciba la misma luz que la cara en la que va
const rotuloF=(B,w,h,k,f,id,m)=>{const W=Math.round(w*1000*k),H=Math.round(h*1000*k),t=canvasTex(W,H,(x,a,b)=>{x.clearRect(0,0,a,b);x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000);x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;return B.add(new THREE.PlaneGeometry(w,h,Math.ceil(w/.012),Math.ceil(h/.012)),mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rf'+id,order:3,frag:'if(diffuseColor.a<.004)discard;'}),m)};
// haya barnizada: veta suave a lo largo de x y las motas cortas y oscuras de esa madera; en las testas, el corte de los anillos
MQ.haya=mat('#d2a472',.40,0,{cloud:.22,scr:.26,dust:.03,id:'mqh',wood:{ax:'x',k:.34,s:1,o:[.060,-.190],f:150},frag:`{vec3 p=vOP*1000.,n=abs(normalize(vON));float q=n.y>.7?p.z:p.y*1.3+p.z*.2,px=max(fwidth(p.x),fwidth(q));if(n.x<.7){float a=texture2D(tN,vec2(p.x*.0165,q*.135)).g,b=texture2D(tN,vec2(p.x*.0031+.4,q*.0093)).g,m=smoothstep(.655,.735,a)*smoothstep(.30,.58,b)*clamp(1.5-px*1.1,0.,1.);diffuseColor.rgb*=1.-vec3(.20,.27,.33)*m;roughnessFactor+=.06*m;}else diffuseColor.rgb*=vec3(.86,.82,.77);}`});
// aluminio torneado: los surcos alargan los reflejos hacia el eje
const TORNA=(ani=.20)=>({vhead:'varying vec3 vAx,vRd;',head:'varying vec3 vAx,vRd;',vert:'vAx=normalMatrix*vec3(0.,1.,0.);vRd=normalMatrix*vec3(position.x,0.,position.z);',rad:`{vec3 dA=abs(vON.y)>.7?normalize(vRd+vec3(1e-6)):normalize(vAx),b=vec3(0.);float W=0.,r=min(material.specularRoughness+.09,1.);for(int i=0;i<5;i++){float t=(float(i)-2.)*${(ani*1.1).toFixed(3)},c=exp(-t*t*${(.5/(ani*ani)).toFixed(3)});b+=radi(geometry.viewDir,normalize(geometry.normal+dA*t),r)*c;W+=c;}radiance=b/W;if(isOrthographic){float q=abs(vON.y)>.7?abs(cos(atan(vOP.z,vOP.x)+.7)):.6;radiance=vec3(1.02,1.04,1.07)*(1.05+.75*pow(q,3.));}}`});
const SURCO=(k=52,or=1)=>`{if(isOrthographic)IR=vec4(5.0,5.1,5.2,1.)*${or.toFixed(2)};vec3 o=vOP;float r=length(o.xz),q=abs(normalize(vON).y)>.6?r:o.y;float px=max(fwidth(q),1e-7),w=clamp((.00034/px-.35)/1.1,0.,1.),a=texture2D(tN,vec2(q*${k}.,.17)).a,b=texture2D(tN,vec2(q*${(k*3.7).toFixed(1)},.61)).r;normal=bumpN(normal,-vViewPosition,(a-.5)*.0000035*w);diffuseColor.rgb*=1.+((a-.5)*.13+(b-.5)*.07)*w;roughnessFactor=clamp(roughnessFactor+(a-.5)*.12*w,.05,1.);}`;
MQ.tor=mat('#c6c8c9',.27,.90,Object.assign({cloud:.22,scr:.30,dust:.05,id:'mqt',frag:SURCO()},TORNA()));
// lo mismo para las pestañas de los canales: en la vista del calibre, algo más oscuras que el fondo del canal, que queda más alto
MQ.tof=mat('#c6c8c9',.27,.90,Object.assign({cloud:.22,scr:.30,dust:.05,id:'mqf',frag:SURCO(52,.5)},TORNA(),{end:'if(isOrthographic)gl_FragColor.rgb*=.50;'}));

/* ================= puerta fotoeléctrica con contador ================= */
// Caja en U de 170 × 107 × 25 mm. Origen: el centro del haz, que va de un brazo al otro según x; la U se abre hacia +y y la cara de la pantalla mira a +z. El brazo de la pantalla es el de x < 0.
const PF={x:85,y0:-95,y1:12,g:34,yb:-59,d:12.5};
// lo que marca: segundos con tres decimales; s: el texto
const ledDisp=(n=4)=>new Disp(560,212,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0705');g.addColorStop(1,'#1c0403');x.fillStyle=g;x.fillRect(0,0,w,h);const k=2.55,W=seg7W(s)*k,X=w-W-30,Y=(h-52*k)/2;x.shadowColor='rgba(255,50,20,.55)';x.shadowBlur=0;seg7Text(x,X,Y,s.replace(/[0-9]/g,'8').replace(/\./g,'.'),k,'rgba(255,70,40,.10)','rgba(0,0,0,0)');x.shadowBlur=16;seg7Text(x,X,Y,s,k,'#ff4422','rgba(0,0,0,0)');x.shadowBlur=0;x.globalAlpha=.55;seg7Text(x,X,Y,s,k,'#ff8a5c','rgba(0,0,0,0)');x.globalAlpha=1});
// D: pantalla (ledDisp); modo: 0 cuenta, 1 un impulso, 2 dos impulsos. per: el modelo de cuatro posiciones; la última (modo 3) mide la oscilación completa de un péndulo, del primer corte del haz al tercero. bot, sel: cuerpos aparte para el pulsador y para la tecla del conmutador, si se mueven
function puertaF(B,D,o={}){const az0=ayz('pf'),X=PF.x,g=PF.g,G=placaR(redon([[-X,PF.y0,3],[X,PF.y0,3],[X,PF.y1,3],[g,PF.y1,2],[g,PF.yb,2.6],[-g,PF.yb,2.6],[-g,PF.y1,2],[-X,PF.y1,3]]),.0250,.0011,[],3,.013).translate(0,0,-.0125);B.add(G,MQ.neg);
 // la caja son dos mitades: la junta se ve en todo el contorno
 for(const [a,b,c,d] of[[-X,PF.y0+3,-X,PF.y1-3],[X,PF.y0+3,X,PF.y1-3]])B.add(rbox(.0002,mm(d-b),.0004,.00005,.03,1),M.blk2,Mm(a,(b+d)/2,-4.6));B.add(rbox(mm(2*X-6),.0002,.0004,.00005,.03,1),M.blk2,Mm(0,PF.y0,-4.6));for(const s of[-1,1])B.add(rbox(mm(X-g-6),.0002,.0004,.00005,.03,1),M.blk2,Mm(s*(X+g)/2,PF.y1,-4.6));
 // ventanas del haz, en las caras interiores de los brazos
 ayz('pf.haz');for(const s of[-1,1])B.add(ring(.0019,.0031,-.0002,.0005,.0002,26),M.pla,mul(Mm(s*g,0,0),MX(0,0,0,0,0,s*Math.PI/2))).add(cyl(.0019,-.0006,.0001,.0001,20),MQ.len,mul(Mm(s*g,0,0),MX(0,0,0,0,0,s*Math.PI/2)));
 const F=(x,y,z=0)=>Mm(x,y,PF.d+z);
 // pantalla: marco, ventana y cifras
 ayz('pf.led');B.add(rbox(.0390,.0172,.0010,.0004,.01),M.blk2,F(-59.4,-24,.05));if(D){const q=dispMesh(B.g,.0360,.0136,dispMat(D.t),mul(...B.M,F(-59.4,-24,.66)));q.userData.k=o.k;q.userData.noFis=true;ayM(q,'pf.led')}
 // pulsador de puesta a cero
 ayz('pf.bot');B.add(ring(.0052,.0066,-.0002,.0006,.0002,34),M.blk2,mul(F(-41.4,-71.5),AZ));(o.bot||B).add(lathe([[0,0],[.0051,0],[.0051,.0042],[0,.0048]],.0009,34),MQ.bot,mul(F(-41.4,-71.5),AZ));
 // conmutador deslizante
 const cx=36,cy=-70.5,md=o.sli?0:o.modo??1,np=o.per?4:3,xq=i=>cx+(i-(np-1)/2)*4.6,Bs=o.sli||o.sel||B;ayz('pf.sel');B.add(rbox(o.per?.0214:.0168,.0056,.0008,.0003,.01),M.blk2,F(cx,cy,.0));Bs.add(rbox(.0062,.0046,.0034,.0008,.01),M.pla,F(xq(md),cy,1.5));for(let i=-1;i<2;i++)Bs.add(rbox(.0005,.0040,.0004,.0001,.01,1),M.blk2,F(xq(md)+i*1.5,cy,3.25));ayz('pf');
 // tornillos ranurados y taladros roscados
 for(const [x,y,a] of[[-59.6,-4,.5],[-58,-86,2.3],[63,-4.5,1.2],[64,-86,-.6]])tornM(B,mul(F(x,y,-.3),AZ),.0033,'ran',M.nik,a);
 for(const [x,y] of[[3,-85.6],[75,-85.4]])B.add(ring(.0020,.0029,-.0002,.0002,.0001,24),MQ.neg,mul(F(x,y),AZ)).add(cyl(.0021,-.0004,.0001,.00005,20),M.blk2,mul(F(x,y),AZ));
 rotulo(B,.1200,.0230,12,(x,w,h)=>{const P=(X,Y)=>[X+60,h-(Y+95)+1.2];x.fillStyle=x.strokeStyle='#eceae6';x.textBaseline='alphabetic';x.textAlign='center';x.font='700 3.7px '+FONT;x.fillText('Retorno',...P(-41.4,-82.2));x.fillText('a cero',...P(-41.4,-87.0));const L=q=>{x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()},fl=(X,Y,s)=>{x.beginPath();x.moveTo(...P(X-1.1,Y-s*.6));x.lineTo(...P(X+1.1,Y-s*.6));x.lineTo(...P(X,Y+s*1.3));x.fill()},Ts=(X,Y)=>{x.font='italic 700 3.7px '+FONT;x.fillText('T',P(X,0)[0]-2.2,P(0,Y)[1]);x.font='700 3.7px '+FONT;x.fillText('/s',P(X,0)[0]+1.4,P(0,Y)[1])};x.lineWidth=.55;x.lineJoin='miter';
  if(o.per){x.fillText('Impulsos',...P(17.2,-86.6));const y0=-86.2,y1=-81.4,n=(X,k)=>{const q=[[X,y0]];let u=X+1;for(let i=0;i<k;i++){q.push([u,y0],[u,y1],[u+1.9,y1],[u+1.9,y0]);u+=3.5}q.push([u-.6,y0]);L(q);return X+1};const a=n(27.6,1),b=n(34.6,2),c=n(45.6,3);x.lineWidth=.42;fl(a,-83.7,1);fl(b,-83.7,1);fl(b+3.5,-83.7,1);fl(c,-83.7,1);fl(c+7,-83.7,1);x.lineWidth=.55;
   [[0,19.2,-82.0,-76.4],[1,29.5,-80.2,-78.0],[2,38.6,-80.2,-78.0],[3,50.9,-80.2,-76.4]].forEach(([i,X,y,h])=>L([[xq(i),-74.6],[xq(i),h],[X,h],[X,y]]));Ts(50.4,-91.4)}
  else{x.fillText('Impulsos',...P(17.6,-88.6));Ts(43.2,-92.4);L([[31.4,-75],[31.4,-77.4],[18.6,-77.4],[18.6,-83.4]]);L([[36,-75],[36,-79.6]]);L([[40.6,-75],[40.6,-77.4],[52,-77.4],[52,-79.6]]);
  L([[30.6,-87.6],[33.4,-87.6],[33.4,-82],[38.6,-82],[38.6,-87.6],[41.2,-87.6]]);L([[45.4,-87.6],[47.4,-87.6],[47.4,-82],[50.4,-82],[50.4,-87.6],[53.4,-87.6],[53.4,-82],[56.6,-82]]);fl(33.4,-84.8,1);fl(38.6,-84.8,-1);fl(47.4,-84.8,1);fl(53.4,-84.8,1)}},'pf',F(0,-84.7+.6,.12));
 rotulo(B,.0260,.0100,12,(x,w,h)=>{x.fillStyle='#0c0b0c';x.fillRect(0,0,w,h);x.fillStyle='#8f8d8a';x.textAlign='center';x.textBaseline='middle';x.font='600 2.1px '+FONT;x.fillText('PUERTA FOTOELÉCTRICA',w/2,3);x.fillText('5 V ⎓   0,2 A',w/2,6.8)},'pfb',F(62.5,-20,.12));
 // por detrás: tapa atornillada y, en fila junto al borde, la entrada de disparo, la salida de impulsos y las dos hembrillas de la alimentación
 const R=(x,y,z=0)=>Mm(x,y,-PF.d-z,0,Math.PI);for(const [x,y,a] of[[-59.6,-4,.2],[-26,-88,1.3],[63,-4.5,-.7],[64,-86,2.0]])tornM(B,mul(R(x,y,-.3),AZ),.0033,'cruz',M.nik,a);
 for(const [x,y,c] of[PFS.mas,PFS.men,PFS.sal]){ayz(c==='yel'?'pf.sal':'pf.dc');sockAt(B,R(x,y,0),M[c])}
 ayz('pf.dis');{const m=mul(R(PFS.dis[0],PFS.dis[1]),AZ);B.add(ring(.0036,.0062,-.0002,.0016,.0004,6),M.nik,m).add(ring(.0036,.0049,0,.0100,.0004,30),M.nik,m).add(cyl(.0037,.0002,.0030,.0003,20),MH_PF,m).add(cyl(.0007,.0028,.0060,.0002,10),M.bra,m);for(const s of[-1,1])B.add(cyl(.0010,0,.0010,.0002,10),M.nik,mul(R(PFS.dis[0]+s*4.7,PFS.dis[1],6.6),MX(0,0,0,0,0,-s*Math.PI/2)))}ayz('pf');
 rotulo(B,.1120,.0060,10,(x,w,h)=>{const P=X=>w/2-X-25;x.fillStyle=x.strokeStyle='#dcdad5';x.textAlign='center';x.textBaseline='middle';x.font='700 3.4px '+FONT;x.fillText('+5 V',P(PFS.mas[0]),h/2);x.fillText('Impulsos',P(PFS.sal[0])-3,h/2);x.fillText('Disparo',P(PFS.dis[0]),h/2);const X=P(PFS.men[0]);x.lineWidth=.45;x.beginPath();x.moveTo(X,.4);x.lineTo(X,h-2.2);x.moveTo(X-1.9,h-2.2);x.lineTo(X+1.9,h-2.2);for(const s of[-1.9,0,1.9]){x.moveTo(X+s,h-2.2);x.lineTo(X+s-1.1,h-.7)}x.stroke()},'pfd',mul(R(-25,PFS.mas[1]+11.4,.12)));ayz(az0);
 return B}
// La puerta con el pulsador y el conmutador sueltos, para que se muevan. par: el grupo del que cuelga; M: su sitio dentro de él. Devuelve los cuerpos y modo(i), que pone el conmutador; pfT: sus claves para KEYS
function puertaV(par,B,D,M,o={}){const t=TEC.nueva(par,V3(0,0,-1).transformDirection(M),.0024),sg=new THREE.Group();par.add(sg);const S=new Body(sg),x=V3(1,0,0).transformDirection(M).multiplyScalar(.0046);for(const q of[B,t.B,S])q.push(M);puertaF(B,D,Object.assign({},o,{bot:t.B,sli:S}));for(const q of[B,t.B,S])q.pop();t.B.done();S.done();for(const q of t.B.casters)q.userData.k='pfr';for(const q of S.casters)q.userData.k='pfm';
 return {t,S,sg,n:o.per?4:3,modo(i){sg.position.copy(x).multiplyScalar(i)}}}
// hembrillas de atrás: [x, y, color] en mm
const PFS={mas:[-69,-79,'red'],men:[-50.2,-79,'blu'],sal:[-31.4,-79,'yel'],dis:[18,-79]},MH_PF=mat('#e9e7e0',.40,0,{id:'pfw'});
MQ.len=mat('#3a0908',.12,0,{id:'len'});MQ.bot=mat('#c9ccca',.40,0,{grain:.00001,gs:.02,cloud:.2,scr:.3,id:'bot'});
// matriz de una hembrilla de atrás, con z hacia fuera; giro: de qué lado queda el cable
const pfSock=(s,gi=0)=>mul(Mm(s[0],s[1],-PF.d,0,Math.PI),MX(0,0,0,0,0,gi));

/* ================= clavija de seguridad con toma lateral, como las de los cables del laboratorio ================= */
// m: la hembrilla, con z hacia fuera; el cable sale por −y. CLE: de dónde sale el cable, algo dentro de su manguito
const CLE=[0,-.0120,.0252],G_CLA=placaR(redon([[.8,-5.1],[13,-5.1],[17.4,-7.6],[30.4,-7.6],[32.4,-5.8],[32.4,5.0],[30.6,6.6],[14,6.6],[11.6,5.1],[.8,5.1]],1.1,2),.0104,.0011,[],2,.012).translate(0,0,-.0052).applyMatrix4(MX(0,0,0,0,-Math.PI/2));
const clavA=(B,m,mt)=>B.add(cyl(.0030,.0001,.0014,.0003,20),M.nik,mul(m,AZ)).add(G_CLA,mt,m).add(ring(.0021,.0034,.0322,.0328,.0002,24),M.nik,mul(m,Mm(0,-.4,0),AZ)).add(cyl(.0021,.0318,.0325,.0001,18),M.blk2,mul(m,Mm(0,-.4,0),AZ)).add(lathe([[0,0],[.0031,0],[.0026,.0060],[0,.0060]],.0005,18),mt,mul(m,Mm(0,-7.0,25.2),MX(0,0,0,Math.PI)));
const enM=(m,p)=>{const v=V3(...p).applyMatrix4(m);return [v.x,v.y,v.z]};

/* ----- alimentación de la puerta: dos clavijas rectas, roja y negra, con dos hilos cortos que acaban en un conector; de ahí, un solo cable negro al adaptador de la red ----- */
// clavija recta con su manguito de anillos: el cable sale según z, en CLR
const CLR=.0415,G_CLR=(()=>{const p=[[0,.0030],[.0046,.0030],[.0057,.0042],[.0058,.0100],[.0063,.0106],[.0063,.0118],[.0056,.0124]];for(let i=0;i<9;i++){const z=.0140+i*.0018,r=.0056-i*.00004;p.push([r,z],[r-.0005,z+.0005],[r-.0005,z+.0011],[r,z+.0016])}p.push([.0051,.0306],[.0033,.0412],[0,.0415]);return lathe(p,.00014,22)})();
const clavR=(B,m,mt)=>B.add(cyl(.0020,.0002,.0034,.0002,16),MQ.lat,mul(m,AZ)).add(G_CLR,mt,mul(m,AZ)).add(cyl(.0019,-.0061,.0061,.0001,16),M.blk2,mul(m,Mm(0,0,7.2),MX(0,0,0,0,0,Math.PI/2)));
// conector de los dos hilos con el cable del adaptador; largo CNL, según y
const CNL=.0640,G_CNA=lathe([[0,0],[.0028,0],[.0050,.0040],[.0054,.0075],[.0054,.0280],[.0050,.0288],[0,.0288]],.0005,28),G_CNB=lathe([[0,.0290],[.0047,.0290],[.0047,.0440],[.0036,.0475],[.0034,.0500],[.0029,.0504],[.0029,.0516],[.0033,.0520],[.0032,.0545],[.0027,.0549],[.0027,.0561],[.0031,.0565],[.0029,.0590],[.0024,.0594],[.0022,.0640],[0,.0640]],.0002,26);
const conec=(B,m=new THREE.Matrix4())=>B.add(G_CNA,ME_N,m).add(G_CNB,ME_N,m).add(ring(.0010,.0044,.0286,.0292,.0001,24),M.nik,m);
const ME_N=mat('#19191b',.46,0,{grain:.000020,gs:.020,cloud:.22,scr:.28,dust:.05,id:'mecn'});
// adaptador de red. Origen: el centro de su cara de abajo; z, hacia el lado del cable fino. Devuelve de dónde sale cada cable
const ADA={w:.0460,h:.0300,l:.0980};
function adapta(B,m){const az0=ayz('ada'),{w,h,l}=ADA;B.push(m);B.add(rbox(w,h,l,.0036,.011,3),ME_N,MX(0,h/2+.0001,0)).add(rbox(w+.0002,.0003,l-.004,.0001,.03,1),M.blk2,MX(0,h*.50,0));
 B.add(lathe([[0,0],[.0046,0],[.0042,.0100],[.0030,.0200],[0,.0200]],.0006,22),ME_N,mul(MX(0,h*.42,l/2-.0010),AZ));
 // la clavija de la red, enchufada en el otro extremo
 B.add(rbox(.0220,.0150,.0240,.0030,.008,2),ME_N,MX(0,h*.46,-l/2-.0112)).add(lathe([[0,0],[.0058,0],[.0050,.0110],[.0040,.0200],[0,.0200]],.0008,22),ME_N,mul(MX(0,h*.46,-l/2-.0222,0,Math.PI),AZ));
 rotulo(B,.0360,.0420,9,(x,W,H)=>{x.fillStyle='#c9cacb';x.textAlign='center';x.textBaseline='middle';x.font='700 3.2px '+FONT;x.fillText('ADAPTADOR DE RED',W/2,6);x.font='500 2.3px '+FONT;['Entrada: 100–240 V ~','50/60 Hz   0,5 A','Salida: 5 V ⎓   2,4 A','Uso en interior'].forEach((s,i)=>x.fillText(s,W/2,13+4.4*i));x.lineWidth=.35;x.strokeStyle='#c9cacb';x.strokeRect(W/2-3,33.4,6,5);x.strokeRect(W/2-1.8,34.6,3.6,2.6)},'ada',MX(0,h+.00025,.006,-Math.PI/2));
 B.pop();ayz(az0);return {dc:hacA(m,0,h*.42,l/2+.0172),dcd:hacA(m,0,h*.42,l/2+.0390),ac:hacA(m,0,h*.46,-l/2-.0412),acd:hacA(m,0,h*.46,-l/2-.0640)}}
const hacA=(m,x,y,z)=>{const v=V3(x,y,z).applyMatrix4(m);return [v.x,v.y,v.z]};

/* ================= bases, varillas y mordazas ================= */
const varilla=(B,x,z,y0,y1,r=.005,mt=MP.cro)=>B.add(lathe([[0,y0],[r,y0],[r,y1],[0,y1]],.0010,28,{cell:.024}),mt,MX(x,0,z));
// base cilíndrica de dos cuerpos, con ranura arriba; TOH: su altura
const TOH=.0600;function tonelG(B,x,z,a=0){const h=TOH,r=.0350,r2=.0245;B.push(MX(x,0,z,0,a));B.add(lathe([[0,.0004],[r-.0006,.0004],[r,.0020],[r-.0004,.0478],[r2+.0022,.0490],[r2,.0506],[r2-.0004,h]],.0011,72,{cell:.010}),MQ.nav);
 const w=17,d=4.6;B.add(placaR(circ(r2*1000-.5,64),.0030,.0005,[hueco([[-w,-d],[-w,d],[w,d],[w,-d]])],2,.012),MQ.nav,MX(0,h-.0027,0,-Math.PI/2));for(const s of[-1,1])B.add(rbox(mm(2*w+1),.0160,.0010,.0002,.01,1),MQ.nav,Mm(0,h*1000-10.2,s*(d+.45))).add(rbox(.0010,.0160,mm(2*d+1),.0002,.01,1),MQ.nav,Mm(s*(w+.45),h*1000-10.2,0));B.add(rbox(mm(2*w+1.4),.0010,mm(2*d+1.4),.0002,.02,1),M.blk2,Mm(0,h*1000-18,0));
 // tornillo que aprieta la varilla, a un lado
 B.add(cyl(.0052,r-.004,r+.0004,.0006,24),MQ.nav,Mm(0,20,0,0,0,-Math.PI/2)).add(cyl(.0028,r-.002,r+.0100,.0004,18,{cell:.001}),M.nik,Mm(0,20,0,0,0,-Math.PI/2));palaG(B,mul(Mm(0,20,0,0,0,-Math.PI/2),MX(0,r+.0108,0)),.5);B.pop();return B}
// palomilla gris: una pala plana con su cubo. El eje y de m sale hacia fuera
const G_PAL=placaR(redon([[-15.5,-4.4],[15.5,-4.4],[15.5,4.4],[-15.5,4.4]],1.6,3),.0062,.0010,[],2,.012).translate(0,0,-.0031);
const palaG=(B,m,a=0)=>B.add(cyl(.0060,-.0008,.0060,.0008,26),MQ.gri,m).add(G_PAL,MQ.gri,mul(m,MX(0,.0098,0,0,a),MX(0,0,0,0,0,0)));
// mordaza de mesa en C, de fundición: el lomo queda por fuera del canto y lleva la varilla, que aprieta una palomilla; por debajo, un husillo con su anilla la sujeta al tablero. zf, canto de la mesa; th, grosor del tablero; ZMO, del canto a la varilla
const ZMO=.0192,G_MOR=placaR(redon([[-2.3,.25,1.5],[52,.25,1.5],[52,11,3],[43,20,4],[-25.5,23.5,3],[-36,12,3.5],[-36,-79,3.5],[-22,-94,4],[40,-94,4],[50,-86,3],[50,-75,2],[9,-72,3],[-2.3,-62,5]],2,4),.0300,.0021,[],2,.017,40).applyMatrix4(MX(-.0150,0,0,0,Math.PI/2));
function mordazaP(B,x,zf,th){const az0=ayz('');ayz(az0.startsWith('mor')?az0:'mor');B.push(MX(x,0,zf));B.add(G_MOR,MQ.nav);
 const y=-th*1000-.15;{const G=rosca(.0040,.0050,-.1080,mm(y-8),.0018,{n:16,q:4}),I=G.index.array,O=new Uint32Array(0);G.userData.lo=[I,I,O,O];/* de lejos, la rosca no se distingue: queda el husillo */B.add(G,M.nik,Mm(0,0,-25))}B.add(cyl(.0040,-.1080,mm(y-6),.0005,18,{cell:.03}),M.nik,Mm(0,0,-25)).add(lathe([[0,mm(y-9.5)],[.0064,mm(y-9.5)],[.0072,mm(y-5)],[.0125,mm(y-3.2)],[.0125,mm(y)],[0,mm(y)]],.0008,34),MQ.gri,Mm(0,0,-25));
 B.add(lathe([[0,-.1125],[.0054,-.1125],[.0054,-.1060],[0,-.1060]],.0007,22),M.nik,Mm(0,0,-25));{const p=[];for(let i=0;i<=36;i++){const a=i/36*2*Math.PI,r=11+2.6*Math.cos(3*a);p.push([mm(r*Math.sin(a)),mm(-124.2+r*Math.cos(a)),0])}B.add(tube(p,.0021,72,10),M.nik,Mm(0,0,-25,0,.55))}
 B.add(cyl(.0062,.0355,.0378,.0006,26),MQ.gri,mul(Mm(0,-24,0),AZ)).add(cyl(.0032,.0370,.0470,.0004,18,{cell:.0010}),M.nik,mul(Mm(0,-24,0),AZ));palaG(B,mul(Mm(0,-24,46.6),AZ),-.62);B.pop();ayz(az0);return B}
/* ----- trípode de fundición esmaltada con tres brazos achaflanados y pies regulables; a: hacia dónde va el primero (x hacia z); TRH: altura de su cara de arriba ----- */
const TRH=.0480,G_TRI=(()=>{const P=[];for(let k=0;k<3;k++){const t=k*2*Math.PI/3,c=Math.cos(t),s=Math.sin(t),q=[[27,-46.8,9],[52,-17.5,14],[112,-19,10],[127,-10.5,10],[127,10.5,10],[112,19,10],[52,17.5,14]];for(const [x,y,r] of q.slice(1))P.push([x*c-y*s,x*s+y*c,r])}return placaR(redon(P,3,5),.0300,.0070,[hoyo(0,0,5.6)],1,.013,24)})();
const G_PIE=lathe([[0,.0004],[.0176,.0004],[.0190,.0018],[.0194,.0072],[.0186,.0082],[.0182,.0088],[.0196,.0098],[.0190,.0162],[.0176,.0182],[.0150,.0188],[0,.0190]],.0008,72,{cell:.006});
function tripodeP(B,x,z,a,mt=MQ.nav){const az0=ayz('tri');B.push(MX(x,0,z,0,-a));B.add(G_TRI,mt,Mm(0,TRH*1000-30,0,-Math.PI/2));for(let k=0;k<3;k++){const t=k*2*Math.PI/3;ayz('tri.pie');B.add(G_PIE,MQ.pie,MX(.1080*Math.cos(t),0,-.1080*Math.sin(t))).add(cyl(.0052,.0170,.0250,.0004,20),M.nik,MX(.1080*Math.cos(t),0,-.1080*Math.sin(t)))}ayz('tri');
 B.add(ring(.0052,.0080,TRH-.0006,TRH+.0006,.0003,30),mt);const m=mul(MX(0,TRH-.0160,0,0,Math.PI/3),MX(0,0,0,0,0,-Math.PI/2));B.add(cyl(.0062,.0240,.0400,.0008,24),mt,m).add(cyl(.0030,.036,.0480,.0004,18,{cell:.001}),M.nik,m);palaG(B,mul(m,MX(0,.0478,0)),1.1);B.pop();ayz(az0);return B}

/* ----- regla de plástico blanco de L mm. Origen: el cero, en el canto graduado, sobre la cara de abajo; x, a lo largo; el cuerpo queda en y < 0 y la cara graduada mira a +z. w: ancho (mm); t: grosor (m) ----- */
function reglaP(par,L,w=27,t=.0018,o={}){const B=new Body(par),f=v=>v.toFixed(2),H=o.H||4.3,T=typeof TIN!=='undefined';B.add(rbox(mm(L+11),mm(w),t,Math.min(.0004,t*.3),.012,2),mat(o.col||'#f3ecd6',o.ro??.34,o.me||0,{cloud:.18,scr:.40,dust:.02,id:'rgp'+L+(o.me?'m':''),brush:o.me?2:0,uniforms:uD,head:GLSL_NUM+(T?TIN:''),frag:T?`${o.me?'if(isOrthographic){metalnessFactor=.10;roughnessFactor=.75;IR=vec4(3.3,3.4,3.45,1.);}':''}{vec2 p=vec2(vOP.x,-vOP.y)*1000.,ax=dFdx(p),ay=dFdy(p);float wx=max(length(vec2(ax.x,ay.x)),1e-4),wy=max(length(vec2(ax.y,ay.y)),1e-4);if(vON.z>.7){float y=p.y,t=rayT(p.x,1.,.085,wx)*bor(3.6-y,wy);t=max(t,rayT(p.x,5.,.10,wx)*bor(5.2-y,wy));t=max(t,rayT(p.x,10.,.14,wx)*bor(6.8-y,wy));t*=step(-.2,p.x)*step(p.x,${f(L)}+.2)*step(.35,y);t=min(1.,t*(1.5-.5*t));
 float k=floor(p.x/10.+.5),n=step(-.5,k)*step(k,${f(L/10)}+.5)*cifT(vec2((p.x-10.*k)/${f(H)},(${f(7.6+H)}-y)/${f(H)}),k,vec2(ax.x,-ax.y)/${f(H)},vec2(ay.x,-ay.y)/${f(H)}),u=cm(vec2((p.x+1.2)/3.6,(${f(7.6+H+5.6)}-y)/3.6))*clamp((3.6/max(wx,wy)-2.)/3.,0.,1.);float I=max(t,max(n,u));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),I);${o.me?'metalnessFactor*=1.-I;':''}}}`:`${o.me?'if(isOrthographic){metalnessFactor=.10;roughnessFactor=.75;IR=vec4(3.3,3.4,3.45,1.);}':''}{vec2 p=vec2(vOP.x,-vOP.y)*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4);if(vON.z>.7){float y=p.y,t=tick(p.x,1.,.075,px)*step(y,3.6)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(p.x,5.,.080,px)*step(y,5.2)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,.10,px)*step(y,6.8));t*=step(-.2,p.x)*step(p.x,${f(L)}+.2)*step(.35,y);
 float k=floor(p.x/10.+.5),n=step(-.5,k)*step(k,${f(L/10)}+.5)*num(vec2((p.x-10.*k)/${f(H)},(${f(7.6+H)}-y)/${f(H)}),k)*clamp((${f(H)}/px-3.)/3.,0.,1.),u=cm(vec2((p.x+1.2)/3.6,(${f(7.6+H+5.6)}-y)/3.6))*clamp((3.6/px-3.)/3.,0.,1.);float I=max(t,max(n,u));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.022),I);}}`}),MX(mm(L/2),-mm(w/2),t/2));B.done();return B}

/* ================= cronómetro de mano, amarillo, como los del laboratorio ================= */
// 64 × 74 × 18 mm, tumbado, con la pantalla hacia arriba. m: dónde está; el lado de la anilla mira a +z. k: por dónde va el cordón, una cinta negra, en milímetros desde el centro (x, z). Su pantalla es la del motor (CHR)
const CRM_={ama:mat('#d2a03c',.42,0,{grain:.000016,gs:.020,cloud:.20,scr:.30,wear:.25,wcol:'#ecc878',dust:.04,id:'cra'}),ver:mat('#23704f',.16,0,{cloud:.18,scr:.40,dust:.03,id:'crv'}),gri:mat('#4a4c4f',.46,0,{grain:.00002,gs:.02,cloud:.2,scr:.25,id:'crg'}),cor:mat('#1b1b1d',.86,0,{grain:.00006,gs:.004,cloud:.2,dust:.08,id:'crc'})};
function cronoM(m,k){const az0=ayz('cr'),B=new Body(SC),O={B},F=MX(0,0,0,-Math.PI/2),arco=(R,a,b,n,y0=0)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*DEG;return [R*Math.cos(t),y0+R*Math.sin(t),.01]}),G=(q,t,b,s=3,L=.010)=>placaR(q,t,b,[],s,L,40);B.push(m);
 // caja: arriba, tres lados rectos con sus pulsadores; abajo, redonda, con la anilla del cordón
 const con=e=>redon([[10.5-e*.4,34-e,2],[18-e*.6,31.5-e,3],[31-e,15.5-e*.5,3],...arco(32-e,8,-62,13),[12-e*.6,-35+e,3],[-12+e*.6,-35+e,3],...arco(32-e,242,172,13),[-31+e,15.5-e*.5,3],[-18+e*.6,31.5-e,3],[-10.5+e*.4,34-e,2]].reverse(),2,4);
 B.add(G(con(0),.0170,.0042,4),CRM_.ama,mul(MX(0,.0002,0),F));
 // estrías de los lados
 for(const s of[-1,1])for(let i=0;i<5;i++){const a=(-14-9*i)*DEG;B.add(lathe([[0,.0036],[.0013,.0036],[.0013,.0134],[0,.0134]],.0009,12),CRM_.ama,MX(s*mm(31.9*Math.cos(a)),0,-mm(31.9*Math.sin(a))))}
 // pulsadores
 // con mec_viv.js, cada uno se hunde hacia la caja. O.t: 0, marcha y paro; 1, parcial y a cero; 2, modo
 if(typeof TEC==='undefined'){for(const s of[-1,1])B.add(rbox(.0185,.0088,.0062,.0018,.006,3),CRM_.gri,mul(MX(s*.0255,.0088,-.0246,0,-s*.886)));B.add(rbox(.0125,.0060,.0040,.0012,.006,2),CRM_.gri,MX(0,.0092,-.0350))}
 else O.t=[[.0255,-.0246,-.886,.0185,.0088,.0062],[-.0255,-.0246,.886,.0185,.0088,.0062],[0,-.0358,0,.0132,.0074,.0060]].map(([x,z,a,w,h,d],i)=>{const q=TEC.nueva(B.g,V3(Math.sin(a),0,Math.cos(a)).transformDirection(m),i<2?.0021:.0014);ayz(['cr.mar','cr.par','cr.mod'][i]);q.B.push(m);q.B.add(rbox(w,h,d,i<2?.0018:.0012,.006,i<2?3:2),CRM_.gri,MX(x,i<2?.0088:.0098,z,0,a));q.B.pop();q.B.done();for(const c of q.B.casters)c.userData.k='cr'+i;ayz('cr');return q});
 // carátula verde, algo abombada, con la ventana de la pantalla
 const ovalo=[];for(let i=0;i<=16;i++){const a=(196-212*i/16)*DEG;ovalo.push([26.4*Math.cos(a),5.6+16.6*Math.sin(a)*(Math.sin(a)>0?1:.9),.01])}const V=redon(ovalo.concat([[23,-5.6,4],[-23,-5.6,4]]).reverse(),4,4);B.add(G(V,.0011,.0004,2,.008),CRM_.ver,mul(MX(0,.0167,0),F));
 rotulo(B,.0540,.0360,16,(x,w,h)=>{const T=(t,X,Y,s,c='#dfe9e2',q=700)=>{x.fillStyle=c;x.font=q+' '+s+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2+X,h/2-(Y-8))};T('ALARMA',-13,17.0,1.75);T('HORA',-3.6,17.6,1.75);T('PARCIAL',5.2,17.6,1.75);T('PARO',14.0,17.0,1.75);T('MIN',-10.2,-.9,1.75);T('SEG',.8,-.9,1.75);T('1/100 S',11.4,-.9,1.75);T('CRONÓMETRO',0,-3.7,3.0,'#f0f5f1',800);x.fillStyle='#101513';x.fillRect(w/2-18,h/2-8.2,36,14.4)},'crt',mul(MX(0,.01786,-.0080),F));
 rotulo(B,.0600,.0640,14,(x,w,h)=>{const T=(t,X,Y,s,a=0)=>{x.save();x.translate(w/2+X,h/2-Y);x.rotate(a);x.fillStyle='#2a2519';x.font='700 '+s+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,0);x.restore()};T('PARCIAL/A CERO',-19.6,21.6,1.95,-.886);T('MODO',0,27.6,2.4);T('MARCHA/PARO',19.6,21.6,2.1,.886)},'crr',mul(MX(0,.01735,0),F));B.pop();
 // cordón: una cinta que sale por los dos lados de la anilla
 {const n=120,c=new THREE.CatmullRomCurve3(k.map(([x,z],i)=>{const e=Math.min(i,k.length-1-i);return V3(mm(x),e===0?.0070:e===1?.0040:.0011,mm(z)).applyMatrix4(m)}),false,'centripetal'),C=c.getSpacedPoints(n),P=[],N=[],I=[],w=.0030,h=.00062,q=10;for(let i=0;i<=n;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(n,i+1)],d=b.clone().sub(a);d.y=0;d.normalize();const s=V3(d.z,0,-d.x);for(let j=0;j<=q;j++){const t=j/q*2*Math.PI,u=Math.cos(t),v=Math.sin(t),y=Math.max(C[i].y,h+.0001);P.push(C[i].x+s.x*w*u,y+h*v,C[i].z+s.z*w*u);const l=Math.hypot(u/w,v/h);N.push(s.x*u/w/l,v/h/l,s.z*u/w/l)}}for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j,b=a+q+1;I.push(a,a+1,b,b,a+1,b+1)}B.add(geo(P,N,I),CRM_.cor)}B.done();ayz(az0);
 O.d=dispMesh(B.g,.0345,.01232,dispMat(CHR.t),mul(m,MX(0,.01792,-.0072,-Math.PI/2)));for(const q of B.casters)q.userData.k='chr';O.d.userData.k='chr';ayM(O.d,'cr.pan');CHR.set(chrTxt(0));return O}

/* ================= polea de precisión: dos chapas negras y, entre ellas, la rueda ================= */
// Origen: el eje de la rueda, que es z. El hilo llega según x por arriba y baja en x = PO.r; la varilla que la sostiene es vertical, en x = −PO.v
const PO={r:.0284,v:.0437,y:-.0430};
function poleaP(par){const az0=ayz('pol'),g=new THREE.Group(),w=new THREE.Group();par.add(g);g.add(w);const B=new Body(g),W=new Body(w),P=redon([[-57.6,-43,3],[12,-43,3],[30.3,-25,3],[30.3,10,3],[14,32,3],[-18,32,3],[-57.6,-5,3]]),ag=[85,165,-7,-76],H=()=>ag.map(a=>hoyo(14.2*Math.cos(a*DEG),14.2*Math.sin(a*DEG),4.6)),G=placaR(P,.0026,.0005,[...H(),hoyo(-19.7,24,2.0),hoyo(20.5,-25.5,2.0)],1,.020);
 for(const s of[-1,1])B.add(G,MQ.nav,Mm(0,0,s>0?5.2:-7.8));
 for(const [x,y] of[[-19.7,24],[20.5,-25.5],[-50,-14]]){B.add(cyl(.0034,-.0053,.0053,.0002,20),M.pla,mul(Mm(x,y,0),AZ));if(x>-40)for(const s of[-1,1])B.add(ring(.0014,.0032,.0076,.0085,.0003,26),M.nik,mul(Mm(x,y,0,0,s>0?0:Math.PI),AZ)).add(cyl(.0015,.0070,.0078,.0001,16),M.blk2,mul(Mm(x,y,0,0,s>0?0:Math.PI),AZ));else for(const s of[-1,1])tornM(B,mul(Mm(x,y,0,0,s>0?0:Math.PI),AZ,Mm(0,7.7,0)),.0026,'ran',M.nik,.4*s)}
 B.add(rbox(.0200,.0320,.0104,.0010,.01),M.pla,Mm(-43.7,-26.4,0)); // taco en el que entra la varilla
 B.add(cyl(.0016,-.0080,.0080,.0003,16),M.ste,AZ);for(const s of[-1,1])tornM(B,mul(Mm(0,0,0,0,s>0?0:Math.PI),AZ,Mm(0,7.7,0)),.0032,'cruz',M.nik,.7);
 // cáncamo de abajo, para colgarla, roscado en un taco entre las dos placas
 B.add(rbox(.0130,.0070,.0104,.0008,.01),M.pla,Mm(5,-38.8,0)).add(cyl(.0030,-.0465,-.0425,.0005,6),M.nik,Mm(5,0,0)).add(cyl(.0018,-.0530,-.0400,.0003,16),M.nik,Mm(5,0,0)).add(new THREE.TorusGeometry(.0058,.0015,10,34),M.nik,Mm(5,-59.8,0,0,Math.PI/2));
 rotulo(B,.0420,.0170,12,(x,q,h)=>{x.fillStyle='#e2e0dc';x.textAlign='left';x.textBaseline='alphabetic';x.font='500 2.3px '+FONT;x.fillText('Carga máxima del eje',.5,3);x.fillText('0,2 N',.5,6.2);x.font='700 2.9px '+FONT;x.fillText('POLEA DE PRECISIÓN',.5,12)},'pol',Mm(-34,-32,7.92));B.done();
 // la rueda: disco con cuatro taladros y llanta con garganta
 const rq=mat('#c9cccd',.30,.85,{cloud:.25,scr:.35,id:'rup'});ayz('pol.rue');W.add(placaR(circ(27.2,72),.0022,.0004,[0,1,2,3].map(i=>hoyo(14.6*Math.cos(i*Math.PI/2),14.6*Math.sin(i*Math.PI/2),5.6)),2,.014).translate(0,0,-.0011),rq).add(lathe([[.0262,-.0024],[.0297,-.0024],[.0297,-.0016],[.0282,-.0004],[.0282,.0004],[.0297,.0016],[.0297,.0024],[.0262,.0024]],.0003,90,{cl:true}),rq,AZ).add(cyl(.0052,-.0034,.0034,.0006,28),M.nik,AZ);W.done();ayz(az0);
 return {g,w,B,W,set(s){w.rotation.z=-s/PO.r}}}
/* ================= portapesas de 1 g y pesas ranuradas de 1 g ================= */
// Origen: donde se ata el hilo. set(n): cuántas pesas lleva
const PSH=.0400,PSG=.00118,G_PSA=placaR((()=>{const p=[[-9,-9.4],[9,-9.4],[9,7.4]];for(let i=1;i<=5;i++){const t=i/5;p.push([9-7.4*t,7.4+3.4*Math.sin(t*Math.PI/2)])}p.push([1.6,1.9]);for(let i=0;i<=14;i++){const a=(50-i/14*280)*DEG;p.push([2.4*Math.cos(a),2.4*Math.sin(a)-.2])}p.push([-1.6,1.9]);for(let i=5;i>=0;i--){const t=i/5;p.push([-(9-7.4*t),7.4+3.4*Math.sin(t*Math.PI/2)])}return p})(),PSG,.00015,[],1,.008,30);
function pesas(par,n=9){const az0=ayz('pes'),g=new THREE.Group();par.add(g);const B=new Body(g),P=[],al=mat('#b9bcbe',.33,.90,{brush:2,scr:.55,cloud:.35,dust:.04,id:'psa'}),y0=-PSH;B.add(cyl(.0076,y0,y0+.0009,.0003,40),M.aluv).add(cyl(.0011,y0-.0014,-.0050,.0002,18),M.nik).add(cyl(.0024,y0-.0022,y0,.0004,18),M.nik).add(new THREE.TorusGeometry(.0024,.0007,10,28),M.nik,Mm(0,-2.6,0));B.done();
 const an=[.3,2.5,-1.2,1.6,3.9,.2,-2.2,2.9,1.1];for(let i=0;i<n;i++){const q=new Body(g);q.add(G_PSA,al,MX(0,y0+.00095+i*(PSG+.00006),0,-Math.PI/2,an[i%9]));q.done();P.push(q)}ayz(az0);return {g,B,P,n,set(q){P.forEach((b,i)=>b.g.visible=i<q)}}}

/* ================= sujetador con disparador de cable ================= */
// Caja de aluminio con un pasador que asoma por arriba y un cable de disparo por abajo. Origen: el centro de la caja; ancho, 62 mm; la varilla que la sostiene pasa por x = DS.v. pin: cuánto asoma el pasador sobre la caja
const DS={w:62,h:42,d:25,v:16,x:-3,pin:31};
function disparador(par){const az0=ayz('dis'),g=new THREE.Group(),p=new THREE.Group();par.add(g);g.add(p);const B=new Body(g),P=new Body(p);B.add(rbox(mm(DS.w),mm(DS.h),mm(DS.d),.0009,.011,2),MQ.aca);
 for(const s of[-1,1])for(const x of[-26,26])tornM(B,mul(Mm(x,-15,s*DS.d/2,0,s>0?0:Math.PI),AZ,Mm(0,-.3,0)),.0019,'cruz',M.nik,x*.1);
 B.add(lathe([[0,0],[.0058,0],[.0058,.0028],[.0042,.0034],[.0042,.0062],[.0056,.0068],[.0056,.0100],[.0036,.0108],[.0021,.0108]],.0004,60,{mod:KN(24,.05),r0:.0050}),M.nik,Mm(DS.x,DS.h/2,0));
 ayz('dis.bor');for(const [s,c] of[[-1,'blu'],[1,'red']])sockAt(B,Mm(s*DS.w/2,-4,0,0,s*Math.PI/2),M[c]);ayz('dis');
 // por abajo: racor del cable de disparo y prisionero de la varilla
 B.add(cyl(.0034,-.0045,.0004,.0005,24),M.nik,Mm(DS.x,-DS.h/2,0)).add(cyl(.0024,-.0150,-.0040,.0004,20),M.nik,Mm(DS.x,-DS.h/2,0)).add(ring(.0051,.0072,-.0012,.0002,.0003,30),M.nik,Mm(DS.v,-DS.h/2,0));
 B.add(cyl(.0019,-.0010,.0002,.0002,6),M.blk2,mul(Mm(DS.v,8,DS.d/2),AZ));B.done();
 ayz('dis.pin');P.add(lathe([[0,-.0080],[.0019,-.0080],[.0019,mm(DS.pin)-.0006],[.0012,mm(DS.pin)],[0,mm(DS.pin)]],.0003,22),MP.cro,Mm(DS.x,DS.h/2,0));P.done();ayz(az0);return {g,p,B,P}}
// extremo del cable de disparo: contera moleteada y émbolo con su botón. m: el eje y va del cable al botón. Devuelve el grupo del émbolo, que entra al apretarlo
function emboloP(B,par,m){const az0=ayz('dis.emb');B.add(cyl(.0024,-.0040,.0065,.0004,20),M.nik,m).add(lathe([[0,.0060],[.0062,.0060],[.0062,.0100],[.0044,.0112],[.0030,.0150],[0,.0150]],.0005,60,{mod:KN(26,.05),r0:.0056}),M.nik,m).add(ring(.0040,.0066,.0072,.0086,.0003,34),M.pla,m);const g=new THREE.Group();g.applyMatrix4(m);par.add(g);const P=new Body(g);P.add(cyl(.0011,.0100,.0300,.0002,14),M.nik).add(lathe([[0,.0296],[.0046,.0296],[.0050,.0306],[.0044,.0320],[0,.0326]],.0004,28),M.nik);P.done();ayz(az0);return {g,P}}

/* ================= nuez de fundición esmaltada, con dos mordazas y dos tornillos de palomilla ================= */
// Origen: el eje de la varilla de la primera mordaza, que es y. La segunda sujeta otra varilla a NZO de la primera, según +x: cruzada, según z y a NZB del centro de la nuez, o paralela (o.par), según y y a NZB del centro según z. r: radio de la segunda varilla; a, b: giro de cada palomilla
const NZO=.0280,NZB=-.0062,G_PLC=placaR(redon([[-9,0],[9,0],[9,13],[-9,13]],1.8,3),.0052,.0010,[],2,.010).translate(0,0,-.0026),
 G_NZ=[placaR(redon([[-17,-17],[12.7,-17],[12.7,17],[-17,17]],2.6,4),.0300,.0015,[hueco(redon([[-8.6,0],[0,10.6],[8.6,0],[0,-10.6]],1.6,3))],2,.0085).translate(0,0,-.0150),placaR(redon([[13,-17,1.6],[42,-17,2.4],[42,-11.2,1.6],[17.6,-11.2,2],[17.6,11.2,2],[42,11.2,1.6],[42,17,2.4],[13,17,1.6]],2,4),.0300,.0013,[],2,.0085).translate(0,0,-.0150)];
// palomilla cuadrada con su cuello. El eje y de m sale hacia fuera; origen, en la cara de la pieza
const palaC=(B,m,a=0)=>B.add(cyl(.0030,-.0010,.0030,.0003,18,{cell:.001}),M.nik,m).add(lathe([[0,.0014],[.0052,.0014],[.0052,.0068],[.0046,.0096],[0,.0096]],.0007,28),MQ.gri,m).add(G_PLC,MQ.gri,mul(m,MX(0,.0078,0,0,a)));
function nuezP(B,m,mt,o={}){B.push(m);B.add(G_NZ[0],mt);palaC(B,Mm(-17,0,0,0,0,Math.PI/2),o.a??.5);for(const s of[-1,1])B.add(ring(.0062,.0080,-.0004,.0004,.0002,26),mt,Mm(0,s*17,0));const R=o.par?MX(0,0,0,-Math.PI/2):MX();B.push(R);B.add(G_NZ[1],mt).add(cyl(.0030,NZB+(o.r||.005),.0170,.0003,18,{cell:.001}),M.nik,Mm(28,0,0));palaC(B,Mm(28,17,0),o.b??.9);B.pop();B.pop();return B}

/* ================= manguera acanalada ================= */
// Las filas de vértices siguen la espiral: el nervio sale limpio con pocos triángulos. p: puntos; R, radio del valle; dr, lo que sobresale el nervio; q: paso
function manguera(p,R,dr=.0012,q=.0085,m=22,c0){const c=c0||new Path3(p),L=c.getLength(),n=Math.floor(L/q)-1,F=[[0,0],[.30,0],[.42,1],[.60,1],[.72,0]],P=[],N=[],I=[],U=[],K=600,C=c.getSpacedPoints(K),T=C.map((_,i)=>C[Math.min(K,i+1)].clone().sub(C[Math.max(0,i-1)]).normalize()),A=[];{let a=V3(0,1,0);if(Math.abs(T[0].y)>.9)a=V3(1,0,0);a.addScaledVector(T[0],-a.dot(T[0])).normalize();for(let i=0;i<=K;i++){a=a.clone().addScaledVector(T[i],-a.dot(T[i])).normalize();A.push(a)}}
 const at=s=>{const u=Math.max(0,Math.min(.99999,s/L))*K,i=Math.floor(u),f=u-i;return [C[i].clone().lerp(C[i+1],f),T[i].clone().lerp(T[i+1],f).normalize(),A[i].clone().lerp(A[i+1],f).normalize()]};
 const rows=[];for(let i=0;i<n;i++)for(const [f,h] of F)rows.push([(i+f)*q,h]);rows.push([n*q,0]);rows.forEach(([s0,h],i)=>{for(let j=0;j<=m;j++){const v=j/m*2*Math.PI,[o,t,a]=at(s0+q*j/m),b=t.clone().cross(a),d=a.clone().multiplyScalar(Math.cos(v)).addScaledVector(b,Math.sin(v)),r=R+dr*h,h0=rows[Math.max(0,i-1)],h1=rows[Math.min(rows.length-1,i+1)],sl=(h1[1]-h0[1])*dr/Math.max(1e-6,h1[0]-h0[0]);o.addScaledVector(d,r);const nn=d.clone().addScaledVector(t,-sl*.8).normalize();P.push(o.x,o.y,o.z);N.push(nn.x,nn.y,nn.z);U.push(j/m,h)}});
 const w=m+1;for(let i=0;i<rows.length-1;i++)for(let j=0;j<m;j++){const a=i*w+j,b=a+1,d=a+w,e=d+1;I.push(a,b,d,b,e,d)}return geo(P,N,I,U)}

/* ================= cable que cambia de forma ================= */
// Siempre con los mismos vértices, para que la luz calculada en ellos siga valiendo. pon(p): nuevos puntos por los que pasa
// trazado de un cable por los puntos p, sin dobleces más cerrados de lo que permite su grosor y apoyado en la mesa: lo mismo que relaja(), con los números en filas seguidas, para poder rehacerlo en cada fotograma. o.cajas: lo que hay en medio, [x0, x1, y1, z0, z1] desde la mesa hasta y1; el cable pasa por encima o lo rodea. Devuelve n + 1 puntos a distancias iguales
const traza=(()=>{let A=new Float64Array(0),B=A,W=A,O=A;const pide=m=>{if(W.length<m){A=new Float64Array(3*m);B=new Float64Array(3*m);W=new Float64Array(m)}};
 // reparte m + 1 puntos a distancias iguales a lo largo de los k puntos de P
 const reparte=(P,k,m,Q)=>{let L=0;for(let i=1;i<k;i++)L+=Math.hypot(P[3*i]-P[3*i-3],P[3*i+1]-P[3*i-2],P[3*i+2]-P[3*i-1]);let j=1,a=0,l=Math.hypot(P[3]-P[0],P[4]-P[1],P[5]-P[2]);for(let i=0;i<=m;i++){const s=L*i/m;while(j<k-1&&a+l<s){a+=l;j++;l=Math.hypot(P[3*j]-P[3*j-3],P[3*j+1]-P[3*j-2],P[3*j+2]-P[3*j-1])}const u=l>0?Math.min(1,(s-a)/l):0,e=3*j-3;for(let c=0;c<3;c++)Q[3*i+c]=P[e+c]+(P[e+3+c]-P[e+c])*u}return L};
 return (p,r,n,o={})=>{const c=o.recto?new Path3(p):new PathM(p,r+.0001),k=Math.max(120,14*(p.length-1))+1;if(O.length<3*k)O=new Float64Array(3*k);const v=V3();let L=0;for(let i=0;i<k;i++){c.getPoint(i/(k-1),v);O[3*i]=v.x;O[3*i+1]=v.y;O[3*i+2]=v.z;if(i)L+=Math.hypot(O[3*i]-O[3*i-3],O[3*i+1]-O[3*i-2],O[3*i+2]-O[3*i-1])}const R=new Float64Array(3*(n+1));if(o.recto){reparte(O,k,n,R);return R}
  const m=Math.min(420,Math.max(24,Math.round(L/.0030))),M=m+1;pide(M);reparte(O,k,m,A);const K=Math.round(2*Math.pow((o.s??(.0045+r*2.6))/(L/m),2)),e=r+.0003,E=SCN.edge,zt=(E?E.z:TBL.z1)+.0012,x0=TBL.x0-e,x1=TBL.x1+e,z0=TBL.z0-.0012-e,z1=zt+e;for(let i=0;i<M;i++)W[i]=.5*sst(.004,.030,Math.min(i,m-i)*L/m);
  for(let q=0;q<K;q++){B.set(A.subarray(0,3*M));for(let i=1;i<m;i++){const t=W[i],a=3*i;if(!(t>0))continue;let x=B[a]+((B[a-3]+B[a+3])/2-B[a])*t,y=B[a+1]+((B[a-2]+B[a+4])/2-B[a+1])*t,z=B[a+2]+((B[a-1]+B[a+5])/2-B[a+2])*t;
    if(y<e&&y>=-.028){const f=z-z0,g=z1-z,h=x-x0,l=x1-x,d=Math.min(f,g,h,l);if(d>0){if(e-y<=d)y=e;else if(d===f)z-=f;else if(d===g)z+=g;else if(d===h)x-=h;else x+=l}}if(o.cajas)for(const b of o.cajas){const f=x-b[0]+e,g=b[1]+e-x,h=b[2]+e-y,l=z-b[3]+e,s=b[4]+e-z,d=Math.min(f,g,h,l,s);if(d>0){if(d===h)y+=h;else if(d===l)z-=l;else if(d===s)z+=s;else if(d===f)x-=f;else x+=g}}A[a]=x;A[a+1]=y;A[a+2]=z}}
  reparte(A,M,n,R);return R}})();
class CabV{constructor(mt,r,n=130,k=8){this.r=r;this.n=n;this.k=k;this.B=new Body(SC);const G=new THREE.TubeGeometry(new THREE.LineCurve3(V3(0,0,0),V3(.1,0,0)),n,r,k,false);
  // de lejos: uno de cada a anillos y uno de cada b puntos de cada anillo
  G.userData.lo=[[2,1],[3,2],[4,2],[5,2]].map(([a,b])=>{const A=[],J=[],O=[];for(let i=0;i<n;i+=a)A.push(i);A.push(n);for(let j=0;j<k;j+=b)J.push(j);J.push(k);for(let i=1;i<A.length;i++)for(let j=1;j<J.length;j++){const q=(u,v)=>u*(k+1)+v,x=q(A[i-1],J[j-1]),y=q(A[i],J[j-1]),z=q(A[i],J[j]),w=q(A[i-1],J[j]);O.push(x,y,w,y,z,w)}return new Uint32Array(O)});
  this.B.add(G,mt).done();this.m=this.B.casters[0]||this.B.g.children[0];this.m.userData.cab=k+1;this.cs=Array.from({length:k+1},(_,j)=>[Math.sin(j/k*2*Math.PI),-Math.cos(j/k*2*Math.PI)])}
 pon(p,o={}){const n=this.n,k=this.k,r=this.r,C=this.C=traza(p,r,n,o),g=this.m.geometry,P=g.attributes.position.array,N=g.attributes.normal.array;let ax=0,ay=0,az=0,e=0;
  for(let i=0;i<=n;i++){const a=3*Math.max(0,i-1),b=3*Math.min(n,i+1);let tx=C[b]-C[a],ty=C[b+1]-C[a+1],tz=C[b+2]-C[a+2],l=1/(Math.hypot(tx,ty,tz)||1);tx*=l;ty*=l;tz*=l;if(!i){if(Math.abs(ty)>.9)ax=1;else ay=1}const d=ax*tx+ay*ty+az*tz;ax-=d*tx;ay-=d*ty;az-=d*tz;l=1/(Math.hypot(ax,ay,az)||1);ax*=l;ay*=l;az*=l;const bx=ty*az-tz*ay,by=tz*ax-tx*az,bz=tx*ay-ty*ax;
   for(let j=0;j<=k;j++){const [s,w]=this.cs[j],x=w*ax+s*bx,y=w*ay+s*by,z=w*az+s*bz;N[e]=x;P[e++]=C[3*i]+r*x;N[e]=y;P[e++]=C[3*i+1]+r*y;N[e]=z;P[e++]=C[3*i+2]+r*z}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;g.boundingBox=g.boundingSphere=null;{const S=[],q=Math.ceil(n/8);for(let i=0;i<n;i+=q){const a=3*i,b=3*Math.min(n,i+q);S.push((C[a]+C[b])/2,(C[a+1]+C[b+1])/2,(C[a+2]+C[b+2])/2,Math.hypot(C[a]-C[b],C[a+1]-C[b+1],C[a+2]-C[b+2])/2+r)}g.userData.sp=S}
  // la luz y la sombra van con la forma nueva
  const B=this.B;B.L.N.set(N);B.L.box=null;B.deforma(this.m);if(B.D)B.D.r.geometry.attributes.normal.needsUpdate=true;return this}}
// los puntos de un segundo cable que va pegado al primero, a una distancia g a su derecha
const paralelo=(P,g)=>{const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z);return l>1.2*Math.abs(b[1]-a[1])&&l>1e-6?[-z/l,x/l]:null});/* donde cuelga, el lado del primer tramo tendido que venga después */let u=null;for(let i=N.length-1;i>=0;i--)if(N[i])u=N[i];else if(u)N[i]=u;for(let i=1;i<N.length;i++)N[i]=N[i]||N[i-1];return P.map((p,i)=>[p[0]+N[i][0]*g,p[1],p[2]+N[i][1]*g])};
/* ----- los cables de alimentación de una puerta: los dos hilos cortos, el conector que cuelga y el cable hasta el adaptador ----- */
// f: el material de cada cable a partir del suyo (cabM, de mec_som.js, si su sombra va aparte). pon(M, c, d, p): M, matriz de la puerta; c, dónde empieza el conector; d, hacia dónde apunta; p: puntos del cable desde el conector hasta el adaptador
class Alim{constructor(n=140,f=m=>m){this.r=new CabV(f(M.red),.0011,54,6);this.k=new CabV(f(M.gom),.0011,54,6);this.c=new CabV(f(ME_N),.0019,n,8);this.g=new THREE.Group();SC.add(this.g);const b=this.b=new Body(this.g);conec(b);b.done()}
 pon(M,c,d,p,s=.012){const D=d.clone().normalize(),q=(h,z)=>V3(0,0,z).applyMatrix4(mul(M,pfSock(h))),a=q(PFS.mas,CLR-.002),b=q(PFS.men,CLR-.002),a1=q(PFS.mas,CLR+.012),b1=q(PFS.men,CLR+.012),n=a.clone().sub(b).addScaledVector(D,-a.clone().sub(b).dot(D)).normalize(),A=v=>[v.x,v.y,v.z],C=V3(...c);
  this.g.position.copy(C);this.g.quaternion.setFromUnitVectors(V3(0,1,0),D);this.g.updateMatrixWorld(true);
  for(const [w,x,x1,e] of[[this.r,a,a1,1],[this.k,b,b1,-1]])w.pon([A(x),A(x1),A(C.clone().addScaledVector(D,-.022).addScaledVector(n,e*.0030)),A(C.clone().addScaledVector(D,-.006).addScaledVector(n,e*.0014)),A(C.clone().addScaledVector(D,.002).addScaledVector(n,e*.0013))],{s:.006});
  this.c.pon([A(C.clone().addScaledVector(D,CNL-.004)),A(C.clone().addScaledVector(D,CNL+.014)),...p],{s});return this}
 get todo(){return [this.r.B,this.k.B,this.c.B,this.g]}}
// hilo fino: cuando de lejos mediría menos de un píxel se dibuja de un píxel y más transparente, para que no se vea a trozos. o.r: su radio
function hiloM(o={}){const r=o.r||.00028,m=new THREE.MeshStandardMaterial({color:lin(o.c||'#3b3d3f'),roughness:o.ro??.55,metalness:o.me||0,envMapIntensity:.9,transparent:true}),u={uPxH:{value:.001}};m.onBeforeCompile=s=>{s.uniforms.uPxH=u.uPxH;
  s.vertexShader='uniform float uPxH;varying float vAl;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);{float R='+r.toFixed(6)+',q=projectionMatrix[3][3]>.5?R:max(R,uPxH*-mvPosition.z);vAl=min(1.,R/q*1.15);mvPosition.xyz+=normalize(normalMatrix*normal)*(q-R);}gl_Position=projectionMatrix*mvPosition;');
  s.fragmentShader='varying float vAl;\n'+s.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor.a*=vAl;')};m.onBeforeRender=()=>{};HILOS.push(u);return m}
const HILOS=[];HILOS.pon=()=>{const v=.62*2*Math.tan(CAM.fov*Math.PI/360)/Math.max(1,box.clientHeight*R3.getPixelRatio());for(const u of HILOS)u.uPxH.value=v};
// tramo recto de hilo entre dos puntos. L.pon(a, b)
function hiloL(par,m,r=.00028){const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,8,1,true).translate(0,.5,0),m),u=V3(0,1,0);par.add(q);return {m:q,pon(a,b){const d=b.clone().sub(a),l=d.length();q.position.copy(a);q.scale.set(1,Math.max(l,1e-6),1);q.quaternion.setFromUnitVectors(u,d.multiplyScalar(1/(l||1)))}}}
