/* ================= el laboratorio, detrás ================= */
salaH({az:180,dx:-.7});mate();
/* ================= la celda ================= */
// Los aparatos son los del laboratorio. Las alturas y los diámetros, medidos sobre la foto del 14 de abril de 2026; las piezas, sobre la del cajón del 20 de septiembre de 2024. Las piezas de estos aparatos cuentan por separado en la comprobación física: ,fuente12( ,puertaF( ,tonelG( ,mordazaP( ,adapta( ,clav( ,cabo( ,cronoM(
// Medidas interiores (m): A0, media anchura; HD, medio fondo; YB, fondo; YL, línea horizontal impresa (superficie en reposo), a 10 cm del fondo; YT, borde. YC: cara de abajo, por fuera
const A0=.0695,HD=.006,YB=.170,YL=YB+.100,YT=YB+.295,WL=.008,WF=.006,YC=YB-.008;
const ROT=new THREE.Group();SC.add(ROT); // todo lo que gira
const cSk=new THREE.MeshBasicMaterial({visible:false});
// de lejos, la rosca de las mordazas no se distingue y cuesta lo que un aparato entero: queda solo el husillo
const sinRosca=B=>{for(const L of B.m.values())for(const g of L){const l=g.userData.lo;if(l&&l[0].length>3000&&!l[2].length)l[0]=l[1]=l[2]}};
// la salida de una clavija (sitio y dirección), vista desde fuera del marco F
const sale=(F,e)=>({p:e.p.clone().applyMatrix4(F),d:e.d.clone().transformDirection(F),c:e.c});
const NAI=mat('#dfddd3',.42,0,{grain:.00001,gs:.02,cloud:.2,id:'nai'}),DUR=mat('#54575a',.34,.80,{cloud:.3,scr:.3,id:'dur'});
const YE0=YB-.0740,YE1=YB-.0236,CEL=new Body(ROT);{ // eje torneado, con un collarín abajo; la espiga de la celda, que aprietan dos tornillos; y la placa, con tres tornillos de nailon
 CEL.add(lathe([[0,YE0],[.0126,YE0],[.0126,YE0+.0026],[.0118,YE0+.0036],[.0100,YE0+.0042],[.0100,YE1],[.0052,YE1],[.0052,YE1-.0060],[0,YE1-.0060]],.0007,60,{cell:.012}),MQ.tor).add(cyl(.0043,YE1-.0060,YC-.0028,.0003,28),DUR);
 CEL.add(rbox(.0290,.0030,.0210,.0005,.010),M.nik,MX(0,YC-.0016,0));for(const x of[-.0105,0,.0105])CEL.add(lathe([[0,-.0088],[.0021,-.0088],[.0027,-.0080],[.0027,-.0052],[.0030,-.0050],[.0030,-.0032],[0,-.0032]],.0003,20),NAI,MX(x,YC,.0074));
 // a un lado, un tornillo con su cabeza de plástico moleteada; al otro, algo más abajo, uno liso ranurado
 {const m=MX(0,YB-.0300,0,0,.35,-Math.PI/2);CEL.add(cyl(.0024,.0085,.0190,.0003,16,{cell:.001}),M.nik,m).add(lathe([[0,.0182],[.0056,.0182],[.0064,.0192],[.0064,.0252],[.0055,.0262],[0,.0262]],.0005,72,{mod:KN(26,.07),r0:.0062}),MQ.gri,m)}
 {const m=MX(0,YB-.0395,0,0,-Math.PI+.35,-Math.PI/2);CEL.add(cyl(.0036,.0085,.0172,.0005,26),M.nik,m);tornM(CEL,mul(m,MX(0,.0170,0)),.0034,'ran',M.nik,.7)}}
CEL.done();
// polea del cojinete, de aluminio, con una garganta para la correa; encima, un disco blanco con cinco marcas negras para ver el giro
const YP=YE0-.0043,PUL=new Body(ROT);{const m=mat('#ece8dd',.50,0,{grain:.00001,gs:.02,cloud:.2,scr:.2,id:'pul',frag:'if(vON.y>.6){vec2 q=vOP.xz*1000.;float r=length(q),a=atan(q.y,q.x),k=floor((a+.35)/1.2566371+.5)*1.2566371-.35,d=(abs(a-k)-.079)*r,w=fwidth(length(q));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022),(1.-smoothstep(-w*.6,w*.6,d))*smoothstep(13.4-w,13.4+w,r)*(1.-smoothstep(23.9-w,23.9+w,r)));}'});
 PUL.add(lathe([[0,YE0-.0082],[.0250,YE0-.0082],[.0250,YE0-.0062],[.0224,YE0-.0050],[.0224,YE0-.0036],[.0250,YE0-.0024],[.0250,YE0-.0010],[0,YE0-.0010]],.0004,80,{cell:.010}),MQ.tor).add(lathe([[0,YE0-.0010],[.0247,YE0-.0010],[.0247,YE0],[0,YE0]],.0002,80,{cell:.012}),m)}PUL.done();
// la banderita: una tira de cinta roja y blanca de 12 mm de ancho, pegada al canto de la celda y algo caída. Pasa entre los dos brazos de la barrera y corta su haz, que es vertical
const FLY=YB+.0530,FX0=-(A0+WL),FX1=-.1070,FW2=.0060,CIN=mat('#a82a22',.62,0,{grain:.00001,gs:.02,cloud:.25,scr:.3,id:'cinta',frag:'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.77,.66),smoothstep(-.0966,-.0968,vOP.x));'});const FLG=new Body(ROT);{const n=10,P=[],N=[],U=[],I=[],h=.00016,L=FX0-FX1,y=u=>FLY+.0052-.0098*u*u-.0020*u;
 for(let i=0;i<=n;i++){const u=i/n,x=FX0-L*u,s=(y(Math.min(1,u+.01))-y(Math.max(0,u-.01)))/(-L*(Math.min(1,u+.01)-Math.max(0,u-.01))),l=Math.hypot(1,s);for(const k of[1,-1])for(const z of[-FW2,FW2]){P.push(x,y(u)+k*h,z);N.push(-s*k/l,k/l,0);U.push(u,z)}}
 for(let i=0;i<n;i++){const a=4*i,b=a+4;I.push(a,b,a+1,b,b+1,a+1,a+2,a+3,b+2,b+2,a+3,b+3);I.push(a+1,b+1,a+3,b+1,b+3,a+3,a,a+2,b,b,a+2,b+2)}I.push(4*n,4*n+2,4*n+1,4*n+1,4*n+2,4*n+3);
 FLG.add(geo(P,N,I,U),CIN).add(rbox(.0004,.0190,2*FW2,.00015,.006,1),CIN,MX(FX0-.0002,FLY-.0042,0))}FLG.done();
