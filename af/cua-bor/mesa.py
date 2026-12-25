# mesa.py entrada salida : pone en la página del borrador la mesa de madera clara, la pared de baldosa y la sala de las demás prácticas (véase LEEME.md)
import re,sys
A=__file__.rsplit('/',1)[0]+'/' if '/' in __file__ else './';C=A+'../';ent,sal=sys.argv[1:3];s=open(ent).read()
def E(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
env=open(C+'motor/env.js').read();img=re.search(r'"img":\s*"(data:image/webp;base64,[^"]+)"',env).group(1)
# 1. lo que devuelve la mesa a las piezas
E("fl:[.69,.60,.46],pl:[.085,.083,.078]}; // techo, paredes, mesa de madera y placa óptica","fl:[.91,.75,.57],pl:[.085,.083,.078]}; // techo, paredes, mesa de madera clara y placa óptica")
# el acero del calibre y de la regla, algo más oscuro: sobre la mesa blanca casi no se veían
E("mat(k>.95?'#c9cdd0':'#b4b8bb',.32,.88","mat(k>.95?'#8f9498':'#7f8488',.36,.80")
E("mat('#cfd2d4',.36,.70,{scr:.35,cloud:.25,id:'rl'","mat('#a7abae',.40,.60,{scr:.35,cloud:.25,id:'rl'")
# las dos pantallas, con el canto marcado: si no, se confunden con la pared blanca
E("const PATE=`if(vON.z>.7){","const PATE=`if(!isOrthographic&&abs(vON.z)>.7){vec2 e=75.-abs(vOP.xy*1000.),w=max(fwidth(e),vec2(1e-4)),l=clamp((max(vec2(.7),w*1.1)-e)/w+.5,0.,1.);gl_FragColor.rgb*=1.-.30*max(l.x,l.y)*(1.-uDm);}if(vON.z>.7){")
E(" if(ex<0)Z.push({sx:-sx,sy,ex:.03,ey:Math.max(.03,ey)})}; // un grupo de botones que pasa del centro (en el móvil) reserva toda su franja: nada del montaje queda bajo él"," if(ex<(PM()?0:-.16))Z.push({sx:-sx,sy,ex:.03,ey:Math.max(.03,ey)})}; // un grupo de botones que pasa del centro (en el móvil) reserva toda su franja: nada del montaje queda bajo él; en el ordenador, solo si pasa bastante")
E("add([...document.querySelectorAll('.ctls .ctl:first-child>*:not([hidden])')]);add([...document.querySelectorAll('.ctls .ctl:last-child>*')]);if(!PM())","{const a=[...document.querySelectorAll('.ctls .ctl:first-child>*:not([hidden])')],b=[...document.querySelectorAll('.ctls .ctl:last-child>*')];if(PM()){add(a);add(b)}else add(a.concat(b))}if(!PM())") # en el ordenador, todos los botones van seguidos, arriba a la izquierda
# 2. la mesa
i=s.index("/* ================= la mesa del laboratorio ================= */");j=s.index("/* ================= montaje, estado y sesión ================= */");b=s[i:j]
g0=b.index(" const g=new THREE.PlaneGeometry(W,D)");g1=b.index("/* ================= el laboratorio que se ve detrás")
mot=open(C+'common/cua_motor.js').read();mad=re.search(r'const CUMAD=MESA\.mad\?`(.*?)`:`',mot,re.S).group(1);mad=mad[:mad.index('vec4 cuFib(')];assert mad.count('textureGrad(tN,p*k+o,a*k,b*k)')==1
mesa="""/* ================= la mesa del laboratorio ================= */
// Tablero de madera clara, de canto negro, con el mismo dibujo que en las demás prácticas (af/common/cua_motor.js): recoge la luz y las sombras calculadas; debajo, el mueble. Ni da sombra ni cuenta para encuadrar.
const CUOSC='vec3 cuOsc(vec3 c,float u,float k){float q=smoothstep(.15,1.,u);return mix(vec3(dot(c,vec3(.2126,.7152,.0722)))*vec3(.95,1.,1.06),c,.2+.8*q)*(u*mix(k,1.,q));}\\n'; // con la luz apagada, la mesa y la pared se quedan en un gris oscuro sin color: si no, siendo tan grandes, compiten con el haz
{const X0=-.56,X1=1.06,Z0=-.43,Z1=.60,W=X1-X0,D=Z1-Z0,cx=(X0+X1)/2,cz=(Z0+Z1)/2,T=.030,LAMI='#a28355';
 const LAMG=`"""+mad+"""vec4 lami(vec2 p){return cuMad(p,dFdx(p),dFdy(p));}
`.replace(...(R3.capabilities.isWebGL2?['','']:['textureGrad(tN,p*k+o,a*k,b*k)','texture2D(tN,p*k+o)']));
 const tab=mat(LAMI,.50,0,{plane:'t',nocast:true,envMapIntensity:.45,id:'tablero',head:LAMG,frag:'{vec4 w=lami(vWP.xz);diffuseColor.rgb*=w.rgb*mix(vec3(0.889,1.286,2.906),vec3(1.),smoothstep(.15,1.,uRoom));roughnessFactor=clamp(roughnessFactor+w.a,.28,.8);}'}),
  can=mat('#212225',.50,0,{nocast:true,id:'canto',frag:'{vec4 e=vec4('+[X0+.006,Z0+.006,X1-.006,Z1-.006].map(v=>v.toFixed(4)).join(',')+');vec3 k=cameraPosition;vec2 n=vWP.xz-clamp(vWP.xz,e.xy,e.zw);if(!isOrthographic&&k.y>0.&&dot(n,k.xz-vWP.xz)<0.)discard;vec4 a=texture2D(tN,vec2(vOP.x+vOP.z,vOP.y)*9.);diffuseColor.rgb=mix(vec3('+lin(LAMI).toArray().map(v=>v.toFixed(4)).join(',')+'),diffuseColor.rgb*(.94+.12*a.g),smoothstep(.0009,.0017,-vOP.y));roughnessFactor*=.85+.4*a.r;}'}),
"""
k=b.index("  mue=mat(");resto=b[k:g1]
def R1(a,b):
    global resto
    assert resto.count(a)==1,(resto.count(a),a[:80]);resto=resto.replace(a,b)
R1("mue=mat('#dcdedd'","mue=mat('#b3aa9c'")
R1("const g=new THREE.PlaneGeometry(W,D).rotateX(-Math.PI/2).translate(cx,0,cz);g.setAttribute('vid',new THREE.BufferAttribute(new Float32Array(4),1));","""const g=new THREE.BufferGeometry(),P=[cx,0,cz],I=[];[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,b],i)=>{for(let j=0;j<=6;j++){const u=(i+j/6)*Math.PI/2;P.push(cx+a*(W/2-.006)+.0062*Math.cos(u),0,cz+b*(D/2-.006)+.0062*Math.sin(u))}});const nv=P.length/3;for(let i=0;i<nv-1;i++)I.push(0,1+(i+1)%(nv-1),1+i);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(P.flatMap((v,i)=>i%3?[]:[(v-X0)/W,1-(P[i+2]-Z0)/D]),2));g.setIndex(I);g.setAttribute('vid',new THREE.BufferAttribute(new Float32Array(nv),1));""")
R1("[[-.0012,0],[.0004,0],[.0022,-.0016],[.0022,-T+.0016],[.0004,-T],[-.030,-T],[-.030,-T+.002],[-.0012,-T+.002]]","[[-.0012,-T+.002],[-.030,-T+.002],[-.030,-T],[.0004,-T],[.0022,-T+.0016],[.0022,-.0016],[.0004,-.0001],[-.0012,-.0001]]")
mesa+=resto
sala="""/* ================= el laboratorio que se ve alrededor ================= */
// La misma sala que en las demás prácticas: paredes blancas y ventanas a la izquierda, calculada con un trazador de caminos propio (af/motor/env.js). La imagen lleva la luz en escala logarítmica; aquí se pasa a tono de pantalla con la curva de las demás. Se pinta por detrás de todo, corregida según dónde está la cámara dentro de la sala; uK: luz de la sala.
const CUTG='vec3 cuT(vec3 c){float l=dot(c,vec3(.2126,.7152,.0722)),M=max(c.r,max(c.g,c.b))+1e-5;c=max(mix(vec3(l),c,1.10-smoothstep(.5,1.,1.-min(c.r,min(c.g,c.b))/M)*(.36-.14*l/M))-.00787,0.);return min(c*(c*3.17066+.77363)/(c*(c*3.16581+.97226)+.28478),1.);}\\n';
const CUSA={a:[-2.1,-.90,-.540],b:[4.4,2.75,6.6],c:[0,.18,0]};
const SALA=(()=>{const v3=a=>'vec3('+a.map(v=>v.toFixed(4)).join(',')+')',u={tF:{value:null},uK:{value:1}},m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,toneMapped:false,
 vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}',
 fragmentShader:'varying vec3 vD;uniform sampler2D tF;uniform float uK;const vec3 A='+v3(CUSA.a)+',B='+v3(CUSA.b)+';void main(){vec3 d=normalize(vD),o=cameraPosition;if(o.z>A.z){vec3 t=(mix(A,B,step(0.,d))-o)/(d+vec3(equal(d,vec3(0.)))*1e-6);d=normalize(o+d*max(min(t.x,min(t.y,t.z)),0.)-'+v3(CUSA.c)+');}gl_FragColor=vec4(texture2D(tF,vec2(fract(.5+atan(d.x,d.z)*.15915494),.5+asin(clamp(d.y,-1.,1.))*.31830989)).rgb*uK*vec3(.975,.955,.925),1.);}'}));
 m.frustumCulled=false;m.renderOrder=60;m.visible=false;m.userData.noFit=true;SC.add(m);
 const f=new Image();f.onload=()=>{const w=f.width,h=f.height,c=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;x.drawImage(f,0,0);const I=x.getImageData(0,0,w,h),p=I.data,l=Math.log1p(40*16.326),L=Float32Array.from({length:256},(_,i)=>(Math.exp(i/255*l)-1)/40);
  for(let i=0;i<p.length;i+=4){let q=[L[p[i]],L[p[i+1]],L[p[i+2]]],y=.2126*q[0]+.7152*q[1]+.0722*q[2],M=Math.max(...q)+1e-5,z=Math.min(1,Math.max(0,(.5-Math.min(...q)/M)/.5)),k=1.10-z*z*(3-2*z)*(.36-.14*y/M);for(let j=0;j<3;j++){const v=Math.max(0,y+(q[j]-y)*k-.00787);p[i+j]=255*Math.min(1,v*(v*3.17066+.77363)/(v*(v*3.16581+.97226)+.28478))}p[i+3]=255}x.putImageData(I,0,0);
  const g=document.createElement('canvas'),y=g.getContext('2d');g.width=4*w;g.height=4*h;y.imageSmoothingEnabled=true;y.imageSmoothingQuality='high';y.drawImage(c,0,0,g.width,g.height);const t=new THREE.CanvasTexture(g);t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;t.wrapS=THREE.RepeatWrapping;u.tF.value=t;m.visible=true;MKEY='';invalidate()};f.src='"""+img+"""';return u})();

/* ================= la pared de baldosa blanca ================= */
// La de las demás prácticas (af/common/cua_pared.js): baldosa de 20 cm con junta de 2,2 mm y una toma doble de corriente. Es un solo plano con una malla más fina junto a la mesa: la luz y la sombra del montaje se calculan en sus puntos, y su dibujo se hace por punto. Ni da sombra ni cuenta para encuadrar; desde detrás y en las vistas sin perspectiva no se dibuja.
{const P={x:-.08,y:.162,t:[[1.42,.262]]},z=-.525,X0=CUSA.a[0],X1=CUSA.b[0],Y0=CUSA.a[1],Y1=CUSA.b[1],TX0=-.56,TX1=1.06,f=v=>v.toFixed(4),v3=a=>'vec3('+a.map(f).join(',')+')',B=new Body(SC),EXP=1.16,
 pasos=(A,a,b,Z,p)=>{const L=[];for(let v=a,q=p;v>A+.02;){q*=1.6;v=Math.max(A,v-q);L.unshift(v)}const n=Math.round((b-a)/p);for(let i=0;i<=n;i++)L.push(a+(b-a)*i/n);for(let v=b,q=p;v<Z-.02;){q*=1.6;v=Math.min(Z,v+q);L.push(v)}return L},
 xs=pasos(X0,TX0-.25,TX1+.25,X1,.045),ys=pasos(Y0,-.16,.80,Y1,.045),nx=xs.length,ny=ys.length,V=[],N=[],I=[];
 for(const y of ys)for(const x of xs){V.push(x,y,z);N.push(0,0,1)}for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I.push(a,a+1,a+nx,a+1,a+nx+1,a+nx)}
 const COL='#eaebdf',OSC='diffuseColor.rgb*=mix(.38,1.,smoothstep(.15,1.,uRoom));',pa=mat(COL,.6,0,{nocast:true,id:'baldosa'}),C=P.t.flatMap(([x,y])=>[-1,1].map(s=>'vec2('+f(x+s*.0405)+','+f(y)+')')),
 to=mat('#f3f2ed',.34,0,{nocast:true,id:'toma',frag:OSC+C.map(c=>`if(vON.z>.5){vec2 q=vWP.xy-${c};if(dot(q,q)<.0198*.0198){vec3 v=normalize(vWP-cameraPosition);const float R=.0198,H=.0165;float t=H/max(-v.z,.04),a=max(dot(v.xy,v.xy),1e-6),b=dot(q,v.xy),w=max(fwidth(q.x)+fwidth(q.y),1e-6)*.7+.00005;vec2 p=q+v.xy*t;vec3 g;
if(dot(p,p)<R*R){float r=length(p),h=min(length(p-vec2(.0095,0.)),length(p+vec2(.0095,0.)));g=vec3(mix(1.,.05,smoothstep(.0027+w,.0027-w,h)),.62*(1.-.45*smoothstep(R*.55,R,r))*(.86-.14*p.y/R),0.);}
else{t=(-b+sqrt(max(b*b-a*(dot(q,q)-R*R),0.)))/a;p=q+v.xy*t;float e=-v.z*t/H;g=vec3(1.,mix(.92,.42,e)*(.80-.36*p.y/R),smoothstep(.0028+w,.0028-w,abs(p.x))*smoothstep(.22,.30,e));}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.54,.50),g.z)*g.x*g.y;metalnessFactor=.8*g.z;roughnessFactor=mix(.7,.3,g.z);}}`).join('\\n')});
 B.add(geo(V,N,I),pa);
 const BT=new Body(SC),uTo={value:new THREE.Vector2(99,99)};let sit=false,fV=null;for(const [x,y] of P.t)for(const s of[-1,1]){const m=MX(x+s*.0405,y,z);BT.add(rbox(.0800,.0800,.0085,.0024,.02,3),to,mul(m,MX(0,0,.0042))).add(ring(.0200,.0232,0,.0026,.0006,48),to,mul(m,MX(0,0,.0084,Math.PI/2))).add(cyl(.0201,-.0040,.0004,.0001,40),to,mul(m,MX(0,0,.0084,Math.PI/2)))}
 B.done();BT.done();
 const LZ='ivec2 lz(int i){return ivec2(i%'+VTW+',i/'+VTW+');}\\n',mt=new THREE.ShaderMaterial({toneMapped:false,uniforms:{tVA:uL.tVA,tVB:uL.tVB,uMx:uL.uMx,uNm:uL.uNm,uRoom:uL.uRoom,uTo},
  vertexShader:HQ?'attribute float vid;uniform sampler2D tVA,tVB;uniform float uMx,uNm;varying vec3 vP,vE;\\n'+LZ+'void main(){vP=position;int i=int(vid+.5);vec4 I=texelFetch(tVA,lz(i),0)*uNm;if(uMx>0.)I=mix(I,texelFetch(tVB,lz(i),0),uMx);vE=max(I.rgb,0.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}':'varying vec3 vP,vE;void main(){vP=position;vE=vec3(5.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  extensions:{derivatives:true},fragmentShader:'varying vec3 vP,vE;uniform float uRoom;uniform vec2 uTo;\\n'+CUTG+CUOSC+`void main(){vec2 w=max(fwidth(vP.xy),vec2(1e-5)),g=(vP.xy-vec2(${f(P.x)},${f(P.y)}))*5.,c=floor(g),q=g-c,e=min(q,1.-q)*.2,j=clamp((vec2(.0011)-e)/w+.5,0.,1.)*min(vec2(1.),vec2(.0022)/w+.10),r=clamp(1.-e*222.,0.,1.);float k=0.;
vec3 h=fract(vec3(dot(c,vec2(.7548777,.5698403)),dot(c,vec2(.3819660,.8191725)),dot(c,vec2(.6180340,.2451223)))*vec3(1.,1.7,2.3)+c.x*c.y*.137),A=${v3(lin(COL).toArray().map(v=>v*.31831*EXP))}*(.965+.07*h.z)*(1.-.34*max(j.x,j.y))*(1.+dot(sign(q-.5)*r*r,vec2(-.05,.09))*clamp(.003/max(w.x,w.y),0.,1.)),E=vE;
if(vP.y<0.){vec2 q=clamp(vec2(vP.x-(${f(TX0)}),${f(TX1)}-vP.x)*6.25+.625,0.,1.);E*=1.-q.x*q.y*(1.-smoothstep(-.20,.015,vP.y))*.75;}
{vec2 c=max(abs(vP.xy-uTo+vec2(0.,.003))-vec2(.0800,.0390),0.);if(max(c.x,c.y)<.025)k=exp(-length(c)*182.)*.42;}
gl_FragColor=vec4(cuT(cuOsc(E*A*(1.-k),uRoom,0.327)),1.);}`});
 const ve=c=>!c.isOrthographicCamera&&c.position.z>z+.004;for(const G of[B.g,BT.g])G.traverse(q=>{q.userData.noFit=true;if(!q.isMesh)return;q.renderOrder=q.material===pa?56:55;if(q.material===pa)q.material=mt;q.raycast=()=>{};const g=q.geometry;q.onBeforeRender=(r,s,c)=>g.setDrawRange(0,ve(c)&&(G===B.g||sit)?Infinity:0)});
 // la toma, solo si con la vista de partida se ve entera, ni cortada por el borde ni debajo de un botón o un recuadro, o queda fuera de ella (como en af/common/cua_pared.js)
 const entera=(v,[x,y],o,c)=>{const b=box.getBoundingClientRect(),C=new THREE.PerspectiveCamera(CAM.fov,b.width/b.height,.01,20),e=Math.cos(v.el)*v.dist;let l=1e9,r=-1e9,t=1e9,d=-1e9;C.position.set(v.tg.x+e*Math.sin(v.az),v.tg.y+v.dist*Math.sin(v.el),v.tg.z+e*Math.cos(v.az));C.lookAt(v.tg);C.updateMatrixWorld();
  for(const i of[-.0805,.0805])for(const j of[-.0400,.0400]){const p=V3(x+i,y+j,z+.0085).project(C),X=b.left+(p.x+1)/2*b.width,Y=b.top+(1-p.y)/2*b.height;l=Math.min(l,X);r=Math.max(r,X);t=Math.min(t,Y);d=Math.max(d,Y)}
  return r<b.left||l>b.right||d<b.top||t>b.bottom?2:l>=b.left+c&&r<=b.right-c&&t>=b.top+c&&d<=b.bottom-c&&!o.some(q=>q.left<r+c&&q.right>l-c&&q.top<d+c&&q.bottom>t-c)?1:0},
  sitia=v=>{const o=[...document.querySelectorAll('.ctls .ctl>*,.pin'),mcBox].filter(q=>q&&q.offsetParent).map(q=>q.getBoundingClientRect()),n=!!P.t[0]&&entera(v,P.t[0],o,sit?1:7)>0;if(n===sit)return;sit=n;uTo.value.set(...(n?P.t[0]:[99,99]));invalidate()};
 camReset=(f=>()=>{if(fitV0!==fV){const q=fitV0;fitV0=fV=()=>{const v=q();sitia(v);return v}}f()})(camReset)}

"""
s=s[:i]+mesa+sala+s[j:]
open(sal,'w').write(s);print(len(s))
