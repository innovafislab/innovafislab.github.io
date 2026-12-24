/* ================= bobinas de Helmholtz en su bastidor ================= */
// Las de las fotos del montaje de la carga específica: dos aros de hilo de cobre esmaltado en granate, unidos por dos largueros abajo y un travesaño gris arriba, sobre dos perfiles negros con sus bornes. Medidas sacadas de las fotos (m). Usa amp_base.js y amp_py.js
// Marco propio: x, a la derecha; y, arriba, con la mesa en 0; z, el eje de los aros, con el de delante en +e
// y: altura del eje; Ri, Ro: radios; w: ancho del devanado; n: espiras a lo ancho; c: capas; ar: a qué ángulo, desde abajo, van los largueros; zp: donde acaban
const HB={y:.1680,Ri:.1435,Ro:.1555,w:.0240,e:.0750,n:16,c:8,ar:30*DEG,zp:.1020};
const HBM={gri:mat('#62676b',.50,.08,{grain:.000030,gs:.022,cloud:.24,scr:.26,wear:.26,wcol:'#9a9ea1',id:'hbg',envMapIntensity:.85}), // aluminio pintado de gris
 neg:mat('#1f2021',.46,0,{grain:.000030,gs:.022,cloud:.24,scr:.26,wear:.20,wcol:'#4d4e50',id:'hbn',after:GRIS,envMapIntensity:.85}),     // chapa y plástico negros
 bla:mat('#dedbd0',.42,0,{grain:.000010,gs:.020,cloud:.2,scr:.16,id:'hbb'})};                                                        // pies
// Hilos esmaltados, uno al lado de otro. uv.x: número de espira a lo ancho; en las dos caras, 100 más el número de capa: ahí las capas pares asoman y las impares quedan hundidas entre ellas. uv.y: metros a lo largo
const HILO=mat('#5a1f1c',.24,0,{id:'hlb',uv:true,dust:.03,head:'uniform mat4 modelMatrix;vec3 cobr(vec3 r){float q=max(r.r,max(r.g,r.b));return r*mix(vec3(1.55,.74,.70),vec3(2.1,1.35,1.22),smoothstep(.9,5.,q));}',frag:`
vec3 hN=normal,oT=normalize(cross(vec3(0.,0.,1.),vOP-vec3(0.,${HB.y.toFixed(4)},0.))),hA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*cross(oT,normalize(vON)));
float ca=step(50.,vUU.x),hu=vUU.x+(texture2D(tN,vec2(vUU.y*.9,vUU.x*.011)).g-.5)*.26,hi=floor(hu),hr=fract(sin(hi*12.9898)*43758.5453),hp=fwidth(vUU.x),hf=smoothstep(.25,.58,hp),hd=ca*step(.5,fract(hi*.5+.01));
float ht=clamp(fract(hu)*2.-1.,-.96,.96),hc=sqrt(1.-ht*ht);normal=normalize(hN*hc+hA*ht);normal=mix(normal,hN,hf);
{float s=texture2D(tN,vec2(vUU.y*7.+hr,hr)).r;diffuseColor.rgb*=mix(vec3(.98),mix(vec3(.80,.73,.70),vec3(1.20,1.18,1.12),hr)*(.90+.20*s),1.-smoothstep(.26,.75,hp));roughnessFactor*=mix(1.05,.86+.32*hr,1.-hf);}
// en las caras: parte del píxel que ocupan las capas que asoman
float hw=max(hp*.5,.02),h1=hu*.5-hw*.5,h2=hu*.5+hw*.5,cv=(floor(h2)*.5+min(fract(h2),.5)-floor(h1)*.5-min(fract(h1),.5))/hw,fa=mix(1.,mix(.30,1.14,cv),ca);
float hs=mix(.14+.86*smoothstep(.10,.90,hc),.70,hf)*fa;diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(1.42)),diffuseColor.rgb,mix(hc,.80,hf));diffuseColor.rgb*=mix(1.,1.20,hf);IR*=vec4(vec3(hs),hs*mix(.66,.85,hf));`,
 rad:'if(hf>.01){vec3 r=vec3(0.);float W=0.;for(int i=0;i<5;i++){float t=(float(i)-2.)*.42,c=sqrt(1.-t*t);vec3 n=normalize(hN*c+hA*t);r+=radi(geometry.viewDir,n,material.specularRoughness)*c;W+=c;}radiance=mix(radiance,r/W*1.15,hf);}',after:'radiance=cobr(radiance);'});