for(const b of[CEL,PUL])for(const q of b.casters)q.layers.enable(3); // la banderita, vista de canto, en esa ventana sería una raya suelta

/* ================= lo impreso en la celda ================= */
// Como en la del laboratorio: en negro, la línea horizontal y las tres parábolas (1,0, 1,5 y 2,0 veces la misma velocidad angular); en rojo, el eje, con la altura sobre el fondo en centímetros (10, en la línea), y la tabla de lo que baja el centro en cada una. x, desde el eje, e y, desde el fondo, en milímetros
const IMT=[],IMC=canvasTex(1024,1024,()=>{});IMC.minFilter=THREE.LinearMipMapLinearFilter;
{const L=[];let X=0,Y=560;const put=(t,x,y,h,c,o={})=>L.push([t,x,y,h,c,o]);
 for(const [t,x,y] of[['1,0ω₀',-15.3,89.3],['1,5ω₀',-15.1,70],['2,0ω₀',-13.6,44]])put(t,x,y,4.6,0);
 for(const [t,x,y] of[['8,0',-7.8,76.4],['5,5',-9.2,50.6],['2,0',-9.6,15.6],['9',6.3,90],['7',5.8,70],['5',6.0,49.4],['3',5.8,30],['1',5.4,10],['−b = 6,95',-20.5,107.4],['+b = 6,95',20.5,107.4],['10 = h',10.4,96.6],['c₁',-6.4,117],['y (cm)',11.4,117]])put(t,x,y,4.3,1);
 const F=[],x=IMC.image.getContext('2d'),it=(x,t,X,Y,f,al='center')=>{ // texto con la letra griega y las variables en cursiva y los subíndices más pequeños
  const p=[...t].map((c,i,a)=>/[₀₁]/.test(c)?['sub',c==='₀'?'0':'1']:/[ωbhcyg]/.test(c)&&a[i+1]!=='m'?['it',c]:['',c]),fo=k=>(k==='it'?'italic ':'')+'600 '+(k==='sub'?f*.62:f)+'px '+FONT,w=p.reduce((a,[k,c])=>{x.font=fo(k);return a+x.measureText(c).width},0);let u=X-(al==='center'?w/2:0);x.textAlign='left';x.textBaseline='alphabetic';for(const [k,c] of p){x.font=fo(k);x.fillText(c,u,Y+(k==='sub'?f*.18:0));u+=x.measureText(c).width}return w};
 // cada rótulo, en su casilla; la tabla, en la mitad de arriba
 const dib=()=>{x.clearRect(0,0,1024,1024);x.fillStyle=x.strokeStyle='#fff';{const K=15,ox=512-.9*K,oy=8,P=(a,b)=>[ox+a*K,oy+(161-b)*K],R=(a,b,c,d,w=.45)=>{x.lineWidth=w*K;x.beginPath();x.moveTo(...P(a,b));x.lineTo(...P(c,d));x.stroke()},T=(t,a,b,h)=>it(x,t,P(a,b)[0],P(a,b)[1],h*K);
   R(-32.1,147.2,33.9,147.2);R(-14.2,129.4,-14.2,160.4);R(6.4,129.4,6.4,160.4);T('ω',-23.6,149.4,5.4);[[ '1,0ω₀','2,0','8,0',142.4],['1,5ω₀','4,5','5,5',136.2],['2,0ω₀','8,0','2,0',130]].forEach(([a,b,c,y])=>{T(a,-23.2,y,4.5);T(b,-3.4,y,4.5);T(c,21,y,4.5)});
   const fr=(a,y)=>{T('b²',a+.4,155.0,4.2);R(a-2.8,153.8,a+3.2,153.8,.38);T('6g',a,149.4,4.2)};fr(-7.6);T('ω²',.4,152.2,5.0);T('c₁ = h −',15.0,152.2,4.2);fr(24.6);T('ω²',31.2,152.2,5.0)}
  F.length=0;X=4;Y=520;let hf=0;for(const [t,,,h] of L){const k=20,f=h*k;x.font='600 '+f+'px '+FONT;const w=Math.ceil(x.measureText(t).width*1.06)+16;if(X+w>1020){X=4;Y+=hf+6;hf=0}it(x,t,X+w/2,Y+f*.80,f);F.push([X,Y,w,f*1.12,k]);X+=w+6;hf=Math.max(hf,f*1.12)}IMC.needsUpdate=true};
 IMT.dib=dib;dib();
 // cada casilla, un rectángulo en su sitio; el color va en el vértice
 IMT.geo=()=>{const P=[],U=[],C=[],I=[],Z=[],q=(x,y,w,h,u,v,a,b,c)=>{const n=P.length/3;for(const [i,j] of[[0,0],[1,0],[1,1],[0,1]]){P.push((x+(i-.5)*w)/1000,(y+(j-.5)*h)/1000,0);U.push((u+i*a)/1024,1-(v+(1-j)*b)/1024);C.push(c);Z.push(i,j,w,h)}I.push(n,n+1,n+2,n,n+2,n+3)};q(.9,161-16.6,1024/15,33.2*1024/1024,0,8,1024,33.2*15,1);
  L.forEach(([,x,y,h,c],i)=>{const [a,b,w,g,k]=F[i];q(x,y-.12*h,w/k,g/k,a,b,w,g,c)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('aC',new THREE.Float32BufferAttribute(C,1));g.setAttribute('aT',new THREE.Float32BufferAttribute(Z,4));g.setIndex(I);return g}}
// uPc: altura del punto más bajo del agua; uPk: ω²/(2g); uRz: rizado por la vibración
const LQU={uPc:{value:YL},uPk:{value:0},uRz:{value:new THREE.Vector4()}};
// Lo impreso está en la cara de dentro de la pared de atrás. Se dibuja después del agua, y no con lo opaco: así no entra en la imagen que desplazan las paredes. uCl: la cámara, desde la hoja
// sit: en profundidad queda donde la cara de delante del hueco, porque el agua deja escrita la suya y por dentro del hueco no pasa nada opaco
// fran(p, k): en la franja que hay entre la orilla de delante y la de atrás se mira a través de la superficie del agua, que dobla o refleja el rayo. Devuelve el punto de la hoja (mm) que se ve en p; k, cuánta luz llega de él; Tw, lo que recorre por el agua, que la tiñe (tin)
const ZH=(2*HD+.0004).toFixed(4),IMG={uOr:WET.u.uOr,uCl:{value:V3()},uPc:LQU.uPc,uPk:LQU.uPk,uSg:{value:V3()},uSc:{value:new THREE.Vector4()}},
 IMV=`uniform float uOr;uniform vec3 uCl;vec4 sit(vec3 p){vec4 q=projectionMatrix*modelViewMatrix*vec4(p,1.);if(uOr<.5&&uCl.z>${ZH}+.001){vec3 d=p-uCl;vec4 e=projectionMatrix*modelViewMatrix*vec4(uCl+d*((${ZH}+.0003-uCl.z)/d.z),1.);q.z=e.z/e.w*q.w;}return q;}`,
 IMF=`uniform float uOr,uPc,uPk;uniform vec3 uCl,uSg;uniform vec4 uSc;float Tw=0.;vec3 tin(vec3 c){return sqrt(c*c*exp(-uSg*Tw)+uSc.rgb*uSc.rgb*(1.-exp(-Tw*uSc.w)));}float alt(vec3 p){return p.y+${YB.toFixed(4)}-uPc-uPk*p.x*p.x;}
vec2 fran(vec2 p,out float k){k=1.;if(uOr>.5||uCl.z<${ZH}+.001)return p;vec3 P=vec3(p*.001,0.),D=normalize(P-uCl);float m=${ZH}/max(-D.z,1e-3);vec3 E=P-D*m;float a=alt(E),b=alt(P),t=m*a/(a-b);if(a*b>=0.){if(a<0.)Tw=${ZH}/sqrt(1.-(1.-D.z*D.z)*.5628);return p;}
 for(int i=0;i<2;i++){vec3 q=E+D*t;float g=D.y-2.*uPk*q.x*D.x;if(abs(g)>1e-3)t=clamp(t-alt(q)/g,0.,m);}
 P=E+D*t;vec3 n=normalize(vec3(-2.*uPk*P.x,1.,0.));if(dot(n,D)>0.)n=-n;float c=1.+dot(n,D);vec3 G=refract(D,n,a>0.?.7502:1.333);bool r=dot(G,G)<.01;if(r)G=reflect(D,n);if(G.z>-.05){k=0.;return p;}
 if(a<0.)Tw=t;t=P.z/-G.z;P+=G*t;if(r||a>0.)Tw+=t;k=alt(P)*(r?a:b)<0.?0.:r?.9:1.-c*c*c*c*c;return P.xy*1000.;}
`;
const TINTA={uK:{value:V3(.020,.020,.024)},uR:{value:V3(.52,.022,.030)}};
const IMM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{tX:{value:IMC},...TINTA,...IMG},vertexShader:IMV+'attribute float aC;attribute vec4 aT;varying vec2 vU,vP;varying float vC;varying vec4 vT;void main(){vU=uv;vC=aC;vT=aT;vP=position.xy*1000.;gl_Position=sit(position);}',
 fragmentShader:IMF+`uniform sampler2D tX;uniform vec3 uK,uR;varying vec2 vU,vP;varying float vC;varying vec4 vT;
#if __VERSION__>=300
#define TXD(u) textureGrad(tX,u,dFdx(vU),dFdy(vU))
#else
#define TXD(u) texture2D(tX,u)
#endif
void main(){float k;vec2 m=fran(vP,k)-vP,c=vT.xy+m/vT.zw;float a=TXD(vU+m*(vU.y>.5?15.:20.)/1024.).a;if(min(min(c.x,c.y),min(1.-c.x,1.-c.y))<0.)discard;a=clamp(a*(1.5-.5*a),0.,1.)*k;if(a<.004)discard;gl_FragColor=vec4(tin(mix(uK,uR,vC)),a*.95);}`});
const SHM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{...TINTA,...IMG},vertexShader:IMV+'varying vec2 vP;void main(){vP=position.xy*1000.;gl_Position=sit(position);}',
 fragmentShader:IMF+`uniform vec3 uK,uR;varying vec2 vP;
float ln(float d,float hw,float px){return clamp((hw-d)/px+.5,0.,1.)*min(1.,2.4*hw/px);}
float tri(vec2 q,float l,float w,float px){return clamp((q.x*w/l*.5-abs(q.y))/px+.5,0.,1.)*clamp((l-q.x)/px+.5,0.,1.)*step(0.,q.x);}
float marca(vec2 q,float px){return max(ln(abs(length(q)-5.6),.24,px),max(ln(abs(q.x),.20,px),ln(abs(q.y),.20,px))*step(length(q),5.6));}
void main(){float kF;vec2 p=fran(vP,kF),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),K=0.,R=0.,a=69.5,x=abs(p.x);if(x>a)discard;
 K=ln(abs(p.y-100.),.42,px)*step(x,a);
 for(int i=0;i<3;i++){float k=1.+.5*float(i),C=20.*k*k,y=100.+C*(3.*p.x*p.x/(a*a)-1.),s=6.*C*p.x/(a*a);K=max(K,ln(abs(p.y-y)/sqrt(1.+s*s),.42,px));}
 float L=1e3;for(int i=0;i<3;i++){float c=i==0?20.:i==1?55.:80.;L=min(L,length(p-vec2(0.,c)));}
 R=ln(x,.52,px)*step(0.,p.y)*step(p.y,116.)*step(2.5,L);R=max(R,ln(abs(L-2.6),.48,px));
 for(int i=1;i<10;i++){if(i==2||i==8)continue;R=max(R,ln(abs(p.y-10.*float(i)),.42,px)*step(x,1.9));}
 R=max(R,ln(abs(p.y),.32,px)*step(x,1.6));
 R=max(R,tri(vec2(120.-p.y,p.x),5.4,3.6,px));R=max(R,tri(vec2(x-.7,p.y-107.6),4.8,2.8,px));R=max(R,step(abs(x-68.),1.2)*ln(abs(p.y-107.),1.3,px));
 float M=max(marca(p-vec2(30.,6.9),px),marca(p-vec2(-31.3,202.),px));
 float A=max(max(K,R),M)*kF;if(A<.004)discard;vec3 c=mix(uR,uK,clamp(K/max(A,1e-3),0.,1.));c=mix(c,mix(uR,uK,.55),step(max(K,R)+1e-3,M));gl_FragColor=vec4(tin(c),A*.95);}`});
