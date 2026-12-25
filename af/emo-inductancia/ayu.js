/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const T=ayS('T'),Li=ayS('L'),C=ayS('C'),Ci=ayS('C','i'),AP={},L={};
/* ----- lo que oscila ----- */
AP.cir={n:'Circuito que oscila'};
L.sol={a:'cir',p:()=>[SOS[S.c].g,...PLG.map(o=>o.g)],t:'Solenoide que se mide',i:()=>S.part,d:['Es la bobina cuya inductancia '+Li+' se busca. Unida a los condensadores forma un circuito que oscila, y de su periodo se obtiene '+Li+'. En esta parte se comparan tres con distinto número de vueltas y las mismas medidas.','Es la bobina cuya inductancia '+Li+' se busca. Unida a los condensadores forma un circuito que oscila, y de su periodo se obtiene '+Li+'. En esta parte se comparan tres del mismo diámetro y distinta longitud.','Es la bobina cuya inductancia '+Li+' se busca. Unida a los condensadores forma un circuito que oscila, y de su periodo se obtiene '+Li+'. En esta parte se comparan tres que solo se diferencian en el radio.']};
L.soe={a:'cir',p:()=>SOS.filter((o,i)=>i!==S.c).map(o=>o.g),t:'Solenoides que esperan',d:'Al tocar uno, pasa al montaje y se vuelve a medir '+T+' con él. Se comparan de tres en tres, y en cada parte se cambia una sola cosa, para ver cómo influye en '+Li+'.'};
L.con={a:'cir',p:[CAJ.B],z:zCaja(CX6.cx[2]-.0190,CX6.cx[2]+.0190,CX6.h+.0004,CX6.h+.0600,-.0150,.0150,CAJ.g),t:'Los dos condensadores',d:'Están en paralelo, y sus capacidades se suman: '+C+' = 1 nF + 470 pF = 1,47 nF. Como '+C+' se conoce y el periodo se mide, lo único que queda por saber es '+Li+'.'};
L.caj={a:'cir',p:[CAJ.g],t:'Caja de conexiones',d:'Aquí se cierra el circuito que oscila: el solenoide, por los cables amarillos, con los dos condensadores. De los mismos puntos salen los cables azules que llevan la tensión al osciloscopio.'};
L.cy=Object.assign(ayCa(HZ,'Y1','Y2'),{a:'cir',t:'Cables amarillos',d:'Unen el solenoide con los condensadores. Por ellos va y viene la corriente de la oscilación, cada vez un poco menor, porque el hilo del solenoide tiene resistencia: por eso la curva se amortigua.'});
/* ----- lo que lo pone a oscilar ----- */
AP.ind={n:'Lo que lo pone a oscilar'};
L.exc={a:'ind',p:[EXC.g],t:'Bobina de excitación',d:'Cuando su corriente cambia de golpe, cambia también su campo magnético, y eso induce en el solenoide la fem que lo pone a oscilar. No hay ningún cable entre los dos circuitos: solo los une ese campo.'};
L.cr=Object.assign(ayCa(HZ,'R1','R2'),{a:'ind',t:'Cables rojos',d:'Llevan la onda cuadrada del generador a la bobina de excitación. Es otro circuito, aparte del amarillo: solo sirve para darle un impulso cada vez que la tensión cambia de signo.'});
ayGen(AP,L,GEN,{ap:{n:'Generador de funciones',d:'Da una onda cuadrada a la bobina de excitación. En cada cambio de signo, el circuito del solenoide recibe un impulso y queda oscilando a su propio ritmo, que no depende del generador.'},
 fr:{t:'Frecuencia',d:'Los dos mandos fijan cada cuánto llega un impulso. Se deja en unos 500 Hz, para que la oscilación tenga tiempo de apagarse antes del siguiente. No cambia el periodo '+T+' que se mide.'},
 on:{t:'Forma de la onda',v:()=>['senoidal','triangular','cuadrada'][S.gs],d:'Tiene que ser la cuadrada: su cambio brusco es lo que da el impulso. Con las otras dos la corriente cambia poco a poco, y el circuito no queda oscilando.'},
 am:{t:'Amplitud',d:'Hace el impulso más o menos fuerte. La oscilación sale más alta o más baja en la pantalla, pero su periodo no cambia.'}});
/* ----- osciloscopio ----- */
ayOsc(AP,L,OSC,{ap:{n:'Osciloscopio',d:'Dibuja la oscilación del circuito del solenoide: a lo ancho, el tiempo; a lo alto, la tensión. En él se mide el periodo '+T+', la única medida que se toma con cada solenoide.'},
 pan:{t:'Pantalla',d:'Aquí se mide '+T+'. Se cuentan los cuadros que ocupan varias oscilaciones, se multiplican por el tiempo que vale cada uno y se divide entre el número de oscilaciones. Con un doble clic se ve en grande.'},
 T:{t:'Tiempo por división',v:()=>otTxt(S.td)+'/div',d:'Fija cuánto tiempo vale cada cuadro a lo ancho, y por eso entra en el cálculo de '+T+'. Con cada solenoide se vuelve a ajustar, hasta que se vean varias oscilaciones bien separadas.'},
 V:{t:'Voltios por división',v:()=>ovTxt(S.vd)+'/div',d:'Fija cuánta tensión vale cada cuadro a lo alto. En '+T+' no influye: solo se ajusta para que la oscilación ocupe la pantalla y se vea bien dónde está cada máximo.'},
 X:{t:'Posición horizontal',d:'Mueve la curva a los lados. Con él se lleva un máximo justo a una línea vertical, y desde ella se empiezan a contar los cuadros.'},
 Y:{t:'Posición vertical',d:'Sube o baja la curva, para centrarla en la pantalla después de cambiar los voltios por división.'},
 niv:{t:'Nivel del disparo',d:'En la práctica no hace falta tocarlo. El circuito recibe muchos impulsos por segundo, y el disparo hace que todas las oscilaciones se dibujen una encima de otra: por eso la curva se ve quieta.'},
 e1:{t:'Entrada del canal 1',d:'Aquí llega la tensión de los condensadores. Esta entrada se comporta como otro condensador, muy pequeño, en paralelo con ellos: es la capacidad '+Ci+' = 20 pF, que se suma a '+C+'.'}});
AP.cab={n:'Cables'};L.cb=Object.assign(ayCa(HZ,'B1','B2'),{a:'cab',t:'Cables azules',d:'Llevan al osciloscopio la tensión que hay entre los extremos de los condensadores, que es la que se ve oscilar en la pantalla.'});
ayuda({AP,L,ini:ayIni('El generador y la bobina de excitación, con los cables rojos, ponen a oscilar el circuito del solenoide y los condensadores, con los amarillos. En la pantalla se mide el periodo, y de él se obtiene '+Li+'.')})}
