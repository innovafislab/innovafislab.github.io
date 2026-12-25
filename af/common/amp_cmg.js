/* ================= campo magnético de una bobina: la bobina en su pie, la sonda Hall en su soporte, la rejilla de la mesa y la regla ================= */
// Todo, como en la foto del montaje de la ficha y en la vista del laboratorio de abril de 2023, con las medidas sacadas de ellas. El haz de hilos y el zócalo son los de emo_hel.js: es una de esas mismas bobinas, suelta. Usa además phy.js, amp_base.js y amp_py.js
/* ----- la bobina -----
   Marco propio: x, el eje (la cara de los bornes mira a +x; la sonda llega por −x); y, arriba; z, delante. El centro del aro, a CMG.y de la mesa.
   Los bloques de los lados quedan algo por debajo del centro: su cara de arriba, a CMG.w de él, así que una regla apoyada en ellos lleva su canto graduado justo por el diámetro */
const CMG={R:HC.R,y:HC.y,hb:.0470,w:.0260};CMG.yb=CMG.y-CMG.w-CMG.hb/2;CMG.zb=Math.sqrt(CMG.R*CMG.R-(CMG.y-CMG.yb)**2);
// el plástico negro del zócalo y de los bloques: grano fino y parejo, sin zonas más brillantes que otras, que mirando casi de canto parecían manchas de grasa
const cmN=mat('#1d1d1e',.50,0,{grain:.000046,gs:.020,cloud:.05,scr:.05,dust:.01,id:'cmn',after:GRIS});
// los pomos de los tacos, de plástico gris
const cmP=mat('#807f7b',.48,.04,{grain:.000024,gs:.018,cloud:.22,scr:.30,id:'cmp'});
// El devanado, como en las fotos: hilos iguales, uno al lado de otro, esmaltados en granate. Cada luz de la sala (la ventana y dos tubos del techo) sale como un destello que cruza todo el haz, allí donde el hilo queda de través al reflejo; entre uno y otro, el rojo oscuro del esmalte. uv.x: número de hilo; uv.y: metros a lo largo
// Mientras algo se mueve, los hilos vistos de lejos se funden antes, para que no hagan aguas; en la foto fina (FINO) se ven todos
const hiloC=()=>{const W=.955;return mat('#8a2415',.20,.86,{id:'hlc',uv:true,dust:.010,uniforms:{uFi:FINO},head:'uniform float uFi;uniform mat4 modelMatrix;float cuF=0.;vec3 cuA,cuN;',frag:`
vec3 hN=normal,oT=normalize(cross(vec3(1.,0.,0.),vOP-vec3(0.,${HC.y.toFixed(4)},0.))),hA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*cross(oT,normalize(vON)));
float hu=vUU.x+(texture2D(tN,vec2(vUU.y*.42,vUU.x*.013)).g-.5)*.16,hi=floor(hu),hr=fract(sin(hi*12.9898)*43758.5453),hp=fwidth(vUU.x),hf=smoothstep(mix(.22,.40,uFi),mix(.46,.86,uFi),hp);
float hq=(fract(hu)*2.-1.)/${W.toFixed(3)},ht=clamp(hq,-.985,.985),hc=sqrt(1.-ht*ht);normal=normalize(hN*hc+hA*ht);normal=mix(normal,hN,hf);float hg=texture2D(tN,vec2(vUU.y*.9,vUU.x*.021)).g;
{float s=texture2D(tN,vec2(vUU.y*9.+hr,hr)).r;diffuseColor.rgb*=mix(1.,.90+.16*hr+.06*(s-.5),1.-smoothstep(.12,.40,hp))*(.94+.12*hg);roughnessFactor*=mix(1.02,.90+.20*hr,1.-hf);}
// entre hilo e hilo, la sombra
float hin=1.-smoothstep(1.-min(.9,hp*1.3),1.+hp*1.3,abs(hq)),hv=mix(hin,.94,hf);diffuseColor.rgb=mix(vec3(.010,.0025,.002),diffuseColor.rgb,hv);diffuseColor.rgb*=mix(vec3(1.),vec3(1.25,1.7,1.9),hf);totalEmissiveRadiance+=hf*(.25+clamp(IR.a,0.,1.))*vec3(.0060,.0040,.0030);metalnessFactor*=hv;roughnessFactor=mix(.6,roughnessFactor,hv);
float hs=mix(.03+.97*smoothstep(.22,.92,hc),.72,hf);hs=mix(.10,hs,hv);diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(1.15)),diffuseColor.rgb,mix(hc,.7,hf));IR*=vec4(vec3(hs),hs);cuF=hv*mix(.55+.45*smoothstep(.2,1.,hc),.86,hf)*(.88+.24*mix(hr,hg,hf));cuA=hA;cuN=hN;`,
 rad:`if(hf>.01){vec3 r=vec3(0.);float W=0.;for(int i=0;i<7;i++){float t=(float(i)-3.)*.29,c=sqrt(1.-t*t);vec3 n=normalize(hN*c+hA*t);r+=radi(geometry.viewDir,n,material.specularRoughness)*c;W+=c;}radiance=mix(radiance,r/W,hf);}`,
 after:`{float L=max(radiance.r,max(radiance.g,radiance.b));radiance*=vec3(1.12,.60,.52)*mix(.80,1.10,smoothstep(.35,2.6,L));vec3 T=normalize(cross(cuA,cuN)),V=geometry.viewDir;float s=0.;
#define FRC(l,w,k) {vec3 H=normalize((viewMatrix*vec4(l,0.)).xyz+V);float a=dot(H,T)/w,b=dot(H,cuA)/.95,c=max(dot(H,cuN),.04);s+=k*(exp(-(a*a+b*b)/(c*c))+.10*exp(-(a*a*.16+b*b)/(c*c)))*step(.04,dot(H,cuN));}
FRC(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.120,3.6)FRC(vec3(-.180,.930,.320),.070,5.0)FRC(vec3(.520,.800,-.100),.075,3.8)
{float q=smoothstep(.9,5.2,s);radiance+=mix(vec3(1.10,1.15,.95),vec3(1.05,3.6,2.7),q)*s*cuF*(.25+.75*clamp(IR.a,0.,1.));}}`})};
const G_PMG=lathe([[0,0],[.0076,0],[.0076,.0066],[.0066,.0078],[0,.0080]],.0007,44,{mod:KN(24,.045),r0:.0072});
// o.cl: clavijas puestas en los bornes: {1: [color, salida], 2: …}
const HAZ={R:HC.R,n:14,c:13,d:.00170,q:.833},G_HIL=aroHil(HAZ);
function aro(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{R,y,hb,yb,zb}=CMG,{hx,y0:ty,li}=TIE,hl=hilMat('hlc',{...HAZ,ce:[0,y,0]}),prof=v=>hx-(v-ty)*li+.00005,inc=Math.atan(li);
 B.add(G_HIL.g,hl,MX(0,y,0)).add(G_HIL.al,hilAl,MX(0,y,0));B.add(G_TIE,cmN).add(rbox(.1120,.0060,.1620,.0011,.013,2),cmN,MX(0,.0036,0));for(const u of[-1,1])B.add(rbox(.0030,.0034,.1620,.0008,.02,1),cmN,MX(u*.0545,.0078,0)).add(rbox(.1070,.0034,.0030,.0008,.02,1),cmN,MX(0,.0078,u*.0795));
 // taco del pie, con su pomo: ahí se une a otra bobina, que aquí no se pone
 {const v=.0540,X=-(prof(v)+.0040);B.add(rbox(.0240,.0170,.0270,.0016,.01,2),cmN,MX(X,v,.0170)).add(G_PMG,cmP,mul(MX(X-.0020,v,.0304),AZ))}
 // bloques: el de arriba, curvado con el aro; los de los lados, derechos, con su brazo y su pomo
 B.add(curva(rbox(.0620,.0430,.0430,.0036,.012,3),R*1.15),cmN,new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0)).setPosition(0,y+R,0));
 const CAR=(()=>{const s=new THREE.Shape();[[0,0],[.0300,0],[.0285,-.0030],[.0040,-.0215],[0,-.0215]].forEach((q,i)=>s[i?'lineTo':'moveTo'](...q));s.closePath();return plancha(s,.0150,.0010,.012)})();
 for(const s of[-1,1]){const z=s*zb;B.add(rbox(.0430,hb,.0440,.0038,.011,3),cmN,MX(0,yb,z)).add(rbox(.0340,.0150,.0190,.0016,.012,2),cmN,MX(-.0360,yb+.0045,z)).add(CAR,cmN,mul(MX(-.0205,yb-.0025,z),new THREE.Matrix4().makeScale(-1,1,1),MX(0,0,-.0075))).add(G_PMG,cmP,mul(MX(-.0420,yb+.0030,z+s*.0094),s>0?AZ:mul(MX(0,0,0,0,Math.PI),AZ)))}
 // bornes, con su número, en la cara de fuera
 const F=v=>mul(MX(prof(v),v,0,0,Math.PI/2),MX(0,0,0,-inc)),b=HC.yb,zq=.0110;O.cl={};for(const n of[1,2]){const m=mul(F(b),MX((n===1?-1:1)*zq,0,.0001));hemb(B,m,'k');const c=(o.cl||{})[n];if(c)O.cl[n]=clav(B,mul(m,MX(0,0,.0017)),c[0],c[1]);
  rotulo(B,.0090,.0090,16,(x,W,H)=>{x.fillStyle='#e4e2da';x.fillRect(0,0,W,H);x.fillStyle='#23262a';tx(x,String(n),W/2,H/2+2.5,6.8,'center',700)},'cmb'+n,mul(F(b),MX((n===1?-1:1)*(zq+.0130),0,.00025)))}
 B.done();
 // la varilla atravesada cruza el devanado en z = 0: mientras tanto, el aro se transparenta. k: cuánto deja ver (0…1)
 {const H=[],A=[];O.g.traverse(q=>{if(q.material===hl)H.push(q);if(q.material===hilAl)A.push(q)});O.vela=k=>{hl.transparent=k>0;hl.opacity=(1-k)*(1-.35*k);for(const q of H)q.renderOrder=k>0?.5:0;for(const q of A)q.visible=k<=0}}
 O.j=n=>O.sal(O.cl[n]);O.eje=(x,h=0,z=0)=>hacia(O.W,x,y+h,z);O.cen=()=>O.eje(0);return O}
