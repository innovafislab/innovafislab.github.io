/* ================= banco óptico, jinetes, nueces, vástagos y placas ================= */
// El banco negro de dos carriles en cola de milano, con la regla pegada en el escalón de delante, sus dos pies con pomos niveladores y lo que se monta en él: jinetes, nueces de aluminio pintado, vástagos de metacrilato con casquillo de latón y placas de 283 mm. Todas las medidas están sacadas de las fotos del laboratorio (cámara resuelta con las marcas de la regla y las esquinas de las placas).
// dz: del eje del banco al vástago, si pasa por delante del poste; da, si pasa por detrás (la nuez, girada, sujeta la varilla fina en el canal de la gruesa). Origen del banco: su centro, en la mesa; x, a lo largo; +z, el lado de la regla. La marca s (cm) de la regla está en x = s/100 − .30
const BO={L:.600,e:.0715,r:.0928,b:.0615,zr:.0407,yc:.2725,dz:.038,da:.033,HOLD:.079,PL:.283,TP:.004};
// polígono con las esquinas redondeadas: P, [x, y, radio]
const redon=(P,r=.0005,n=2)=>{const o=[],m=P.length;P.forEach((b,i)=>{const a=P[(i+m-1)%m],c=P[(i+1)%m],q=b[2]??r,la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(q,la*.45,lc*.45);if(k<1e-6){o.push([b[0],b[1]]);return}for(let j=0;j<=n;j++){const t=j/n,u=1-t,p=h=>u*u*(b[h]+(a[h]-b[h])/la*k)+2*u*t*b[h]+t*t*(b[h]+(c[h]-b[h])/lc*k);o.push([p(0),p(1)])}});return o};
// barra de sección P ([z, y]) y largo l a lo largo de x, desde x = 0. Los lados van partidos en trozos de c: así la luz calculada tiene detalle
const perfil=(P,l,c=.0068,o={})=>{const Q=[],st=o.st||Math.max(1,Math.round(l/c)),b=o.b||0;P.forEach((a,i)=>{const d=P[(i+1)%P.length],n=Math.max(1,Math.round(Math.hypot(d[0]-a[0],d[1]-a[1])/c));for(let j=0;j<n;j++)Q.push(new THREE.Vector2(-(a[0]+(d[0]-a[0])*j/n),a[1]+(d[1]-a[1])*j/n))});
 return crease(new THREE.ExtrudeGeometry(new THREE.Shape(Q),{depth:l-2*b,steps:st,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b),o.a||36).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0)))};
/* ----- materiales ----- */
// placa de aluminio vieja: vetas verticales de óxido, claras y pardas, algún cerco y los cantos de sierra; en el centro asoma la espiga de latón del vástago (z: su sitio; null, sin ella)
const ALU=(z,id)=>mat('#dedbd3',.50,.22,{grain:.000006,gs:.020,cloud:.10,scr:.30,dust:.02,id:id,frag:`{float l=gL;if(abs(vON.x)>.7){vec2 q=vOP.zy;vec4 a=textureLod(tN,q*vec2(9.,2.1)+.17,max(l+3.2,0.)),b=textureLod(tN,q*vec2(31.,4.6)+.61,max(l+5.,0.)),c=textureLod(tN,q*vec2(105.,11.)+.33,max(l+6.7,0.)),e=textureLod(tN,q*3.1+.52,max(l+1.7,0.));
  float v=a.g*.42+b.g*.34+c.g*.24,m=smoothstep(.58,.86,e.g*.55+a.b*.30+b.r*.15),o=smoothstep(.80,.93,e.b*.55+a.r*.45);
  diffuseColor.rgb*=.90+.20*smoothstep(.28,.72,v);diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.83,.76),m*.55);diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.64,.58),o*.45);roughnessFactor=clamp(roughnessFactor+.16*(v-.5)+.10*m,.3,.9);
  ${z===null?'':`float h=length(vOP.yz-vec2(${BO.yc.toFixed(4)},${z.toFixed(4)})),w=max(fwidth(h),1e-6),k=clamp((.0030-h)/w+.5,0.,1.),t=clamp((.0020-h)/w+.5,0.,1.);diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(.10,.095,.09),k),vec3(.36,.25,.08),t);`}}
  else{float t=vOP.y*(1.-abs(vON.y))+vOP.z*abs(vON.y);diffuseColor.rgb*=.66+.24*textureLod(tN,vec2(t*160.,vOP.x*60.),max(l+7.3,0.)).g;roughnessFactor=.62;}
  IR.rgb*=pow(max(dot(IR.rgb,vec3(.3333)),1e-3)/ALQ,-.40);}`.replace('ALQ','1.10')});
