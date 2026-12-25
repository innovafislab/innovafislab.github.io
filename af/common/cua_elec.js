/* ================= difracción de electrones: tubo, soporte con sus bornes y fuente de 5 kV (prácticas de Cuántica) ================= */
// Medidos en las fotos del laboratorio (marzo de 2023 y de 2025) y en los planos del fabricante del soporte. Usa cua_aparatos.js, cua_in.js, cua_vid.js y cua_banco.js
CU.pet=mat('#1a4461',.46,0,{grain:.000040,gs:.020,cloud:.22,scr:.20,wear:.30,wcol:'#6a94b3',envMapIntensity:.55,id:'pet'});      // plástico azul petróleo del soporte
CU.gfu=mat('#cbcac2',.44,0,{grain:.000026,gs:.024,cloud:.20,scr:.22,wear:.18,wcol:'#a9a79d',id:'gfu'});      // carcasa gris clara de la fuente
CU.pfr=mat('#dcdcd6',.40,0,{grain:.000008,gs:.02,cloud:.18,id:'pfr'});                                       // y su frente
CU.azf=mat('#24408c',.40,0,{grain:.000030,gs:.022,cloud:.20,scr:.25,wear:.30,wcol:'#6f86bd',id:'azf'});      // cantoneras azules
CU.cre=mat('#dccfb2',.42,0,{grain:.000010,gs:.02,cloud:.2,scr:.2,id:'cre'});                                 // tapa crema del mando
CU.fal=mat('#c2c8c4',.44,0,{grain:.000012,gs:.02,cloud:.2,scr:.2,id:'fal'});                                 // y su falda estriada
CU.gzo=mat('#8b9195',.50,0,{grain:.000020,gs:.022,cloud:.2,scr:.2,id:'gzo'});                                // zócalo gris
CU.mic=mat('#cdbf9d',.38,0,{cloud:.35,scr:.35,id:'mic'});                                                    // mica
CU.vba=mat('#dfe0d8',.30,0,{cloud:.15,id:'vba'});                                                            // varillas de vidrio blanco que sujetan los electrodos
CU.lro=mat('#4a1012',.22,0,{id:'lro'});                                                                      // piloto rojo, apagado
/* ----- piezas hechas de aros ----- */
// contorno desplazado d mm hacia dentro (o hacia fuera, si d es negativo); P, en sentido antihorario. En un hueco, P va al revés, y así «dentro» es la pared
const cuDes=(P,d)=>P.map((b,i)=>{const n=P.length,a=P[(i+n-1)%n],c=P[(i+1)%n],u=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y)||1;return [y/l,-x/l]},p=u(a,b),q=u(b,c),k=1+p[0]*q[0]+p[1]*q[1];return [b[0]-d*(p[0]+q[0])/k,b[1]-d*(p[1]+q[1])/k]});
// esquinas redondas: dos chaflanes seguidos, r y r/3
const cuRed=(P,r)=>cuMata(cuMata(P,r),r*.36);
// superficie que une una serie de aros de los mismos puntos [x, y, z] (mm), en sentido antihorario vistos desde el final. c0, c1: tapas; L: lado de los triángulos
function cuAros(S,{c0=false,c1=false,ang=34,L=.012}={}){const T=[],q=(...v)=>{for(const p of v)T.push(p[0]/1000,p[1]/1000,p[2]/1000)},n=S[0].length,igual=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<1e-6,tri=(a,b,c)=>{if(igual(a,b)||igual(b,c)||igual(a,c))return;q(a,b,c)};
 for(let k=1;k<S.length;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=S[k-1][i],b=S[k-1][j],c=S[k][j],d=S[k][i];tri(a,b,c);tri(a,c,d)}
 const tapa=(R,s)=>{const V=R.map(p=>new THREE.Vector2(p[0],p[1])),F=THREE.ShapeUtils.triangulateShape(V,[]);for(const f of F){const [a,b,c]=f.map(i=>R[i]),o=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);o*s>0?tri(a,b,c):tri(a,c,b)}};if(c1)tapa(S[S.length-1],1);if(c0)tapa(S[0],-1);
 const P=cuDiv(T,L),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return crease(g,ang)}
