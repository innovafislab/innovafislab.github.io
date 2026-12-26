
const tag=(o,k)=>{const f=q=>{if(q.isMesh)q.userData.k=k};if(o.traverse)o.traverse(f);else for(const q of o.casters)f(q);return o};
/* ================= pantallas de los aparatos ================= */
// Un lienzo por pantalla: se usa como textura en el aparato y, si hace falta, se copia tal cual en los recuadros de lectura
class Disp{constructor(w,h,draw){this.c=document.createElement('canvas');this.c.width=w;this.c.height=h;this.x=this.c.getContext('2d');this.f=draw;this.t=new THREE.CanvasTexture(this.c);this.t.encoding=THREE.sRGBEncoding;this.t.anisotropy=ANI;this.t.minFilter=THREE.LinearMipMapLinearFilter;this.D=[];this.s=null}
 set(s){if(s===this.s)return false;this.s=s;this.x.clearRect(0,0,this.c.width,this.c.height);this.f(this.x,this.c.width,this.c.height,s);this.t.needsUpdate=true;for(const d of this.D)d.getContext('2d').drawImage(this.c,0,0);return true}
 dom(cls){const d=document.createElement('canvas');d.width=this.c.width;d.height=this.c.height;if(cls)d.className=cls;d.getContext('2d').drawImage(this.c,0,0);this.D.push(d);d._dsp=this;return d}}
// texto de siete segmentos, con el punto o los dos puntos entre cifras; k: tamaño; devuelve el ancho
function seg7Text(x,X,Y,str,k,on,off){x.save();x.translate(X,Y);x.scale(k,k);let u=6;const T=[];for(const c of str){if(c==='.'||c===','){T.push(['.',u-4]);u+=6;continue}if(c===':'){T.push([':',u-2]);u+=11;continue}T.push([c,u]);u+=38}
 for(const [c,p] of T){if(c==='.'){x.fillStyle=on;x.beginPath();x.arc(p-2.2,52,3.5,0,7);x.fill()}else if(c===':'){x.fillStyle=on;x.beginPath();x.arc(p+1.6,16,3.4,0,7);x.arc(p-.8,38,3.4,0,7);x.fill()}else seg7(x,p,0,c,on,off)}x.restore();return u*k}
const seg7W=str=>{let u=6;for(const c of str)u+=c==='.'||c===','?6:c===':'?11:38;return u};
const dispMat=(t,o={})=>new THREE.MeshBasicMaterial(Object.assign({map:t,toneMapped:false},o));
// lámina de pantalla: no recoge luz (la da ella)
function dispMesh(par,w,h,mt,m){const g=new THREE.PlaneGeometry(w,h);const q=new THREE.Mesh(g,mt);if(m)q.applyMatrix4(m);par.add(q);return q}

