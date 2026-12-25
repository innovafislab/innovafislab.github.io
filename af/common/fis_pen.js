/* ================= péndulo simple: nuez gris, portaplacas y esfera de acero ================= */
// De las fotos del 21 de febrero de 2023 (01_Fisica/Pendulo_simple). Medidas en milímetros, tomando como patrón la varilla de 10 mm del portaplacas. Sin marcas
MF.nug=mat('#9c9d9a',.40,.04,{grain:.000010,gs:.016,cloud:.22,scr:.28,wear:.42,wcol:'#87888a',dust:.05,id:'nug',frag:'{float w=clamp((.0016/gW-.7)/1.6,0.,1.);vec4 b=tz(4.1,.2),d=tz(23.,.1);if(w>0.){vec3 a=grd(13.,0.);normal=incl(normal,a.yz*(.00006*w));}diffuseColor.rgb*=.93+.10*b.g+.03*(d.g-.5);roughnessFactor=clamp(roughnessFactor+(b.g-.5)*.16,.2,.9);float q=smoothstep(.80,.96,d.r*.75+b.g*.35);diffuseColor.rgb*=1.-.26*q*w;}'}); // fundición pintada de gris claro
MF.plg=mat('#8b8e92',.40,.10,{grain:.00003,gs:.012,cloud:.25,scr:.40,wear:.55,wcol:'#c3c4c4',dust:.04,id:'plg'});     // chapa pintada de gris de las placas
MF.cor=mat('#866751',.90,0,{cloud:.2,dust:.02,id:'cor',frag:'{float w=clamp((.0009/gW-.5)/1.4,0.,1.);vec4 a=tz(150.,0.),b=tz(61.,.4);float m=smoothstep(.62,.78,b.r*.6+a.g*.4);diffuseColor.rgb*=mix(1.,.86+.30*a.r,w);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.085,.045),m*.55*w);}'}); // corcho aglomerado que forra las placas por dentro
/* ----- bloque de fundición con las aristas redondeadas (r) y con cortes donde haga falta: X, Y, Z, las cotas de cada eje (mm), de menor a mayor; f: a dónde va cada punto. Las normales salen de la forma ya cambiada; quedan vivas las aristas de más de an grados ----- */
function forja(X,Y,Z,r=1,f=null,an=40,L=.012){const E=[X,Y,Z],lo=E.map(q=>q[0]),hi=E.map(q=>q[q.length-1]),t=[1,Math.tan(Math.PI/8)],S=E.map((q,e)=>{const a=lo[e]+r,b=hi[e]-r;return [a-r*t[0],a-r*t[1],a,...q.slice(1,-1).filter(v=>v>a+.05&&v<b-.05),b,b+r*t[1],b+r*t[0]]}),P=[],I=[],U=[],N=[];
 for(let k=0;k<3;k++)for(const s of[1,-1]){const a=(k+1)%3,b=(k+2)%3,u=S[a],v=S[b],o=P.length/3,m=v.length;for(const p of u)for(const q of v){const w=[0,0,0],c=[0,0,0];w[k]=s>0?hi[k]:lo[k];w[a]=p;w[b]=q;let l=0;for(let e=0;e<3;e++){c[e]=cl(w[e],lo[e]+r,hi[e]-r);l+=(w[e]-c[e])**2}l=Math.sqrt(l)||1;let d=c.map((x,e)=>x+(w[e]-x)/l*r);if(f)d=f(...d);P.push(...d.map(mm));N.push(0,1,0);U.push(0,0)}
  for(let i=0;i<u.length-1;i++)for(let j=0;j<m-1;j++){const x=o+i*m+j,y=x+m;if(s>0)I.push(x,y,x+1,y,y+1,x+1);else I.push(x,x+1,y,y,x+1,y+1)}}
 return junta(parte(crease(geo(P,N,I,U),an),L))}
/* ----- nuez de fundición gris con dos mordazas en cruz: en cada una, dos muescas en V cruzadas y, enfrente, un tornillo que acaba en una palanca con bisagra -----
   Origen: el eje de la varilla vertical (y, de 12 mm), a la altura de la horizontal, que va según x y pasa a NLZ por delante (z). a, b: giro de la palanca de atrás y de la de abajo; c, d: lo que se doblan */
