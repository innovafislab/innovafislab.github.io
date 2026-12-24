/* ================= alta tensión del laboratorio: fuente de 0 a 10 kV, brazos aislados, nueces, tubos espectrales y regla con cursores (prácticas de Cuántica) ================= */
// Medidos en las fotos del laboratorio (octubre de 2026 y marzo de 2023). Usa cua_aparatos.js, cua_banco.js y cua_vid.js
CU.por=mat('#c6bfae',.19,0,{cloud:.18,scr:.10,id:'por'});                                                     // cerámica vidriada de los aisladores
CU.gra=mat('#3a424d',.46,0,{grain:.000016,gs:.020,cloud:.2,scr:.2,id:'gra'});                                 // plástico gris azulado de los tornillos moleteados
CU.fnd=mat('#19181b',.58,0,{grain:.000016,gs:.018,cloud:.22,scr:.26,wear:.25,wcol:'#57565a',id:'fnd'});       // funda negra del tubo
CU.cur=mat('#ab3425',.36,0,{grain:.000006,gs:.020,cloud:.14,scr:.24,id:'cur'});                               // plástico rojo de los cursores
CU.cha=mat('#b9bab6',.33,.88,{cloud:.30,scr:.40,brush:2,id:'cha'});                                           // pletina de acero de los brazos
// dobla una chapa hecha con cuExt (x, lo largo; y, el alto; z, el grueso) y la cierra en un tubo de radio interior ri. R: radio en el que se mide lo largo. El punto x = 0 queda mirando a +z
const cuCurva=(g,ri,R)=>{const f=q=>{const P=q.attributes.position.array,N=q.attributes.normal.array;for(let i=0;i<P.length;i+=3){const t=P[i]/R,s=Math.sin(t),c=Math.cos(t),r=ri+P[i+2],a=N[i],b=N[i+2];P[i]=r*s;P[i+2]=r*c;N[i]=a*c+b*s;N[i+2]=-a*s+b*c}return q};f(g);if(g.lo)f(g.lo);return g};
/* ----- nuez doble: una boca abraza la varilla vertical (en el origen, de 10 mm), que el tornillo aprieta contra una muesca en V, y la otra, una barra a lo largo de x que pasa por delante, a la distancia zb ----- */
// hb, hd: medio alto y medio fondo de la barra; s: hacia qué lado sale el tornillo de la varilla. Para llevar la barra por detrás, se gira entera media vuelta
function nuezBR(B,hb,hd,s=-1){const N=CU.nuz,b=(x0,x1,y0,y1,z0,z1,r=.0016)=>B.add(rbox(x1-x0,y1-y0,z1-z0,r,.014),N,MX((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)),zb=.0202+hd,z1=zb+hd,
  pal=m=>B.add(rbox(.0190,.0210,.0048,.0016,.012),CU.tor,mul(m,MX(-.0085,0,0,.35))).add(cyl(.0074,-.0020,.0036,.0010,24),CU.tor,mul(m,MX(0,0,0,0,0,-Math.PI/2)));
 // boca de la varilla, abierta hacia atrás
 B.push(MX(0,0,0,0,0,0));const X=(a,c)=>s<0?[a,c]:[-c,-a],q=(a,c,...r)=>b(...X(a,c),...r),v=[[3.2,-14.2],[19,-14.2],[19,17],[3.2,17],[3.2,3.87],[7.07,0],[3.2,-3.87]];B.add(cuExt(s<0?v:v.map(([x,y])=>[-x,y]).reverse(),.0300,.0012,2,[],.014,30),N,mul(MX(0,-.0150,0),MX(0,0,0,-Math.PI/2)));q(-.0340,-.0250,-.0150,.0150,-.0170,.0142);q(-.0340,.0190,-.0150,.0150,.0062,.0142);
 {const m=s<0?MX(0,0,0):MX(0,0,0,0,Math.PI);B.add(G_ROS(.0440,.0060),CU.tor,mul(m,MX(-.0050,0,-.0004),MX(0,0,0,0,0,Math.PI/2)));pal(mul(m,MX(-.0510,0,-.0004)))}B.pop();
 // boca de la barra: mordaza de arriba, con su muesca, lomo, placa de abajo y tornillo que aprieta desde abajo
 B.add(cuExt([[-27,hb*1000+15.5],[-27,-2.2],[-11,-2.2],[-7,2.4],[7,2.4],[11,-2.2],[27,-2.2],[27,hb*1000+15.5]],.0068,.0014,2,[],.014),N,MX(0,0,z1+.0004));b(-.0270,.0270,hb+.0002,hb+.0155,.0140,z1+.0060);b(-.0270,.0270,-.0400,hb+.0155,.0140,.0200);b(-.0245,.0245,-.0400,-.0275,.0140,z1+.0070);
 B.add(G_ROS(.0600-hb,.0062),CU.tor,mul(MX(0,-hb-.0004,zb),MX(0,0,0,Math.PI)));pal(mul(MX(0,-.0610,zb,0,.6),MX(0,0,0,0,0,Math.PI/2)));return B}
/* ----- brazo aislado: pletina de acero doblada, tornillo moleteado, portaclavijas de níquel con sus taladros, aislador de cerámica y vástago ----- */
// Eje del vástago, a lo largo de x en y = 0, z = 0; el tubo cuelga del extremo de la pletina, en x = 0. La cara de arriba de la pletina queda a 31,5 mm por encima del eje. xe: hasta dónde llega el vástago
const AIP=.0315,AIT=.0020,AIC=[.0976,.0564],AIH=[26,36,46],G_AIC=(()=>{const R=8.2,w=Math.PI*R,h=[],c=(x,y,r)=>h.push(cuCir(r,r>3?22:14,x,y).reverse());for(let k=0;k<4;k++){const x=-w+w*(2*k+1)/4;for(const y of AIH)c(x,y,2.1);if(k%2)c(x,16.5,3.9)}
  return cuCurva(cuExt([[-w,0],[w,0],[w,56.4],[-w,56.4]],.0024,.0004,1,h,.0034,36),.0058,.0082)})(),
 G_AIS=(()=>{const p=[[.0060,0],[.0136,0]];for(let i=0;i<7;i++){const y=5.4+11.8*i;for(let k=0;k<=8;k++){const t=k/8*Math.PI;p.push([mm(14.6+6.9*Math.pow(Math.sin(t),.72)),mm(y-4.9*Math.cos(t))])}}p.push([.0136,.0818],[.0060,.0818]);return lathe(p,.0009,52,{cell:.005})})();
function brazoIN(B,xe){const EX=MX(0,0,0,0,0,-Math.PI/2),w=10; // EX: lo que gira alrededor de y pasa a girar alrededor de x
 // pletina: el extremo redondo, la parte plana y el doblez con la pata que baja
 const o=[[88,-w],[88,w]];for(let i=0;i<=14;i++){const t=Math.PI/2+Math.PI*i/14;o.push([-3.4+w*Math.cos(t),w*Math.sin(t)])}B.add(cuExt(o,AIT,.0003,1,[cuCir(1.5,14).reverse()],.012,36),CU.cha,mul(MX(0,AIP-AIT,0),MX(0,0,0,-Math.PI/2)));
 const L=[[88,31.5],[88,29.5],[92.6,29.5]];for(let i=1;i<=6;i++){const t=Math.PI/2-Math.PI/2*i/6;L.push([92.6+3*Math.cos(t),26.5+3*Math.sin(t)])}L.push([95.6,-17.4],[97.6,-17.4]);for(let i=0;i<=7;i++){const t=Math.PI/2*i/7;L.push([92.6+5*Math.cos(t),26.5+5*Math.sin(t)])}B.add(cuExt(L.reverse(),.0200,.0003,1,[],.012,36),CU.cha,MX(0,0,-.0100));
 // tornillo moleteado y su tope
 B.push(EX);B.add(lathe([[0,.0816],[.0084,.0816],[.0092,.0826],[.0092,.0898],[.0084,.0908],[0,.0908]],.0007,78,{mod:KN(26,.05),r0:.0080,cell:.02}),CU.gra).add(cyl(.0050,.0900,.0958,.0005,24),CU.neg);
 // portaclavijas
 B.push(MX(0,AIC[0],0,0,Math.PI/4));B.add(G_AIC,M.nik);B.pop();B.add(lathe([[0,.0980],[.0060,.0980],[.0060,.1000],[0,.1000]],.0003,28),M.nik);
 B.push(MX(0,.1512,0));B.add(G_AIS,CU.por);B.pop();B.add(cyl(.0060,.2325,xe,.0006,30),M.nik);B.pop();return B}
/* ----- fuente de alta tensión de 0 a 10 kV de continua: la misma caja grande que las demás ----- */
// Posiciones en mm desde el centro del borde de abajo del frente, medidas en la foto. Los tres bornes van dentro de casquillos aislantes: entre los de fuera, de 0 a 10 kV; entre cada uno y el del centro, de 0 a 5. P: el conmutador de la pantalla
const AT={W:.230,H:.168,D:.236,Y:.0120,K:[-56,63.5],P:[34,130],S:[68,[100.5,65.5,30]],D7:[-55.75,129.75]},atM=MX(0,AT.Y,0),atX=(x,y,z=0)=>mul(atM,MX(mm(x),mm(y),CUZ+z)),ATA=v=>-150+30*v;
const G_ATC=lathe([[.0074,.0002],[.0122,.0002],[.0122,.0192],[.0108,.0210],[.0074,.0210]],.0010,44,{cl:true,cell:.008});
function altaIN(par,id='at'){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,H,D}=AT,O={g,B,M:atM,sk:i=>atX(AT.S[0],AT.S[1][i])};B.push(atM);cajaIN(B,W,H,D);espaldaIN(B,W,H,D,-.066,.042,['Fuente de alta tensión','230 V ~  50/60 Hz','Fusible  T 0,5 A','0…10 kV ⎓  2 mA'],'e'+id);
 for(const s of[-1,1])for(const z of[-.0230,-D+.0250])B.add(lathe([[0,-AT.Y+.0002],[.0095,-AT.Y+.0002],[.0110,-AT.Y+.0020],[.0110,.0010],[0,.0010]],.0010,30),M.gom,MX(s*(W/2-.0240),0,z));
 for(const y of AT.S[1]){const m=mul(MX(mm(AT.S[0]),mm(y),CUZ),AZ);B.add(G_ATC,CU.neg,m).add(discoIN(.0076,.0030,24),M.blk2,m)}
 {const m=mul(MX(-.0005,.0295,CUZ),AZ);B.add(ring(.0044,.0070,-.0004,.0014,.0004,34),M.yel,m).add(ring(.0021,.0036,-.0004,.0006,.0002,22),M.gre,m).add(cyl(.0046,-.0006,.00012,.0001,24),M.blk2,m)}
 // ventana de la pantalla: una placa negra de esquinas redondas y, encima, su cristal
 {const [x,y]=AT.D7;B.add(cuExt(cuRR(-38.6,-16.2,38.6,16.2,2.2,4),.0010,.0003,2,[],.03),CU.neg,MX(mm(x),mm(y),CUZ-.0002))}
 cuRot(B,.216,.154,8,(x,w,h)=>{const T='#22262b',X=v=>w/2+v,Y=v=>h-(v-7),t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=T;cuT(x,s,X(a),Y(b),z,al,q)},L=(p,g=.55)=>{x.lineWidth=g;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()},dot=(a,b,r=1.25)=>{x.fillStyle=T;x.beginPath();x.arc(X(a),Y(b),r,0,7);x.fill()};x.strokeStyle=T;x.lineJoin='miter';
  t('Fuente de alta tensión   0…10 kV ⎓',-95,150.6,5.2,'left',600);t('kV',1.5,121,24,'center',500);
  // rayo y triángulo de aviso
  x.fillStyle=T;x.beginPath();[[3.6,10.6],[-3.6,-1.2],[-.5,-1.2],[-1.6,-7.4],[-3.2,-6.8],[-.6,-11.2],[2.6,-7.6],[.9,-7.6],[3.2,1.4],[-.2,1.4],[5.4,10.6]].forEach(([a,b],i)=>i?x.lineTo(X(67+a),Y(130+b)):x.moveTo(X(67+a),Y(130+b)));x.closePath();x.fill();
  x.lineWidth=1;x.lineJoin='round';x.beginPath();x.moveTo(X(-84.5),Y(38));x.lineTo(X(-73),Y(18.6));x.lineTo(X(-96),Y(18.6));x.closePath();x.stroke();x.lineJoin='miter';L([[-84.5,32],[-84.5,25.4]],1.3);dot(-84.5,22.2,.95);for(const a of[-36,0,36])dot(AT.P[0]+14*Math.sin(a*DEG),AT.P[1]+14*Math.cos(a*DEG),.95);
  // arco del mando, cada vez más grueso
  {const [cx,cy]=AT.K,n=40;x.fillStyle=T;x.beginPath();for(let i=0;i<=n;i++){const a=(-52+103*i/n-90)*DEG;x.lineTo(X(cx)+30.6*Math.cos(a),Y(cy)+30.6*Math.sin(a))}for(let i=n;i>=0;i--){const a=(-52+103*i/n-90)*DEG,r=30.5-5*Math.pow(i/n,1.15);x.lineTo(X(cx)+r*Math.cos(a),Y(cy)+r*Math.sin(a))}x.closePath();x.fill()}
  // salidas
  const [sx,[y1,y2,y3]]=AT.S;for(const [a,b] of[[y1,y2],[y2,y3]]){L([[sx-12,a-1],[44.5,a-1],[44.5,(a+b)/2+5]]);L([[44.5,(a+b)/2-5],[44.5,b+1],[sx-12,b+1]]);t('0…5 kV',46.6,(a+b)/2-1.5,4,'center')}L([[sx+12,y1],[90.5,y1],[90.5,y2+6]]);L([[90.5,y2-6],[90.5,y3],[sx+12,y3]]);t('0…10',91,y2+.7,3.9);t('kV',91,y2-4,3.9);
  masaS(x,X(-.5),Y(17.5),1.1)},id,MX(0,H/2,CUZ+.0002));
 B.pop();B.done();
 // pantalla roja de tres cifras
 O.D=new Disp(592,234,(x,w,h,s)=>{const G=x.createLinearGradient(0,0,0,h);G.addColorStop(0,'#160405');G.addColorStop(1,'#0d0203');x.fillStyle=G;x.fillRect(0,0,w,h);const k=3.02,on=s!=='off',v=(on?s:'  . ').replace(',','.'),C=v.split('.').join('');x.shadowColor='rgba(255,40,30,.65)';x.shadowBlur=on?13:0;for(let i=0;i<3;i++){x.save();x.translate(66+i*166,38);x.scale(k,k);seg7(x,0,0,C[i],'#ff3a2c','rgba(255,70,60,.055)');x.restore()}x.fillStyle=on?'#ff3a2c':'rgba(255,70,60,.06)';x.beginPath();x.arc(66+166+106,38+50*k,8,0,7);x.fill();x.shadowBlur=0});
 dispMesh(g,.0740,.0292,dispMat(O.D.t),atX(...AT.D7,.0009)).userData.noFit=true;{const v=vidMesh(g,new THREE.PlaneGeometry(.0764,.0316),cuVid({a:.015,e:.42,p:2.4}),111);v.applyMatrix4(atX(...AT.D7,.0012));v.raycast=()=>{};
  // con el laboratorio a oscuras, la pantalla tiñe de rojo la mesa
  // d, u: distancia al frente y hacia un lado; q: altura de la pantalla
  const t=canvasTex(96,64,(x,w,h)=>{const I=x.createImageData(w,h),q=.142,E=(u,d)=>d*q/((d*d+u*u+q*q)**2),m=E(0,q/Math.sqrt(3));for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=((i+.5)/w-.5)*.60,d=(j+.5)/h*.34,b=E(u,d)/m*Math.max(0,1-(u/.30)**4)*Math.max(0,1-(d/.34)**4),k=4*(j*w+i);I.data[k]=I.data[k+1]=I.data[k+2]=255*b;I.data[k+3]=255}x.putImageData(I,0,0)}),m=new THREE.MeshBasicMaterial({map:t,color:0,toneMapped:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),c=new THREE.Mesh(new THREE.PlaneGeometry(.60,.34),m);c.applyMatrix4(MX(mm(AT.D7[0]),.0006,.170,-Math.PI/2));c.renderOrder=60;c.userData.noFit=c.userData.noFis=true;c.raycast=()=>{};c.visible=false;g.add(c);O.charco=v=>{m.color.setRGB(.135*v,.008*v,.014*v);c.visible=v>.02}}
 // mando grande
 {const o=new THREE.Group(),q=new THREE.Group();o.applyMatrix4(atX(...AT.K));g.add(o);o.add(q);const b=new Body(q);b.add(lathe([[0,.0005],[.0185,.0005],[.0188,.0012],[.0180,.0140],[0,.0140]],.0006,84,{mod:KN(28,.022),r0:.0172,cell:.02}),CU.neg,AZ).add(lathe([[0,.0136],[.0172,.0136],[.0170,.0168],[.0156,.0180],[0,.0184]],.0008,60),CU.tap,AZ).add(rbox(.0011,.0130,.0004,.0001,.01),M.blk2,MX(0,.0084,.01835));b.done();O.k={g:q,B:b,h:.0184}}
 // conmutador pequeño: elige entre qué dos bornes mide la pantalla, y se encienden los pilotos de esos dos. Posiciones: 0, el del centro y el de abajo; 1, el de arriba y el del centro; 2, los dos de fuera (en la foto está en esta)
 {const o=new THREE.Group(),q=new THREE.Group();o.applyMatrix4(atX(...AT.P));g.add(o);o.add(q);const b=new Body(q);b.add(lathe([[0,.0005],[.0076,.0005],[.0072,.0100],[0,.0100]],.0006,40,{mod:KN(10,.05),r0:.0066,cell:.02}),CU.neg,AZ).add(cyl(.0068,.0098,.0128,.0008,34),CU.tap,AZ).add(rbox(.0011,.0050,.0004,.0001,.01),M.blk2,MX(0,.0034,.0128)).done();O.s={g:q,B:b,h:.0128}}
 {const L=AT.S[1].map(y=>[CU.lvo,CU.lve].map(c=>{const b=new Body(g);ledAt(b,atX(33.2,y),c,.0014);return b.done()}));O.par=p=>L.forEach((l,i)=>l.forEach((b,e)=>{b.g.visible=(i!==[0,2,1][p])===(e===1)}));O.par(2)}
 O.ang=v=>-ATA(v)*DEG;O.val=a=>(a+150)/30;O.sa=i=>36*(i-1);return O}
