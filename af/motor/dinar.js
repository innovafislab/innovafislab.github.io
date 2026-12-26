/* ================= dinamómetro de tubo, tumbado ================= */
// El del laboratorio, hecho con sus fotos delante (Plano inclinado y Principio de Arquímedes). Tiene las medidas y el manejo del de Física (fis_apa.js); cambia cómo se ve el tubo, que es lo que le daba aire de dibujo: uno de metacrilato de 3,4 mm de pared no es un velo azulado.
// Lo que se ve en él (n = 1,49; b, distancia al eje de lo que se mira, en radios): con b < ri/R se ve el hueco, a su tamaño; más allá la luz no llega al hueco: rebota en su pared (reflexión total) y sale desviada de +62° a −60°, así que en los dos márgenes se ve la sala entera, encogida: por eso son franjas con líneas claras y oscuras y no un color liso. Encima, el reflejo de fuera, con la lámpara del techo como una línea blanca y nítida de punta a punta, y otra más débil, la de la pared de dentro.
// LMT: esa lámpara, una regleta larga y paralela al tubo: altura, z y medio ancho (m). El panorama de la sala no tiene lámparas; solo existe en los reflejos del dinamómetro
const LMT={y:2.0,z:-.62,w:.20};
const DT={T0:.0425,L:.2310,R:.0088,ri:.0054,z:.1465,s:.100,g:.32385,yb:.2763};
const DTM={n:35,R:.0038,r:.00056};
const DMT=(()=>{const f=v=>v.toFixed(4),
 // un metal o un plástico que refleja la lámpara; k: cuánto
 lam=(k,o={})=>Object.assign({rad:`{float t=(${f(LMT.y)}-vWP.y)/max(Rv.y,.02),h=abs(vWP.z+Rv.z*t-(${f(LMT.z)})),e=.03+r*1.5;if(!isOrthographic&&Rv.y>.02)radiance+=vec3(${f(k)},${f(k*.985)},${f(k*.95)})*(1.-smoothstep(${f(LMT.w)}-min(e,${f(LMT.w*.9)}),${f(LMT.w)}+e,h))*${f(LMT.w)}/(${f(LMT.w)}+e*.5);}`},o);
 return {lam,
  nyl:mat('#d6d3ca',.34,0,lam(4,{grain:.000008,gs:.02,cloud:.12,scr:.10,dust:.02,id:'dnyl'})),            // nailon blanco de los tapones
  niq:mat('#cfcac0',.20,.95,lam(5,{cloud:.30,scr:.25,dust:.02,id:'dniq'})),                                // latón niquelado de la tuerca
  ace:mat('#b4b3af',.23,.95,lam(5,{cloud:.20,scr:.16,dust:.02,id:'dace'})),                                // varillas y ganchos, de acero
  mue:mat('#74777b',.26,.95,lam(4,{cloud:.15,dust:.01,id:'dmue'})),                                        // alambre del muelle
  tor:mat('#a3a29d',.30,.92,{cloud:.25,dust:.02,id:'dtor'}),                                               // tornillos
  ind:mat('#98130a',.34,0,{grain:.000008,gs:.02,cloud:.1,dust:.01,id:'dind'}),                             // disco indicador
  osc:mat('#6f706d',.8,0,{id:'dosc'})}})();                                                               // el hueco del agujero de cada tornillo
