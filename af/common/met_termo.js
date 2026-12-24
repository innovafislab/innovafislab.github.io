/* ================= termómetro de vidrio del laboratorio ================= */
//@@FILE met_tinta.js
// Varilla maciza de vidrio con la tira de esmalte amarillo por detrás, como los de las fotos. No es un palo pintado: en cada punto se sigue el rayo dentro del vidrio (n = 1,5) hasta lo que hay en él, el capilar, el esmalte o la sala que se ve al otro lado. Por eso el esmalte se ve ampliado de frente y estrecho de lado, la columna engorda, los cantos y la punta son transparentes y el depósito parece llenar todo el bulbo.
// Origen: el extremo del bulbo; eje y, hacia arriba; la escala mira a +z. o.y0: altura de la raya de 0 °C (m); o.u: milímetros por grado; o.op: .5 si se mete en un agua con piezas declaradas (wet.js, seg). De −10 a 110 °C, de grado en grado
function termoV(par,o={}){const g=new THREE.Group();par.add(g);const r=.0035,u=o.u||1.40,y0=o.y0||.1300,L=y0+110*u/1000+.0160,f=v=>v.toFixed(4),uT={uTy:{value:20*u},uTi:{value:new THREE.Matrix3()}},xo=o.op?{opacity:o.op}:{},
 mt=mat('#e6a81c',.055,0,{...xo,uniforms:Object.assign({},uD,uT),id:'tmv'+f(y0)+f(u),dust:.012,cloud:.10,
 head:GLSL_NUM+TINTA+`uniform float uTy;uniform mat3 uTi;const float IREF=${(E0V[1]*.62).toFixed(4)};
// lo que se ve desde p hacia d, borroso: la mesa, si el rayo cae en ella; si no, la sala
vec3 tras(vec3 p,vec3 d){vec3 c=textureLod(tEC,d,2.).rgb*envMapIntensity;if(d.y<-.004&&p.y>0.){vec2 q=(p.xz+d.xz*(p.y/-d.y)-uTq.xy)*uTq.zw,e=smoothstep(vec2(-.02),vec2(.05),min(q,1.-q));c=mix(c,textureLod(tTA,clamp(q,0.,1.),0.).rgb*${'vec3('+MESA.alb.map(v=>(v*.3183).toFixed(5)).join(',')+')'},e.x*e.y*smoothstep(.0,.30,-d.y));}return c;}`,
 // el vidrio refleja la ventana en una línea viva; la pared, mucho menos
 after:'{float q=max(radiance.r,max(radiance.g,radiance.b)),d=smoothstep(.0190,.0130,vOP.y);radiance*=mix(clamp(q*.55-.10,.30,1.7),1.9,d);}',
 frag:`{vec3 E=normalize(uTi*alMundo(isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition))),p=vOP*1000.,n=normalize(vON);float R=max(length(p.xz),.05),a=atan(p.x,p.z),y=p.y-${f(y0*1000)},v=y/${f(u)},px=max(fwidth(p.y),1e-4),an=0.,e=0.,am=.10;
 vec3 g=refract(-E,n,.6667),esm=diffuseColor.rgb,q3=vec3(0.);vec2 O=p.xz,t=g.xz;float A=max(dot(t,t),1e-4),b=dot(O,t),re=R*.80,h=b*b-A*(R*R-re*re),yT=${f((L-.0105)*1000)},atr=0.;
 // la tira de esmalte: por dentro, a cuatro quintos del radio, en la mitad de detrás. Mirando por detrás, lo primero que se encuentra es su dorso
 if(h>0.){h=sqrt(h);vec2 q=O+t*((-b+h)/A),w=O+t*((-b-h)/A);an=atan(q.x,-q.y);float a0=atan(w.x,-w.y);e=clamp((1.24-abs(an))/max(fwidth(an),.004)+.5,0.,1.);atr=clamp((1.24-abs(a0))/max(fwidth(a0),.004)+.5,0.,1.);q3=vec3(q.x,p.y+g.y*(-b+h)/A,q.y);}
 float yE=smoothstep(18.6,19.4,p.y)*smoothstep(yT+.4,yT-.4,p.y);e*=yE;atr*=yE;
 // al otro lado del vidrio
 vec3 q1=vec3(O+t*(-2.*b/A),0.).xzy,N1=normalize(vec3(q1.x,0.,q1.z)+vec3(0.,n.y*.6,0.)),g2=refract(g,-N1,1.5);if(dot(g2,g2)<.1)g2=reflect(g,-N1);vec3 vis=tras(vWP,normalize(g2*uTi))*uRoom*vec3(.90,.91,.86);
 // el esmalte tiene menos luz donde el vidrio lo enseña de canto, y la sombra de las rayas
 vec3 c=esm*(1.-.30*smoothstep(.55,1.24,abs(an)));{float ys=q3.y-${f(y0*1000)}-.30,x=an*R;float so=max(tick(ys,${f(u)},.10,px+.16)*step(-3.4,x)*step(x,.2),tick(ys,${f(5*u)},.12,px+.16)*step(-4.2,x)*step(x,.3));c*=1.-.20*so*clamp((.6-px)*3.,0.,1.)*step(-10.06,v)*step(v,110.06);}
 // el capilar es aplastado: de frente se ve ancho. Dentro, el líquido hasta uTy; por encima, el hueco brilla
 float dep=1.-smoothstep(12.6,14.4,p.y),ax=mix(.46,max(R-.50,.02),dep),k=mix(2.6,1.,dep);vec2 o2=vec2(O.x,O.y*k),t2=vec2(t.x,t.y*k);float lt=max(length(t2),1e-3),dc=abs(o2.x*t2.y-o2.y*t2.x)/lt,cc=clamp((ax-dc)/max(fwidth(dc),.004)+.5,0.,1.)*step(.6,p.y)*step(p.y,yT+1.5),x=min(dc/ax,1.),yc=p.y+g.y*(-dot(o2,t2)/lt-sqrt(max(ax*ax-dc*dc,0.)))/lt-${f(y0*1000)},li=max(dep,clamp((uTy-yc)/px+.5,0.,1.));
 vec3 rojo=mix(vec3(.50,.010,.012),vec3(.13,.001,.003),x*x*mix(.70,1.,dep)),hue=mix(c*1.12,vec3(1.,.93,.66),.62-.30*x);
 float ve=1.-atr;c=mix(c,mix(hue,rojo,li),cc*ve);float op=max(e,cc*mix(.35,1.,li))*ve;
 // el dorso del esmalte es más pálido
 c=mix(c,esm*vec3(.86,.90,1.25)+.03,atr);op=max(op,atr);
 // la escala, impresa en el vidrio, por delante. De lejos las rayas y las cifras se funden en un tono algo más oscuro, sin desaparecer
 vec2 qs=vec2(a*3.5,y),ax_=dFdx(qs),ay_=dFdy(qs);if(abs(a)<1.5&&atr<.5){float s=a*3.5,iy=step(-10.06,v)*step(v,110.06),T=0.,ws=clamp(length(vec2(ax_.x,ay_.x)),1e-4,2.),wy=max(length(vec2(ax_.y,ay_.y)),1e-4);T=max(T,rayT(y,${f(u)},.095,wy)*bor(s-.55,ws)*bor(3.0-s,ws));T=max(T,rayT(y,${f(5*u)},.105,wy)*bor(s-.40,ws)*bor(3.9-s,ws));T=max(T,rayT(y,${f(10*u)},.12,wy)*bor(s+1.0,ws)*bor(4.9-s,ws));T=tinta(T)*iy;
  float K=floor(v/10.+.5),H=K>9.5?1.95:2.60,z=step(-1.5,K)*step(K,11.5)*cifT(vec2((s+2.35)/H,(y-${f(10*u)}*K)/H+.42),abs(K*10.),ax_/H,ay_/H);if(K<-.5&&K>-1.5)z=max(z,box(abs(y+${f(10*u)}+.2),.15,px)*step(-4.9,s)*step(s,-4.30));
  {vec2 G=vec2(s-.10,y-${f(110*u+2.6)}),w=vec2(G.x+.95,G.y+1.05)/3.9;z=max(z,glyph(w,10.)*step(0.,w.x)*step(w.x,ADV)*step(0.,w.y)*step(w.y,1.));z=max(z,box(length(G-vec2(-.95,1.45))-.36,.11,px));} // °C
  T=max(T,z)*.94;c=mix(c,vec3(.090,.032,.012),T);op=max(op,T);}
 // cantos: ahí el vidrio enseña lo que hay a un lado, más oscuro
 float cv=clamp(dot(E,n),0.,1.);vis*=mix(.30,1.,smoothstep(.02,.62,cv));vis=mix(vis,vis*vec3(.92,.66,.20),.75*smoothstep(4.5,.0,p.y-yT)*step(yT-.5,p.y));c*=pow(max(dot(IR.rgb,vec3(.3,.6,.1)),.05)/IREF,-.38);
 diffuseColor.rgb=c*op*mix(.72,1.,smoothstep(.0,.42,cv));totalEmissiveRadiance+=vis*(1.-op);metalnessFactor=0.;}`}),B=new Body(g);
 // el depósito, el estrechamiento, la varilla y la punta estirada con la que se cierra el vidrio
 B.add(lathe([[0,0],[.0013,.0002],[.0024,.0010],[.0031,.0028],[.0033,.0055],[.0033,.0115],[.0030,.0145],[.0031,.0168],[r,.0192],[r,L-.0095],[.00335,L-.0070],[.0027,L-.0038],[.0016,L-.0010],[.0011,L+.0020],[.00095,L+.0060],[.0012,L+.0092],[.0010,L+.0108],[0,L+.0114]],.0009,32,{cell:.012}),mt);B.done();
 B.g.traverse(q=>{if(q.isMesh){const F=q.onBeforeRender;q.onBeforeRender=function(R,S,C,G,M,H){uT.uTi.value.setFromMatrix4(q.matrixWorld).transpose();if(F)F.call(this,R,S,C,G,M,H)}}});
 return {g,B,L,r,y:T=>y0+T*u/1000,set(T){const v=T*u;if(Math.abs(uT.uTy.value-v)<1e-4)return false;uT.uTy.value=v;return true}}}