// clavija recta de alta tensión metida en su casquillo; m: el borne, con el eje z hacia fuera. Devuelve la salida del cable
const G_CHV=(()=>{const p=[[0,.0040],[.0064,.0040],[.0066,.0060],[.0066,.0256],[.0060,.0266],[.0051,.0270]];for(let i=0;i<5;i++){const y=.0276+.0026*i,r=.0051-.00036*i;p.push([r,y],[r,y+.0013],[r-.0007,y+.0017],[r-.0007,y+.0024])}p.push([.0030,.0408],[.0024,.0425],[0,.0425]);return lathe(p,.0003,34)})(),
 clavHV=(B,m)=>{B.add(G_CHV,M.red,mul(m,AZ));return {p:V3(0,0,.0424).applyMatrix4(m),d:V3(0,0,1).transformDirection(m),c:'r'}};
/* ----- tubo espectral: dos ampollas unidas por un capilar, con los electrodos dentro y un casquete de níquel en cada extremo ----- */
// Eje, según y; el origen, en el centro de la rendija de su funda. De −166 a +141 mm, entre los asientos de los dos brazos. k: 0, mercurio; 1, hidrógeno
const TE={y0:-.1660,y1:.1410,cap:.0010,N:[['Mercurio','Hg   N.º 1116'],['Hidrógeno','H₂   N.º 1016']]},
 G_TEV=lathe([[.0056,-.1550],[.0076,-.1528],[.0088,-.1490],[.0088,-.0700],[.0080,-.0640],[.0052,-.0590],[.0034,-.0560],[.0030,-.0520],[.0030,.0270],[.0034,.0310],[.0052,.0340],[.0080,.0390],[.0088,.0450],[.0088,.1240],[.0076,.1278],[.0056,.1300]],.0016,40,{cell:.006}),
 G_TEC=(()=>{const f=lathe([[0,0],[.0012,0],[.0012,.0092],[.0036,.0094],[.0060,.0112],[.0069,.0146],[.0070,.0206],[.0066,.0210],[0,.0210]],.0007,34);return f})(),
 G_TEE=lathe([[0,0],[.0030,.0004],[.0048,.0030],[.0050,.0060],[.0050,.0400],[.0044,.0400],[.0044,.0380],[0,.0380]],.0005,30);