// teja: trozo de tubo entre los ángulos a0 y a1 (0, hacia +z), con su grueso
function teja(r0,r1,y0,y1,a0,a1,n=30,m=6){const P=[],N=[],I=[],U=[],cara=(r,s)=>{const o=P.length/3;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,c=Math.sin(a),d=Math.cos(a);for(let j=0;j<=m;j++){P.push(r*c,y0+(y1-y0)*j/m,r*d);N.push(s*c,0,s*d);U.push(s>0?i/n:1-i/n,j/m)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=o+i*(m+1)+j,b=a+1,c=a+m+1,d=c+1;if(s>0)I.push(a,c,b,b,c,d);else I.push(a,b,c,b,d,c)}},
 quad=(p,q)=>{const o=P.length/3;for(const v of p){P.push(...v);N.push(...q);U.push(0,0)}I.push(o,o+1,o+2,o,o+2,o+3)};cara(r1,1);cara(r0,-1);
 for(const [a,s] of[[a0,-1],[a1,1]]){const c=Math.sin(a),d=Math.cos(a),q=[s*d,0,-s*c],e=[[r0*c,y0,r0*d],[r1*c,y0,r1*d],[r1*c,y1,r1*d],[r0*c,y1,r0*d]];quad(s>0?[e[1],e[0],e[3],e[2]]:e,q)}
 for(const [y,s] of[[y0,-1],[y1,1]])for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n,b=a0+(a1-a0)*(i+1)/n,A=[r0*Math.sin(a),y,r0*Math.cos(a)],B=[r1*Math.sin(a),y,r1*Math.cos(a)],C=[r1*Math.sin(b),y,r1*Math.cos(b)],D=[r0*Math.sin(b),y,r0*Math.cos(b)];quad(s>0?[A,B,C,D]:[D,C,B,A],[0,s,0])}
 return geo(P,N,I,U)}
// el muelle: sus espiras se separan al estirarse, con el alambre siempre redondo. Con acero (G = 79 GPa), 35 espiras de 7,6 mm y alambre de 1,12 mm dan k = G·d⁴/(8·D³·N) = 1,01 N/mm: los 100 N en 100 mm que marca la escala
const G_MUEL=(N,R,r,sg=18,k=6)=>{const n=Math.round(N*sg),da=2*Math.PI*N/n,P=new Float32Array((n+1)*(k+1)*3),Q=new Float32Array(P.length),U=[],I=[];strip(n,k+1,I);for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){const a=i*da,b=j/k*2*Math.PI,o=3*(i*(k+1)+j),c=Math.cos(b);Q[o]=c*Math.cos(a);Q[o+1]=Math.sin(b);Q[o+2]=c*Math.sin(a);U.push(i/n,j/k)}
  const pon=(A,y0,y1)=>{for(let i=0;i<=n;i++){const a=i*da,y=y0+(y1-y0)*i/n,ca=Math.cos(a),sa=Math.sin(a);for(let j=0;j<=k;j++){const o=3*(i*(k+1)+j);A[o]=R*ca+r*Q[o];A[o+1]=y+r*Q[o+1];A[o+2]=R*sa+r*Q[o+2]}}return A};return {g(y0,y1){const g=geo(pon(P,y0,y1),Q,I,U);g.userData.rj=[[0,n+1,k+1,1]];return g},pon}};
