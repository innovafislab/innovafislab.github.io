/* ================= la pared del laboratorio, como en las fotos de 2023 (prácticas de Cuántica) ================= */
// La de la App 2 del motor de Stirling (tfe_panel.js), con las cuentas de luz de este motor: paneles blancos con juntas finas y oscuras, un perfil negro a lo largo, por encima de la mesa, y una toma doble de corriente. SCN.panel: {x: dónde cae una junta de pie (m), an: ancho de un panel, y: altura del perfil (la que sea, con tal de que en la vista de partida no quede justo detrás de algo negro ni a ras del borde de un aparato), t: [[x, y]…], tomas dobles}
// Los paneles son un solo plano con una malla más fina junto a la mesa: la luz y la sombra del montaje se calculan en sus puntos, a la vez que las de las piezas, y su dibujo se hace por punto. Ni da sombra ni cuenta para el encuadre; desde detrás y en los recuadros no se dibuja
const PARED=(()=>{if(!HQ||!CUBO)return null;const P=Object.assign({x:-.06,an:.62,y:.100,t:[[.085,.196]]},SCN.panel),z=TBL.z0-.095,X0=CUSA.a[0],X1=CUSA.b[0],Y0=CUSA.a[1],Y1=CUSA.b[1],f=v=>v.toFixed(4),v3=a=>'vec3('+a.map(f).join(',')+')',B=new Body(SC),
 // de a a b, con pasos de p; fuera, hasta A y Z, cada vez más largos
 pasos=(A,a,b,Z,p)=>{const L=[];for(let v=a,q=p;v>A+.02;){q*=1.6;v=Math.max(A,v-q);L.unshift(v)}const n=Math.round((b-a)/p);for(let i=0;i<=n;i++)L.push(a+(b-a)*i/n);for(let v=b,q=p;v<Z-.02;){q*=1.6;v=Math.min(Z,v+q);L.push(v)}return L},
 xs=pasos(X0,Math.max(X0,TBL.x0-.25),Math.min(X1,TBL.x1+.25),X1,.040),ys=pasos(Y0,-.16,.88,Y1,.040),nx=xs.length,ny=ys.length,V=[],N=[],I=[];
 for(const y of ys)for(const x of xs){V.push(x,y,z);N.push(0,0,1)}for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;I.push(a,a+1,a+nx,a+1,a+nx+1,a+nx)}
 const OSC='D*=mix(.38,1.,smoothstep(.15,1.,uRoom));',COL=MESA.pared||'#dedac8',pa=mat(COL,.6,0,{nocast:true,id:'paneles',uv:true}),pe=mat('#141517',.42,0,{nocast:true,id:'perfil',cu:OSC}),
 // el hueco de cada toma se calcula por dentro, con su fondo, sus dos agujeros y las dos lengüetas de tierra: q, el punto del borde; v, hacia dónde se mira
 C=P.t.flatMap(([x,y])=>[-1,1].map(s=>'vec2('+f(x+s*.0405)+','+f(y)+')')),
 to=mat('#f3f2ed',.34,0,{nocast:true,id:'toma',cu:OSC+(C.length?`if(oN.z>.5){const vec2 cT[${C.length}]=vec2[${C.length}](${C.join(',')});vec3 v=normalize(vWP-cameraPosition);for(int i=0;i<${C.length};i++){vec2 q=vWP.xy-cT[i];if(dot(q,q)<.0198*.0198){const float R=.0198,H=.0165;float t=H/max(-v.z,.04),a=max(dot(v.xy,v.xy),1e-6),b=dot(q,v.xy),w=max(fwidth(q.x)+fwidth(q.y),1e-6)*.7+.00005;vec2 p=q+v.xy*t;vec3 g;if(dot(p,p)<R*R){float l=length(p),h=min(length(p-vec2(.0095,0.)),length(p+vec2(.0095,0.)));g=vec3(mix(1.,.05,smoothstep(.0027+w,.0027-w,h)),.62*(1.-.45*smoothstep(R*.55,R,l))*(.86-.14*p.y/R),0.);}
else{t=(-b+sqrt(max(b*b-a*(dot(q,q)-R*R),0.)))/a;p=q+v.xy*t;float e=-v.z*t/H;g=vec3(1.,mix(.92,.42,e)*(.80-.36*p.y/R),smoothstep(.0028+w,.0028-w,abs(p.x))*smoothstep(.22,.30,e));}D=mix(D,vec3(.55,.54,.50),g.z)*g.x*g.y;m=.8*g.z;r=mix(.7,.3,g.z);}}}`:'')});
 B.add(geo(V,N,I),pa);
 const lar=(a,b,n=24)=>new THREE.BoxGeometry(b-a,.0180,.0100,n,1,1).translate((a+b)/2,P.y,z+.0040);B.add(lar(X0,X1,64),pe);
 for(const [x,y] of P.t)for(const s of[-1,1]){const m=MX(x+s*.0405,y,z);B.add(rbox(.0800,.0800,.0085,.0024,.02,3),to,mul(m,MX(0,0,.0042))).add(ring(.0200,.0232,0,.0026,.0006,48),to,mul(m,MX(0,0,.0084,Math.PI/2))).add(cyl(.0201,-.0040,.0004,.0001,40),to,mul(m,MX(0,0,.0084,Math.PI/2)))}
 B.done();const g=B.g;g.userData.pared={z,t:P.t};g.traverse(e=>{e.userData.noFit=e.userData.noFis=true;e.raycast=()=>{};if(e.isMesh)e.renderOrder=e.material===pa?72:66});
 // uPk: 1, o menos, para oscurecer solo la pared en alguna vista
 // el sombreador de los paneles: junta de 2,2 mm, con el canto redondeado, cada an metros; junto al perfil y a las tomas, su sombra; y un poco del reflejo de la sala al mirarlos muy de lado
 const LZ='ivec2 lz(int i){return ivec2(i%'+VTW+',i/'+VTW+');}\n',mt=new THREE.ShaderMaterial({uniforms:{tVA:uL.tVA,tVB:uL.tVB,uMx:uL.uMx,uNm:uL.uNm,uRoom:uL.uRoom,tEC:EC,uBn:uEN.uBn,uPk:{value:1},tN:{value:NOISE}},
  vertexShader:'attribute float vid;uniform sampler2D tVA,tVB;uniform float uMx,uNm;varying vec3 vP,vE,vF;/*F*/\n'+LZ+'void main(){vP=position;int i=int(vid+.5);vec4 I=texelFetch(tVA,lz(i),0)*uNm;if(uMx>0.)I=mix(I,texelFetch(tVB,lz(i),0),uMx);vE=max(I.rgb,0.);vF=vec3(0.);/*L*/gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 vP,vE,vF;uniform sampler2D tN;uniform samplerCube tEC;uniform float uRoom,uPk;uniform vec3 uBn;\n'+CUOSC+'void main(){'+`float w=max(fwidth(vP.x),1e-6),x=abs(fract((vP.x-(${f(P.x)}))*${f(1/P.an)}+.5)-.5)*${f(P.an)},d=vP.y-(${f(P.y)}),k=0.,b=abs(d)-.0090;vec3 A=${v3(lin(COL).toArray().map(v=>v*.31831))}*(.978+.044*texture2D(tN,vP.xy*.9).g),E=vE-uBn*1.5708*(1.-max(vP.y,0.)*inversesqrt(vP.y*vP.y+.0090));
if(vP.y<0.){vec2 q=clamp(vec2(vP.x-(${f(TBL.x0)}),${f(TBL.x1)}-vP.x)*6.25+.625,0.,1.);E*=1.-q.x*q.y*(1.-smoothstep(-.20,.015,vP.y))*.75;}
if(b<.03)k=exp(-max(b,0.)*(d<0.?143.:286.))*(d<0.?.45:.30);
${P.t.map(t=>'{vec2 c=max(abs(vP.xy-vec2('+f(t[0])+','+f(t[1]-.003)+'))-vec2(.0800,.0390),0.);if(max(c.x,c.y)<.025)k=max(k,exp(-length(c)*182.)*.42);}').join('')}
if(x<.0060+w){float q=max(.0011,.5*w);A=mix(A*(1.-.22*smoothstep(.0035,.0011,x)*min(1.,.0035/w)),vec3(.0070),clamp((q-x)/w+.5,0.,1.)*min(1.,.00125/q));}
vec3 L=E*A*(1.-k),v=normalize(vP-cameraPosition);float F=1.-clamp(-v.z,0.,1.);F*=F*F*F*F;L=L*(.964-.45*F)+E*.0085;if(F>.004)L+=(textureLod(tEC,vec3(v.xy,-v.z),5.).rgb*(.036+.45*F)-E*.0085)*smoothstep(.004,.05,F)*(1.-k);
gl_FragColor=vec4(cuT((cuOsc(L,uRoom,${f(MESA.oscP||.38)})+vF*A*((1.-k)*uRoom${MESA.briP?'*mix('+f(MESA.briP)+',1.,smoothstep(.15,1.,uRoom))':''}))*uPk),1.);}`});
 // si en el montaje hay una lámpara (cua_foco.js), también le llega su luz
 mt.onBeforeCompile=s=>{if(!CUSH.foco())return;Object.assign(s.uniforms,FOCO.u);s.vertexShader=s.vertexShader.replace('/*F*/','uniform sampler2D tVF;uniform vec3 uFc;').replace('/*L*/','vF=uFc*texelFetch(tVF,lz(i),0).r;')};
 g.children.find(e=>e.isMesh&&e.material===pa).material=mt;
 // solo se esconde mientras se dibuja: sus puntos tienen que estar a la vista cuando se calcula la luz
 drawView=(h=>function(cam,...a){g.visible=!cam.isOrthographicCamera&&cam.position.z>z+.004;const r=h(cam,...a);g.visible=true;return r})(drawView);return {g,z,mt}})();
