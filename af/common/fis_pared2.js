/* ================= la mesa mate y la pared de azulejo de Electromagnetismo, con los ventanales a la derecha ================= */
// paredE({jx,mu,ti,bl,kb}): como paredA (motor/salah.js), con la luz de fis_env2.js, que es la del motor vista en un espejo. bl: el color del azulejo; un blanco roto, algo cálido, que a toda la pantalla no deslumbra como el del motor. kb: cuánta luz recibe.
// Aquí la vista de partida es desde un lado y se ve mucha pared, así que es larga (de XA a XB, la pared de los ventanales; en metros), con su rodapié y su suelo. La luz va cayendo según se aleja de los ventanales y, donde no hay mesa, sube la del suelo: con las cuentas del motor, hechas para verla de frente, quedaba en la pared una raya a la altura del tablero
const paredE=(o={})=>{paredA(o);BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(c&&c.plane==='t'&&!c.mat_){c.mat_=1;c.frag+='roughnessFactor=mix(roughnessFactor,'+(o.br??.6).toFixed(3)+',.86);'}}); // el brillo de la mesa, parejo: a ras, sus manchas parecían nubes
 const m=FON.material,f=v=>v.toFixed(4),v3=a=>'vec3('+a.map(f).join(',')+')',R=ROOM,Z=R.a[2],YS_=R.a[1],A=[-R.b[0],R.a[1],R.a[2]],B=[-R.a[0],R.b[1],R.b[2]],XA=-9,XB=B[0],X0=f(TBL.x0),X1=f(TBL.x1),pi=.31831,al=(o.bl||[.752,.712,.688]).map(v=>v*pi*(o.kb??1.32)),W=[R.p[1]-R.p[0],R.p[3]-R.p[2]];
 let s=m.fragmentShader;const i=s.indexOf('vec3 azulejo('),j=s.indexOf('return L;}',i)+10,c=(a,q)=>{if(s.split(a).length!==2){console.warn('fis_pared2: el motor ha cambiado: '+a);return}s=s.replace(a,()=>q)};
 if(i<0||j<20){console.warn('fis_pared2: el motor ya no trae azulejo()');return}
 s=s.slice(0,i)+`float lej(float x){return 1.03+.050*clamp(x,-6.,2.5);}
vec3 azulejo(vec3 P,vec3 d,float t){vec2 g=(P.xy+vec2(.047,.012))*5.,c=floor(g),f=g-c,e=min(f,1.-f)*.2,w=max(fwidth(P.xy),vec2(1e-5))+.0009*t;vec3 h=fract(vec3(dot(c,vec2(.7548777,.5698403)),dot(c,vec2(.3819660,.8191725)),dot(c,vec2(.6180340,.2451223)))*vec3(1.,1.7,2.3)+c.x*c.y*.137);
 vec2 j=clamp((vec2(.0011)-e)/w+.5,0.,1.)*min(vec2(1.),vec2(.0022)/w+.15),u=(P.xy-vec2(${f(R.p[0])},${f(R.p[2])}))*vec2(${f(1/W[0])},${f(1/W[1])});float k=max(j.x,j.y),bn=dot(uBn,vec3(.3333)),hs=P.y-(${f(YS_)});
 vec3 E=${v3(EPV)};if(u.x>0.&&u.x<1.&&u.y<1.){vec2 b=min(vec2(1.),min(u,1.-u)*vec2(${f(1/.30)},${f(1/.10)}));E=mix(E,textureLod(tPA,max(u,0.),0.).rgb,b.x*b.x*(3.-2.*b.x)*(P.y<0.?1.:b.y));}
 E*=lej(P.x);
 // lo que devuelven la mesa y el suelo
 float m=smoothstep(${X0}-.80,${X0}+.25,P.x)*(1.-smoothstep(${X1}-.25,${X1}+.80,P.x));
 E+=mix(vec3(1.03,1.,.95)*bn*.95*(1.-.80*hs*inversesqrt(hs*hs+2.2)),(vec3(bn)*.55+uBn*.45)*(P.y>0.?1.5708-1.5708*P.y*inversesqrt(P.y*P.y+.55):1.5708),m);
 // detrás y debajo de la mesa, sombra, que se va perdiendo hacia el lado contrario a los ventanales
 {float ab=1.-smoothstep(-.22,.015,P.y),x0=P.x-(${X0}),q=clamp((${X1}-P.x)*6.25+.625,0.,1.)*(x0>0.?1.:exp(x0*1.9));E*=1.-q*ab*.72;}
 E*=1.-.30*exp(-hs*7.);
 vec2 r=clamp(1.-e*222.,0.,1.);vec3 n=vec3((h.xy-.5)*.016+sign(f-.5)*r*r*.30*clamp(.003/max(w.x,w.y),0.,1.),1.);
 float zo=clamp((.085-hs)/(w.y+.002)+.5,0.,1.),zl=clamp(1.-abs(hs-.085)/(w.y+.003),0.,1.);
 vec3 L=E*(mix(${v3(al)}*(.975+.05*h.z)*(1.-.40*k),${v3([.40,.385,.355].map(v=>v*pi))},zo)*(1.-.35*zl)),Q=reflect(d,normalize(n));float F=1.-clamp(-d.z,0.,1.);F*=F*F*F*F;F=.04+.96*F;${CORTO?'L=L*(1.-F)+textureLod(tEC,Q,2.).rgb*(F*(1.-.7*k));':''}return L;}
// el suelo: losas de terrazo claro
vec3 suelo(vec3 P,vec3 d,float t){vec2 g=P.xz*2.5+vec2(.31,.17),c=floor(g),f=g-c,e=min(f,1.-f)*.4,w=max(fwidth(P.xz),vec2(1e-4))+.0011*t,j=clamp((vec2(.0010)-e)/w+.5,0.,1.)*min(vec2(1.),vec2(.0020)/w+.10);float h=fract(dot(c,vec2(.7548777,.5698403))+c.x*c.y*.137),p=P.z-(${f(Z)});
 vec3 E=${v3(E0V)}*lej(P.x)*(1.-.34*exp(-p*2.4));vec3 L=E*${v3([.505,.468,.440].map(v=>v*pi))}*(.965+.07*h)*(1.-.30*max(j.x,j.y));float F=1.-clamp(-d.y,0.,1.);F*=F*F*F*F;F=.04+.96*F;${CORTO?'L=L*(1.-F)+textureLod(tEC,reflect(d,vec3(0.,1.,0.)),4.6).rgb*F*.55;':''}return L;}`+s.slice(j);
 c('A='+v3(R.a)+',B='+v3(R.b),'A='+v3(A)+',B='+v3(B)); // la sala, en el espejo
 c('if(d.z<0.&&o.z>A.z){float t=(A.z-o.z)/d.z;vec3 P=o+d*t;if(P.x>A.x&&P.x<B.x&&P.y>A.y&&P.y<B.y){gl_FragColor=vec4(tonS(azulejo(P,d,t)*(uRoom*uFb)),1.);return;}}',
  `if(o.z>A.z&&o.y>A.y){float t=d.z<0.?(A.z-o.z)/d.z:1e3,u=d.y<0.?(A.y-o.y)/d.y:1e3;vec3 P=o+d*t,Q=o+d*u;vec3 a=t<900.?azulejo(P,d,t):vec3(0.),b=u<900.?suelo(Q,d,u):vec3(0.);
   if(t<u&&P.x>${f(XA)}&&P.x<${f(XB)}&&P.y<B.y){gl_FragColor=vec4(tonS(a*(uRoom*uFb)),1.);return;}
   if(u<=t&&Q.x>${f(XA)}&&Q.x<B.x&&Q.z<B.z){gl_FragColor=vec4(tonS(b*(uRoom*uFb)),1.);return;}}`);
 m.fragmentShader=s;m.needsUpdate=true};