const SHT=new THREE.Mesh(new THREE.PlaneGeometry(2*A0,YT-YB).translate(0,(YT-YB)/2,0),SHM),SHX=new THREE.Mesh(IMT.geo(),IMM);for(const q of[SHT,SHX]){q.position.set(0,YB,-HD-.0004);q.renderOrder=1.5;q.layers.set(6);q.frustumCulled=false;q.onBeforeRender=()=>q.worldToLocal(IMG.uCl.value.copy(WET.u.uCm.value));ROT.add(q)}
FONTS.push(()=>{IMT.dib();SHX.geometry.dispose();SHX.geometry=IMT.geo()});

/* ================= el agua, teñida de azul, y el metacrilato ================= */
// Superficie en equilibrio: y = c + ω²x²/(2g), con el mismo volumen que en reposo
// Las paredes son de metacrilato (n = 1,49). Una pared de caras paralelas no cambia la dirección del rayo, pero lo corre de lado: nada, si se mira de frente, y más cuanto más de canto y cuanto más gruesa es. Sale directamente de la ley de Snell, sin seguir el rayo paso a paso
// crr(d, n): lo que corre al rayo de dirección d, en el aire, la pared cuya cara tiene la normal n
// lee(p, d, w): lo que se ve desde p en la dirección d. El mismo desplazamiento se nota menos cuanto más lejos está lo que se mira, y la distancia la dice la opacidad de la imagen: primero se mira qué hay, y luego se lee donde le toca. Si allí aparece algo más cercano, se mira en el sitio que le corresponde a eso, y si tampoco está, el rayo pasa de largo. w: a qué distancia empieza la celda; lo que quede más cerca no está detrás
const MET=`vec3 crr(vec3 d,vec3 n){float k=dot(d,n),c=abs(k);return (n*k-d)*(abs(n.z)>.5?${WF.toFixed(4)}:${WL.toFixed(4)})*(1./max(c,.06)-1./sqrt(1.2201+c*c));}
vec3 lee(vec3 p,vec3 d,float w){if(uDz.y>0.){vec4 a=uVP*vec4(p,1.),b=uVP*vec4(d,0.);float F=2.;if(d.y<-1e-3){float s=p.y/-d.y;if(s<F&&msa(p.xz+d.xz*s))F=s;}
#define PU(L) ((a.xy+b.xy*(L))/(a.w+b.w*(L))*.5+.5)
#define ZT(t) (uDz.x+t.a/uDz.y)
#define LT(t) (t.a<.99&&ZT(t)>w?clamp((ZT(t)-a.w)/b.w,0.,F):F)
  vec2 g=PU(min(.2,F)),e;vec4 t=textureLod(tBg,g,0.),s;vec2 u=PU(LT(t));s=textureLod(tBg,u,0.);if(s.a<t.a-.014){vec2 v=PU(LT(s));vec4 q=textureLod(tBg,v,0.);if(abs(q.a-s.a)<.014||q.a>t.a+.014){s=q;u=v;}else{s=t;u=g;}}
  e=min(u,1.-u);if(min(e.x,e.y)>.002&&ZT(s)>w-.004)return dec(s.rgb);}
 wR=w;dR=d;vec3 r=bgAt(p,d,.30);wR=-1.;return r;}`;