// el tubo, visto desde fuera (las cuentas, arriba). A: su eje; v2 y sd: hacia quien mira y hacia un lado, en el corte perpendicular al eje
const tuboM=(ri,R)=>{const f=v=>v.toFixed(5),ro=ri/R;return wetMat({side:THREE.FrontSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{tN:{value:NOISE}},
 vertexShader:WVC.replace('varying vec3 vW,vL,vN;','varying vec3 vW,vL,vN;varying vec3 vA;').replace('void main(){','void main(){vA=mat3(modelMatrix)*vec3(0.,1.,0.);'),
 fragmentShader:PINTA(WETG+`varying vec3 vW,vL,vN;varying vec3 vA;uniform sampler2D tN;
// lo que se ve desde p hacia d: si baja, el punto de la mesa al que llega, tomado de la imagen ya dibujada (bgAt hace lo mismo con más cuidado, y tarda el doble en compilarse)
vec3 mesaAt(vec3 p,vec3 d,float l){vec3 f=tm(salaE(p,d,l));if(d.y>-.03||uOr>.5)return f;vec4 c=uVP*vec4(p-d*(p.y/d.y),1.);vec2 u=c.xy/max(c.w,1e-3)*.5+.5,e=min(u,1.-u);return mix(f,dec(TX0(tBg,clamp(u,vec2(.001),vec2(.999))).rgb),c.w>0.?smoothstep(-.02,0.,min(e.x,e.y)):0.);}
float giro(vec2 a,vec2 b){return atan(a.x*b.y-a.y*b.x,dot(a,b));}
// parte del intervalo [a, b] que cubre un punto de ancho w centrado en x
float cubre(float x,float w,float a,float b){return clamp((min(x+w*.5,b)-max(x-w*.5,a))/w,0.,1.);}
`,`vec3 A=normalize(vA),V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN);float s=dot(V,A);vec3 p=V-A*s;float pl=max(length(p),.05);vec3 v2=p/pl,sd=cross(A,v2);
 float b=dot(N,sd),c=max(dot(N,v2),.02),ab=min(abs(b),.9995),sg=b<0.?-1.:1.,wn=max(exp2(lR)/163.,.0035),w=max(wn*c,.002),n=sqrt(2.2201-s*s)/pl;c=sqrt(1.-ab*ab);
 float st=ab/n,ct=sqrt(1.-st*st),si=min(ab/(n*${f(ro)}),.9995),ci=sqrt(1.-si*si),k=clamp((ab-${f(ro)})/w+.5,0.,1.);
 // cuánto refleja la pared del hueco: poco de frente, todo al pasar de ri/R
 float so=min(ab,${f(ro)}-.004)/${f(ro)},co=sqrt(1.-so*so),ri1=(n*ci-co)/(n*ci+co),ri2=(n*co-ci)/(n*co+ci),Fi=mix(clamp((ri1*ri1+ri2*ri2)*.5,0.,1.),1.,k);
 float Fo=fres(c*pl,.0387),T=(1.-Fo)*(1.-Fo);
 // hacia dónde sale lo que rebota en ella, y cuánto cambia de un punto de la imagen al de al lado
 float de=3.14159-2.*asin(si)-2.*(asin(ab)-asin(st)),dw=w*2.*(1./(n*${f(ro)}*ci)+1./c-1./(n*ct));vec2 q2=vec2(-cos(de),sg*sin(de));
 // en los márgenes la mesa sale muy encogida: se promedian varias direcciones por punto, para que las rayas de la regla no queden a puntitos
 dw=clamp(dw,0.,1.2);int nt=int(clamp(ceil(dw/.05),1.,6.));if(k<=0.)nt=1;float l=clamp(log2(max(dw/float(nt),1e-3)*41.),0.,4.);vec3 m=vec3(0.);
 for(int i=0;i<nt;i++){float t=((float(i)+.5)/float(nt)-.5)*dw,ca=cos(t),sa=sin(t);vec2 q=vec2(ca*q2.x-sa*q2.y,sa*q2.x+ca*q2.y);vec3 D=normalize((v2*q.x+sd*q.y)*pl-A*s);m+=mesaAt(vW,D,l);}m/=float(nt);
 // el reflejo de fuera; en el recuadro de la escala, solo en los márgenes, para no velar la lectura
 vec3 Rf=reflect(-V,N),r=tm(sua(salaE(vW,Rf,max(lR-1.,0.)))*Fo*1.25);if(uOr>.5)r*=smoothstep(.45,.62,ab);
 // la lámpara: sus dos bordes, en el corte; en el reflejo de fuera, entre dos valores de b; en el de dentro, entre dos ángulos
 float on=0.,in_=0.;{vec3 g1=vec3(0.,${f(LMT.y)}-vW.y,${f(LMT.z-LMT.w)}-vW.z),g2=vec3(0.,g1.y,${f(LMT.z+LMT.w)}-vW.z);vec2 l1=normalize(vec2(dot(g1,v2),dot(g1,sd))),l2=normalize(vec2(dot(g2,v2),dot(g2,sd)));
  float o=(texture2D(tN,vec2(vL.y*2.3,.37)).g-.5)*.022,b1=normalize(vec2(1.,0.)+l1).y+o,b2=normalize(vec2(1.,0.)+l2).y+o;on=cubre(b,w,min(b1,b2),max(b1,b2));
  vec2 lc=normalize(l1+l2);float h=abs(giro(l1,l2))*.5;if(uOr<.5)in_=cubre(giro(lc,q2),max(dw,.004),-h,h);}
 vec3 nz=texture2D(tN,vec2(vL.x*3.7+vL.z*2.9,vL.y*3.9)).rgb;
 r+=tm(vec3(9.4,9.3,9.0)*(Fo*1.35*on+Fi*T*.34*in_*(1.-.55*k)));
 float v=.012+.030*nz.b*nz.b,a=1.-(1.-k)*sqrt(T*(1.-Fi*.8))*(1.-v);vec3 e=enc(m*T)*vec3(.985,1.,.995)*max(k,sqrt(Fi)*.55*(1.-k))+vec3(.62,.64,.64)*v*(1.-k);
 return vec4(e+addL(r),a);`)})};
