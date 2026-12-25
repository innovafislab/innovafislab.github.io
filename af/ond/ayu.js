/* ================= la ayuda: qué es cada cosa ================= */
{const gr=()=>!!S.t,pe=()=>!S.t,PXY=(x0,y0,x1,y1)=>{const f=(x,y)=>[(x/PW-.5)*.2840,(.5-y/PH)*.1775],[a,b]=f(x0,y0),[c,d]=f(x1,y1);return zCaja(a,c,d,b,-.002,.002,PSC)};
ayuda({AP:{
 dia:{n:'Diapasones'},
 caj:{n:'Caja de resonancia',p:()=>CAJ.map(c=>c.B),si:gr,d:'El diapasón solo mueve muy poco aire, y casi no se oye. La caja vibra con él y pone a sonar el aire que tiene dentro. Su largo está elegido para esa nota: una cuarta parte de la longitud de la onda en el aire.'},
 mic:{n:'Sensor de sonido',p:[MIB],d:'Un micrófono. El sonido es aire que se aprieta y se afloja muchas veces por segundo; el sensor convierte esos cambios en una tensión eléctrica.'},
 itf:{n:'Interfaz',p:[ITB],d:'Mide la señal del sensor 8192 veces por segundo y manda los números al ordenador. Con tantas medidas, una nota de 440 Hz se dibuja con casi veinte puntos en cada vaivén.'},
 pc:{n:'Ordenador',p:[LPB,PSC],d:'Dibuja el sonido en directo y calcula de qué frecuencias está hecho. Toca la pantalla para verla en grande y medir en ella.'},
 maz:{n:'Mazo',p:[MAB],d:'Tiene la cabeza de goma. Con un golpe blando suena casi solo la nota del diapasón; con uno de metal se oirían también otras mucho más agudas.'},
 reg:{n:'Regla',p:[RGB],d:'Está de pie para medir <i>L</i> sin tocar el diapasón. Se lee dos veces, en el fondo del arco y en el extremo de la barra, y se restan.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide <i>b</i>, el grosor de la barra en la dirección en que se dobla. Una barra más gruesa es más rígida y vibra más deprisa. Tócalo para medir.'}},
L:{
 dA:{a:'dia',p:[DG[0].B],si:gr,t:'Diapasón A',d:'De aluminio. Da casi 440 Hz, el la con el que afinan las orquestas. Sus dos barras se doblan a la vez en sentidos opuestos: así el pie apenas se mueve, y se puede sujetar por ahí sin apagar el sonido. Tócalo para golpearlo.'},
 dB:{a:'dia',p:[DG[1].B],si:gr,t:'Diapasón B',d:'Igual que el A, pero con una pesa en una barra, que le baja un poco la nota. Si suenan los dos a la vez, el sonido se hace fuerte y débil, una y otra vez: son los batidos.'},
 pes:{a:'dia',p:[PEB],si:gr,n:1,t:'Pesa',d:'La barra tiene que mover también esta pesa, y vibra más despacio. Cuanto más arriba está, donde la barra se mueve más, más baja la nota. Arrástrala.'},
 pie:{a:'dia',sol:true,si:gr,z:[0,1].map(i=>zCaja(-.0070,.0070,-.0420,-.0190,-.0070,.0070,DG[i].G)),t:'Pie',d:'Sube y baja un poquito mientras las barras se abren y se cierran. Es tan poco que no se ve, pero así pasa la vibración a la caja.'},
 aro:{a:'dia',sol:true,z:zCaja(-.0190,.0190,-.0030,.0060,-.0064,.0064,()=>S.t?DG[0].G:DP[D.cur].G),t:'Fondo del arco',d:'Desde aquí se mide <i>L</i>. Es donde cada barra está sujeta: por debajo ya casi no se dobla.'},
 ...Object.fromEntries(DP.map((q,i)=>['dp'+i,{a:'dia',p:[q.B],si:pe,i:()=>D.cur===i?0:1,t:'Diapasón '+(i+1),d:['De acero. Sus dos barras se doblan a la vez en sentidos opuestos, hacia dentro y hacia fuera: así el pie apenas se mueve, y se puede sujetar por ahí sin apagar el sonido. Tócalo para golpearlo.','Los siete son iguales en todo menos en la longitud: del 1, el más largo y grave, al 7, el más corto y agudo. Toca este para ponerlo en el soporte.']}])),
 sop:{a:'dia',p:[SOP],si:pe,t:'Soporte',d:'Pesa mucho para no moverse con el golpe. Sujeta el diapasón solo por el pie.'},
 bas:{a:'dia',p:[BAS],si:pe,t:'Base',d:'Guarda los siete por orden, del más largo al más corto.'},
 boc:{a:'caj',sol:true,si:gr,z:[0,1].map(i=>zCaja(-CW/2,CW/2,CY,CY+CH,CL/2-.0120,CL/2+.0010,CAJ[i].g)),t:'Boca de la caja',d:'La caja está abierta solo por este lado, por donde entra y sale el aire. Las dos se ponen boca con boca para que el sonido de una llegue bien a la otra y al sensor.'},
 seg:{a:'pc',sol:true,n:1,z:PXY(20,116,1260,378),t:'Señal',d:'Cómo cambia la presión del aire en los dos últimos segundos. Con un diapasón se va apagando poco a poco. Con dos, se hincha y se encoge una y otra vez: cada bulto es un batido.'},
 esp:{a:'pc',sol:true,n:1,z:PXY(20,386,1260,752),t:'Espectro',d:'Separa el sonido en las frecuencias que lo forman, como un prisma separa la luz en colores. Cada diapasón da un pico. El número es la frecuencia del pico más alto.'},
 cab:{a:'itf',p:()=>[CABS[TALL?1:0][S.t].g],t:'Cables',d:'Uno trae la señal del sensor, todavía eléctrica. El otro lleva al ordenador los números, por USB, y de paso le da corriente a la interfaz.'},
 ...AYT.cal('cal','f'),
 air:{a:'caj',sol:true,si:()=>AUGON&&gr(),n:1,z:[0,1].map(i=>zCaja(-CW/2+CT,CW/2-CT,CY+CT,CY+CH-CT,-CL/2+CT,CL/2,CAJ[i].g)),t:'El aire de dentro',d:'Junto al fondo no puede moverse, y en la boca es donde más va y viene. Aquí el movimiento está muy aumentado: el de verdad es de milésimas de milímetro.'}}})}