const LQM=liquidMat({B:[A0,YB,HD,YT+.002],col:'#a9d8ea',per:.026,sc:[.42,.66,.80,3.2],steps:16,ed:.85,uniforms:LQU,head:'uniform float uPc,uPk;uniform vec4 uRz;'+(CORTO?MET:''),h:'float hs(vec2 q){return uPc+uPk*q.x*q.x+uRz.x*sin(q.x*uRz.y+uRz.z)+uRz.w*q.x+MS*(1.-.75*uOr)*(.0009*exp((abs(q.y)-.006)/.0013)+.0007*exp((abs(q.x)-.0695)/.0013));}'});
if(CORTO)for(const [a,b] of[['vec3 pw=(uMM*vec4(q,1.)).xyz,','q+=crr(normalize(mat3(uIM)*rw),wn)+crr(d,n);vec3 pw=(uMM*vec4(q,1.)).xyz,'],['vec3 b=bgAt(po,dp,Lp);','vec3 b=uOr>.5||dot(dp,rw)<.98?bgAt(po,dp,Lp):lee(po,dp,(uVP*vec4(vW,1.)).w);']]){if(LQM.fragmentShader.split(a).length!==2)throw Error('agua: '+a);LQM.fragmentShader=LQM.fragmentShader.replace(a,b)}
IMG.uSg.value.copy(LQM.uniforms.uSg.value);IMG.uSc.value.copy(LQM.uniforms.uSc.value);
const LIQ=liquidMesh(ROT,new THREE.BoxGeometry(2*A0,YT-YB,2*HD).translate(0,(YT+YB)/2,0),LQM);LIQ.layers.enable(7);
{const g=glassMat({a:.02,e:.75,p:3.2,k:.7}),gb=glassMat({a:.01,e:.45,side:THREE.BackSide,p:3.2,k:.7}),gs=glassMat({solid:true,col:'#dadedc'}),em=edgeMat(),W2=A0+WL,D2=HD+WF,y0=YC,yt=YT+.007,H=yt-y0;
 const f=q=>{q.layers.enable(7);return q},add=(q,m,o)=>f(wetMesh(ROT,q,m,o)),out=rbox(2*W2,H,2*D2,.0009,.05).translate(0,y0+H/2,0);
 // lo que se ve a través de las dos paredes por encima del agua, ya corrido; donde hay agua, lo pinta ella. Va debajo de todo lo demás
 if(CORTO){const u={uMM:{value:new THREE.Matrix4()},uIM:{value:new THREE.Matrix4()},uPc:LQU.uPc,uPk:LQU.uPk},m=wetMat({side:THREE.FrontSide,depthWrite:false,vertexShader:WVS,uniforms:u,fragmentShader:WETG+'varying vec3 vW,vL,vN;uniform mat4 uMM,uIM;uniform float uPc,uPk;'+MET+`
 float sec(vec3 p){return p.y-uPc-uPk*p.x*p.x+.0015;}
 void main(){if(uOr>.5)discard;vec3 rw=normalize(vW-uCm),d=normalize(mat3(uIM)*rw);d.z=(d.z<0.?-1.:1.)*max(abs(d.z),.02);float s=1./abs(d.z);if(abs(vL.x)<${A0.toFixed(4)}&&sec(vL+d*s*${WF.toFixed(4)})<0.&&sec(vL+d*s*${(WF+2*HD).toFixed(4)})<0.)discard;
  gl_FragColor=vec4(enc(lee((uMM*vec4(vL+d*s*${(2*D2).toFixed(4)}+2.*crr(normalize(d),vec3(0.,0.,sign(vL.z))),1.)).xyz,rw,(uVP*vec4(vW,1.)).w)),1.);}`}),
  v=new THREE.PlaneGeometry(2*A0+.0014,YT-YB+.0010).translate(0,(YT+YB)/2,D2);for(const q of[v,v.clone().rotateY(Math.PI)])add(q,m,-1).onBeforeRender=()=>{u.uMM.value.copy(ROT.matrixWorld);u.uIM.value.copy(ROT.matrixWorld).invert()}}
 add(out,gb,0);add(out,g,3);
 // los cantos macizos: los dos laterales, el fondo y la tapa, con su orificio de llenado
 for(const s of[-1,1])add(rbox(WL-.0002,H-.001,2*D2-.0008,.0006,.05).translate(s*(A0+WL/2),y0+H/2,0),gs,2);
 add(rbox(2*A0,YB-y0-.0004,2*D2-.0008,.0006,.05).translate(0,(y0+YB)/2,0),gs,2);
 for(const s of[-1,1])add(rbox(A0-.006,yt-YT-.0004,2*D2-.0008,.0006,.05).translate(s*(A0+.006)/2,(YT+yt)/2,0),gs,2);
 f(edgeBox(ROT,2*W2,H,2*D2,[0,y0+H/2,0],em));f(edgeBox(ROT,2*A0,YT-YB,2*HD,[0,(YT+YB)/2,0],em,.0005,2))}