const BOM={
 ng:mat('#1e1b18',.44,.05,{grain:.000012,gs:.020,cloud:.38,scr:.55,wear:.30,wcol:'#6b655a',envMapIntensity:.78,id:'bng'}), // aluminio anodizado negro, rozado en los cantos
 pl:mat('#1d1b19',.56,0,{grain:.000030,gs:.012,cloud:.25,scr:.30,wear:.18,wcol:'#4f4c47',envMapIntensity:.75,id:'bpl'}),   // pomos
 mf:mat('#d9d2bd',.46,0,{grain:.000012,gs:.016,cloud:.24,scr:.18,id:'bmf'}),                           // tornillos de plástico marfil
 nz:mat('#4a4f4d',.44,.10,{grain:.000030,gs:.011,cloud:.28,scr:.34,wear:.42,wcol:'#8d918b',id:'bnz'}), // nueces grises
 na:mat('#23283a',.40,.08,{grain:.000026,gs:.011,cloud:.26,scr:.34,wear:.40,wcol:'#7a7f8c',id:'bna'}), // nueces azuladas
 za:mat('#b4b0a5',.36,.72,{grain:.000024,gs:.012,cloud:.34,scr:.42,id:'bza'}),                         // palometas de zamak
 al:ALU(BO.dz,'bal'),
 // regla: tira de aluminio blanco, con milímetros, medios centímetros, centímetros numerados y las decenas en grande, como la del banco
 rg:mat('#e4e1d6',.42,.10,{cloud:.24,scr:.42,dust:.04,id:'brg',uniforms:uD,head:GLSL_NUM,frag:`{vec2 p=vec2((vOP.x+.3)*1000.,(${BO.zr.toFixed(4)}-vOP.z)*1000.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4);if(vON.y>.7){
  float k=floor(p.x/10.+.5),u=mod(k+.001,10.),d=step(u,.5),t=tick(p.x,1.,max(.075,.30*px),px)*step(p.y,2.6)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(p.x,5.,max(.080,.30*px),px)*step(p.y,3.5)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,max(.100,.34*px),px)*step(p.y,4.9));t=max(t,tick(p.x,100.,max(.110,.36*px),px)*step(p.y,11.6));t*=step(-.2,p.x)*step(p.x,600.2)*step(.25,p.y);
  float X=p.x-10.*k,n=(1.-d)*num(vec2((X-.7)/3.1,(p.y-5.5)/3.1),u)*clamp((3.1/px-3.)/3.,0.,1.),K=floor(p.x/100.+.02),Y=p.x-100.*K;n=max(n,step(.5,K)*step(K,5.5)*num(vec2((Y-4.4)/4.7,(p.y-5.0)/4.7),K*10.)*clamp((4.7/px-3.)/3.,0.,1.));n=max(n,cm(vec2((p.x-2.6)/2.2,(p.y-9.2)/2.2))*clamp((2.2/px-3.)/3.,0.,1.));
  float I=max(t,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022),I);metalnessFactor*=1.-I;}}`})};
// tira de regla con el cero en su extremo derecho (x0) y los números hacia la izquierda: la distancia desde una placa fija se lee directamente. n: centímetros
const cintaI=(B,x0,n=30)=>B.add(rbox(n/100,.0006,.0121,.0001,.0080),mat('#e4e1d6',.42,.10,{cloud:.24,scr:.42,dust:.04,id:'cin'+n+Math.round(x0*1e4),uniforms:uD,head:GLSL_NUM,frag:`{vec2 p=vec2((${x0.toFixed(4)}-vOP.x)*1000.,(${BO.zr.toFixed(4)}-vOP.z)*1000.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4);if(vON.y>.7){
  float k=floor(p.x/10.+.5),t=tick(p.x,1.,max(.075,.30*px),px)*step(p.y,2.6)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(p.x,5.,max(.080,.30*px),px)*step(p.y,3.5)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,max(.100,.34*px),px)*step(p.y,4.9));t*=step(-.2,p.x)*step(p.x,${(n*10+.2).toFixed(1)})*step(.25,p.y);
  k=floor((p.x+3.4)/10.+.5);float w=k<9.5?1.9:3.3,m=step(.5,k)*num(vec2((10.*k-p.x-w)/3.7,(p.y-6.0)/3.7),k)*clamp((3.7/px-3.)/3.,0.,1.);m=max(m,cm(vec2((4.2-p.x)/2.0,(p.y-6.1)/2.0))*clamp((2.0/px-3.)/3.,0.,1.));
  float I=max(t,m);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022),I);metalnessFactor*=1.-I;}}`}),MX(x0-n/200,BO.e+.0003,BO.zr-.00605));
