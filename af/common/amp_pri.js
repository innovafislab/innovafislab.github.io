/* ================= bobina de campo (primaria) ================= */
// La larga de las fotos: 485 espiras por metro en 750 mm, en una sola capa de hilo esmaltado rojo oscuro, sobre un tubo hueco de 70 mm. La sujetan dos caperuzas grises, abiertas por dentro, con la boca del tubo abocinada y un borne en la parte baja de la cara de fuera. Encima, un carril con dos cursores, aquí recogidos junto a los extremos, y la etiqueta de los datos
// Marco propio: x, el eje; y = 0, la mesa. Usa emo_sol.js (los grises) y phy.js
const PR={L:.750,R:.0395,Ri:.0350,yc:.1055,w:.0580,h:.0640,xi:.3885,d0:.0165,d1:.0315,yk:.0580,th:.0034,rf:.0088,rh:.0070,y0:.0016,sy:.0400,sz:.0220,n1:485};
const prX=y=>{const a=PR.d0+(PR.d1-PR.d0)*(y-PR.y0)/PR.yk,b=PR.d1,k=.0036;return (a+b-Math.sqrt((a-b)*(a-b)+k*k))/2+.0006}; // grueso de la caperuza a cada altura: por abajo se afina
// malla de filas × columnas: f(i, j) → [x, y, z]; da: ángulo a partir del cual una arista se ve viva
const mallaF=(n,m,f,ang=34,inv)=>{const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i,j));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;inv?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));return crease(g,ang)};
// una caperuza: x = 0 en su borde de dentro, hacia fuera; el borne, en z > 0
const G_CAP=(()=>{let r=null;return ()=>{if(r)return r;const {w,h,yc,y0,th,rf,rh,Ri}=PR,O=[],na=30,nl=9;
 // contorno: sube por delante, da la vuelta por arriba y baja por detrás; [z, y, nz, ny]
 for(let i=0;i<nl;i++)O.push([w,y0+(yc-y0)*i/nl,1,0]);for(let i=0;i<=na;i++){const a=Math.PI*i/na,c=Math.cos(a),s=Math.sin(a),l=Math.hypot(c/w,s/h);O.push([w*c,yc+h*s,c/w/l,s/h/l])}for(let i=nl-1;i>=0;i--)O.push([-w,y0+(yc-y0)*i/nl,-1,0]);
 const n=O.length-1,pt=(i,d,x)=>{const [z,y,a,b]=O[i];return [x,y-b*d,z-a*d]},yd=(i,d)=>O[i][1]-O[i][3]*d,
 // por fuera: el canto de dentro, la banda y el redondeo hacia la cara
 fu=mallaF(n,13,(i,j)=>{const X=prX(yd(i,rf));if(j===0)return pt(i,.0008,0);if(j===1)return pt(i,0,.0009);if(j<6)return pt(i,0,.0009+(X-rf-.0009)*(j-1)/4);const f=(j-5)/8*Math.PI/2;return pt(i,rf*(1-Math.cos(f)),X-rf+rf*Math.sin(f))},34),
 de=mallaF(n,5,(i,j)=>{const X=prX(yd(i,th))-th;if(j===0)return pt(i,.0008,0);if(j===1)return pt(i,th,.0002);return pt(i,th,.0002+(X-.0002)*(j-1)/4)},34,true),
 // distancia del eje a un contorno metido d
 D=(t,d)=>{const c=Math.cos(t),s=Math.sin(t),W=w-d,H=h-d;if(s>=0)return 1/Math.hypot(c/W,s/H);const a=W/Math.max(1e-9,Math.abs(c)),b=(yc-y0)/-s;return Math.min(a,b)},
 A=d=>{const a=Math.atan2(-(yc-y0),w-d),L=[a,Math.PI-a-2*Math.PI];for(let i=0;i<72;i++)L.push(-Math.PI/2+2*Math.PI*i/72);L.push(-Math.PI/2);const S=[...new Set(L.map(v=>+(v<-Math.PI/2-1e-9?v+2*Math.PI:v).toFixed(6)))].sort((p,q)=>p-q);S.push(S[0]+2*Math.PI);return S.filter((v,i)=>!i||v-S[i-1]>.004)},
 T=A(rf),T2=A(th),R1=Ri+rh,
 // cara de fuera, de la boca al redondeo; y la boca, abocinada
 ca=mallaF(T.length-1,8,(i,j)=>{const t=T[i],q=R1+(D(t,rf)+.0002-R1)*j/8,y=yc+q*Math.sin(t);return [prX(y),y,q*Math.cos(t)]},24,true),
 bo=mallaF(T.length-1,8,(i,j)=>{const t=T[i],s=Math.sin(t),X=prX(yc+R1*s);if(j===8)return [0,yc+Ri*s,Ri*Math.cos(t)];const f=j/7*Math.PI/2,q=R1-rh*Math.sin(f);return [X-rh*(1-Math.cos(f)),yc+q*s,q*Math.cos(t)]},40),
 pa=mallaF(T2.length-1,5,(i,j)=>{const t=T2[i],a=.0400,q=a+(D(t,th)+.0002-a)*j/5,y=yc+q*Math.sin(t);return [prX(y)-th,y,q*Math.cos(t)]},24);
 return r=[fu,de,ca,bo,pa]}})();
