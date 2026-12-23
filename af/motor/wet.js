
/* ================= vidrio, metacrilato y líquidos ================= */
// Lo opaco se dibuja primero; la imagen se copia y los líquidos la leen por detrás: en cada punto se sigue el rayo de luz dentro del recipiente (entra, se refracta, recorre el líquido, sale), así que lo que se ve a través del agua queda desplazado como en la realidad.
// Capa 6: lo que se dibuja en esa segunda pasada, por este orden: caras traseras del vidrio (0), líquido (1), caras delanteras (2).
const WET={n:0,tex:null,w:0,h:0,u:{tBg:{value:null},uBR:{value:new THREE.Vector4(0,0,1,1)},uVP:{value:new THREE.Matrix4()},uOr:{value:0},uVd:{value:V3()},uCm:{value:V3()},uCB:{value:new THREE.Color('#ffffff')},tEn:uEN.tEn,uBn:uEN.uBn,tBk:uEN.tBk,tSk:uEN.tSk,tBc:uEN.tBc,uFb:uEN.uFb,uTb:{value:new THREE.Vector4(TBL.x0,TBL.z0,TBL.x1,TBL.z1)}}};
// El vidrio y el agua se calculan en una luz que es el cuadrado del tono de la pantalla: pasar de una a otro es una raíz o un producto
const tonJ=c=>{c=c.map(v=>v*(SCN.expo||1)*.88);const x=Math.min(...c),o=x<.08?x-6.25*x*x:.04;c=c.map(v=>v-o);const p=Math.max(...c);if(p>.72){const q=1-.0784/(p-.44),k=1-1/(.12*(p-q)+1);c=c.map(v=>v*q/p*(1-k)+q*k)}return c.map(v=>{v=Math.max(v,0);return v*(v*89.376+11.58)/(v*(v*50.427+49.175)+1)})},g5=a=>'vec3('+a.map(v=>v.toFixed(5)).join(',')+')';
const WETG=CORTO?`#define TX0(s,u) textureLod(s,u,0.)
#define TXL(s,u,l) textureLod(s,u,l)
uniform samplerCube tSk,tBc;uniform vec3 uBn;uniform sampler2D tBg;uniform mat4 uVP;uniform float uOr;uniform vec3 uVd,uCm,uCB;
${TONS}
vec3 dec(vec3 c){return c*c;}vec3 enc(vec3 c){return sqrt(max(c,0.));}
vec3 tm(vec3 c){c=tonS(c);return c*c;}
// luz que se suma a lo ya dibujado: la suma es de luz, no de tono
vec3 addL(vec3 c){return enc(c+.20)-.4472;}
// reflejo en un vidrio: la ventana se refleja, pero sin quemar lo que hay dentro
vec3 sua(vec3 c){return c*(1.25/(1.+max(c.r,max(c.g,c.b))*.2222));}
float fres(float c,float f0){c=1.-clamp(c,0.,1.);float q=c*c;return f0+(1.-f0)*q*q*c;}
uniform float uFb;uniform vec4 uTb;float lR=0.; // lR: lo emborronado que sale un reflejo, según lo que gira la superficie dentro de un píxel
// lo que se ve desde p en la dirección d: la mesa, si el rayo cae en ella; si no, la sala (l: lo borrosa que está; -1, como se ve al fondo)
vec3 salaE(vec3 p,vec3 d,float l){vec3 c=l<0.?textureLod(tBc,d,0.).rgb*uFb:textureLod(tSk,d,l>0.?l+1.:0.).rgb;if(d.y<-1e-3){vec2 q=p.xz+d.xz*(max(p.y,0.)/-d.y),e=min(q-uTb.xy,uTb.zw-q);c=mix(c,uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;}
#define bkE(d) salaE(vW,(d),-1.)
#define skyE(d) salaE(vW,(d),max(lR-1.,0.))
// lo que se ve desde p mirando hacia d: la imagen ya dibujada, allí donde el rayo llega a la mesa; si no llega, a una distancia L (.25 o más: el fondo). Lo que cae fuera de la imagen sale de la vista de la sala
vec3 bgAt(vec3 p,vec3 d,float L){bool s=L>0.,fo=false;if(L>.24&&uOr<.5)L=1.6;if(d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;vec2 q=p.xz+d.xz*t;if(t<L&&q.x>uTb.x&&q.x<uTb.z&&q.y>uTb.y&&q.y<uTb.w)L=t;else if(uOr<.5&&L>1.)fo=true;}
 vec4 c=uVP*vec4(p+d*L,1.);vec2 u=c.xy/max(c.w,1e-3)*.5+.5,e=min(u,1.-u);float k=c.w>0.?smoothstep(-.02,.0,min(e.x,e.y)):0.;if(k>=1.)return dec(textureLod(tBg,u,0.).rgb);
 vec3 f=uOr>.5?dec(uCB):tm(fo?textureLod(tBc,d,0.).rgb*uFb:s?salaE(p,d,-1.):uBn);return k<=0.?f:mix(f,dec(textureLod(tBg,clamp(u,vec2(.001),vec2(.999)),0.).rgb),k);}
`:'#if __VERSION__ >= 300\n#define TX0(s,u) textureLod(s,u,0.)\n#else\n#define TX0(s,u) texture2D(s,u)\n#endif\n'+SKYG+`uniform sampler2D tBg;uniform mat4 uVP;uniform float uOr;uniform vec3 uVd,uCm,uCB;
vec3 dec(vec3 c){return pow(max(c,0.),vec3(2.2));}vec3 enc(vec3 c){return pow(max(c,0.),vec3(.45455));}
${TONO}
vec3 tm(vec3 c){return tonoN(c*${R3.toneMappingExposure.toFixed(3)});}
// luz que se suma a lo ya dibujado: la suma es de luz, no de tono
vec3 addL(vec3 c){return enc(c+.20)-.4813;}
// reflejo en un vidrio: la ventana se refleja, pero sin quemar lo que hay dentro
vec3 sua(vec3 c){return c/(1.+max(c.r,max(c.g,c.b))/4.5)*1.25;}
float fres(float c,float f0){c=1.-clamp(c,0.,1.);float q=c*c;return f0+(1.-f0)*q*q*c;}
uniform sampler2D tBk;uniform float uFb;uniform vec4 uTb;
// lo que se ve desde p en la dirección d: la mesa, si el rayo cae en ella; si no, la sala (l: lo borrosa que está; -1, como se ve al fondo)
vec3 salaE(vec3 p,vec3 d,float l){vec3 c=l<0.?TXL(tBk,envU(d),0.).rgb*uFb:envL(d,l);if(d.y<-1e-3){vec2 q=p.xz+d.xz*(max(p.y,0.)/-d.y),e=min(q-uTb.xy,uTb.zw-q);c=mix(c,uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;}
#define bkE(d) salaE(vW,(d),-1.)
#define skyE(d) salaE(vW,(d),0.)
// lo que se ve desde p mirando hacia d: la imagen ya dibujada, allí donde el rayo llega a la mesa; si no llega, a una distancia L (.25 o más: el fondo). Lo que cae fuera de la imagen sale de la fotografía del laboratorio
vec3 bgAt(vec3 p,vec3 d,float L){vec3 f;if(uOr>.5)f=dec(uCB);else f=tm(L>0.?salaE(p,d,-1.):uBn);if(L>.24&&uOr<.5)L=1.6;if(d.y<-1e-4&&p.y>0.){float t=p.y/-d.y;vec2 q=p.xz+d.xz*t;if(t<L&&q.x>uTb.x&&q.x<uTb.z&&q.y>uTb.y&&q.y<uTb.w)L=t;else if(uOr<.5&&L>1.)f=tm(TXL(tBk,envU(d),0.).rgb*uFb);}vec4 c=uVP*vec4(p+d*L,1.);vec2 u=c.xy/(c.w>1e-3?c.w:1e-3)*.5+.5;if(!(u.x>-40.&&u.x<40.&&u.y>-40.&&u.y<40.))return f;vec2 e=min(u,1.-u);float k=c.w>0.?smoothstep(-.02,.0,min(e.x,e.y)):0.;return mix(f,dec(TX0(tBg,clamp(u,vec2(.001),vec2(.999))).rgb),k);}
`;
function wetMat(o,name){WET.n++;const m=new THREE.ShaderMaterial(Object.assign({toneMapped:false,transparent:true},o));m.uniforms=Object.assign({},WET.u,o.uniforms||{});return m}
const wetMesh=(par,g,m,ord=1)=>{const q=new THREE.Mesh(g,m);q.layers.set(6);q.renderOrder=ord;par.add(q);return q};
const WVS='varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
// Piezas finas o curvas (mangueras, tubos, gotas, bordes de un vaso): dentro de un solo píxel la superficie gira mucho, y mirando un único punto salen motas y líneas a trozos que tiemblan al moverse. Ahí el color se calcula en dos o cuatro puntos del píxel y se promedia. decl: declaraciones; body: cuerpo de «vec4 pinta(vec3 vW, vec3 vN)»; pre: lo que se lee una sola vez
const WVC=CORTO?WVS.replace('varying','centroid varying'):WVS,PINTA=CORTO?(decl,body,pre='')=>decl.replace('varying vec3 vW','centroid varying vec3 vW')+'vec4 pinta(vec3 vW,vec3 vN){'+body+'}void main(){vec3 n0=normalize(vN),dx=dFdx(n0),dy=dFdy(n0),px=dFdx(vW),py=dFdy(vW);float w=sqrt(max(dot(dx,dx),dot(dy,dy)));lR=clamp(log2(max(w,1e-4)*163.),0.,5.);'+pre+'if(w<.24)gl_FragColor=pinta(vW,n0);else if(w<.45)gl_FragColor=.5*(pinta(vW+(px+py)*.22,n0+(dx+dy)*.22)+pinta(vW-(px+py)*.22,n0-(dx+dy)*.22));else{float k=min(1.,.7/w);dx*=k;dy*=k;px*=k;py*=k;gl_FragColor=.25*(pinta(vW+px*.125+py*.375,n0+dx*.125+dy*.375)+pinta(vW-px*.125-py*.375,n0-dx*.125-dy*.375)+pinta(vW+px*.375-py*.125,n0+dx*.375-dy*.125)+pinta(vW-px*.375+py*.125,n0-dx*.375+dy*.125));}}'
 :(decl,body,pre='')=>'#define lR 0.\n'+decl+'vec4 pinta(vec3 vW,vec3 vN){'+body+'}void main(){'+pre+'gl_FragColor=pinta(vW,vN);}';