/* ----- la sonda axial y su soporte -----
   Marco propio: la punta, sobre el origen, a CMG.y de la mesa; la varilla sale hacia +x. Mango gris de caja, casquillo niquelado, pinza con su varilla hacia delante, nuez negra, varilla cuadrada y pie de tonel */
const SNH={l:.3000,fe:.0145,m:.0760,xh:.3470,xp:.3090,zp:-.0480,h:.3140,r:.0320};
const snV=mat('#83402f',.34,.10,{grain:.000010,gs:.02,cloud:.25,scr:.20,dust:.03,id:'snv'}),snM=mat('#a29d90',.46,0,{grain:.000022,gs:.018,cloud:.24,scr:.26,id:'snm'}),snP=mat('#7b7c7a',.40,.78,{grain:.000026,gs:.014,cloud:.42,scr:.45,brush:1,id:'snp'}),
 snN=mat('#25282a',.44,.08,{grain:.000030,gs:.011,cloud:.28,scr:.34,wear:.42,wcol:'#83878a',id:'snn'}),snA=mat('#aca89c',.38,.60,{grain:.000024,gs:.012,cloud:.34,scr:.42,id:'sna'}),snL=mat('#a99b78',.42,.55,{cloud:.35,scr:.40,id:'snl'}),
 // pie de fundición, esmaltado en gris verdoso, con piel de martillo
 snT=mat('#6f7b78',.42,.06,{cloud:.25,scr:.30,wear:.30,wcol:'#9aa39f',id:'snt',frag:'{float w=clamp((.0016/gW-.7)/1.6,0.,1.);vec4 b=tz(4.1,.2);float ar,cr;if(w>0.){vec3 a=grd(13.,0.),c=grd(37.,.4);float t=clamp(a.x*2.-.5,0.,1.);normal=incl(normal,(a.yz*(t*(1.-t)*.0010)+c.yz*.000022)*w);ar=a.x;cr=c.x;}else{ar=tz(13.,0.).r;cr=tz(37.,.4).r;}diffuseColor.rgb*=.92+.11*b.g+(ar-.5)*.10*w;roughnessFactor=clamp(roughnessFactor+(b.g-.5)*.20+(ar-.5)*.10,.2,.9);}'});
