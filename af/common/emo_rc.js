/* ================= cajas y elementos enchufables para montar circuitos ================= */
// Copiados de las fotos de las fichas: caja del conmutador, caja de conexiones de seis nudos, resistencias y condensador en cápsula transparente, caja de los dos condensadores grandes y puente blanco. Usa emo_apa.js y emo_caj.js
const TAU=2*Math.PI;
/* ----- hembrilla de las cajas: aro de níquel a ras y el hueco ----- */
const G_HQ=ring(.0021,.0034,-.0030,.00035,.0003,24),G_HQN=lathe([[.0022,.00022],[0,.00022]],.0001,18);
const hemQ=(B,x,z,h)=>B.add(G_HQ,M.nik,MX(x,h,z)).add(G_HQN,M.blk2,MX(x,h,z));
/* ----- tuerca hexagonal: af, entre caras; el eje, según y; con el canto de arriba rebajado ----- */
const hexG=(af,h)=>{const s=new THREE.Shape(),r=af/Math.sqrt(3)-.0004,b=.0004;for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;i?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r*Math.cos(a),r*Math.sin(a))}s.closePath();return crease(new THREE.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:0,bevelSegments:2}).translate(0,0,b),30).rotateX(-Math.PI/2)};
/* ----- caja del conmutador de dos posiciones. Atrás, los contactos a (izquierda) y b (derecha); delante, el común. El pomo señala el contacto unido al común ----- */
const CO2={w:.1060,d:.0980,h:.0360,sx:.0200,zb:-.0360,zf:.0360,an:38*DEG,sit:{a:[-.0200,-.0360],b:[.0200,-.0360],c:[0,.0360]}};
const G_PIC=(()=>{const s=new THREE.Shape(),r=.0122,L=.0182,t=.0030,a=Math.acos(r/L)*.86;s.absarc(0,0,r,Math.PI/2+a,Math.PI/2-a+TAU,false);s.lineTo(t,L-.0012);s.quadraticCurveTo(t*.6,L,0,L);s.quadraticCurveTo(-t*.6,L,-t,L-.0012);s.closePath();const b=.0010;return crease(new THREE.ExtrudeGeometry(s,{depth:.0190-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:22}).translate(0,0,b),38).rotateX(-Math.PI/2)})(); // el pico, hacia −z
function conmu(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,h,sx,zb,zf,an,sit}=CO2;cajaB(B,w,h,d);
 cajaR(B,w,h,d,(x,X,Y)=>{const S=sx*1000,z=-zb*1000,c=-zf*1000;x.lineWidth=2.9;const L=P=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));x.stroke()};L([[-S,z],[-S,8.5],[-10.6,8.5]]);L([[S,z],[S,8.5],[10.6,8.5]]);L([[0,c],[0,-10]]);
  tx(x,'a',X(-S-8.6),Y(17.6),8.6,'center',700);tx(x,'b',X(S+8.6),Y(17.6),8.6,'center',700);tx(x,'250 V ∼ / 10 A',X(31),Y(-45),3.1,'center',600)},'co2');
 for(const q of Object.values(sit))hemQ(B,q[0],q[1],h);O.cl={};for(const [j,[q,c,a]] of Object.entries(o.cl||{}))O.cl[j]=clav(B,mul(cajaH(...sit[q],h),MX(0,0,.0004)),c,a);
 B.add(cyl(.0060,h-.0005,h+.0012,.0003,24),M.nik);B.done();
 const g=new THREE.Group();O.g.add(g);g.position.y=h+.0010;O.gp=g;const P=O.P=new Cuerpo(g);P.add(G_PIC,ME.neg).add(rbox(.0013,.0005,.0135,.0002,.02),M.wht,MX(0,.0190,-.0098)).add(cyl(.0028,.0186,.0194,.0003,20),M.nik);P.done();
 // u: 0, en a; 1, en b
 O.pon=u=>{g.rotation.y=an*(1-2*u)};O.pon(0);O.cen=()=>hacia(O.W,0,.04,0);return O}
