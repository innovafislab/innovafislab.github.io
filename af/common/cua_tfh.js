/* ================= el tubo de Franck-Hertz de mercurio y el interior de su estufa: lo que se ve por las dos ventanas (prácticas de Cuántica) ================= */
// Copiado de las fotografías del fabricante: el tubo montado en la espalda de su placa y la estufa abierta. Lo usa cua-fra/a.js, que define HO, HB, HT, HTX y hoX
// Los materiales de dentro van más claros que los de fuera: a través de la ventana, el ojo se acostumbra a la penumbra
const TFH=(()=>{const q=(c,r,m,o,k=2.2)=>{const a=mat(c,r,m,Object.assign({cloud:.3},o));a.color.r*=k;a.color.g*=k*1.13;a.color.b*=k*1.42;return a};return { // la luz que entra viene ya teñida por la madera de la mesa: se compensa
 pla:q('#c3c6c9',.46,.10,{brush:2,scr:.35,id:'tfp'},3.1),    // espalda de la placa: aluminio cepillado
 nik:q('#c4c1b9',.27,.62,{scr:.35,id:'tfn'},2.9),            // bornas, abrazadera y piezas de níquel
 hil:q('#57534e',.42,.35,{id:'tfh'},2.2),                    // hilos y colector, oscurecidos por el calor
 cer:q('#ece9e1',.55,0,{grain:.00002,gs:.02,id:'tfc'},2.0),  // cerámica
 tos:q('#8a6246',.62,0,{cloud:.6,id:'tft'},2.2),             // columna del cátodo, tostada
 cob:q('#c07a45',.36,.45,{cloud:.5,scr:.4,id:'tfb'},3.0),    // tira de cobre que pone a tierra la abrazadera
 res:q('#4a3c34',.50,.15,{cloud:.5,scr:.2,id:'tfr'},2.4)}})();// resistencia