// el aro: sus cuatro caras, cada una con sus filas de vértices. Centro en el origen, eje z. La costura queda abajo
const G_ARO=(()=>{const {Ri,Ro,w,n,c}=HB,h=w/2,NA=156,P=[],N=[],U=[],I=[],rj=[],cara=(L,nr,nz)=>{const o=P.length/3,m=L.length;for(let i=0;i<=NA;i++){const t=i/NA*2*Math.PI,s=Math.sin(t),k=-Math.cos(t);for(const [r,z,u] of L){P.push(r*s,r*k,z);N.push(nr*s,nr*k,nz);U.push(u,t*r)}}
  // sentido de los triángulos: el que mira hacia la normal
  const q=j=>V3(P[3*j],P[3*j+1],P[3*j+2]),a=q(o),b=q(o+1).sub(a),e=q(o+m).sub(a),sg=b.cross(e).dot(V3(N[3*o],N[3*o+1],N[3*o+2]))>0?1:-1;rj.push([o,NA+1,m,sg]);
  for(let i=0;i<NA;i++)for(let j=0;j<m-1;j++){const A=o+i*m+j,B=A+1,C=A+m,D=C+1;if(sg>0)I.push(A,B,C,B,D,C);else I.push(A,C,B,B,C,D)}},
  lin=(k,f)=>Array.from({length:k+1},(_,i)=>f(i/k));
 cara(lin(5,t=>[Ri,-h+w*t,n*t]),-1,0);cara(lin(5,t=>[Ro,-h+w*t,n*t+.5]),1,0);for(const s of[-1,1])cara(lin(3,t=>[Ri+(Ro-Ri)*t,s*h,100+c*t]),0,s);
 const g=geo(P,N,I,U);g.userData.rj=rj;return g})();
// marco de una pieza puesta en el aro a un ángulo a desde abajo (positivo hacia la derecha): x, a lo largo del aro; y, hacia el centro; un punto del aro está en (0, −r)
const enAro=a=>mul(MX(0,HB.y,0),MX(0,0,0,0,0,a));
// larguero o travesaño con las muescas por las que pasan los aros. r0, r1: a qué radios van sus cantos; zl: medio largo; hu: hasta qué radio llega la muesca; t: grueso
const larG=(r0,r1,zl,hu,t,q=0)=>{const s=new THREE.Shape(),g=HB.w/2+.0004,L=[[-zl,-r0]];for(const c of[-HB.e,HB.e])L.push([c-g,-r0],[c-g,-hu],[c+g,-hu],[c+g,-r0]);L.push([zl,-r0]);if(q)L.push([zl,-r1+q],[zl-.3*q,-r1+.3*q],[zl-q,-r1],[-zl+q,-r1],[-zl+.3*q,-r1+.3*q],[-zl,-r1+q]);else L.push([zl,-r1],[-zl,-r1]);L.reverse().forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();
 return plancha(s,t,.0006,.013).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0))).translate(t/2,0,0)};
// tira doblada: P, su línea media en el plano (z, y); t: grueso; w: ancho, en x
const tiraD=(P,t,w)=>{const n=P.length,L=[],R=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;L.push([p[0]-dy/l*t/2,p[1]+dx/l*t/2]);R.push([p[0]+dy/l*t/2,p[1]-dx/l*t/2])});const s=new THREE.Shape();[...L,...R.reverse()].forEach((p,i)=>s[i?'lineTo':'moveTo'](...p));s.closePath();
 return crease(new THREE.ExtrudeGeometry(s,{depth:w,steps:2,bevelEnabled:false}).translate(0,0,-w/2),40).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0)))};