// polígono con las esquinas redondeadas y barra con esa sección, a lo largo de x (como en amp_banco.js)
const snR=(P,r,n=3)=>{const o=[],m=P.length;P.forEach((b,i)=>{const a=P[(i+m-1)%m],c=P[(i+1)%m],q=b[2]??r,la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(q,la*.45,lc*.45);for(let j=0;j<=n;j++){const t=j/n,u=1-t,p=h=>u*u*(b[h]+(a[h]-b[h])/la*k)+2*u*t*b[h]+t*t*(b[h]+(c[h]-b[h])/lc*k);o.push([p(0),p(1)])}});return o};
const snB=(P,l,b,a=42)=>crease(new THREE.ExtrudeGeometry(new THREE.Shape(P.map(q=>new THREE.Vector2(-q[0],q[1]))),{depth:l-2*b,steps:4,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2}).translate(0,0,b),a).applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0)));
// nuez de dos mordazas en cruz. Origen: el eje de la varilla que va en x; la otra, en y, pasa a dz de ella
const SND=.0380,G_SN1=snB(snR([[.0180,.0176],[.0180,-.0176],[-.0282,-.0176],[-.0282,.0176],[-.0051,.0176],[-.0051,.0070,.0008],[-.0121,0,.0010],[-.0051,-.0070,.0008],[-.0051,-.0104],[.0108,-.0104],[.0108,.0176]],.0017),.040,.0012).translate(-.013,0,0),
 G_SN2=[[[-.0127,.0262],[-.0127,.0462],[-.0053,.0462],[-.0053,.0262]],[[.0189,.0262],[.0189,.0462],[.0267,.0462],[.0267,.0262]]].map(P=>crease(new THREE.ExtrudeGeometry(new THREE.Shape(snR(P,.0014).map(q=>new THREE.Vector2(q[0],q[1]))),{depth:.0344-.0024,steps:4,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelOffset:-.0012,bevelSegments:2}).translate(0,0,.0012-.0172),42).rotateX(-Math.PI/2)),
 // tornillo de pala: el eje y sale hacia fuera; L, lo que asoma
 G_SNP=rbox(.0270,.0150,.0056,.0016,.007,3),palaS=(B,m,L,a,mt=snA)=>B.add(rosca(.0034,.0040,0,L+.0010,.00125,{n:22,q:6}),mt,m).add(cyl(.0046,L-.0030,L+.0020,.0008,22),mt,m).add(G_SNP,mt,mul(m,MX(0,L+.0080,0,0,a)));
