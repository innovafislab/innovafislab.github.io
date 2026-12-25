/* ================= la ayuda de los aparatos que se repiten ================= */
// Textos y sitios, para tfe_ayu.js, de las piezas de los aparatos que salen en varias prácticas. Cada función devuelve las partes; lo del aparato entero, que cambia de una práctica a otra, lo escribe cada una. a: la clave de su aparato en AP
const AYT={
 // el cronómetro amarillo: O, lo que devuelve cronoM (mec_piezas.js), con cro.js
 cro:(a,O)=>({
  [a+0]:{a,p:[O.t[0].B],t:'Marcha y paro',d:'Pone la cuenta en marcha y la para. El aparato aprecia centésimas de segundo, pero tu dedo no: tardas una o dos décimas en reaccionar, y ese es el error del tiempo.'},
  [a+1]:{a,p:[O.t[1].B],t:'Parcial y a cero',d:'Con la cuenta en marcha, congela la cifra para apuntarla; otro toque la suelta. Con la cuenta parada, la pone a cero.'},
  [a+2]:{a,p:[O.t[2].B],t:'Modo',d:'Cambia entre el cronómetro y la hora.'},
  [a+3]:{a,p:[O.d],t:'Pantalla',d:'Minutos, segundos y, más pequeñas, las centésimas de segundo.'}}),
 // el calibre de motor/cal.js: CAL, la regla; CSL, la corredera. m: qué se mide con él, 'f', por fuera; 'd', por dentro
 cal:(a,m='f')=>({
  [a+0]:{a,p:[CAL],z:[zCaja(-.0140,.0004,-.0410,-.0004,-.003,.006,CAL),zCaja(-.0010,.0180,-.0410,-.0084,-.003,.006,CSL)],t:'Patas',d:'Abrazan la pieza y miden por fuera. El cero de la regla está en la cara de la pata fija: por eso la lectura es la distancia entre las dos.'},
  [a+1]:{a,p:[CAL],z:[zCaja(-.0002,.0070,.0152,.0340,-.003,.006,CAL),zCaja(-.0070,.0002,.0196,.0340,-.003,.006,CSL)],t:'Orejas',d:'Miden por dentro: se meten en el hueco y se abren hasta que tocan las dos paredes.'},
  [a+2]:{a,p:[CSL],z:zCaja(-.0010,.0345,-.0081,.0002,.0005,.006,CSL),t:'Nonio',d:'Sus 20 divisiones ocupan 19 mm, un poco menos que 20 de la regla. Por eso solo una de sus rayas coincide con otra de la regla, y esa dice la fracción de milímetro. Aprecia 0,05 mm.'},
  [a+3]:{a,p:[CAL],z:zCaja(.0010,.1560,.0002,.0150,-.003,.006,CAL),t:'Regla',d:'Da los milímetros enteros: los que quedan a la izquierda del cero del nonio.'},
  [a+4]:{a,p:[CSL],z:[zCaja(.0160,.0240,.0185,.0260,-.003,.006,CSL),zCaja(.0230,.0330,-.0160,-.0084,-.005,.008,CSL)],t:'Tornillo y rueda',d:'La rueda de abajo mueve la corredera con el pulgar, poco a poco. El tornillo de arriba la fija, para leer sin que se corra.'},
  [a+5]:{a,p:[CSL],z:zCaja(.1560,.2600,.0040,.0110,-.003,.006,CSL),t:'Sonda',d:'Sale por la punta lo mismo que se abren las patas. Con ella se mide la profundidad de un agujero.'}}),
 // el depósito con su cinta graduada: x, su eje; R, radio de fuera; y0, el cero de la cinta; m, hasta dónde llega (m); L, a qué alturas hay raya roja (m)
 cinta:(a,x,R,y0,m,w,L,d)=>({
  [a+'c']:{a,sol:true,z:zCaja(-w,w,y0-.004,y0+m+.002,R-.004,R+.0015,SC,MX(x,0,0)),t:'Cinta graduada',d},
  ...Object.fromEntries(L.map((h,i)=>[a+'r'+i,{a,sol:true,z:zCil('y',y0+h-.0012,y0+h+.0012,R+.0004,x,0,SC),t:'Raya roja',d:'De rotulador, cada 5 cm, y da la vuelta al depósito. Sirve para mirar bien: cuando la parte de delante tapa a la de detrás, tienes los ojos justo a su altura y la lectura es buena.'}]))}),
 // un grifo de laboratorio (GR, lo que devuelve grifoLab) y su manguera (G, el grupo de mangT)
 grifo:(a,GR,G,d)=>({
  [a+0]:{a,p:[GR.K],t:'Mando del grifo',d},
  [a+1]:{a,p:[G],t:'Manguera',d:'De plástico transparente. Lleva el agua del grifo al depósito y se engancha en el borde para que no se salga.'}})};
// agua de un depósito: la zona, hasta donde llegue en cada momento. x: su eje; R, radio de dentro; y0, fondo; y(): altura del agua
AYT.agua=(x,R,y0,y)=>zCil('y',0,1,R,0,0,SC,()=>MX(x,y0,0).multiply(new THREE.Matrix4().makeScale(1,Math.max(.002,y()-y0),1)));
// un chorro: P, una lista que se rehace cada vez que se mira. p, v: de dónde sale y con qué velocidad; y: hasta qué altura cae
AYT.chorro=(P,p,v,y)=>{const t=(v.y+Math.sqrt(Math.max(0,v.y*v.y+19.6*(p.y-y))))/9.8;P.length=0;for(let i=0;i<=16;i++){const s=t*i/16;P.push([p.x+v.x*s,p.y+v.y*s-4.9*s*s,p.z+v.z*s])}};
// un fregadero metido en la mesa: el hueco con su borde, que es lo que se ve. x0, x1, z0, z1: el hueco
AYT.freg=(x0,x1,z0,z1)=>zCaja(x0-.018,x1+.018,-.001,.010,z0-.018,z1+.018,SC);
// un recuadro de lectura que la ayuda tapa u oculta se borra de la imagen, y vuelve cuando se destapa (rectIn, en core.js)
setTimeout(()=>{const v=new MutationObserver(L=>{if(L.some(m=>(m.oldValue||'').includes('tapado')!==m.target.classList.contains('tapado')))invalidate()});for(const e of box.querySelectorAll('.pin'))v.observe(e,{attributes:true,attributeOldValue:true,attributeFilter:['class'],subtree:true})},0);
