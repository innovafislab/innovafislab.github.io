//@@FILE ../cua-fra/ayu_hg.js
/* ----- la ayuda del osciloscopio digital ----- */
// Los sitios, en milímetros, desde la esquina de abajo a la izquierda de su frente. XYV: está en modo XY; PX(x0, x1, y0, y1): un trozo de su pantalla, en puntos de los 800 × 480 que tiene
const ayDig=()=>{const K=k=>OD.K.find(q=>q[0]===k),B=k=>OD.B.find(q=>q[0]===k),XYV=()=>!!S.od.xy&&!S.od.off,[X0,Y0,X1,Y1]=OD.L,PX=(a,b,c,d)=>aB(X0+a/800*(X1-X0),X0+b/800*(X1-X0),Y1-c/480*(Y1-Y0),Y1-d/480*(Y1-Y0),-9,4),
 R=(k,t,d,c,p)=>{const q=K(k);return ['r'+k,aC(q[1],q[2],9.6,-1,18),t,d,c,Object.assign({k:'r'+k,de:()=>OSD.k[k].B},p)]},T=(k,t,d,c,p)=>{const q=B(k);return ['k'+k,aB(q[1]-q[3]/2-.6,q[1]+q[3]/2+.6,q[2]-q[4]/2-.6,q[2]+q[4]/2+.6,-2,9),t,d,c,Object.assign({k:'k'+k,de:()=>OSD.t[k].B},p)]},
 ch=(i,u,o)=>['c'+(i+1),aC(OD.ch[i][0],OD.ch[i][1],16.5,-3,120),'Entrada del canal '+(i+1),o,'El adaptador la reparte en dos bornes: el rojo es la señal, y el negro, la masa.'],
 cm='El acoplamiento se deja en CC, para que pase la señal entera. En CA se perdería el cero, y no se podrían leer las tensiones.';
return {a:'Osciloscopio',g:OSD.g,m:ODF,L:[
 ['osc',aB(-2,303,-12,146,-78,130),'Osciloscopio','Dibuja la curva del experimento: la corriente del colector frente a la tensión de aceleración.','Está en modo XY: dibuja la señal del canal 2 frente a la del canal 1, en vez de cada una frente al tiempo.',{gen:1,de:()=>[OSD.B,...Object.values(OSD.k).map(q=>q.B),...Object.values(OSD.t).map(q=>q.B)]}],
 ['oX',PX(30,310,162,416),'Curva de Franck-Hertz','En horizontal, <i>U</i><sub>X</sub>; en vertical, <i>U</i><sub>Y</sub>. Cada una se lee contando divisiones desde el cero de su canal y multiplicándolas por los voltios por división.','¿Por qué cae la corriente? A esas tensiones los electrones tienen la energía justa para excitar un átomo: se la dejan, y llegan menos al colector.',{si:XYV,con:1}],
 ['oT',PX(22,782,20,138),'Las dos señales frente al tiempo','En amarillo, <i>U</i><sub>X</sub>; en azul, <i>U</i><sub>Y</sub>. En rampa se repiten 50 veces por segundo; en manual se quedan fijas.','',{si:XYV,con:1}],
 ['oM',PX(330,782,147,416),'Medidas de cada canal','<i>V</i> es la tensión media del canal. En manual las tensiones están fijas, y aquí se leen <i>U</i><sub>X</sub> y <i>U</i><sub>Y</sub> mejor que contando divisiones.','<i>T</i> y <i>f</i> son el periodo y la frecuencia de la señal, y <i>Vpp</i>, lo que hay entre su valor más alto y el más bajo.',{si:()=>XYV()&&!S.od.mn,con:1}],
 ['oF',PX(0,800,424,480),'Escalas','Dicen cuántos voltios vale cada división de cada canal y dónde está su cero, en divisiones desde el centro.','',{si:XYV,con:1}],
 ['oN',PX(0,800,0,480),'Pantalla del osciloscopio','Está dibujando las señales frente al tiempo. Para volver a la curva se pulsa «Adquirir» y, en el menú que sale, «Modo XY».','',{si:()=>!S.od.xy&&!S.od.off,con:1}],
 R('v0','Escala del canal 1','Dice cuántos voltios de <i>U</i><sub>X</sub> vale cada división en horizontal. Se elige para que la curva llene la gráfica sin salirse.','',{v:()=>OSL.Vx(S.od.c[0].v)}),
 R('v1','Escala del canal 2','Dice cuántos voltios de <i>U</i><sub>Y</sub> vale cada división en vertical. Se elige para que la curva llene la gráfica sin salirse.','',{v:()=>OSL.Vx(S.od.c[1].v)}),
 R('y0','Posición del canal 1','Mueve la curva de lado. Sirve para poner el cero de <i>U</i><sub>X</sub> en una línea de la gráfica y contar las divisiones desde ella.','Al apretar el mando, el cero vuelve al centro.'),
 R('y1','Posición del canal 2','Sube y baja la curva. Sirve para poner el cero de <i>U</i><sub>Y</sub> en una línea de la gráfica y contar las divisiones desde ella.','Al apretar el mando, el cero vuelve al centro.'),
 R('hs','Tiempo por división','Cambia el tiempo que vale cada división en la gráfica de arriba, la de las señales frente al tiempo.',''),R('hp','Posición horizontal','Mueve de lado la gráfica de arriba, la de las señales frente al tiempo.',''),
 R('tl','Nivel del disparo',ayNO,''),R('m','Mando multifunción','Al apretarlo se quita el menú de la pantalla.',''),
 T('adq','Adquirir','Abre el menú en el que se pone el modo XY, que dibuja un canal frente al otro. Es el que se usa en esta práctica.','El menú sale a la derecha de la pantalla, y sus opciones se cambian con las cinco teclas que tiene al lado.'),
 T('run','Marcha','Para la medida y la pone otra vez en marcha. Con ella parada, la curva se queda quieta y se lee mejor.','',{v:()=>S.od.run?'en marcha':'parada'}),
 T('c0','Canal 1','Abre el menú del canal 1.',cm),T('c1','Canal 2','Abre el menú del canal 2.',cm),
 T('auto','Auto',ayNO,'Elige las escalas por su cuenta.'),...[['util','Utilidad'],['med','Medidas'],['cur','Cursores'],['hor','Horizontal'],['mat','Matemáticas'],['tme','Menú del disparo'],['for','Forzar el disparo'],['cop','Copiar']].map(([k,t])=>T(k,t,ayNO,'')),
 ['kS',aB(170,186.5,OD.sk[4]-5,OD.sk[0]+5,-3,9),'Teclas del menú','Cambian las opciones del menú que esté abierto: cada una, la que tiene a su lado en la pantalla.','',{k:OD.sk.map((_,i)=>'ks'+i),de:()=>OD.sk.map((_,i)=>OSD.t['s'+i].B),n:24}],
 ch(0,'X','Recibe <i>U</i><sub>X</sub>, la tensión de aceleración dividida entre 10.'),ch(1,'Y','Recibe <i>U</i><sub>Y</sub>, la señal de la corriente del colector.')]}};
AYU=ayHg(ayDig());