const CX=new THREE.Mesh(new THREE.BoxGeometry(2*A0+.018,YT-YC,.026).translate(0,(YT+YC)/2,0),cSk);CX.userData.pick=true;CX.userData.k='cel';CX.userData.noFit=true;ROT.add(CX);

/* ================= cojinete, mordazas, motor y correa ================= */
// El cojinete: una varilla de 10 mm y un manguito de aluminio con el rodamiento
const YM0=YB-.1115,COJ=new Body(SC);COJ.add(lathe([[.0086,YM0],[.0142,YM0],[.0150,YM0+.0008],[.0150,YE0-.0092],[.0144,YE0-.0086],[.0060,YE0-.0086]],.0005,60,{cell:.012}),MQ.tor).add(lathe([[.0086,YM0+.0002],[.0084,YM0+.0040],[.0048,YM0+.0040]],.0003,44),DUR).add(cyl(.0036,YE0-.0088,YE0-.0080,.0001,24),DUR);varilla(COJ,0,0,-.1000,YM0+.0060);mordazaP(COJ,0,ZF,TH);sinRosca(COJ);COJ.done();
// El motor con reductora: el cilindro va metido en una caja de chapa negra; delante, una placa; detrás, las dos hembrillas. Origen de MOM: el eje, sobre su varilla; el eje va según z y la polea queda en −z. Va girado para que su polea mire al eje de la celda
const XM=.300,YM=YP,MZB=-.0548,MOM=MX(XM,YM,0,0,Math.asin(-MZB/XM)); // ZF + ZMO = 0: las dos varillas están en z = 0
const CHN=mat('#1c1d1f',.46,.04,{grain:.000030,gs:.024,cloud:.22,scr:.34,wear:.30,wcol:'#6a6d70',id:'chn'}),ZIN=mat('#a3a8aa',.36,.78,{cloud:.35,scr:.40,brush:1,id:'zin'});
const MOT=new Body(SC),MCL={};{mordazaP(MOT,XM,ZF,TH);varilla(MOT,XM,0,-.1000,YM-.0362);MOT.push(MOM);const Y=-.0370;
 // caja en U: fondo y dos costados; la tapa de atrás
 MOT.add(placaR(redon([[-20,-37,2.4],[20,-37,2.4],[20,2,.5],[18.8,2,.5],[18.8,-35.8,1.4],[-18.8,-35.8,1.4],[-18.8,2,.5],[-20,2,.5]],1,3),.1120,.0003,[],1,.016),CHN,MX(0,0,-.0465)).add(rbox(.0374,.0190,.0014,.0004,.012,2),CHN,MX(0,Y+.0107,.0644));
 MOT.add(ring(.0048,.0088,-.0022,0,.0005,30),M.nik,MX(0,Y,0));
 // placa de delante, con su tornillo abajo
 MOT.add(placaR(redon([[-22,-51,2],[22,-51,2],[22,29,2],[-22,29,2]],2,3),.0020,.0004,[],2,.014),CHN,MX(0,0,-.0488)).add(cyl(.0024,-.0530,-.0420,.0003,16,{cell:.001}),M.nik,mul(MX(0,-.0445,0),AZ)).add(cyl(.0050,-.0468,-.0428,.0005,6),M.nik,mul(MX(0,-.0445,0),AZ)).add(cyl(.0050,-.0524,-.0489,.0005,6),M.nik,mul(MX(0,-.0445,0),AZ));
 for(const x of[-.0110,.0110])tornM(MOT,mul(MX(x,.0100,-.0487),MX(0,0,0,-Math.PI/2)),.0028,'ran',M.nik,x*70);
 // reductora, con su etiqueta, y motor
 MOT.add(lathe([[0,-.0466],[.0160,-.0466],[.0160,-.0410],[.0150,-.0402],[.0150,-.0236],[0,-.0236]],.0004,44,{cell:.010}),ZIN,AZ).add(lathe([[0,-.0238],[.0166,-.0238],[.0176,-.0226],[.0176,.0650],[.0170,.0662],[.0132,.0666],[.0132,.0690],[.0060,.0694],[0,.0694]],.0005,56,{cell:.012}),ZIN,AZ);
 for(let i=0;i<3;i++){const a=.5+i*2.094;MOT.add(cyl(.0014,.0690,.0692,.0001,14),M.blk2,mul(MX(.0100*Math.cos(a),.0100*Math.sin(a),0),AZ))}
 rotulo(MOT,.0480,.0130,14,(x,w,h)=>{x.fillStyle='#d9d8d2';x.fillRect(.2,.2,w-.4,h-.4);x.fillStyle='#22262a';x.textBaseline='alphabetic';x.textAlign='left';x.font='700 3.1px '+FONT;x.fillText('Motor con reductora',2,4.6);x.font='500 2.6px '+FONT;x.fillText('12 V ⎓    máx. 3 A',2,8.2);x.fillText('N.º 5 180 052 442',2,11.6)},'mot',MX(.02012,-.0175,.0060,0,Math.PI/2));
 rotulo(MOT,.0360,.0170,14,(x,w,h)=>{x.fillStyle='#d6d7d6';x.textAlign='center';x.textBaseline='alphabetic';x.font='700 3.4px '+FONT;x.fillText('12 V ⎓',w/2,4.2);x.font='700 4.2px '+FONT;x.fillText('+',w/2-9.5,6.4);x.fillText('−',w/2+9.5,6.4)},'moh',MX(0,Y+.0108,.06522));
 for(const [k,x,c,a] of[['p',-.0095,'r',-104],['n',.0095,'b',-76]]){const m=MX(x,Y+.0080,.0651);hemb(MOT,m,c);MCL[k]=sale(MOM,clav(MOT,mul(m,MX(0,0,.0016)),c,a))}
 MOT.pop();sinRosca(MOT)}MOT.done();