const nuezS=(B,m)=>{B.push(m);B.add(G_SN1,snN);for(const g of G_SN2)B.add(g,snN);palaS(B,mul(MX(.0070,0,.0052),MX(0,0,0,Math.PI/2)),.0225,.95);palaS(B,mul(MX(.0052,0,-SND),MX(0,0,0,0,0,-Math.PI/2)),.0250,-.35);B.pop();return B};
function sondaH(k){const O=apa(k),B=O.B=new Cuerpo(O.g),{l,fe,m,xh,xp,zp,h,r}=SNH,y=CMG.y,H=x=>mul(MX(x,y,0),MX(0,0,0,0,0,-Math.PI/2)),x0=l+fe;
 // varilla parda, con el sensor en la punta; casquillo, mango y capuchón del cable
 B.add(lathe([[0,0],[.0022,0],[.0028,.0008],[.0028,l+.0020],[0,l+.0020]],.0003,22,{cell:.03}),snV,H(-.0010)).add(cyl(.0012,-.00020,.0004,.0001,14),M.blk2,H(-.0010));
 B.add(lathe([[.0028,0],[.0036,0],[.0040,.0008],[.0040,fe],[.0028,fe]],.0003,30,{cl:true}),M.nik,H(l)).add(lathe([[0,-.0022],[.0078,-.0022],[.0086,-.0014],[.0086,.0010],[0,.0010]],.0006,34),M.nik,H(x0));
 B.add(rbox(m,.0196,.0216,.0040,.010,3),snM,MX(x0+m/2,y,0)).add(lathe([[0,-.0010],[.0082,-.0010],[.0082,.0016],[.0070,.0030],[.0046,.0240],[.0036,.0290],[0,.0290]],.0006,28),snM,H(x0+m));
 rotulo(B,.0400,.0110,16,(x,W,H)=>{x.fillStyle='#e9e8e1';x.fillRect(0,0,W,H);x.fillStyle='#2a2e32';tx(x,'Sonda Hall axial',W/2,4.7,3.4,'center',700);tx(x,'máx. 2000 mT',W/2,8.8,2.8,'center',600)},'snh',MX(x0+.0520,y,-.01088,0,Math.PI));O.cab=()=>O.sal({p:V3(x0+m+.0275,y,0),d:V3(1,0,0),c:'s'});
 // pinza: agarra el mango por arriba y por abajo; su varilla sale hacia −z, hasta la nuez
 pinzaC(B,mul(MX(xh,y,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(1,0,0),V3(0,-1,0))),.0099,.0330-zp,.0050,true);nuezS(B,mul(MX(xh,y,zp),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(1,0,0))));
 // varilla cuadrada y pie de tonel, con su ranura y su tornillo
 {const s=new THREE.Shape(),a=.0050;rrS(s,-a,-a,a,a,.0008);B.add(crease(new THREE.ExtrudeGeometry(s,{depth:h-.0100,steps:20,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0012,bevelOffset:-.0012,bevelSegments:2,curveSegments:4}),40).rotateX(-Math.PI/2),snP,MX(xp,.0100,zp))}
 B.add(lathe([[.0120,.0004],[r-.0022,.0004],[r,.0022],[r-.0006,.0262],[r-.0024,.0286],[.0226,.0296],[.0226,.0368],[.0212,.0382],[.0080,.0382],[.0080,.0110]],.0010,64),snT,MX(xp,0,zp)).add(rbox(.0300,.0270,.0100,.0004,.02,1),M.blk2,MX(xp,.0250,zp,0,.35));
 palaS(B,mul(MX(xp,.0150,zp,0,-.925),MX(0,0,0,-Math.PI/2),MX(0,r-.0040,0)),.0110,1.15,snL);
 B.done();O.pie=()=>hacia(O.W,xp,0,zp);O.cen=()=>hacia(O.W,xh,y,0);return O}