// chapa de dentro: acero pardo, oxidado por el calor, con manchas y más negro hacia las esquinas y el techo. CHG: el grueso de las ventanas
const [CHQ,CHG]=[['#4d423c',1],['#5d5047',0]].map(([c,u])=>{const m=mat(c,.46,.12,u?{grain:.00003,gs:.022,cloud:.5,scr:.25,uv:true,id:'chq',frag:'{vec4 a=texture2D(tN,vUU*vec2(.62,.80)+.21),b=texture2D(tN,vUU*vec2(1.9,2.3)+.63);float t=clamp((a.g-.5)*1.5+(b.r-.5)*.7+.5,0.,1.);diffuseColor.rgb*=mix(vec3(.62,.60,.62),vec3(1.34,1.13,.97),t);vec2 e=min(vUU,1.-vUU);diffuseColor.rgb*=.46+.54*smoothstep(0.,.20,min(e.x,e.y));roughnessFactor=mix(.36,.62,t);}'}:{cloud:.5,scr:.3,id:'chg'});m.color.r*=2.4;m.color.g*=2.75;m.color.b*=3.3;return m});
// vidrio del tubo. Refleja lo que de verdad hay dentro de la estufa: las paredes pardas y, en su sitio, las dos ventanas con el laboratorio detrás. En medio lleva el velo gris que deja el metal evaporado
// a, e, p, k: velo, canto, lo estrecho que es y brillo; de: cuánto velo gris; glow: la luz del cátodo o de la descarga
const tfhVid=(o={})=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:o.side??THREE.FrontSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
 uniforms:{tEC:EC,tN:{value:NOISE},uVa:{value:new THREE.Vector4(o.a??.03,o.e??.5,o.p??3,o.k??1)},uDe:{value:o.de??0},uVg:o.glow||{value:V3()},uO:{value:V3(HTX.x,0,HTX.z)}},
 vertexShader:'uniform vec3 uO;varying vec3 vL,vE,vN;varying mat3 vM;void main(){vM=mat3(modelMatrix);vL=position+uO;vE=(cameraPosition-modelMatrix[3].xyz)*vM+uO;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:(CUBO?'#define LEC(d,l) textureLod(tEC,d,l).rgb\n':'#define LEC(d,l) vec3(1.)\n')+'uniform samplerCube tEC;uniform sampler2D tN;uniform vec4 uVa;uniform vec3 uVg;uniform float uDe;varying vec3 vL,vE,vN;varying mat3 vM;'+CUTG+
 // lo que se ve desde el punto p en la dirección d: una de las ventanas, o la chapa
 `float ven(vec2 h){vec2 e=smoothstep(vec2(.0300,.0560),vec2(.0268,.0528),abs(h));return e.x*e.y;}
vec3 den(vec3 p,vec3 d,float l){float w=0.;if(d.x<0.){float t=(${(-HO.W/2+.006).toFixed(4)}-p.x)/d.x;w=ven(p.zy+t*d.zy-vec2(${(-HO.D/2).toFixed(4)},${(HB+.138).toFixed(4)}));}if(d.z<0.){float t=(${(-HO.D+.006).toFixed(4)}-p.z)/d.z;w=max(w,ven(p.xy+t*d.xy-vec2(0.,${(HB+.138).toFixed(4)})));}
 vec3 c=mix(vec3(.050,.034,.024),vec3(.30,.31,.32),smoothstep(.55,.95,d.z));return mix(c,LEC(vM*d,l)*1.7+.75,w);}
void main(){vec3 V=normalize(vE-vL),N=normalize(vN);if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=.043+.957*pow(1.-c,5.);F=2.*F/(1.+F);vec3 r=den(vL,reflect(-V,N),1.)*F*uVa.w,b=den(vL,normalize(-V*.50+N*.9),3.)*vec3(.80,.86,.84)*.75;
 float q=pow(1.-c,uVa.z)*uVa.y,a=clamp(q+uVa.x*(1.-q),0.,1.),lu=exp(-pow((vL.y-${HTX.yk.toFixed(4)})/.013,2.));vec3 o=cuT(b)*a,G=uVg*lu;
 if(uDe>0.){float u=atan(vN.x,vN.z)*.16,n=texture2D(tN,vec2(u,vL.y*3.1)).r,g=smoothstep(.166,.186,vL.y)*(1.-smoothstep(.205,.226+.010*n,vL.y))*(.35+.65*smoothstep(.25,.75,texture2D(tN,vec2(u*.7+.3,vL.y*1.3)).g)),s=uDe*g*(.55+.45*(1.-c));o=mix(o,cuT(vec3(.150,.146,.142)+G*.5),s*(1.-a));a=1.-(1.-a)*(1.-s);}
 gl_FragColor=vec4(o+cuT(r+G*(1.+1.5*q)+.55)-cuT(vec3(.55)),a);}`});
