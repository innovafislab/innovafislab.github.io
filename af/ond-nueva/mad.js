/* ================= madera y metal con dibujo propio (prueba de realismo, 28 dic 2026) ================= */
// Las texturas no se descargan: las pinta la tarjeta gráfica una sola vez, al abrir, y desde ahí se leen como cualquier foto. horno(w,h,glsl,uniforms): glsl define «vec4 pinta(vec2 g)», con g en puntos de la textura, desde abajo a la izquierda; rep: cómo se repite (hay que decirlo antes de pintarla); ani: muestras cuando se mira de refilón
// Se piden a la vez que los programas de las piezas (pre.js) y se pintan justo antes de la primera imagen: HORNO.pinta()
const HORNO=(()=>{const L=[];return {L,programas:()=>L.map(q=>[q.m,q.rt,q.q]),pinta(){if(!L.length)return;const o=R3.getRenderTarget(),c=new THREE.Camera();for(const {rt,m,q,s} of L.splice(0)){R3.setRenderTarget(rt);R3.render(s,c);m.dispose();q.geometry.dispose()}R3.setRenderTarget(o)}}})();
const horno=(w,h,src,uni={},rep=0,ani=4)=>{const rt=new THREE.WebGLRenderTarget(w,h,{format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false});rt.texture.anisotropy=Math.min(ani,ANI);if(rep){rt.texture.wrapS=rep;if(rep===THREE.MirroredRepeatWrapping)rt.texture.wrapT=rep}
 const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.assign({tW:{value:BLAN}},uni),vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FIB+src+'\nvoid main(){gl_FragColor=pinta(gl_FragCoord.xy);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene();q.frustumCulled=false;s.add(q);HORNO.L.push({rt,m,q,s});return rt.texture};
// Ruido blanco: con una lectura sale un punto cualquiera de un ruido en tres dimensiones (el canal verde es el rojo de la capa siguiente; el alfa, el azul)
const BLAN=(()=>{const n=256,r=(s=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)>>>24)(4241),a=new Uint8Array(n*n).map(r),b=new Uint8Array(n*n).map(r),d=new Uint8Array(4*n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,k=((y+17)&255)*n+((x+37)&255);d[4*i]=a[i];d[4*i+1]=a[k];d[4*i+2]=b[i];d[4*i+3]=b[k]}const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
// Ruido y fibras. Todas las medidas, en milímetros; x va a lo largo de la fibra
const FIB=`precision highp float;precision highp int;uniform sampler2D tW;
vec4 az(vec2 k){return texelFetch(tW,ivec2(k)&255,0);}
float vn(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec2 g=textureLod(tW,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)*.00390625,0.).rg;return mix(g.x,g.y,f.z);}
float h1(float a){return az(vec2(floor(a),floor(a)*.37+91.)).b;}
float n1(float x){return vn(vec3(x,x*.013+7.,3.));}
float fb(vec3 p){return .5*vn(p)+.27*vn(p*2.03+7.1)+.15*vn(p*4.1+3.3)+.08*vn(p*8.3+1.7);}
// anillos de crecimiento: distancia a la médula, que serpentea a lo largo del tronco. Devuelve [madera tardía, 0…1; claridad de ese anillo; radio]
vec3 anillos(vec3 p,vec2 med,float an,float px){vec2 c=p.yz-med-vec2(n1(p.x*.011+3.)-.5,n1(p.x*.009+17.)-.5)*9.-vec2(n1(p.x*.045+31.)-.5,n1(p.x*.041+47.)-.5)*1.6;float r=length(c)+(fb(vec3(p.x*.016,c*.055))-.5)*7.+(vn(vec3(p.x*.07,c*.40))-.5)*.55;
 float R=r/an+1.5*n1(r*.10/an+5.),i=floor(R),f=R-i,w=clamp(px/an*1.6,0.,1.);float t=smoothstep(.30,.93,f);t=t*t*(1.-smoothstep(1.-max(.05,w),1.,f));return vec3(mix(t,.30,smoothstep(.35,1.,w)),h1(i*1.37+9.),r);}
// fibras: rayitas muy alargadas, en tres tamaños
float fibras(vec3 p){return .30*vn(vec3(p.x*.10,p.yz*2.3))+.34*vn(vec3(p.x*.22+5.,p.yz*5.1))+.36*vn(vec3(p.x*.45+9.,p.yz*7.3));}
// poros: rayitas oscuras de uno a tres milímetros. u: a lo ancho de la fibra
float poros(vec2 q,float pr,vec2 c){vec2 g=q/c,i=floor(g);float s=0.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 k=i+vec2(a,b);vec4 u=az(k+vec2(5.,130.)),v=az(k.yx+vec2(71.,40.));vec2 d=q-(vec2(u.r,u.b)+k)*c;float L=c.x*(.18+.30*v.r),W=c.y*(.13+.16*v.b);s=max(s,step(u.g,pr)*(1.-smoothstep(L*.55,L,abs(d.x)))*(1.-smoothstep(W*.4,W,abs(d.y)))*(.45+.55*v.g));}return s;}
`;
/* ----- las cajas de resonancia: tapa de chapa clara, costados teñidos de rojo y barnizados, y por dentro, madera sin tratar ----- */
// En una sola imagen, a KM puntos por milímetro: abajo, la tapa (180 × 88 mm); encima, un costado (180 × 54), y arriba, a la izquierda, la testa cerrada (88 × 54). Color, con la raíz cuadrada; en el cuarto canal, el relieve
const MATE='radiance/=1.+.60*max(radiance.r,max(radiance.g,radiance.b));';
const KM=COARSE?5:8,TCJ=HQ?horno(182*KM,200*KM,`
// arce o abedul: anillos apenas marcados, fibra fina y algún poro
vec4 clara(vec3 p,float px){vec3 a=anillos(p,vec2(-61.,17.),2.3,px);float f=fibras(p),po=poros(p.xz+vec2(0.,p.y*3.),.34,vec2(5.2,.36)),m=fb(vec3(p.x*.012,p.yz*.075)),v=vn(vec3(p.x*.035,p.yz*.9));
 float d=.115*a.x*(.55+.9*a.y)+.155*(f-.5)+.050*(v-.5)+.12*(m-.5)+.10*po;vec3 c=vec3(.745,.585,.365)*exp(-d*vec3(.80,1.05,1.55));c*=1.+.05*(vn(vec3(p.x*.006,p.yz*.05)+4.)-.5);return vec4(c,.62-.55*po-.22*(1.-f)-.10*a.x);}
// la misma madera, teñida: el tinte entra más en la fibra abierta, y el barniz lo deja hondo
vec4 roja(vec3 p,float px){vec3 a=anillos(p,vec2(-47.,-12.),2.6,px);float f=fibras(p+vec3(40.,3.,9.)),po=poros(p.xz+vec2(17.,p.y*3.),.46,vec2(6.4,.42)),m=fb(vec3(p.x*.011,p.yz*.052)+2.),v=vn(vec3(p.x*.018,p.yz*.62)+11.);
 float d=.36+.17*a.x*(.35+.9*a.y)+.50*(f-.5)+.34*(v-.5)+.62*(m-.5)+.30*po;return vec4(vec3(.440,.162,.124)*exp(-d*vec3(.66,1.15,1.16)),.60-.45*po-.25*(1.-f)-.12*a.x);}
vec4 pinta(vec2 g){float px=1./${KM.toFixed(1)};vec2 m=g*px-1.;vec4 c;if(m.y<89.){c=clara(vec3(m.x,0.,m.y-44.),px);}else if(m.y<145.){c=roja(vec3(m.x,30.,m.y-91.),px);}else{c=roja(vec3(m.x+300.,-20.,m.y-147.),px);c.rgb*=vec3(.74,.60,.60);}return vec4(sqrt(c.rgb),clamp(c.a,0.,1.));}`):null;
// Qué trozo de la imagen toca a cada cara. q: el punto, en mm, en coordenadas de la caja; Y: altura desde su fondo. La tapa, clara, lleva un filete rojo alrededor, el canto de la chapa; los costados llegan rojos hasta tres milímetros del fondo, donde asoma la tabla de abajo
const cajaM=lt=>TCJ?mat('#ffffff',.40,0,{id:'caja',dust:.016,after:MATE,uniforms:{tCJ:{value:TCJ},tLp:lt},head:'uniform sampler2D tCJ,tLp;\n#define KJ vec2('+(1/182).toFixed(8)+','+(1/200).toFixed(8)+')\n',
 frag:`{vec3 q=vOP*1000.,n=vON,a=abs(n),dx=dFdx(q),dy=dFdy(q);float Y=q.y-5.,w=max(gW*1000.,1e-3);vec2 m,ex,ey;float rj=0.,os=1.,te=0.,jt=0.,es=.5*gW*1000.;
 float ru=tz(41.,0.).r-.5;
 if(a.y>.55){m=vec2(q.z+90.,q.x+44.);ex=vec2(dx.z,dx.x);ey=vec2(dy.z,dy.x);if(Y>52.&&n.y>0.){IR=max(textureLod(tLp,vec2((q.x+44.)/88.,(q.z+90.)/180.),0.),vec4(0.));vec2 tp=vec2(q.z-56.,q.x);float rp=length(tp);if(rp<9.5){m=vec2(26.+tp.x*.82-tp.y*.57,60.+tp.x*.57+tp.y*.82);ex=vec2(dx.z*.82-dx.x*.57,dx.z*.57+dx.x*.82);ey=vec2(dy.z*.82-dy.x*.57,dy.z*.57+dy.x*.82);os=.93;}jt=clamp((.11-abs(rp-9.5))/w+.5,0.,1.)*min(1.,.22/w);float e=min(44.-abs(q.x),90.-abs(q.z))-.42-ru*.22;rj=1.-smoothstep(-.16-es,.16+es,e);}else{os=.80;if(Y>5.&&abs(q.x)>38.8||Y>5.&&q.z<-84.8)rj=1.;}}
 else if(a.x>.55){float s=q.x<0.?-1.:1.;if(abs(q.x)>42.9){m=vec2(90.+s*q.z,Y+91.);ex=vec2(s*dx.z,dx.y);ey=vec2(s*dy.z,dy.y);rj=smoothstep(2.75-es,3.05+es,Y+ru*.25);}else{m=vec2(90.-s*q.z,Y*.9+18.);ex=vec2(-s*dx.z,dx.y);ey=vec2(-s*dy.z,dy.y);os=.80;if(q.z<-88.6&&Y>3.)rj=1.;}}
 else{bool f=n.z>0.;if(!f&&q.z<-88.9){m=vec2(q.x+44.,Y+147.);ex=vec2(dx.x,dx.y);ey=vec2(dy.x,dy.y);rj=smoothstep(2.75-es,3.05+es,Y+ru*.25);}
  else if(f&&q.z>88.9){te=1.;m=vec2(60.+q.x*.35+Y*.2,20.+Y*.6);ex=ey=vec2(.35*w);rj=max(smoothstep(38.9-es,39.1+es,abs(q.x)),smoothstep(48.9-es,49.1+es,Y));if(rj>.5)m.y+=92.;}
  else{m=vec2(q.x+134.,Y*.9+10.);ex=vec2(dx.x,dx.y);ey=vec2(dy.x,dy.y);os=.78;}}
 vec4 T=textureGrad(tCJ,m*KJ,ex*KJ,ey*KJ);vec3 c=T.rgb*T.rgb;
 if(rj>0.&&m.y<90.)c=mix(c,vec3(.360,.120,.090)*(.75+.5*T.a),rj);if(rj<1.&&m.y>90.)c=mix(vec3(.50,.36,.21)*(.8+.4*T.a),c,rj);
 // la testa de una tabla: la fibra, de punta, bebe más tinte y más luz
 if(te>0.){float g=tz(150.,0.).r*.6+tz(420.,.3).r*.4;c*=(rj>.5?.52:.74)*(.70+.60*g);}
 if(os<1.)c*=os*vec3(1.,.955,.86);c*=1.-.42*jt;
 // juntas de las tablas: la de la tapa con los costados y las de las esquinas
 if(rj>.5&&te<.5&&a.y<.55){float j=a.x>.55?abs(Y-49.):min(abs(Y-49.),abs(abs(q.x)-39.));c*=1.-.20*clamp((.10-j)/w+.5,0.,1.)*min(1.,.20/w);}
 // cantos rozados: el barniz se ha ido un poco y asoma la madera
 float ca=1.-max(a.x,max(a.y,a.z));if(ca>.06&&w<.9){float z=smoothstep(.10,.27,ca)*smoothstep(.52,.80,tz(23.,.2).r*.55+tz(5.,.6).g*.55);c=mix(c,c*1.5+vec3(.035,.022,.012),z*.55*rj+z*.20*(1.-rj));}
 diffuseColor.rgb=c;float h=T.a-.55;roughnessFactor=clamp(mix(.60,.42,rj)-h*.30+(tz(6.,0.).g-.5)*.10+(os<.9?.22:0.)+te*.12,.16,.95);
 if(w<.62)normal=bumpN(normal,-vViewPosition,T.a*.000040*smoothstep(.62,.25,w));}`}):mat('#c9a77c',.45,0,{id:'caja'});
/* ----- piezas torneadas de madera ----- */
// Su dibujo sale de la misma madera, cortada por su superficie. P: el perfil que se da a lathe, [radio, altura] en metros, del borde de abajo al de arriba; v = altura + k·(radio mayor − radio) crece siempre a lo largo de él, y con el ángulo da el sitio en la imagen
const torneada=(id,P,o)=>{if(!HQ)return mat(o.hex,.4,0,{id});const R=Math.max(...P.map(p=>p[0])),k=o.k??.6,V=P.filter(p=>p[0]>.0005).map(([r,y])=>[y+k*(R-r),r,y]),v0=V[0][0],v1=V[V.length-1][0],L=v1-v0,ta=o.w||512,tb=o.h||256,N=V.length,t=horno(ta,tb,`uniform vec3 PF[${N}];
 vec4 pinta(vec2 g){vec2 u=g/vec2(${ta}.,${tb}.);float v=mix(PF[0].x,PF[${N-1}].x,u.y),r=PF[0].y,y=PF[0].z;for(int i=1;i<${N};i++){if(v>=PF[i-1].x){float f=clamp((v-PF[i-1].x)/max(PF[i].x-PF[i-1].x,1e-6),0.,1.);r=mix(PF[i-1].y,PF[i].y,f);y=mix(PF[i-1].z,PF[i].z,f);}}
 float t=(u.x-.5)*6.2831853;vec3 p=vec3(y,r*cos(t),r*sin(t));float px=${(L*1000/tb).toFixed(4)};vec3 a=anillos(p,vec2(${(o.med||[-22,9]).join('.,')}.),${(o.an||2.1).toFixed(2)},px);float f=fibras(p),po=poros(vec2(p.x,t*r+90.),${(o.po??.3).toFixed(2)},vec2(3.4,.40)),m=fb(vec3(p.x*.03,p.yz*.09));
 // en la testa (caras que miran a lo largo de la fibra) el barniz oscurece más
 float d=${(o.ka??.30).toFixed(3)}*a.x*(.5+.9*a.y)+${(o.kf??.34).toFixed(3)}*(f-.5)+.22*(m-.5)+${(o.kp??.16).toFixed(3)}*po;return vec4(sqrt(vec3(${lin(o.hex).toArray().map(x=>x.toFixed(4)).join(',')})*exp(-d*vec3(.75,1.10,1.55))),clamp(.6-.4*po-.2*(1.-f),0.,1.));}`,{PF:{value:V.map(q=>V3(...q.map(x=>x*1000)))}},THREE.RepeatWrapping);
 const OP=o.ax==='x'?'vec3(-vOP.y,vOP.x,vOP.z)':'vOP';return mat('#ffffff',o.ro??.24,0,Object.assign(o.caja?enCaja({},o.caja):{},{id,dust:o.dust??.012,uniforms:Object.assign({tTo:{value:t}},o.caja),head:'uniform sampler2D tTo;\n'+(o.caja&&CORTO?'uniform vec4 uCa,uCh;uniform vec3 uCc;\n':''),frag:`{vec3 Q=${OP};float r=length(Q.xz),v=(Q.y+${k.toFixed(3)}*(${R.toFixed(5)}-r)-(${v0.toFixed(5)}))*${(1/L).toFixed(5)};// el ángulo salta de −π a π: las pendientes, medidas aparte
 float e=gW/max(r*6.2831853,1e-4);vec2 u=vec2(atan(Q.z,Q.x)*.15915494+.5,v);vec4 T=textureGrad(tTo,u,vec2(e,0.),vec2(0.,gW*${(1/L).toFixed(4)}));diffuseColor.rgb=T.rgb*T.rgb;
 // marcas del torno, casi borradas por el barniz
 float l=clamp((.00042/gW-.6)/1.4,0.,1.);roughnessFactor=clamp(roughnessFactor+(.55-T.a)*.16+(tz(9.,0.).g-.5)*.10,.10,.8);if(l>0.)normal=bumpN(normal,-vViewPosition,(sin(Q.y*9500.+tz(3.,0.).r*3.)*.0000011+T.a*.000012)*l);}`}))};
/* ----- aluminio y acero rectificados a lo largo ----- */
// La muela deja rayas finísimas a lo largo de la barra: el reflejo se corre a lo ancho y casi nada a lo largo. enCaja(o, u): además refleja la tapa de la caja que tiene debajo
const rectificado=(o={})=>!CORTO?{}:({
 // wA: la luz de toda la sala hacia ese lado, del panorama; con la de los vértices se veían las juntas de los triángulos
 frag:`vec3 wA=textureLod(tEC,alMundo(normal),6.).rgb*envMapIntensity;IR=vec4(wA*3.1416,mix(IR.a,mix(.78,1.,smoothstep(-.022,.035,vOP.y)),.65));{float h=clamp((.00050/gW-.5)/1.5,0.,1.);vec3 p=vOP;float s=abs(vON.x)>abs(vON.z)?p.z:p.x+p.z*.37;vec2 u=vec2(p.y*2.6,s*61.);float a=texture2D(tN,u).a,b=texture2D(tN,vec2(p.y*7.3+.3,s*171.)).a,g=tz(5.,0.).g;
 diffuseColor.rgb*=.93+.09*(a-.5)+(b-.5)*.12*h+(g-.5)*.05;roughnessFactor=clamp(roughnessFactor+(a-.5)*.12+(g-.5)*.12,.12,.7);}`,
 rad:`if(!isOrthographic){vec3 T_=normalize(normalMatrix*vec3(0.,1.,0.)),B_=normalize(cross(normal,T_)+1e-5);float rs=max(r*.62,.10),lo=clamp(7.43+2.*log2(rs),0.,6.);vec3 S=vec3(0.);
  S+=textureLod(tEC,alMundo(reflect(-V,normalize(normal+B_*.30))),lo).rgb*.12+textureLod(tEC,alMundo(reflect(-V,normalize(normal-B_*.30))),lo).rgb*.12;
  S+=textureLod(tEC,alMundo(reflect(-V,normalize(normal+B_*.13))),lo).rgb*.23+textureLod(tEC,alMundo(reflect(-V,normalize(normal-B_*.13))),lo).rgb*.23;S=S*.60+textureLod(tEC,Rv,lo).rgb*.12;S+=textureLod(tEC,alMundo(reflect(-V,normalize(normal+T_*.26))),lo).rgb*.32+textureLod(tEC,alMundo(reflect(-V,normalize(normal-T_*.16))),lo).rgb*.14;radiance=mix(S*envMapIntensity,wA*1.10,.24)*1.12;radiance/=1.+.30*max(radiance.r,max(radiance.g,radiance.b));}else radiance=vec3(.47,.50,.53);
 `,
 after:'if(!isOrthographic&&Rv.y<0.)radiance=mix(mix(radiance,vec3(dot(radiance,vec3(.25,.55,.20))),.34),wA*so*uRoom,.20*smoothstep(0.,-.12,Rv.y));'});
// Lo que tiene debajo, visto en el metal o en el barniz: un rectángulo claro. uCa: centro (x, z) y dirección larga (coseno, seno), en la sala; uCh: su altura, medio largo y medio ancho (m), y cuánto se ve; uCc: su color
const YTC=.0590,LSU=(E0V[1]/Math.PI*.80).toFixed(4),tapaR=`if(!isOrthographic&&Rv.y<-.01&&uCh.w>0.&&vWP.y>uCh.x-.0002){float t=(vWP.y-uCh.x)/-Rv.y;vec2 e=vWP.xz+Rv.xz*t-uCa.xy,z=abs(vec2(e.x*uCa.z-e.y*uCa.w,e.x*uCa.w+e.y*uCa.z));float bl=.0016+t*r*.55,k=(1.-smoothstep(uCh.y-bl,uCh.y+bl,z.x))*(1.-smoothstep(uCh.z-bl,uCh.z+bl,z.y))*uCh.w;radiance=mix(radiance,uCc*(${LSU}*mix(so,1.,.4)*uRoom*(1.-.45*exp(-t*150.))),k);}`,
 debajo=(h,l,a,c)=>({uCa:{value:new THREE.Vector4(9,9,1,0)},uCh:{value:new THREE.Vector4(h,l,a,1)},uCc:{value:lin(c)}}),
 enCaja=(o,u)=>!CORTO?o:Object.assign({},o,{head:(o.head||'')+'uniform vec4 uCa,uCh;uniform vec3 uCc;\n',uniforms:Object.assign({},o.uniforms,u),after:(o.after||'')+tapaR});
/* ----- el tablero: laminado de laboratorio ----- */
// Azul liso de lejos; de cerca, un moteado muy fino en dos tonos y la piel apenas granulada. Lo que un paño deja al pasar solo se nota en el brillo. pie: el trozo de mesa en el que está el montaje, con la luz calculada más fina (BAKE.plano)
const TME=HQ?horno(1024,1024,`vec4 pinta(vec2 g){vec2 m=g*.25,i=floor(g);
 // el moteado sale de emborronar un ruido punto a punto: con ruidos en cuadrícula salían rayas al alejarse
 float a=0.,b=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 o=vec2(x,y),k=i+o;float d=dot(o,o);vec4 u=az(k+floor(k/256.)*vec2(83.,29.));a+=(u.r-.5)*exp(-d*.75);b+=(u.b-.5)*exp(-d*.22);}
 a*=2.4;b*=1.35;float t=.5-.24*smoothstep(.75,1.5,a*.7+b*.7)+.20*smoothstep(.85,1.6,b*.8-a*.6)+.05*a;
 return vec4(clamp(t,0.,1.),clamp(.5+.16*b+.08*a,0.,1.),.5+.22*(fb(vec3(m*.021,5.))-.5)*2.,1.);}`,{},THREE.MirroredRepeatWrapping,2):null; // con dos muestras de refilón basta: de lejos el moteado no se ve, y con más la mesa, que es media pantalla, costaba medio milisegundo
// REB: piezas de costados rectos que devuelven a la mesa la luz que les llega, de su color (rebote(): se suma una vez, al acabar de calcular la luz de ese trozo de mesa): a[i], centro (x, z) y dirección larga (coseno, seno); b[i], medio largo, medio ancho y alto; c[i], color. CTO: lo que se apoya en la mesa y se puede mover, como cápsulas (dos extremos con su radio, en la sala): su sombra de contacto, que con la luz de lo que se mueve sale borrosa. uCl: el calibre, tumbado: sitio, giro, abertura (mm) y si está en la mesa
const NRB=4,NCT=2,REB={a:Array.from({length:NRB},()=>new THREE.Vector4(9,9,1,0)),b:Array.from({length:NRB},()=>V3(.01,.01,.01)),c:Array.from({length:NRB},()=>V3())},CTO={a:Array.from({length:NCT},()=>new THREE.Vector4(9,9,9,0)),b:Array.from({length:NCT},()=>new THREE.Vector4(9,9,9,0))},uCl={value:new THREE.Vector4(9,9,0,0)},uCs={value:new THREE.Vector2(0,0)};
// luz que llega a una pared según hacia dónde mire: izquierda, derecha, delante y detrás
const LUP=[[-1,0],[1,0],[0,1],[0,-1]].map(([x,z])=>BAKE.D.reduce((s,q)=>s+Math.max(0,q.d.x*x+q.d.z*z)*(.2126*q.c[0]+.7152*q.c[1]+.0722*q.c[2]),0));
const rebote=()=>({u:{uRa:{value:REB.a},uRb:{value:REB.b},uRc:{value:REB.c}},src:`uniform vec4 uRa[${NRB}];uniform vec3 uRb[${NRB}],uRc[${NRB}];vec3 suma(vec3 q3){vec3 E=vec3(0.);
 for(int i=0;i<${NRB};i++){vec2 g=q3.xz-uRa[i].xy,z=vec2(g.x*uRa[i].z-g.y*uRa[i].w,g.x*uRa[i].w+g.y*uRa[i].z),q=max(abs(z)-uRb[i].xy,0.);float d2=dot(q,q);if(d2<.0324){float d=sqrt(d2);vec2 n=d>1e-5?q*sign(z)/d:vec2(0.);n=vec2(n.x*uRa[i].z+n.y*uRa[i].w,-n.x*uRa[i].w+n.y*uRa[i].z);vec2 a=max(n,0.),b=max(-n,0.);a*=a;b*=b;E+=uRc[i]*((.5-.5*d/sqrt(d2+uRb[i].z*uRb[i].z))*(d/(d+.22*uRb[i].z))*1.15*smoothstep(.18,.10,d)*(b.x*${LUP[0].toFixed(3)}+a.x*${LUP[1].toFixed(3)}+a.y*${LUP[2].toFixed(3)}+b.y*${LUP[3].toFixed(3)}));}}
 return E;}`});
// la orilla del tablero, que se dibuja aparte, cuelga de la escena y no de la mesa
const tableroR=(pie,o={})=>SC.traverse(q=>{const c=q.isMesh&&q.material.userData&&q.material.userData.o;if(!c||c.plane!=='t'||c.real||!TME)return;c.real=1;hazTablero(q.material,c,pie,o)});
const hazTablero=(m,c,pie,o)=>{Object.assign(c.uniforms,{tMe:{value:TME},tDe:pie.u,uDe:{value:new THREE.Vector4(pie.o[0],pie.o[2],1/pie.la,1/pie.lb)},uKa:{value:CTO.a},uKb:{value:CTO.b},uCl,uCs});Object.assign(m.userData.u,c.uniforms);c.head+=`uniform sampler2D tMe,tDe;uniform vec4 uDe,uKa[${NCT}],uKb[${NCT}],uCl;uniform vec2 uCs;
float rq(vec2 p,vec2 c,vec2 h){vec2 q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float cq(vec2 p,vec2 a,vec2 b,float r,float s){vec2 e=b-a;float t=clamp(dot(p-a,e)/dot(e,e),0.,1.);return length(p-a-e*t)-mix(r,s,t);}
`;
 const i=c.frag.indexOf('}'),j=c.frag.indexOf('clamp(roughnessFactor+l.b,.24,.8);}');if(j<0){console.warn('tableroR: el tablero ha cambiado');return}
 c.after=(c.after||'').replace(/radiance\*=([\d.]+);/,(t,v)=>MATE+'radiance*='+(v*(o.br??1)).toFixed(4)+';');
 c.frag=`{vec2 p=vWP.xz;float w=max(fwidth(p.x)+fwidth(p.y),1e-6)*.5;vec2 u=(p-uDe.xy)*uDe.zw,e=min(u,1.-u);float k=smoothstep(0.,.07,min(e.x,e.y));if(k>0.)IR=mix(IR,max(textureLod(tDe,u,0.),vec4(0.)),k);
 {float ao=1.;vec2 k0=p-(uKa[0].xz+uKb[1].xz)*.5,k1=uKa[0].xz-uKb[1].xz;if(dot(k0,k0)<.25*dot(k1,k1)+.0126)for(int i=0;i<${NCT};i++){vec2 e=uKb[i].xz-uKa[i].xz;float t=clamp(dot(p-uKa[i].xz,e)/max(dot(e,e),1e-9),0.,1.);vec4 c=mix(uKa[i],uKb[i],t);vec2 d=p-c.xz;ao*=1.-min(.97,.78*c.y*c.w/(dot(d,d)+c.y*c.y))*smoothstep(3.4,1.4,length(d)/max(c.w,1e-5));}
 vec2 g=p-uCl.xy;if(uCs.y>0.&&dot(g,g)<.05){vec2 z=vec2(g.x*uCl.z-g.y*uCl.w,-g.x*uCl.w-g.y*uCl.z)*1000.;float s=uCs.x,d=min(min(rq(z,vec2(79.5,7.5),vec2(92.5,7.5)),rq(z,vec2(s+19.2,5.7),vec2(20.8,13.6))),min(cq(z,vec2(-8.,-3.),vec2(-1.6,-38.2),4.6,1.5),cq(z,vec2(s+8.,-10.),vec2(s+1.6,-38.2),4.6,1.5)));d=max(d,0.);ao*=1.-uCs.y*(.5-.5*d/sqrt(d*d+9.))*.85;}
 IR*=ao;}
 vec3 T=texture2D(tMe,p*3.90625).rgb;diffuseColor.rgb*=1.+(T.r-.5)*${(o.mo??.42).toFixed(3)};roughnessFactor=clamp(roughnessFactor+(T.b-.5)*${(o.pa??.13).toFixed(3)}+(T.r-.5)*.10,.22,.8);
 float f=clamp((.00055/w-.6)/1.5,0.,1.);if(f>0.)normal=bumpN(normal,-vViewPosition,T.g*.000055*f);}`+c.frag.slice(j+'clamp(roughnessFactor+l.b,.24,.8);}'.length)};
// Las sombras de lo alto y fino (un diapasón, una regla) caían en la mesa como un abanico de rayas: cada dirección de la luz repetía el mismo dibujo de muestras en todos los puntos. Con el dibujo girado en cada punto, y alguna muestra más, se funden
const GIRP='float gir(){return 6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}\n',sombraFina=(n=13)=>{for(const [m]of BAKE.programas()){const f=m&&m.fragmentShader;
 // lo mismo con las piezas que se pueden mover (el mazo, la pesa, el calibre)
 if(f&&f.includes('uPo+uPa*a.x+uPb*a.y')&&!f.includes('gir(')){m.fragmentShader=f.replace('vec2 vd(int i,float n,float f){float a=float(i)*2.39996+f;',GIRP+'vec2 vd(int i,float n,float f){float a=float(i)*2.39996+f+gir();');m.needsUpdate=true;continue}
 if(!f||!f.includes('lit(uPo+uPa*vU.x+uPb*vU.y,uPn)')||f.includes('gir('))continue;m.fragmentShader=f.replace('vec2 vd(int i,float n){float a=float(i)*2.39996+uPh;',GIRP+'vec2 vd(int i,float n){float a=float(i)*2.39996+uPh+gir();').replace('for(int i=0;i<9;i++){vec2 o=vd(i,9.)*r;','for(int i=0;i<'+n+';i++){vec2 o=vd(i,'+n+'.)*r;').replace('return A/9.;','return A/'+n+'.;');m.needsUpdate=true}};
/* ----- un taco de madera maciza ----- */
// c: su centro, en las coordenadas de la pieza; t: largo (x), alto (y) y fondo (z), en metros. La fibra va a lo largo. En la imagen, de abajo arriba: la cara de delante, la de arriba y las testas
const taco=(id,c,t,o={})=>{if(!HQ)return mat(o.hex,.45,0,{id});const [L,H,D]=t.map(v=>v*1000),K=COARSE?4:6,W=Math.round(L*K),T_=H+D+H+4,V=Math.round(T_*K),col=lin(o.hex).toArray().map(x=>x.toFixed(4)).join(','),tx=horno(W,V,`vec4 pinta(vec2 g){float px=1./${K}.;vec2 m=g*px;vec3 p;bool e=false;if(m.y<${(H+.7).toFixed(2)})p=vec3(m.x,m.y,${D.toFixed(2)});else if(m.y<${(H+D+2).toFixed(2)})p=vec3(m.x,${H.toFixed(2)},${(H+D+1.4).toFixed(2)}-m.y);else{e=true;p=vec3(0.,m.y-${(H+D+2.7).toFixed(2)},m.x);}
 vec3 a=anillos(p,vec2(${(o.med||[-34,58]).join('.,')}.),${(o.an||2.8).toFixed(2)},px);float f=fibras(p),po=poros(vec2(p.x,p.y+p.z),${(o.po??.42).toFixed(2)},vec2(3.1,.46)),m2=fb(vec3(p.x*.014,p.yz*.07));
 float d=${(o.ka??.20).toFixed(3)}*a.x*(.5+.9*a.y)+${(o.kf??.24).toFixed(3)}*(f-.5)+.20*(m2-.5)+${(o.kp??.22).toFixed(3)}*po;if(e)d=.18+.30*a.x+.30*(vn(p.yzx*2.2)-.5);return vec4(sqrt(vec3(${col})*exp(-d*vec3(.75,1.10,1.55))),clamp(.6-.4*po-.2*(1.-f),0.,1.));}`);
 return mat('#ffffff',o.ro??.36,0,{id,dust:.012,uniforms:{tTa:{value:tx}},head:'uniform sampler2D tTa;\n',frag:`{vec3 q=(vOP-vec3(${c.map(v=>v.toFixed(5)).join(',')}))*1000.+vec3(${(L/2).toFixed(2)},${(H/2).toFixed(2)},${(D/2).toFixed(2)}),a=abs(vON),dx=dFdx(q),dy=dFdy(q);const vec2 k=vec2(${(1/L).toFixed(7)},${(1/T_).toFixed(7)});vec2 m,x,y;
 if(a.y>.6){m=vec2(q.x,${(H+D+1.4).toFixed(2)}-q.z);x=vec2(dx.x,-dx.z);y=vec2(dy.x,-dy.z);}else if(a.z>.6){m=q.xy;x=dx.xy;y=dy.xy;}else{m=vec2(q.z,q.y+${(H+D+2.7).toFixed(2)});x=vec2(dx.z,dx.y);y=vec2(dy.z,dy.y);}
 vec4 T=textureGrad(tTa,m*k,x*k,y*k);diffuseColor.rgb=T.rgb*T.rgb;roughnessFactor=clamp(roughnessFactor+(.55-T.a)*.25+(tz(6.,0.).g-.5)*.10,.15,.9);float w=gW*1000.;if(w<.62)normal=bumpN(normal,-vViewPosition,T.a*.000035*smoothstep(.62,.25,w));}`})};