/* ----- caja de conexiones de seis nudos: tres columnas y dos filas. Cada nudo es una pista con cuatro hembrillas; entre las de dos nudos vecinos hay 19 mm, lo que separa las patas de los elementos ----- */
const CN6={w:.1600,d:.1060,h:.0360,cx:[-.0500,0,.0500],xi:.0155,zi:.0095,zo:.0390};
// hembrilla: columna c (0 a 2), lado s (−1 izquierda, 1 derecha), fila f (−1 atrás, 1 delante), e: 1, la de fuera; 0, la de dentro
const cn6=(c,s,f,e)=>cajaH(CN6.cx[c]+s*CN6.xi,f*(e?CN6.zo:CN6.zi),CN6.h);
// o.cl: {nombre: [c, s, f, e, color, hacia dónde sale el cable]}; o.pon(B): elementos que van siempre puestos
function cajaN(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,h,cx,xi,zi,zo}=CN6;cajaB(B,w,h,d);
 cajaR(B,w,h,d,(x,X,Y)=>{x.lineWidth=2.9;const S=xi*1000;for(const c of cx)for(const f of[-1,1]){const C=c*1000,a=Y(-f*zi*1000),b=Y(-f*zo*1000);x.beginPath();x.moveTo(X(C-S),a);x.lineTo(X(C+S),a);x.moveTo(X(C-S),b);x.lineTo(X(C+S),b);x.moveTo(X(C),a);x.lineTo(X(C),b);x.stroke()}tx(x,'250 V ∼ / 10 A',X(-61),Y(-50.2),3.0,'center',600)},'cn6');
 for(const c of cx)for(const s of[-1,1])for(const z of[-zo,-zi,zi,zo])hemQ(B,c+s*xi,z,h);
 if(o.pon)o.pon(B);O.cl={};for(const [j,[c,s,f,e,col,a]] of Object.entries(o.cl||{}))O.cl[j]=clav(B,mul(cn6(c,s,f,e),MX(0,0,.0004)),col,a);
 B.done();O.cen=()=>hacia(O.W,0,.045,0);return O}
/* ----- elementos en cápsula transparente, con dos patas a 19 mm, según z ----- */
const crTra=mat('#dfe7e4',.10,0,{transparent:true,opacity:1,depthWrite:false,nocast:true,id:'crt',order:4,frag:'{vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);float f=1.-abs(dot(normal,V));diffuseColor.a=.09+.58*f*f*f+.05*texture2D(tN,vOP.xy*9.+vOP.z*7.).g;}'}),
 crBor=mat('#eef4f2',.16,0,{transparent:true,opacity:.38,depthWrite:false,nocast:true,id:'crbo',order:5}),crRes=mat('#cfae7f',.36,0,{grain:.000010,gs:.012,cloud:.25,id:'crr'}),crMar=mat('#5b2f18',.40,0,{id:'crm'}),crVer=mat('#2f7a3d',.40,0,{id:'crv'}),crAzu=mat('#2b4f9c',.40,0,{id:'crz'}),crOro=mat('#b58b3c',.34,.45,{id:'cro'}),crAma=mat('#d9bf52',.36,0,{grain:.000012,gs:.014,cloud:.35,id:'cra'});