/* ----- el banco ----- */
const G_BANCO=(()=>{const e=BO.e,M=[[.0410,e],[.0410,e-.0100],[.0210,e-.0100],[.0210,e]],T=[[-.0210,e],[-.0210,e-.0100],[-.0410,e-.0100],[-.0410,e]],S=[[-.0280,e],[-.0275,e+.0062],[-.0350,e+.0204],[-.0343,e+.0213],[-.0210,e+.0213],[-.0210,e+.0075,.0010],[.0210,e+.0075,.0010],[.0210,e+.0213],[.0343,e+.0213],[.0350,e+.0204],[.0275,e+.0062],[.0280,e]];return perfil(redon([...M,...T,...S],.0005,2),BO.L)})();
const G_NIV=lathe([[0,.0004],[.0106,.0004],[.0124,.0024],[.0126,.0150],[.0112,.0176],[.0052,.0182],[.0050,.0262]],.0008,60,{mod:KN(44,.035),r0:.0118});
function banco(o={}){const O=apa(o.k||'ban'),B=new Cuerpo(O.g),z=BO.zr;B.add(G_BANCO,BOM.ng,MX(-BO.L/2,0,0));
 // la regla, pegada en el escalón de delante
 if(o.regla!==false)B.add(rbox(BO.L-.0004,.0006,.0121,.0001,.0080),BOM.rg,MX(0,BO.e+.0003,z-.00605));
 for(const x of[-.200,.200]){B.add(rbox(.0200,.0360,.2300,.0007,.0105),BOM.ng,MX(x,BO.b-.0180,0));for(const s of[-1,1])B.add(G_NIV,BOM.pl,MX(x,0,s*.1010,0,s+x*9));B.add(cyl(.0062,BO.b-.0480,BO.b-.0355,.0008,26),M.ste,MX(x,0,.004)).add(rbox(.0012,.0010,.0090,.0002,.02),M.blk2,MX(x,BO.b-.0481,.004))}
 O.B=B;return O}
/* ----- jinete: bloque que abraza los dos carriles, pomo delante, poste con su tornillo y varilla de acero. m: su sitio en el banco; o.raya: con la raya de lectura grabada en la cara contraria al pomo ----- */
const G_JIN=(()=>{const e=BO.e,P=[[-.0450,e+.0009],[-.0450,e+.0320],[.0450,e+.0320],[.0450,e+.0009],[.0287,e+.0009],[.0283,e+.0064],[.0358,e+.0206],[.0353,e+.0221],[-.0353,e+.0221],[-.0358,e+.0206],[-.0283,e+.0064],[-.0287,e+.0009]];return perfil(redon(P,.0007,2),.030,.0068,{b:.0006}).translate(-.015,0,0)})(),
 G_PMJ=lathe([[0,0],[.0068,0],[.0070,.0044],[.0128,.0050],[.0140,.0064],[.0140,.0188],[.0128,.0202],[0,.0204]],.0007,84,{mod:KN(52,.045),r0:.0132}),
 G_PSJ=lathe([[.0130,-.0002],[.0130,.0334],[.0122,.0342],[.0079,.0342],[.0074,.0337],[.0074,.0100],[0,.0100]],.0004,56,{cell:.006}),
 G_MFJ=lathe([[.0020,.0068],[.0050,.0068],[.0052,.0104],[.0064,.0112],[.0078,.0124],[.0080,.0200],[.0070,.0212],[0,.0214]],.0006,66,{mod:KN(24,.06),r0:.0070});
const DXV=.0022; // la varilla se apoya en el lado del agujero contrario al tornillo
const jineteB=(B,m,o={})=>{const y=BO.e+.0320,h=o.h??.250;B.push(m);B.add(G_JIN,BOM.ng).add(G_PMJ,BOM.pl,MX(0,BO.e+.0148,.0449,Math.PI/2)).add(G_PSJ,BOM.ng,MX(0,y,0));
 const t=mul(MX(-.0128,y+.0212,0),AXX,MX(0,0,0,0,0,Math.PI));B.add(cyl(.0020,-.0060,.0076,.0003,14),M.ste,t).add(G_MFJ,BOM.mf,t);
 B.add(lathe([[0,y+.0102],[.0050,y+.0102],[.0050,y+.0102+h],[0,y+.0102+h]],.0008,30,{cell:.012}),M.ste,MX(DXV,0,0));if(o.raya)B.add(rbox(.0004,.0112,.0002,.00005,.02,1),M.wht,MX(0,BO.e+.0068,-.0450));B.pop();return B};