// una pared que sube por los aros [entrante, altura] de un mismo contorno
const cuPared=(P,A,o)=>cuAros(A.map(([d,z])=>cuDes(P,d).map(p=>[p[0],p[1],z])),o);
// cara plana de contorno C (mm) con huecos H, a la altura z (mm), mirando a +z
function cuCara(C,H,z,L=.012){const v=q=>q.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))),a=v(C),h=H.map(v),F=THREE.ShapeUtils.triangulateShape(a,h),V=[...a,...h.flat()].map(p=>[p.x,p.y]),T=F.map(f=>{const [p,q,r]=f.map(i=>V[i]);return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])<0?[f[0],f[2],f[1]]:f.slice()}),P=[],N=[];for(const t of cuMalla(V,T,L))for(const i of t){P.push(V[i][0],V[i][1],mm(z));N.push(0,0,1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return crease(g,20)}
// deforma una pieza ya hecha: f(x, y, z) → [X, Y, Z] (m). Las normales giran con ella
const cuDef=(g,f)=>{const P=g.attributes.position.array,N=g.attributes.normal.array,h=2e-5;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],o=f(x,y,z),D=[f(x+h,y,z),f(x,y+h,z),f(x,y,z+h)],J=[0,1,2].map(k=>D.map(d=>(d[k]-o[k])/h)),c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],M=[c(J[1],J[2]),c(J[2],J[0]),c(J[0],J[1])],n=[N[i],N[i+1],N[i+2]],m=M.map(r=>r[0]*n[0]+r[1]*n[1]+r[2]*n[2]),l=Math.hypot(...m)||1;for(let k=0;k<3;k++){P[i+k]=o[k];N[i+k]=m[k]/l}}g.computeBoundingSphere();return g};
/* ----- soporte del tubo ----- */
// Origen: en la mesa, debajo del centro de la ampolla; z, hacia delante. El eje del tubo sube ES.al hacia delante: en el marco ESM, z va a lo largo del tubo desde el centro de la ampolla (hacia la pantalla) y (x, y) son perpendiculares a él
const ES={al:31.7*DEG,y:.1448,s0:-.1000,s1:-.0666,w:27.5},ESM=MX(0,ES.y,0,-ES.al),ESB={F3:[-20.5,-46],F4:[-20.5,-59],C5:[-20.5,-72],G7:[20.5,-59],A1:[20.5,-72]},
 esB=k=>mul(ESM,MX(mm(ESB[k][0]),mm(ESB[k][1]),ES.s0-.0002,0,Math.PI)); // borne k: el eje z sale hacia atrás, a lo largo del tubo