const NLZ=.0280,PALL=.0390,G_NL=(()=>{const V=(u,v)=>Math.max(0,6-Math.abs(u),6-Math.abs(v)),es=(p,c,k)=>c+(p-c)*k,z=NLZ*1000,Q=[];
 // la de delante: mordaza de arriba, lomo y placa del tornillo, que se estrecha hacia el lomo
 Q.push(forja([-18,-6,0,6,18],[1.07,8,15],[9,z-6,z,z+6,46],1.3,(x,y,w)=>[x,15-(15-y)/13.93*(13.93-V(x,w-z)),w]));
 Q.push(forja([-17.6,0,17.6],[-24.9,-5,14.4],[9.4,17.2],1.0));
 Q.push(forja([-18,0,18],[-25.6,-18],[9.2,18,26,46],1.3,(x,y,w)=>[x*(w<26?.66+.34*(w-9.2)/16.8:1),y,w]));
 // la de atrás, para la varilla vertical
 Q.push(forja([-18,-6,0,6,18],[-23,-11,-5,1,13],[2.49,9,16.8],1.3,(x,y,w)=>[x,y,16.8-(16.8-w)/14.31*(14.31-V(x,y+5))]));
 Q.push(forja([10.6,17.7],[-22.7,-5,12.7],[-23.6,-14,4],1.0,(x,y,w)=>[x,es(y,-5,w<4?.62+.38*cl((w+23.6)/20,0,1):1),w]));
 Q.push(forja([-18,2,18],[-23,-5,13],[-24.2,-16.6],1.3,(x,y,w)=>[x,es(y,-5,x>2?1-.38*(x-2)/16:1),w]));return Q})(),
 G_PLL=lathe([[0,0],[.0030,0],[.0034,.0014],[.0034,.0030],[.0030,.0038],[.0035,.0048],[.0035,PALL-.0014],[.0026,PALL],[0,PALL]],.0008,26,{fs:3,cell:.03});
// tornillo con su palanca. El eje y de m sale de la pieza; L: de la punta a la bisagra; g: hacia dónde se dobla la palanca y d, cuánto
function tornL(B,m,L,g,d){B.add(cyl(.0025,0,L-.0020,.0005,20,{cell:.03}),MP.cro,m);const q=mul(m,MX(0,L,0,0,g));B.add(rbox(.0044,.0068,.0052,.0010,.02,2),MP.cro,mul(q,MX(0,-.0008,0))).add(cyl(.0012,-.0033,.0033,.0003,14),M.nik,mul(q,MX(0,0,0,0,0,Math.PI/2))).add(G_PLL,MP.cro,mul(q,MX(0,-.0004,0,d)));return B}
function nuezL(B,m,o={}){B.push(m);for(const g of G_NL)B.add(g,MF.nug);tornL(B,mul(Mm(0,-5.05,NLZ*1000),MX(0,0,0,Math.PI)),.0402,o.a??.5,o.b??.35);tornL(B,mul(Mm(0,-5,-6.05),MX(0,0,0,-Math.PI/2)),.0370,o.c??.3,o.d??-1.0);B.pop();return B}
/* ----- portaplacas: dos placas cuadradas forradas de corcho en el extremo roscado de una varilla de 10 mm; una tuerca de mariposa las aprieta y entre las dos queda cogido el hilo -----
   Origen: por donde sale el hilo, la esquina de abajo. La varilla va hacia +x, a HPL de altura; L: hasta dónde llega */
const HPL=.02475;function placasL(B,m,L){const Q=redon([[-18,-18],[18,-18],[18,18],[-18,18]],1.7,4),pl=placaR(Q,.0040,.0007,[hoyo(0,0,4.3)],2,.012),co=placaR(Q.map(q=>[q[0]*.985,q[1]*.985]),.0021,.0002,[hoyo(0,0,4.3)],1,.012),at=(x,g)=>mul(MX(x,HPL,0,0,Math.PI/2),MX(0,0,0,0,0,Math.PI/4+g));B.push(m);
 B.add(pl,MF.plg,at(.00242,0)).add(co,MF.cor,at(.00030,0)).add(co,MF.cor,at(-.00240,.05)).add(pl,MF.plg,at(-.00642,.05));
 const X=MX(0,HPL,0,0,0,-Math.PI/2);B.add(lathe([[0,.0065],[.0050,.0065],[.0050,L],[0,L]],.0008,32,{cell:.03}),MP.cro,X).add(rosca(.0033,.0040,-.0290,.0064,.00125,{n:26,q:6}),M.nik,X).add(cyl(.0033,-.0298,.0064,.0005,22,{cell:.03}),M.nik,X);
 // la mariposa
 const W=MX(-.00655,HPL,0,0,0,Math.PI/2);B.add(lathe([[.0036,0],[.0078,0],[.0078,.0022],[.0066,.0070],[.0058,.0092],[.0036,.0092]],.0008,36,{cl:true,fs:2}),MF.zin,W);for(const s of[0,Math.PI])B.add(G_ALA,MF.zin,mul(W,MX(0,0,0,0,s+.42)));B.pop();return B}