/* ----- nuez: dos mordazas en cruz. Origen: el eje de la varilla que va en x; la vertical pasa por (0, −.038). Con Rz(180°), del revés ----- */
const G_NZ1=perfil(redon([[.0180,.0176],[.0180,-.0176],[-.0282,-.0176],[-.0282,.0176],[-.0051,.0176],[-.0051,.0070,.0008],[-.0121,0,.0010],[-.0051,-.0070,.0008],[-.0051,-.0104],[.0108,-.0104],[.0108,.0176]],.0017,3),.040,.0095,{b:.0012,a:42}).translate(-.013,0,0),
 G_NZ2=(()=>{const f=P=>{const s=new THREE.Shape(redon(P,.0014,3).map(q=>new THREE.Vector2(q[0],q[1])));return crease(new THREE.ExtrudeGeometry(s,{depth:.0344-.0024,steps:4,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelOffset:-.0012,bevelSegments:2}).translate(0,0,.0012-.0172),42).rotateX(-Math.PI/2)};return [f([[-.0127,.0262],[-.0127,.0462],[-.0031,.0462],[-.0031,.0424,.0004],[-.0072,.0380,.0006],[-.0031,.0336,.0004],[-.0031,.0262]]),f([[.0189,.0262],[.0189,.0462],[.0267,.0462],[.0267,.0262]])]})(),
 // palometa: una hoja plana y ahusada, atravesada en la punta del tornillo; eje y, el del tornillo
 G_PAL=(()=>{const s=new THREE.Shape(redon([[-.0042,0],[-.0152,.0030],[-.0146,.0112],[-.0036,.0146],[.0036,.0146],[.0146,.0112],[.0152,.0030],[.0042,0]],.0014,3).map(q=>new THREE.Vector2(q[0],q[1])));return crease(new THREE.ExtrudeGeometry(s,{depth:.0052-.0018,bevelEnabled:true,bevelThickness:.0009,bevelSize:.0009,bevelOffset:-.0009,bevelSegments:2}).translate(0,0,.0009-.0026),40)})(),
 G_TNZ=rosca(.0034,.0040,0,.0210,.00125,{n:22,q:6});