// borne de seguridad que sobresale de una chapa; el eje z de m sale de ella
const G_BOS=lathe([[.0064,0],[.0064,.0100],[.0055,.0108],[.0034,.0108],[.0032,.0092],[.0026,.0088],[.0026,.0010]],.0005,30),BOSH=.0108,bornS=(B,m,c)=>B.add(G_BOS,SKC[c],mul(m,AZ)).add(ring(.0020,.0026,.0010,.0100,.0002,14),M.nik,mul(m,AZ)).add(lathe([[.0021,.0014],[0,.0014]],.0001,14),M.blk2,mul(m,AZ));
// o.cl: clavijas puestas {di, dd, ti, td: [color, hacia dónde sale el cable]}: d, bobina de delante; t, la de detrás; i, borne de la izquierda; d, el de la derecha, vistos los dos desde delante. o.tubo: [altura del eje del tubo, radio]: lleva los dos soportes del tubo
function bobinas(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{y,Ri,Ro,w,e,ar,zp}=HB;O.cl={};
 for(const s of[-1,1])B.add(G_ARO,HILO,MX(0,y,s*e));
 // bridas de plástico que sujetan el devanado, cada 45°; a los lados, en el sitio de las que faltan, van los soportes del tubo
 for(const s of[-1,1])for(const a of[22.5,67.5,112.5,157.5,-22.5,-67.5,-112.5,-157.5]){if(o.tubo&&Math.abs(a)===67.5)continue;const c=s*e;B.push(enAro(a*DEG)).add(rbox(.0118,.0018,w+.0040,.0005,.008,1),HBM.neg,MX(0,-Ro-.0008,c)).add(rbox(.0112,.0016,w+.0036,.0005,.008,1),HBM.neg,MX(0,-Ri+.0007,c)).add(rbox(.0164,.0034,w+.0010,.0013,.008,2),HBM.neg,MX(.0010,-Ro-.0026,c)).add(rbox(.0028,.0016,w-.0030,.0005,.010,1),HBM.neg,MX(.0050,-Ro-.0046,c));
  for(const q of[-1,1])B.add(rbox(.0114,Ro-Ri+.0022,.0018,.0005,.007,1),HBM.neg,MX(0,-(Ri+Ro)/2,c+q*(w/2+.0009)));B.pop()}
 // largueros de abajo, con sus pletinas niqueladas y el tornillo de mano que lleva cada uno en medio
 const LA=larG(Ri,.1775,zp-.0002,Ro+.0014,.0100);for(const s of[-1,1]){B.push(enAro(s*ar)).add(LA,HBM.gri);
  for(const q of[-1,1]){const c=q*e;B.add(rbox(.0112,.0012,w+.0006,.0004,.010,1),HBM.neg,MX(0,-Ro-.0007,c)).add(rbox(.0112,.0014,.0470,.0005,.009,1),M.nik,MX(0,-Ri+.0007,c));for(const u of[-1,1])tornC(B,MX(0,-Ri+.0014,c+u*.0181),.0034,'cruz',M.nik,.4+u*s+q)}
  const X=mul(MX(0,-.1600,.0040),MX(0,0,0,0,0,-s*Math.PI/2));B.add(cyl(.0022,.0048,.0180,.0002,14),M.nik,X).add(lathe([[.0021,.0110],[.0040,.0110],[.0044,.0116],[.0044,.0170],[.0021,.0172]],.0003,24),M.nik,X).add(lathe([[0,.0170],[.0078,.0170],[.0078,.0204],[0,.0206]],.0006,36),M.nik,X).add(cyl(.0022,-.0120,-.0048,.0004,14),M.nik,X);B.pop()}
 // travesaño de arriba, con el fleje para sujetar una sonda en un costado
 {const s=enAro(Math.PI);B.push(s).add(larG(Ri+.0010,.1745,.0970,Ro+.0008,.0100,.0030),HBM.gri);for(const q of[-1,1]){const c=q*e;B.add(rbox(.0096,.0014,.0400,.0005,.009,1),M.nik,MX(0,-Ri+.0008,c));for(const u of[-1,1])tornC(B,MX(0,-Ri+.0015,c+u*.0160),.0032,'cruz',M.nik,.9+u+q)}
  // el costado derecho del travesaño está en −x de este marco; el tornillo, en la parte plana del fleje, hacia delante
  const P=[[-.0170,0],[-.0040,0],[.0010,.0004],[.0036,.0030],[.0062,.0040],[.0125,.0040]];B.add(tiraD(P,.0008,.0110),M.nik,mul(MX(-.0054,-.1610,0),MX(0,0,0,0,0,Math.PI/2)));tornC(B,mul(MX(-.0058,-.1610,.0120),MX(0,0,0,0,0,Math.PI/2)),.0032,'cruz',M.nik,.3);B.add(lathe([[0,0],[.0036,0],[.0036,.0026],[0,.0028]],.0004,6),M.nik,mul(MX(.0050,-.1610,.0120),MX(0,0,0,0,0,-Math.PI/2)));B.pop()}
 // perfiles negros, delante y detrás: chapa de pie y ala hacia fuera, con dos pies, dos tornillos y dos bornes
 const v=new THREE.Shape(),xl=.0925;v.moveTo(-xl,.0046);v.lineTo(xl,.0046);v.lineTo(xl,.0310);v.lineTo(xl-.0007,.0327);v.lineTo(xl-.0025,.0335);v.lineTo(-xl+.0025,.0335);v.lineTo(-xl+.0007,.0327);v.lineTo(-xl,.0310);v.closePath();const VE=plancha(v,.0020,.0004,.011),h=new THREE.Shape(),z1=zp+.0220;h.moveTo(-xl,-zp-.0004);h.lineTo(-xl,-z1+.0080);h.lineTo(-xl+.0080,-z1);h.lineTo(xl-.0080,-z1);h.lineTo(xl,-z1+.0080);h.lineTo(xl,-zp-.0004);h.closePath();const HO=plancha(h,.0020,.0004,.011).applyMatrix4(new THREE.Matrix4().makeBasis(V3(1,0,0),V3(0,0,-1),V3(0,1,0)));
 for(const s of[1,-1]){const R=MX(0,0,0,0,s>0?0:Math.PI);B.push(R).add(VE,HBM.neg,MX(0,0,zp)).add(HO,HBM.neg,MX(0,.0046,0)).add(rbox(2*xl-.0006,.0022,.0022,.0009,.014,1),HBM.neg,MX(0,.0072,zp+.0028));
  for(const u of[-1,1]){tornC(B,mul(MX(u*.0847,.0220,zp+.0020),AZ),.0034,'cruz',M.nik,u+s);B.add(lathe([[0,.0066],[.0056,.0066],[.0056,.0074],[.0046,.0081],[0,.0083]],.0005,30),HBM.bla,MX(u*.0850,0,zp+.0122)).add(lathe([[0,.0001],[.0060,.0001],[.0068,.0016],[.0068,.0045],[0,.0045]],.0006,30),HBM.bla,MX(u*.0850,0,zp+.0122))}B.pop()}
 // los bornes: el rojo a la izquierda y el azul a la derecha, vistos desde delante, en las dos bobinas
 for(const [n,s] of[['d',1],['t',-1]])for(const [j,u] of[['i',-1],['d',1]]){const m=mul(MX(0,0,0,0,s>0?0:Math.PI),MX(s*u*.0704,.0182,zp+.0020));bornS(B,m,u<0?'r':'b');const c=(o.cl||{})[n+j];if(c)O.cl[n+j]=clav(B,mul(m,MX(0,0,BOSH)),c[0],c[1]);
  // principio y final del hilo, del devanado al borne, por dentro del perfil
  const a=u*21*DEG,R=Ro+.0010,p=V3(R*Math.sin(a),y-R*Math.cos(a),s*(e+.0060)),q=V3(u*.0704,.0182,s*(zp-.0040));B.add(tube([[p.x-u*.0100,p.y-.0030,p.z-s*.0030],[p.x,p.y-.0004,p.z],[p.x+u*.0060,p.y-.0010,p.z+s*.0070],[q.x-u*.0030,q.y-.0040,q.z-s*.0050],[q.x,q.y,q.z]],.00078,34,7),HILO1).add(cyl(.0022,-.0045,.0002,.0003,6),M.bra,mul(MX(u*.0704,.0182,s*zp),MX(0,0,0,s*Math.PI/2)))}
 // etiqueta del perfil de delante
 rotulo(B,.0300,.0105,14,(x,W,H)=>{x.fillStyle='#dcdcd6';x.beginPath();x.roundRect?x.roundRect(.2,.2,W-.4,H-.4,1):x.rect(.2,.2,W-.4,H-.4);x.fill();x.fillStyle='#2a2d31';x.textBaseline='alphabetic';tx(x,'Bobinas de Helmholtz',W/2,4.6,2.7,'center',700);tx(x,'I máx. 5 A',W/2,8.3,2.5,'center',500)},'hbo',MX(-.0060,.0195,zp+.00215));
 if(o.tubo)for(const s of[-1,1])soporteT(B,s,...o.tubo);
 B.done();O.cen=()=>hacia(O.W,0,y,0);O.sa=n=>O.sal(O.cl[n]);return O}