CLC.h=[M.gry,mat('#6d757a',.50,0,{grain:.000010,gs:.02,cloud:.30,dust:.03,id:'cmh'})]; // el cable gris de la sonda
/* ----- rejilla, dibujada a lápiz en la mesa: una línea por centímetro. z crece hacia −x y ρ, hacia −z; el origen, bajo el centro de la bobina -----
   La escala de z va delante, a re centímetros del eje, para que el zócalo de la bobina no la tape
   P: puntos fuera del eje que pide la ficha, [z, ρ] en cm; rs: cada cuántos centímetros se numera ρ */
const RJ={z:20,r:24,re:9.4,m0:6.0,m1:1.3,mt:1.3,mb:14.6};
function rejaM(P,rs){const {z:Z,r:R,re,m0,m1,mt,mb}=RJ,K=COARSE?48:64,W=Z+m0+m1,H=R+mt+mb,U=z=>(Z+m0-z)*K,V=r=>(R-r+mt)*K,INK='#1c242c',f=c=>{c.clearRect(0,0,W*K,H*K);c.strokeStyle=c.fillStyle=INK;c.lineCap='round';const k=K/64;
  // el trazo del lápiz no es igual de fuerte en toda la línea
  const li=(x0,y0,x1,y1,w,a)=>{const n=26;for(let i=0;i<n;i++){const t=i/n,u=(i+1.15)/n,h=Math.sin(x0*7.13+y0*3.71+i*2.3)*.5+Math.sin(x0*1.9+y0*5.3+i*.71)*.5;c.globalAlpha=a*(.90+.10*h);c.lineWidth=w*k*(1+.10*h);c.beginPath();c.moveTo(x0+(x1-x0)*t,y0+(y1-y0)*t);c.lineTo(x0+(x1-x0)*Math.min(1,u),y0+(y1-y0)*Math.min(1,u));c.stroke()}};
  for(let z=0;z<=Z;z++)li(U(z),V(0),U(z),V(R),z%5?1.7:3.4,z%5?.40:.80);for(let r=0;r<=R;r++)li(U(Z),V(r),U(0),V(r),r===0?5.2:r%5?1.7:3.4,r===0?.95:r%5?.40:.80);
  for(let z=0;z<=Z;z+=5)li(U(z),V(0),U(z),V(-re),1.7,.42);li(U(Z),V(-re),U(0),V(-re),4.2,.92);for(let z=0;z<=Z;z++)li(U(z),V(-re),U(z),V(-re+(z%5?.55:1)),z%5?2.4:3.8,z%5?.72:.92);
  // en el eje, un punto por centímetro; fuera de él, los que pide la ficha, con un círculo
  c.globalAlpha=1;c.fillStyle='#15202b';for(let z=0;z<=Z;z++){c.beginPath();c.arc(U(z),V(0),(z%5?9:13)*k,0,7);c.fill()}for(const [z,r] of P){c.beginPath();c.arc(U(z),V(r),14*k,0,7);c.fillStyle='#f3f2ec';c.fill();c.strokeStyle='#15202b';c.lineWidth=5*k;c.stroke()}
  c.fillStyle=INK;c.globalAlpha=.94;c.textAlign='center';c.textBaseline='alphabetic';const n=(s,x,y,h,p=700)=>{c.font=p+' '+h*k+'px '+FONT;c.fillText(s,x,y)},v=(s,x,y,h)=>{c.font='italic 700 '+h*k+'px "KaTeX_Math",Georgia,serif';c.fillText(s,x,y)};
  for(let z=0;z<=Z;z+=5)n(String(z),U(z),V(-re)+128*k,120);v('z',U(Z/2)-150*k,V(-re)+300*k,168);n('(cm)',U(Z/2)+58*k,V(-re)+300*k,112,600);
  c.textAlign='right';for(let r=0;r<=R;r+=rs)n(String(r),U(Z)-36*k,V(r)+(r?43:12)*k,120);c.save();c.translate(U(Z)-268*k,V(R/2));c.rotate(-Math.PI/2);c.textAlign='center';v('ρ',-150*k,0,168);n('(cm)',58*k,0,112,600);c.restore();c.globalAlpha=1};
 const t=canvasTex(Math.round(W*K),Math.round(H*K),f);t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=8;FONTS.push(()=>{f(t.image.getContext('2d'));t.needsUpdate=true});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(W/100,H/100).rotateX(-Math.PI/2).translate(-(Z+m0-m1)/200,0,(mb-mt-R)/200),mat('#ffffff',.55,0,{map:t,transparent:true,opacity:.86,depthWrite:false,nocast:true,id:'cmr',plane:'r'}));q.renderOrder=0;q.position.y=.0003;q.userData={noFit:true,noFis:true,pick:true,k:'rej'};SC.add(q);return q}