/* ================= material de laboratorio ================= */
const G_PLUG=lathe([[0,.0002],[.0058,.0002],[.0062,.0012],[.0060,.0050],[.0052,.0065],[.0052,.0150],[.0060,.0165],[.0062,.0220],[.0056,.0260],[.0040,.0280],[.0034,.0400],[.0024,.0410],[0,.0410]],.0005,22),G_SOCK=lathe([[.0064,0],[.0062,.0009],[.0050,.0018],[.0021,.0018],[.0021,-.0010]],.0004,24),G_HOLE=lathe([[.0022,.0002],[0,.0002]],.0001,16);
const PLUGL=.041;
// clavija de 4 mm: el eje z sale del panel; el cable, por su extremo (a PLUGL del panel)
const plugAt=(B,m,mt)=>B.add(G_PLUG,mt,mul(m,AZ));
const sockAt=(B,m,mt)=>B.add(G_SOCK,mt,mul(m,AZ)).add(G_HOLE,M.blk2,mul(m,AZ));
// varilla vertical de acero
const rodV=(B,x,z,y0,y1,r=.005,mt=M.ste)=>B.add(lathe([[0,y0],[r,y0],[r,y1],[0,y1]],.0008,24,{cell:.03}),mt,MX(x,0,z));
// base de tonel: cilindro de fundición con ranura y tornillo de mariposa
const G_WING=(()=>{const s=new THREE.Shape();s.moveTo(-.0045,0);s.lineTo(-.0055,.004);s.bezierCurveTo(-.0075,.009,-.0125,.010,-.0135,.0165);s.bezierCurveTo(-.0140,.0205,-.0095,.0215,-.0070,.0180);s.bezierCurveTo(-.0045,.0145,.0045,.0145,.0070,.0180);s.bezierCurveTo(.0095,.0215,.0140,.0205,.0135,.0165);s.bezierCurveTo(.0125,.010,.0075,.009,.0055,.004);s.lineTo(.0045,0);s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:.0032,bevelEnabled:true,bevelThickness:.0008,bevelSize:.0008,bevelOffset:-.0008,bevelSegments:2,curveSegments:8}).translate(0,0,-.0016),50)})();
// tornillo de mariposa: el eje y es el de la rosca, que entra hacia −y
const wingAt=(B,m,mt=M.nik,L=.014)=>B.add(cyl(.0028,-L,.001,.0003,14),M.nik,m).add(cyl(.0052,-.0002,.0046,.0008,20),mt,m).add(G_WING,mt,mul(m,MX(0,.0030,0)));
function barrelBase(B,x,z,ang,h=.058,r=.0365,rh=.0065){B.push(MX(x,0,z,0,ang));B.add(lathe([[0,.0004],[r-.002,.0004],[r,.0024],[r,h*.70],[r-.0045,h*.76],[r-.0045,h-.003],[r-.0075,h],[rh,h],[rh,h*.32],[0,h*.32]],.0014,56),M.pnt);
 B.add(cyl(.0085,r-.008,r+.004,.0008,24),M.pnt,MX(0,h*.42,0,0,0,-Math.PI/2));wingAt(B,MX(r+.0085,h*.42,0,0,0,-Math.PI/2),M.nik,.012);B.pop()}
// mordaza de mesa: cuerpo en C por delante del canto; x: posición; zf: canto de la mesa; th: grosor del tablero; r: radio de la varilla que sujeta
function tableClamp(B,x,zf,th,o={}){const w=.030,d=.030,z0=zf+d/2+.0024,yT=.020;B.push(MX(x,0,0));B.add(rbox(w,.128,d,.0025,.016),M.las,MX(0,yT-.064,z0));{const y0=o.y0??.0001;B.add(rbox(w,yT-y0,.046,.0022,.014),M.las,MX(0,(yT+y0)/2,zf-.014))}B.add(rbox(w,.018,.050,.0022,.014),M.las,MX(0,-.099,zf-.016));
 B.add(cyl(.0055,-.150,-.050,.0006,20),M.nik,MX(0,0,zf-.022)).add(cyl(.0115,-.0505,-th-.0006,.0012,28),M.nik,MX(0,0,zf-.022));B.add(cyl(.0085,-.158,-.146,.001,22),M.pnt,MX(0,0,zf-.022)).add(cyl(.0032,-.026,.026,.0014,14),M.nik,MX(0,-.152,zf-.022,0,.5,Math.PI/2));
 if(o.wing!==false)wingAt(B,MX(0,-.030,zf+d+.0015,Math.PI/2),M.pnt,.010);B.pop()}