// vidrio: cada pared refleja el laboratorio (más cuanto más de canto se mira) y deja pasar el resto; en los bordes, donde se mira a lo largo de la pared, se ve el laboratorio doblado por la refracción. col: tinte del canto; a: velo de la superficie (polvo, roces); e: cuánto se ve el canto; p: lo estrecho que es; k: brillo; solid: pieza maciza (bordes, varillas)
function glassMat(o={}){return wetMat({side:o.side??THREE.FrontSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:WVC,
  uniforms:{uGc:{value:new THREE.Color(o.col||'#b9cfc9')},uGa:{value:new THREE.Vector4(o.a??.02,o.e??.8,o.k??1,o.p??3.2)},tN:{value:NOISE}},
  // F2 y q: lo que refleja la pared y cuánto se ve su canto, promediados en cuatro puntos del píxel
  fragmentShader:WETG+(CORTO?'centroid ':'')+'varying vec3 vW,vL,vN;uniform vec3 uGc;uniform vec4 uGa;uniform sampler2D tN;void main(){vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN);'+
   (CORTO?'vec3 dx=dFdx(N),dy=dFdy(N);float w=sqrt(max(dot(dx,dx),dot(dy,dy)));lR=clamp(log2(max(w,1e-4)*163.),0.,5.);w=min(1.,.7/max(w,1e-4));dx*=w;dy*=w;vec3 a1=dx*.125+dy*.375,a2=dx*.375-dy*.125;vec4 k4=1.-min(abs(vec4(dot(N+a1,V),dot(N-a1,V),dot(N+a2,V),dot(N-a2,V))),1.),f4=k4*k4;f4=.043+.957*f4*f4*k4;if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=dot(f4,vec4(.25)),F2=dot(f4/(1.+f4),vec4(.5));':'if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=fres(c,.043),F2=2.*F/(1.+F);')+'vec3 R=reflect(-V,N);'+
   (o.solid?'vec3 g=refract(-V,N,.66),h=normalize(g-N*.62*(1.-.35*c));vec3 b=uOr>.5?dec(uCB)*mix(.45,1.,c):tm(mix(bkE(h),salaE(vW,h,2.),.45));float a=.90;gl_FragColor=vec4(enc(b*mix(dec(uGc),vec3(1.),c*.5))*a+addL(tm(sua(salaE(vW,R,max(1.6,lR-1.)))*F*uGa.z*1.15)),a);}':
   // de frente, la pared solo refleja y tiene algo de polvo; el laboratorio doblado por la refracción se ve en los bordes
   'vec4 nz=texture2D(tN,vec2(vL.x*3.7+vL.z*2.9,vL.y*3.9));vec3 r=tm((uOr>.5?salaE(vW,R,4.)*.5:sua(skyE(R)))*F2*uGa.z*1.15),o=vec3(0.);float q='+(CORTO?'dot(pow(k4,vec4(uGa.w)),vec4(.25))':'pow(1.-c,uGa.w)')+'*uGa.y,v=uGa.x*(.4+1.3*nz.g+.9*nz.b),a=clamp(q+v*(1.-q),0.,1.);if(q>.003){vec3 h1=normalize(-V*.75-N*(1.25-c)),h2=normalize(-V*.6+N*.9);vec3 b=uOr>.5?dec(uCB)*mix(.30,.75,smoothstep(0.,.35,c)):tm(mix(salaE(vW,h2,2.),bkE(h1),smoothstep(.04,.20,c)))*1.05;o=enc(b)*uGc*q;}o+='+(CORTO?g5(tonJ(uEN.uBn.value.toArray().map(v=>v*1.6))):'enc(tm(uBn*1.6))')+'*v*(1.-q);float t=sqrt(1.-F2);a=1.-(1.-a)*t;gl_FragColor=vec4(o*t+addL(r),a);}')})}
