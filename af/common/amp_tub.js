/* ================= tubo de haz filiforme ================= */
// El de las fotos: ampolla de vidrio de 167 mm entre dos cuellos de plástico azul; dentro, el cañón, con la punta hacia arriba, y la escalerilla con sus cuatro travesaños. Sin marcas. Usa amp_base.js, amp_bob.js y wet.js
// Marco propio: x, el eje del tubo (el zócalo, a la derecha); y, arriba; el centro, el de la ampolla
// R: radio de la ampolla; t: grueso del vidrio; rc, xc: radio del cuello y dónde empieza; rz, xz: radio del capuchón y dónde empieza; xl: dónde acaba; XG: sitio del cañón; TR: radios de órbita que marcan los travesaños; zr: medio ancho de la escalerilla
const TB={R:.0837,t:.0018,rc:.0297,xc:.0817,xe:.2165,rz:.0386,xz:.2275,xl:.2755,XG:.055,TR:[.02,.03,.04,.05],zr:.0085};
const TBM={azu:mat('#23274f',.31,0,{grain:.000012,gs:.018,cloud:.22,scr:.22,id:'tba'}),cre:mat('#dcd9ce',.44,0,{grain:.000008,gs:.020,cloud:.2,scr:.16,id:'tbc'}),osc:mat('#0c0d1c',.62,0,{id:'tbo'}),jun:mat('#15172f',.55,0,{id:'tbj'}),ace:mat('#8f9294',.30,.85,{cloud:.35,scr:.30,id:'tbs'}),can:mat('#a3a6a8',.23,.95,{cloud:.40,scr:.35,id:'tbk'}),neg:mat('#2d2c2b',.42,.55,{cloud:.40,scr:.25,id:'tbn'}),per:mat('#3a2216',.18,0,{id:'tbp'})};
SKC.w=mat('#dfded8',.40,0,{cloud:.2,scr:.15,dust:.03,id:'skw'});
// bornes del zócalo, vistos de frente: [hacia la derecha, hacia arriba] (m)
const TBJ={K:[0,.0220,'w'],W:[-.0243,-.0012,'b'],A:[.0243,-.0012,'r'],H1:[-.0110,-.0196,'y'],H2:[.0110,-.0196,'y']};
/* ----- la ampolla ----- */
// media figura [x, r] y su normal: esfera que se cierra en cada cuello con una curva suave
const TBP=(()=>{const {R}=TB,xs=.0745,rs=Math.sqrt(R*R-xs*xs),rn=.0268,A=[],a0=Math.acos(xs/R);for(let i=0;i<=52;i++){const a=Math.PI-a0-(Math.PI-2*a0)*i/52;A.push([R*Math.cos(a),R*Math.sin(a),Math.cos(a),Math.sin(a)])}
 const c=[xs+(rs-rn)/(xs/R)*(rs/R),rn],e=[.0850,rn],Q=[];for(let i=1;i<=9;i++){const t=i/9,u=1-t,x=u*u*xs+2*u*t*c[0]+t*t*e[0],r=u*u*rs+2*u*t*c[1]+t*t*e[1],dx=2*u*(c[0]-xs)+2*t*(e[0]-c[0]),dr=2*u*(c[1]-rs)+2*t*(e[1]-c[1]),l=Math.hypot(dx,dr);Q.push([x,r,-dr/l,dx/l])}return [...Q.slice().reverse().map(q=>[-q[0],q[1],-q[2],q[3]]),...A,...Q]})();