// cable: puntos por los que pasa, con curvas suaves
// un cable tendido sobre la mesa se apoya en ella: la curva nunca baja de su propio radio mientras está encima del tablero (o: libre, para los que no)
class PathM extends Path3{constructor(p,r){super(p);this.r=r}getPoint(t,o){const q=super.getPoint(t,o),h=SCN.hole;if(this.r&&q.y>-.02&&q.x>TBL.x0&&q.x<TBL.x1&&q.z>TBL.z0&&q.z<TBL.z1&&!(h&&q.x>h[0]&&q.x<h[1]&&q.z>h[2]&&q.z<h[3]))q.y=Math.max(q.y,this.r);return q}}
// SCN.fuera(p, r): si la práctica tiene otro obstáculo (una canaleta), saca de él el punto p del eje de un cable de radio r
// Un cable no puede doblarse en ángulo: el trazado se relaja, con los extremos quietos, hasta que ninguna curva es más cerrada de lo que permite su grosor (o.s: cuánto, en metros)
function relaja(c,r,o){const L=c.getLength(),n=Math.min(420,Math.max(24,Math.round(L/.0030))),h=SCN.hole,q=c.getSpacedPoints(n),m=q.length,w=q.map((_,i)=>{const d=Math.min(i,m-1-i)*L/n;return sst(.004,.030,d)}),K=Math.round(2*Math.pow((o.s??(.0045+r*2.6))/(L/n),2)),e=r+.0003,E=SCN.edge,zt=(E?E.z:TBL.z1)+.0012;
 // el tablero es un obstáculo: lo que quede dentro sale por la cara más cercana (la de arriba o el canto)
 const fuera=p=>{if(o.libre||p.y>=e||p.y<-.028||(h&&p.x>h[0]&&p.x<h[1]&&p.z>h[2]&&p.z<h[3]))return;const u=e-p.y,a=p.z-(TBL.z0-.0012-e),b=zt+e-p.z,c=p.x-(TBL.x0-.0022-e),d=TBL.x1+.0022+e-p.x,k=Math.min(a,b,c,d);if(k<=0)return;if(u<=k)p.y=e;else if(k===a)p.z-=a;else if(k===b)p.z+=b;else if(k===c)p.x-=c;else p.x+=d};
 for(let k=0;k<K;k++){let a=q[0].clone();for(let i=1;i<m-1;i++){const b=q[i].clone(),t=.5*w[i];q[i].x+=((a.x+q[i+1].x)/2-b.x)*t;q[i].y+=((a.y+q[i+1].y)/2-b.y)*t;q[i].z+=((a.z+q[i+1].z)/2-b.z)*t;if(w[i]>0){fuera(q[i]);if(SCN.fuera&&!o.libre)SCN.fuera(q[i],r)}a=b}}
 const C=new THREE.CatmullRomCurve3(q);if(SCN.cab)SCN.cab.push({c:C,r});return C} // SCN.cab: la lista en la que se apuntan los cables, para hacer su sombra (somc.js)
const cableAt=(B,p,mt,r=.0021,o={})=>{const c=relaja(new PathM(p,o.libre?0:r+.0001),r,o),L=c.getLength();return B.add(conTapas(new THREE.TubeGeometry(c,Math.min(420,Math.max(40,Math.round(L/(o.paso||.0052)))),r,o.lados||9,false),o.hueca),mt)}; // o: hueca, parte hueca del radio, si es una manguera; paso y lados, para una gruesa y muy curva

// puntos de un cable que va de una clavija a otra tendido en la mesa: sale recto de las dos y la curva es suave. p, q: puntos de salida; d, e: hacia dónde sale en cada uno; k: lo que se abre la curva; r: altura en la mesa; h: metros que tarda en bajar
const tendido=(p,d,q,e,k,r=.002,h=.026)=>{const f=k??p.distanceTo(q)*.42+.016,a=p.clone().addScaledVector(d,f),b=q.clone().addScaledVector(e,f),C=new THREE.CubicBezierCurve3(p,a,b,q),L=C.getLength(),n=Math.max(10,Math.round(L/.010)),o=[],S=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};for(let i=0;i<=n;i++){const u=i/n,c=C.getPointAt(u),y=r+(p.y-r)*(1-S(u*L/h))+(q.y-r)*(1-S((1-u)*L/h));o.push([c.x,y,c.z])}return o};

// recorrido suave por unos puntos, a velocidad constante (u, de 0 a 1): para llevar una pieza de un sitio a otro sin que atraviese nada
const ruta=(P,u)=>new THREE.CatmullRomCurve3(P,false,'centripetal').getPointAt(Math.min(1,Math.max(0,u)));

