/* ----- la ayuda del aparato de control ----- */
// Los sitios, en milímetros, desde el centro del borde de abajo de su frente. o: lo que cambia de un tubo a otro, {clave: [qué hace, contexto, opciones]}
const ayUni=(o={})=>{const vo=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−')+' V',
 U=(k,h=78)=>aC(USK[k][0],USK[k][1],8.8,-1,h),UM=(k,t,d,c,p)=>[k,aC(UKN[k][0],UKN[k][1],13,-1,21),t,d,c,Object.assign({k:['u'+k,k],de:()=>UNI.k[k].B},p)];const G={a:'Aparato de control',g:UNI.g,m:unX(0,0),L:[
 ['uni',aB(-108,108,-10,156,-176,30),'Aparato de control','Da al tubo las tensiones que necesita, amplifica la corriente del colector y prepara las dos señales que van al osciloscopio.','',{gen:1,de:()=>[UNI.B,UNI.Bb,...Object.values(UNI.k).map(k=>k.B),UNI.asa]}],
 ['uD',aB(-87,-27.5,86,115.5,-1,5),'Pantalla','Enseña las tensiones que está dando el aparato. Para los máximos y los mínimos se anota la del polímetro.',''],
 UM('uf','Caldeo, <i>U</i><sub>F</sub>','Calienta el filamento del cátodo. Se deja en 8 V: con más, salen más electrones y la curva es más alta.','Si se sube demasiado, la curva se sale de la pantalla y el cátodo se gasta antes.',{v:()=>vo(S.uf)}),
 UM('ug','Rejilla, <i>U</i><sub>G</sub>',ayNO,'Es para tubos con una rejilla más, junto al cátodo.'),
 UM('um','Aceleración mínima, <i>U</i><sub>mín</sub>','En manual es la tensión <i>U</i><sub>A</sub> que recibe el tubo. Se mueve despacio para buscar los máximos y los mínimos de la corriente.','En rampa es la tensión en la que empieza la curva.',{v:()=>vo(S.um)}),
 UM('ux','Aceleración máxima, <i>U</i><sub>máx</sub>','Es la tensión en la que acaba la rampa. Al subirla poco a poco aparecen más máximos.','Si la corriente se dispara, el tubo se está descargando: hay que bajarla.',{v:()=>vo(S.ux)}),
 UM('ue','Tensión de frenado, <i>U</i><sub>e</sub>','Frena los electrones entre la rejilla y el colector: solo llegan los que llevan energía de sobra. Es la que marca los mínimos de la curva.','Se usa la menor con la que se vean bien: cuanto mayor es, menos corriente llega.',{v:()=>vo(S.ue)}),
 UM('gn','Amplificación','Se deja al máximo, como pide la ficha. Así 1 V de <i>U</i><sub>Y</sub> son 12 nA de corriente del colector.','En otra posición esa relación no se conoce.'),
 ['mb',aB(1,18,51,72,-1,9),'Manual o rampa','En rampa, la tensión sube de la mínima a la máxima 50 veces por segundo, y se ve la curva entera. En manual se queda fija, y así se miden los máximos y los mínimos con el polímetro.','',{k:'mb',de:()=>UNI.bt.mb.B,v:()=>S.man?'manual':'rampa'}],
 ['pb',aB(70,87,51,69,-1,9),'Signo del frenado',ayNO,'Con este tubo la tensión tiene que frenar siempre.',{k:'pb',de:()=>UNI.bt.pb.B}],
 ['hF',U('F'),'Salida del caldeo, F','Da la corriente que calienta el filamento del tubo.',''],
 ['hK',U('K',108),'Borne del cátodo, K','Es el cero de las tensiones del tubo. Aquí se conecta también el polímetro.',''],
 ['hG',U('G'),'Salida de la rejilla, G',ayNO,''],
 ['hA',U('A',108),'Salida de la aceleración, A','Da <i>U</i><sub>A</sub>, la tensión que acelera los electrones. Aquí se conecta también el polímetro que la mide.',''],
 ['hE',aC(USK.E[0],USK.E[1],9.2,-1,64),'Entrada del colector, E','Recibe la corriente del colector, <i>I</i><sub>s</sub>, y la convierte en la tensión <i>U</i><sub>Y</sub>.',''],
 ['hX',U('X'),'Salida <i>U</i><sub>X</sub>','Da <i>U</i><sub>A</sub> dividida entre 10. Va al canal 1 del osciloscopio, el eje horizontal de la curva.','¿Por qué dividida? Los 80 V del aparato no cabrían en la pantalla.'],
 ['hN',U('N'),'Masa','Une el cero de tensión de este aparato con el del osciloscopio.',''],
 ['hY',U('Y'),'Salida <i>U</i><sub>Y</sub>','Da una tensión proporcional a la corriente del colector. Va al canal 2 del osciloscopio, el eje vertical de la curva.','Un osciloscopio solo mide tensiones. Por eso hay que convertir antes la corriente.']]};
 for(const q of G.L){const z=o[q[0]];if(z){q[3]=z[0];q[4]=z[1];if(z[2])q[5]=Object.assign(q[5]||{},z[2])}}return G};
