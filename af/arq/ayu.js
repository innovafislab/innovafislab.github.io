/* ================= la ayuda: qué es cada cosa ================= */
{const di=()=>DIN[D.d],dg=()=>di().g;
ayuda({R:{Dinamómetro:'des','La esfera':'vas'},AP:{
 din:{n:'Dinamómetro',p:()=>[dg()],d:'Mide la fuerza con la que sostiene la esfera: el peso <i>w</i> cuando está en el aire y el peso aparente <i>F</i> cuando está dentro del agua. La diferencia es el empuje, del que se obtiene la densidad del agua.'},
 esf:{n:'Esferas'},
 bra:{n:'Brazo',p:[AR],d:'Sirve para sumergir la esfera. Al leer <i>F</i>, el agua tiene que cubrirla del todo, y la esfera no debe tocar el fondo, porque el vaso sostendría parte del peso. Arrástralo, o usa «Altura».'},
 vas:{n:'Vaso con agua',p:VA.g.children.filter(q=>!(q.isMesh&&q.geometry.type==='PlaneGeometry')),d:'Contiene el agua cuya densidad se quiere medir. La esfera debe quedar cubierta del todo y sin tocar el fondo ni las paredes: si se apoyara, el dinamómetro marcaría menos y el empuje parecería mayor.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el diámetro <i>D</i> de cada esfera, con el que se calcula su volumen. El volumen hace falta para obtener la densidad del agua a partir del empuje. Tócalo para medir.'}},
L:{...ayCal({}),
 ...Object.fromEntries(ESN.map((n,i)=>['es'+i,{a:'esf',p:[ESF[i].B],t:'Esfera de '+n.toLowerCase(),d:'Es uno de los cinco cuerpos que se pesan en el aire y dentro del agua. Las esferas tienen el mismo volumen y distinto peso, para comprobar que el empuje no depende del peso. Toca una para colgarla.'}])),
 des:{a:'din',sol:true,z:zCil('y',-DR.z-.1010,-DR.z+.0020,.0082,0,0,dg),i:()=>D.d,t:'Escala',d:['Da la fuerza, <i>w</i> o <i>F</i>, en el borde del indicador rojo. Llega hasta 1 N, con una raya cada 0,01 N.','Da la fuerza, <i>w</i> o <i>F</i>, en el borde del indicador rojo. Llega hasta 2 N, con una raya cada 0,02 N.','Da la fuerza, <i>w</i> o <i>F</i>, en el borde del indicador rojo. Llega hasta 5 N, con una raya cada 0,05 N.']},
 dce:{a:'din',p:()=>[di().B],z:zCaja(-.008,.008,-DR.T0-.0004,-DR.T0+.0050,-.008,.008,dg),t:'Tuerca del cero',d:'Se usa antes de empezar, para que el indicador marque 0 cuando no cuelga nada. Así <i>w</i> y <i>F</i> se leen directamente en la escala.'},
 dtu:{a:'din',p:()=>DIN.filter((d,i)=>i!==D.d).map(d=>d.g),t:'Los otros dinamómetros',d:'Hay tres, de 1, 2 y 5 N, porque las esferas tienen pesos muy distintos. Para cada una conviene usar el de menor alcance que pueda con ella, porque sus rayas valen menos. Toca uno para colgarlo.'},
 fpe:{a:'esf',p:[A_W.g],si:()=>AUGON,n:1,t:'El peso',d:'Es la fuerza con la que la Tierra atrae la esfera. No cambia al sumergirla, aunque el dinamómetro marque menos.'},
 fem:{a:'esf',p:[A_E.g],si:()=>AUGON,n:1,t:'El empuje',d:'Es la fuerza que hace el agua hacia arriba, igual al peso del agua desalojada. Por eso permite obtener la densidad del agua. Es constante cuando el agua cubre la esfera del todo.'},
 ffo:{a:'esf',p:[A_N.g],si:()=>AUGON&&A_N.g.visible,n:1,t:'La fuerza del fondo',d:'Aparece cuando la esfera se apoya en el vaso, que sostiene parte del peso. El dinamómetro marca entonces menos que <i>F</i>, así que hay que subir un poco la esfera antes de leer.'},
 fdi:{a:'esf',p:[A_T.g],si:()=>AUGON,n:1,t:'La fuerza del dinamómetro',d:'Es la que se lee en la escala. Sumada al empuje, equilibra el peso. Por eso dentro del agua es menor que en el aire.'}}})}