const HILO1=mat('#5a1f1c',.30,0,{dust:.02,id:'hl1',envMapIntensity:.9});
// Soporte del tubo, a un lado: un canal negro que va de un aro al otro, sujeto a ellos con dos pletinas, y un fleje niquelado que abraza el cuello. yt: altura del eje del tubo; rt: radio del cuello
function soporteT(B,s,yt,rt){const {y,Ri,Ro,w,e}=HB,a=s*68.5*DEG,A=enAro(a),r0=.1205,r1=.1424,zl=e+w/2+.0030;
 // marco del soporte: x, a lo largo del aro, hacia arriba (u); y, hacia el centro; el fondo del canal queda abajo
 B.push(A);const u=s;B.add(rbox(.0016,r1-r0,2*zl,.0005,.012,1),HBM.neg,MX(-u*.0060,-(r0+r1)/2,0));for(const r of[r0+.0008,r1-.0008])B.add(rbox(.0128,.0016,2*zl,.0005,.012,1),HBM.neg,MX(-u*.0004,-r,0));
 // tope de cada extremo, pletinas a los dos lados del aro y el tornillo que las aprieta
 for(const q of[-1,1]){B.add(rbox(.0128,.0446,.0018,.0006,.009,1),HBM.neg,MX(-u*.0004,-(r0+.1651)/2,q*(zl+.0007))).add(rbox(.0128,.0224,.0018,.0006,.009,1),HBM.neg,MX(-u*.0004,-.1539,q*(e-w/2-.0011))).add(cyl(.0019,e-w/2-.0040,zl+.0030,.0002,12),M.nik,mul(MX(0,-.1606,0),MX(0,0,0,q*Math.PI/2))).add(lathe([[0,zl+.0016],[.0044,zl+.0016],[.0044,zl+.0070],[.0036,zl+.0082],[0,zl+.0082]],.0006,24,{mod:KN(10,.08),r0:.0030}),HBM.neg,mul(MX(0,-.1606,0),MX(0,0,0,q*Math.PI/2))).add(cyl(.0018,zl+.0080,zl+.0090,.0003,16),M.nik,mul(MX(0,-.1606,0),MX(0,0,0,q*Math.PI/2)));tornC(B,mul(MX(-u*.0004,-r0-.0100,q*(zl+.0016)),MX(0,0,0,q*Math.PI/2)),.0022,'cruz',HBM.neg,.5)}
 // taco sobre el que se atornilla el fleje
 B.add(rbox(.0030,.0150,.0150,.0006,.01,1),HBM.neg,MX(-u*.0038,-.1312,0));tornC(B,mul(MX(-u*.0015,-.1312,0),MX(0,0,0,0,0,-u*Math.PI/2)),.0030,'cruz',M.nik,.7);B.pop();
 // fleje: del taco sube a los dos lados del cuello y lo abraza hasta pasar de la mitad; las puntas, dobladas hacia fuera
 const c=hacia(A,-u*.0022,-.1312,0),yb=c.y-yt,R=rt+.0006,f=t=>[R*Math.sin(t),-R*Math.cos(t)],P=[],f0=38*DEG,f1=112*DEG;P.push([0,yb],[.0030,yb],[.0056,yb+.0010]);const [z0,y0]=f(f0);for(let i=1;i<6;i++){const t=i/6;P.push([.0056+(z0-.0056)*t,yb+.0010+(y0-yb-.0010)*(.35*t+.65*t*t)])}for(let i=0;i<=16;i++)P.push(f(f0+(f1-f0)*i/16));{const [z,Y]=f(f1);P.push([z+.0010,Y+.0018],[z+.0030,Y+.0034],[z+.0050,Y+.0040])}
 const L=[...P.slice(1).reverse().map(q=>[-q[0],q[1]]),...P],g=tiraD(L,.0008,.0130),p=g.attributes.position,nn=g.attributes.normal,x0=c.x+s*.0045,yk=-rt-.0010,be=21.5*DEG;
 // por debajo del cuello, el fleje se va inclinando hasta quedar plano sobre el taco
 for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),t=cl((yk-Y)/(yk-yb),0,1),b=s*be*t;p.setXYZ(i,x0-s*.0045*t*t+X*Math.cos(b),yt+Y-X*Math.sin(b),p.getZ(i));const a1=nn.getX(i),a2=nn.getY(i);nn.setXYZ(i,a1*Math.cos(b)+a2*Math.sin(b),a2*Math.cos(b)-a1*Math.sin(b),nn.getZ(i))}
 B.add(g,M.nik)}