// malla de la rejilla: hilos cruzados cada 0,55 mm; de lejos, un velo
const tfhRej=glow=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,uniforms:{uVg:glow},vertexShader:'varying vec2 q;void main(){q=position.xz/.00055;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform vec3 uVg;'+CUTG+'float h(float x,float w){float d=.5-abs(fract(x)-.5);return mix(clamp((.115-d)/max(w,1e-4)+.5,0.,1.),.23,smoothstep(.35,.9,w));}void main(){vec2 w=fwidth(q);float a=1.-(1.-h(q.x,w.x))*(1.-h(q.y,w.y));gl_FragColor=vec4(cuT(vec3(.36,.34,.31)+uVg*2.2),a*.95);}'});
// chapas y resistencia de la estufa por dentro. B: cuerpo de la estufa, en su sistema
function tfhDentro(B){const {W,D,H}=HO,q=.0125,x=W/2-q,y0=HB+q,y1=HT-q;
 // resistencia tubular: cinco tramos con sus horquillas, a un centímetro del suelo; los extremos bajan a la base
 {const p=[],s=.0215,y=y0+.0125,X=.0480,z0=-.0380;p.push([-X-.0090,y0-.004,z0+.0030],[-X-.0080,y-.0040,z0+.0024],[-X-.0030,y,z0]);for(let i=0;i<5;i++){const e=i%2?-1:1,z=z0-s*i;for(let k=1;k<=4;k++)p.push([e*(-X+2*X*k/4),y,z]);if(i<4)for(let k=1;k<6;k++){const t=k/6*Math.PI;p.push([e*(X+s/2*Math.sin(t)),y,z-s/2+s/2*Math.cos(t)])}}p.push([X+.0040,y,z0-4*s-.0010],[X+.0090,y-.0050,z0-4*s-.0020],[X+.0100,y0-.004,z0-4*s-.0024]);B.add(tube(p,.0038,230,9),TFH.res);
  // sus dos soportes, en el suelo
  for(const u of[-.0300,.0300])B.add(rbox(.0030,.0100,.1010,.0004,.02),TFH.hil,MX(u,y0+.0048,z0-2*s))}
 // sonda de temperatura, en la pared de la derecha
 B.add(cyl(.0019,0,.0300,.0006,16),TFH.nik,mul(MX(x-.0040,.2300,-.1330),MX(0,0,0,0,0,0))).add(rbox(.0060,.0050,.0070,.0006,.01),TFH.nik,MX(x-.0028,.2360,-.1330)).add(tube([[x-.0040,.2300,-.1330],[x-.0044,.1900,-.1340],[x-.0036,.1300,-.1380],[x-.0040,y0,-.1390]],.0010,30,6),TFH.cer)}
