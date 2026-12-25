/* ================= devanados de hilo de cobre esmaltado ================= */
// Medido en las fotos del laboratorio (Inductancia de solenoides), enderezando las bobinas y mirando la luz a lo ancho: el hilo esmaltado es marrón oscuro, y cada luz de la sala deja a lo largo de la bobina una franja anaranjada de bordes difusos, con el centro claro. La franja está hecha de un destello en cada espira, y como ningún hilo queda del todo recto, unos llegan algo más lejos que otros: de ahí el borde deshilachado. En el lado contrario a la ventana, casi negro. Por eso aquí no se refleja la sala: se calcula la luz de cada punto, I, y su color sale de una tabla con los tonos de las fotos, de la sombra al reflejo
// W: parte del paso que ocupa el hilo; hu: color de lo que se ve entre espiras. o.eje: el de la bobina, en su marco; o.br: [altura de la brida de abajo, de la de arriba, cuánto sobresalen del hilo], que tapan las luces cerca de los extremos; o.luz: [de dónde viene, medio ancho de su franja, fuerza, cuánto se deshilacha]; o.osc y o.cla: el cobre fuera de los reflejos, en el lado oscuro y en el de la ventana; o.irr: cuánto se apartan las espiras de su sitio; o.j, o.jw y o.hr: lo que cambia de una espira a otra el sitio, el largo y la fuerza de su destello; o.k: fuerza de todas las luces; o.lado: lo que tapa la luz de los costados
const COB_LUZ=[[KEYL,.130,1.15,1],[[.34,.86,.40],.060,1.10,.45],[[-.10,.90,-.42],.050,.75,.6]],COB_TAB=[.0127,.0118,.0118,.0101,.0081,.0078,.0260,.0141,.0125,.0592,.0190,.0150,.1097,.0266,.0193,.1764,.0345,.0220,.2504,.0463,.0240,.3469,.0643,.0271,.4595,.0879,.0292,.5823,.1332,.0370,.7125,.2047,.0575,.7259,.2921,.1121,.8639,.3728,.1463,1.0103,.4541,.1783,1.1686,.5335,.1990,1.3043,.5952,.2105,1.5028,.6827,.2217,1.6976,.7670,.2270,1.8944,.8465,.2247,2.1713,.9500,.2092,2.4939,1.0664,.1808];
const cobreS=(id,W,hu,o={})=>{const f=(v,n=3)=>v.toFixed(n),V=a=>'vec3('+a.map(v=>v.toFixed(4)).join(',')+')',T=[];for(let i=0;i<COB_TAB.length;i+=3)T.push(V(COB_TAB.slice(i,i+3)));return mat('#a4502a',.34,.7,{id:'cs'+id,uv:true,dust:0,uniforms:{uBr:{value:new THREE.Vector3(...(o.br||[-9,9,0]))}},head:`uniform mat4 modelMatrix;uniform vec3 uBr;vec3 cuA,cuN;float cuU,cuP;
const vec3 CUP[21]=vec3[21](${T.join(',')});
vec3 cuC(float I){float t=20.*sqrt(clamp(I/2.4,0.,.9999));int i=int(t);return mix(CUP[i],CUP[i+1],t-float(i));}
float dvE(float d,float s){return exp(-.5*d*d/(s*s));}
// un destello por espira, de ancho s (en espiras), con p espiras por píxel; de media, 1: de lejos no hace aguas
float dvT(float u,float s,float p){float w=sqrt(s*s+.16*p*p),d=fract(u+.5)-.5;return mix(dvE(d,w)+dvE(d-1.,w)+dvE(d+1.,w),2.5066*w,smoothstep(.42,.62,w))/(2.5066*w);}
// parte del píxel que ocupa el hilo
float dvC(float u,float W,float p){p=max(p,.02);vec2 a=vec2(u-.5*p,u+.5*p)-.5+.5*W,g=floor(a)*W+min(fract(a),W);return (g.y-g.x)/p;}
// lo que varía de unas espiras a otras: x, a lo largo del hilo; n, cuántas espiras cubre la muestra
float dvR(float x,float y,float n,float p){return textureLod(tN,vec2(x,y/n),max(0.,log2(p/n*256.))).a-.5;}
float dvF(float a,float w){float g=a*a/(w*w);return exp(-.5*g-.06*g*g);}`,
frag:`cuA=normalize(mat3(viewMatrix)*mat3(modelMatrix)*${V(o.eje||[0,1,0])});cuN=normal;cuP=fwidth(vUU.x);cuU=vUU.x+(texture2D(tN,vec2(vUU.y*2.1,vUU.x*.013)).g-.5)*${f(o.irr??.24)};`,
end:`{vec3 V=geometry.viewDir,T=normalize(cross(cuA,cuN)),Nw=alMundo(cuN);float p=cuP,x=vUU.y*15.,W=${f(W)};
float n1=dvR(x,cuU,200.,p),n2=dvR(x*.8+.31,cuU,1100.,p),n3=dvR(x*.55+.67,cuU,4200.,p),n4=texture2D(tN,vec2(vUU.y*3.1,vUU.x*.0011)).g-.5,hr=(fract(sin(floor(cuU)*12.9898)*43758.5453)-.5)*(1.-smoothstep(.5,1.5,p));
float J=${f(o.j??.042)}*n1+.018*n2+.008*n3,sb=${f(o.b??.20)}*n1+.12*n2+.10*n3,oc=clamp(IR.a*1.25,0.,1.)${o.lado?'*('+o.lado+')':''},cv=${W>.93?'1.':'dvC(cuU,W,p)'},la=.5+.55*dot(${V(KEYL)},Nw)+.10*Nw.y;
// fuera de los reflejos: más claro hacia la ventana, oscuro por debajo y en el surco entre dos espiras
float I=mix(${f(o.osc??.21)},${f(o.cla??.37)},smoothstep(.12,.80,la))*(1.+sb)*(1.+.18*n4)*(1.-${f(o.sur??.42)}*dvT(cuU-.5,.13,p)*.326)*(.45+.55*oc)*mix(.62,1.,smoothstep(-.95,.15,Nw.y)),s=0.;
// a: a qué lado del centro de la franja cae el punto; q: a qué altura del hilo está el destello; d: si la brida tapa esa luz
${(o.luz||COB_LUZ).map(([l,w,k,m])=>`{vec3 L=normalize((viewMatrix*vec4(${V(l)},0.)).xyz),H=normalize(L+V);float y=dot(H,cuA),c=dot(H,cuN),a=dot(H,T)/sqrt(max(1.-y*y,.05))+${f(m)}*J;if(c>.01){float q=y/max(length(vec2(y,c)),.01),t=dot(L,cuA),d=(t>0.?uBr.y-vOP.y:vOP.y-uBr.x)*length(L-t*cuA)/max(uBr.z*abs(t),1e-5);s+=${f(k)}*smoothstep(.34,.72,c)*smoothstep(.55,1.5,d)*(dvF(a,${f(w)}*(1.+${f((o.jw??0)*m)}*hr))+.05*dvE(a,${f(w*3)}))*dvT(cuU-.5*W*q,.18,p);}}`).join('\n')}
I+=s*oc*(1.+.5*n4)*(1.+.7*sb)*(1.+${f(2*(o.hr??.25))}*hr)*${f(o.k??1)}/max(cv,.35);
// casi de refilón, el esmalte
vec3 c=cuC(I)+vec3(.120,.099,.081)*pow(1.-clamp(dot(cuN,V),0.,1.),4.)*oc;
gl_FragColor.rgb=mix(${V(lin(hu).toArray())}*(.6+.6*la),c,cv)*uRoom;}`})};
// devanado de muchas capas alrededor de un tubo cuadrado: las caras quedan abombadas. Alrededor del eje x, de −L/2 a L/2, con paso p; k, lo fina que es la malla; la sección es |y/a|ⁿ + |z/a|ⁿ = 1
function devSup(a,n,L,p,k){const S=[],P=[],N=[],U=[],I=[],m=4*k;let s=0;for(let j=0;j<=m;j++){const t=Math.PI/2-2*Math.PI*j/m,c=Math.cos(t),d=Math.sin(t),q=a*Math.pow(Math.pow(Math.abs(c),n)+Math.pow(Math.abs(d),n),-1/n),y=q*c,z=q*d,u=Math.sign(y)*Math.pow(Math.abs(y/a),n-1),v=Math.sign(z)*Math.pow(Math.abs(z/a),n-1),w=Math.hypot(u,v);if(j)s+=Math.hypot(y-S[j-1][0],z-S[j-1][1]);S.push([y,z,u/w,v/w,s])}
 const h=Math.max(4,Math.round(k*.6)),l=m+1;for(let i=0;i<=h;i++){const x=-L/2+L*i/h;for(const [y,z,ny,nz,e] of S){P.push(x,y,z);N.push(0,ny,nz);U.push((x+L/2)/p,e)}}for(let i=0;i<h;i++)for(let j=0;j<m;j++){const A=i*l+j,B=A+l;I.push(A,B,A+1,B,B+1,A+1)}return geo(P,N,I,U)}
