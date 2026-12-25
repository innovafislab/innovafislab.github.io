/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const y=BO.yc,X=BM.X,Y=BM.Y,zp=BM.zp,d_='<i>d</i>',C0='<i>C</i><sub>0</sub>',L_='<i>L</i>',
 bo=j=>zCil('z',zp-.0010,MM.cl[j]?zp+.0340:.0024,.0088,X(BM.J[j][0]),Y(BM.J[j][1]),MM.g,MM.F),fuera=()=>PLA.filter(p=>p.q<.5).map(p=>p.B),dentro=()=>PLA.filter(p=>p.q>=.5).map(p=>p.B);
ayuda(ayU({AP:{pla:{n:'Condensador de placas'},pln:{n:'Planchas'},cab:{n:'Cables'},
 ban:{n:'Banco',p:[BNC.B],z:zCaja(-.3020,.3020,-.0010,BO.r+.0008,-.1300,.1300),d:'Mantiene las placas paralelas, para que la distancia '+d_+' sea la misma en todos sus puntos, como pide la fórmula.'},
 mm:{n:'Polímetro de sobremesa',p:[MM.g],d:'Mide la capacidad del condensador, <i>C</i><sub>m</sub>, que es lo que se anota con cada número de planchas. Incluye la de los cables y el montaje, '+C0+', y por eso hay que restarla.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el grosor de las planchas, que es la distancia '+d_+' entre las placas. Con una regla el error sería demasiado grande, porque son muy finas. Tócalo para medir.'},
 reg:{n:'Regla',p:[RGG],d:'Mide el lado '+L_+' de una plancha, que es también el de las placas. Con él se calcula su superficie <i>S</i>. Tócala para medir; su error es media división.'}},
L:{
 pm:{a:'pla',p:[MB],i:()=>AUGON?2:S.n?1:0,t:'Placa móvil',d:['Una de las dos placas del condensador. Sin planchas se puede arrastrar: para medir '+C0+' tiene que estar lo más lejos posible de la otra.','Una de las dos placas del condensador. Se aprieta contra las planchas: así la distancia '+d_+' entre una placa y otra es justo su grosor.','Las cargas las pone el polímetro al medir. La capacidad dice cuántas caben por cada voltio: más cuanto más juntas están las placas.']},
 pf:{a:'pla',p:ayMa(BNC.B,'bal'),i:()=>AUGON?1:0,t:'Placa fija',d:['La otra placa del condensador. Es un cuadrado de lado '+L_+', como las planchas: de ahí sale la superficie <i>S</i> de la fórmula.','Tiene tantas cargas como la otra placa, pero de signo contrario.']},
 va:{a:'pla',p:[MG,BNC.g],z:[zCil('x',-.1260,BO.HOLD-BO.TP-.0006,.0100,y,BO.dz,MG),zCil('x',XI+BO.TP+.0006,XI+BO.TP+.2010,.0100,y,BO.dz,BNC.g)],t:'Vástagos aislantes',d:'Sujetan las placas y son de un plástico que no conduce. Si condujeran, las cargas pasarían de una placa a la otra por el banco, y no habría condensador.'},
 hu:{a:'pla',sol:true,si:()=>!S.n&&!CM.on&&PLA.every(p=>p.q<=0),z:zCaja(-.5,.5,-.1380,.1380,-.1380,.1380,BNC.g,()=>mul(MX(XI-DN/2,y,BO.dz),new THREE.Matrix4().makeScale(Math.max(.002,DN-.0080),1,1))),i:()=>AUGON?1:0,t:'Hueco entre las placas',
  d:['Aquí se meten las planchas. Antes, sin ninguna y con las placas lo más separadas posible, se mide '+C0+': la capacidad de los cables y del montaje, que hay que restar de todas las medidas.','Las líneas son el campo que crean las cargas de las placas. Cuanto más juntas están, más carga guardan con la misma tensión.']},
 pi:{a:'pln',p:fuera,si:()=>fuera().length>0,t:'Planchas',d:'Su material es el que se estudia: se busca su permitividad <i>ε</i>. Se meten entre las placas de una a siete, para ver cómo cambia la capacidad con la distancia. Toca la pila para meter la siguiente.'},
 pd:{a:'pln',p:dentro,si:()=>dentro().length>0,t:'Planchas puestas',d:'Separan las placas: la distancia '+d_+' es el grosor total de las que hay puestas. Tócalas para sacar la última.'},
 re:{a:'ban',p:ayMa(BNC.B,'brg'),t:'Regla del banco',d:'Dice a qué distancia están las placas cuando no hay planchas. Con planchas no se usa: '+d_+' se mide con el calibre.'},
 cc:{a:'cal',p:[CSL],t:'Nonio',d:'Aquí se lee el grosor: los milímetros, donde cae el cero del nonio, y los 0,05 mm, en la raya del nonio que coincide con una de la regla.'},
 /* polímetro */
 ml:{a:'mm',p:ayMa(MM.B,'bmled'),t:'Pantalla',d:'Aquí se lee la capacidad, en nanofaradios. Su error es una unidad de la última cifra, 0,001 nF.'},
 tc:{a:'mm',p:['mmb10'],t:'Tecla de capacidad',d:'Es la función de la práctica, y ya está puesta. Con ella el polímetro mide la capacidad de lo que hay entre sus dos cables.'},
 to:{a:'mm',p:[0,1,2,3,4,5,6,7,8,9,11,12,13].map(i=>'mmb'+i),t:'Las demás teclas',d:'En esta práctica no hacen falta: el polímetro ya está midiendo capacidad y busca la escala él solo.'},
 jb:{a:'mm',p:[MM.B],z:['V','COM'].map(bo),t:'Bornes que se usan',d:'De aquí salen los dos cables que van a las placas.'},
 jn:{a:'mm',p:[MM.B],z:['A2','A20'].map(bo),t:'Bornes libres',d:'En esta práctica no se usan: son para medir corrientes.'},
 cV:ayCa(HV,'V',{t:'Cable de la placa móvil',d:'Une la placa móvil con el polímetro. Entre este cable y el otro también cabe algo de carga: es parte de '+C0+', que se mide al principio y se resta.'}),
 cG:ayCa(HZ,'G',{t:'Cable de la placa fija',d:'Une la placa fija con el polímetro. Entre este cable y el otro también cabe algo de carga: es parte de '+C0+', que se mide al principio y se resta.'})}}))}
