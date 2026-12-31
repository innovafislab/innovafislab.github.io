/* ================= el laboratorio del fondo, más desenfocado cuanto más cerca se mira ================= */
// Idea del profesor (31 dic 2026): «un desenfoque que dependa del zoom. O sea, que si estamos más cerca del aparato, se desenfoque más el fondo […] Pero siempre con un fondo desenfocado mínimamente». Y, después de probarlo: «debería ser más marcado. De tal forma que si nos acercamos suficiente, el fondo se vea con un tono uniforme».
// desZoom({max, min, p}), una vez, detrás de sala(), salaH() o abierto(). En la vista inicial, el desenfoque de siempre (lab3d.js). s: lo que hay de la cámara al punto más cercano del montaje, y s0, lo mismo en la vista inicial: el radio crece como (s0/s)^p, hasta max veces, y al alejarse baja hasta min. No sale de «dist», que cambia de golpe cuando la vista se fija en otra pieza: s cambia poco a poco, y no hay saltos
// Apenas cuesta: la imagen del fondo es la misma, y solo cambia cómo se reparte cada punto. Con las cinco muestras de lab3(), un radio grande enseñaría los contornos repetidos: primero se pasa a veinte, en un disco parejo, como el de un objetivo, algo más ancho (1,2) para que desenfoque lo mismo; y si el radio es muy grande, el disco se toma de una copia pequeña del fondo (CP), en el nivel en el que sus puntos llenan el hueco entre muestra y muestra
const desZoom=({max=90,min=.75,p=4.4}={})=>{const m=FON.material,q2=R3.capabilities.isWebGL2,U={uZo:{value:1},uMq:{value:0},uLq:{value:0},tPq:{value:null}},G=`uniform sampler2D tL,tPq;uniform vec4 uLv;uniform float uLr,uFo,uZo,uMq,uLq;vec4 lab3(){vec2 q=(gl_FragCoord.xy+uLv.zw)*uLv.xy,e=uLr*uZo*uLv.xy,v=vec2(1.,0.);vec4 c=vec4(0.);
 if(uMq<1.){float s=smoothstep(1.,1.3,uZo);
  if(s<1.)c=texture2D(tL,q)*.28+(texture2D(tL,q+e*vec2(.92,.38))+texture2D(tL,q+e*vec2(-.38,.92))+texture2D(tL,q-e*vec2(.92,.38))+texture2D(tL,q-e*vec2(-.38,.92)))*.18;
  if(s>0.){vec4 b=vec4(0.);for(int i=0;i<20;i++){b+=texture2D(tL,q+e*v*(1.2*sqrt((float(i)+.5)*.05)));v=vec2(-.73737*v.x-.67549*v.y,.67549*v.x-.73737*v.y);}c=mix(c,b*.05,s);}}
 #if __VERSION__ >= 300
 if(uMq>0.){vec4 b=vec4(0.);v=vec2(1.,0.);for(int i=0;i<16;i++){b+=textureLod(tPq,q+e*v*(1.2*sqrt((float(i)+.5)*.0625)),uLq);v=vec2(-.73737*v.x-.67549*v.y,.67549*v.x-.73737*v.y);}c=mix(c,b*.0625,uMq);}
 #endif
 return vec4(c.rgb*uFo,c.a);}
`;
 if(!m.fragmentShader.includes(LAB3.GL)){console.warn('lab3_zoom: el fondo no es el de lab3d.js');return}
 m.fragmentShader=m.fragmentShader.replace(LAB3.GL,()=>G);Object.assign(m.uniforms,U);m.needsUpdate=true;
 // la copia pequeña, con sus niveles: cada punto, la media de los que le tocan
 const W=256;let CP=null;const uC={a:{value:null},d:{value:new THREE.Vector2()}},E=new THREE.Scene(),C=new THREE.Camera(),Q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:uC,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D a;uniform vec2 d;varying vec2 u;void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=texture2D(a,u+d*(vec2(float(i),float(j))-1.5));gl_FragColor=c/16.;}'}));Q.frustumCulled=false;E.add(Q);
 const copia=()=>{const H=Math.max(16,Math.round(W*LAB3.u.uLv.value.x/LAB3.u.uLv.value.y));if(!CP||CP.height!==H){if(CP)CP.dispose();CP=new THREE.WebGLRenderTarget(W,H,{format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false})}
  uC.a.value=LAB3.u.tL.value;uC.d.value.set(.25/W,.25/H);const r=R3.getRenderTarget(),ac=R3.autoClear;R3.autoClear=false;R3.setRenderTarget(CP);R3.render(E,C);R3.setRenderTarget(r);R3.autoClear=ac;U.tPq.value=CP.texture};
 // lo que hay de un punto al más cercano del montaje. En la vista inicial solo se mira otra vez si ha cambiado
 const lejos=c=>{let d=1e9;for(const o of DESK.pts||[]){const x=o.x-c.x,y=o.y-c.y,z=o.z-c.z,e=x*x+y*y+z*z;if(e<d)d=e}return Math.max(.03,Math.sqrt(d))},P0=V3();let K='',s0=1;
 const cerca=()=>{const v=V0(),k=[D0,TG0.x,TG0.y,TG0.z,v.az,v.el,DESK.pts&&DESK.pts.length].join();if(k!==K){K=k;s0=lejos(P0.set(TG0.x+D0*Math.cos(v.el)*Math.sin(v.az),TG0.y+D0*Math.sin(v.el),TG0.z+D0*Math.cos(v.el)*Math.cos(v.az)))}const x=s0/lejos(CAM.position);return x>1?Math.min(q2?max:2.8,Math.pow(x,p)):Math.max(min,x)};
 // en los recuadros, que miran con otra cámara, como siempre
 FON.onBeforeRender=(g=>function(r,e,c,...q){const z=U.uZo.value=c===CAM&&D0&&DESK.pts?cerca():1,k=U.uMq.value=q2?sst(1.8,3,z):0;if(k>0){copia();U.uLq.value=Math.max(0,Math.log2(.44*1.2*LAB3.u.uLr.value*z*W*LAB3.u.uLv.value.x))}if(g)return g.call(this,r,e,c,...q)})(FON.onBeforeRender);return U};
