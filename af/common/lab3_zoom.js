/* ================= el laboratorio del fondo, más desenfocado cuanto más cerca se mira ================= */
// A prueba, solo en Viscosidad del agua (31 dic 2026): al acercar mucho la vista a un aparato, el fondo se desenfoca del todo, hasta quedar de un tono uniforme.
// En la vista normal, el desenfoque es el de todas las prácticas; solo cambia al final del zoom. Antes subía con lo cerca que estuviera la cámara del montaje, y también al dar la vuelta
// desZoom({max, a, b}), una vez, detrás de sala(), salaH() o abierto(). Mientras la cámara está a más de «a» (m) de lo que se mira, el desenfoque es el de siempre (lab3d.js), punto por punto, se gire o se aleje lo que se quiera. De «a» a «b», que es casi el tope del zoom (5 cm), el radio crece hasta max veces: primero apenas, y casi todo al final. Lo que se mira está a «dist», que no cambia al girar; si cambia de golpe, porque la vista se fija en otra pieza, el fondo la sigue poco a poco. Y si se acerca la vista a un sitio en el que no hay nada, no cuenta (caj)
// Apenas cuesta: la imagen del fondo es la misma, y solo cambia cómo se reparte cada punto. Con las cinco muestras de lab3(), un radio grande enseñaría los contornos repetidos: primero se pasa a veinte, en un disco parejo, como el de un objetivo, algo más ancho (1,2) para que desenfoque lo mismo; y si el radio es muy grande, el disco se toma de una copia pequeña del fondo (CP), en el nivel en el que sus puntos llenan el hueco entre muestra y muestra
const desZoom=({max=90,a=.20,b=.055}={})=>{const m=FON.material,q2=R3.capabilities.isWebGL2,U={uZo:{value:1},uMq:{value:0},uLq:{value:0},tPq:{value:null}},G=`uniform sampler2D tL,tPq;uniform vec4 uLv;uniform float uLr,uFo,uZo,uMq,uLq;vec4 lab3(){vec2 q=(gl_FragCoord.xy+uLv.zw)*uLv.xy,e=uLr*uZo*uLv.xy,v=vec2(1.,0.);vec4 c=vec4(0.);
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
 // las cajas de las piezas, para saber si hay algo cerca; se buscan otra vez si cambia el encuadre
 const v_=V3();let K='',B=[];const caj=()=>{const k=D0+'|'+(DESK.pts?DESK.pts.length:0);if(k!==K){K=k;B=[];(function w(o){if(!o.visible||o.userData.noFit||o===BANCO||o===FON)return;if(o.isMesh&&o.geometry&&o.material&&!o.material.isShadowMaterial&&o.material.visible!==false){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();B.push(g.boundingBox.clone().applyMatrix4(o.matrixWorld))}o.children.forEach(w)})(SC)}let d=9;for(const q of B)d=Math.min(d,q.distanceToPoint(CAM.position));return d};
 const cerca=()=>{if(!(dist<a))return 1;const s=Math.max(dist,caj());return s<a?Math.pow(q2?max:2.8,Math.pow(Math.min(1,Math.log(a/s)/Math.log(a/b)),1.8)):1};
 // zo: el que se ve, que va hacia el que toca en unas décimas; hasta que llega, se pide otro fotograma
 let zo=1,t0=0,pe=0;const sigue=()=>{const z=cerca(),t=performance.now(),d=Math.log(z/zo);if(Math.abs(d)<.004){zo=z;t0=t;return zo}zo*=Math.exp(d*(1-Math.exp(-Math.min(.06,(t-t0)/1000)/.09)));t0=t;if(!pe)pe=setTimeout(()=>{pe=0;invalidate(true)},0);return zo};
 // en los recuadros, que miran con otra cámara, como siempre
 FON.onBeforeRender=(g=>function(r,e,c,...q){const z=U.uZo.value=c===CAM&&D0?sigue():1,k=U.uMq.value=q2?sst(1.8,3,z):0;if(k>0){copia();U.uLq.value=Math.max(0,Math.log2(.44*1.2*LAB3.u.uLr.value*z*W*LAB3.u.uLv.value.x))}if(g)return g.call(this,r,e,c,...q)})(FON.onBeforeRender);return U};
