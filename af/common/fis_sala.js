/* ================= el laboratorio de verdad detrás del montaje, y la película con la que se ve (prácticas del Laboratorio de Física) ================= */
// En estas prácticas casi todo es de metal y muy alto: detrás del montaje se ve mucha sala, y el metal es lo que refleja. Por eso no valen ni la pared del motor, a un palmo de la mesa, ni su sala casi vacía. Aquí la sala es el laboratorio de Física: fis_env.js, lo que brilla en los metales y la luz; fis_fondo.js, lo que se ve detrás, desenfocado, como lo vería una cámara enfocada en el montaje.
// Este archivo no cambia el motor: retoca los programas de las piezas antes de que se traduzcan.
const PELI=Object.assign({ex:.90,sat:1.10,con:.20,reb:.55},SCN.peli||{});
// PEL: de luz a tono de pantalla, ya codificado. Una curva de película: las luces se apagan poco a poco hacia el blanco, los negros se cierran y los colores vivos siguen vivos en la sombra
const PEL=(()=>{const f=v=>v.toFixed(5),P=PELI;return `vec3 tonS(vec3 c){c*=${f(P.ex/.6)};c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,${f(P.sat)}),0.);c=min(1.055*pow(c,vec3(.41667))-.055,1.);c=max(c,0.);return mix(c,c*c*(3.-2.*c),${f(P.con)});}\n`})();
{const K=THREE.ShaderChunk,k='tonemapping_pars_fragment';K[k]=K[k].replace(/vec3 CustomToneMapping\(vec3 color\)\{[^}]*\}/,PEL.replace('tonS','tonP')+`vec3 CustomToneMapping(vec3 color){vec3 c=tonP(color*${(toneExp=>(1/toneExp).toFixed(5))(R3.toneMappingExposure)}*toneMappingExposure);return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}`)}
const peli=m=>{if(m.userData.pel||!m.onBeforeCompile)return m;m.userData.pel=true;const f=m.onBeforeCompile,k=m.customProgramCacheKey,o=m.userData.o||{};m.onBeforeCompile=s=>{f(s);let t=s.fragmentShader;t=t.replace(TONS,PEL)
  // el montaje reflejado en el tablero: de tono a luz, con la inversa de esa curva
  .replace(/c\*=c\*\(\.79\+\.21\*c\);float p=max\(c\.r,max\(c\.g,c\.b\)\);if\(p>\.72\)c\*=[^;]*;radiance=mix\(radiance,\(c\+\.04\)\*[\d.]+\/so/,'c=.62*pow(c,vec3(1.75))/pow(max(1.045-c,.02),vec3(.62));radiance=mix(radiance,c*.9/so')
  // en los rincones de una pieza, la luz que rebota en ella misma, de su color: una rueda naranja no se vuelve gris en la sombra
  .replace('ir=IR.rgb*(uRoom*.3183099)','ir=(IR.rgb+'+(o.plane?'0.':'(1.-ao)*Df*vec3('+E0V.map(v=>(v*PELI.reb).toFixed(3)).join(',')+')')+')*(uRoom*.3183099)');
  s.fragmentShader=t};m.customProgramCacheKey=()=>k.call(m)+'|pel';return m};
for(const m of MATS)peli(m);mat=(f=>function(...a){return peli(f(...a))})(mat);
// sala({az,k,el}): el laboratorio detrás, en vez de la pared del motor. az: giro (grados); k: brillo; el: sube o baja el horizonte (grados)
const DESF=.0108; // desenfoque de lo que está muy lejos (radianes): el mismo con el que se hizo la imagen del fondo
const sala=(o={})=>{const t=new THREE.Texture(),u={tFo:{value:t},uFz:{value:new THREE.Vector3((o.az||0)/60,o.k??1,(o.el||0)/68)}};t.wrapS=THREE.MirroredRepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;
 const m=FON.material;Object.assign(m.uniforms,u);m.fragmentShader='varying vec3 vD;uniform sampler2D tFo;uniform vec3 uFz;'+PEL+`
void main(){vec3 d=normalize(vD);vec2 q=vec2(atan(d.x,-d.z)*.9549297+.5+uFz.x,asin(clamp(d.y,-1.,1.))*.8425850+.5+uFz.z);vec3 c=texture2D(tFo,q).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c))*1.6;float l=min(c.r,min(c.g,c.b));c*=1.+3.*smoothstep(1.2,1.6,l);
 if(isOrthographic)c=vec3(.62);
 gl_FragColor=vec4(tonS(c*uFz.y),1.);}`;m.needsUpdate=true;
 const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;if(typeof invalidate==='function')invalidate()};im.src=FONDO;tablero(o);return u};
