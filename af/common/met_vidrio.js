/* ================= termómetro y vasos de plástico del laboratorio ================= */
// Usa phy.js, vas.js y met_piezas.js
/* ----- termómetro de vidrio con el fondo esmaltado en amarillo, de −10 a 110 °C, de grado en grado. Origen: el extremo del bulbo; eje y, hacia arriba; la escala mira a +z. o.y0: altura de la raya de 0 °C (m); o.u: milímetros por grado; o.op: .5 si se mete en un agua con piezas declaradas (wet.js, seg) ----- */
// La escala y la columna se pintan en la propia superficie: la columna llega hasta donde marca uTy (mm sobre el 0)
function termoA(par,o={}){const g=new THREE.Group();par.add(g);const r=.0035,u=o.u||1.40,y0=o.y0||.1300,L=y0+110*u/1000+.0150,uT={uTy:{value:20*u}},f=v=>v.toFixed(4),
 xo=o.op?{opacity:o.op}:{},cu=mat('#dfa31a',.13,0,{...xo,uniforms:Object.assign({},uD,uT),head:GLSL_NUM+'uniform float uTy;',id:'tma'+f(y0)+f(u),dust:.02,frag:`{float a=atan(vOP.x,vOP.z),s=a*3.5,y=(vOP.y-${f(y0)})*1000.,v=y/${f(u)},px=max(fwidth(y),1e-4),ps=max(length(vec2(dFdx(vOP.x),dFdy(vOP.x)))*1000./max(cos(a),.25),1e-4);
 // por delante se ve el esmalte amarillo entero, ampliado por el vidrio; por detrás, solo su tira
 float bk=smoothstep(1.75,2.05,abs(a)),ti=smoothstep(2.62,2.72,abs(a));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.60,.61,.55),vec3(.80,.62,.22),ti),bk);diffuseColor.rgb*=1.-.16*smoothstep(1.15,1.60,abs(a))*(1.-bk);
 if(abs(a)<1.5){float iy=step(-10.06,v)*step(v,110.06),t=0.;t=max(t,tick(y,${f(u)},.075,px)*step(s,2.5)*clamp((${f(u)}/px-1.4)/1.4,0.,1.));t=max(t,tick(y,${f(5*u)},.085,px)*step(s,3.3));t=max(t,tick(y,${f(10*u)},.10,px)*step(s,4.4));t*=iy*step(.75,s);
  float k=floor(v/10.+.5),H=k>9.5?1.95:2.80,n=step(-1.5,k)*step(k,11.5)*num(vec2((s+2.85)/H,(y-${f(10*u)}*k)/H+.5),abs(k*10.))*clamp((H/px-3.)/3.,0.,1.);if(k<-.5&&k>-1.5)n=max(n,box(abs(y+${f(10*u)}),.14,px)*step(-5.25,s)*step(s,-4.80));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.030,.012),max(t,n)*.93);
  // el capilar y, dentro, el líquido
  float c=clamp((.62-abs(s))/ps+.5,0.,1.),q=clamp((uTy-y)/px+.5,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.86,.70,.30),vec3(.50,.012,.012),q),c);}}`}),
 B=new Body(g);
 B.add(lathe([[0,.0128],[.0030,.0132],[r,.0150],[r,L-.0050],[r*.86,L-.0020],[r*.46,L],[.0013,L+.0030],[.0013,L+.0085],[.0020,L+.0105],[.0014,L+.0122],[0,L+.0126]],.0008,30,{cell:.012}),cu);
 B.add(lathe([[0,.0012],[.0018,.0020],[.0022,.0042],[.0022,.0098],[.0010,.0122],[0,.0124]],.0005,22),mat('#a11511',.20,0,{...xo,id:'tmb'}));B.done();
 const pf=[[0,0],[.0021,.0006],[.0030,.0026],[.0032,.0050],[.0032,.0126],[.0035,.0150]];wetMesh(g,lathe(pf,.0006,26,{cell:.02}),VDR({a:.03,e:.80,p:2.4}),3);
 return {g,B,L,r,y:T=>y0+T*u/1000,set(T){const v=T*u;if(Math.abs(uT.uTy.value-v)<1e-4)return false;uT.uTy.value=v;return true}}}