// caja, tapa y patas; f(x, W, H): lo que va impreso en la tapa, en blanco sobre negro (milímetros). o.blanca: al revés, en negro sobre blanco
function capsula(B,w,l,h,f,id,o={}){const g=.0013,y0=.0006;for(const s of[-1,1]){B.add(rbox(g,h-.0016,l,.0003,.02),crTra,MX(s*(w-g)/2,y0+(h-.0016)/2,0)).add(rbox(w-2*g,h-.0016,g,.0003,.02),crTra,MX(0,y0+(h-.0016)/2,s*(l-g)/2));
  // pata: clavija de 4 mm que atraviesa el fondo, con su collar, su terminal y su tuerca
  B.add(cyl(.0019,-.0140,.0030,.0005,16),M.nik,MX(0,0,s*CN6.zi)).add(cyl(.0034,.0020,.0032,.0002,22),M.nik,MX(0,0,s*CN6.zi)).add(hexG(.0055,.0024),M.bra,MX(0,.0032,s*CN6.zi)).add(cyl(.0015,.0050,.0076,.0003,14),M.nik,MX(0,0,s*CN6.zi))}
 B.add(rbox(w-2*g,.0014,l-2*g,.0002,.02),crTra,MX(0,y0+.0010,0));
 // cantos del plástico: ahí se ve blanquecino
 for(const s of[-1,1]){for(const q of[-1,1])B.add(rbox(g,h-.0018,g,.0004,.03),crBor,MX(s*(w-g)/2,y0+(h-.0016)/2,q*(l-g)/2));B.add(rbox(g,.0009,l-2*g,.0003,.03),crBor,MX(s*(w-g)/2,y0+.0005,0)).add(rbox(w-2*g,.0009,g,.0003,.03),crBor,MX(0,y0+.0005,s*(l-g)/2))}
 B.add(rbox(w,.0016,l,.0005,.01),o.blanca?M.wht:ME.neg,MX(0,h-.0002,0));
 rotulo(B,w-.0012,l-.0012,16,(x,W,H)=>{x.fillStyle=x.strokeStyle=o.blanca?'#1d2024':'#f1f1ec';f(x,W,H)},id,MX(0,h+.00064,0,-Math.PI/2));return B}
// resistencia de 1 MΩ: marrón, negro, verde y oro
function resE(B,m,t='1 MΩ',id='1M',o={}){const h=.0325;B.push(m);capsula(B,.0186,.0342,h,(x,W,H)=>{const c=W/2,d=H/2,a=5.4,b=9.6;x.lineWidth=1.5;x.strokeRect(c-a,d-b,2*a,2*b);x.beginPath();x.moveTo(c,1.2);x.lineTo(c,d-b);x.moveTo(c,d+b);x.lineTo(c,H-1.2);x.stroke();x.save();x.translate(c,d);x.rotate(-Math.PI/2);x.textBaseline='alphabetic';tx(x,t,0,-.5,4.6,'center',700);tx(x,'1 W',0,4.4,3.9,'center',700);x.restore()},'re'+id,o);
 const y=.0172,R=.0025,L=.0058;B.push(MX(0,y,0,Math.PI/2));B.add(lathe([[0,-L],[R*.80,-L],[R*1.12,-L+.0014],[R*1.12,-L+.0028],[R,-L+.0038],[R,L-.0038],[R*1.12,L-.0028],[R*1.12,L-.0014],[R*.80,L],[0,L]],.0007,22),crRes);
 for(const [z,mt,r] of[[L-.0021,crMar,R*1.12],[.0014,ME.neg,R],[-.0007,t[1]==='0'?crAzu:crVer,R],[-L+.0021,crOro,R*1.12]])B.add(cyl(r+.00007,z-.00055,z+.00055,.00005,22),mt);B.pop();
 for(const s of[-1,1])B.add(tube([[0,.0070,s*CN6.zi],[0,.0125,s*(CN6.zi+.0009)],[0,.0164,s*(CN6.zi-.0002)],[0,y,s*(L+.0014)],[0,y,s*(L-.0010)]],.00036,20,6),M.nik);B.pop();return B}