/* ----- regla de madera de 50 cm, graduada en milímetros -----
   Marco propio: el cero, en el origen; x, a lo largo; la cara graduada mira a +y y su canto graduado es el de z = 0 (las cifras se leen con +z hacia abajo) */
const RGL={L:.5000,h:.0060,w:CMG.w};
function reglaC(k){const O=apa(k),B=O.B=new Cuerpo(O.g),{L,h,w}=RGL;B.add(rbox(L,h,w,.0005,.010,2),mat('#dcc9a0',.46,0,{grain:.000020,gs:.020,cloud:.34,scr:.36,dust:.04,id:'cmw',uniforms:uD,head:GLSL_NUM,frag:`{vec2 p=vec2(vOP.x,vOP.z)*1000.,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),v=texture2D(tN,vec2(vOP.x*1.3,vOP.z*22.+vOP.y*9.)).g,u=texture2D(tN,vec2(vOP.x*4.1,vOP.z*70.)).r;diffuseColor.rgb*=.88+.18*v+.08*(u-.5);if(vON.y>.7){
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.76,.61),.60);
  float k=floor(p.x/10.+.5),c=step(mod(k+.001,10.),.5),t=tick(p.x,1.,max(.085,.30*px),px)*step(p.y,5.0)*clamp((1./px-1.3)/1.2,0.,1.);t=max(t,tick(p.x,5.,max(.095,.30*px),px)*step(p.y,7.0)*clamp((5./px-1.4)/1.2,0.,1.));t=max(t,tick(p.x,10.,max(.130,.34*px),px)*step(p.y,9.0));t=max(t,tick(p.x,100.,max(.180,.36*px),px)*step(p.y,11.0));t*=step(-.2,p.x)*step(p.x,500.2);
  float X=p.x-10.*k,n=(1.-c)*step(.5,k)*num(vec2(X/3.6,(13.6-p.y)/3.6),mod(k,10.)*10.)*clamp((3.6/px-3.)/3.,0.,1.),K=floor(p.x/100.+.5),Y=p.x-100.*K;n=max(n,step(.5,K)*step(K,4.5)*num(vec2(Y/5.8,(18.0-p.y)/5.8),K*100.)*clamp((5.8/px-3.)/3.,0.,1.));
  vec2 m=vec2((p.x-3.2)/3.4,(22.6-p.y)/3.4);n=max(n,(m.y<-.15||m.y>1.15?0.:glyph(m,11.)+glyph(m-vec2(ADV*1.12,0.),11.))*clamp((3.4/px-3.)/3.,0.,1.));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.026,.022),max(t,n)*.96);}}`}),MX(L/2,h/2,w/2));B.done();O.pto=(x,y=0,z=0)=>hacia(O.W,x,y,z);return O}