/* ================= cronómetro de mano ================= */
// 64 × 72 × 18 mm, con pantalla de cristal líquido; apoyado en la mesa, con la pantalla hacia arriba
const lcdInk='#1a2320',lcdOff='rgba(26,35,32,.055)';
const CHR=new Disp(560,200,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c9d3c6');g.addColorStop(1,'#b7c3b4');x.fillStyle=g;x.fillRect(0,0,w,h);const [a,b]=s.split(','),k=2.15,W=seg7W(a)*k+seg7W(b)*k*.72,X=(w-W)/2,Y=46;const v=seg7Text(x,X,Y,a,k,lcdInk,lcdOff);seg7Text(x,X+v+4,Y+52*k*.28,b,k*.72,lcdInk,lcdOff);x.fillStyle=lcdInk;x.beginPath();x.arc(X+v-3,Y+52*k-4,6,0,7);x.fill()});
const chrTxt=t=>{const m=Math.floor(t/60),s=t-60*m,c=Math.floor(s*100+1e-6)/100;return (m<10?'0'+m:m)+':'+(c<10?'0':'')+c.toFixed(2).replace('.',',')};
const CR_OUT=(()=>{const h=[[0,38.5],[12,37],[19.5,33],[25.5,27.5],[29.5,20.5],[31.2,13],[32,4],[31.4,-5],[28.8,-14],[24,-21.6],[17,-27.6],[9,-31],[0,-32]],P=h.map(q=>new THREE.Vector2(q[0],q[1])),Q=P.slice(1,-1).reverse().map(q=>new THREE.Vector2(-q.x,q.y)),c=new THREE.CatmullRomCurve3([...P,...Q].map(q=>V3(q.x,q.y,0)),true,'centripetal');return c.getPoints(84).slice(0,-1).map(q=>[q.x,q.y])})();
// k: el cordón, en milímetros desde el centro (x, z), tendido en la mesa; el lado de abajo del cronómetro mira a +z
function stopwatch(m,k=[[-4,36],[-11,44],[-15,56],[-10,68],[3,73],[15,65],[15,52],[9,43],[4,36]]){const B=new Body(SC),O={B},F=MX(0,0,0,-Math.PI/2),nm=o=>Object.assign({},o);B.push(m);
 const ext=(q,t,b,n)=>{const s=new THREE.Shape(q.map(p=>new THREE.Vector2(mm(p[0]),mm(p[1]))));return crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:n,curveSegments:8}).translate(0,0,b))};
 B.add(ext(CR_OUT,.0160,.0044,4),M.pla,mul(MX(0,.0002,0),F));
 // cara: marco negro de ocho lados, con los rótulos y la pantalla
 const P8=[[-17,26],[17,26],[23.5,19],[23.5,-9],[16,-16],[-16,-16],[-23.5,-9],[-23.5,19]];B.add(ext(P8,.0016,.0004,1),M.blk2,mul(MX(0,.0152,0),F));
 B.add(rbox(.0190,.0100,.0070,.0026,.006,3),M.pla,MX(0,.0084,-.0392)).add(rbox(.0230,.0012,.0024,.0005,.006),M.blk2,MX(0,.0158,-.0315));
 for(const s of[-1,1]){const a=s*.83;B.add(cyl(.0058,.0310,.0424,.0012,26),M.pla,mul(MX(0,.0082,0,0,-a),MX(0,0,0,-Math.PI/2)))}
 B.add(rbox(.0150,.0070,.0050,.0016,.006),M.pla,MX(0,.0052,.0335));B.pop();
 B.add(conTapas(new THREE.TubeGeometry(new Path3(k.map(([x,z],i)=>{const e=Math.min(i,k.length-1-i),v=V3(mm(x),e===0?.0052:e===1?.0030:.0014,mm(z)).applyMatrix4(m);return [v.x,v.y,v.z]})),90,.0013,8,false)),M.gom);B.done();
 const tx=(x,w,h)=>{const K=w/48,X=v=>(v+24)*K,Y=v=>(28-v)*K;x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';const T=(t,a,b,f,c,r=0)=>{x.save();x.translate(X(a),Y(b));x.rotate(r);x.fillStyle=c;x.font='700 '+f*K+'px '+FONT;x.fillText(t,0,0);x.restore()},w1='#eef1f3',bl='#4f86d8';
  T('PARCIAL',-17.3,20.6,1.9,w1,-.79);T('A CERO',-15.9,19.2,1.9,w1,-.79);T('MODO',0,24.0,1.9,w1);T('MARCHA',17.3,20.6,1.9,w1,.79);T('PARO',15.9,19.2,1.9,w1,.79);
  ['D','L','M','X','J','V','S'].forEach((t,i)=>T(t,-12.6+4.2*i,14.9,2.0,bl));
  for(const s of[-1,1]){const g=x.createLinearGradient(0,Y(16),0,Y(-7));g.addColorStop(0,'#c4238f');g.addColorStop(1,'#5a3fc0');x.strokeStyle=g;x.lineWidth=1.1*K;x.lineCap='round';x.beginPath();x.moveTo(X(s*17.2),Y(15.4));x.quadraticCurveTo(X(s*21.4),Y(15.4),X(s*21.4),Y(11.5));x.lineTo(X(s*21.4),Y(-2.6));x.quadraticCurveTo(X(s*21.4),Y(-6.6),X(s*17.2),Y(-6.6));x.stroke();
   x.fillStyle='#737a82';for(let i=0;i<3;i++){x.save();x.translate(X(s*(20.6-3*i)),Y(-8.4-1.9*i));x.rotate(s*-.5);x.fillRect(-.8*K,-1.3*K,1.6*K,2.6*K);x.restore()}}
  T('CRONO',-9.6,-6.9,1.8,w1);T('FECHA',.6,-6.9,1.8,w1);T('HORA',10.2,-6.9,1.8,w1);x.fillStyle=w1;for(const a of[-13.9,-3.6,6.6])x.fillRect(X(a)-.55*K,Y(-6.9)-.75*K,1.1*K,1.5*K);T('RESISTENTE AL AGUA',0,-9.9,1.7,bl)},
 t=canvasTex(1056,968,tx);t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{const c=t.image;tx(c.getContext('2d'),c.width,c.height);t.needsUpdate=true});
 const q=dispMesh(B.g,.048,.044,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}),mul(m,MX(0,.01688,-.006,-Math.PI/2)));q.renderOrder=2;
 O.d=dispMesh(B.g,.0372,.0133,dispMat(CHR.t),mul(m,MX(0,.01692,-.0042,-Math.PI/2)));for(const c of B.casters)c.userData.k='chr';q.userData.k=O.d.userData.k='chr';CHR.set(chrTxt(0));return O}