// La correa: un cordón de plástico transparente, soldado por los dos extremos. Va de la polea del cojinete, de eje vertical, a la del motor, de eje horizontal: cada tramo recto es tangente a las dos gargantas.
// BLT.k: metros que corre por radián de la celda; BLT.m: radianes de la polea del motor por radián de la celda
const BLT={},BEL=new Body(SC);{const cr=.0015,k=.0224+cr,q=.0125+cr,e1=V3(1,0,0).transformDirection(MOM),c0=V3(0,0,MZB).applyMatrix4(MOM),A=a=>[k*Math.cos(a),YP,k*Math.sin(a)],C=b=>[c0.x+q*Math.cos(b)*e1.x,c0.y+q*Math.sin(b),c0.z+q*Math.cos(b)*e1.z];
 const tr=s=>{let a=s*Math.PI/2,b=s*Math.PI/2;for(let i=0;i<40;i++){const p=A(a),c=C(b),dx=c[0]-p[0],dy=c[1]-p[1],dz=c[2]-p[2];a=Math.atan2(dz,dx)+s*Math.PI/2;b=Math.atan2(dy,dx*e1.x+dz*e1.z)+s*Math.PI/2}return [a,b]},[a1,b1]=tr(1),[a2,b2]=tr(-1),P=[],Z=(p,c,n)=>{for(let i=1;i<n;i++)P.push([p[0]+(c[0]-p[0])*i/n,p[1]+(c[1]-p[1])*i/n,p[2]+(c[2]-p[2])*i/n])},n1=30,n2=20;
 for(let i=0;i<=n1;i++)P.push(A(a1+(a2+2*Math.PI-a1)*i/n1));const i1=P.length-1;Z(A(a2),C(b2),44);const i2=P.length;for(let i=0;i<=n2;i++)P.push(C(b2+(b1-b2)*i/n2));const i3=P.length-1;Z(C(b1),A(a1),44);
 const c=new THREE.CatmullRomCurve3(P.map(p=>V3(...p)),true);c.arcLengthDivisions=1400;const L=c.getLength(),W=c.getLengths(1400),at=e=>W[Math.round(e/P.length*1400)];const g=new THREE.TubeGeometry(c,360,cr,12,true),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L);
 const f=v=>v.toFixed(5),U={uS:{value:0},uW:{value:0},uVb:{value:new THREE.Vector4()}};
 // lo que se ve correr es la soldadura, un anillo más blanco y más grueso; si va deprisa, se borra en un trazo
 BLT.mt=mat('#b9c2c6',.16,0,{id:'cor',uv:true,cloud:.12,scr:.10,dust:.03,uniforms:U,vhead:'uniform vec4 uVb;uniform float uS,uW;varying float vEm;',vert:`{float s=vUU.x,h=max(sin(clamp((s-${f(at(i1))})/${f(at(i2)-at(i1))},0.,1.)*3.14159),0.),j=max(sin(clamp((s-${f(at(i3))})/${f(L-at(i3))},0.,1.)*3.14159),0.);transformed+=uVb.x*vec3(0.,h*sin(uVb.y)+j*sin(uVb.z),.7*(h*sin(uVb.w)+j*sin(uVb.y*.83+1.)));float d=abs(mod(s-uS+${f(L/2)},${f(L)})-${f(L/2)});vEm=(1.-smoothstep(.0012+uW*.5,.0026+uW*.5,d))/(1.+uW*300.);transformed+=normal*.00065*vEm;}`,
  head:'varying float vEm;',frag:'{float c=clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);diffuseColor.rgb*=mix(1.34,.80,smoothstep(.25,.95,c));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.68,.66),vEm*.8);roughnessFactor=mix(roughnessFactor,.5,vEm);}'});
 BEL.add(g,BLT.mt);BLT.u=U;BLT.k=k;BLT.m=k/q*Math.sign(b1-b2);BLT.L=L}BEL.done();
