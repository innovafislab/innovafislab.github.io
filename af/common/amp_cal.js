/* ================= el calibre de clase ================= */
// El de acero del laboratorio (fotos del 2 dic 2021), con las medidas que sacó de ellas «Instrumentos de medida» (vin/rec/bl/calibre.py y marcas.py): regla de 22 cm con los centímetros numerados, nonio de 39 mm con 20 divisiones (0,05 mm), corredera de dos carriles que abrazan la regla, bocas en cuña con la punta rebajada, tornillo arriba y apoyo para el pulgar abajo. Va en lugar de motor/cal.js, con sus mismos nombres, detrás de amp_banco.js y delante de medc.js
// Origen: la cara de medir de la boca fija, en la línea en que se juntan la regla y el nonio, y la mesa (z = 0); x, a lo largo de la regla; las bocas largas, hacia −y; la cara rotulada mira a +z. La regla y el nonio empiezan a contar a D0 (mm) de la cara de medir de su boca: así, la lectura es la abertura
const CALU={uRoom:{value:1},uFr:{value:0},uSl:{value:0},uLm:{value:new THREE.Vector4(0,0,0,0)}}; // uFr: 1 en el recuadro del nonio; uSl: abertura (mm); uLm: lo que tiene entre las bocas, que se refleja en ellas: borde izquierdo (x), cara de arriba (y) y canto de delante (z), en la sala, y grueso (w; 0, si no hay nada)
const CALK=(()=>{const D0=2,
 // cifras de un solo trazo, como las que deja el pantógrafo: en una caja de alto 1, puntos y arcos [cx, cy, rx, ry, de, a]
 TR={0:[.56,[[0,.28],[0,.72],['a',.28,.72,.28,.28,180,0],[.56,.28],['a',.28,.28,.28,.28,0,-180]]],1:[.34,[[.02,.74],[.26,1],[.26,0]]],2:[.56,[[.02,.76],['a',.28,.735,.26,.265,172,-30],[0,0],[.57,0]]],3:[.56,[['a',.27,.765,.235,.235,162,-90],['a',.27,.265,.285,.265,90,-164]]],4:[.62,[[.38,1],[0,.27],[.62,.27]],[[.43,.52],[.43,0]]],5:[.56,[[.51,1],[.09,1],[.05,.56],['a',.26,.315,.29,.315,128,-160]]],6:[.56,[[.42,1],[.24,.78],[.10,.60],[.02,.43],[0,.29],['a',.28,.29,.28,.29,180,-180]]],7:[.54,[[0,1],[.54,1],[.17,0]]],8:[.56,[[.28,.53],['a',.28,.765,.225,.235,-90,-450]],[[.28,.53],['a',.28,.265,.28,.265,90,450]]],9:[.56,[[.14,0],[.32,.22],[.46,.40],[.54,.57],[.56,.71],['a',.28,.71,.28,.29,0,360]]],
  ',':[.12,[[.09,.07],[.02,-.15]]],'/':[.42,[[0,-.08],[.42,1.05]]],' ':[.30],c:[.44,[['a',.25,.34,.25,.34,52,308]]],m:[.80,[[0,.68],[0,0]],[[0,.46],['a',.2,.46,.2,.22,180,0],[.4,0]],[[.4,.46],['a',.6,.46,.2,.22,180,0],[.8,0]]],n:[.42,[[0,.68],[0,0]],[[0,.44],['a',.21,.44,.21,.24,180,0],[.42,0]]],i:[.10,[[.05,.68],[.05,0]],[[.05,.93],[.05,.95]]],I:[.10,[[.05,1],[.05,0]]],N:[.58,[[0,0],[0,1],[.58,0],[.58,1]]],O:[.66,[['a',.33,.5,.33,.5,90,450]]],X:[.60,[[0,1],[.60,0]],[[.60,1],[0,0]]]},
 // escribe t con el pie en (X, Y) y alto h, en un lienzo con la y hacia abajo; g: grueso
 traza=(x,t,X,Y,h,g,e=.20)=>{x.lineWidth=g;x.lineCap=x.lineJoin='round';for(const q of String(t)){const [w,...L]=TR[q];for(const T of L){x.beginPath();for(const p of T){if(p[0]==='a'){const [,cx,cy,rx,ry,a,b]=p;for(let i=0;i<=40;i++){const u=(a+(b-a)*i/40)*Math.PI/180;x.lineTo(X+h*(cx+rx*Math.cos(u)),Y-h*(cy+ry*Math.sin(u)))}}else x.lineTo(X+h*p[0],Y-h*p[1])}x.stroke()}X+=h*(w+e)}},
 ancho=(t,h,e=.20)=>h*([...String(t)].reduce((s,q)=>s+TR[q][0],0)+e*(String(t).length-1));
 // las cifras, en una tira como la del motor (lib_a.js): casillas de 64 × 96, con el pie a 79
 const K=2,c=document.createElement('canvas');c.width=768*K;c.height=96*K;const x=c.getContext('2d');x.scale(K,K);x.fillStyle='#000';x.fillRect(0,0,768,96);x.strokeStyle='#fff';for(let i=0;i<10;i++)traza(x,i,64*i+32-ancho(i,61)/2,79,61,7.4);traza(x,'c',64*11-3-ancho('c',58),75,58,7.4);traza(x,'m',64*11+4,75,58,7.4);
 const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=Math.min(16,R3.capabilities.getMaxAnisotropy());
 return {D0,traza,ancho,uD:{tD:{value:t},uIW:uD.uIW}}})();