// condensador de película en su cápsula grande. t: capacidad; v: tensión máxima
function capE(B,m,t='4,7 µF',v='250 V',id='c47'){const w=.0400,l=.0460,h=.0460;B.push(m);capsula(B,w,l,h,(x,W,H)=>{x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/2);const L=H/2,a=8.2;x.lineWidth=1.8;x.beginPath();x.moveTo(-L+1.4,0);x.lineTo(-2.0,0);x.moveTo(2.0,0);x.lineTo(L-1.4,0);x.stroke();x.lineWidth=2.2;x.beginPath();x.moveTo(-2.0,-a);x.lineTo(-2.0,a);x.moveTo(2.0,-a);x.lineTo(2.0,a);x.stroke();x.textBaseline='alphabetic';tx(x,t,-(L+3.4)/2,-4.2,5.6,'center',700);tx(x,v,(L+3.4)/2,-4.2,5.0,'center',700);x.restore()},id);
 // cuerpo amarillo, de película enrollada y aplastada, con su impresión
 B.add(rbox(.0190,.0270,.0315,.0050,.007,4),crAma,MX(0,.0245,0));rotulo(B,.0240,.0200,20,(x,W,H)=>{x.fillStyle='#2a2414';tx(x,t,W/2,8.2,5.2,'center',700);tx(x,'± 5 %',W/2,13.4,3.6,'center',600);tx(x,v,W/2,18.0,3.6,'center',600)},id+'c',MX(.00962,.0250,0,0,Math.PI/2));rotulo(B,.0240,.0200,20,(x,W,H)=>{x.fillStyle='#2a2414';tx(x,t,W/2,8.2,5.2,'center',700);tx(x,'± 5 %',W/2,13.4,3.6,'center',600);tx(x,v,W/2,18.0,3.6,'center',600)},id+'c',MX(-.00962,.0250,0,0,-Math.PI/2));
 for(const s of[-1,1])B.add(tube([[0,.0070,s*CN6.zi],[0,.0092,s*(CN6.zi+.0030)],[0,.0100,s*.0180],[0,.0150,s*.0194],[0,.0230,s*.0186],[0,.0245,s*.0152]],.00042,30,6),M.nik);B.pop();return B}