/* ================= la mesa del laboratorio ================= */
// Tablero laminado azul con canto de goma, como los de los laboratorios de la URJC, sobre un mueble blanco. SCN.edge = {z, t, x}: canto de delante en z y grosor t, si se sujetan mordazas al tablero; x, el canto derecho, si van en ese; SCN.hole: hueco [x0, x1, z0, z1] de un fregadero.
const BANCO=(()=>{const G=new THREE.Group(),E=SCN.edge,HO=SCN.hole,W=TBL.x1-TBL.x0,D=TBL.z1-TBL.z0,cx=(TBL.x0+TBL.x1)/2,cz=(TBL.z0+TBL.z1)/2,t=E?E.t:.030,g4=v=>v.toFixed(4),V2=(a,b)=>'vec2('+g4(a)+','+g4(b)+')';SC.add(G);
 // el dibujo del laminado se calcula una vez, en una imagen de todo el tablero (r: tono; g: roces; b: rugosidad); de cerca se le suma el moteado
 const LAM='vec4 a=texture2D(tN,p*1.3+.21),b=texture2D(tN,p*4.7+.37),e=texture2D(tN,vec2(p.x*.61+p.y*.22,p.y*.57-p.x*.2)+.6);float q=b.b*.55+e.b*.45;vec3 l=vec3(1.+(a.g-.5)*.045+(e.g-.5)*.035+(b.r-.5)*.04,q,(a.g-.5)*.26+(e.g-.5)*.16+q*.12);',tLa=CORTO?(()=>{const w=COARSE?1024:2048,rt=new THREE.WebGLRenderTarget(w,Math.round(w*D/W),{format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false}),m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{tN:{value:NOISE}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D tN;void main(){vec2 p='+V2(TBL.x0,TBL.z0)+'+u*'+V2(W,D)+';'+LAM+'gl_FragColor=vec4(l.r*.5,l.g,l.b+.5,1.);}'}),z=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),o=R3.getRenderTarget();q.frustumCulled=false;z.add(q);R3.setRenderTarget(rt);R3.render(z,new THREE.Camera());R3.setRenderTarget(o);m.dispose();q.geometry.dispose();return rt.texture})():null;
 const top=mat(MESA.col,.43,0,{plane:'t',id:'mesa',nocast:true,uniforms:Object.assign({tLa:{value:tLa}},uFT),head:'uniform sampler2D tRf,tLa;uniform mat4 uRM;uniform float uRk;\n',polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,
  frag:'{vec2 p=vWP.xz;float w=max(fwidth(p.x)+fwidth(p.y),1e-6),f=clamp((.012/w-6.)/14.,0.,1.);'+(CORTO?'vec3 l=textureLod(tLa,(p-'+V2(TBL.x0,TBL.z0)+')/'+V2(W,D)+',log2(w*'+((COARSE?1024:2048)/W*.5).toFixed(1)+')).rgb*vec3(2.,1.,1.)-vec3(0.,0.,.5);':LAM)+'if(f>0.){float c='+(CORTO?'textureLod(tN,p*23.,log2(w*2944.))':'texture2D(tN,p*23.)')+'.r;l.r+=((c-.5)*.16+step(.70,c)*.05-step(c,.30)*.06)*f;}diffuseColor.rgb*=l.r;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.12+.006,l.g*.5);roughnessFactor=clamp(roughnessFactor+l.b,.24,.8);}'});
 // con fregadero, el tablero es un marco alrededor del hueco
 const tab=(()=>{const X=HO?[TBL.x0,HO[0],HO[1],TBL.x1]:[TBL.x0,TBL.x1],Z=HO?[TBL.z0,HO[2],HO[3],TBL.z1]:[TBL.z0,TBL.z1],n=X.length,P=[],N=[],I=[];for(const z of Z)for(const x of X){P.push(x,0,z);N.push(0,1,0)}for(let j=0;j<Z.length-1;j++)for(let i=0;i<n-1;i++){if(HO&&i===1&&j===1)continue;const a=j*n+i,b=a+1,c=a+n,d=c+1;I.push(a,c,b,b,c,d)}return geo(P,N,I)})(),m=new THREE.Mesh(tab,top);G.add(m);
 // el canto de goma; el que queda al otro lado de la mesa no asoma por encima del tablero
 const gm=mat('#3a3d40',.52,0,{nocast:true,id:'canto',vert:'if(!isOrthographic){vec2 h=position.xz-'+V2(cx,cz)+';if(dot(sign(h)*step('+V2(W/2-.004,D/2-.004)+',abs(h)),(cameraPosition-position).xz)<0.)transformed.y-=.003;}',frag:'{vec4 a=texture2D(tN,vec2(vOP.x+vOP.z,vOP.y)*9.);diffuseColor.rgb=mix(vec3('+lin(MESA.col).toArray().map(g4).join(',')+'),diffuseColor.rgb*(.94+.12*a.g),smoothstep(.0009,.0017,-vOP.y));roughnessFactor*=.85+.4*a.r;}'}),mb=mat('#dcdedd',.50,0,{nocast:true,id:'mueble',frag:'{float y=vOP.y+'+g4(t)+',x=vOP.x;vec4 a=texture2D(tN,vec2(vOP.x+vOP.z,vOP.y)*2.3);diffuseColor.rgb*=.95+.08*a.g;if(y>-.42)diffuseColor.rgb*=(1.-.62*exp(y*13.))*(1.-.70*exp(y*90.));float c=abs(fract((x-('+g4(cx)+'))/.46+.5)-.5)*.46;diffuseColor.rgb*=1.-.75*max(1.-smoothstep(.0009,.0020,.23-c),1.-smoothstep(.0009,.0020,abs(y+.165)));}'});
 const st=E?.075:.034,B=new Body(G);B.push(MX(cx,0,cz));B.add(frameSweep([[-.0012,0],[.0004,0],[.0022,-.0016],[.0022,-t+.0016],[.0004,-t],[-.030,-t],[-.030,-t+.002],[-.0012,-t+.002]],W/2,D/2,.006,.0007,.045),gm);
 if(E)for(const s of[-1,1])B.add(rbox(W-.056,.0018,st-.016,.0003,.06),mb,MX(0,-t+.0012,s*(D/2-.028-(st-.016)/2))).add(rbox(st-.016,.0018,D-.056,.0003,.06),mb,MX(s*(W/2-.028-(st-.016)/2),-t+.0012,0)); // la cara de abajo del tablero, hasta detrás de las paredes del mueble
 for(const s of[-1,1])B.add(rbox(W-2*st,.62,.012,.002,s>0?.075:.15),mb,MX(0,-t-.31,s*(D/2-st))).add(rbox(.012,.62,D-2*st,.002,.12),mb,MX(s*(W/2-st),-t-.31,0));B.pop();B.done();
 if(E){const S=new Body(SC);E.x===undefined?S.add(rbox(1.1,E.t-.001,.42,.002,.2),M.gom,MX(0,-E.t/2-.0009,E.z-.2104)):S.add(rbox(.62,E.t-.001,D-.001,.002,.2),M.gom,MX(E.x-.3104,-E.t/2-.0009,cz));S.done();S.tapa=true;for(const q of S.casters){q.layers.set(1);q.userData.noFit=true}} // el tablero da sombra a lo que hay debajo
 G.traverse(q=>{q.userData.noFit=true;q.renderOrder=q===m?800:810});return G})(); // la mesa, después de los aparatos: solo se pinta lo que no tapan
// Rejilla de ranuras en una chapa plana. w: largo de las ranuras (a lo largo de x); n: cuántas (una tras otra a lo largo de y); p: de una a la siguiente; mt: el material de la chapa; m: dónde va, mirando a +z, una décima por delante de la cara. Cada ranura ocupa el 43 % del paso y enseña el canto de la chapa del lado de allá. Lo que tapa cada punto de la pantalla se calcula entero: de lejos se funden en un gris. Hechas con listones, en movimiento hacían aguas y al pararse cambiaban de aspecto
const REJAS=new Map();function rejilla(B,w,n,p,mt,m){const L=w*1.06,g=new THREE.PlaneGeometry(L,n*p,Math.max(1,Math.round(L/.018)),Math.max(1,Math.round(n*p/.018))),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)*2-1)*1.06,u.getY(i)*n-.5);
 let q=REJAS.get(mt);if(!q){const o=mt.userData.o;REJAS.set(mt,q=mat('#000',mt.roughness,mt.metalness,Object.assign({},o,{uv:true,id:(o.id||'')+'rej',head:(o.head||'')+'float rjI(float t,float a,float b){return floor(t)*(b-a)+clamp(fract(t)-a,0.,b-a);}',
  frag:(o.frag||'')+'{float y=vUU.y+.5,w=max(fwidth(y),1e-4),c=(rjI(y+.5*w,.285,.715)-rjI(y-.5*w,.285,.715))/w,e=max(fwidth(vUU.x),1e-4);vec3 P=-vViewPosition,dx=dFdx(P),dy=dFdy(P),r1=cross(dy,normal),V=normalize(vViewPosition);float d=dot(dx,r1),s=d==0.?0.:clamp(.0012*dot(V,dFdx(y)*r1+dFdy(y)*cross(normal,dx))/(d*max(dot(V,normal),.05)),-.43,.43),k=s>0.?(rjI(y+.5*w,.285,.2851+s)-rjI(y-.5*w,.285,.2851+s))/w:(rjI(y+.5*w,.7149+s,.715)-rjI(y-.5*w,.7149+s,.715))/w,x=1.-smoothstep(1.-e,1.+e,abs(vUU.x));c*=x;k*=x;diffuseColor.rgb*=1.-.93*c+.45*k;roughnessFactor=mix(roughnessFactor,1.,c);metalnessFactor*=1.-c;}'})));q.color.copy(mt.color)}
 return B.add(g,q,m)}
const bgSync=()=>{};SC.background=new THREE.Color(dk()?'#0f141a':'#e4e5e2');