/* ----- lo que no se ve: la corriente que recorre el devanado y el campo que crea, quieto porque la corriente es continua ----- */
// O: la bobina; Bf(z, ρ): campo que crea, [Bz, Bρ]. ver(sí o no); pon(k): intensidad (1, la de referencia); anda(dt): avanza la corriente
function campoAro(O,Bf){const G=new THREE.Group(),{R,y}=CMG,w=HC.w,t=HC.t;G.position.y=y;G.visible=false;O.g.add(G);let hecho=false,K=0,mL=null,mG=null;const u={uF:{value:0},uL:{value:1},uA:{value:0}},
 mP=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,uniforms:u,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:PULB}),
 dir=(z,r)=>{const [a,b]=Bf(z,r),m=Math.hypot(a,b)||1;return [a/m,b/m]},
 // de un lado del plano de la bobina; si vuelve a él por fuera del devanado, la línea se cierra
 media=(r0,s)=>{const P=[[0,r0]];let z=0,r=r0;for(let i=0;i<400;i++){const h=.006*s,[a,b]=dir(z,r),[c,d]=dir(z+a*h/2,r+b*h/2);z+=c*h;r=Math.max(0,r+d*h);P.push([z,r]);if(Math.abs(z)>.30||r>.30)break;if(i>4&&z*s<=0&&r>R){P[P.length-1]=[0,r];break}}return P};
 const haz_=()=>{hecho=true;const ds=.0011,n=170,banda=(r0,x0,r1,x1)=>{const P=[],U=[],I=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,s=Math.sin(a),c=-Math.cos(a);P.push(x0,r0*c,r0*s,x1,r1*c,r1*s);U.push(i/n,0,i/n,1);if(i<n){const k=2*i;I.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const q=augN(new THREE.Mesh(g,mP));q.renderOrder=6;G.add(q)};
  // un número entero de destellos por vuelta, para que no haya costura
  u.uL.value=Math.round(2*Math.PI*R/PPER)*PPER;const a=R+t/2+ds,b=R-t/2-ds,h=w/2;banda(a,-h,a,h);banda(b,-h,b,h);banda(b,h+ds,a,h+ds);banda(b,-h-ds,a,-h-ds);
  // en planos cada 45°, salvo la que iría recta hacia la mesa; lo que queda detrás de los aparatos se ve más tenue
  const po=[],ix=[],HD=[];for(const [r0,A] of[[0,[0]],[.09,[0,45,90,135,180,225,315]],[.155,[0,45,90,135,180,225,315]]]){const L=[...media(r0,-1).reverse(),...media(r0,1).slice(1)];for(const f of A){const c=Math.cos(f*DEG),s=Math.sin(f*DEG),cv=new THREE.CatmullRomCurve3(L.filter((_,i)=>i%3===0||i===L.length-1).map(([z,r])=>V3(-z,r*s,-r*c)),false,'centripetal'),T=new THREE.TubeGeometry(cv,140,.0014,7,false),n0=po.length/3;po.push(...T.attributes.position.array);for(const i of T.index.array)ix.push(i+n0);for(const u of r0?[.2,.5,.8]:[.08,.92])HD.push([cv.getPointAt(u),cv.getTangentAt(u)])}}
  mL=new THREE.MeshBasicMaterial({color:lin(LB_COL),transparent:true,depthWrite:false,toneMapped:false});mG=mL.clone();mG.depthTest=false;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(po),3));g.setIndex(ix);for(const [m,o] of[[mG,7],[mL,9]]){const q=augN(new THREE.Mesh(g,m));q.renderOrder=o;q.frustumCulled=false;G.add(q)}
  const H=augN(new THREE.InstancedMesh(new THREE.ConeGeometry(.0050,.0160,16),mL,HD.length)),q0=new THREE.Quaternion(),M4=new THREE.Matrix4(),e1=V3(1,1,1);HD.forEach(([p,d],i)=>H.setMatrixAt(i,M4.compose(p,q0.setFromUnitVectors(V3(0,1,0),d),e1)));H.renderOrder=9;H.frustumCulled=false;G.add(H);
  letra(G,'B',[-.225,.030,.105],.040);letra(G,'I',[.150,-y+.058,.078],.034,'#c98a00')};
 return {G,ver(v){if(v&&!hecho)haz_();G.visible=v},pon(k){K=k;if(mL){const a=Math.min(1,Math.abs(k));mL.opacity=.36+.44*a;mG.opacity=.06+.08*a}u.uA.value=.46+.10*Math.min(1,Math.abs(k))},anda(dt){if(!G.visible)return false;u.uF.value=(u.uF.value+vPul(K)*dt)%PPER;return true}}}
/* ----- marcas blancas del centro del devanado, en los dos extremos del diámetro ----- */
const marcasR=O=>{const G=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:lin('#f6f4ee'),toneMapped:false});for(const s of[-1,1]){const q=augN(new THREE.Mesh(new THREE.PlaneGeometry(.0006,.0150).rotateY(Math.PI/2),m));q.position.set(HC.w/2+.0004,CMG.y+.0078,s*CMG.R);G.add(q)}G.visible=false;O.g.add(G);return G};