function soporteES(B){const A=CU.pet,Y0=14.4,Y1=33.3,U=MX(0,0,0,-Math.PI/2),w=ES.w; // U: lo dibujado en planta, (x, −z), con la altura en z
 // base: ocho lados, con el canto de arriba en bisel; ranura a lo ancho y, desde ella, el principio del canal de la rampa
 const O=cuRed([[-23.6,-115.7],[23.6,-115.7],[95,-78],[95,-17.6],[29,17],[-29,17],[-95,-17.6],[-95,-78]],7),fin=(x,s)=>Array.from({length:7},(_,i)=>{const t=(-90+30*i)*DEG;return [s*(x+5.5*Math.cos(t)),-34+s*5.5*Math.sin(t)]}),R=[...fin(74.5,1),...fin(74.5,-1),[-10.5,-39.5],[-10.5,-71],[10.5,-71],[10.5,-39.5]],H=R.slice().reverse();
 B.push(U);B.add(cuPared(O,[[3.2,Y0],[.8,Y0+1],[0,Y0+3.4],[0,Y1-5.6],[.5,Y1-4.4],[4.7,Y1-.3],[5.6,Y1]],{ang:26,c0:true}),A).add(cuCara(cuDes(O,5.6),[cuDes(H,.7)],Y1),A).add(cuPared(H,[[0,Y1-14],[0,Y1-.7],[.7,Y1]]),A).add(cuCara(R,[],Y1-13.9),A);
 // en el fondo de la ranura, las rayas donde se colocan las bobinas
 cuRot(B,.1560,.0100,10,(x,a,h)=>{x.strokeStyle='rgba(226,234,240,.82)';x.fillStyle='rgba(226,234,240,.82)';for(let i=-7;i<=7;i++){const c=Math.abs(i*10)===30;x.lineWidth=c?.5:.32;x.beginPath();x.moveTo(a/2+i*10,c?.4:1.4);x.lineTo(a/2+i*10,c?h-.4:h-1.4);x.stroke()}},'esr',MX(0,-.0340,mm(Y1-13.9)+.0002));
 // tapa de registro, entre el brazo y la ranura: solo se ve su junta
 cuRot(B,.0560,.0240,14,(x,a,h)=>{x.strokeStyle='rgba(6,16,28,.72)';x.lineWidth=.42;x.beginPath();x.moveTo(.6,0);x.lineTo(.6,h-1);x.lineTo(a-.6,h-1);x.lineTo(a-.6,0);x.stroke()},'est',MX(0,-.0085,mm(Y1)+.00015));B.pop();
 // rampa: dos mitades, separadas por el canal; delante, el canal se abre por abajo
 {const za=40.6,zb=106.5,xb=z=>35-7*(z-za)/(zb-za),h=z=>.6+31*Math.min(1,(z-za)/62),xt=z=>35-15*Math.min(1,(z-za)/62),an=(z,xi,xi2,yn,zf=z)=>{const t=h(z),y=Y1-.2,o=xb(z),e=xt(z),c=Math.min(1.5,t*.3);return [[xi2,y,zf],[o,y,zf],[e+(o-e)*c/t,Y1+t-c,zf-(zf>z?(zf-z)*(t-c)/t:0)],[e-c*.7,Y1+t,zf-(zf>z?zf-z:0)],[xi+c*.7,Y1+t,zf-(zf>z?zf-z:0)],[xi,Y1+t-c,zf-(zf>z?(zf-z)*(t-c)/t:0)],[xi,yn,zf],[xi2,yn,zf]]},y0=Y1-.2;
  const S=[an(za,10.5,10.5,y0),an(56,10.5,10.5,y0),an(71,10.5,10.5,y0),an(71,5.5,5.5,y0),an(84,5.5,5.5,y0),an(94,5.5,5.5,y0),an(94,5.5,15,y0+8),an(102.6,5.5,15,y0+8),an(103.4,5.5,15,y0+8,zb)];
  B.add(cuAros(S,{c0:true,c1:true,ang:30,L:.010}),A).add(cuAros(S.map(R=>R.map(([x,y,z])=>[-x,y,z]).reverse()),{c0:true,c1:true,ang:30,L:.010}),A)}
 // brazo: una placa gruesa con el ojo por el que pasa el cuello del tubo; por abajo, cortada a ras de la base
 {const o=[[w,-104],[w,0]];for(let i=1;i<24;i++){const t=Math.PI*i/24;o.push([w*Math.cos(t),w*Math.sin(t)])}o.push([-w,0],[-w,-104]);const c=Math.cos(ES.al),s=Math.sin(ES.al);B.push(ESM);B.add(cuDef(cuExt(o,ES.s1-ES.s0,.0024,2,[cuCir(20.8,44).reverse()],.0095,32).translate(0,0,ES.s0),(x,y,z)=>{const k=cl((-y-.074)/.030,0,1.1),b=(.0165-ES.y-z*s)/c;return [x,y+k*(b+.104),z]}),A);
  // escalones de debajo del casquillo: cada uno, más corto y más estrecho; y el bloque de los bornes
  const e=(hw,s0,t0,t1,r=1.2)=>B.add(rbox(2*mm(hw),mm(t1-t0),mm(s0-90),mm(r),.012),A,MX(0,mm((t0+t1)/2),-mm(s0+90)/2));e(23.5,159.5,-29.6,-22);e(20.6,155.4,-34.8,-26);e(17.6,151.6,-39.4,-31);
  B.add(cuDef(rbox(.0280,.0700,.0600,.0014,.012).translate(0,-.0700,-.1200),(x,y,z)=>{const k=cl((-y-.040)/.065,0,1.2),b=(.0080-ES.y-z*s)/c;return [x,y+k*(b+.105),z]}),A);
  // casquillo: un vaso abierto hacia delante, con el zócalo gris en el fondo
  B.add(lathe([[0,-.1622],[.0246,-.1622],[.0250,-.1610],[.0250,-.1420],[.0243,-.1410],[.0206,-.1410],[.0199,-.1420],[.0199,-.1560],[0,-.1560]],.0009,60,{cell:.010}),A,AZ).add(ring(.0040,.0200,-.1560,-.1502,.0006,44),CU.gzo,AZ).add(ring(.0040,.0200,-.1628,-.1618,.0004,44),CU.gzo,AZ).add(cyl(.0036,-.1656,-.1500,.0008,22),CU.neg,AZ);
  // bornes, en la cara de atrás del brazo; y, junto al del ánodo, el aviso de peligro
  for(const k in ESB)sockIN(B,mul(MX(mm(ESB[k][0]),mm(ESB[k][1]),ES.s0),MX(0,0,0,0,Math.PI)),CU.neg);
  rotulo(B,.0084,.0076,32,(x,a,h)=>{x.scale(.7636,.76);a=11;h=10;x.lineJoin='round';x.fillStyle='#e8a417';x.strokeStyle='#17181a';x.lineWidth=.8;x.beginPath();x.moveTo(a/2,.9);x.lineTo(a-.8,h-.8);x.lineTo(.8,h-.8);x.closePath();x.fill();x.stroke();x.fillStyle='#17181a';x.beginPath();[[5.9,3.1],[4.5,6.2],[5.4,6.2],[4.9,8.3],[6.6,5.3],[5.7,5.3]].forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.closePath();x.fill()},'esa',MX(.0205,-.0834,ES.s0-.0002,0,Math.PI));
  // cuadro de conexiones: a la izquierda, los bornes de ese lado, de arriba abajo; a la derecha, los del otro
  cuRot(B,.0450,.0484,20,(x,a,h)=>{x.fillStyle='#454b54';x.beginPath();x.roundRect?x.roundRect(0,0,a,h,1):x.rect(0,0,a,h);x.fill();const bl=(X,Y,W,L)=>{x.fillStyle='#dfe5e6';x.fillRect(X,Y,W,L.length*13.2+.6);L.forEach(([p,q],i)=>{const u=X+W/2,v=Y+6.9+13.2*i;x.strokeStyle='#6a727a';x.lineWidth=.34;x.beginPath();x.arc(u,v,5.1,0,7);x.stroke();x.fillStyle='#3a424b';cuT(x,p+'_'+q+'_',u,v+2.2,6.2,'center',600)})};bl(3.4,7.2,12.2,[['F','3'],['F','4'],['C','5']]);bl(29.6,20.4,12.2,[['G','7'],['A','1']]);
   x.fillStyle='#3a424b';cuT(x,'−',9.5,35.2,4.2,'center',700);cuT(x,'+',35.7,35.4,4.2,'center',700);x.fillStyle='#c9ced2';cuT(x,'SOPORTE',34.6,6.4,3.5,'center',700);cuT(x,'UNIVERSAL',34.6,10.6,3.5,'center',700);x.save();x.translate(24.2,24.6);x.rotate(-Math.PI/2);cuT(x,'FALLO',6.6,0,3.7,'center',700);x.restore();x.save();x.translate(21,30);x.rotate(Math.PI/2);cuT(x,'FALLO',7,0,3.7,'center',700);x.restore()},'ese',MX(0,-.0540,ES.s1+.0002));ledAt(B,MX(0,-.0587,ES.s1),CU.lro,.0019);B.pop()}
 // tres pies de goma
 for(const s of[-1,1])B.add(lathe([[0,.0002],[.0086,.0002],[.0092,.0010],[.0100,mm(Y0)+.0006],[0,mm(Y0)+.0006]],.0008,34),M.gom,MX(s*.0730,0,.0700));B.add(lathe([[0,.0002],[.0088,.0002],[.0094,.0010],[.0100,.0100],[0,.0100]],.0008,34),M.gom,MX(0,0,-.0560));return B}
