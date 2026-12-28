/* ================= la ayuda: qué papel tiene cada cosa en la práctica (tubo de mercurio) ================= */
//@@FILE ../cua-fra/ayu_uni.js
// Los sitios, en milímetros. Estufa: desde el centro de su frente, en la mesa; su placa, desde el centro de su borde de arriba. osc: el grupo del osciloscopio
const ayHg=osc=>{const Y0=HTX.y0*1000,Y1=HTX.y1*1000,YK=HTX.yk*1000,YG=HTX.yg*1000,YE=HTX.ye*1000,ZT=HTX.z*1000,TV=MX(HTX.x,0,HTX.z,-Math.PI/2),hb=HB*1000,ht=HT*1000,f=HO.F*1000,
 E_=(k,h=62)=>aC(HSK[k][0],-HSK[k][1],14.5,-1,h),
 // las piezas del tubo se explican igual en el esquema de la placa que en el propio tubo
 PT={cat:['Cátodo','Emite los electrones. Un filamento lo calienta por dentro, y el calor los arranca: es el efecto termoiónico.','Cuanto más caliente está, más electrones salen y mayor es la corriente. Se regula con el caldeo, <i>U</i><sub>F</sub>.'],
  rej:['Rejilla','Acelera los electrones: está a la tensión <i>U</i><sub>A</sub>, positiva respecto al cátodo. Casi todos la atraviesan y siguen hacia el colector.','Está a unos 8 mm del cátodo. En ese camino, un electrón choca con muchísimos átomos.'],
  col:['Colector','Recoge los electrones que consiguen llegar. Su corriente, <i>I</i><sub>s</sub>, es la que se mide.','Está unos voltios más negativo que la rejilla. Los electrones que han dejado su energía en un choque no pueden con esa diferencia, y la corriente cae.'],
  vap:['Vapor de mercurio','Con sus átomos chocan los electrones. Si un electrón lleva menos energía que <i>E</i><sub>Hg</sub>, rebota y no la pierde; si llega a ella, se la puede dejar al átomo.','Por eso la corriente cae cada vez que los electrones tienen la energía justa para excitar un átomo.']},
 T={F:['Cable del filamento','Lleva al tubo la corriente que calienta el cátodo. Vuelve por el cable del cátodo.',''],
  K:['Cable del cátodo','Une el cátodo con el cero de tensión del aparato de control. Por él vuelve también la corriente del filamento.',''],
  A:['Cable de la rejilla','Lleva al tubo la tensión <i>U</i><sub>A</sub>, que acelera los electrones.',''],
  E:['Cable del colector','Trae la corriente del colector, <i>I</i><sub>s</sub>, de unos pocos nanoamperios.','Es coaxial: el hilo va por dentro de una malla unida a tierra, que lo protege de los ruidos eléctricos.'],
  X:['Cable de <i>U</i><sub>X</sub>','Lleva al canal 1 del osciloscopio la tensión de aceleración dividida entre 10: es el eje horizontal de la curva.',''],Y:['Cable de <i>U</i><sub>Y</sub>','Lleva al canal 2 del osciloscopio la señal de la corriente del colector: es el eje vertical de la curva.',''],
  N:['Cable de masa','Une la masa del aparato de control con la del canal 1 del osciloscopio.','De esa misma salida va otro cable a la masa del canal 2, enchufado encima de este.'],
  M:['Cable de masa','Une la masa del aparato de control con la del canal 2 del osciloscopio.','']};
return ayuda([
{a:'Estufa',g:EST.g,L:[
 ['est',aB(-93,93,-1,394,-176,34),'Estufa','Calienta el tubo hasta 175 °C para que haya vapor de mercurio, con cuyos átomos chocan los electrones.','De la temperatura depende cuánto vapor hay. Con más, hay más choques y llega menos corriente; con menos, el tubo se descarga antes.',{gen:1,de:()=>[EST.B,...EST.swB]}],
 ['pin',aB(34,58,ht-1,ht+27,-68,-52),'Pinza del termómetro',ayNO,'Es para comprobar la temperatura con un termómetro.',{n:20}],
 ['v1',aB(-92.5,-88,hb+83,hb+193,-111.5,-53.5),'Ventana','Por ella se ve el tubo, con el cátodo al rojo. Un doble clic acerca la vista.','',{vol:1,con:1,k:'vt1'}],
 ['v2',aB(-29,29,hb+83,hb+193,-168,-163),'Ventana','Por ella se ve el tubo, con el cátodo al rojo. Un doble clic acerca la vista.','',{vol:1,con:1,k:'vt2'}],
 ['res',aB(-60,58,hb+16,hb+36,-132,-30),'Resistencia de la estufa','Calienta el tubo. Se enciende y se apaga sola para mantener la temperatura elegida.','',{n:66}],
 ['son',aB(66,79,hb+20,244,-146,-126),'Sonda de temperatura','Mide la temperatura que hay junto al tubo, la que enseña la pantalla de la estufa.','',{n:30}],
 ['tpa',aB(-21.5,42,f+16.5,f+35,-4,2),'Pantalla de la estufa','Enseña la temperatura que hay dentro y, debajo, la elegida. No se mide hasta que coinciden, porque la curva cambia mucho con la temperatura.','En el laboratorio la estufa tarda entre 5 y 10 minutos en calentarse.',{v:()=>S.oh?Math.round(D.tb)+' °C':''}],
 ['tem',{f:(x,y,z)=>z>-5&&z<8&&Math.abs(x-58.8)<9&&Math.min(Math.abs(y-f-34.5),Math.abs(y-f-17.7))<8,o:()=>[34.5,17.7].flatMap(v=>[0,1,2,3,4,5,6,7].map(i=>V3((58.8+5.6*Math.cos(i*Math.PI/4))/1000,(f+v+5.6*Math.sin(i*Math.PI/4))/1000,.002))),n:15},'Botones de la temperatura','Eligen la temperatura del tubo, de grado en grado. La práctica se hace a 175 °C.','',{k:['mas','men','ts'],v:()=>S.ts+' °C'}],
 ['tsw',aB(-78,-61,f+10.7,f+32.3,-6,6),...ayTN('Interruptor de la estufa','Oven switch','Enciende y apaga la estufa. Al empezar ya está encendida.','Switches the oven on and off. It is already on at the start.'),{de:()=>EST.swB}],
 ['tle',aC(-38,f+35,4.4,-5,4),...ayTN('Piloto «Calienta»','“Calienta” (heating) light','Está encendido mientras la resistencia calienta. Se enciende y se apaga solo, para mantener la temperatura.','It is lit while the heating element is on. It goes on and off by itself, to keep the temperature.')],
 ['taj',aC(-38,f+17.8,3.4,-5,3),...ayTN('Ajuste del termostato','Thermostat adjustment','Por este agujero se llega con un destornillador al ajuste de la temperatura que mide la estufa. Se deja como está.','Through this hole a screwdriver reaches the adjustment of the temperature measured by the oven. It is left as it is.')]]},
{a:'Placa del tubo',g:EST.g,m:MX(0,HT-.0030,HZ),L:[
 ['pla',aB(-85,85,-240,5,-3,9),'Placa del tubo','Sujeta el tubo dentro de la estufa y lleva sus conexiones a los cuatro bornes de delante.','Cada cable une dos bornes con la misma letra: uno de esta placa y otro del aparato de control.'],
 ['bE',E_('E',66),'Borne del colector, E','Por aquí sale la corriente del colector, <i>I</i><sub>s</sub>, la que se mide.','Son unos pocos nanoamperios. Por eso su cable lleva una malla, que lo protege de los ruidos eléctricos.'],
 ['bA',E_('A'),'Borne de la rejilla, A','Lleva a la rejilla la tensión <i>U</i><sub>A</sub>, que acelera los electrones.','Detrás hay una resistencia que protege el tubo si se descarga.'],
 ['bF',E_('F'),'Borne del filamento, F','Por aquí entra la corriente que calienta el cátodo. Vuelve por el borne K.',''],
 ['bK',E_('K'),'Borne del cátodo, K','Es el cero de las tensiones del tubo: <i>U</i><sub>A</sub> se cuenta desde aquí.','']]},
{a:'Esquema del tubo',g:EST.g,m:MX(0,HT-.0030,HZ),L:[
 ['sE',aB(-15,15,-113,-99,-2,4),...PT.col,{con:1}],
 ['sG',aB(-23,31,-126,-113.5,-2,4),...PT.rej,{con:1}],
 ['sH',aB(-41,-12,-138,-123,-2,4),...PT.vap,{con:1}],
 ['sK',aB(-17,17,-176,-139,-2,4),...PT.cat,{con:1}],
 ['sX',aB(-17,17,-141,-107,-2,4),'Electrones','Son los puntos naranjas: salen despacio del cátodo y van cada vez más deprisa hacia la rejilla.','En las franjas violetas tienen ya la energía justa para excitar un átomo de mercurio: se la dejan, y vuelven a empezar casi parados.',{si:()=>!!AUGR.on,con:1}]]},
{a:'Tubo de Franck-Hertz',g:EST.g,m:TV,L:[
 ['tub',Object.assign(aC(0,0,16.5,Y0-1,Y1+2),{con:1}),'Tubo de Franck-Hertz','En él ocurre el experimento: los electrones van del cátodo a la rejilla a través del vapor de mercurio, y los que la pasan llegan al colector.','No tiene aire, para que los electrones solo choquen con átomos de mercurio.',{vol:1}],
 ['cat',aC(0,0,8.4,YK-27,YK),...PT.cat,{vol:1}],
 ['vap',Object.assign(aC(0,0,12,YK+.3,YG-.6),{con:1}),...PT.vap,{vol:1,n:17,si:()=>!AUGR.on}],
 ['ele',Object.assign(aC(0,0,12,YK+.3,YG-.6),{con:1}),'Electrones y átomos','Los puntos naranjas son electrones, y los grises, átomos de mercurio. Un destello violeta es un choque en el que un electrón deja su energía a un átomo.','El átomo la devuelve enseguida como luz ultravioleta, que no se ve.',{vol:1,n:17,si:()=>!!AUGR.on}],
 ['rej',aC(0,0,12.6,YG-.6,YG+.7),...PT.rej,{vol:1,n:9}],
 ['col',aC(0,0,9,YE-.8,YE+17),...PT.col,{vol:1,n:13}],
 ['cue',aC(0,0,5.2,Y1-.5,Y1+36),'Cuello de cerámica','Aísla el hilo del colector. El vidrio muy caliente conduce un poco, y esa corriente se sumaría a la que se mide.','',{vol:1}],
 ['gho',aC(0,0,14.6,Y0-.5,Y0+4),'Gotas de mercurio','De aquí sale el vapor que llena el tubo al calentarlo.','La cantidad de vapor depende del punto más frío del tubo. Por eso va entero dentro de la estufa.',{vol:1,n:12}]]},
ayUni(),
osc,
ayPol(M1,'ma',{t:'Polímetro',md:()=>S.d,tag:'p0',d:'Mide la tensión de aceleración, <i>U</i><sub>A</sub>, entre la rejilla y el cátodo. En manual, con él se anotan las tensiones de los máximos y los mínimos.',c:'En rampa la tensión cambia 50 veces por segundo, y la lectura no sirve.',
 s:['Se usa en 200 V de continua, con un error de 0,1 V. Por debajo de 20 V se puede pasar a ese alcance, que aprecia 0,01 V.',ayUNO]}),
...['S','T'].map(k=>ayCab(CBS[k].g,Object.keys(T).map(n=>['c'+n+k,CBC[k][n],...T[n]])))
],{pan:{'Tensión de aceleración mínima':'um','Tensión de aceleración máxima':'ux','Tensión de caldeo':'uf','Tensión de frenado':'ue','Temperatura de la estufa':'tem','Osciloscopio':'osc','Modo':'mb','V ':'ma'}})};