// la polea del motor, niquelada, con dos gargantas: gira con la correa
const MPG=new THREE.Group();MPG.applyMatrix4(MOM);SC.add(MPG);const MPR=new THREE.Group();MPG.add(MPR);const MPU=new Body(MPR);MPU.add(cyl(.0030,-.0660,-.0470,.0003,20),M.ste,AZ).add(lathe([[0,-.0640],[.0120,-.0640],[.0120,-.0626],[.0096,-.0616],[.0096,-.0600],[.0150,-.0588],[.0150,-.0574],[.0125,-.0560],[.0125,-.0536],[.0150,-.0522],[.0150,-.0508],[.0070,-.0506],[.0070,-.0496],[0,-.0496]],.0004,56,{cell:.010}),M.nik,AZ);
for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;MPU.add(cyl(.0012,-.0643,-.0638,.0001,14),M.blk2,mul(MX(.0082*Math.cos(a),.0082*Math.sin(a),0),AZ))}tornM(MPU,mul(MX(0,0,-.0660),MX(0,0,0,-Math.PI/2)),.0024,'ran',M.nik,.3);MPU.done();

/* ================= barrera de luz con contador ================= */
// Con los brazos hacia la celda: el haz, vertical, queda a RHZ del eje. Su varilla va al extremo de la barrera, a 77 mm del haz, y se apoya en la base
const RHZ=.0985,BDX=-.9440,BDZ=-.3300,BA=Math.atan2(BDZ,-BDX),HP=[BDX*RHZ,BDZ*RHZ],BX=BDX*(RHZ+.077),BZ=BDZ*(RHZ+.077),HB=[FLY-.034,FLY+.034];
// ¿Está la banderita en medio del haz cuando la celda ha girado phi? Se pasa el haz al sistema de la celda y se mira si cae dentro de la tira
const corta=phi=>{const c=Math.cos(phi),n=Math.sin(phi),x=HP[0]*c-HP[1]*n,z=HP[0]*n+HP[1]*c;return x>FX1&&x<FX0&&Math.abs(z)<FW2};
const CNT=ledDisp(),BAR=new Body(SC),PFM=mul(MX(HP[0],FLY,HP[1],0,BA),MX(0,0,0,0,0,-Math.PI/2)),BCL={},BRG=new THREE.Group(),BRB=new THREE.Group(),BRS=new THREE.Group();SC.add(BRG);BRG.applyMatrix4(PFM);BRG.add(BRB,BRS);const PFB=new Body(BRB),PFK=new Body(BRS); // PFB, PFK: el pulsador de «Retorno a cero» y la tecla del conmutador, que se mueven
{tonelG(BAR,BX,BZ,2.55);varilla(BAR,BX,BZ,.0420,FLY-.0838);
 BAR.push(PFM);puertaF(BAR,CNT,{k:'bar',modo:0,per:true,bot:PFB,sel:PFK});for(const [k,h,c,a] of[['p',PFS.mas,'r',-82],['n',PFS.men,'b',-112]])BCL[k]=sale(PFM,clav(BAR,mul(pfSock(h),MX(0,0,.0016)),c,a));BAR.pop()}BAR.done();PFB.done();PFK.done();

