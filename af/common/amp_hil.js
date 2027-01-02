/* ================= aros de hilo, espira a espira ================= */
// Las bobinas de aro de Campo magnético y de Carga específica, con el hilo medido en las fotos. El hilo va en capas apretadas y cada capa descansa en los surcos de la de debajo, corrida medio paso. Por eso las dos caras son tan distintas: en la cilíndrica los hilos van juntos y se ven muy finos; en las laterales asoma una capa sí y otra no, y entre dos hilos queda un surco oscuro con el de la capa hundida al fondo
// Cada hilo que se ve es un tubo de verdad, con el trozo de contorno que no le tapan sus vecinos: por eso tiene relieve de perfil y de cerca. El hueco que quede entre dos lo cierra un alma oscura, que es también la que da sombra
// uv.x: ángulo alrededor del hilo, más π (0, hacia +x; π/2, hacia fuera del aro); uv.y: metros a lo largo, más 0,2 y más dos por el número de hilo. La normal de la malla es la de la cara, no la del hilo: así la luz calculada no cambia de un lado a otro de cada hilo, que de lejos salía a puntos; la del hilo sale de uv.x
// Orden de los hilos: la capa de dentro (los de en medio y las dos esquinas, +x y −x), las demás capas (+x y −x) y la de fuera
// R: radio medio; n: hilos de las capas que asoman (las otras llevan uno menos); c: capas (impar); d: paso entre hilos; q: paso entre capas, partido por d; W: parte del paso que ocupa el hilo; NA: tramos por vuelta; to: cuánto se tuerce un hilo, partido por d. El aro va alrededor del eje x, con la costura abajo
function aroHil({R,n,c,d,q=.84,W=.985,NA=132,to=1}){const rh=d/2*W,dy=q*d,P=[],N=[],U=[],I=[],rj=[],az=k=>{const s=Math.sin(k*127.1+11.7)*43758.5453;return s-Math.floor(s)},CS=Array.from({length:NA+1},(_,i)=>{const t=i/NA*2*Math.PI;return [-Math.cos(t),Math.sin(t),t]});let id=0;
 // un hilo: centro (x, y) en la sección; a0 y a1: entre qué ángulos se ve (°); m: tramos; o: hacia dónde da, para torcerlo
 const hilo=(x,y,a0,a1,m,ox,oy,k)=>{const b=P.length/3,k0=ox&&oy,h=[1,2,3,4,5].map(j=>az(id*7.3+j)*2-1),f=[2,3,5,8].map((w,j)=>[w+Math.floor(az(id*3.1+j)*3),az(id*5.7+j)*6.283,[.42,.30,.18,.10][j]]),g=t=>f.reduce((s,[w,p,e])=>s+e*Math.cos(w*t+p),0);
  for(let i=0;i<=NA;i++){const [cy,cz,t]=CS[i],e=k*d*to*(.55*h[0]+.75*g(t)),l=.018*d*to*(h[1]+g(t+1.7)),X=x+ox*e+oy*l,Y=y+oy*e+ox*l;for(let j=0;j<=m;j++){const a=(a0+(a1-a0)*j/m)*DEG,u=Math.cos(a),v=Math.sin(a),r=R+Y+rh*v;P.push(X+rh*u,r*cy,r*cz);const p=k0?Math.max(0,u*Math.sign(ox)):Math.abs(ox),w=k0?Math.max(0,v*Math.sign(oy)):Math.abs(oy),l0=Math.hypot(p,w)||1,nx=p*Math.sign(ox)/l0,ny=w*Math.sign(oy)/l0;N.push(nx,ny*cy,ny*cz);U.push(a+Math.PI,t*R+.2+2*id)}}
  for(let i=0;i<NA;i++)for(let j=0;j<m;j++){const A=b+i*(m+1)+j,C=A+m+1;I.push(A,C,A+1,A+1,C,C+1)}rj.push([b,NA+1,m+1,-1]);id++};
 const L=(c-1)/2;for(let k=0;k<c;k++){const y=(k-L)*dy,imp=k%2,m=n-imp,x=i=>(i-(m-1)/2)*d,s=k===c-1?1:k===0?-1:0;
  if(s){const a=s>0?0:180;for(let i=1;i<m-1;i++)hilo(x(i),y,a-2,a+182,6,0,s,.030);
   // las esquinas: las tapa el hilo de al lado y el primero de la capa hundida
   if(s>0){hilo(x(m-1),y,-118,182,10,.7,.7,.035);hilo(x(0),y,-2,298,10,-.7,.7,.035)}else{hilo(x(m-1),y,-182,118,10,.7,-.7,.035);hilo(x(0),y,62,362,10,-.7,-.7,.035)}continue}
  const e=imp?62:122,w=imp?4:8,z=imp?.030:.060;hilo(x(m-1),y,-e,e,w,1,0,z);hilo(x(0),y,180-e,180+e,w,-1,0,z)}
 const g=geo(P,N,I,U);g.userData.rj=rj;
 // el alma: un anillo macizo cuyas caras pasan por el centro de los hilos de fuera
 const a=(n-2)/2*d,b=L*dy,K=66,p=[],o=[],v=[],ii=[],rk=[];for(const [x0,y0,x1,y1,nx,ny] of[[-a,b,a,b,0,1],[a,-b,-a,-b,0,-1],[a,b,a,-b,1,0],[-a,-b,-a,b,-1,0]]){const s=p.length/3;for(let i=0;i<=K;i++){const t=i/K*2*Math.PI,cy=-Math.cos(t),cz=Math.sin(t);for(const [x,y] of[[x0,y0],[x1,y1]]){p.push(x,(R+y)*cy,(R+y)*cz);o.push(nx,ny*cy,ny*cz);v.push(0,0)}if(i<K){const A=s+2*i;ii.push(A,A+1,A+2,A+1,A+3,A+2)}}rk.push([s,K+1,2,1])}
 const al=geo(p,o,ii,v);al.userData.rj=rk;return {g,al,n:id}}