/* ----- vaso de plástico translúcido, algo cónico, con reborde y pico. o: rb, rt, radios de fuera abajo y arriba (m); h, alto; e, grueso; sp, hacia dónde mira el pico (rad, desde +z); op, lo opaco que es; velo: GLSL con lo que se trasluce por fuera, borroso; id; esc: [dibujo(x, w, h), ancho, alto, altura del centro (m), giro] ----- */
// Dos superficies: la de dentro se pinta antes que la de fuera
const PPS=[];
function vasoPP(par,o){const e=o.e||.0016,h=o.h,sp=o.sp||0,mt=(k,op,order)=>{const m=mat(o.col||'#f0f3f3',.27,0,{transparent:true,opacity:op,id:'pp'+k+(o.velo?o.id:''),order,frag:'{float c=abs(dot(normalize(vViewPosition),normalize(vNormal)));diffuseColor.a=clamp(diffuseColor.a*'+(o.velo?'(1.05-.05*c)':'(1.24-.38*c)')+',0.,1.);'+(o.velo&&k==='e'?o.velo:'')+'}'});m.userData.op=op;m.userData.va=o.id;PPS.push(m);return m},
 pico=g=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z);if(r<1e-5)continue;const a=Math.atan2(x,z)-sp,d=Math.atan2(Math.sin(a),Math.cos(a)),q=Math.exp(-d*d/.050)*sst(h-.030,h-.001,y),k=1+.150*q,s=1-.07*Math.exp(-Math.pow(Math.abs(d)-.62,2)/.03)*sst(h-.022,h-.001,y)*0;p.setXYZ(i,x*k*s,y+.0018*q,z*k*s)}g.computeVertexNormals();return g},
 R=y=>o.rb+(o.rt-o.rb)*y/h,pt=(d,L)=>L.map(y=>[R(y)-d,y]),Y=[.0040,.0080,.0200,.0350,.0500,.0650,.0800,.0950,.1100].filter(y=>y<h-.012),
 E=pico(lathe([[0,.0004],[o.rb-.0050,.0004],[o.rb-.0008,.0012],...pt(0,Y),[R(h-.0070),h-.0070],[R(h-.0020),h-.0020],[o.rt+.0020,h-.0014],[o.rt+.0024,h-.0004],[o.rt+.0018,h+.0004],[o.rt-.0004,h+.0004]],.0010,84,{cell:.012})),
 D=pico(lathe([[o.rt-.0004,h+.0004],[o.rt-e,h-.0010],...pt(e,Y.slice().reverse()),[o.rb-.0030,.0024],[0,.0022]],.0010,84,{cell:.012})),B=new Body(par);
 B.add(D,mt('i',Math.min(1,(o.op||.8)*.92),2)).add(E,mt('e',o.op||.8,4));
 if(o.esc){const [f,w,q,y,g]=o.esc;rotuloC(B,R(y)+.00025,w,q,12,f,'pp'+o.id,MX(0,y,0,0,g||0))}
 B.done();return B}
