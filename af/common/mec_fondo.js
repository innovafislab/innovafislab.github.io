/* ================= el laboratorio que se ve detrás (prácticas de Mecánica Clásica) ================= */
// Un aula de laboratorio luminosa, en una mañana despejada, desenfocada como la vería una cámara que enfoca el montaje: paredes crema, ventanales a la izquierda, mesas azul claro con aparatos, armarios y taburetes. No es una foto: se traza una sola vez, al abrir, con un rayo por cada punto del objetivo, y se guarda en una textura pequeña.
const SALA=(()=>{const r=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(4711),B=[],Q=v=>v.map(x=>x.toFixed(3)).join(','),
 caja=(x,y,z,w,h,d,c,k=0)=>B.push([[x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],lin(c).toArray(),k]); // y: altura sobre el suelo; k: 1, mesa; 2, brilla; 3, armario
 // mesas: en filas, como la del montaje
 for(const [x,z,w] of[[-1.7,-2.9,2.0],[1.5,-3.1,2.4],[4.6,-2.6,2.0],[4.4,.2,2.0],[-1.2,3.0,2.4],[2.2,3.1,2.4]]){caja(x,.08,z,w,.80,.74,'#efece4',3);caja(x,.88,z,w+.06,.036,.80,'#9fb8d8',1);
  let u=-w/2+.18;while(u<w/2-.15){const g=.10+.24*r(),h=.07+.30*r()*r(),q=['#2b2e33','#d9dcde','#c9cfd4','#5a86bd','#c0574c','#33363b','#e8e4d8','#6fa58a','#dcb965','#8d959b'][Math.floor(r()*10)];caja(x+u+g/2,.916,z+(r()-.5)*.30,g,h,.12+.16*r(),q,r()<.3?2:0);u+=g+.05+.22*r()}
  for(let i=0;i<3;i++){const a=x-w/2+.35+i*(w-.6)/2+(r()-.5)*.2;caja(a,.46,z+.72*(z<0?1:-1),.30,.04,.30,['#2d2f33','#b98a55','#2d2f33'][i%3]);for(const [p,q] of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]])caja(a+p,0,z+.72*(z<0?1:-1)+q,.022,.46,.022,'#9aa0a5')}}
 // armarios de la pared del fondo y de la derecha
 for(const [x,w,c] of[[-3.2,1.0,'#f1eee6'],[-2.1,1.0,'#f1eee6'],[3.9,1.1,'#d8c3a0'],[5.1,1.1,'#d8c3a0']])caja(x,0,-5.22,w,2.05,.44,c,3);for(const z of[-3.9,-2.7,1.7])caja(6.24,0,z,.44,1.95,1.0,'#f1eee6',3);
 const N=B.length,arr=(t,n,f)=>t+' '+n+'['+N+']='+t+'['+N+']('+B.map(f).join(',')+');';
 return `const int NB=${N};
${arr('vec3','bA',b=>'vec3('+Q(b[0])+')')}
${arr('vec3','bB',b=>'vec3('+Q(b[1])+')')}
${arr('vec4','bC',b=>'vec4('+Q(b[2])+','+b[3]+'.)')}
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float rc(vec2 p,vec2 a,vec2 b){vec2 s=step(a,p)*step(p,b);return s.x*s.y;}
// lo que se ve desde la altura de los ojos (1,45 m) en la dirección d, en luz
vec3 sala(vec3 d){vec3 o=vec3(0.,1.45,.9),i=1./(d+vec3(1e-6)),n=vec3(0.),c;vec3 lo=vec3(-4.,0.,-5.5),hi=vec3(6.5,3.1,4.4),t3=(mix(lo,hi,step(0.,d))-o)*i;float t=min(t3.x,min(t3.y,t3.z));int q=-1;
 for(int k=0;k<NB;k++){vec3 a=(bA[k]-o)*i,b=(bB[k]-o)*i,m=min(a,b),M=max(a,b);float e=max(m.x,max(m.y,m.z)),s=min(M.x,min(M.y,M.z));if(e<s&&e>0.&&e<t){t=e;q=k;n=-sign(d)*vec3(step(m.y,m.x)*step(m.z,m.x),step(m.x,m.y)*step(m.z,m.y),step(m.x,m.z)*step(m.y,m.z));}}
 vec3 p=o+d*t;float L=1.;
 if(q>=0){vec4 C=bC[q];c=C.rgb;vec3 a=bA[q],b=bB[q];float s=.62+.38*max(0.,n.y)+.34*max(0.,-n.x)+.10*max(0.,n.z)-.10*max(0.,n.x);
  if(C.a>2.5){float u=abs(n.z)>.5?p.x-a.x:p.z-a.z,w=abs(n.z)>.5?b.x-a.x:b.z-a.z;float g=w>1.5?.5:.5*w;float f=abs(fract(u/g+.5)-.5)*g;c*=mix(.45,1.,smoothstep(.004,.012,f));if(b.y>1.5)c=mix(c,vec3(.16,.20,.22)+.35*h1(floor(p.y*5.)+floor(u*9.)*7.)*vec3(1.,.9,.7),rc(vec2(fract(u/g),p.y),vec2(.14,1.05),vec2(.86,1.90))*.85);c*=mix(.45,1.,smoothstep(0.,.10,p.y));}
  if(C.a>1.5&&C.a<2.5&&abs(n.z)>.5){vec2 v=(p.xy-a.xy)/(b.xy-a.xy);c=mix(c,vec3(.9,.25,.12)*2.,rc(v,vec2(.15,.55),vec2(.6,.82)));}
  s*=.80+.20*smoothstep(3.,-3.,p.x);c*=s*1.05;if(C.a>.5&&C.a<1.5&&n.y>.5)c=c*1.05+vec3(.95,.97,1.)*.22*exp(-abs(p.z+2.)*.4)*smoothstep(4.,-4.,p.x);}
 else if(t3.y<=t+1e-5&&d.y<0.){vec2 g=abs(fract(p.xz/.40)-.5);c=vec3(.60,.545,.47)*(.93+.12*h1(floor(p.x/.40)+37.*floor(p.z/.40)))*mix(1.,.86,smoothstep(.485,.497,max(g.x,g.y)));
  // sol de las ventanas en el suelo, y sombra bajo las mesas
  float s=0.;for(int k=0;k<3;k++){float z0=-3.6+2.6*float(k);s+=smoothstep(0.,.10,p.z-p.x*.12-z0)*smoothstep(0.,.10,z0+1.7-p.z+p.x*.12);}c*=.92+1.05*s*smoothstep(-3.6,-3.2,p.x)*smoothstep(-.6,-1.3,p.x);c+=vec3(1.,.97,.92)*.10*smoothstep(2.,-4.,p.x);}
 else if(t3.y<=t+1e-5){vec2 g=abs(fract(p.xz/.60)-.5);c=vec3(.86,.85,.82)*mix(1.,.93,smoothstep(.47,.49,max(g.x,g.y)));vec2 l=abs(vec2(mod(p.x+1.,2.4)-1.2,mod(p.z+.6,1.8)-.9));c=mix(c,vec3(5.2,5.1,4.9),step(l.x,.60)*step(l.y,.15));}
 else if(t3.x<=t+1e-5&&d.x<0.){ // ventanales
  c=vec3(.80,.755,.67)*.92;float z=mod(p.z+3.7,2.6);vec2 v=vec2(z,p.y);if(rc(v,vec2(.20,.95),vec2(2.40,2.70))>.5){float f=min(min(abs(z-.95),abs(z-1.65)),min(min(z-.20,2.40-z),min(p.y-.95,2.70-p.y)));vec3 k=mix(vec3(.55,.72,.42)*2.2,vec3(5.4,6.0,6.8),smoothstep(1.30,1.62,p.y+.10*sin(p.z*5.)+.05*sin(p.z*13.)));c=f<.035?vec3(1.25,1.24,1.20):k;}else if(rc(v,vec2(.40,.15),vec2(2.20,.75))>.5)c=vec3(.93,.92,.88)*(.82+.18*step(.35,fract(z*11.)));}
 else if(t3.x<=t+1e-5){c=vec3(.86,.80,.70)*(1.02-.10*p.y/3.);float z=p.z;c=mix(c,vec3(.17,.33,.55),rc(vec2(z,p.y),vec2(-1.6,1.1),vec2(-.3,2.1)));for(int k=0;k<5;k++){vec2 a=vec2(-1.5+.24*float(k),1.2+.4*h1(float(k)));c=mix(c,vec3(.95,.94,.90),rc(vec2(z,p.y),a,a+vec2(.18,.26)));}}
 else if(d.z<0.){c=vec3(.88,.825,.725)*(1.06-.10*(p.x+4.)/10.);vec2 v=p.xy;c=mix(c,vec3(1.02,1.02,1.03),rc(v,vec2(-1.3,1.0),vec2(1.5,2.25)));c=mix(c,vec3(.62,.64,.66),rc(v,vec2(-1.3,.96),vec2(1.5,1.0)));for(int k=0;k<7;k++){float y=2.08-.15*float(k);c=mix(c,vec3(.12,.16,.40),rc(v,vec2(-1.1,y),vec2(-1.1+1.0*h1(float(k)*3.1)+.4,y+.022))*.75);}
  c=mix(c,vec3(.13,.36,.62),rc(v,vec2(1.95,1.25),vec2(2.55,2.10)));c=mix(c,vec3(.93,.90,.80),rc(v,vec2(2.02,1.62),vec2(2.48,1.98)));c=mix(c,vec3(.80,.30,.16),rc(v,vec2(2.70,1.35),vec2(3.15,1.98)));c=mix(c,vec3(.60,.42,.25),rc(v,vec2(5.72,0.),vec2(6.45,2.1)));}
 else{c=vec3(.84,.79,.70);vec2 v=p.xy;c=mix(c,vec3(.60,.42,.25),rc(v,vec2(-3.2,0.),vec2(-2.3,2.1)));c=mix(c,vec3(.10,.22,.17),rc(v,vec2(-1.2,1.),vec2(2.8,2.2)));}
 if(q<0&&abs(d.y)<.9&&p.y>.001&&p.y<3.099){c*=mix(.80,1.,smoothstep(0.,.5,p.y))*mix(1.,.92,smoothstep(2.6,3.1,p.y));c=mix(c,vec3(.46,.44,.41),step(p.y,.09));}
 return c;}
`})();
// Se cambia solo la fotografía del fondo; lo que reflejan los metales y la luz sigue siendo lo de siempre. Dos pasadas ligeras: la sala, nítida, en una textura; y el desenfoque, que la lee en un disco alrededor de cada punto
fonMake=function(){const hf=(w,h)=>{const t=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});t.texture.wrapS=THREE.RepeatWrapping;return t},a=hf(1024,512),b=hf(768,384),n=COARSE?32:48,V='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',D='float t=(vU.x-.5)*6.2831853,h=vU.y*3.14159265;vec3 d=vec3(sin(h)*sin(t),cos(h),sin(h)*cos(t));',
 mk=(f,u)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:u||{},vertexShader:V,fragmentShader:'varying vec2 vU;'+f}),s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mk(SALA+'void main(){'+D+'gl_FragColor=vec4(min(sala(d),vec3(9.)),1.);}'));q.frustumCulled=false;s.add(q);
 const o=R3.getRenderTarget(),K=new THREE.Camera(),m1=q.material;R3.setRenderTarget(a);R3.render(s,K);
 const m2=q.material=mk('uniform sampler2D tS;void main(){'+D+`vec3 a=normalize(cross(d,vec3(.01,1.,.013))),b=cross(d,a),c=vec3(0.);for(int i=0;i<${n};i++){float f=float(i)*2.399963,r=sqrt((float(i)+.5)/${n}.)*${(SCN.bok||.021).toFixed(4)};vec3 e=normalize(d+(a*cos(f)+b*sin(f))*r);c+=textureLod(tS,vec2(atan(e.x,e.z)*.15915494+.5,acos(clamp(e.y,-1.,1.))*.31830989),0.).rgb;}gl_FragColor=vec4(c/${n}.,1.);}`,{tS:{value:a.texture}});R3.setRenderTarget(b);R3.render(s,K);R3.setRenderTarget(o);m1.dispose();m2.dispose();q.geometry.dispose();a.dispose();uEN.tBk.value=b.texture};