/* ----- el acero ----- */
// Cromado mate en la regla y en los carriles, rectificado en las bocas, pulido en el tornillo y el apoyo. Es metal: no tiene color propio, sino el de lo que refleja. Con la veta del mecanizado a lo largo de la regla, el reflejo se abre a través de ella: por eso, en cada punto, se mira la sala en cinco direcciones (amb), y también la mesa y lo que haya entre las bocas
// k: cuánto refleja; ab: cuánto abre el reflejo la veta; bl: lo borroso que es a lo largo de ella
const CALM=(id,k,o={})=>{const v3=a=>'vec3('+a.map(v=>v.toFixed(4)).join(',')+')',ab=(o.ab??.17).toFixed(3),bl=(o.bl??2.9).toFixed(2);return mat('#ffffff',o.r??.30,1,{dust:.02,id:'cal'+id,uniforms:Object.assign({},CALK.uD,CALU),vhead:'varying vec3 vTg;',vert:'vTg=mat3(modelMatrix)*vec3(1.,0.,0.);',
 head:'varying vec3 vTg;'+GLSL_NUM+`uniform float uFr,uSl;uniform vec4 uLm;float gI=0.,gS=0.,gV=0.;
vec3 amb(vec3 P,vec3 d){vec3 c=textureLod(tEC,d,${bl}).rgb;if(d.y<-.002){vec2 q=((P.xz+d.xz*(max(P.y,.0004)/-d.y))-uTq.xy)*uTq.zw,e=smoothstep(vec2(-.10),vec2(.10),min(q,1.-q));c=mix(c,${v3(E0V.map((v,i)=>v*.9*MESA.alb[i]*.3183))},e.x*e.y*smoothstep(0.,.16,-d.y));
 float h=P.y-uLm.y;if(uLm.w>0.&&h>-.0002){float s=max(h,0.)/-d.y,w=.0006+.22*s;vec2 k=P.xz+d.xz*s;c=mix(c,${v3(E0V.map(v=>v*.80*.3183))},smoothstep(-w,w,k.x-uLm.x)*smoothstep(-w,w,uLm.z-k.y));}}
 float u=uLm.y-uLm.w-P.y;if(uLm.w>0.&&u>-.0002&&d.y>.002){float s=max(u,0.)/d.y,w=.0006+.22*s;vec2 k=P.xz+d.xz*s;c=mix(c,${v3(E0V.map(v=>v*.26*.3183))},smoothstep(-w,w,k.x-uLm.x)*smoothstep(-w,w,uLm.z-k.y));}return c;}
`,
 frag:`{float l=gL;vec2 q=vOP.xy;float a=textureLod(tN,q*vec2(5.,86.),max(l+6.4,0.)).a,b=textureLod(tN,q*vec2(2.1,31.)+.37,max(l+4.9,0.)).a,e=textureLod(tN,q*9.+.21,max(l+3.2,0.)).g,r1=textureLod(tN,q*vec2(16.,34.)+.63,max(l+5.1,0.)).b;
 gV=(a-.5)*.75+(b-.5)*.55;diffuseColor.rgb=${v3(k)}*(1.+.${o.v||13}*gV+.05*(e-.5)+.10*r1);roughnessFactor=clamp(roughnessFactor+.12*(e-.5)+.10*r1,.14,.6);}`+(o.frag||''),
 after:CORTO?`if(!isOrthographic){vec3 Vw=alMundo(V),N=alMundo(normal),T=normalize(vTg),B=cross(N,T),A=vec3(0.);float lb=length(B);B=lb>.05?B/lb:vec3(0.);float W=0.;for(int i=-2;i<=2;i++){float u=float(i),w=exp(-.42*u*u);vec3 R=reflect(-Vw,normalize(N+B*((u+gV*1.5)*${ab})));R-=N*min(0.,2.*dot(R,N));vec2 h=vec2(dot(normalize(R.xz+1e-5),normalize(Vw.xz+1e-5)),R.y-Vw.y);A+=amb(vWP,R)*(1.-.62*smoothstep(.70,.97,h.x)*smoothstep(.30,-.02,h.y)*smoothstep(.95,.70,abs(R.y)))*w;W+=w;}A/=W;
  // la sala es blanca y clara: sin esto, el acero saldría blanco. Lo muy claro se comprime y casi pierde el tinte
  float L=dot(A,vec3(.3,.5,.2)),b=${(E0V[1]*.3183).toFixed(4)};A=mix(vec3(L),A,.26)*(b*(1.-exp(-.95*L/b))/max(L,1e-4));radiance=A*uRoom*mix(1.,so,.85)*(1.-gS);}`:'',
 end:`if(uFr>.5){vec3 n=normal;vec2 v=-vViewPosition.xy;float b=texture2D(tN,vec2(vOP.x*7.,vOP.y*52.)).a,l=clamp(dot(n,normalize(vec3(-.30,.62,.80)))/.80,.25,1.35),g=.90+.20*exp(-pow((v.x+.008+v.y*.5)/.026,2.));gl_FragColor.rgb=mix(${v3(k)}*vec3(.93,.955,.975)*g*l*(.94+.12*b)*(1.-gS),vec3(.012,.013,.015),gI)*uRoom;}`})};