/* ----- vidrio que no tiñe: lo que se ve doblado en los cantos pierde parte del color de la mesa (k: lo que conserva) ----- */
const vNeu=(o,k=.30)=>{const m=glassMat(o),f=m.fragmentShader,g=f.replace('vec4(enc(b*mix(','vec4(enc(neu(b)*mix(').replace('o=enc(b)*uGc*q;','o=enc(neu(b))*uGc*q;').replace('+addL(r),a)','+addL(neu(r)),a)');if(g===f)console.error('vNeu: el vidrio del motor ha cambiado');m.fragmentShader=g.replace('void main(){','vec3 neu(vec3 c){return mix(vec3(dot(c,vec3(.30,.59,.11))),c,'+k.toFixed(2)+');}void main(){');return m};
/* ----- vaso de precipitados de vidrio: ri, ro, radios (m); h, alto; sp, hacia dónde mira el pico (rad, desde +z); es: su escala (como en escala()). Devuelve W, el agua: W.u.uHl, la altura de su superficie sobre la base ----- */
function vasoV(par,o){const G=new THREE.Group();par.add(G);const {ri,ro,h}=o,sp=o.sp||0,e=.0024,pico=(g,k0=.14)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(Math.hypot(x,z)<1e-5)continue;const a=Math.atan2(x,z)-sp,d=Math.atan2(Math.sin(a),Math.cos(a)),q=Math.exp(-d*d/.040)*sst(h-.022,h-.001,y),k=1+k0*q;p.setXYZ(i,x*k,y+.0014*q,z*k)}g.computeVertexNormals();return g},
 Y=[.0200,.0400,.0600,.0760,.0880].filter(y=>y<h-.014).concat([h-.0130,h-.0070]);
 const E=pico(lathe([[0,.0004],[ro-.0070,.0004],[ro-.0012,.0022],[ro,.0062],...Y.map(y=>[ro,y]),[ro+.0004,h-.0022],[ro+.0012,h-.0004]],.0012,84,{cell:.02})),D=pico(lathe([[0,e],[ri-.0070,e],[ri-.0010,.0046],[ri,.0086],...Y.map(y=>[ri,y]),[ri+.0003,h-.0006]],.0012,72,{cell:.02})),n=o.n||0;
 wetMesh(G,E,vNeu({a:.010,e:.62,p:2.6,k:.34,col:'#a3adab',side:THREE.BackSide}),n);wetMesh(G,D,vNeu({a:.004,e:.58,p:4.2,k:.30,col:'#a0aaa8'}),n+2);wetMesh(G,E,vNeu({a:.014,e:.88,p:3.0,k:.80,col:'#a3adab'}),n+3);
 wetMesh(G,new THREE.TorusGeometry(ro-.0052,.0011,8,84).rotateX(Math.PI/2).translate(0,.0018,0),vNeu({solid:true,col:'#d5dcda'}),1);wetMesh(G,pico(new THREE.TorusGeometry(ro+.0002,.0012,10,96).rotateX(Math.PI/2).translate(0,h,0)),vNeu({solid:true,col:'#e2e9e6'}),5);
 if(o.es){const q=escala(Object.assign({R:ro+.0002,y0:e,u:1e6/(Math.PI*(ri*1000)**2)/1000,w:0,an:1.2},o.es));q.traverse(x=>{x.userData.noFis=true});G.add(q)}const W=aguaV(G,ri-.0002,e);return {g:G,W,e}}
/* ----- agua clara dentro de un vaso, para ver lo que hay en ella: R, radio; y0, fondo. W.u.uHl: altura de su superficie ----- */
function aguaV(par,R,y0){const u={uHl:{value:y0}},vs='uniform float uHl;varying vec3 vW,vN;varying float vY;void main(){vec3 p=position;p.y=mix('+y0.toFixed(5)+',uHl,p.y);vY=(uHl-p.y)*1000.;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 // la pared: un velo azulado, más denso de canto, y el menisco. La superficie: el reflejo de la sala
 m1=wetMat({side:THREE.FrontSide,depthWrite:false,vertexShader:vs,uniforms:u,fragmentShader:WETG+'varying vec3 vW,vN;varying float vY;void main(){vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=normalize(vN);float c=abs(dot(N,V)),e=1.-c,p=max(fwidth(vY),1e-3),m=smoothstep(1.5,.4,vY)*step(-.01,vY),l=smoothstep(p*1.6,0.,abs(vY-1.4));vec3 q=mix(vec3(.70,.82,.87),vec3(.40,.53,.60),e*e);float a=.13+.42*pow(e,2.4);q=mix(q,vec3(.90,.955,.97),m*.8);a=max(a,m*.34);q=mix(q,vec3(.30,.42,.48),l*.6);a=max(a,l*.30);gl_FragColor=vec4(q,a);}'}),
 m2=wetMat({side:THREE.DoubleSide,depthWrite:false,vertexShader:vs,uniforms:u,fragmentShader:WETG+'varying vec3 vW,vN;varying float vY;void main(){vec3 V=uOr>.5?-uVd:normalize(uCm-vW),N=vec3(0.,1.,0.);float s=dot(N,V),c=abs(s),F=s>0.?fres(c,.021):mix(.55,.12,c);vec3 r=tm(sua(salaE(vW,reflect(-V,N),2.2))),q=mix(vec3(.72,.84,.88),enc(r),clamp(F*2.2,0.,1.));gl_FragColor=vec4(q,clamp(.10+F*1.1,0.,.72));}'}),
 G=new THREE.Group();par.add(G);G.u=u;for(const q of[wetMesh(G,new THREE.CircleGeometry(R,72).rotateX(-Math.PI/2).translate(0,1,0),m2,1),wetMesh(G,new THREE.CylinderGeometry(R,R,1,72,1,true).translate(0,.5,0),m1,1.5)]){q.frustumCulled=false;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{}}G.visible=false;return G}