// aristas de una pieza de metacrilato: listones finos y oscuros que dibujan su contorno; w, h, d: medidas; c: centro; t: grueso
function edgeBox(par,w,h,d,c,m,t=.0007,ord=3){const L=[],a=[-1,1],add=(x,y,z,l,k)=>L.push([k===0?l:t,k===1?l:t,k===2?l:t,x,y,z]);for(const i of a)for(const j of a){add(0,i*h/2,j*d/2,w,0);add(i*w/2,0,j*d/2,h,1);add(i*w/2,j*h/2,0,d,2)}
 const P=[],N=[],I=[];for(const [x,y,z,X,Y,Z] of L){const g=new THREE.BoxGeometry(x,y,z).translate(X+c[0],Y+c[1],Z+c[2]),o=P.length/3;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(const i of g.index.array)I.push(i+o)}return wetMesh(par,geo(P,N,I),m,ord)}
const edgeMat=(o={})=>glassMat({solid:true,col:o.col||'#a9c4bd'});
// líquido. o.cyl: recipiente cilíndrico (radio uB.x); si no, caja (semilados uB.x en x, uB.z en z); uB.y: fondo; uB.w: hasta dónde sube la envolvente
// o.ob: GLSL de «float obH(vec3 p, vec3 d)», distancia a un objeto que está dentro del líquido (o -1 si el rayo no lo toca): donde lo toca se ve el objeto, ya desplazado por la refracción
// o.obW: cómo es ese objeto, para no verlo dos veces (true, esfera uOb; 'cil', cilindros verticales uOc[nOb]: x, z, radio y altura de su extremo de arriba)
// o.dif: el fondo no hace de espejo: se ve la mesa a través de él
// o.h: GLSL de «float hs(vec2 q)», la altura de la superficie en cada punto; o.head: uniformes propios; col: color de la luz que deja pasar 1 cm de líquido; sc: [color que devuelve, por metro]
function liquidMat(o){const s=new THREE.Color(o.col||'#cfe6ee'),sg=[s.r,s.g,s.b].map(v=>-Math.log(Math.pow(v,CORTO?2:2.2))/(o.per||.12));
 const u=Object.assign({uB:{value:new THREE.Vector4(...o.B)},uSg:{value:V3(...sg)},uSc:{value:new THREE.Vector4(...(o.sc||[.50,.66,.74,.35]))},uMM:{value:new THREE.Matrix4()},uIM:{value:new THREE.Matrix4()}},o.uniforms||{});
 const m=wetMat({side:THREE.FrontSide,depthWrite:true,transparent:true,vertexShader:WVS,uniforms:u,fragmentShader:WETG+`varying vec3 vW,vL,vN;uniform vec4 uB,uSc;uniform vec3 uSg;uniform mat4 uMM,uIM;float MS=1.; // menisco: de lejos, más fino que un píxel, no se dibuja
${o.head||''}
${o.h||'uniform float uHl;float hs(vec2 q){return uHl;}'}
${o.ob?'float obH(vec3 p,vec3 d){'+o.ob+'}':''}
${o.obW==='cil'?'vec3 bgC(vec3 x,vec3 e,vec3 O,float y0){float y=(x.y+e.y)*.5;vec2 v=x.xz-e.xz;float R=O.z*1.08,D=length(v);v/=max(D,1e-6);float s=dot(O.xy-e.xz,v);if(mix(e.y,x.y,clamp(s/max(D,1e-6),0.,1.))>y0)return x;vec2 r=e.xz+v*s-O.xy;float l=length(r);if(l<R&&s<D)x.xz+=r/max(l,1e-6)*(R-l)*(uOr>.5?1.:D/max(s,1e-3));return x;}\nvec3 bgO(vec3 p,vec3 d,float L){if(d.y<-1e-4&&p.y>0.)L=min(L,p.y/-d.y);vec3 x=p+d*L,e=uOr>.5?x-uVd:uCm;for(int i=0;i<'+(o.nOb||1)+';i++){vec4 O=uOc[i];x=bgC(x,e,vec3((uMM*vec4(O.x,0.,O.y,1.)).xz,O.z),O.w);}return bgAt(x,vec3(0.,1.,0.),0.);}':o.obW?'// fondo sin el objeto sumergido: si en la imagen ya dibujada ese punto lo tapa el objeto, se toma el fondo justo al lado de su contorno\nvec3 bgO(vec3 p,vec3 d,float L){if(d.y<-1e-4&&p.y>0.)L=min(L,p.y/-d.y);vec4 O=vec4((uMM*vec4(uOb.xyz,1.)).xyz,uOb.w*1.05);vec3 x=p+d*L,e=uOr>.5?x-uVd:uCm,v=x-e;float D=length(v);v/=D;float s=dot(O.xyz-e,v);vec3 r=e+v*s-O.xyz;float l=length(r);if(l<O.w&&s<D)x+=r/max(l,1e-6)*(O.w-l)*(uOr>.5?1.:D/max(s,1e-3));return bgAt(x,vec3(0.,1.,0.),0.);}':''}
// salida del recipiente desde dentro: distancia y normal hacia fuera
float xit(vec3 p,vec3 d,out vec3 n){float t=1e3;n=vec3(0.,1.,0.);
${o.cyl?'float a=dot(d.xz,d.xz),b=dot(p.xz,d.xz),c=dot(p.xz,p.xz)-uB.x*uB.x;if(a>1e-8){t=(-b+sqrt(max(b*b-a*c,0.)))/a;vec2 q=(p.xz+t*d.xz)/uB.x;n=vec3(q.x,0.,q.y);}':
 'if(abs(d.x)>1e-6){t=(sign(d.x)*uB.x-p.x)/d.x;n=vec3(sign(d.x),0.,0.);}if(abs(d.z)>1e-6){float s=(sign(d.z)*uB.z-p.z)/d.z;if(s<t){t=s;n=vec3(0.,0.,sign(d.z));}}'}
 if(d.y<-1e-6){float s=(uB.y-p.y)/d.y;if(s<t){t=s;n=vec3(0.,-1.,0.);}}else if(d.y>1e-6){float s=(uB.w-p.y)/d.y;if(s<t){t=s;n=vec3(0.,1.,0.);}}return max(t,0.);}
// primer cruce con la superficie en [0, tm]; -1 si no la cruza. sg: de qué lado se parte (1, encima; -1, dentro del agua)
float srf(vec3 p,vec3 d,float tm,float sg){float a=0.,b=tm;${o.sl?`float h=${o.sl},y0=uHl-h-p.y,y1=uHl+h-p.y;int n=${o.steps||14};if(abs(d.y)>1e-4){vec2 t=vec2(y0,y1)/d.y;a=max(0.,min(t.x,t.y));b=min(tm,max(t.x,t.y));if(b<=a)return -1.;if(abs(d.y)>.08)n=4;}else if(y0>0.||y1<0.)return -1.;`:`const int n=${o.steps||14};`}
 float s0=a,L=b-a,fa=p.y+d.y*a-hs(p.xz+d.xz*a);if(a<=0.&&fa*sg<3e-5)fa=sg*1e-6;bool ok=false;for(int i=1;i<=${o.steps||14};i++){if(i>n)break;float c=s0+L*float(i)/float(n);vec3 q=p+d*c;float f=q.y-hs(q.xz);if(fa*f<=0.&&f!=fa){ok=true;b=c;break;}a=c;fa=f;}
 if(!ok)return -1.;for(int k=0;k<${o.sl?5:7};k++){float c=.5*(a+b);vec3 r=p+d*c;float f=r.y-hs(r.xz);if(fa*f<=0.)b=c;else{a=c;fa=f;}}return .5*(a+b);}
vec3 srn(vec2 q){const float e=.0005;return normalize(vec3(hs(q-vec2(e,0.))-hs(q+vec2(e,0.)),2.*e,hs(q-vec2(0.,e))-hs(q+vec2(0.,e))));}
void main(){MS=1.-smoothstep(.00022,.00060,length(fwidth(vL))*.7);vec3 rw=uOr>.5?uVd:normalize(vW-uCm),d=normalize(mat3(uIM)*rw),p=vL,n;float f0=p.y-hs(${o.cyl?'p.xz*(p.y>uB.y+1e-5?uB.x/max(length(p.xz),1e-5):1.)':'p.xz'}),T=0.,ed=0.,zf=gl_FragCoord.z;vec3 R=vec3(0.);float F=0.;
 ${o.cyl?'vec3 wn=abs(p.y-uB.y)<1e-5?vec3(0.,-1.,0.):vec3(p.x/uB.x,0.,p.z/uB.x);':'vec3 wn;{vec3 g=vec3(abs(abs(p.x)-uB.x),abs(p.y-uB.y),abs(abs(p.z)-uB.z));wn=g.y<min(g.x,g.z)?vec3(0.,-1.,0.):g.x<g.z?vec3(sign(p.x),0.,0.):vec3(0.,0.,sign(p.z));}'}
 if(f0<0.){ed=1.-smoothstep(0.,1.4,-f0/max(fwidth(f0),1e-6));d=refract(d,wn,.7502);}
 else{float tm=xit(p+d*1e-5,d,n),t=srf(p,d,tm,1.);if(t<0.)discard;${o.ob?'{float s=obH(p,d);if(s>0.&&s<t)discard;}':''}p+=d*t;{vec4 cp=uVP*(uMM*vec4(p,1.));zf=clamp(cp.z/cp.w*.5+.5,0.,1.);}n=srn(p.xz);if(dot(n,d)>0.)n=-n;F=fres(-dot(n,d),.021);R=skyE(mat3(uMM)*reflect(d,n));d=refract(d,n,.7502);}
 vec3 q=p,rf=vec3(0.);float Fx=0.;bool out1=false,hit=false;for(int k=0;k<4;k++){if(!out1){vec3 p1=q+d*2e-5;float tm=xit(p1,d,n),t=srf(p1,d,tm,-1.);if(t>=0.){vec3 m=srn((p1+d*t).xz);if(dot(m,d)<0.)m=-m;if(dot(m,d)>.10){tm=t;n=m;}}${o.ob?'float so=obH(p1,d);if(so>0.&&so<tm){tm=so;hit=true;}':''}T+=tm;q=p1+d*tm;if(hit)out1=true;${o.dif?'else if(n.y<-.5&&q.y<uB.y+2e-4){out1=true;hit=true;}':''}else{vec3 g=refract(d,-n,1.333);if(dot(g,g)>.01){float ci=abs(dot(d,n)),ct=abs(dot(g,n)),r1=(1.333*ci-ct)/(1.333*ci+ct),r2=(ci-1.333*ct)/(ci+1.333*ct);Fx=.5*(r1*r1+r2*r2);rf=reflect(d,-n);d=g;out1=true;}else d=reflect(d,-n);}}}
 vec3 pw=(uMM*vec4(q,1.)).xyz,dw=normalize(mat3(uMM)*d);vec3 b=hit?bgAt(pw,dw,0.):${o.obW?'bgO':'bgAt'}(pw,dw,${(o.L||.30).toFixed(3)});if(Fx>.02&&!hit){vec3 z=q+rf*1e-5,m;float t=xit(z,rf,m);z+=rf*t;b=mix(b,bgAt((uMM*vec4(z,1.)).xyz,normalize(mat3(uMM)*rf),m.y<-.5?0.:.3)*exp(-uSg*t),Fx);}vec3 A=exp(-uSg*T);vec3 c=b*A+dec(uSc.rgb)*(1.-exp(-T*uSc.w));
 c=c*(1.-F)+tm(R*F);c=mix(c,c*.45,ed*${(o.ed??.8).toFixed(2)});${o.frag||''}
 gl_FragColor=vec4(enc(c),1.);gl_FragDepthEXT=zf;}`}); // la profundidad es la de la superficie: lo que está por encima del agua la tapa
 m.extensions.fragDepth=true;m.userData.sync=q=>{u.uMM.value.copy(q.matrixWorld);u.uIM.value.copy(q.matrixWorld).invert()};return m}