/* ================= fuente de alimentación, cables y cronómetro ================= */
const [PSX,PSZ,PSR]=HONDA?[.292,-.425,-.18]:[.530,-.400,-.22],FU=fuente12({k:'fu',cl:{p:['r',-104],n:['b',-76]}});FU.sit(PSX,PSZ,PSR);
// la sombra de los cables se hace aparte (somc.js). MNC: el negro de los finos, que no lo lleva nada más
const MNC=mat('#19191b',.46,0,{grain:.000020,gs:.020,cloud:.22,scr:.28,dust:.05,id:'mnc'});SOMC.abre();const CAB=new Body(SC);{const T=V3(0,0,1).transformDirection(MOM),ap=(e,l)=>{const q=e.p.clone().addScaledVector(e.d,l);return [q.x,q.y,q.z]};
 // del motor a la fuente: bajan de las clavijas, pasan uno a cada lado de la mordaza y siguen por la mesa
 cabo(CAB,MCL.n,FU.sal(FU.cl.n),[[XM+.018,.0190,.074],[XM+.027,.0140,.022],[XM+.029,.0066,-.030],[XM+.028,.0021,-.092],...(HONDA?[[XM+.031,.0021,-.155],[XM+.038,.0021,-.230],[XM+.045,.0021,-.300]]:[[XM+.066,.0021,-.154],[XM+.150,.0021,-.220],[XM+.240,.0021,-.286]])],{k:.014,k2:.022});
 cabo(CAB,MCL.p,FU.sal(FU.cl.p),[[XM-.018,.0190,.074],[XM-.028,.0140,.022],[XM-.030,.0066,-.030],[XM-.027,.0021,-.092],...(HONDA?[[XM-.020,.0021,-.160],[XM-.006,.0021,-.235],[XM+.009,.0021,-.303]]:[[XM+.004,.0021,-.162],[XM+.086,.0021,-.232],[XM+.186,.0021,-.297]])],{k:.014,k2:.022});
 cabo(CAB,...redA(FU.red(),PSX+.150,[[PSX+.118,PSZ-.200]]));
 // la barrera tiene su propia alimentación, de 5 V: dos hilos negros cortos, un manguito, el cable y el adaptador, enchufado a la red
 const c=[-.2360,.2080,-.1290],d=V3(-.10,-1,-.16).normalize(),n=BCL.p.p.clone().sub(BCL.n.p);n.addScaledVector(d,-n.dot(d)).normalize();const V=(l,e)=>[c[0]+d.x*l+n.x*e,c[1]+d.y*l+n.y*e,c[2]+d.z*l+n.z*e];
 for(const [e,s] of[[BCL.p,1],[BCL.n,-1]])cableAt(CAB,[ap(e,-.003),ap(e,.010),ap(e,.026),V(-.030,s*.0050),V(-.006,s*.0014),V(.004,s*.0013)],MNC,.0012,{s:.007});
 CAB.add(lathe([[0,-.0010],[.0026,-.0010],[.0028,.0004],[.0027,.0280],[.0022,.0300],[0,.0300]],.0004,20),ME_N,new THREE.Matrix4().compose(V3(...c),new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d),V3(1,1,1)));
 // el adaptador no cuenta para encuadrar: en el móvil quitaba sitio a la celda
 const AB=new Body(SC),AD=adapta(AB,MX(-.330,0,-.395,0,.55)),z0=SCN.tbl.z0;cableAt(AB,[V(.026,0),V(.044,0),[-.2520,.0800,-.1560],[-.2580,.0200,-.1840],[-.2760,.0021,-.2280],[-.2960,.0021,-.2900],AD.dcd,AD.dc],MNC,.0019,{s:.014});
 const RD=new Body(SC);cableAt(RD,[AD.ac,AD.acd,[AD.acd[0]-.020,.0032,AD.acd[2]-.050],...porBorde(AD.acd[0]-.014,z0,.0029)],MNC,.0029);AB.done();RD.done();for(const q of[...AB.casters,...RD.casters])q.userData.noFit=true;if(HONDA)AB.g.userData.noFit=RD.g.userData.noFit=true}
CAB.done();SOMC.cierra();
const CHM=MX(-.052,0,-.158,0,.24),STW=cronoM(CHM,[[-8,30],[-17,40],[-19,54],[-4,63],[14,58],[17,43],[8,30]]);
/* ================= la regla ================= */
// De acero, de 20 cm, con las divisiones en un canto. Está en la mesa; para medir la anchura de la celda, ya parada, se apoya encima de ella, con las divisiones sobre los bordes de dentro. YTA: cara de arriba de la celda; ahí se ven, en los extremos, las juntas de las paredes con la tapa
const RLN=200,YTA=YT+.007,RGL=new Body(SC);RGL.add(rbox((RLN+10)/1000,.024,.0010,.0003,.02,1),mat('#cfd3d6',.40,.55,{cloud:.2,scr:.3,id:'rgl',uniforms:uD,head:GLSL_NUM,frag:'{vec2 p=vec2(vOP.x*1000.+'+(RLN/2).toFixed(1)+',12.+vOP.y*1000.),fw=max(fwidth(p),vec2(1e-4));if(vON.z>.7){float px=fw.x,in1=step(-.2,p.x)*step(p.x,'+RLN+'.2),t=0.,y=p.y;t=max(t,tick(p.x,1.,.075,px)*step(y,4.6));t=max(t,tick(p.x,5.,.085,px)*step(y,6.4));t=max(t,tick(p.x,10.,.11,px)*step(y,8.2));t*=in1;float k=floor(p.x/10.+.5);const float HS=5.2;float nk=step(-.5,k)*step(k,20.5)*num(vec2((p.x-10.*k)/HS,(y-9.4)/HS),k,dFdx(p)/HS,dFdy(p)/HS)*ver(HS,fw);float un=cm(vec2((p.x-3.2)/2.9,(y-10.4)/2.9))*ver(2.9,fw);float I=max(t,max(nk,un));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02),I);metalnessFactor*=1.-I;}}'}));RGL.done();
const reglaEn=(q,x=0,y=0)=>{const g=RGL.g;if(q){g.position.set(x,YTA+.0006+y,-.008);g.rotation.set(-Math.PI/2,0,0)}else{g.position.set(-.045,.0008,-.238);g.rotation.set(-Math.PI/2,0,.12)}};reglaEn(0);
for(const s of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.0003,2*(HD+WF)-.0008).rotateX(-Math.PI/2).translate(s*A0,YTA+.0001,0),new THREE.MeshBasicMaterial({color:lin('#6d8986'),toneMapped:false}));q.userData.noFit=true;ROT.add(q)}
// lo que se mueve: su sombra se calcula en cada fotograma
movil(ROT,MPR,FU.V.g,FU.A.g,FU.SW.g,FU.bot[0].g,BRB,BRS,RGL.g);
// la mesa, sin manchas de sombra
SOMC.pon([SOMC.mesa(.10,TBL.x1-.002,-.460,TBL.z1-.001),SOMC.mesa(.10,TBL.x1-.002,TBL.z0+.001,-.460),SOMC.mesa(-.50,0,TBL.z0+.001,-.080)],{paso:COARSE?.0011:.0007});mesaLisa();limpiaF();reflejoLigero();alcance();