// el tubo y todo lo que lleva la espalda de la placa. B: cuerpo de la estufa; T: grupo con el origen en el eje del tubo; O: donde se dejan las piezas que cambian
function tfhTubo(B,T,O){const {x,z,y0,y1,r,yk,yg,ye}=HTX,zp=HZ-.0024,Z=zp-z,L=TFH,yS=k=>HT-.0030-mm(HSK[k][1]),xS=k=>mm(HSK[k][0]),DE=MX(0,0,0,0,Math.PI); // Z: distancia del eje a la espalda de la placa; DE: mirando hacia dentro
 B.add(rbox(.1546,.2124,.0008,.0002,.0130),L.pla,MX(0,(HT-.0125+HB+.0305)/2,zp-.0005));
 // espalda de cada borne: disco de porcelana y sus dos tornillos
 for(const k of['E','A','F','K']){const m=mul(MX(xS(k),yS(k),zp-.0008),DE);B.add(lathe([[0,0],[.0054,0],[.0054,.0030],[.0046,.0040],[0,.0040]],.0006,30),L.cer,mul(m,AZ));for(const s of[-1,1])tornC(B,mul(m,k==='A'?MX(0,s*.0088,0):MX(s*.0088,0,0),AZ),.0026,'cruz',L.nik,s+k.charCodeAt(0))}
 B.push(MX(x,0,z));
 // borna: taco de níquel con dos tornillos hundidos que miran hacia dentro; v: de pie o tumbada
 const bor=(u,v,w,pie,l=.0160)=>{const a=pie?[.0056,l,.0056]:[l,.0056,.0056];B.add(rbox(...a,.0005,.01),L.nik,MX(u,v,w));for(const s of[-1,1]){const m=mul(MX(u+(pie?0:s*l*.30),v+(pie?s*l*.30:0),w-.0028),DE,AZ);B.add(discoIN(.0019,.0001,18),L.hil,m).add(ring(.0013,.0019,-.0002,.0003,.0001,18),L.nik,m)}};
 // hilo de la espalda del borne a su borna
 const hi=(k,...p)=>B.add(tube([[xS(k)-x,yS(k),Z-.0040],...p],.0006,26,6),L.nik);
 // cuello de cerámica, por donde sale el colector, y su borna
 B.add(lathe([[0,y1-.0012],[.0037,y1-.0012],[.0037,y1+.0288],[.0030,y1+.0300],[0,y1+.0300]],.0005,34),L.cer).add(lathe([[0,y1+.0298],[.0040,y1+.0298],[.0040,y1+.0330],[.0016,y1+.0344],[0,y1+.0344]],.0005,26),L.nik).add(cyl(.0006,y1+.0340,y1+.0400,.0001,10),L.hil);
 bor(0,y1+.0465,0,true);hi('E',[.0010,yS('E')+.0020,Z*.62],[.0022,y1+.0500,.0100],[.0012,y1+.0515,.0026]);
 // abrazadera de acero, con sus dos brazos a la placa, y la tira de cobre que la une a tierra
 {const y=y1-.0125,h=.0058;B.add(ring(r+.0002,r+.0007,y-h,y+h,.0002,56),L.nik);for(const s of[-1,1])B.add(rbox(.0005,2*h,Z+.0004,.0002,.012),L.nik,MX(s*(r+.0005),y,Z/2)).add(rbox(.0090,2*h,.0005,.0002,.012),L.nik,MX(s*(r+.0048),y,Z-.0012));
  const p=[[r+.0012,y+.0010,Z*.30],[r+.0040,y+.0070,Z*.42],[r+.0100,y+.0190,Z*.60],[r+.0160,y+.0290,Z*.82],[r+.0180,y+.0320,Z-.0020]];for(const d of[-.0011,0,.0011])B.add(tube(p.map(([a,b,c])=>[a,b+d*.4,c+d]),.0007,34,6),L.cob);B.add(cyl(.0042,0,.0022,.0004,6),mat('#a8834a',.35,.8,{cloud:.4,id:'lat'}),mul(MX(r+.0182,y+.0322,Z-.0010),DE,AZ))}
 // colector: platillo con el borde hacia arriba, colgado de su varilla, que baja doblada
 B.add(lathe([[0,ye],[.0080,ye],[.0084,ye+.0004],[.0084,ye+.0028],[.0080,ye+.0028],[.0079,ye+.0007],[0,ye+.0007]],.0002,44),L.hil).add(tube([[0,y1-.0010,0],[0,ye+.0160,0],[-.0008,ye+.0090,0],[.0004,ye+.0040,0],[0,ye+.0006,0]],.0006,30,7),L.hil).add(cyl(.0014,ye+.0006,ye+.0017,.0003,14),L.nik);
 // rejilla: aro con la malla tensada; su varilla sale por el brazo de la derecha hasta la borna A
 B.add(ring(.0112,.0120,yg-.0004,yg+.0004,.0001,52),L.nik).add(cyl(.0006,.0112,.0290,.0001,10),L.hil,mul(MX(0,yg,0),MX(0,0,0,0,0,-Math.PI/2))).add(cyl(.0010,.0118,.0200,.0003,12),L.hil,mul(MX(0,yg,0),MX(0,0,0,0,0,-Math.PI/2)));
 bor(.0360,yg,0,false);hi('A',[xS('A')-x,yS('A')+.0010,Z*.55],[.0400,yg-.0034,.0060],[.0400,yg-.0024,.0010]);
 // cátodo: cazoleta de níquel con un orificio, su columna tostada y los dos soportes, que son también los hilos del filamento
 B.add(lathe([[.0017,yk-.0005],[.0052,yk-.0010],[.0052,yk-.0078],[.0056,yk-.0078],[.0056,yk-.0004],[.0052,yk],[.0017,yk]],.0002,40),L.nik).add(rbox(.0136,.0004,.0074,.0001,.01),L.nik,MX(.0002,yk-.0092,0)).add(cyl(.0019,yk-.0260,yk-.0092,.0003,20),L.tos).add(cyl(.0028,yk-.0112,yk-.0094,.0003,20),L.cer).add(rbox(.0094,.0070,.0003,.0001,.01),L.nik,MX(0,yk-.0140,.0034));
 for(const [s,t] of[[-1,yk-.0020],[1,yk-.0090]])B.add(tube([[s*.0068,t,0],[s*.0068,yk-.0160,0],[s*.0064,y0+.0290,0],[s*.0056,y0+.0170,0],[s*.0074,y0+.0060,0],[s*.0082,y0-.0010,0],[s*.0094,y0-.0062,.0010],[s*.0140,y0-.0098,.0080],[s*.0196,y0-.0104,.0220]],.0006,64,7),L.hil);
 B.add(rbox(.0018,.0034,.0010,.0002,.01),L.hil,MX(-.0061,yk-.0036,0));
 for(const [k,s] of[['F',-1],['K',1]]){bor(s*.0208,y0-.0118,.0238,true,.0110);hi(k,[s*.0206,yS(k)-.0004,Z*.70],[s*.0208,y0-.0074,.0300],[s*.0208,y0-.0080,.0250])}
 // anilla del metal que limpia el vacío, en su hilo, y unas gotas de mercurio en el fondo
 B.add(new THREE.TorusGeometry(.0026,.0005,8,26).rotateX(1.1),L.nik,MX(.0016,yk-.0190,-.0098)).add(tube([[.0016,yk-.0179,-.0076],[.0034,yk-.0210,-.0046],[.0064,yk-.0236,0]],.0003,14,5),L.hil);
 for(const [a,b,k] of[[.0060,.0098,1.3],[-.0090,.0080,1],[.0030,-.0126,.8],[-.0040,-.0122,1.1],[.0112,-.0050,.7]])B.add(new THREE.SphereGeometry(.0009*k,12,8).scale(1,.7,1),M.ste,MX(a,y0+.0012,b));
 B.pop();
 // vidrio: la ampolla, con su canto redondo; el pie, metido hacia dentro como el de una bombilla, con la espiga por la que se hizo el vacío; y el brazo de la rejilla
 const g=O.uG={value:V3()},vi=(q,o,n)=>vidMesh(T,q,tfhVid(Object.assign({glow:g},o)),n),
  am=lathe([[.0110,y0+.0006],[r-.0026,y0],[r-.0006,y0+.0014],[r,y0+.0040],[r,y1-.0085],[r-.0016,y1-.0040],[r-.0052,y1-.0010],[.0060,y1-.0002],[.0038,y1]],.0012,56,{cell:.02});
 vi(am,{side:THREE.BackSide,a:.03,e:.42,p:2.6,de:.60},108);vi(am,{a:.03,e:.52,p:3,de:.60},112);
 vi(lathe([[r-.0030,y0+.0004],[.0118,y0+.0040],[.0114,y0+.0200],[.0106,y0+.0270],[.0080,y0+.0322],[.0044,y0+.0346],[.0021,y0+.0352],[.0021,y0+.0100],[.0021,y0-.0080],[.0017,y0-.0126],[.0004,y0-.0160]],.0010,40,{cell:.02}),{a:.04,e:.55,p:2.4,side:THREE.DoubleSide},109);
 vi(lathe([[.0074,r-.0030],[.0064,r+.0010],[.0064,r+.0062],[.0052,r+.0090],[.0024,r+.0106],[.0008,r+.0112]],.0010,34,{cell:.02}).applyMatrix4(mul(MX(0,yg,0),MX(0,0,0,0,0,-Math.PI/2))),{a:.04,e:.60,p:2.4,side:THREE.DoubleSide},110);
 vi(cyl(.0012,ye+.0190,y1-.0020,.0004,16),{a:.05,e:.60,p:2},109);
 // malla de la rejilla
 {const q=new THREE.Mesh(new THREE.CircleGeometry(.0114,40).rotateX(-Math.PI/2).translate(0,yg,0),tfhRej(g));q.renderOrder=109;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};T.add(q)}
 // el cátodo encendido: lo que se ve por el orificio y, por debajo de la cazoleta, el filamento
 O.cat=new THREE.Group();const mc=new THREE.MeshBasicMaterial({color:0x553322,toneMapped:false});O.cat.material=mc;for(const q of[new THREE.CircleGeometry(.0018,24).rotateX(-Math.PI/2).translate(0,yk-.0004,0),cyl(.0021,yk-.0088,yk-.0050,.0002,18)]){const m=new THREE.Mesh(q,mc);m.userData.noFit=m.userData.noFis=true;m.raycast=()=>{};O.cat.add(m)}T.add(O.cat);
 // descarga: una nube entre el cátodo y la rejilla
 {const m=O.des=new THREE.Mesh(new THREE.CylinderGeometry(.0108,.0100,yg-yk-.0004,34,1,true).translate(0,(yk+yg)/2,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending,uniforms:{uC:{value:new THREE.Color()}},vertexShader:'varying vec3 vN,vP;varying float vY;void main(){vY=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 uC;varying vec3 vN,vP;varying float vY;void main(){float f=abs(dot(normalize(vN),normalize(-vP)));gl_FragColor=vec4(uC*f*f*(.75+.25*vY),1.);}'}));m.renderOrder=109;m.userData.noFit=m.userData.noFis=true;m.raycast=()=>{};m.visible=false;T.add(m)}
 O.res=cuResplandor(T,0,yk+.0010,0,.02)}