/* ----- las escalas ----- */
// lo grabado, en negro: gI, de 0 a 1; hw, medio ancho de una raya
const CALE={
 // regla: milímetros (de 0 a 157), con los centímetros escritos encima, y dieciseisavos de pulgada arriba
 reg:`if(vON.z>.7){vec2 p=vOP.xy*1000.-vec2(${CALK.D0.toFixed(1)},0.),fw=max(fwidth(p),vec2(.0001));float px=fw.x,hw=max(.060,.50*px),i1=step(-.3,p.x)*step(p.x,157.3),t=tick(p.x,1.,min(hw,.17),px)*step(p.y,1.75);t=max(t,tick(p.x,5.,hw,px)*step(p.y,2.55));t=max(t,tick(p.x,10.,hw*1.12,px)*step(p.y,3.35));t*=i1;
 const float HS=3.07;float k=floor(p.x/10.+.5);t=max(t,step(-.5,k)*step(k,15.5)*num(vec2((p.x-10.*k)/HS,(p.y-3.41)/HS),k,dFdx(p)/HS,dFdy(p)/HS)*ver(HS,fw));t=max(t,cm(vec2((p.x-154.6)/2.8,(p.y-3.30)/2.8),dFdx(p)/2.8,dFdy(p)/2.8)*ver(2.8,fw));
 float g=p.x/1.5875,n=floor(g+.5),m=abs(mod(n+.01,16.)-.01),h=m<.5?8.5:mod(m+.01,4.)<.5?9.0:9.35;t=max(t,tick(p.x,1.5875,min(hw*.9,.20),px)*step(h,p.y)*step(p.y,11.9)*step(-.3,p.x)*step(p.x,152.7));
 gI=t;gS=.55*exp(-abs(vOP.y*1000.)/.10)*step(uSl,vOP.x*1000.)*step(vOP.x*1000.,uSl+56.);}`,
 // nonio: 20 divisiones en 39 mm, numeradas de 0 a 10 cada dos
 non:`if(vON.z>.7){vec2 p=vOP.xy*1000.-vec2(${CALK.D0.toFixed(1)},0.),fw=max(fwidth(p),vec2(.0001));float px=fw.x,hw=max(.058,.50*px),i=floor(p.x/1.95+.5),ev=1.-step(.5,mod(i+.01,2.)),t=box(abs(p.x-i*1.95),hw,px)*step(-.5,i)*step(i,20.5)*step(-1.55-.8*ev,p.y);
 const float HV=2.55;float j=floor(p.x/3.9+.5);t=max(t,step(-.5,j)*step(j,10.5)*num(vec2((p.x-3.9*j)/HV,(p.y+4.87)/HV),j,dFdx(p)/HV,dFdy(p)/HV)*ver(HV,fw));gI=t;}`,
 // nonio de pulgadas, en el carril de arriba
 pul:`if(vON.z>.7){vec2 p=vOP.xy*1000.-vec2(${CALK.D0.toFixed(1)},0.),fw=max(fwidth(p),vec2(.0001));float px=fw.x,hw=max(.052,.50*px),i=floor(p.x/1.38906+.5),c=1.-step(.5,mod(i+.01,4.));gI=box(abs(p.x-i*1.38906),hw,px)*step(1.5,i)*step(i,8.5)*step(p.y,11.1+.65*c);}`};