function tuboES(par,k){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B},E=TE;
 // casquetes: el de abajo apoya en su brazo y su punta asoma por debajo; el de arriba, al revés
 B.add(G_TEC,M.nik,MX(0,E.y0-.0092,0)).add(G_TEC,M.nik,mul(MX(0,E.y1+.0092,0),MX(0,0,0,Math.PI)));
 for(const [y,s] of[[E.y0+.0150,1],[E.y1-.0150,-1]]){const m=mul(MX(0,y+s*.0165,0),s>0?MX(0,0,0):MX(0,0,0,Math.PI));B.add(G_TEE,CU.ace,m);for(const x of[-.0026,.0026])B.add(cyl(.00045,-.0200,.0012,.0001,8),CU.ace,mul(m,MX(x,0,0)))}
 // rótulo: una faja plateada en la ampolla de abajo
 {const q=canvasTex(920,376,(x,w,h)=>{const G=x.createLinearGradient(0,0,w,0);G.addColorStop(0,'#c3c5c6');G.addColorStop(.3,'#dfe0e0');G.addColorStop(.7,'#cfd1d2');G.addColorStop(1,'#bfc1c3');x.fillStyle=G;x.fillRect(0,0,w,h);x.fillStyle='#17181a';x.textAlign='center';for(const u of[.25,.75]){x.font='700 86px '+FONT;x.fillText(E.N[k][0],w*u,150);x.font='600 58px '+FONT;x.fillText(E.N[k][1],w*u,250);x.font='500 46px '+FONT;x.fillText('Tubo espectral',w*u,326)}});B.add(new THREE.CylinderGeometry(.00898,.00898,.0225,40,4,true,Math.PI*.5,Math.PI*2),mat('#ffffff',.36,.25,{map:q,id:'tes'+k}),MX(0,-.1218,0))}
 B.done();vidMesh(g,G_TEV,cuVid({a:.03,e:.62,p:2.1}),112);return O}
