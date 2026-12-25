/* ================= la caja de décadas, con los valores debajo de cada interruptor ================= */
// Es la de fai_caj.js: aquí solo cambia lo impreso en su panel. En la del laboratorio los valores van encima de cada interruptor, y la palanca los tapa en cuanto se mira la caja desde delante. El profesor los quiere debajo y grandes, para leerlos desde la vista de partida (25 dic 2026)
// Las cifras van estiradas a lo largo del panel, como las que se pintan en una calzada: así, vistas desde delante, tienen su forma. Medidas en mm, desde la esquina del panel en la que están los bornes
sinAz(FPL.m);const cajaNum=(()=>{const ink='#1c1613',T=(c,t,x,y,s,al='center',p=600)=>{c.fillStyle=ink;tF(c,t,x,y,s,al,p)};
 const pinta=c=>{c.translate(-.5,-.5);c.strokeStyle=ink;c.lineJoin='round';
  // esquema: la resistencia entre los bornes negro y rojo, y la tierra
  c.lineWidth=.34;c.beginPath();c.moveTo(CD.bo[0]+5.2,3.4);c.lineTo(51,3.4);[[52,1.9],[53.6,4.9],[55.2,1.9],[56.8,4.9],[57.6,3.4]].forEach(p=>c.lineTo(...p));c.lineTo(CD.bo[2]-5.2,3.4);c.stroke();c.beginPath();c.moveTo(56.8,11.6);c.lineTo(56.8,14.4);for(const [a,y] of[[2.1,14.4],[1.35,15.4],[.6,16.4]]){c.moveTo(56.8-a,y);c.lineTo(56.8+a,y)}c.stroke();
  c.save();c.translate(3,9.4);c.transform(1,0,-.18,1,0,0);T(c,'DÉCADAS',0,0,3.7,'left',800);c.restore();c.lineWidth=.3;c.beginPath();c.moveTo(3,10.7);c.lineTo(20.4,10.7);c.stroke();T(c,'de resistencia',3,13.8,2.5,'left',600);
  T(c,'1 a',84.6,5.2,2.35);T(c,'11 111 110 Ω',84.6,8.7,2.35);T(c,'(de 1 en 1 Ω)',84.6,12.2,2.35);T(c,'Resistencias al 1 %  (0,5 W)  +  0,3 Ω internos',48.8,21.2,2.3);T(c,'Abajo (DENTRO) suma su valor.  Todos arriba (FUERA), 0 Ω',48.8,24.5,2.3);
  c.lineWidth=.42;for(const [f,v] of CD.v.entries()){c.strokeRect(3.9,v+2.8,88.4,21.6);CD.u.forEach((u,i)=>{const t=decT(f,i);c.save();c.translate(u,v+22.4);c.font='700 10.6px '+FONT;c.scale(Math.min(.54,11.2/c.measureText(t).width),1);T(c,t,0,0,10.6,'center',700);c.restore()});tW(c,'FUERA',95.1,v+7.8,1.8,4.9,'center',700);tW(c,'DENTRO',95.1,v+12.6,1.8,4.9,'center',700)}
  c.fillStyle='#171310';c.fillRect(0,123.6,98,4.5);c.save();c.translate(49,127.0);c.transform(1,0,-.2,1,0,0);c.fillStyle='#e39018';tF(c,'Caja de resistencias por décadas',0,0,3.3,'center',700);c.restore()};
 return k=>{const O=cajaDecadas(k),t=O.B.g.children.find(q=>q.material.userData.o&&q.material.userData.o.id==='sercjd').material.map,f=()=>{const i=t.image,x=i.getContext('2d'),e=i.width/(CD.pw-1);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,i.width,i.height);x.setTransform(e,0,0,e,0,0);pinta(x);t.needsUpdate=true};f();FONTS.push(f);
  // interruptor que hay bajo un punto de la escena: vale tocar la palanca o su valor
  const I=new THREE.Matrix4();O.cual=pt=>{I.copy(O.W).invert();const a=pt.clone().applyMatrix4(I),u=a.x*1000+CD.pw/2,v=a.z*1000+CD.pl/2;let b=-1,m=6.2;for(let i=0;i<28;i++){const dv=v-CD.v[O.J[i][0]],du=Math.abs(u-CD.u[O.J[i][1]]);if(dv>.5&&dv<23&&du<m){m=du;b=i}}return b};
  return O}})();