/* ----- la luz de la pantalla ----- */
// uCo: cuánto se nota la luz del laboratorio en la capa blanca (menos, cuanto más luce ella: el ojo se acomoda); uCa: esa luz.
// Cada punto de la capa fluorescente mira a la lámina de grafito (uG) y ve qué ángulo forma con el haz sin desviar (uU). Los anillos están en los ángulos uAl, con luz uAm. uSp: ancho de los anillos (rad), luz del punto central y resplandor de toda la capa
const EDU={uG:{value:V3(0,0,-.0662)},uU:{value:V3(0,0,1)},uAl:{value:new THREE.Vector4(9,9,9,9)},uAm:{value:new THREE.Vector4()},uSp:{value:V3(.0095,0,0)},uSd:{value:0},uCo:{value:1},uCa:{value:1.8}},
 GLSL_ED=`uniform vec3 uG,uU,uSp;uniform vec4 uAl,uAm;uniform float uSd,uCo,uCa;
float edA(float a,float b,float w){float t=(a-b)/w;return exp(-.5*t*t);}
vec3 edL(vec3 p){vec3 v=normalize(p-uG),c=cross(uU,v);float s=length(c),a=atan(s,dot(v,uU)),z=s>1e-5?atan(c.x,c.y):0.;
 float m=1.+.09*sin(z*5.+uSd)+.06*sin(z*11.+2.3*uSd)+.04*sin(z*23.+.7*uSd);
 float I=m*(uAm.x*edA(a,uAl.x,uSp.x)+uAm.y*edA(a,uAl.y,uSp.x*1.08)+uAm.z*edA(a,uAl.z,uSp.x*1.1)+uAm.w*edA(a,uAl.w,uSp.x*1.2));
 float S=uSp.y*(edA(a,0.,.0088)+.035*exp(-a/.020)),g=uSp.z*(.50+.50*exp(-a/.17));
 return (I+g)*vec3(.030,1.,.215)+S*vec3(.42,1.,.72);}
`;
/* ----- tubo de difracción: ampolla de 130 mm con la pantalla en la cara de delante, cuello con el cañón de electrones y, a la entrada de la ampolla, la lámina de grafito ----- */
// Se construye en el marco ESM: z, a lo largo del eje, desde el centro de la ampolla
const TD={R:.0650,Ri:.0638,rn:.0185,s0:-.1496};
CU.fos=mat('#dfe1da',.96,0,{side:THREE.DoubleSide,uniforms:EDU,head:GLSL_ED,end:'gl_FragColor.rgb=gl_FragColor.rgb*uCo+edL(vOP)*(.94+.12*texture2D(tN,vOP.xy*41.).r);',id:'fos'});
CU.hot=new THREE.MeshBasicMaterial({color:0xff8a2a,toneMapped:false});
// pared de atrás de la ampolla, vista por dentro: refleja la pantalla en sus dos caras; alrededor del cuello, la mancha metálica que deja el fabricante al cerrar el vacío
const cuBulbo=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.BackSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:Object.assign({tEC:EC,uVa:{value:new THREE.Vector4(.008,.30,4.2,1)},uVt:{value:lin('#cfe0dc')}},EDU),
 vertexShader:'varying vec3 vP,vC,vW,vN;void main(){vP=position;vC=(inverse(modelMatrix)*(isOrthographic?vec4(cameraPosition+3.*vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]),1.):vec4(cameraPosition,1.))).xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:(CUBO?'#define LEC(d,l) textureLod(tEC,d,l).rgb\n':'#define LEC(d,l) vec3(1.)\n')+'uniform samplerCube tEC;uniform vec4 uVa;uniform vec3 uVt;varying vec3 vP,vC,vW,vN;'+GLSL_ED+CUTG+`