/* ----- lo que no se ve: la corriente que recorre los dos devanados y el campo que crean ----- */
// O: las bobinas. ver(sí o no); pon(k): intensidad (1, la de referencia); anda(dt): avanza la corriente
function campoBob(O){const G=new THREE.Group(),{y,Ri,Ro,w,e}=HB,R=(Ri+Ro)/2;G.position.y=y;G.visible=false;O.g.add(G);let hecho=false,K=0,mL=null;const u={uF:{value:0},uL:{value:1},uA:{value:0}},
 mP=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:u,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uF,uL,uA;varying vec2 vU;void main(){float p=fract((vU.x*uL-uF)/.046),a=pow(max(0.,sin(3.14159*p)),2.6)*smoothstep(0.,.14,vU.y)*smoothstep(0.,.14,1.-vU.y);gl_FragColor=vec4(1.,.97,.80,a*uA);}'}),
 // campo de las dos espiras (Biot y Savart, sumando tramos); la corriente va en sentido antihorario vista desde delante, así que el campo sale hacia delante
 seg=96,CS=Array.from({length:seg},(_,i)=>Math.cos((i+.5)/seg*2*Math.PI)),Bf=(r,z)=>{let br=0,bz=0;for(const z0 of[-e,e])for(const c of CS){const d=z-z0,q=r*r+R*R-2*r*R*c+d*d,k=1/(q*Math.sqrt(q));br+=R*c*d*k;bz+=(R*R-R*r*c)*k}return [br,bz]},
 linea=r0=>{const L=[];for(const s of[-1,1]){const P=[];let r=r0,z=0;for(let i=0;i<120;i++){const h=.0030*s,[a,b]=Bf(r,z),m=Math.hypot(a,b)||1,[a2,b2]=Bf(r+a/m*h/2,z+b/m*h/2),n=Math.hypot(a2,b2)||1;r=Math.max(0,r+a2/n*h);z+=b2/n*h;if(Math.abs(z)>.192)break;if(i%5===4)P.push([r,z])}L.push(P)}return [...L[0].reverse(),[r0,0],...L[1]]};
 const haz=()=>{hecho=true;const ds=.0011,per=2*Math.PI*R,n=150,banda=(r0,z0,r1,z1)=>{const P=[],U=[],I=[];for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,s=Math.sin(t),c=-Math.cos(t);P.push(r0*s,r0*c,z0,r1*s,r1*c,z1);U.push(i/n,0,i/n,1);if(i<n){const k=2*i;I.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const q=augN(new THREE.Mesh(g,mP));q.renderOrder=6;G.add(q)};mP.side=THREE.DoubleSide;
  // un número entero de destellos por vuelta, para que no haya costura
  u.uL.value=Math.round(per/.046)*.046;for(const q of[-1,1]){const c=q*e,h=w/2;banda(Ro+ds,c-h,Ro+ds,c+h);banda(Ri-ds,c-h,Ri-ds,c+h);banda(Ri,c+h+ds,Ro,c+h+ds);banda(Ri,c-h-ds,Ro,c-h-ds)}
  for(const [r0,A] of[[0,[0]],[.042,[30,90,150,210,270,330]],[.084,[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5]]]){const L=linea(r0);for(const a of A){const c=Math.cos(a*DEG),s=Math.sin(a*DEG),q=lineaB(G,L.map(([r,z])=>[r*c,r*s,z]),{r:.0010,n:80,flechas:[.24,.76,.985],m:mL||undefined});mL=q.m}}
  letra(G,'B',[.020,.020,.205],.030);letra(G,'I',[Ro*.74,Ro*.74+.014,e+w/2+.012],.028,'#b07400')};
 return {G,ver(v){if(v&&!hecho)haz();G.visible=v},pon(k){K=k;if(mL)mL.opacity=.40+.55*Math.min(1,Math.abs(k));u.uA.value=(.26+.40*Math.min(1,Math.sqrt(Math.abs(k))))},anda(dt){if(!G.visible)return false;u.uF.value=(u.uF.value+Math.sign(K)*.085*Math.min(1,Math.sqrt(Math.abs(K)))*dt)%.046;return true}}}