// alma del haz
const hilAl=mat('#1c0604',.62,0,{id:'hal'});
// El esmalte, transparente y rojizo sobre el cobre. En las fotos se ven tres cosas: el brillo del barniz, blanco y estrecho, donde el hilo devuelve una luz de la sala; alrededor, el reflejo del cobre teñido por el esmalte, rojo vivo; y el resto, granate oscuro, que en los surcos se queda en un rojo casi negro porque la luz rebota varias veces entre hilos
// id; ej: 'x' o 'z', el eje del aro en el marco de la pieza; ce: su centro ahí; xa: distancia al plano del aro, a lo largo del eje, si no es la coordenada sin más; y las medidas de aroHil
// De cerca, cada punto se sombrea con el ángulo que ocupa en su hilo. De lejos, un píxel abarca buena parte de un hilo, y mirar un solo punto da aguas (rayas en diagonal que corren al mover la vista): entonces se promedian cuatro puntos del perfil de la cara, repartidos por el ancho del píxel, y si un hilo no llega a los dos píxeles, por el hilo entero
const hilMat=(id,{ej='x',ce=[0,0,0],xa,R,n,c,d,q=.84,W=.985,col='#8f1b1a',met=.92,ro=.17,br=1})=>{const F=v=>v.toFixed(6),A=ej==='x'?'vec3(1.,0.,0.)':'vec3(0.,0.,1.)',L=(c-1)/2,cua=f=>[0,1,2,3].map(f).join('');return mat(col,ro,met,{id,uv:true,nocast:true,uniforms:{uFi:FINO,uPx:{get value(){return LODV.a}},uPo:{get value(){return LODV.o||.0005}}},
 head:`uniform float uFi,uPx,uPo;uniform mat4 modelMatrix;
// hT: a lo largo del hilo; hN: hacia dónde mira la cara; hX: a lo ancho de la cara; hE: la normal de verdad en este punto; hU: sitio a lo ancho, en pasos de hilo; hP: ancho del píxel, igual; hZ: cuánto cuenta el promedio
vec3 hT,hN,hX,hE,hV;float hO=1.,hL=0.,hU=0.,hP=0.,hZ=0.,hD=0.,hJ=0.,hG=1.;
float hz(float x){return fract(sin(x*12.9898)*43758.5453);}
float hzs(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(hz(i),hz(i+1.),f)-.5;}
// lo que deja ver cada hilo según lo que se aparta (co, coseno) de hacia donde mira la cara: los de la cara cilíndrica, juntos; los que asoman en la lateral; y los hundidos
float hAo(float co,float hu){return hu>.5?.13+.33*smoothstep(.40,1.,co):hL>.5?.18+.82*smoothstep(-.35,.62,co):.11+.89*smoothstep(.02,.84,co);}
// el perfil de la cara en el punto u: seno del ángulo que ocupa en su hilo, y si es de los hundidos
vec2 hPf(float u){if(hL<.5)return vec2(clamp((fract(u)-.5)*${F(2/W)},-.99,.99),0.);float y=(fract(u*${F(.5/q)}+${F(L%2?0:.5)})-.5)*${F(2*q)},k=abs(y);return k<.5?vec2(clamp(y*${F(2/W)},-.99,.99),0.):vec2((k-${F(q)})*sign(y)*2.,1.);}
// Cuatro puntos del perfil, repartidos por el ancho del píxel, de una vez: su normal es hN·hc + hX·hx; ho, lo que deja ver cada uno; hw, cuánto se ve desde aquí
vec4 hc,hx,ho,hw;void hQu(){vec4 u=hU+vec4(-1.5,-.5,.5,1.5)*.25*hP;if(hL<.5){hx=clamp((fract(u)-.5)*${F(2/W)},-.99,.99);hc=sqrt(1.-hx*hx);ho=.11+.89*smoothstep(.02,.84,hc);}else{vec4 y=(fract(u*${F(.5/q)}+${F(L%2?0:.5)})-.5)*${F(2*q)},k=abs(y),e=step(.5,k);hx=mix(clamp(y*${F(2/W)},-.99,.99),(k-${F(q)})*sign(y)*2.,e);hc=sqrt(1.-hx*hx);ho=mix(.18+.82*smoothstep(-.35,.62,hc),.13+.33*smoothstep(.40,1.,hc),e);}hw=smoothstep(-.05,.35,hc*dot(hN,hV)+hx*dot(hX,hV))+.02;}`,
 frag:`
{vec3 p=vOP-vec3(${ce.map(F).join(',')}),A=${A};float x=${xa||(ej==='x'?'p.x':'p.z')},id=floor(vUU.y*.5),sl=vUU.y-.2-2.*id,ph=vUU.x-3.14159265;vec3 ra=p-A*dot(p,A);float rr=length(ra);mat3 M=mat3(viewMatrix)*mat3(modelMatrix);vec3 a=normalize(M*A),b=normalize(M*(ra/rr));hT=normalize(cross(a,b));vec2 cs=vec2(cos(ph),sin(ph));hE=normalize(a*cs.x+b*cs.y);
// qué hilo es, por su número: de la cara lateral (la), de la cilíndrica (cy) o de una esquina (los dos), y si es de los hundidos (hu); sg: hacia qué lado da
float la=1.,cy=1.,hu=0.,j=id;vec2 sg=vec2(1.);if(id>${(n-.5).toFixed(1)}&&id<${(n+2*(c-2)-.5).toFixed(1)}){j-=${n}.;cy=0.;sg.x=mod(j,2.)<.5?1.:-1.;hu=mod(floor(j*.5)+1.,2.);}else{sg.y=-1.;if(id>${(n-.5).toFixed(1)}){j-=${n+2*(c-2)}.;sg.y=1.;}la=step(${(n-2.5).toFixed(1)},j);sg.x=j<${(n-1.5).toFixed(1)}?1.:-1.;}hL=la*max(1.-cy,step(cs.y*sg.y,cs.x*sg.x));
hN=hL>.5?a*sg.x:b*sg.y;hX=hL>.5?b:a;hU=hL>.5?(rr-${F(R)})/${F(d)}:x/${F(d)}+${F(n/2)};
vec3 V=hV=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);float co=dot(cs,normalize(vec2(la,cy)*sg+vec2(1e-5))),tv=dot(hT,V),pe=hL>.5?${F(2*q)}:1.;
float hp=(isOrthographic?uPo:length(vViewPosition)*uPx)*sqrt(max(1.-tv*tv,.001))/(${F(d)}*pe*max(abs(dot(hN,V)),.05));
hP=min(1.5*hp+smoothstep(mix(.34,.42,uFi),mix(.62,.74,uFi),hp),1.)*pe;hZ=smoothstep(.07,.13,hp);hD=min(fwidth(ph)*.55,1.);
// cada hilo, algo distinto de su vecino, y a lo largo también; de lejos, por grupos
float hr=hz(id+3.),hs=texture2D(tN,vec2(sl*2.3+hr,hr*.7)).g-.5,hv=texture2D(tN,vec2(sl*.55,hU*.013)).b-.5,f1=1.-smoothstep(.18,.42,hp);hJ=((hr-.5)*.030+hs*.030)*f1+hzs(hU*.31+hL*9.)*.030*(1.-f1);
float s=hAo(co,hu);vec3 nE=hN;if(hZ>0.){hQu();s=mix(s,dot(ho,hw)/dot(hw,vec4(1.)),hZ);
// de lado, los hilos se tapan unos a otros y solo se les ve la parte de arriba, vuelta hacia quien mira: hacia ahí mira la cara vista de lejos
vec3 vp=normalize(V-hT*tv);float se=clamp(dot(vp,hN),.02,1.),ti=.5*acos(1.-2.*se)-asin(se);vec3 hq=vp-hN*se;float lq=length(hq);if(lq>.001)nE=normalize(hN*cos(ti)+hq/lq*sin(ti));}hO=s;normal=geometryNormal=normalize(mix(hE,nE,hZ));
hG=mix(1.,.86+.28*hr+.22*hs,f1)*(1.+(.30*hv+.34*hzs(hU*.27+hL*5.))*(1.-smoothstep(1.2,4.,hp)));
// en los surcos, el rojo se cierra
diffuseColor.rgb*=hG*mix(vec3(.96,.30,.28),vec3(1.),smoothstep(.12,.85,hO));roughnessFactor=clamp(roughnessFactor*mix(1.,.86+.34*hz(id*1.7+1.),f1),.06,.6);IR*=vec4(vec3(hO),hO);}`,
 // lo que refleja cada punto del perfil; las paredes, apagadas, para que manden las luces
 rad:`if(hZ>0.){vec3 s=vec3(0.);vec4 o=ho*hw;float g=max(roughnessFactor,min(.42,.55*hP));${cua(k=>`s+=radi(V,hN*hc[${k}]+hX*hx[${k}],g)*o[${k}];`)}radiance=mix(radiance,s/max(dot(o,vec4(1.)),.01),hZ);}{float l=max(radiance.r,max(radiance.g,radiance.b));radiance*=mix(.42,1.,smoothstep(.40,2.2,l));}`,
 // las luces de la sala: la ventana y dos tubos del techo. En un hilo cada una es un destello corto a lo largo (wt) y muy estrecho a lo ancho (wn); si un píxel abarca más hilo que eso, se reparte. hq: [cobre, barniz]
 after:`{vec2 q=vec2(0.);vec3 L,H,P;float t,v;vec2 al;vec4 oo=vec4(0.);if(hZ>0.)oo=ho*ho*hw*(hZ/dot(hw,vec4(1.)));float hd=max(hD*(1.-hZ),min(.8,.55*hP)*hZ);
// la que no da por este lado, o queda lejos del destello, no suma nada
#define HLU(l,wt,wn,k) L=normalize((viewMatrix*vec4(l,0.)).xyz);H=normalize(L+V);t=dot(H,hT);P=normalize(H-hT*t);t=(t+hJ)/wt;t*=t;v=smoothstep(-.10,.35,dot(P,hN))*k;if(v>0.&&t<70.){al=v*vec2(exp(-t*1.1)+.09*exp(-t*.12),exp(-t*3.2)+.08*exp(-t*.5));vec2 g=1./(wn*wn*vec2(5.,1.)+hd*hd);al*=wn*sqrt(vec2(5.,1.)*g);if(hZ<1.)q+=al*exp(-2.*(1.-dot(hE,P))*g)*(hO*hO*(1.-hZ));if(hZ>0.){vec4 e=-2.*(1.-hc*dot(hN,P)-hx*dot(hX,P));q+=al*vec2(dot(exp(e*g.x),oo),dot(exp(e*g.y),oo));}}
HLU(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.120,.20,1.)HLU(vec3(-.180,.930,.320),.060,.085,1.5)HLU(vec3(.520,.800,-.100),.060,.085,1.2)
// el techo, claro y ancho: una raya fina y tenue a lo largo de todo el hilo
HLU(vec3(.050,.960,.270),.70,.075,.12)
totalEmissiveRadiance+=(.22+.78*clamp(IR.a/max(hO,.05),0.,1.))*${F(br)}*hG*(F0*vec3(1.,1.2,1.1)*q.x*${F(4.6)}+vec3(1.,.93,.78)*q.y*${F(3.4)});}`})};
