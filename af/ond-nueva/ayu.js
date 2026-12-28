/* ================= la ayuda: qué es cada cosa ================= */
{const gr=()=>!!S.t,pe=()=>!S.t,PXY=(x0,y0,x1,y1)=>{const f=(x,y)=>[(x/PW-.5)*.2840,(.5-y/PH)*.1775],[a,b]=f(x0,y0),[c,d]=f(x1,y1);return zCaja(a,c,d,b,-.002,.002,PSC)};
const X={itl:Object.assign({a:'itf',p:[ITB],z:zCil('y',.0226,.0246,.0026,.0095,-.0210,ITF)},AYD('Piloto','Light','Está encendido mientras la interfaz está conectada al ordenador, del que recibe la corriente.','It is lit while the interface is connected to the computer, from which it gets its power.')),
 pro:Object.assign({a:'pc',sol:true,z:PXY(0,0,1280,112)},AYD('Programa','Program','Graba el sonido sin parar y dibuja la señal y su espectro. En esta práctica no hace falta tocar sus menús.','It records the sound continuously and draws the signal and its spectrum. There is no need to touch its menus in this experiment.'))};
ayuda({R:{Arco:'reg',Extremo:'reg'},AP:{
 dia:{n:'Diapasones'},
 caj:{n:'Caja de resonancia',p:()=>CAJ.map(c=>c.B),si:gr,d:'Refuerza el sonido del diapasón para que el sensor lo registre bien. El aire de su interior entra en resonancia, porque la caja mide aproximadamente una cuarta parte de la longitud de onda.'},
 mic:{n:'Sensor de sonido',p:[MIB],d:'Recoge el sonido de los diapasones y lo convierte en una señal eléctrica, de la que el ordenador obtiene la frecuencia.'},
 itf:{n:'Interfaz',p:[ITB],d:'Une el sensor con el ordenador. Mide la señal 8192 veces por segundo y envía los valores al programa que la dibuja.'},
 pc:{n:'Ordenador',p:[LPB,PSC],d:'Muestra en directo el sonido y su espectro. En él se lee la frecuencia de cada diapasón y se miden los batidos. Toca la pantalla para abrirla en grande.'},
 reg:{n:'Regla',p:[RGB],d:'Mide la longitud <i>L</i> de las barras del diapasón, de la que depende su frecuencia. Se lee en el fondo del arco y en el extremo de la barra, y <i>L</i> es la diferencia.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el grosor <i>b</i> de la barra en la dirección en la que vibra. Hace falta para obtener el módulo de Young a partir de las frecuencias. Tócalo para medir.'}},
L:{...X,...ayCal({}),
 dA:{a:'dia',p:[DG[0].B],si:gr,t:'Diapasón A',d:'Da una frecuencia cercana a 440 Hz. Cuando suena a la vez que el B se producen los batidos que se estudian en esta parte. Tócalo para golpearlo.'},
 dB:{a:'dia',p:[DG[1].B],si:gr,t:'Diapasón B',d:'Es igual que el A, pero la pesa baja un poco su frecuencia. Esa pequeña diferencia es la que produce los batidos cuando suenan los dos a la vez. Tócalo para golpearlo.'},
 pes:{a:'dia',p:[PEB],si:gr,n:1,t:'Pesa',d:'Sirve para cambiar la frecuencia del diapasón B y, con ella, la de los batidos. Cuanto más arriba está, más baja la frecuencia. Arrástrala.'},
 aro:{a:'dia',sol:true,z:zCaja(-.0190,.0190,-.0030,.0060,-.0064,.0064,()=>S.t?DG[0].G:DP[D.cur].G),t:'Fondo del arco',d:'Es el punto desde el que se mide la longitud <i>L</i> del diapasón, donde se unen sus dos barras.'},
 ...Object.fromEntries(DP.map((q,i)=>['dp'+i,{a:'dia',p:[q.B],si:pe,i:()=>D.cur===i?0:1,t:'Diapasón '+(i+1),d:['Es el diapasón cuya frecuencia se mide ahora. Al golpearlo vibran sus dos barras y el sensor recoge el sonido. Tócalo para golpearlo.','Es uno de los siete diapasones de acero que se comparan. Solo se diferencian en la longitud <i>L</i>, para obtener cómo cambia con ella la frecuencia. Tócalo para ponerlo en el soporte.']}])),
 seg:{a:'pc',sol:true,n:1,z:PXY(20,116,1260,378),t:'Señal',d:'Muestra el sonido de los dos últimos segundos. Cuando suenan dos diapasones a la vez, la amplitud sube y baja: son los batidos, y aquí se mide su periodo.'},
 esp:{a:'pc',sol:true,n:1,z:PXY(20,386,1260,752),t:'Espectro',d:'Muestra las frecuencias que componen el sonido. Cada diapasón da un máximo. El número que aparece es la frecuencia del mayor, la que hay que anotar.'},
 air:{a:'caj',sol:true,si:()=>AUGON&&gr(),n:1,z:[0,1].map(i=>zCaja(-CW/2+CT,CW/2-CT,CY+CT,CY+CH-CT,-CL/2+CT,CL/2,CAJ[i].g)),t:'El aire de la caja',d:'Muestra cómo vibra el aire dentro de la caja, muy ampliado. El movimiento es nulo junto al fondo y máximo en la boca, por donde sale el sonido reforzado.'}}})}