/* ----- un cable que cae por detrás de la mesa ----- */
// Los últimos puntos de su recorrido: va apoyado en el tablero, dobla el canto con un arco, pegado a él, y cuelga. x: por dónde pasa; z: el canto; r: radio del cable
const porBorde=(x,z,r)=>{const R=.013,y=r+.0002,c=z+.0012,P=[[x,y,z+.060],[x,y,z+.028]];for(let i=0;i<5;i++){const a=i*Math.PI/8;P.push([x,y-R*(1-Math.cos(a)),c-R*Math.sin(a)])}for(const h of[.034,.090,.300,.640])P.push([x,-h,c-R-.0003]);return P};
/* ----- el tablero ----- */
// Laminado azul claro, satinado: hacia el fondo, mirado de refilón, coge el brillo de la sala. Tiene la junta entre dos planchas (o.jx: por dónde va) y sus cantos lejanos se desenfocan como todo lo que hay a esa distancia: una franja, la orilla, se dibuja aparte, después del fondo, para que se funda con él
const tablero=o=>{let T=null;BANCO.traverse(q=>{if(q.isMesh&&q.material.userData.o&&q.material.userData.o.plane==='t')T=q});if(!T||T.userData.fis)return;T.userData.fis=1;const m=T.material,O=m.userData.o,f=v=>v.toFixed(4),jx=o.jx??(TBL.x1-.33),a=.055,X0=TBL.x0,X1=TBL.x1,Z0=TBL.z0,Z1=TBL.z1;
 m.roughness=o.br??.33;BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(c&&c.id==='canto'&&!c.fis){c.fis=1;c.frag=`{vec2 h=vOP.xz-vec2(${f((TBL.x0+TBL.x1)/2)},${f((TBL.z0+TBL.z1)/2)});if(!isOrthographic&&dot(sign(h)*step(vec2(${f((TBL.x1-TBL.x0)/2-.004)},${f((TBL.z1-TBL.z0)/2-.004)}),abs(h)),(cameraPosition-vWP).xz)<0.)discard;}`+(c.frag||'')}}); // el canto del otro lado de la mesa no se ve: ahí el tablero se funde con el fondo
 O.frag+=`{float w=max(fwidth(vWP.x),1e-6),d=abs(vWP.x-(${f(jx)})),k=clamp((.00045-d)/w+.5,0.,1.)*min(1.,.0011/w+.12);diffuseColor.rgb*=1.-.62*k;roughnessFactor=mix(roughnessFactor,.8,k);}`;
 BANCO.traverse(q=>{const c=q.isMesh&&q.material.userData.o;if(c&&c.id==='mueble'&&!c.fis){c.fis=1;const y0=SCN.edge?SCN.edge.t:.030;c.frag=`{float y=-(vOP.y+${f(y0)}),x=vOP.x,w=max(gW,1e-5);vec4 a=texture2D(tN,vec2(vOP.x+vOP.z,vOP.y)*2.3);diffuseColor.rgb=vec3(.62,.62,.60)*(.96+.07*a.g);
  // baranda de tubo gris bajo el tablero, y debajo, retranqueados, los cajones
  float ba=1.-smoothstep(.046-w,.046+w,y);float X=(x-(${f((TBL.x0+TBL.x1)/2)}))/.45+.5,c=(fract(X)-.5)*.45,g=.225-abs(c),r=(y-.052)/.152,h=fract(r)*.152,j=min(g,min(h,.152-h));if(y<.052)j=1.;
  float de=step(.5,abs(vON.z)); // solo por delante y por detrás; los costados son lisos
  if(de<.5)j=1.;vec3 cj=diffuseColor.rgb*(1.-.72*(1.-smoothstep(.0006,.0006+1.5*w,j)));
  float tx=de*(1.-smoothstep(.068-w,.068+w,abs(c))),t1=tx*(1.-smoothstep(.0048,.0048+w,abs(h-.046))),t2=tx*smoothstep(.030,.052,h)*(1.-smoothstep(.054,.074,h));if(y>.052){cj*=1.-.45*t2;cj=mix(cj,vec3(.30,.33,.38)*(1.+1.4*smoothstep(.052,.042,h)),t1);}
  cj*=1.-.55*exp(-max(y-.046,0.)*26.);
  diffuseColor.rgb=mix(cj,vec3(.40,.41,.42)*(1.+.30*smoothstep(.020,.008,abs(y-.018))),ba);diffuseColor.rgb*=1.-.80*exp(-y*150.);}`}});
 if(!CORTO)return;
 const pl=(x0,x1,z0,z1)=>new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2).translate((x0+x1)/2,0,(z0+z1)/2),uZ={value:1},B=mat('#'+m.color.clone().convertLinearToSRGB().getHexString(),m.roughness,0,Object.assign({},O,{id:'orilla',transparent:true,depthWrite:false,uniforms:Object.assign({uZf:uZ},O.uniforms),head:O.head+'uniform float uZf;',
  frag:O.frag+`if(!isOrthographic){vec4 l=vec4(vWP.x-(${f(X0)}),${f(X1)}-vWP.x,vWP.z-(${f(Z0)}),${f(Z1)}-vWP.z);vec2 h=cameraPosition.xz-vWP.xz;if(h.x<0.)l.x=9.;if(h.x>0.)l.y=9.;if(h.y<0.)l.z=9.;if(h.y>0.)l.w=9.;float e=min(min(l.x,l.y),min(l.z,l.w)),r=max(${DESF.toFixed(4)}*max(vViewPosition.z-uZf,0.),.6*gW);diffuseColor.a=smoothstep(0.,2.*r,e);}`})),g=(L=>{const P=[],N=[],I=[];for(const q of L){const n=P.length/3;P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(const i of q.index.array)I.push(i+n)}return geo(P,N,I)})([pl(X0,X1,Z0,Z0+a),pl(X0,X0+a,Z0+a,Z1),pl(X1-a,X1,Z0+a,Z1)]),q=new THREE.Mesh(g,B);
 T.geometry.dispose();T.geometry=pl(X0+a,X1-a,Z0+a,Z1);q.renderOrder=1010;q.userData.noFit=true;q.onBeforeRender=()=>{uZ.value=CAM.position.distanceTo(TG)};T.parent.add(q)};
