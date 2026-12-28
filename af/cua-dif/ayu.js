/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Datos del tubo, del soporte y de los límites: hojas del fabricante. TUG, HOL y FUE.g: los marcos del tubo, del soporte y de la fuente (cua_elec.js)
{const FR=new THREE.Matrix4().copy(ebM).multiply(MX(0,0,EB.z)),luce=()=>lumD()>.02,
 // un punto de la pantalla (mm): qué ángulo forma con el haz sin desviar, visto desde la lámina
 ang=(x,y,z)=>{const p=V3(x/1000,y/1000,z/1000).sub(EDU.uG.value);return z<38?9:p.angleTo(EDU.uU.value)},A1_=()=>EDU.uAl.value.x,A2_=()=>EDU.uAl.value.y,
 // la circunferencia de la pantalla que se ve con el ángulo a
 cir=a=>()=>{const G=EDU.uG.value,U=EDU.uU.value,x=V3(0,1,0).cross(U).normalize(),y=U.clone().cross(x),R=TD.Ri-.0004,q=a();return Array.from({length:40},(_,i)=>{const f=i*Math.PI/20,d=U.clone().multiplyScalar(Math.cos(q)).addScaledVector(x,Math.sin(q)*Math.cos(f)).addScaledVector(y,Math.sin(q)*Math.sin(f)),h=G.dot(d);return G.clone().addScaledVector(d,-h+Math.sqrt(h*h-G.lengthSq()+R*R))})},
 an=(a,b)=>(x,y,z)=>{const q=ang(x,y,z);return q>=a()&&q<b()},med=()=>(A1_()+A2_())/2,W=()=>EDU.uSp.value.x*2.2,kv=()=>S.on?FUE.D.s.replace('.',',')+' kV':'apagada';
AYU=ayuda([
{a:'Tubo de difracción',g:TUG,L:[
 ['pan',aC(0,0,51,38,65),'Pantalla fluorescente','Aquí se ven y se miden los anillos. Es una capa de polvo fluorescente, pegada al vidrio por dentro, que da luz verde donde chocan los electrones.','¿Y después, adónde van? Cada electrón que llega arranca otros de la capa, más lentos. El ánodo los atrae y vuelven a la fuente por el cable rojo: así se cierra el circuito.'],
 ['ani',{f:an(()=>A1_()*.5,med),o:cir(()=>A1_()+W()),n:12},'Anillo de dentro','Su diámetro es <i>D</i><sub>2</sub>. Lo forman los electrones que se reflejan en los planos del grafito más separados, los de <i>d</i><sub>2</sub> = 213 pm.','¿Por qué un anillo y no unos puntos? La lámina son muchísimos cristales diminutos, girados al azar. Cada uno daría unos pocos puntos, y entre todos completan el círculo.',{si:luce}],
 ['ane',{f:an(med,()=>A2_()+W()*1.3),o:cir(()=>A2_()+W()),n:13},'Anillo de fuera','Su diámetro es <i>D</i><sub>1</sub>. Lo forman los planos más juntos, los de <i>d</i><sub>1</sub> = 123 pm, que desvían más el haz.','Es una banda ancha y no una línea: el diámetro se mide entre los centros de la banda.',{si:luce}],
 ['pun',{f:an(()=>-1,()=>A1_()*.5),o:cir(()=>.024),n:5},'Punto central','Aquí dan los electrones que atraviesan la lámina sin desviarse. Es el centro de los dos anillos.','Es el sitio que más electrones recibe. En el laboratorio se baja la tensión entre medidas para no quemar la pantalla.',{si:luce}],
 ['amp',aE(0,0,0,65.5),'Ampolla al vacío','Sin aire, los electrones van de la lámina a la pantalla sin chocar con nada. Con aire no recorrerían ni un milímetro.','El vidrio es fino y soporta la presión de la atmósfera, así que el tubo se maneja con cuidado.',{vol:1,con:1}],
 ['can',aC(0,0,18.8,-141,-60),'Cañón de electrones','Produce el haz que llega a la lámina: el cátodo emite los electrones, el ánodo los acelera y el electrodo de enfoque los junta en un haz fino.','',{vol:1}],
 ['cat',aC(0,0,8,-116,-94),'Cátodo y filamento','De aquí salen los electrones del haz. El filamento calienta el cátodo, y el calor los arranca del metal: es el efecto termoiónico.','Por eso, al encender, se espera un minuto antes de subir la tensión: en frío no salen electrones.',{vol:1}],
 ['ano',aC(0,0,12,-94.5,-75.5),'Ánodo y enfoque','El ánodo, unido al polo positivo, acelera los electrones con la tensión <i>U</i><sub>A</sub>. De ella depende su longitud de onda.','Con 4 kV salen a unos 37 000 km/s, la octava parte de la velocidad de la luz. El electrodo de enfoque los junta en un haz fino.',{vol:1}],
 ['gra',aC(0,0,6.4,-72.5,-59),'Lámina de grafito','Es la que difracta los electrones: sus planos de átomos hacen de red de difracción.','¿Por qué no sirve una red como las de la luz? La longitud de onda de estos electrones es miles de veces más corta. La lámina tiene muy pocas capas de átomos, y se apoya en una rejilla de níquel.',{vol:1}],
 ['get',aC(0,0,27,-66,-57),'Mancha metálica','Ayuda a conservar el vacío del tubo: es una película de metal que atrapa el gas que queda dentro.','',{vol:1,con:1}],
 ['eti',aB(-16,16,11,20,-138,-112),'Etiqueta del tubo','Da los límites del tubo: 5 kV en el ánodo y 6,3 V en el filamento.','Con demasiada corriente la lámina de grafito se pondría al rojo y se rompería.',{n:20}],
 ['hz',Object.assign(aC(0,0,2.4,-109,-66),{con:1}),'Haz de electrones','Es el camino de los electrones, del cátodo a la lámina. Los puntos avanzan más deprisa cuanta más tensión hay.','En el laboratorio no se ve.',{vol:1,si:()=>AUGON&&luce(),n:6}],
 ['co',Object.assign(aC(0,0,13,-58,36),{con:1,o:()=>[...cir(A2_)(),EDU.uG.value.clone()]}),'Electrones difractados','Al atravesar la lámina, unos siguen rectos y otros se abren en dos conos. Donde un cono corta la pantalla se ve un anillo.','¿Cada electrón se reparte por el anillo? No: cada uno da en un solo punto. El anillo aparece al juntarse muchísimos, y saldría igual aunque pasaran de uno en uno.',{vol:1,si:()=>AUGON&&luce(),n:30}]]},
{a:'Soporte del tubo',g:HOL,L:[
 ['sop',aB(-97,97,-1,190,-105,120),'Soporte del tubo','Inclina el tubo para ver la pantalla de frente, y lleva la tensión a cada pieza por los bornes de detrás.','',{gen:1,de:HOB}],
 ['ran',aB(-81,81,15,34.5,27,41),'Ranura para bobinas',ayNO,'Es para otros tubos, en los que un campo magnético desvía el haz.',{n:40}],
 ['ram',aB(-36,36,33.6,68,40,108),'Rampa',ayNO,'Es el apoyo de otra bobina.']]},
{a:'Soporte del tubo',g:TUG,L:[
 ['esq',aB(-23,23,-79,-29,-68,-64),'Cuadro de conexiones','Dice a qué pieza va cada borne de detrás: F, filamento; C, cátodo; G, rejilla; A, ánodo.','El ánodo va al positivo y el cátodo, al negativo. Al revés no habría haz, porque el ánodo repelería a los electrones.'],
 ['fal',aC(0,-58.7,4.5,-68,-62),'Piloto de fallo','Se enciende si al filamento le llega demasiada tensión. El soporte la corta para que no se funda.',''],
 ['bF',aB(-29,-13,-65.6,-38,-155,-98),'Bornes del filamento, F3 y F4','Por ellos entran los 6,3 V que calientan el filamento.','Es un circuito aparte del de la alta tensión.'],
 ['bC',aB(-29,-13,-80,-65.6,-155,-98),'Borne del cátodo, C5','Une el cátodo con el polo negativo de la fuente. Por aquí entran los electrones que luego forman el haz.',''],
 ['bA',aB(13,29,-88,-65.6,-155,-98),'Borne del ánodo, A1','Lleva al ánodo la tensión <i>U</i><sub>A</sub>. Por aquí salen los electrones, de vuelta a la fuente.',''],
 ['bG',aB(13,29,-65.6,-51,-155,-98),...ayTN('Borne de la rejilla, G7','Grid socket, G7','Lleva la tensión a la rejilla, en los tubos que la tienen. Este no la tiene.','Takes the voltage to the grid, in tubes that have one. This one does not.',0)]]},
{a:'Fuente de alta tensión',g:FUE.g,m:FR,L:[
 ['fue',aB(-124,124,-24,96,-226,24),'Fuente de alta tensión','Da la tensión <i>U</i><sub>A</sub> que acelera los electrones, de 0 a 5 kV, y los 6,3 V que calientan el filamento.','Da muy poca corriente, como mucho 2 mA. Aun así, en el laboratorio los cables se ponen y se quitan con la fuente apagada.',{gen:1,de:()=>[FUE.B,FUE.k.B]}],
 ['fD',aB(-24.5,22.5,47,74,-2,5),'Pantalla de la fuente','Aquí se lee <i>U</i><sub>A</sub>, en kilovoltios. Aprecia 0,01 kV, y ese es su error.','¿Qué energía gana un electrón con 1 kV? 1000 eV: de ahí viene el electronvoltio.',{v:kv}],
 ['kv',aC(EB.K[0],EB.K[1],21,-1,22),'Mando de la alta tensión','Fija <i>U</i><sub>A</sub>. Con cada valor de la tabla se miden los diámetros de los dos anillos.','¿Qué les pasa a los anillos al girarlo? Con más tensión los electrones van más deprisa, y su longitud de onda es más corta.',{k:'kv',de:()=>FUE.k.B,v:kv}],
 ['fF',aB(-19,17,21.5,39,-1,62),'Salida de 6,3 V','Calienta el filamento del tubo.','Es alterna: da igual qué cable va en cada borne.'],
 ['fT',aB(27.5,43.5,21.5,39,-1,62),'Toma de tierra','Unida al polo negativo, deja a cero voltios el cátodo y el filamento. Así solo hay alta tensión en el lado del ánodo.',''],
 ['fN',aB(77,93,21.5,39,-1,92),'Polo negativo','Va al cátodo del tubo: de aquí salen los electrones del haz. El cable amarillo lo une a tierra.',''],
 ['fP',aB(77,93,52,69,-1,62),'Polo positivo','Va al ánodo del tubo. Recoge los electrones que vuelven de él, y así se cierra el circuito.',''],
 ['fW',aB(EBR[0]*1000+42-13,EBR[0]*1000+42+13,EBR[1]*1000-10,EBR[1]*1000+10,(-EB.D-EB.z)*1000-12,(-EB.D-EB.z)*1000+4),...ayGN('f.sw'),{n:20}]]},
{a:'Cables',L:[
 ['cR',aT(CBV.ro),'Cable del ánodo','Lleva al ánodo la alta tensión. Por él vuelven a la fuente los electrones que han llegado a la pantalla.','Son muy pocos: la corriente es de una o dos décimas de miliamperio.'],
 ['cA',aT(CBV.az),'Cable del cátodo','Une el polo negativo con el cátodo. Por él van los electrones de la fuente al tubo.',''],
 ['cT',aT(CBV.ti),'Cable de tierra','Une el polo negativo con la toma de tierra. Así el cátodo y el filamento quedan a cero voltios.','Sin él los anillos saldrían igual, pero el montaje sería menos seguro.']]},
{a:'Calibre',g:CAL,L:[
 ['cal',aB(-14,196,-42,34,-2,10),'Calibre','Con él se mide el diámetro de cada anillo. Se apoya en el vidrio, y el canto de cada pata se lleva al centro de la banda luminosa. «Medir anillos» lo coloca ante la pantalla.','Aprecia 0,05 mm, mucho menos que el ancho de la banda. Lo que limita la medida es situar su centro.',{gen:1,k:'cal',de:()=>PICK.filter(q=>q.userData.k==='cal'&&!q.userData.pick)}],
 ['cal_non',aB(-1.9,35,-8,.3,-.5,4.6),'Nonio','Da las partes de milímetro: se busca la raya del nonio que coincide con una de la regla. Aprecia 0,05 mm.','',{g:CSL,cer:2.4}],
 ['cal_tor',aB(16,24,19.2,24,-2,6.2),'Tornillo de fijación','Apretado, sujeta la parte móvil, para que la medida no cambie al separar el calibre de la pieza.','',{g:CSL,cer:2.4}],
 ['cal_rue',aB(23.2,32.8,-15.2,-8.1,-.5,4.6),'Apoyo del pulgar','Con el pulgar en él se abre y se cierra el calibre poco a poco, sin apretar la pieza.','',{g:CSL,cer:2.4}],
 ['cal_int',aB(-6.5,.5,19.2,33.6,-1,5.2),'Bocas para interiores','Miden por dentro, como el diámetro de un tubo o de un agujero: se abren hasta que tocan las paredes.','',{g:CSL,cer:2.4}],
 ['cal_pro',aB(172.2,240,5.5,9.5,-1,3),'Varilla de profundidad','Asoma por el extremo de la regla lo mismo que se abren las bocas, y así mide la profundidad de un hueco.','',{g:CAL,cer:2.4}]]}
],{pan:{'Tensión':'kv','Calibre':'cal','Posición del calibre':'cal','Abertura':'cal','Medir anillos':'cal'}})}