const G_TNL=rosca(.0034,.0040,0,.0274,.00125,{n:22,q:6});
const tornNZ=(B,m,a,L=.0186)=>B.add(L>.0190?G_TNL:G_TNZ,BOM.za,m).add(cyl(.0035,-.0001,L+.0026,.0004,20),BOM.za,m).add(cyl(.0046,L-.0020,L+.0020,.0008,22),BOM.za,m).add(G_PAL,BOM.za,mul(m,MX(0,L,0,0,a)));
// q: distancia de la punta de cada tornillo al centro de su canal: donde toca la varilla que sujeta
const nuezB=(B,m,mt=BOM.nz,a=[.95,-.35],q=[.0087,.0052])=>{B.push(m);B.add(G_NZ1,mt);for(const g of G_NZ2)B.add(g,mt);tornNZ(B,mul(MX(.0070,0,q[0]),MX(0,0,0,Math.PI/2)),a[0],q[0]<.005?.0225:.0186);tornNZ(B,mul(MX(q[1],0,-.0380),MX(0,0,0,0,0,-Math.PI/2)),a[1],q[1]<.010?.0250:.0186);B.pop();return B};
/* ----- metacrilato macizo de sección redonda, con el eje en x: el rayo se desvía al entrar y al salir, y lo de detrás se ve invertido y estirado, como en una lente ----- */
const ACRI=HQ?wetMat({depthWrite:false,vertexShader:(CORTO?'centroid ':'')+'varying vec3 vW,vN,vAx;varying float vR;void main(){vN=mat3(modelMatrix)*normal;vAx=mat3(modelMatrix)*vec3(1.,0.,0.);vR=length(position.yz);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:WETG+PINTA('varying vec3 vW,vN,vAx;varying float vR;','vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN),A=normalize(vAx),b;if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),F=fres(c,.040);vec3 R=reflect(-V,N),d=refract(-V,N,.671);if(abs(dot(N,A))<.6){vec3 dp=d-A*dot(d,A);float t=min(-2.*vR*dot(N,dp)/max(dot(dp,dp),1e-5),.06);vec3 n2=normalize(N*vR+dp*t),e=refract(d,-n2,1.49);if(dot(e,e)<.5)e=reflect(d,-n2);b=mix(bgAt(vW+d*t,e,.30),bgAt(vW,-V,.012),.34);}else b=bgAt(vW,d,.30)*.93+.03;return vec4(enc((b*.93+.018)*vec3(.950,.972,.965)*(1.-F))+addL(tm(sua(skyE(R))*F*.85)),1.);')}):null;
/* ----- vástago aislante: metacrilato de 17 mm con casquillo de latón y agujero para la clavija; acaba en una espiga de 10 mm. m: cara exterior de la placa, con +x hacia fuera. Devuelve el marco de la clavija; fi: hacia dónde mira el agujero (0, arriba; +, hacia delante) ----- */
const VA={r:.0085,l:.170,rb:.0052,le:.030,rl:.0070,ll:.042,up:.033};
function vastago(G,B,m,fi=.70){const v=VA,q=mul(m,AXX);
 if(HQ){const g=lathe([[v.r,v.ll+.0004],[v.r,v.l-.0012],[v.r-.0012,v.l],[v.rb,v.l],[v.rb,v.l+v.le-.0022],[v.rb-.0022,v.l+v.le],[0,v.l+v.le]],.0005,44,{cell:.02}).applyMatrix4(AXX),a=wetMesh(G,g,ACRI,3);a.applyMatrix4(m);{const e=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(m);e.userData={pick:true,noFit:true,noFis:true};G.add(e)}const h=wetMesh(G,lathe([[v.r,.0002],[v.r,v.ll+.0004]],.0002,48,{cell:.02}).applyMatrix4(AXX),glassMat({a:.012,e:.70,p:3.0,k:1.1}),4);h.applyMatrix4(m)}
 // latón: anillo roscado junto a la placa, casquillo y fondo cónico, que brilla como una estrella
 B.add(rosca(v.rl+.0004,v.rl+.0010,.0002,.0068,.00080,{n:44,q:5}),M.bra,q).add(cyl(v.rl+.0005,.0001,.0069,.0002,40),M.bra,q).add(lathe([[0,.0060],[v.rl,.0060],[v.rl,v.ll-.0040],[v.rl-.0042,v.ll],[0,v.ll-.0026]],.0004,48,{cell:.006}),M.bra,q);
 const p=mul(m,MX(v.up,0,0),MX(0,0,0,-Math.PI/2+fi),MX(0,0,v.r-.0006));B.add(ring(.0021,.0036,-.0030,.0004,.0003,26),M.bra,mul(p,AZ));return p}
/* ----- placa de 283 mm: s, hacia dónde mira su cara interior (la que da al hueco); m: centro de esa cara ----- */
const G_PLA=rbox(BO.TP,BO.PL,BO.PL,.00035,.0118);
const placaB=(B,m,s,o={})=>{B.add(G_PLA,o.mt||BOM.al,mul(m,MX(-s*BO.TP/2,0,0,o.g||0)));return B};
/* ----- placa montada: jinete, varilla, nuez, vástago y placa. G: su grupo; B: su cuerpo; x: sitio del jinete; s: hacia dónde mira la placa; c: color de la clavija; ang: giro de la clavija. o.atras: el vástago pasa por detrás del poste, con la nuez de pie. Devuelve la clavija ----- */
function portaplaca(G,B,x,s,c,ang=0,o={}){jineteB(B,MX(x,0,0));const y=BO.yc,X=x+DXV,z=o.atras?-BO.da:BO.dz,q=o.fi??.70;if(o.atras)nuezB(B,mul(MX(X,y-.0048,.0050),MX(0,0,0,0,0,Math.PI/2)),o.nz||BOM.nz,o.a,[.0002,.0134]);else nuezB(B,s<0?MX(X,y,z):mul(MX(X,y,z),MX(0,0,0,0,0,Math.PI)),o.nz||BOM.nz,o.a);
 placaB(B,MX(x+s*BO.HOLD,y,z),s,o);const f=vastago(G,B,mul(MX(x+s*(BO.HOLD-BO.TP),y,z),MX(0,0,0,0,s>0?Math.PI:0)),s>0?-q:q);return clav(B,f,c,ang)}