/* ----- regla de un metro de aluminio, con la escala grabada en la cara de delante, y cursores de plástico que cuelgan de su canto ----- */
// p: milímetros desde el cero y desde el canto de abajo. Rayas de 5, 7 y 11 mm; las decenas, con sus dos cifras; las centenas, más grandes y con la raya más larga
const RG={L:1000,H:27,T:8};
// uGl: luz que le llega del tubo, en el milímetro uGl.a
const uGLR={value:new THREE.Vector4(0,0,0,330)};
CU.reg=mat('#a9abaa',.42,.30,{cloud:.12,scr:.30,uv:true,id:'reg',uniforms:Object.assign({uGl:uGLR},uD),head:'uniform vec4 uGl;'+GLSL_NUM,frag:`{vec2 p=vUU*vec2(${RG.L}.,${RG.H}.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),y=p.y,f1=clamp((1./px-2.)/2.,0.,1.),f5=clamp((5./px-2.)/3.,0.,1.),f10=clamp((10./px-2.5)/3.,0.,1.),de=step(-.2,p.x)*step(p.x,${RG.L}.2);
 float t=tick(p.x,1.,.10,px)*step(y,5.)*f1;t=max(t,tick(p.x,5.,.10,px)*step(y,7.)*f5);t=max(t,tick(p.x,10.,.12,px)*step(y,11.)*f10);t=max(t,tick(p.x,100.,.14,px)*step(y,18.2));
 float k=floor(p.x/10.+.5),h=floor(p.x/100.+.5),fn=clamp((3.3/px-4.)/3.,0.,1.),fh=clamp((5.8/px-4.)/3.,0.,1.),nh=step(.5,h)*step(h,9.5)*num(vec2((p.x-100.*h)/5.8,(y-19.1)/5.8),100.*h)*fh,nd=step(.5,mod(k,10.))*step(.5,k)*step(k,99.5)*num(vec2((p.x-10.*k)/3.3,(y-11.9)/3.3),10.*mod(k,10.))*fn;
 nd=max(nd,step(p.x,12.)*glyph(vec2((p.x-3.2)/3.3,(y-19.1)/3.3),11.)*fn+step(p.x,12.)*glyph(vec2((p.x-3.2)/3.3-ADV,(y-19.1)/3.3),11.)*fn);
 float I=max(t,max(nh,nd))*de;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.016),I*.96);metalnessFactor*=1.-I;{float g=(p.x-uGl.a)/62.;totalEmissiveRadiance+=uGl.rgb*diffuseColor.rgb*(1./(1.+g*g*2.2)-.04)*step(abs(g),3.3);}}`});
