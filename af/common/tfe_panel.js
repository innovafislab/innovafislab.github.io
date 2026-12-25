/* ================= la pared de paneles del laboratorio de Termodinámica (SCN.panel), como en las fotos del motor de Stirling ================= */
// Paneles blancos con juntas finas y oscuras, un perfil negro a lo largo, por encima de la mesa, y dos tomas dobles de corriente. Va delante del fondo del motor, detrás de la mesa y de esquina a esquina de la sala. SCN.panel: {x: dónde caen las juntas de pie (m), an: ancho de un panel, y: altura del perfil, t: [[x, y]…], tomas dobles (tv, con el móvil de pie, si no son las mismas); d: lo que se separa de la pared de azulejo (casi nada, si ya cuelga algo de ella); vi: claridad de los bordes del vidrio}
// Como la pared del motor: no da sombra ni cuenta para el encuadre, no entra en el reflejo de la mesa y, vista desde detrás, no se dibuja; en los recuadros, es lisa. Los paneles son un solo plano, con su dibujo hecho por punto, porque ocupan media pantalla
// Sirve con los dos motores. Con el 2, la luz es la que él calcula para su pared, con la sombra del montaje (tPA). Con el de Cuántica, la que llega a una pared despejada, más la de la lámpara del montaje (FOCO): esa cambia su color más que su claridad, como la vería una cámara que se ajusta a ella; si no, la bombilla encendida se perdería sobre el blanco
{const M2=typeof TONS!=='undefined',P=Object.assign({x:-.08,an:.62,y:.105,t:[],d:.0150},SCN.panel,SCN.panel.tv&&innerHeight>innerWidth?{t:SCN.panel.tv}:{}),RO=M2?ROOM:{a:[-2.1,-.90,TBL.z0-.11],b:[4.4,2.75],p:null},z=RO.a[2]+P.d,x0=RO.a[0],x1=RO.b[0],y0=RO.a[1],y1=RO.b[1],p=RO.p,f=v=>v.toFixed(4),f3=a=>'vec3('+a.map(f).join(',')+')',
 EP=M2?EPV:(()=>{const e=[0,0,0];for(const q of ENVD.g)if(q[1]>0&&q[2]>0)for(let i=0;i<3;i++)e[i]+=q[3+i]*q[2];return e})(),LAMP=!M2&&typeof FOCO!=='undefined'&&HQ,TONO=M2?TONS+'#define ton tonS\n':CUTG+'#define ton cuT\n',
 uni=Object.assign({tN:{value:NOISE},tEC:EC,uRoom:uL.uRoom,uBn:uEN.uBn},M2?{tPA:uPA.tPA}:{},LAMP?{uFc:FOCO.u.uFc,uFp:FOCO.u.uFp}:{}),
 // luzP: la luz que llega a la pared en el punto P. pinta: lo que se ve de una superficie de color D, aspereza r y metal m, con la normal n, la luz E y la parte de sala que se ve desde ella, ao
 CAB='varying vec3 vP,vN;uniform sampler2D tN;uniform samplerCube tEC;uniform float uRoom;uniform vec3 uBn;'+(M2?'uniform sampler2D tPA;':'')+(LAMP?'uniform vec3 uFc,uFp;':'')+'\n'+TONO+'vec3 luzP(vec3 P){vec3 E='+f3(EP)+';'+
  (M2?'vec2 u=(P.xy-vec2('+f(p[0])+','+f(p[2])+'))/vec2('+f(p[1]-p[0])+','+f(p[3]-p[2])+');if(u.x>0.&&u.x<1.&&u.y<1.){vec2 b=min(vec2(1.),min(u,1.-u)*vec2('+f(1/.12)+','+f(1/.10)+'));E=mix(E,texture2D(tPA,max(u,0.)).rgb,b.x*(P.y<0.?1.:b.y));}':'')+
  'E*=1.03-.055*P.x;if(P.y>0.)E+=(vec3(dot(uBn,vec3(.33)))*.55+uBn*.45)*(1.5708-1.5708*P.y*inversesqrt(P.y*P.y+.55));else{vec2 q=clamp(vec2(P.x-('+f(TBL.x0)+'),'+f(TBL.x1)+'-P.x)*6.25+.625,0.,1.);E*=1.-q.x*q.y*(1.-smoothstep(-.20,.015,P.y))*.75;}'+
  (LAMP?'if(uFc.x>0.){const vec3 W=vec3(.2126,.7152,.0722);vec3 L=uFp-P,D=uFc*(max(L.z,0.)*.01/pow(dot(L,L),1.5));float a=dot(E,W),l=dot(D,W);E=(E+mix(vec3(l),D,.65))*(a*(1.+.10*(1.-exp(-l/a)))/(a+l));}':'')+'return E;}\n'+
  'vec3 pinta(vec3 D,float r,float m,vec3 n,vec3 E,float ao){vec3 v=normalize(vP-cameraPosition),F0=mix(vec3(.04),D,m);float nv=clamp(-dot(n,v),0.,1.);vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 k=vec2(-1.04,1.04)*a+q.zw;vec3 S=F0*k.x+k.y;return E*D*((1.-m)*.3183099)*(1.-S)'+(CUBO?'+textureLod(tEC,mix(reflect(v,n),n,r*r),clamp(7.43+2.*log2(r),0.,6.)).rgb*S*ao':'')+';}\n',
 mz=main=>new THREE.ShaderMaterial({toneMapped:false,uniforms:uni,vertexShader:'varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:CAB+main}),
 // paneles: junta de 2,2 mm cada an metros, con el canto redondeado; junto al perfil y a las tomas, su sombra
 pa=mz(`void main(){vec3 A=${f3(lin(BLANCO.pared).toArray().map(v=>v*.31831))},E=luzP(vP);if(isOrthographic){gl_FragColor=vec4(ton(E*A*uRoom),1.);return;}
float x=abs(fract((vP.x-(${f(P.x)}))*${f(1/P.an)}+.5)-.5)*${f(P.an)},d=vP.y-(${f(P.y)}),k=0.,b=abs(d)-.0090;A*=.978+.044*texture2D(tN,vP.xy*.9).g;
if(b<.03)k=exp(-max(b,0.)*(d<0.?143.:286.))*(d<0.?.45:.30);
${P.t.map(t=>'{vec2 c=max(abs(vP.xy-vec2('+f(t[0])+','+f(t[1]-.003)+'))-vec2(.0800,.0390),0.);if(max(c.x,c.y)<.025)k=max(k,exp(-length(c)*182.)*.42);}').join('')}
if(x<.0060){float w=max(fwidth(vP.x),1e-6);A=mix(A*(1.-.22*smoothstep(.0035,.0011,x)),vec3(.0070),clamp((.0011-x)/w+.5,0.,1.)*min(1.,.0022/w+.1));}
E*=1.-k;vec3 L=E*A;
${CUBO?'float F=1.-clamp(-(vP.z-cameraPosition.z)*inversesqrt(dot(vP-cameraPosition,vP-cameraPosition)),0.,1.);F*=F*F*F*F;L=L*(.964-.45*F)+E*.0085;if(F>.004){vec3 v=normalize(vP-cameraPosition);L+=(textureLod(tEC,vec3(v.xy,-v.z),5.).rgb*(.036+.45*F)-E*.0085)*smoothstep(.004,.05,F)*(1.-k);}':''}
gl_FragColor=vec4(ton(L*uRoom),1.);}`),
 pe=mz(`void main(){vec3 n=normalize(vN);gl_FragColor=vec4(ton(pinta(${f3(lin('#141517').toArray())},.38+.09*texture2D(tN,vP.xy*vec2(3.,40.)).r,0.,n,luzP(vP)*(1.+.45*n.y),1.)*uRoom),1.);}`),
 // el hueco de cada toma se calcula por dentro, con su fondo, sus dos agujeros y las dos lengüetas de tierra: q, el punto del borde; v, hacia dónde se mira
 to=mz(`vec4 hueco(vec2 q,vec3 v){const float R=.0198,D=.0165;float t=D/max(-v.z,.04),a=max(dot(v.xy,v.xy),1e-6),b=dot(q,v.xy),w=max(fwidth(q.x)+fwidth(q.y),1e-6)*.7+.00005;vec2 p=q+v.xy*t;if(dot(p,p)<R*R){float r=length(p),h=min(length(p-vec2(.0095,0.)),length(p+vec2(.0095,0.)));return vec4(mix(1.,.05,smoothstep(.0027+w,.0027-w,h)),.62*(1.-.45*smoothstep(R*.55,R,r))*(.86-.14*p.y/R),0.,0.);}
t=(-b+sqrt(max(b*b-a*(dot(q,q)-R*R),0.)))/a;p=q+v.xy*t;float z=-v.z*t/D,m=smoothstep(.0028+w,.0028-w,abs(p.x))*smoothstep(.22,.30,z);return vec4(1.,mix(.92,.42,z)*(.80-.36*p.y/R),m,0.);}
void main(){vec3 n=normalize(vN),E=luzP(vP),D=${f3(lin('#f3f2ed').toArray())};float r=.34,m=0.,ao=1.,k=1.+.35*n.y;if(n.z>.5){vec3 v=normalize(vP-cameraPosition);vec2 q;
${P.t.map(t=>[-1,1].map(s=>'q=vP.xy-vec2('+f(t[0]+s*.0405)+','+f(t[1])+');if(dot(q,q)<.0198*.0198){vec4 g=hueco(q,v);D=mix(D,vec3(.55,.54,.50),g.z)*g.x;m=.8*g.z;r=mix(.5,.3,g.z);k=g.y;ao=g.y*.8;}').join('\n')).join('\n')}}
gl_FragColor=vec4(ton(pinta(D,r,m,n,E*k,ao)*uRoom),1.);}`),
 // varias piezas, en una sola malla
 une=L=>{const A=[[],[],[]],I=[];for(const [g0,m] of L){const g=g0.clone().applyMatrix4(m),n=A[0].length/3;['position','normal','uv'].forEach((k,i)=>{for(const v of g.attributes[k].array)A[i].push(v)});for(const i of g.index.array)I.push(i+n)}return geo(A[0],A[1],I,A[2])},
 T=[];for(const [x,y] of P.t)for(const s of[-1,1]){const m=MX(x+s*.0405,y,z);T.push([rbox(.0800,.0800,.0085,.0024,.02,3),mul(m,MX(0,0,.0042))],[ring(.0200,.0232,0,.0026,.0006,48),mul(m,MX(0,0,.0084,Math.PI/2))],[cyl(.0201,-.0040,.0004,.0001,40),mul(m,MX(0,0,.0084,Math.PI/2))])}
 const G=new THREE.Group(),pon=(g,m,o,sale)=>{const q=new THREE.Mesh(g,m);q.renderOrder=FON.renderOrder-o;q.raycast=()=>{};q.matrixAutoUpdate=false;q.onBeforeRender=(r,s,c)=>g.setDrawRange(0,sale(c)?Infinity:0);G.add(q)},ve=c=>!c.isOrthographicCamera&&c.position.z>z;
 pon(new THREE.PlaneGeometry(x1-x0,y1-y0).translate((x0+x1)/2,(y0+y1)/2,z),pa,1,c=>!c.isOrthographicCamera||FON.visible);pon(une([[rbox(x1-x0,.0180,.0100,.0010,.5),MX((x0+x1)/2,P.y,z+.0040)]]),pe,2,ve);if(T.length)pon(une(T),to,2,ve);
 // lo demás de la sala, que solo se ve al girar la vista: menos claro, como la pared, para que tampoco deslumbre
 uEN.uFb.value=.80;
 // el mueble que hay debajo de la mesa, del color de los paneles
 BANCO.traverse(q=>{const m=q.isMesh&&q.material,o=m&&m.userData.o;if(!o)return;if(o.id==='mueble')m.color.copy(lin(BLANCO.pared));
  // y el moteado del tablero blanco, que solo se ve de cerca, a menos de la mitad: en un color claro llama más la atención que en el azul
  if(M2&&o.id==='mesa'&&SCN.mesa===BLANCO.mesa){const k='-step(c,.30)*.06)*f;';if(!o.frag.includes(k))console.error('tfe_panel: el moteado de la mesa del motor ha cambiado');o.frag=o.frag.replace(k,'-step(c,.30)*.06)*f*.42;')}});
 // sobre fondo blanco, el vidrio se distingue por los bordes: vi, cuánto conservan de su claridad (1, como estaban)
 if(M2&&P.vi)glassMat=(f=>(o={})=>f(o.vl?o:Object.assign({},o,{col:new THREE.Color(o.col||'#b9cfc9').multiplyScalar(P.vi)})))(glassMat);
 G.traverse(q=>{q.userData.noFit=q.userData.noFis=true});SC.add(G);if(typeof RF!=='undefined'&&RF.hide)RF.hide.push(G)}