const liquidMesh=(par,g,m)=>{const q=wetMesh(par,g,m,1);q.onBeforeRender=()=>m.userData.sync(q);return q};
// Salas: donde se dibuja cada vista antes de llevarla al lienzo. 'g', la escena entera; 'r0', 'r1'…, los recuadros
const SAL={},salaDe=(k,w,h)=>{let r=SAL[k];if(!r||r.width!==w||r.height!==h){if(r)r.dispose();r=SAL[k]=new THREE.WebGLMultisampleRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,encoding:THREE.sRGBEncoding,stencilBuffer:true,generateMipmaps:false});R3.setRenderTarget(r);r.depthBuffer=r.stencilBuffer=false}return r}; // la profundidad (24 bits) solo hace falta mientras se dibuja: quitando la marca después de crearla, no se copia
const copiaTex=(w,h)=>{const T=new THREE.DataTexture(null,w,h,THREE.RGBFormat);T.minFilter=T.magFilter=THREE.LinearFilter;T.generateMipmaps=false;T.needsUpdate=true;return T};
// ss: los recuadros pequeños se dibujan al doble y se reducen al llevarlos al lienzo, para que las rayas y los números finos salgan enteros
// dibuja una vista completa: lo opaco (capas de mk) y, encima, vidrio y líquidos (capas de wk). q: null, toda la escena; {x, y, w, h}, un recuadro (px de la página) en la sala q.sala. Devuelve la imagen; sin salas la deja directamente en el lienzo
const _db=new THREE.Vector2();
function drawView(cam,q,mk=1,wk=64,seg=false,ss=1){const H=box.clientHeight,pr=R3.getPixelRatio(),pal=!q,L0=cam.layers.mask;R3.getDrawingBufferSize(_db);const w=Math.max(16,pal?_db.x:ss*Math.floor(q.w*pr)),h=Math.max(16,pal?_db.y:ss*Math.floor(q.h*pr));
 if(pal){if(!seg){BAKE.mueve();reflejo()}LODV.a=2*Math.tan(CAM.fov*Math.PI/360)/h;LODV.k=seg?1.2:1.6}
 cam.updateMatrixWorld();WET.u.uOr.value=cam.isOrthographicCamera?1:0;WET.u.uCm.value.setFromMatrixPosition(cam.matrixWorld);cam.getWorldDirection(WET.u.uVd.value);
 const rt=HQ?salaDe(pal?'g':q.sala||'r0',w,h):null,bg=SC.background,ac=R3.autoClear;if(rt){R3.setRenderTarget(rt);R3.autoClear=true}
 cam.layers.mask=mk;R3.render(SC,cam);
 if(WET.n){let T=rt&&rt.texture;if(!rt){const X=pal?0:Math.floor(q.x*pr),Y=pal?0:Math.floor((H-q.y-q.h)*pr),k=pal?'t1':'t2';T=WET[k];if(!T||T.image.width!==w||T.image.height!==h){if(T)T.dispose();T=WET[k]=copiaTex(w,h)}_db.set(X,Y);R3.copyFramebufferToTexture(_db,T)}
  WET.u.tBg.value=T;WET.u.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);SC.background=null;R3.autoClear=false;cam.layers.mask=wk;R3.render(SC,cam);SC.background=bg}
 R3.autoClear=ac;cam.layers.mask=L0;if(rt)R3.setRenderTarget(null);return rt&&rt.texture}