// la cara de una escala no llega a los bordes de su regla: cada punto lleva la medida de donde está. L, H: tamaño de la regla; a, b: lo que le falta en cada borde (m)
const caraRG=(L,H,a,b,n=48)=>{const g=new THREE.PlaneGeometry(L-2*a,H-2*b,n,3),u=g.attributes.uv.array;for(let i=0;i<u.length;i+=2){u[i]=(a+u[i]*(L-2*a))/L;u[i+1]=(b+u[i+1]*(H-2*b))/H}return g};
// el cero, en x = 0; la cara de la escala, en z = 0; el canto de abajo, en y = 0
function reglaIN(B){const L=mm(RG.L),H=mm(RG.H),T=mm(RG.T);B.add(rbox(L,H,T,.0006,.024),M.alu,MX(L/2,H/2,-T/2-.0001)).add(caraRG(L,H,.0002,.0003,64),CU.reg,MX(L/2,H/2,.00008));return B}
// cursor: el canto recto, en x = 0, es el que señala; s: hacia qué lado queda la pieza (1, a la derecha)
const G_CUR=[1,-1].map(s=>{const P=[[0,27.8],[0,-76],[1.6,-76],[47,-.6],[47,27.8]],q=P.map(([x,y])=>[s*x,y]);return cuExt(s>0?q:q.reverse(),.0017,.0005,1,[cuCir(5.8,34,s*19.3,-19.6).reverse()],.010,34)});
function cursorIN(B,s,m=CU.cur){const X=(a,b)=>s>0?[a,b]:[-b,-a],b=(x0,x1,y0,y1,z0,z1)=>{const [a,c]=X(x0,x1);B.add(rbox(c-a,y1-y0,z1-z0,.0005,.012),m,MX((a+c)/2,(y0+y1)/2,(z0+z1)/2))},T=mm(RG.T);B.add(G_CUR[s>0?0:1],m,MX(0,0,.0003));
 // se engancha por encima del canto, con una muesca en medio, y baja un poco por detrás
 b(0,.0205,.0274,.0290,-T-.0020,.0019);b(.0265,.0470,.0274,.0290,-T-.0020,.0019);b(0,.0470,.0170,.0286,-T-.0022,-T-.0006);return B}