// suelo de la caperuza: en planta, con las esquinas de fuera tan redondas como la caperuza
const G_PIS=(()=>{let r=null;return ()=>{if(r)return r;const {w,rf,y0}=PR,X=prX(y0)-.0004,a=w-.0004,s=new THREE.Shape();s.moveTo(-a,-.0002);s.lineTo(a,-.0002);s.lineTo(a,X-rf);s.quadraticCurveTo(a-.0002,X-.0002,a-rf,X);s.lineTo(-a+rf,X);s.quadraticCurveTo(-a+.0002,X-.0002,-a,X-rf);s.closePath();return r=plancha(s,.0030,.0004,.011).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,1),V3(1,0,0),V3(0,1,0)))}})();
// hilo rojo: como cobreS (emo_cob.js), con las espiras a la vista en el perfil: cerca del borde, el hueco entre dos espiras deja ver lo que hay detrás
const prHil=(()=>{const p=1/PR.n1,W=.955;return mat('#7f2118',.19,.86,{id:'prh',uv:true,dust:.012,uniforms:{uFi:FINO},head:'uniform float uFi;uniform mat4 modelMatrix;float cuF=0.;vec3 cuA,cuN;',frag:`
vec3 hA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(1.,0.,0.)),hN=normal;float hu=vUU.x+(texture2D(tN,vec2(vUU.y*2.1,vUU.x*.013)).g-.5)*.10,hi=floor(hu),hr=fract(sin(hi*12.9898)*43758.5453),hp=fwidth(vUU.x),hf=smoothstep(mix(.22,.36,uFi),mix(.46,.80,uFi),hp);
float hq=(fract(hu)*2.-1.)/${W.toFixed(3)},ht=clamp(hq*(1.+.05*step(.86,hr)),-.985,.985),hc=sqrt(1.-ht*ht);
{float g=abs(dot(hN,normalize(vViewPosition))),s=${PR.R.toFixed(4)}*(1.-sqrt(max(0.,1.-g*g)));if(!isOrthographic&&s<${(p/2*W).toFixed(6)}*(1.-hc)*(1.-hf))discard;}
normal=normalize(hN*hc+hA*ht);normal=mix(normal,hN,hf);float hg=texture2D(tN,vec2(vUU.y*.9,vUU.x*.021)).g;
{float s=texture2D(tN,vec2(vUU.y*9.+hr,hr)).r;diffuseColor.rgb*=mix(1.,.82+.28*hr+.10*(s-.5),1.-smoothstep(.12,.40,hp))*(.90+.20*hg);roughnessFactor*=mix(1.02,.82+.40*hr,1.-hf);}
float hin=1.-smoothstep(1.-min(.9,hp*1.3),1.+hp*1.3,abs(hq)),hv=mix(hin,.94,hf);diffuseColor.rgb=mix(vec3(.010,.0025,.002),diffuseColor.rgb,hv);diffuseColor.rgb*=mix(vec3(1.),vec3(1.32,4.9,6.8),hf);totalEmissiveRadiance+=hf*(.25+clamp(IR.a,0.,1.))*vec3(.0040,.0150,.0170);metalnessFactor*=hv;roughnessFactor=mix(.6,roughnessFactor,hv);
float hs=mix(.03+.97*smoothstep(.22,.92,hc),.72,hf);hs=mix(.10,hs,hv);diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(1.15)),diffuseColor.rgb,mix(hc,.7,hf));IR*=vec4(vec3(hs),hs);cuF=hv*mix(.55+.45*smoothstep(.2,1.,hc),.86,hf)*(.66+.68*mix(hr,hg,hf));cuA=hA;cuN=hN;`,
 rad:`if(hf>.01){vec3 r=vec3(0.);float W=0.;for(int i=0;i<7;i++){float t=(float(i)-3.)*.29,c=sqrt(1.-t*t);vec3 n=normalize(hN*c+hA*t);r+=radi(geometry.viewDir,n,material.specularRoughness)*c;W+=c;}radiance=mix(radiance,r/W,hf);}`,
 // las luces de la sala, que en un hilo salen como franjas a lo largo de la bobina: la ventana y dos tubos del techo
 after:`{float L=max(radiance.r,max(radiance.g,radiance.b));radiance*=mix(.80,1.10,smoothstep(.35,2.6,L));vec3 T=normalize(cross(cuA,cuN)),V=geometry.viewDir;float s=0.;
#define FRP(l,w,k) {vec3 H=normalize((viewMatrix*vec4(l,0.)).xyz+V);float a=dot(H,T)/w,b=dot(H,cuA)/.95,c=max(dot(H,cuN),.04);s+=k*exp(-(a*a+b*b)/(c*c))*step(.04,dot(H,cuN));}
FRP(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.110,3.2)FRP(vec3(-.180,.930,.320),.052,5.0)FRP(vec3(.520,.800,-.100),.056,3.4)
radiance+=vec3(1.,1.22,1.42)*s*cuF*(.25+.75*clamp(IR.a,0.,1.));}`})})();
// La luz calculada se suma dirección a dirección: al pie de un cilindro alto y delgado, sobre su brida, salían rayos claros y oscuros. En las bobinas que están de pie en la mesa, la de la brida de abajo y la del casquillo salen de una fórmula: el cilindro tapa ½ del cielo junto a él y asin(a/r)/π a una distancia r de su eje
soGri.userData.o.frag+='if(vWP.y<.040){vec3 w=alMundo(normal);if(w.y>.9&&vWP.y<.012){float r=length(vOP.xz),k=1.-asin(min(1.,.0165/max(r,.0165)))*.3183;IR=mix(IR,vec4('+E0T+'*k*.97,k),.85);}else if(abs(w.y)<.4){float q=.50+.24*dot(w.xz,vec2('+(l=>[-VENT[0]/l,-VENT[1]/l].map(v=>v.toFixed(3)).join(','))(Math.hypot(...VENT)||1)+'));IR=mix(IR,vec4('+E0T+'*q,q),.70);}}';
// por dentro del tubo largo la luz entra por las bocas y se apaga hacia el centro
const prTub=mat('#4b4d52',.60,0,{grain:.000020,gs:.02,cloud:.1,scr:.1,id:'prt',frag:'{float u=max(0.,'+(PR.L/2+.0135).toFixed(4)+'-abs(vOP.x))/'+PR.Ri.toFixed(4)+',q=.085+.60*exp(-u*.62);IR=vec4('+E0T+'*q,q);roughnessFactor=.7;}'});
const prAlu=mat('#b9bab4',.42,.30,{grain:.000014,gs:.02,cloud:.24,scr:.34,dust:.03,id:'pra'}),prCob=mat('#7f2118',.22,.80,{id:'prc'}),prGri=mat('#918e85',.48,0,{grain:.000030,gs:.024,cloud:.22,scr:.28,dust:.03,id:'prg'});
// o.cl: {i: [color, salida], d: …}: clavijas puestas en el borne de cada extremo
function primaria(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{L,R,Ri,yc,xi,h,y0,w,th,sy,sz,d0,d1,yk}=PR,mt=prGri,G=G_CAP(),X90=MX(0,0,0,0,0,-Math.PI/2),eje=mul(MX(0,yc,0),X90); // eje: lleva el de un torneado (y) al de la bobina (x)
 O.cl={};for(const s of[1,-1]){const m=MX(s*xi,0,0,0,s<0?Math.PI:0);B.push(m);for(const g of G)B.add(g,mt);
  // suelo de la caperuza, con dos agujeros para atornillarla, y tacos de goma
  B.add(G_PIS(),mt,MX(0,y0,0));for(const z of[-.0360,.0360])B.add(lathe([[.0040,.0030],[.0040,.0034],[.0024,.0034],[.0024,.0024]],.0002,20),mt,MX(d0*.46,y0,z)).add(cyl(.0025,.0026,.0032,.0001,16),M.blk2,MX(d0*.46,y0,z)).add(rbox(.0110,.0020,.0200,.0007,.01),M.gom,MX(d0/2,.0009,z*1.16));
  // casquillo entre el devanado y la caperuza
  B.add(ring(Ri,.0408,-.0132,d1-th+.0004,.0006,72,{cell:.010}),mt,mul(MX(0,yc,0),X90));
  // tornillo con caperuza de latón niquelado, arriba, que sujeta el carril; y el prisionero de la banda
  B.add(lathe([[0,0],[.0036,0],[.0036,.0012],[.0030,.0030],[.0014,.0040],[0,.0042]],.0004,20),M.nik,MX(.0094,yc+h-.0004,0));tornC(B,MX(.0110,.0800,w-.0002,Math.PI/2),.0016,'cruz',M.nik,1.1);
  // borne: por dentro asoma la tuerca, con el hilo de la bobina
  const b=Math.atan2(d1-d0,yk),q=MX(prX(sy)-.0002,sy,sz,b,Math.PI/2);O['j'+(s<0?'i':'d')]=mul(m,q);hemb(B,q,'k');B.add(cyl(.0052,-th-.0030,-th+.0004,.0004,6),M.nik,mul(q,AZ)).add(cyl(.0024,-th-.0080,-th-.0026,.0003,16),M.nik,mul(q,AZ));
  {const a=hacia(q,0,.0010,-th-.0070);B.add(tube([[-.0142,yc-R*.90,s*0+R*.40],[-.0060,yc-R*1.02,R*.50],[.0040,yc-R*1.12,R*.56],[a.x-.0030,a.y+.0090,a.z+.0010],[a.x,a.y+.0016,a.z]],.00090,30,8),prCob)}
  const c=(o.cl||{})[s<0?'i':'d'];if(c)O.cl[s<0?'i':'d']=enM(m,clav(B,mul(q,MX(0,0,.0016)),c[0],c[1]));B.pop()}
 // tubo: el hueco se ve por las bocas; encima, el devanado
 B.add(ring(Ri-.0001,.0372,-L/2-.0135,L/2+.0135,.0004,64,{cell:.018}),prTub,eje);
 {const f=(n,k)=>devanado(R,-L/2,L/2,1/PR.n1,{n,k}),g=f(96,Math.round(L/.0065));g.lo=f(48,Math.round(L/.013));B.add(g.applyMatrix4(X90),prHil,MX(0,yc,0))}
 // carril: pletina con una ranura a lo largo, y su etiqueta
 const yr=yc+R+.0125;B.add(rbox(2*xi+.004,.0082,.0110,.0008,.012),prAlu,MX(0,yr,0));for(const z of[-1,1])B.add(rbox(2*xi-.002,.0009,.0004,.0001,.05,1),M.blk2,MX(0,yr-.0024,z*.0054));
 const le=.1260,xe=.1950;for(const q of[1,-1]){B.push(MX(0,0,0,0,q<0?Math.PI:0));B.add(rbox(le,.0066,.0006,.0002,.02,1),M.wht,MX(xe,yr+.0006,.0056));rotulo(B,le-.0010,.0062,24,(x,W,H)=>{x.fillStyle='#1b1d1f';x.textBaseline='alphabetic';tx(x,'485 espiras/m    L = 750 mm    Ø 75 mm    máx. 8 A',W/2,4.35,3.45,'center',700)},'pre',MX(xe,yr+.0006,.00602));B.pop()}
 // cursores: bloque de plástico que corre por el carril, con su hembrilla y un prisionero
 for(const s of[-1,1]){B.push(MX(s*(xi-.0330),yr+.0030,0));B.add(rbox(.0500,.0330,.0290,.0024,.010,3),mt).add(rbox(.0503,.0003,.0293,.0001,.03,1),M.blk2,MX(0,-.0060,0));for(const z of[1,-1]){const q=MX(0,.0074,z*.0145,0,z<0?Math.PI:0);B.add(lathe([[.0046,0],[.0046,.0008],[.0040,.0013],[.0022,.0012],[.0021,-.0040]],.0003,28),M.nik,mul(q,AZ)).add(cyl(.0021,-.0050,-.0036,.0001,16),M.blk2,mul(q,AZ)).add(cyl(.0019,-.0008,.0003,.0002,16),M.blk2,mul(q,MX(0,-.0170,0),AZ))}B.pop()}
 B.done();O.cen=()=>hacia(O.W,0,yc,0);
 // boca de un extremo (−1, izquierda; 1, derecha) y punto a lo largo del eje
 O.eje=(x,y=0,z=0)=>hacia(O.W,x,yc+y,z);O.dir=s=>rumbo(O.W,s,0,0);return O}
