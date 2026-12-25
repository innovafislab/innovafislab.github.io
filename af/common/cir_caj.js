/* ================= la caja de décadas, con los valores debajo de cada interruptor ================= */
// Es la de cir_dec.js, tal cual; solo cambia de sitio el valor de cada interruptor. En la del laboratorio va encima, y desde delante la palanca lo tapa entero: en la vista de partida se veía todo naranja (el profesor, 25 dic 2026). Aquí va debajo, dentro de su recuadro y al tamaño que tiene en las fotos (letra de 3 mm), ni más ni menos: agrandarlo quedó basto y poco real
// -.7: lo impreso se toma de una copia algo más fina de la imagen, para que de lejos el valor sea pequeño pero se vea que está
sinAz(FPL.m);const cajaNum=k=>{const j=FONTS.length,O=cajaDecadas(k),m=O.B.g.children.find(q=>q.material.userData.o&&q.material.userData.o.id==='sercjd').material,x=m.map.image.getContext('2d'),f=x.fillText;
 m.userData.o.frag='diffuseColor=vec4(diffuse,opacity)*mapTexelToLinear(texture2D(map,vUv,-.7));';x.fillText=function(s,X,Y){if(/^[1-4](M|0{0,2}K?)$/.test(s)){this.font='600 3px '+FONT;Y+=12.9}f.call(this,s,X,Y)};FONTS[j]();
 // interruptor que hay bajo un punto de la escena: vale tocar la palanca o su valor
 const I=new THREE.Matrix4();O.cual=pt=>{I.copy(O.W).invert();const a=pt.clone().applyMatrix4(I),u=a.x*1000+CD.pw/2,v=a.z*1000+CD.pl/2;let b=-1,m=6.2;for(let i=0;i<28;i++){const dv=v-CD.v[O.J[i][0]],du=Math.abs(u-CD.u[O.J[i][1]]);if(dv>.5&&dv<18.5&&du<m){m=du;b=i}}return b};
 return O};