/* ----- puente blanco de cortocircuito: dos patas a 19 mm, según x, en un taco con resalte para cogerlo. Origen: la base del taco ----- */
const PUE={l:.0300,w:.0110,h:.0072,g:.0066,p:.0165};
function puente(B,m){B.push(m);B.add(rbox(PUE.l,PUE.h,PUE.w,.0011,.008,3),ME.bla,MX(0,PUE.h/2,0)).add(rbox(.0176,PUE.g+.0020,.0078,.0012,.008,3),ME.bla,MX(0,PUE.h+PUE.g/2-.0010,0));for(const s of[-1,1])B.add(lathe([[0,-PUE.p],[.0012,-PUE.p],[.0017,-PUE.p+.0014],[.0017,-.0142],[.00205,-.0098],[.00205,-.0066],[.0017,-.0026],[.0017,.0004],[0,.0004]],.0005,20),M.nik,MX(s*CN6.zi,0,0));B.pop();return B}
/* ----- caja de los dos condensadores de 32 µF: dos botes de aluminio de pie, sujetos arriba por una pletina de plástico con sus tuercas y una varilla roscada. Cada bote une su pista de delante con la de atrás; con los dos puentes puestos quedan en paralelo ----- */
const B32={w:.1060,d:.1270,h:.0360,x:.0270,R:.0188,H:.1500,xe:.0330,xi:.0095,z:.0510,xl:.0200};
// hembrilla: lado s (−1 izquierda, 1 derecha), fila f (−1 atrás, 1 delante), e: 1, la de fuera; 0, la de dentro
const b32=(s,f,e)=>cajaH(s*(e?B32.xe:B32.xi),f*B32.z,B32.h);
const crBot=mat('#e6e8e9',.40,.90,{id:'crb',cloud:.20,scr:.35,frag:'{vec2 q=vec2(abs(vOP.x)-'+B32.x.toFixed(4)+',vOP.z);float a=atan(q.y,q.x),y=vOP.y;float v=texture2D(tN,vec2(a*3.1+step(0.,vOP.x)*.37,y*.9)).a,v2=texture2D(tN,vec2(a*7.3+.2,y*2.3)).r,v3=texture2D(tN,vec2(a*.62+step(0.,vOP.x)*.21,y*3.7)).g;roughnessFactor*=.74+.42*v+.22*v2;diffuseColor.rgb*=.90+.12*v2;normal=bumpN(normal,-vViewPosition,(v3-.5)*.00052+(v-.5)*.00003);}'});
const rotCil=(B,R,w,h,k,f,id,m)=>{const W=Math.round(w*1000*k),H=Math.round(h*1000*k),t=canvasTex(W,H,(x,a,b)=>{x.clearRect(0,0,a,b);x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000);x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;return B.add(new THREE.CylinderGeometry(R,R,h,20,1,true,-w/R/2,w/R),mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rz'+id,order:3}),m)};
function caja32(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,h,x:xb,R,H,xe,xi,z,xl}=B32,y0=h+.0006;cajaB(B,w,h,d);
 cajaR(B,w,h,d,(x,X,Y)=>{x.lineWidth=2.9;const k=q=>q*1000;for(const f of[-1,1])for(const s of[-1,1]){x.beginPath();x.moveTo(X(s*k(xi)),Y(-f*k(z)));x.lineTo(X(s*k(xe)),Y(-f*k(z)));x.moveTo(X(s*k(xl)),Y(-f*k(z)));x.lineTo(X(s*k(xl)),Y(-f*14));x.stroke()}},'b32');
 for(const f of[-1,1])for(const s of[-1,1])for(const e of[xi,xe])hemQ(B,s*e,f*z,h);
 // botes (o.gir: hacia dónde miran sus letras): reborde abajo, hombro redondo arriba, espárrago con su tuerca
 for(const s of[-1,1]){B.push(MX(s*xb,y0,0));B.add(lathe([[0,0],[R-.0010,0],[R+.0007,.0012],[R+.0007,.0030],[R,.0044],[R,H-.0040],[R-.0014,H-.0008],[R-.0050,H],[0,H]],.0009,72),crBot);
  rotCil(B,R+.00008,.0540,.0760,11,(x,W,Hh)=>{x.fillStyle='#22262a';const c=W/2;tx(x,'32 µF',c,14,12.5,'center',700);tx(x,'± 5 %',c,23,6.4,'center',600);tx(x,'250 V ∼   50/60 Hz',c,34,4.9,'center',600);tx(x,'Dieléctrico metalizado',c,42,4.3,'center',600);tx(x,'−25 … 85 °C',c,49,4.3,'center',600);x.strokeStyle='#22262a';x.lineWidth=.6;x.beginPath();x.moveTo(c-9,60);x.lineTo(c-1.6,60);x.moveTo(c+1.6,60);x.lineTo(c+9,60);x.stroke();x.lineWidth=1.1;x.beginPath();x.moveTo(c-1.6,55.5);x.lineTo(c-1.6,64.5);x.moveTo(c+1.6,55.5);x.lineTo(c+1.6,64.5);x.stroke()},'bt',MX(0,H*.54,0,0,(o.gir||0)+s*.06));B.pop()}
 // pletina con las puntas redondas
 const yp=y0+H,tp=.0052;{const s=new THREE.Shape(),r=.0195,a=.0310;s.absarc(a,0,r,-Math.PI/2,Math.PI/2,false);s.absarc(-a,0,r,Math.PI/2,Math.PI*1.5,false);s.closePath();const b=.0006;B.add(crease(new THREE.ExtrudeGeometry(s,{depth:tp-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:20}).translate(0,0,b),36).rotateX(-Math.PI/2),ME.gri,MX(0,yp,0))}
 for(const s of[-1,1])B.add(cyl(.0118,yp+tp,yp+tp+.0014,.0003,34),M.nik,MX(s*xb,0,0)).add(hexG(.0180,.0078),M.nik,MX(s*xb,yp+tp+.0014,0,0,s*.35)).add(cyl(.0058,yp+tp+.0050,yp+tp+.0118,.0006,26),M.aluv,MX(s*xb,0,0));
 // varilla del centro, con sus tuercas
 B.add(rosca(.0020,.0024,h-.0010,yp+.0002,.0010,{n:16,q:6}),M.nik).add(cyl(.0056,yp+tp,yp+tp+.0010,.0002,26),M.nik).add(hexG(.0080,.0040),M.nik,MX(0,yp+tp+.0010,0,0,.2)).add(cyl(.0024,yp+tp+.0040,yp+tp+.0110,.0005,16),M.nik).add(cyl(.0062,h,h+.0011,.0002,26),M.nik).add(hexG(.0080,.0040),M.nik,MX(0,h+.0011,0,0,.5));
 O.cl={};for(const [j,[s,f,e,c,a]] of Object.entries(o.cl||{}))O.cl[j]=clav(B,mul(b32(s,f,e),MX(0,0,.0004)),c,a);
 B.done();O.cen=()=>hacia(O.W,0,.105,0);O.alto=yp+tp+.0118;return O}