const G_AMP=(()=>{const n=84,m=TBP.length,P=[],N=[],I=[];for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t);for(const [x,r,nx,nr] of TBP){P.push(x,r*c,r*s);N.push(nx,nr*c,nr*s)}}for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,a+1,b,b+1)}return geo(P,N,I)})();
// Se dibuja en dos veces. Primero, las caras de atrás: lo que hay al otro lado, desviado por las dos paredes (poco en el centro y mucho en el borde), y el reflejo de la pared del fondo, que es cóncava y lo da invertido. Encima, las caras de delante, con sus dos reflejos, el de la cara de fuera y el de la de dentro. En todos ellos se ven, además de la sala, los aros de las bobinas y los cuellos del tubo, calculados con sus medidas
const AMU={uAl:{value:new THREE.Vector4()},uIL:{value:new THREE.Matrix4()},uML:{value:new THREE.Matrix4()},uAr:{value:V3()},uAz:{value:V3()},uAy:{value:.006}};
{const w=E0V.map(v=>v/Math.PI),a=lin('#5e1f1b').toArray(),b=lin('#23274f').toArray();AMU.uAr.value.set(...w.map((v,i)=>v*(a[i]*1.1+.008)));AMU.uAz.value.set(...w.map((v,i)=>v*(b[i]*1.0+.012)))}
const AMG=`varying vec3 vW,vL,vN;uniform mat4 uIL,uML;uniform vec3 uAr,uAz;uniform float uAy;float gT;
const float RI=${HB.Ri.toFixed(5)},RO=${HB.Ro.toFixed(5)},ZE=${HB.e.toFixed(5)},HW=${(HB.w/2).toFixed(5)},KR=${(TB.R/(TB.R-TB.t)).toFixed(5)};
// lo que un rayo que sale de la ampolla se encuentra cerca: color y cuánto tapa. sp: lo que abarca un píxel, en radianes; gT: a qué distancia está
vec4 cosas(vec3 p,vec3 d,float sp){gT=9.;vec4 o=vec4(0.);vec3 q=p-vec3(0.,uAy,0.);
 float A=max(dot(d.xy,d.xy),1e-6),B=dot(q.xy,d.xy),C=dot(q.xy,q.xy)-RI*RI;
 if(C<0.){float s=(-B+sqrt(B*B-A*C))/A,z=q.z+d.z*s,k=clamp((HW-abs(abs(z)-ZE))/(s*sp+1e-5)+.5,0.,1.);if(k>0.){float ny=-(q.y+d.y*s)/RI;o=vec4(uAr*(.42+.62*(.5+.5*ny)),k);gT=s;}}
 {float g=sign(d.z),s=(g*(ZE-HW)-q.z)/(abs(d.z)>1e-5?d.z:1e-5);if(s>0.&&s<gT){float r=length(q.xy+d.xy*s),k=clamp(min(r-RI,RO-r)/(s*sp+1e-5)+.5,0.,1.);if(k>0.){o=vec4(mix(o.rgb*o.a,uAr*.40,k)/max(max(o.a,k),1e-3),max(o.a,k));if(k>.5)gT=s;}}}
 {float a=max(dot(d.yz,d.yz),1e-6),s=-dot(p.yz,d.yz)/a;if(s>0.){vec2 m=p.yz+d.yz*s;float dm=length(m),k=clamp((${TB.rc.toFixed(5)}-dm)/(s*sp+1e-5)+.5,0.,1.);if(k>0.){float e=s-sqrt(max(${(TB.rc**2).toFixed(8)}-dm*dm,0.)/a),x=abs(p.x+d.x*e);k*=clamp((x-${TB.xc.toFixed(5)})/(s*sp+1e-5)+.5,0.,1.)*step(x,.29);if(k>0.&&e<gT){float ny=(p.y+d.y*e)/${TB.rc.toFixed(5)};o=vec4(mix(o.rgb*o.a,uAz*(.30+.70*(.5+.5*ny)),k)/max(max(o.a,k),1e-3),max(o.a,k));if(k>.5)gT=e;}}}}
 return o;}
// lo que se refleja; lo que no son ventanas, algo rebajado: en las fotos el vidrio casi no vela lo que hay detrás
vec3 refl(vec3 P,vec3 d,float l,float sp){vec3 c=salaE(P,d,l);c*=mix(.52,1.45,smoothstep(1.1,5.,max(c.r,max(c.g,c.b))));vec4 o=cosas((uIL*vec4(P,1.)).xyz,normalize(mat3(uIL)*d),sp);return mix(c,o.rgb*.8,o.a);}
// si entre a y q (en el marco del tubo) se cruza un aro o un cuello, devuelve el punto que se ve justo al lado de su contorno; tp dice si ha hecho falta
bool tp;vec3 libre(vec3 a,vec3 q){tp=false;vec3 d=q-a;const vec2 N0=vec2(1.,0.);for(int i=0;i<6;i++){float z=(i<3?ZE:-ZE)+float(i<3?i-1:i-4)*HW,s=(z-a.z)/(abs(d.z)>1e-5?d.z:1e-5);if(s>1e-3&&s<1.){vec3 m=a+d*s;vec2 e=m.xy-vec2(0.,uAy);float r=length(e);if(r>RI-.0012&&r<RO+.0050){m.xy=vec2(0.,uAy)+e*((r<.5*(RI+RO)+.002?RI-.0024:RO+.0064)/r);d=(m-a)/s;tp=true;}}}
 float s=clamp(-dot(a.yz,d.yz)/max(dot(d.yz,d.yz),1e-6),0.,1.);if(s>1e-3){vec3 m=a+d*s;float x=abs(m.x),r=length(m.yz),n=(x>.2245?${TB.rz.toFixed(5)}:${TB.rc.toFixed(5)})+.0014;if(x>${(TB.xc-.0015).toFixed(5)}&&x<.277&&r<n){m.yz=(r>1e-4?m.yz/r:N0)*(n+.0014);d=(m-a)/s;tp=true;}}return a+d;}
// lo que se ve desde p, ya fuera de la ampolla, en la dirección d: el punto exacto de la mesa, de la pared o de un aro en el que cae, sacado de la imagen
vec3 fondo(vec3 p,vec3 d){vec3 a=(uIL*vec4(p,1.)).xyz,e=normalize(mat3(uIL)*d);vec4 o=cosas(a,e,.002);float t=1.6;bool h=o.a>.5&&gT<.30;
 if(h)t=gT;else{if(d.y<-1e-4){float s=p.y/-d.y;vec2 w=p.xz+d.xz*s;if(w.x>uTb.x&&w.x<uTb.z&&w.y>uTb.y&&w.y<uTb.w)t=s;}if(t>1.59&&d.z<-.05)t=clamp((uTb.y-.11-p.z)/d.z,.05,1.6);}
 vec3 q=p+d*t;if(uOr<.5){vec3 ojo=(uIL*vec4(uCm,1.)).xyz,l=(uIL*vec4(q,1.)).xyz;l=libre(ojo,h?mix(ojo,l,.97):l);if(tp){if(h)return tm(o.rgb);q=(uML*vec4(l,1.)).xyz;}}return bgAt(q,d,1e-4);}
`;
// el haz, reflejado en los bordes de la ampolla: su contorno y el paso a los dos cuellos. El que da la pared del fondo, otro aro más tenue dentro del haz, molesta y no se dibuja (BOR, en ampAt). uAl: el centro de la circunferencia del haz (x), su radio, el ángulo hasta el que llega y cuánto luce. Solo se distingue a oscuras (amp_sala.js)
const ARR=`uniform vec4 uAl;vec3 aroR(vec3 P,vec3 d){if(uAl.w<=0.)return vec3(0.);vec3 a=(uIL*vec4(P,1.)).xyz,e=normalize(mat3(uIL)*d);float s=-a.z/(abs(e.z)<1e-3?1e-3:e.z);vec2 X=a.xy+e.xy*s-vec2(uAl.x,0.);float l=length(X),q=abs(l-uAl.y),w=fwidth(l)+.0007,f=atan(X.y,X.x);if(f<-.02)f+=6.2832;return s>0.&&s<.17?vec3(1.,.15,.01)*(uAl.w*(1.-smoothstep(-.06,.06,f-uAl.z))*(1.6*exp(-q*q/(w*w))+.30*exp(-q/(w*5.)))):vec3(0.);}
`;
const ampAt=()=>wetMat({side:THREE.BackSide,depthWrite:false,vertexShader:WVC,uniforms:Object.assign({},AMU),fragmentShader:WETG+PINTA(AMG+ARR,`
vec3 V=uOr>.5?uVd:normalize(vW-uCm),N=normalize(vN);float c=dot(V,N);if(c<0.){N=-N;c=-c;}c=clamp(c,.002,1.);float s=sqrt(1.-c*c);
// desviación al cruzar las dos paredes; más allá del borde de la superficie de dentro, el rayo se refleja en ella
float t1=asin(s),g1=asin(s*.66667),g2=asin(min(s*KR*.66667,1.)),D=s*KR<1.?2.*(asin(s*KR)-g2-t1+g1):3.14159-2.*g2-2.*(t1-g1);
vec3 d=normalize(V*cos(D)+(N-V*c)/s*sin(D));float F=fres(c,.043),F2=2.*F/(1.+F),T=1.-F2;
vec3 b=fondo(vW,d),R=reflect(V,N),E=vW+R*(2.*${TB.R.toFixed(5)}*c);vec3 r=tm(sua(refl(E,R,max(1.,lR),.004+.02*lR)));
float bo=.25*smoothstep(.86,.95,s)+.75*smoothstep(.935,.966,s)*(1.-smoothstep(.970,.983,s))+.70*smoothstep(.988,1.,s);b*=mix(vec3(.985,.99,.985),vec3(.60,.61,.60),min(bo,1.));
return vec4(enc(b*T*T+r*F2*T*(1.-.12*smoothstep(.85,1.,s))+aroR(vW,R)*(F2*max(smoothstep(.0735,.0760,abs(vL.x)),smoothstep(.86,.95,s)))),1.);`)});
const ampDe=()=>wetMat({side:THREE.FrontSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:WVC,uniforms:Object.assign({tN:{value:NOISE}},AMU),fragmentShader:WETG+PINTA('uniform sampler2D tN;'+AMG,`
vec3 V=uOr>.5?uVd:normalize(vW-uCm),N=normalize(vN);float c=-dot(V,N);if(c<0.){N=-N;c=-c;}c=clamp(c,.002,1.);float s=sqrt(1.-c*c),F=fres(c,.043),G=F*(1.-F)*(1.-F);
// la cara de dentro da un segundo reflejo, algo corrido
vec3 u=(V+N*c)/max(s,1e-3);float de=2.*(asin(min(s*KR*.66667,1.))-asin(s*.66667)),k=cos(de),z=sin(de);
vec3 r=tm(sua(refl(vW,N*c+u*s,max(.6,lR),.004+.02*lR)))*F+tm(sua(refl(vW,N*(c*k-s*z)+u*(c*z+s*k),max(.6,lR),.004+.02*lR)))*G;
vec4 nz=texture2D(tN,vec2(vL.x*3.7+vL.z*2.9,vL.y*3.9));float v=.010*(.4+1.3*nz.g+.9*nz.b);
return vec4(vec3(.80,.82,.82)*v+addL(r*(1.-.12*smoothstep(.85,1.,s))),v);`)});
/* ----- el haz: una cinta de luz que siempre mira a la cámara ----- */
const HZN=176;
function hazLuz(par){const P=new Float32Array(HZN*6),T=new Float32Array(HZN*6),A=new Float32Array(HZN*4),I=[];for(let i=0;i<HZN;i++){A[4*i]=-1;A[4*i+2]=1}for(let i=0;i<HZN-1;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new THREE.BufferGeometry(),at=(a,n)=>{const q=new THREE.BufferAttribute(a,n);q.setUsage(THREE.DynamicDrawUsage);return q};const aP=at(P,3),aT=at(T,3),aA=at(A,2);g.setAttribute('position',aP);g.setAttribute('tg',aT);g.setAttribute('of',aA);g.setIndex(I);
 const u={uR:{value:.0005},uR1:{value:.0008},uAm:{value:0},uH:{value:800}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,
  // la cinta mide de ancho siete veces el haz; de lejos, nunca menos de lo que se distingue
  vertexShader:'attribute vec3 tg;attribute vec2 of;uniform float uR,uR1,uH;varying vec2 vU;void main(){vec4 q=modelViewMatrix*vec4(position,1.);vec3 t=(modelViewMatrix*vec4(tg,0.)).xyz,v=projectionMatrix[3][3]>.5?vec3(0.,0.,-1.):normalize(q.xyz),s=cross(t,v);s/=max(length(s),1e-6);float px=2./(uH*projectionMatrix[1][1])*(projectionMatrix[3][3]>.5?1.:-q.z),r=max(mix(uR,uR1,of.y),px*.92);q.xyz+=s*of.x*r*7.;vU=vec2(of.x*7.,of.y);gl_Position=projectionMatrix*q;}',
  fragmentShader:'uniform float uAm;varying vec2 vU;void main(){float x=vU.x*vU.x,k=exp(-x*.95),h=exp(-x*.115)*(1.-abs(vU.x)/7.),a=uAm*mix(1.,.86,vU.y);vec3 c=mix(vec3(1.,.36,.05),vec3(1.,.70,.40),k*k);float al=clamp(a*(k*.97+h*.30),0.,1.);gl_FragColor=vec4(c*al,al);}'}),q=new THREE.Mesh(g,m);q.frustumCulled=false;q.layers.set(6);q.renderOrder=1;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};par.add(q);
 const Z=new THREE.Vector2();q.onBeforeRender=r=>{const t=r.getRenderTarget();u.uH.value=t?t.height:r.getDrawingBufferSize(Z).y};
 return {q,u,pon(L){const n=Math.min(HZN,L.length),pas=(L.length-1)/(n-1);for(let i=0;i<n;i++){const a=L[Math.round(i*pas)],b=L[Math.max(0,Math.round(i*pas)-1)],c=L[Math.min(L.length-1,Math.round(i*pas)+1)];let x=c[0]-b[0],y=c[1]-b[1];const l=Math.hypot(x,y)||1;x/=l;y/=l;for(const k of[6*i,6*i+3]){P[k]=a[0];P[k+1]=a[1];P[k+2]=0;T[k]=x;T[k+1]=y;T[k+2]=0}A[4*i+1]=A[4*i+3]=i/(n-1)}g.setDrawRange(0,6*(n-1));aP.needsUpdate=aT.needsUpdate=aA.needsUpdate=true}}}