MF.zin=mat('#b9bab7',.34,.62,{cloud:.35,scr:.35,wear:.3,wcol:'#d8d8d4',dust:.05,id:'zin'}); // cinc colado de la mariposa
// un ala de la mariposa: sale del cubo, se echa hacia delante y acaba en redondo
const G_ALA=placaR(redon([[5.0,.6,.3],[7.4,.9,1],[10.2,5.2,3],[16.6,7.4,4],[17.4,14.2,4],[11.6,16.6,4],[8.6,11.0,3],[5.0,8.8,.3]],2,5),.0030,.0011,[],3,.010).translate(0,0,-.0015);
/* ----- esfera de acero de 25 mm con su anilla ----- Origen: su centro. ENG: de ahí a donde se ata el hilo. La puerta que tiene alrededor se refleja en ella: uPu, dónde está el centro del haz */
const ENG=.0186,uPu={value:V3(0,-9,0)};
// uGa: quién se refleja en la esfera, delante de la mesa. Sin fis_gal.js, nadie
const uGa={value:new THREE.Texture()};
MF.bol=mat('#d6d7d8',.075,1,{cloud:.30,scr:.42,dust:.02,id:'bol',uniforms:{uPu,uGa},head:'uniform vec3 uPu;uniform sampler2D uGa;\nfloat tapa(vec3 p,vec3 m,vec3 c,vec3 h){vec3 n=m*(p-c),k=abs(m)*h,a=-n-k,b=-n+k;float t0=max(max(a.x,a.y),a.z),t1=min(min(b.x,b.y),b.z);return t1>0.?clamp((t1-max(t0,0.))/.0012,0.,1.):0.;}',
 after:'{vec3 p=vWP-uPu;if(dot(p,p)<.09){vec3 m=1./(Rv+vec3(equal(Rv,vec3(0.)))*1e-5);float k=max(tapa(p,m,vec3(-.0595,-.0415,0.),vec3(.0255,.0535,.0125)),max(tapa(p,m,vec3(.0595,-.0415,0.),vec3(.0255,.0535,.0125)),tapa(p,m,vec3(0.,-.0770,0.),vec3(.0340,.0180,.0125))));radiance=mix(radiance,vec3(.020,.020,.022)*uRoom+radiance*.05,k);}\nfloat t=(.66-vWP.z)/max(Rv.z,1e-3);vec2 W=vWP.xy+Rv.xy*t,u=vec2((W.x+.42)/.66,(W.y+.12)/1.02);float de=step(1e-3,Rv.z)*smoothstep(.05,.2,Rv.z)*smoothstep(-.004,.010,W.y);vec4 g=texture2D(uGa,vec2(clamp(u.x,.004,.996)/3.,clamp(u.y,0.,1.)));float q=g.a*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.)*de;'+
 // el bocadillo sale de la boca al acercarse mucho
 'float bo=smoothstep(.150,.105,distance(cameraPosition,vWP));if(bo>.01){vec2 v=(W-vec2(.080,.500))/(vec2(1.02,.657)*mix(.45,1.,bo))+vec2(.0273,.0182);if(v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){vec4 h=texture2D(uGa,vec2(1./3.+v.x*2./3.,v.y*330./384.));h.rgb*=1.28;h*=smoothstep(.2,.9,bo)*de;g=h+g*q/max(g.a,.02)*(1.-h.a);q=g.a;}}radiance=mix(radiance,g.rgb/max(g.a,.02)*(g.rgb/max(g.a,.02))*1.05*uRoom,q);}'});
const G_BOL=new THREE.SphereGeometry(.0125,72,48);
function bolaP(B,m=new THREE.Matrix4()){B.push(m);B.add(G_BOL,MF.bol).add(lathe([[.0030,.0119],[.0041,.0121],[.0041,.0136],[.0034,.0150],[.0021,.0158],[.0021,.0162],[0,.0162]],.0005,34,{fs:3}),MF.bol);
 const r=.0021,p=[];for(let i=0;i<=30;i++){const a=i/30*2*Math.PI;p.push([r*Math.sin(a),.0176+r*Math.cos(a),0])}B.add(tube(p,.00075,48,10),MF.bol,MX(0,0,0,0,.35));
 // el hilo, atado a la anilla
 B.add(nudoG(.00080,.00026),MF.hil,MX(0,ENG+.0024,0));B.pop();return B}
MF.hil=mat('#4a4c4e',.62,0,{cloud:.1,dust:0,id:'hil'}); // hilo de nailon gris oscuro