vec3 esp(vec3 P,vec3 D){vec3 N=-normalize(P),R=reflect(D,N),Q=P-2.*dot(P,R)*R;return Q.z>.0394?edL(Q)+vec3(uCa*uCo):vec3(0.);}
void main(){vec3 D=normalize(vP-vC),N=-normalize(vP);float c=clamp(-dot(N,D),0.,1.),F=.043+.957*pow(1.-c,5.),r=length(vP.xy),z=atan(vP.y,vP.x),e=.0272+.0016*sin(z*2.+1.)+.0009*sin(z*5.)+.0004*sin(z*13.),m=vP.z<0.?smoothstep(e,e-.0050,r):0.;
 vec3 W=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(vW-cameraPosition),rw=LEC(reflect(W,normalize(-vN)),.6)*uVa.w;
 F*=mix(.12,1.,smoothstep(.02,.55,c));vec3 g=esp(vP,D)*mix(F,.55,m)+esp(vP+D*.0042,D)*F*.55*(1.-m);float q=pow(1.-c,uVa.z)*uVa.y,a=clamp(q+uVa.x,0.,1.);
 vec3 l=mix(rw*F,rw*vec3(.50,.50,.48),m);a=mix(a,.88,m);gl_FragColor=cuVe(cuT(vec3(.20,.23,.235)*uVa.w)*a*(1.-m)+(m>0.?cuT(l+g)*m:vec3(0.)),(cuT(l+g+.10)-cuT(vec3(.10)))*(1.-m),a);}`});
function tuboED(par){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B};
 // la pantalla, en la cara de dentro del vidrio: no da sombra a su propia luz
 {const b=new Body(g);b.add(new THREE.SphereGeometry(TD.Ri,84,34,0,2*Math.PI,0,Math.asin(.0500/TD.Ri)).rotateX(Math.PI/2),CU.fos);b.done();cuSuelto(b);O.F=b}
 // cañón: disco de mica con la boquilla de la lámina, tres aros sobre dos varillas, y el cátodo con su filamento
 B.add(ring(.0050,.0168,-.0712,-.0706,.0002,46),CU.mic,AZ).add(ring(.0046,.0054,-.0716,-.0600,.0002,34),M.nik,AZ).add(cyl(.0047,-.0668,-.0662,.0001,30),M.nik,AZ).add(cyl(.0016,-.0663,-.0658,.0001,18),M.blk2,AZ);for(const [x,y] of[[.0040,.0118],[-.0040,-.0118]])B.add(cyl(.0011,-.0722,-.0692,.0003,14),M.nik,MX(x,y,0,Math.PI/2));
 for(const z of[-.0780,-.0850,-.0920])B.add(ring(.0085,.0089,z-.0014,z+.0014,.0001,40),M.nik,AZ);for(const s of[-1,1])B.add(cyl(.0009,-.0985,-.0700,.0003,12),CU.vba,MX(s*.0105,0,0,Math.PI/2));for(const z of[-.0780,-.0850,-.0920])for(const s of[-1,1])B.add(cuTaco(.0018,.0016,.0010),M.nik,MX(s*.0095,0,z));
 B.add(ring(.0060,.0066,-.1060,-.0950,.0002,36),M.nik,AZ).add(ring(.0010,.0062,-.0956,-.0950,.0001,34),M.nik,AZ).add(ring(.0030,.0168,-.0996,-.0990,.0002,46),CU.mic,AZ).add(cyl(.0030,-.1120,-.0975,.0003,26),CU.ace,AZ);
 // hilos, pie de vidrio y tapa del cuello
 for(let i=0;i<6;i++){const t=(i+.5)*Math.PI/3;B.add(cyl(.00045,-.1446,i%2?-.1000:-.1112,.0001,8),i%2?M.nik:M.bra,MX(.0070*Math.cos(t),.0070*Math.sin(t),0,Math.PI/2));if(!(i%2))B.add(cyl(.00040,.0028,.0072,.0001,8),M.bra,mul(MX(0,0,-.1116),MX(0,0,0,0,0,t-Math.PI/2)))}B.add(cyl(.0178,-.1500,-.1440,.0010,46),CU.gzo,AZ);
 // rótulo pegado al vidrio del cuello, por arriba
 {const t=canvasTex(760,520,(x,w,h)=>{x.translate(w,h);x.rotate(Math.PI);x.fillStyle='#e9eeee';x.fillRect(0,0,w,h);x.fillStyle='#bfe0e4';x.fillRect(0,0,w,150);x.fillStyle='#1d2a33';x.textAlign='center';x.font='700 62px '+FONT;x.fillText('Tubo de difracción',w/2,68);x.fillText('de electrones',w/2,132);x.font='600 54px '+FONT;x.textAlign='left';x.fillText('Ánodo   máx. 5 kV',60,250);x.fillText('Filamento   6,3 V',60,330);x.font='500 44px '+FONT;x.fillText('Lámina de grafito',60,420);x.fillText('Alto vacío',60,476)});B.add(new THREE.CylinderGeometry(.01868,.01868,.0250,30,5,true,Math.PI-.92,1.84),mat('#ffffff',.55,0,{map:t,side:THREE.DoubleSide,id:'tedr'}),mul(MX(0,0,-.1250),MX(0,0,0,Math.PI/2)))}
 B.done();{const q=new THREE.Mesh(new THREE.SphereGeometry(.0026,16,10),CU.hot);q.position.z=-.1126;q.userData.noFit=true;q.raycast=()=>{};g.add(q);O.hot=q}
 // vidrio: por detrás, la pared vista por dentro; por delante, la de fuera con los reflejos del laboratorio
 {const P=[[.0005,TD.R]],t1=Math.PI-Math.asin(.0262/TD.R),n=46;for(let i=1;i<=n;i++){const t=t1*i/n;P.push([TD.R*Math.sin(t),TD.R*Math.cos(t)])}const a=[.0262,TD.R*Math.cos(t1)];for(let i=1;i<=6;i++){const t=i/6,u=1-t;P.push([u*u*a[0]+2*u*t*.0192+t*t*TD.rn,u*u*a[1]+2*u*t*-.0632+t*t*-.0720])}P.push([TD.rn,-.1000],[TD.rn,-.1460],[.0172,TD.s0],[.0005,TD.s0]);const G=new THREE.LatheGeometry(P.reverse().map(q=>new THREE.Vector2(...q)),96).rotateX(Math.PI/2);
  O.V=cuVid({a:.008,e:.50,p:3.6,k:.50});O.V.fragmentShader=O.V.fragmentShader.replace('*uVt*.17;','*.0;b=vec3(.13,.155,.16)*uVa.w*2.;r*=mix(.10,1.,smoothstep(.02,.55,c));');O.W=cuBulbo();O.v0=vidMesh(g,G,O.W,108);O.v1=vidMesh(g,G,O.V,113)}
 return O}
/* ----- fuente de alta tensión de 0 a 5 kV: caja gris clara con cantoneras azules, apoyada delante en dos patas abatibles ----- */
// (x, y), en mm desde el centro del borde de abajo del frente, medidos en la foto. t: lo que se inclina hacia atrás
const EBR=[-.0690,.0380],EB={W:.240,H:.090,D:.220,t:.0857,y:.0200,z:-.0055,K:[-65,46],D7:[-1,60.5],S:{f1:[-11,30],f2:[9,30],t:[35.5,30],n:[85,30],p:[85,60.5]}},ebM=MX(0,EB.y,0,-EB.t),ebX=(x,y,z=0)=>mul(ebM,MX(mm(x),mm(y),EB.z+z)),EBA=v=>-150+56*v;
function fuenteEB(par,id='eb'){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,H,D}=EB,w=W*500,h=H*1000,O={g,B,M:ebM,sk:k=>ebX(...EB.S[k])};B.push(ebM);
 // marco, frente hundido y caja: dos medias carcasas con la junta a media altura. El frente va en cuadros de 3 mm: con la luz del laboratorio apagada, la del tubo llega de lado y las sombras de las clavijas y del mando son largas y finas
 B.add(cuExt(cuRR(-w,0,w,h,2.6,3),.0130,.0012,2,[cuRR(-w+9.5,9.8,w-9.5,h-10.4,1,2).reverse()],.0070),CU.gfu,MX(0,0,-.0130)).add(rbox(W-.0176,H-.0188,.0030,.0004,.0030),CU.pfr,MX(0,mm(9.8+h-10.4)/2,EB.z-.0015));
 B.add(rbox(W-.0036,H-.0024,D-.0130,.0022,.0095),CU.gfu,MX(0,H/2,-(D+.0130)/2));
 // la junta de las dos medias carcasas es un hilo de medio milímetro: va dibujada, porque una ranura tan fina, de lejos, sale a puntos
 {const j=(w,m,i)=>cuRot(B,w,.0050,10,(x,a,h)=>{x.fillStyle='#1d1e20';x.fillRect(0,h/2-.3,a,.6)},'ebj'+i+id,m),y=H/2;for(const s of[-1,1]){j(.0092,MX(s*(W/2-.0051),y,.00012),'f'+s);j(.0122,MX(s*(W/2+.00012),y,-.0066,0,s*Math.PI/2),'l'+s);j(D-.0170,MX(s*((W-.0036)/2+.00012),y,-(D+.0130)/2,0,s*Math.PI/2),'c'+s)}}
 // cantoneras: abrazan las cuatro aristas largas, junto al frente y junto a la espalda
 {const e=[[w-25,h-1.6],[w-24,h+.4],[w-20,h+1.3],[w-3,h+1.3],[w+.9,h-.4],[w+1.9,h-4],[w+1.9,h-20],[w+1,h-25],[w-2,h-27],[w-2,h-1.6]].reverse(),G=cuExt(e,.0270,.0007,1,[],.014,28);for(const z of[-.0410,-D+.0070])for(const s of[1,-1])for(const v of[0,1])B.add(G,CU.azf,s>0?(v?mul(MX(0,H,z+.0270),MX(0,0,0,Math.PI)):MX(0,0,z)):(v?mul(MX(0,H,z),MX(0,0,0,0,0,Math.PI)):mul(MX(0,0,z+.0270),MX(0,0,0,0,Math.PI))))}
 // patas de delante, abiertas, con su eje, cortadas para que asienten en la mesa; y tacos de goma detrás
 {const b=x=>-(EB.y*1000-(27+x)*Math.sin(EB.t))/Math.cos(EB.t)+.05;for(const s of[-1,1]){B.add(cuExt(cuMata([[-8,b(-8)],[-2.4,b(-2.4)],[0,b(0)+3.4],[2.4,b(2.4)],[8,b(8)],[9,-2],[9,4],[-9,4],[-9,-2]],.8),.0080,.0009,1,[],.012,28),CU.azf,mul(MX(s*(W/2-.0052)-.0040,0,-.0270),MX(0,0,0,0,Math.PI/2))).add(cyl(.0026,-.0046,.0046,.0005,18),M.nik,mul(MX(s*(W/2-.0052),.0010,-.0270),MX(0,0,0,0,0,Math.PI/2)))}
  for(const s of[-1,1])B.add(lathe([[0,-.0024],[.0056,-.0024],[.0062,-.0014],[.0062,.0014],[0,.0014]],.0006,24),M.gom,MX(s*(W/2-.0200),0,-D+.0200))}
 // bornes: los del filamento, el de tierra y los de la alta tensión
 for(const [k,c] of[['f1',CU.neg],['f2',CU.neg],['n',M.blu],['p',M.red]])sockIN(B,MX(mm(EB.S[k][0]),mm(EB.S[k][1]),EB.z),c);{const m=mul(MX(mm(EB.S.t[0]),mm(EB.S.t[1]),EB.z),AZ);B.add(ring(.0043,.0066,-.0004,.0016,.0004,32),M.yel,m).add(ring(.0021,.0036,-.0004,.0006,.0002,22),M.gre,m).add(cyl(.0045,-.0006,.00012,.0001,22),M.blk2,m)}
 // cerco de la pantalla
 {const [x,y]=EB.D7;B.add(cuExt(cuRR(-23.5,-13,23.5,13,4.4,6),.0020,.0007,2,[cuRR(-21.2,-10.7,21.2,10.7,2,4).reverse()],.03),CU.gfu,MX(mm(x),mm(y),EB.z-.0004)).add(rbox(.0440,.0230,.0010,.0002,.02),M.blk2,MX(mm(x),mm(y),EB.z+.0000))}
 cuRot(B,.216,.066,9,(x,a,b)=>{const T='#25282d',X=v=>a/2+v,Y=v=>b-(v-12),t=(s,u,v,z,al='center',q=600)=>{x.fillStyle=T;cuT(x,s,X(u),Y(v),z,al,q)};
  t('0…5 kV',EB.K[0],70.6,4.2);t('Fuente de alta tensión',-106,15.4,4.6,'left',700);t('kV',26.4,57.4,7.4,'left',600);t('6,3 V ∼   máx. 3 A',-1,15.4,3.9);
  // arco del mando, cada vez más grueso
  {const [cx,cy]=EB.K,n=30;x.fillStyle=T;x.beginPath();for(let i=0;i<=n;i++){const q=(-42+84*i/n-90)*DEG;x.lineTo(X(cx)+19.6*Math.cos(q),Y(cy)+19.6*Math.sin(q))}for(let i=n;i>=0;i--){const q=(-42+84*i/n-90)*DEG,r=19.3-3.1*Math.pow(i/n,1.1);x.lineTo(X(cx)+r*Math.cos(q),Y(cy)+r*Math.sin(q))}x.closePath();x.fill()}
  // aviso
  x.strokeStyle=T;x.lineJoin='round';x.lineWidth=.75;x.beginPath();x.moveTo(X(63.5),Y(66));x.lineTo(X(74.8),Y(45.6));x.lineTo(X(52.2),Y(45.6));x.closePath();x.stroke();x.fillStyle=T;x.beginPath();[[65.2,61.6],[60.6,54],[63.2,54],[61.9,49.6],[60.8,50.2],[62.4,47],[65,49.9],[63.7,49.9],[66.4,55.6],[63.8,55.6],[67.6,61.6]].forEach(([u,v],i)=>i?x.lineTo(X(u),Y(v)):x.moveTo(X(u),Y(v)));x.closePath();x.fill();t('PELIGRO',63.5,39.6,3.7,'center',700);t('ALTA',63.5,34.4,3.7,'center',700);t('TENSIÓN',63.5,29.2,3.7,'center',700);
  t('0…5 kV ⎓',88,46.6,3.5);t('máx. 2 mA',88,41.8,3.5);t('+',97.4,58.6,5.4);t('−',97.4,28.2,5.4);x.strokeStyle=T;masaS(x,X(EB.S.t[0]),Y(17.4),1.25)},id,MX(0,.0450,EB.z+.0002));
 // espalda: toma de red, con el cajetín de sus fusibles, interruptor y placa (manual de la fuente)
 B.push(MX(0,0,-D,0,Math.PI));B.add(rbox(W-.0170,H-.0180,.0020,.0006,.024),CU.pfr,MX(0,H/2,.0004));for(const s of[-1,1])for(const q of[.0165,H-.0165])tornC(B,mul(MX(s*(W/2-.0150),q,.0014),AZ),.0024,'cruz',M.nik,s*1.7+q*40);{const [x,y]=EBR;B.add(G_IEC,CU.neg,MX(-x,y,.0012));for(const q of[-1,1])tornC(B,mul(MX(-x+q*.0212,y,.0038),AZ),.0019,'cruz',M.nik,q+1);B.add(rbox(.0310,.0112,.0026,.0012,.012),CU.neg,MX(-x,y+.0162,.0025)).add(rbox(.0264,.0072,.0020,.0006,.012),M.pla,MX(-x,y+.0165,.0042)).add(cuTaco(.0070,.0013,.0008),M.blk2,MX(-x,y+.0186,.0051));O.sw=basculaIN(g,B,MX(-x-.0420,y,.0019),mul(ebM,MX(0,0,-D,0,Math.PI),MX(-x-.0420,y,.0019)))}rotulo(B,.0560,.0330,12,(x,w,h)=>{x.fillStyle='#b9bcbd';x.beginPath();x.roundRect?x.roundRect(.2,.2,w-.4,h-.4,1.2):x.rect(.2,.2,w-.4,h-.4);x.fill();x.fillStyle=x.strokeStyle='#23272b';x.lineWidth=.18;x.strokeRect(1.4,1.4,w-2.8,h-2.8);x.textBaseline='alphabetic';x.textAlign='left';['Fuente de alta tensión','230 V ∼  50/60 Hz','Fusibles  2 × T 0,5 A'].forEach((t,i)=>{x.font=(i?'500 2.9px ':'700 3.7px ')+FONT;x.fillText(t,3.6,7+i*5.1)});masaS(x,w-8.5,h-10,1)},'ple'+id,MX(-.0650,.0450,.0016));B.pop();O.red=mul(ebM,MX(...EBR,-D,0,Math.PI));
 B.pop();B.done();
 // pantalla roja de tres cifras
 O.D=new Disp(588,288,(x,a,b,s)=>{const G=x.createLinearGradient(0,0,0,b);G.addColorStop(0,'#26050a');G.addColorStop(1,'#170206');x.fillStyle=G;x.fillRect(0,0,a,b);const k=3.4,on=s!=='off',C=(on?s:'   ').replace(/[.,]/,'');if(on){x.fillStyle='rgba(255,20,40,.15)';x.fillRect(0,0,a,b)}x.shadowColor='rgba(255,50,40,.75)';x.shadowBlur=on?16:0;for(let i=0;i<3;i++){x.save();x.translate(88+i*168,52);x.scale(k,k);seg7(x,0,0,C[i],'#ff4a38','rgba(255,70,60,.05)');x.restore()}x.fillStyle=on?'#ff4a38':'rgba(255,70,60,.05)';x.beginPath();x.arc(88+113,52+50*k,10.5,0,7);x.fill();x.shadowBlur=0});
 dispMesh(g,.0420,.0210,dispMat(O.D.t),ebX(...EB.D7,.0008)).userData.noFit=true;
 // mando: falda estriada y tapa crema con su raya
 {const o=new THREE.Group(),q=new THREE.Group();o.applyMatrix4(ebX(...EB.K));g.add(o);o.add(q);const b=new Body(q);b.add(lathe([[0,.0005],[.0146,.0005],[.0148,.0014],[.0137,.0150],[0,.0150]],.0006,96,{mod:KN(36,.020),r0:.0134,cell:.02}),CU.fal,AZ).add(lathe([[0,.0146],[.0133,.0146],[.0133,.0172],[.0122,.0182],[0,.0184]],.0007,60),CU.cre,AZ).add(rbox(.0008,.0118,.0004,.0001,.01),M.blk2,MX(0,.0063,.01835)).add(rbox(.0008,.0004,.0036,.0001,.01),M.blk2,MX(0,.01335,.0160));b.done();O.k={g:q,B:b,h:.0184}}
 O.ang=v=>-EBA(v)*DEG;O.val=a=>(a+150)/56;return O}
/* ----- clavija recta de seguridad: el cable sale por detrás, en su mismo eje. m: el borne, con el eje z hacia fuera; a: giro ----- */
const clavRec=(B,m,c,a=0)=>{const mt=CLM[c][0],q=mul(m,MX(0,0,0,0,0,a*DEG)),e=.0470;B.add(lathe([[0,.0002],[.0050,.0002],[.0054,.0012],[.0054,.0110],[0,.0110]],.0005,30),mt,mul(q,AZ)).add(rbox(.0112,.0098,.0300,.0016,.012),mt,mul(q,MX(0,0,.0248)));for(let i=0;i<4;i++)B.add(rbox(.0118,.0104,.0016,.0005,.012),mt,mul(q,MX(0,0,.0134+.0032*i)));B.add(lathe([[0,.0385],[.0046,.0385],[.0040,.0425],[.0030,.0460],[.0024,e],[0,e]],.0006,22),mt,mul(q,AZ));
 return {p:V3(0,0,e-.0002).applyMatrix4(q),d:V3(0,0,1).transformDirection(q),c}};