const CALN='diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014),gI);metalnessFactor*=1.-gI;roughnessFactor=mix(roughnessFactor,.55,gI);';
/* ----- las piezas ----- */
const CAL=new THREE.Group(),CSL=new THREE.Group();CAL.add(CSL);{const YP=-41,Z0=.92,Z1=4.38,B=new Body(CAL),S=new Body(CSL),
 CR=[.560,.568,.575],BO_=[.462,.467,.472],PU=[.600,.606,.612],
 REG=CALM('r',CR,{frag:CALE.reg+CALN}),NON=CALM('n',CR,{frag:CALE.non+CALN}),PUG=CALM('u',CR,{frag:CALE.pul+CALN}),SAT=CALM('s',CR),BOC=CALM('b',BO_,{v:19,ab:.13,bl:2.6}),REC=CALM('f',PU,{v:10,ab:.10,bl:2.2,r:.22}),PUL=CALM('p',PU,{v:'06',ab:.12,bl:2.3,r:.22}),MOL=CALM('m',[.52,.525,.53],{v:'08',ab:.20}),NEG=mat('#0b0c0e',.6,0,{id:'caln'}),
 // contorno (mm): por los puntos marcados con 'c' la curva pasa sin esquina; los lados largos, en trozos de 4 mm, para que la luz tenga detalle
 suave=(P,n=7)=>{const N=P.length,R=[],u=(p,q)=>{const m=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[0]-p[0])/m,(q[1]-p[1])/m]};for(let i=0;i<N;i++){const a=P[(i+N-1)%N],b=P[i],c=P[(i+1)%N],d=P[(i+2)%N],cb=b.length>2,cc=c.length>2,L=Math.hypot(c[0]-b[0],c[1]-b[1]);R.push([b[0],b[1]]);
   if(cb||cc){const t0=cb?u(a,c):u(b,c),t1=cc?u(b,d):u(b,c);for(let j=1;j<n;j++){const t=j/n,h0=2*t**3-3*t*t+1,h1=t**3-2*t*t+t,h2=-2*t**3+3*t*t,h3=t**3-t*t;R.push([0,1].map(q=>h0*b[q]+h1*L*t0[q]+h2*c[q]+h3*L*t1[q]))}}else{const m=Math.round(L/4);for(let j=1;j<m;j++)R.push([0,1].map(q=>b[q]+(c[q]-b[q])*j/m))}}return R},
 // chapa de z0 a z1 con ese contorno y los cantos matados (b, mm); ba: cuánto baja su cara de arriba en cada x
 sol=(P,z0,z1,b=.12,ba=null,g=1)=>{const e=new THREE.ExtrudeGeometry(new THREE.Shape(suave(P).map(q=>new THREE.Vector2(q[0]/1000,q[1]/1000))),{depth:(z1-z0-2*b)/1000,bevelEnabled:true,bevelThickness:b/1000,bevelSize:b/1000,bevelOffset:-b/1000,bevelSegments:g}).translate(0,0,(z0+b)/1000);if(ba){const p=e.attributes.position;for(let i=0;i<p.count;i++)if(p.getZ(i)>(z0+z1)/2000)p.setZ(i,p.getZ(i)-ba(p.getX(i)*1000)/1000)}return crease(e,30)},
 // carril: sección [y, z] (mm) de x0 a x1, con las esquinas matadas
 car=(P,x0,x1,r=.16)=>perfil(redon(P.map(([y,z,q])=>[z/1000,y/1000,(q??r)/1000]),r/1000,1),(x1-x0)/1000,.0050,{b:.00014,a:12}).translate(x0/1000,0,0),
 // la punta de una boca: baja hacia la cara de medir. x: dónde empieza a bajar y dónde está la cara; h: cuánto baja
 baja=(xa,xb,h)=>x=>h*cl((x-xa)/(xb-xa),0,1);
 // la regla, con el canal de la varilla por detrás; la boca y la oreja fijas; los dos pasadores del final
 B.add(car([[-3,.9,.42],[-3,4.4,.42],[13,4.4,.42],[13,.9,.42],[6.6,.9,.05],[6.6,2.5,.05],[3.4,2.5,.05],[3.4,.9,.05]],-14,207),REG);
 B.add(sol([[0,-12.4],[0,YP+10.6],[-5.2,YP+10.6],[-5.2,-37.75],[-13.75,-7.6],[-14,-6.4],[-14,-2.9],[-.9,-2.9],[-.55,-3.6,'c'],[-.45,-4.4],[-.45,-12]],Z0,Z1),BOC).add(sol([[0,YP+10.6],[0,YP+.25],[-.35,YP-.02],[-4.55,YP+2.1],[-5.1,YP+2.9],[-5.2,-37.75],[-5.2,YP+10.6]],Z0,Z1,.10,baja(-5.2,0,2.3)),REC);
 B.add(sol([[-14,12.9],[-14,17.1],[-13.6,17.5],[-7.9,17.5],[-7.25,17.75,'c'],[-7,18.4],[-7,19.4],[-4,19.4],[-4,24.55],[-3.55,23.6,'c'],[-2,19.6,'c'],[-1,16,'c'],[-.6,12.9]],2.66,Z1,.10),BOC).add(sol([[-7,19.4],[-7,28.7],[-6.75,28.95],[-5.3,27],[-4,24.55],[-4,19.4]],2.66,Z1,.08,baja(-4,-7,1.30)),REC);
 for(const y of[.6,9.4])B.add(cyl(.00094,.0040,.00442,.00004,20),NEG,mul(MX(.2032,y/1000,0),AZ)).add(ring(.00094,.00118,.0043,.00444,.00003,24),PUL,mul(MX(.2032,y/1000,0),AZ));
 // la corredera: los dos carriles, con el canto en bisel hasta la regla; la boca y la oreja móviles; el apoyo del pulgar; el tornillo que la fija, y la varilla de profundidades
 S.add(car([[0,4.43,.01],[0,4.47,.01],[-4.75,5.75,.01],[-7.6,5.75],[-7.6,.05],[-3.1,.05],[-3.1,4.43,.05]],0,56),NON).add(car([[9.7,4.47,.01],[9.7,4.43,.01],[13.1,4.43,.05],[13.1,.05],[17.6,.05],[17.6,5.75],[13.9,5.75,.01]],4,60),PUG);
 S.add(sol([[0,-7.3],[.45,-7.7],[.45,-12],[0,-12.4],[0,YP+10.6],[5.2,YP+10.6],[5.2,-37.54],[12.9,-8.8,'c'],[13.3,-7.5],[13.3,-3.2],[0,-3.2]],Z0,Z1),BOC).add(sol([[0,YP+10.6],[0,YP+.25],[.35,YP-.02],[4.5,YP+2.1],[5.05,YP+2.9],[5.2,-37.54],[5.2,YP+10.6]],Z0,Z1,.10,baja(5.2,0,2.3)),REC);
 S.add(sol([[4.2,13.2],[4.2,17.55],[-5.9,17.55],[-6.75,17.8,'c'],[-7,18.4],[-7,19.4],[-10,19.4],[-10,24.4],[-10.45,23.6,'c'],[-12,19.6,'c'],[-13,16,'c'],[-13.4,13.2]],Z0,2.58,.10),BOC).add(sol([[-7,19.4],[-7,28.7],[-7.25,28.95],[-8.7,27],[-10,24.4],[-10,19.4]],Z0,2.58,.08,baja(-10,-7,1.15)),REC);
 {const X=47.6,P=[[X-4.75,-7.3],[X-4.75,-7.9]];for(let i=1;i<28;i++){const t=Math.PI*i/28;P.push([X-4.75*Math.cos(t),-7.9-4.55*Math.sin(t)])}P.push([X+4.75,-7.9],[X+4.75,-7.3]);S.add(sol(P,1.3,4.9,.55,null,4),PUL)}
 S.add(lathe([[.0019,.0174],[.0019,.01785],[.0013,.01805],[.0013,.0194]],.0001,28),PUL,MX(.0375,0,.00295)).add(lathe([[0,.0192],[.00228,.0192],[.00285,.0197],[.00285,.0233],[.00223,.0240],[0,.0240]],.0002,176,{mod:KN(44,.07),r0:.0026}),MOL,MX(.0375,0,.00295));
 S.add(sol([[135,3.6],[205.4,3.6],[205.8,4],[207,4],[207,6.4],[135,6.4]],1,2.3),PUL);
 // lo escrito: sin marcas, solo lo que hace falta
 const pal=(C,t,X,Y,h,z,g=.17)=>{const w=CALK.ancho(t,h)+1,H=h*1.5,k=36;C.add(new THREE.PlaneGeometry(w/1000,H/1000),mat('#ffffff',.55,0,{map:canvasTex(Math.round(w*k),Math.round(H*k),(x,a,b)=>{x.clearRect(0,0,a,b);x.scale(k,k);x.strokeStyle='#121417';CALK.traza(x,t,.5,H-h*.25,h,g)}),transparent:true,depthWrite:false,nocast:true,id:'cal'+t,order:3,uniforms:CALU,head:'uniform float uFr;',end:'if(uFr>.5)gl_FragColor.rgb=vec3(.012,.013,.015)*uRoom;'}),MX((X+w/2-.5)/1000,(Y+H/2-h*.25)/1000,z/1000))};
 pal(B,'INOX',CALK.D0+185,4.3,1.9,4.42);pal(B,'in',CALK.D0+156.6,7.35,1.45,4.42,.15);for(let i=1;i<7;i++)pal(B,i,CALK.D0+25.4*i+.75,7.35,1.45,4.42,.15);pal(S,'0,05 mm',45.4,-6.95,1.32,5.77,.15);pal(S,'1/128 in',34,14.6,1.25,5.77,.14);for(const i of[4,8])pal(S,i,CALK.D0+i*1.38906-.35,14.5,1.35,5.77,.14);
 B.done();S.done()}
const calSet=v=>{CSL.position.x=mm(v);CALU.uSl.value=v};
tag(CAL,'cal');
// en reposo, tumbado en la mesa; para medir, va a la pieza
const CAL_T=new THREE.Group();SC.add(CAL_T);CAL_T.add(CAL);
// el recuadro del nonio: del cero a la última raya, con las cifras de la regla y las del nonio. Centro (en el calibre, mm) y ancho
const NZ={x0:-2.4,x1:42.8,y:.62};const nzRect=(w,h,s)=>{const sx=Math.max(NZ.x1-NZ.x0,12.4*w/h);return {x:s+(NZ.x0+NZ.x1)/2,y:Math.min(NZ.y,7.2-sx*h/w/2),sx,sy:sx*h/w}};
