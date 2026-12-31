/* ================= el laboratorio del fondo, más desenfocado cuanto más cerca se mira ================= */
// Idea del profesor (31 dic 2026): «un desenfoque que dependa del zoom. O sea, que si estamos más cerca del aparato, se desenfoque más el fondo, porque como que estamos enfocando más de cerca. Y si estamos un poco más lejos, que lo enfoque un poquito más. Pero siempre con un fondo desenfocado mínimamente».
// Es lo que hace una cámara que enfoca el montaje, a una distancia s: lo que está L metros más allá se desenfoca como 1/s − 1/(s + L). Aquí s es lo que hay de la cámara al centro del montaje (TG0), y no «dist», que cambia de golpe cuando la vista se fija en otra pieza: así no da saltos.
// desZoom({max, min, L}), una vez, detrás de sala(), salaH() o abierto(). En la vista inicial, el desenfoque de siempre (lab3d.js); al acercarse crece hasta max veces ese, y al alejarse baja hasta min
// Apenas cuesta: la imagen del fondo es la misma, y solo cambia el radio con que se reparte cada punto (uZo). Con un radio grande, las cinco muestras de lab3() enseñarían los contornos repetidos (la rendija de un cajón, tres veces): al acercarse se pasa, poco a poco, a veinte, repartidas en un disco parejo, como el de un objetivo. El disco es algo más ancho (1,2) para que desenfoque lo mismo que las cinco
const desZoom=({max=2.8,min=.75,L=2.5}={})=>{const m=FON.material,uZ={value:1},G=`uniform sampler2D tL;uniform vec4 uLv;uniform float uLr,uFo,uZo;vec4 lab3(){vec2 q=(gl_FragCoord.xy+uLv.zw)*uLv.xy,e=uLr*uZo*uLv.xy;float s=smoothstep(1.,1.3,uZo);vec4 c=vec4(0.);
 if(s<1.)c=texture2D(tL,q)*.28+(texture2D(tL,q+e*vec2(.92,.38))+texture2D(tL,q+e*vec2(-.38,.92))+texture2D(tL,q-e*vec2(.92,.38))+texture2D(tL,q-e*vec2(-.38,.92)))*.18;
 if(s>0.){vec4 b=vec4(0.);vec2 v=vec2(1.,0.);for(int i=0;i<20;i++){b+=texture2D(tL,q+e*v*(1.2*sqrt((float(i)+.5)*.05)));v=vec2(-.73737*v.x-.67549*v.y,.67549*v.x-.73737*v.y);}c=mix(c,b*.05,s);}
 return vec4(c.rgb*uFo,c.a);}
`;
 if(!m.fragmentShader.includes(LAB3.GL)){console.warn('lab3_zoom: el fondo no es el de lab3d.js');return}
 m.fragmentShader=m.fragmentShader.replace(LAB3.GL,()=>G);m.uniforms.uZo=uZ;m.needsUpdate=true;
 // en los recuadros, que miran con otra cámara, como siempre
 FON.onBeforeRender=(g=>function(r,e,c,...q){if(c===CAM&&D0){const s=Math.max(.05,CAM.position.distanceTo(TG0));uZ.value=cl(D0/s*(L+D0)/(L+s),min,max)}else uZ.value=1;if(g)return g.call(this,r,e,c,...q)})(FON.onBeforeRender);return uZ};