// mancha de luz redonda, siempre de cara: col, color; pon(x, y, tamaño, intensidad)
const manchaL=(par,col)=>{const u={uC:{value:V3(...col)},uAm:{value:0},uS:{value:.004}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,vertexShader:'uniform float uS;varying vec2 vU;void main(){vU=position.xy;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy*uS;q.z+=.0030;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 uC;uniform float uAm;varying vec2 vU;void main(){float r=dot(vU,vU);if(r>1.)discard;float k=exp(-r*22.),h=exp(-r*5.)*(1.-r),a=clamp(uAm*(k+.42*h),0.,1.);gl_FragColor=vec4(mix(uC,vec3(1.),k*.45)*a,a);}'}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.layers.set(6);q.renderOrder=1.5;q.userData.noFit=q.userData.noFis=true;q.frustumCulled=false;q.raycast=()=>{};q.visible=false;q.userData.cjt=[-.012,-.012,-.012,.012,.012,.012];par.add(q);return {q,pon(x,y,s,a){q.visible=a>.004;q.position.set(x,y,0);u.uS.value=s;u.uAm.value=a}}};
/* ----- el tubo entero ----- */
// O: el aparato en el que va puesto (las bobinas); yt: altura de su eje; cl: clavijas {K, W, A, H1, H2: [color, hacia dónde sale el cable]}
function tuboHaz(O,yt,cl={}){const {R,rc,xc,xe,rz,xz,xl,XG,TR,zr}=TB,G=new THREE.Group();O.g.add(G);G.position.y=yt;const B=new Cuerpo(G),T={G,B,cl:{}},X=MX(0,0,0,0,0,-Math.PI/2),Y=MX(0,0,0,0,0,Math.PI/2); // X: el eje de un torneado, a la derecha; Y, a la izquierda
 // cuellos y capuchones; dentro del cuello, el fondo oscuro
 const cue=q=>[[rc-.0017,.1020],[rc-.0017,xc],[rc,xc],[rc,xe],[rz,xz],[rz,xl-.0006,.0050],...q];
 B.add(lathe(cue([[.0350,xl],[.0342,xl-.0008],[0,xl-.0008]]),.0008,72,{cell:.011,fs:4}),TBM.azu,X).add(lathe(cue([[0,xl]]),.0008,72,{cell:.011,fs:4}),TBM.azu,Y);for(const m of[X,Y])B.add(lathe([[0,.0930],[rc-.0015,.0930]],.0001,40),TBM.osc,m);
 // junta de las dos mitades de plástico
 for(const m of[X,Y])for(const s of[-1,1]){const a=(s>0?48:228)*DEG;for(const [r,x0,x1] of[[rc,xc+.0010,xe-.0010],[rz,xz+.0010,xl-.0050]])B.add(rbox(x1-x0,.0003,.00026,.0001,.05,1),TBM.jun,mul(MX(m===X?(x0+x1)/2:-(x0+x1)/2,0,0),MX(0,0,0,a),MX(0,r-.00008,0)))}
 // zócalo: placa clara con el esquema del tubo y sus cinco bornes
 const F=T.F=mul(MX(xl-.0006,0,0),MX(0,0,0,0,Math.PI/2));B.add(lathe([[.0338,-.0010],[.0338,.0002],[0,.0002]],.0003,56),TBM.cre,mul(F,AZ));
 for(const [n,[h,v,c]] of Object.entries(TBJ)){hemb(B,mul(F,MX(h,v,.0002)),c);if(cl[n])T.cl[n]=clav(B,mul(F,MX(h,v,.0020)),...cl[n])}
 rotulo(B,.0660,.0660,14,(x,W,H)=>{const U=v=>W/2+v,V=v=>H/2-v,ln=(...p)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](U(q[0]),V(q[1])));x.stroke()};x.strokeStyle=x.fillStyle='#24272b';x.lineJoin=x.lineCap='round';x.lineWidth=.62;
  // ampolla
  x.beginPath();x.moveTo(U(-2.6),V(-15.2));x.bezierCurveTo(U(-5.6),V(-14.6),U(-7.6),V(-12),U(-7.6),V(-8.6));x.lineTo(U(-7.6),V(3.4));x.arc(U(0),V(3.4),7.6,Math.PI,0);x.lineTo(U(7.6),V(-8.6));x.bezierCurveTo(U(7.6),V(-12),U(5.6),V(-14.6),U(2.6),V(-15.2));x.stroke();
  x.lineWidth=1.05;for(const s of[-1,1]){ln([s*1.5,-2.2],[s*5.0,-2.2]);ln([s*1.5,-4.9],[s*5.0,-4.9])}x.lineWidth=.62;ln([5.0,-2.2],[17.4,-1.2]);ln([-5.0,-4.9],[-17.4,-3.4]); // ánodo y cilindro de Wehnelt
  x.lineWidth=1.05;x.beginPath();x.arc(U(0),V(-11.6),4.4,Math.PI*1.08,Math.PI*1.92);x.stroke();x.lineWidth=.62;ln([-4.2,-10.6],[-9.6,-10.6],[-9.6,20.6],[-6.6,21.4]); // cátodo
  x.lineWidth=.95;x.beginPath();x.moveTo(U(-2.1),V(-19.2));x.lineTo(U(-2.1),V(-11.8));x.arc(U(0),V(-11.8),2.1,Math.PI,0);x.lineTo(U(2.1),V(-19.2));x.stroke();ln([-2.1,-19.2],[-4.4,-19.2]);ln([2.1,-19.2],[4.4,-19.2]); // caldeo
  x.textBaseline='alphabetic';tx(x,'0',U(-12.6),V(20.2),4.0,'center',500);tx(x,'−50 V',U(-23.4),V(8.0),3.7,'center',500);tx(x,'+250 V',U(22.6),V(8.0),3.7,'center',500);tx(x,'6,3 V ∼',U(0),V(-24.6),3.5,'center',500)},'tbz',mul(F,MX(0,0,.00035)));
 B.done();
 /* dentro de la ampolla: se dibuja en la segunda pasada, delante de lo que se ve a través del vidrio */
 const N=T.N=new Cuerpo(G);for(const s of[-1,1])N.add(cyl(.00042,-.0932,.0932,.0001,8),TBM.ace,mul(MX(0,0,s*zr),X));
 // cañón: cilindro de chapa brillante con la punta en cono, y su base; una tira soldada con dos puntos lo cuelga de la escalerilla
 N.add(lathe([[0,-.0216],[.0067,-.0216],[.0073,-.0211],[.0073,-.0157],[.0069,-.0154],[.0069,-.0151],[.0070,-.0148],[.0070,-.0074],[.0067,-.0070],[.0057,-.0067],[.0012,-.0008],[.0011,-.0004],[.0005,-.0004],[.0004,-.0010],[0,-.0010]],.0002,44),TBM.can,MX(XG,0,0)).add(lathe([[.0052,-.02163],[0,-.02163]].reverse(),.0001,24),TBM.osc,MX(XG,0,0));
 N.add(rbox(.0026,.0146,.0004,.0001,.006,1),TBM.ace,MX(XG,-.0080,.0073)).add(rbox(.0026,.0004,.0018,.0001,.006,1),TBM.ace,MX(XG,-.0007,.0080));for(const y of[-.0100,-.0128])N.add(lathe([[0,.00001],[.0007,.00001]].reverse(),.0001,14),TBM.osc,mul(MX(XG,y,.00752),AZ));
 // de la escalerilla al pie de vidrio: dos pletinas, un travesaño, la escuadra que sujeta la base y los hilos de las conexiones
 for(const q of[-1,1])N.add(rbox(.0225,.0005,.0022,.0002,.008,1),TBM.neg,MX(.0635,.0002,q*zr));N.add(rbox(.0024,.0005,2*zr+.0020,.0002,.008,1),TBM.neg,MX(.0738,.0002,0)).add(rbox(.0026,.0190,.0006,.0002,.008,1),TBM.neg,MX(.0702,-.0094,-.0016)).add(rbox(.0044,.0038,.0005,.0002,.008,1),TBM.neg,MX(XG+.0052,-.0170,-.0056));
 for(const [y,z] of[[-.0186,-.0022],[-.0178,-.0010]])N.add(cyl(.00038,XG+.0060,.0712,.0001,8),TBM.ace,mul(MX(0,y,z),X));
 for(const q of[-1,0,1])N.add(tube([[.0738,.0001,q*.0052],[.0762,-.0002,q*.0040],[.0800,-.0010,q*.0016],[.0850,-.0012,q*.0014],[.0932,-.0012,q*.0014]],.00036,14,6),TBM.ace);N.add(lathe([[0,-.0028],[.0016,-.0023],[.0028,0],[.0020,.0020],[0,.0026]],.0012,20),TBM.per,mul(MX(.0800,-.0012,0),X));
 // en el otro cuello, el aro de alambre que centra la escalerilla
 N.add(new THREE.TorusGeometry(.0228,.0004,6,60),TBM.ace,MX(-.0824,0,0,0,Math.PI/2)).add(cyl(.0004,-.0228,.0228,.0001,8),TBM.ace,mul(MX(-.0824,0,0),MX(0,0,0,Math.PI/2)));N.done();
 // travesaños, cada uno con su luz: brillan cuando el haz da en ellos
 T.tr=TR.map(r=>{const u={uGl:{value:0}},b=new Cuerpo(G);b.add(lathe([[0,-.0102],[.0005,-.0102],[.0009,-.0094],[.0010,-.0060],[.0010,.0060],[.0009,.0094],[.0005,.0102],[0,.0102]],.0002,12),mat('#dde3cb',.78,0,{grain:.00006,gs:.004,cloud:.3,id:'tbt',uniforms:u,head:'uniform float uGl;',frag:'totalEmissiveRadiance+=vec3(.16,1.35,.38)*uGl;'}),mul(MX(XG-2*r,.0011,0),AZ));b.done();return {R:r,u,b}});
 for(const b of[N,...T.tr.map(t=>t.b)])for(const q of b.g.children)q.layers.set(6);
 /* vidrio */
 T.A=[[ampAt(),0],[ampDe(),2]].map(([m,o])=>{const q=wetMesh(G,G_AMP,m,o);q.userData.noFis=true;q.onBeforeRender=()=>{AMU.uML.value.copy(q.matrixWorld);AMU.uIL.value.copy(q.matrixWorld).invert()};return q});AMU.uAy.value=HB.y-yt;
 /* luz: haz, manchas donde da y resplandor del cátodo */
 T.H=hazLuz(G);T.ver=manchaL(G,[.42,1.,.52]);T.man=manchaL(G,[1.,.52,.16]);T.cat=manchaL(G,[1.,.44,.10]);
 // para pinchar en ella
 {const e=new THREE.Mesh(new THREE.SphereGeometry(R,20,14),new THREE.MeshBasicMaterial({visible:false}));e.userData={pick:true,k:'tub',noFit:true,noFis:true};G.add(e);T.pk=e}
 // perfil del cañón a una altura y (negativa) bajo su punta
 const canR=y=>y>=0?.0011:y>-.0067?.0011+(-y/.0067)*.0046:y>-.0154?.0070:.0073;
 // Trayectoria: sale del cañón hacia arriba y gira hacia la escalerilla. Se corta al dar en un travesaño, en el vidrio o, tras la vuelta completa, en el propio cañón. r: radio de la órbita (m); foc: lo que se ensancha el haz
 T.tray=(r,foc)=>{const RG=R-TB.t,pts=[[XG,.0004]];let end={t:'gun'};
  if(!isFinite(r)||r>4){const y=Math.sqrt(RG*RG-XG*XG);for(let i=1;i<=24;i++)pts.push([XG,.0004+(y-.0004)*i/24]);return {pts,end:{t:'glass',p:[XG,y]},len:y}}
  const tol=.0009+.0011*foc,xc=XG-2*r,dphi=Math.min(.05,.012/Math.max(r,.004));let len=0;
  for(let ph=dphi;ph<2*Math.PI+dphi;ph+=dphi){let f=Math.min(ph,2*Math.PI),x=XG-r+r*Math.cos(f),y=r*Math.sin(f);
   if(Math.hypot(x,y)>RG){let lo=ph-dphi,hi=f;for(let k=0;k<14;k++){const m=(lo+hi)/2;Math.hypot(XG-r+r*Math.cos(m),r*Math.sin(m))>RG?hi=m:lo=m}x=XG-r+r*Math.cos(lo);y=r*Math.sin(lo);pts.push([x,y]);len=r*lo;end={t:'glass',p:[x,y]};break}
   if(ph-dphi<Math.PI&&f>=Math.PI){const k=TR.findIndex(q=>Math.abs(xc-(XG-2*q))<tol);if(k>=0&&xc>-(RG-.003)){pts.push([xc,.0016]);len=r*Math.PI;end={t:'rung',k,dx:xc-(XG-2*TR[k]),tol};break}}
   if(f>Math.PI&&y>-.0216&&Math.abs(x-XG)<canR(y)){pts.push([x,y]);len=r*f;end={t:'gun',p:[x,y]};break}
   pts.push([x,y]);len=r*f;if(f>=2*Math.PI)break}
  return {pts,end,len}};
 // s: {r, amp, foc, heat}: radio de la órbita, lo que se ve el haz (0 a 1), su anchura y lo caliente que está el cátodo
 T.pon=s=>{const a=s.amp;T.cat.pon(XG,-.0196,.0085,.55*s.heat);for(const t of T.tr)t.u.uGl.value=0;T.ver.pon(0,0,1,0);T.man.pon(0,0,1,0);if(a<.02){T.H.q.visible=false;T.P=null;return}
  const P=T.P=T.tray(s.r,s.foc),r0=.00042*s.foc,r1=r0+Math.min(.00036,.0012*P.len)*s.foc,e=P.end;T.H.pon(P.pts);T.H.u.uR.value=r0;T.H.u.uR1.value=r1;T.H.u.uAm.value=Math.min(1,.30+.80*a);T.H.q.visible=true;
  if(e.t==='rung'){const t=T.tr[e.k],g=Math.exp(-Math.pow(e.dx/(e.tol*.62),2));t.u.uGl.value=(.35+.65*a)*(.22+.78*g)*1.5;T.ver.pon(XG-2*t.R+e.dx*.6,.0016,.0062*(.8+.5*g),Math.min(1,(.30+.70*a)*(.28+.72*g)))}
  else if(e.p)T.man.pon(e.p[0],e.p[1],e.t==='glass'?.0060:.0040,(e.t==='glass'?.50:.30)*a)};
 T.sal=n=>O.sal(enM(G.matrix,T.cl[n]));T.cen=()=>G.getWorldPosition(V3());
 T.vista=()=>[T.cen(),TALL?.50:.36,O.g.rotation.y,.07];return T}