/* ----- vista añadida, dentro del tubo: los electrones, los átomos de mercurio y los choques en que estos se quedan con su energía ----- */
// T: grupo del tubo. pon(dt, o): lo que cambia en cada fotograma. o: n, cuántos electrones salen del cátodo (0 a 1); U, tensión de aceleración; Z, a qué alturas reúnen la energía que ceden (0, el cátodo; 1, la rejilla); fr, parte de ellos que alcanza el colector; at, vapor que hay, respecto del de 175 °C
// Cada electrón sale despacio y acelera hacia la rejilla; en cada choque se queda parado y el átomo se enciende. Tras la rejilla, unos llegan al colector y a los demás los frena la tensión Ue y vuelven
function tfhElec(T){const {yk,yg,ye}=HTX,NE=64,NA=110,NF=170,N=NE+NA+NF,h=yg-yk,rn=Math.random,g=new THREE.Group(),P=new Float32Array(N*3),C=new Float32Array(N*4),R=new Float32Array(N*2),A=[],E=[],F=[];T.add(g);
 const sale=e=>{e.a=rn()*2*Math.PI;e.r=.0046*Math.sqrt(rn());e.s=0;e.w=-1;e.j=0;return e};for(let i=0;i<NE;i++){const e=sale({});e.s=rn();e.v=true;E.push(e)}
 for(let i=0;i<NA;i++){const a=rn()*2*Math.PI,r=.0132*Math.sqrt(rn()),v=()=>(rn()-.5)*.0052;A.push({x:r*Math.cos(a),y:yk-.0045+rn()*(h+.0062),z:r*Math.sin(a),u:v(),v:v(),w:v()})}for(let i=0;i<NF;i++)F.push({t:0,x:0,y:0,z:0});let nf=0;
 const geo=new THREE.BufferGeometry(),at=(k,a,n)=>{const b=new THREE.BufferAttribute(a,n);b.setUsage(THREE.DynamicDrawUsage);geo.setAttribute(k,b);return b},aP=at('position',P,3),aC=at('aC',C,4),aR=at('aR',R,2),uK={value:1},
  // aR: radio y tipo (0, bolita; 1, destello)
  m=new THREE.Points(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{uK},vertexShader:'attribute vec4 aC;attribute vec2 aR;uniform float uK;varying vec4 vC;varying float vT;void main(){vC=aC;vT=aR.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=aC.a>.003?projectionMatrix*p:vec4(2.,2.,2.,1.);gl_PointSize=max(2.*aR.x*uK/-p.z,1.6);}',
   fragmentShader:'varying vec4 vC;varying float vT;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float a=vC.a*mix(1.-smoothstep(.72,1.,d),pow(1.-d,1.5),vT);vec2 l=q-vec2(-.34,-.38);vec3 c=vC.rgb*(1.-.38*d*(1.-vT))+.42*exp(-dot(l,l)*7.)*(1.-vT);gl_FragColor=vec4(c*a,a);}'})),
  uZ={value:new Float32Array(20)},uN={value:0},uA={value:0},
  // las alturas de los choques, como franjas de luz muy tenue
  b=new THREE.Mesh(new THREE.CylinderGeometry(.0064,.0056,h,36,1,true).translate(0,yk+h/2,0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uZ,uN,uA},vertexShader:'varying vec3 vN,vP;varying float vY;void main(){vY=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uZ[20];uniform float uN,uA;varying vec3 vN,vP;varying float vY;void main(){float s=0.,f=abs(dot(normalize(vN),normalize(-vP)));for(int i=0;i<20;i++){if(float(i)>=uN)break;float d=(vY-uZ[i])/.026;s+=exp(-d*d);}gl_FragColor=vec4(.56,.34,1.,min(1.,s)*f*f*uA);}'}));
 for(const [q,o] of[[b,131],[m,132]]){q.renderOrder=o;q.frustumCulled=false;q.raycast=()=>{};q.userData.noFit=q.userData.noFis=true;g.add(q)}
 const pinta=(i,x,y,z,r,t,c,a)=>{P[3*i]=x;P[3*i+1]=y;P[3*i+2]=z;R[2*i]=r;R[2*i+1]=t;C[4*i]=c[0];C[4*i+1]=c[1];C[4*i+2]=c[2];C[4*i+3]=a},CE=[1,.42,.04],CA=[.66,.74,.86],CF=[.55,.26,1];
 return {g,mira(){uK.value=R3.getPixelRatio()*box.clientHeight/(2*Math.tan(CAM.fov*DEG/2))},
 pon(dt,o){const Z=o.Z,nz=Math.min(20,Z.length),n=o.U>0?Math.round(NE*o.n):0,na=Math.round(cl(44*Math.pow(o.at,.62),10,NA));uN.value=n?nz:0;uA.value=.42*Math.min(1,.3+o.n);for(let i=0;i<nz;i++)uZ.value[i]=Z[i];
  for(let i=0;i<NE;i++){const e=E[i],ve=i<n;if(!ve){e.v=false;pinta(i,0,0,0,0,0,CE,0);continue}if(!e.v){e.v=true;sale(e);e.s=-rn()*.8}
   if(e.w<0){let j=0;while(j<nz&&Z[j]<=e.s)j++;const z0=j?Z[j-1]:0,z1=j<nz?Z[j]:9,q=Math.sqrt(Math.max(.02,(Math.max(0,e.s)-z0)*o.U/5));e.s+=(.10+.5*q)*dt;
     if(e.s>=z1&&z1<1){e.s=z1+1e-5;const f=F[nf++%NF],c=e.r*(1+.3*e.s);f.t=1;f.x=c*Math.cos(e.a);f.z=c*Math.sin(e.a);f.y=yk+h*z1}
     if(e.s>=1){e.w=0;e.ok=rn()<o.fr}}
   else{e.w+=dt*(e.ok?1.5:1.9);if(e.w>=1)sale(e)}
   const s=cl(e.s,0,1),c=e.r*(1+.3*s),y=e.w<0?yk+h*s:yg+(ye-yg)*(e.ok?e.w:2.6*e.w*(1-e.w)),a=e.s<0?0:Math.min(1,s*14,e.w<0?1:(1-e.w)*7);pinta(i,c*Math.cos(e.a),y,c*Math.sin(e.a),.00034,0,CE,a)}
  for(let i=0;i<NA;i++){const a=A[i];a.x+=a.u*dt;a.y+=a.v*dt;a.z+=a.w*dt;const r=Math.hypot(a.x,a.z);if(r>.0134&&a.x*a.u+a.z*a.w>0){a.u=-a.u;a.w=-a.w}if(a.y<yk-.0048&&a.v<0||a.y>yg+.0018&&a.v>0)a.v=-a.v;const v=i<na&&!(a.y<yk&&r<.0062);pinta(NE+i,a.x,a.y,a.z,.00050,0,CA,v?.44:0)}
  for(let i=0;i<NF;i++){const f=F[i],k=NE+NA+i;if(f.t>0)f.t=Math.max(0,f.t-dt/.50);pinta(k,f.x,f.y,f.z,.00165*(1.15-.35*f.t),1,CF,Math.min(1,f.t*1.4))}
  aP.needsUpdate=aC.needsUpdate=aR.needsUpdate=true}}}