/* ----- regla de madera, con los milímetros en los dos cantos y los centímetros en medio (las decenas, en negro) ----- */
const RM={W:27,T:6};
CU.mad=(L=>mat('#bb9866',.55,0,{cloud:.18,scr:.25,uv:true,id:'mad',uniforms:uD,head:GLSL_NUM,frag:`{const float W=${RM.W}.;vec2 p=vUU*vec2(${L}.,W),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),y=min(p.y,W-p.y),f1=clamp((1./px-2.)/2.,0.,1.),f5=clamp((5./px-2.)/3.,0.,1.),f10=clamp((10./px-2.5)/3.,0.,1.);
 vec4 g=texture2D(tN,vec2(p.x*.0021,p.y*.045)),h=texture2D(tN,vec2(p.x*.011+.3,p.y*.31));diffuseColor.rgb*=.80+.26*g.r+.16*(h.g-.5);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.66,.50),smoothstep(.55,.80,h.r)*.5*clamp((.25/px-.3),0.,1.));
 float t=tick(p.x,1.,.09,px)*step(y,3.6)*f1;t=max(t,tick(p.x,5.,.10,px)*step(y,5.)*f5);t=max(t,tick(p.x,10.,.12,px)*step(y,6.6)*f10);
 const float HN=4.6;float k=floor(p.x/10.+.5),d=step(mod(k+.1,10.),.5)*step(.5,k),fn=clamp((HN/px-4.)/4.,0.,1.),n=step(.5,k)*num(vec2((p.x-10.*k)/HN,(p.y-W*.5)/HN+.5),k)*fn;vec2 b=abs(vec2(p.x-10.*k,p.y-W*.5))-vec2(3.4,2.5);float c=d*(1.-smoothstep(.0,max(px,.12),length(max(b,0.))+min(max(b.x,b.y),0.)-.9))*clamp((8./px-3.)/4.,0.,1.);
 n=max(n,step(p.x,8.5)*(glyph(vec2((p.x-1.4)/3.2,(p.y-W*.5)/3.2+.5),10.)+glyph(vec2((p.x-1.4)/3.2-ADV,(p.y-W*.5)/3.2+.5),11.))*clamp((3.2/px-4.)/4.,0.,1.));
 vec3 bk=vec3(.018,.015,.013);diffuseColor.rgb=mix(diffuseColor.rgb,bk,max(t*.92,c));diffuseColor.rgb=mix(diffuseColor.rgb,mix(bk,vec3(.72,.62,.44),d),n);}`}));