/* ----- el aparato -----
   Gancho de alambre de 4 mm con su rosca y tuerca moleteada (la del cero); tubo con un tapón blanco a cada lado, cada uno con su tornillo; por dentro, una lámina de color con el alcance; el muelle cuelga del extremo de la rosca y arrastra una varilla con un disco rojo de canto vivo, y la varilla sale por el otro lado y acaba en gancho.
   Origen: el punto del que cuelga; el eje, y, hacia abajo. DT.z: de ahí al cero; DT.g: de ahí al fondo del gancho, sin carga; DT.s: recorrido de la escala entera. o: n, alcance (N); dv, lo que vale una raya; lam, el material de la lámina; e, la escala, como en escala(); ga: hacia dónde mira el plano del gancho; gt: hacia dónde, los tornillos. gs: cuánto está girado el gancho de abajo, con su varilla. El rótulo y las cifras se leen con el dinamómetro tumbado */
function dinaT(par,o){const g=new THREE.Group(),sl=new THREE.Group();par.add(g);g.add(sl);sl.rotation.y=o.gs||0;const B=new Body(g),S=new Body(sl),T=DT.T0,E=T+DT.L,R=DT.R,ri=DT.ri,z0=-DT.z,yb=-DT.yb,Q=DMT;
 {const p=[[0,-37,0],[0,-30,0],[.3,-26.5,0],[2.2,-22.5,0],[4.2,-18,0],[4.6,-13,0],[4.6,-5,0],[4.1,-1.3,0],[2.4,1.45,0],[0,2.4,0],[-2.4,1.45,0],[-4.1,-1.3,0],[-4.6,-5,0],[-4.6,-15.5,0]].map(q=>q.map(mm)),m=MX(0,0,0,0,o.ga||0);B.add(tube(p,.0019,110,16),Q.ace,m)}
 B.add(rosca(.0016,.0020,-T-.0004,-.0350,.0007,{n:26,q:5}),Q.niq).add(cyl(.0015,-T-.0236,-.0350,.0004,18,{cell:.03}),Q.ace);
 B.add(lathe([[.0021,-T+.0007],[.0060,-T+.0007],[.0063,-T+.0013],[.0063,-T+.0046],[.0058,-T+.0052],[.0021,-T+.0052]],.0003,96,{cl:true,mod:KN(38,.045),r0:.0056}),Q.niq);
 // tapones: el de la rosca, metido en el tubo; el otro, con su reborde; y sus tornillos, que atraviesan la pared
 B.add(lathe([[0,-T-.0112],[ri-.0001,-T-.0112],[ri-.0001,-T+.0003],[0,-T+.0003]],.0005,56,{fs:2}),Q.nyl).add(lathe([[.0013,yb],[R-.0012,yb],[R-.0003,-E-.0006],[R-.0003,-E-.0001],[ri-.0001,-E-.0001],[ri-.0001,-E+.0104],[.0013,-E+.0104]],.0010,56,{cl:true,fs:3}),Q.nyl);
 for(const [y,a] of[[-T-.0058,o.gt??.62],[-E+.0056,o.gt??.62]])B.push(MX(0,y,0,0,a)).add(cyl(.0013,.0050,R-.0021,.0002,18),Q.tor,AZ).add(ring(.0013,.0019,.0058,.00630,.0001,26),Q.osc,AZ),tornC(B,mul(MX(0,0,.0064),AZ),.0019,'cruz',Q.tor,a+y*40),B.pop();
 // la lámina, por dentro del tubo y por delante del muelle, y su rótulo
 B.add(teja(ri-.00042,ri-.00018,-T-.0830,-T-.01125,-1.85,1.85,38,10),o.lam);
 {const r=ri-.00012,h=.0340,a=.0130/r,q=new THREE.CylinderGeometry(r,r,h,24,1,true,-a/2,a),u=q.attributes.uv;for(let i=0;i<u.count;i++){const x=u.getX(i),y=u.getY(i);u.setXY(i,y,1-x)}const t=canvasTex(816,312,(x,w,H)=>{x.clearRect(0,0,w,H);x.fillStyle='#15171a';x.textBaseline='middle';x.textAlign='left';x.font='700 168px '+FONT;x.fillText(o.n+' N',90,H*.50);x.font='600 62px '+FONT;x.fillText(o.dv+' N',636,H*.50+36)});t.minFilter=THREE.LinearMipMapLinearFilter;B.add(q,mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rcdy',order:3}),MX(0,-T-.0475,0))}
 B.done();
 // el tubo y sus dos cantos, pulidos
 wetMesh(g,lathe([[R,-E],[R,-T]],.0001,72,{cell:.05}),tuboM(ri,R),3);for(const y of[-E,-T])wetMesh(g,ring(ri,R,y-.0003,y+.0003,.0002,56),glassMat({a:.14,e:.70,p:1.6,col:'#cfd6d4',side:THREE.DoubleSide}),4);
 // la varilla con el disco (se lee en su canto) y su ojal, por el que pasa la anilla del muelle; y el gancho
 {const yo=z0+.0110;S.add(lathe([[0,z0-.0018],[.0017,z0-.0016],[.0046,z0-.00018],[.0046,z0+.00018],[.0017,z0+.0016],[0,z0+.0018]],.00012,44),Q.ind).add(cyl(.00105,yb-.0322,yo-.0012,.0003,18,{cell:.03}),Q.ace).add(new THREE.TorusGeometry(.0015,.00055,8,24),Q.ace,MX(0,yo,0,0,Math.PI/2))}
 // las anillas en que acaba el muelle: el alambre deja la última espira, se mete hacia el eje y da una vuelta entera de pie. La de arriba pasa por el agujero de la varilla de la rosca; la de abajo, por el ojal
 {const L=(B,yc,s)=>B.add(new THREE.TorusGeometry(.0032,DTM.r,8,30),Q.mue,MX(0,yc,0)).add(tube([[DTM.R,yc-s*.0034,0],[.0035,yc-s*.0034,-s*.0015],[.0024,yc-s*.0034,-s*.0024],[.0009,yc-s*.0033,-s*.0014],[0,yc-s*.0032,0]],DTM.r,20,8),Q.mue);L(S,z0+.0112+.0034,-1);const q=new Body(g);L(q,-T-.0218-.0034,1);q.done()}
 S.add(tube([[0,-31.6],[0,-33.2],[-.9,-36.2],[-3.4,-39.6],[-4.7,-43],[-3.7,-46.6],[0,-48.6],[3.4,-47.5],[5.7,-44.8],[6.9,-42.2]].map(q=>[mm(q[0]),yb+mm(q[1]),0]),.00105,80,12),Q.ace);S.done();
 const Z=escala(Object.assign({R:R+.00012,y0:z0,dn:true,u:DT.s*1000/o.n,m:o.n,w:0,g:.095,H:3.0,an:1.4,op:.97,ink:'.04,.05,.06'},o.e));g.add(Z);
 const y0=-T-.0286,mg=G_MUEL(DTM.n-(o.gs||0)/(2*Math.PI),DTM.R,DTM.r,18,8),q=new Body(g);q.add(mg.g(y0,z0+.0180),Q.mue);q.done();const ms=q.casters[0];ms.frustumCulled=false;let ux=0;
 // tapa: lo que quita luz, para su sombra en la mesa (somc.js): [desde, hasta, radio] a lo largo del eje. El tubo, transparente, cuenta como algo muy fino; el muelle, como algo menos de su grueso
 const O={g,sl,B,S,MB:q,E:Z,tapa:[[0,-.0185,.0040],[-.0185,-T+.0052,.0019],[-T+.0052,-T+.0007,.0062],[-T,-T-.0112,ri],[-T-.0112,-T-.0830,ri],[-T-.0830,-.1480,.0034],[-.1480,-E+.0104,.00105],[-E+.0104,-E,ri],[-E,yb,.0084],[yb,yb-.0390,.00105],[yb-.0390,yb-.0486,.0036],[-T,-E,.0012]],set(x){sl.position.y=-x;if(Math.abs(x-ux)>2e-6){ux=x;const a=ms.geometry.attributes.position;mg.pon(a.array,y0,z0+.0180-x);a.needsUpdate=true;q.deforma(ms)}}};return O}
