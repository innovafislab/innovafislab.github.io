# Efecto Hall: las cargas, desviadas hacia el borde superior de la hoja. Lo mueve af/emo-hall/dib.js
# El profesor, 30 dic 2026: «¿a qué bordes te refieres? ¿Al superior e inferior? […] que se vea claramente […] abajo queda cargado negativo y arriba positivo. […] apenas se ve el campo ese que se forma […] colores que se identifiquen con el propio experimento, que no se repitan entre sí». Los colores, los de «Visualizar corriente y campo B»: B, azul; I, naranja; carga positiva, roja, y negativa, pizarra. La hoja, como se ve en la mesa desde el lado del rótulo: la corriente, hacia la derecha, y el campo, hacia dentro
from mov import *
CAR='emo-hall'
X,Y,W,H=62,46,186,78 # la cara de la hoja
def d(en):
    t=lambda a,b:b if en else a;o='';M=Y+H/2;D=7
    # el campo, por delante y por detrás de la hoja: se ve encima y debajo
    o+=GC('ca',B(X+9,14,W-30,H+66,AZ,8,.13)+''.join(BE(x,y) for x in (X+48,X+80,X+112,X+144) for y in (28,Y+H+20))+T(X+24,33,'_B_',AZ,15))
    # la hoja, con su espesor
    o+=P([(X,Y),(X+D,Y-6),(X+W+D,Y-6),(X+W,Y)],None,1.4,MT,True)+P([(X+W,Y),(X+W+D,Y-6),(X+W+D,Y+H-6),(X+W,Y+H)],None,1.4,'#b9c3cc',True)+B(X,Y,W,H,'var(--bg,#fff)',0)+R(X,Y,W,H,None,1.6,'rgba(139,152,166,.20)',0)
    o+=T(X-7,Y+1,t('borde','top'),None,11.5,'end')+T(X-7,Y+14,t('superior','edge'),None,11.5,'end')+T(X-7,Y+H-7,t('borde','bottom'),None,11.5,'end')+T(X-7,Y+H+6,t('inferior','edge'),None,11.5,'end')
    o+=T(X+W+12,Y+H-1,t('hoja','zinc'),None,11.5,'start')+T(X+W+12,Y+H+12,t('de zinc','foil'),None,11.5,'start')
    o+=Ke(X+W,Y,X+W+D,Y-6,'',0,0,GR,9)+T(X+W+15,Y+3,t('espesor _d_','thickness _d_'),None,11.5-.6*en,'start')
    # corriente, de lado a lado
    o+=F(10,M,X-7,M,NJ,2.6,9)+T(28,M-8,'_I_',NJ,15)+F(X+W+D+5,M,X+W+D+40,M,NJ,2.6,9)
    # campo eléctrico, de la carga positiva a la negativa. Sus flechas se apartan (dib.js) al paso de la carga que lleva dibujadas las dos fuerzas, para que no se mezclen
    o+=GC('ee',''.join(GC('ea',F(x,Y+16,x,Y+H-15,VE,2.4,9)) for x in (X+14,X+52,X+134,X+172))+''.join(GC('el',T(x,M+24,'_E_',VE,15,'start'),NV if x<X+99 else '') for x in (X+23,X+143)))
    # las cargas de la corriente; en la del centro, las dos fuerzas
    o+='<defs><clipPath id="hal"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath></defs><g clip-path="url(#hal)">'%(f(X+1),f(Y+1),f(W-2),f(H-2))
    for i in range(3):o+=GC('po',(FL('fm',0,-5,0,-23,VI,2.2,7)+FL('fe',0,5,0,23,VI,2.2,7) if i==1 else '')+QC(0,0,1,5.4)+(GC('tm',T(7,-12,'_F_~{m}',VI,12.5,'start'))+GC('te',T(7,22,'_F_~{e}',VI,12.5,'start')) if i==1 else ''),TR(X+31+62*i,M))
    o+='</g>'+GC('ac',''.join(QC(X+11+i*23.4,Y+7,1,4.8) for i in range(8)))+GC('fa',''.join(QC(X+11+i*23.4,Y+H-7,-1,4.8) for i in range(8)))
    # la tensión, entre los dos bordes
    x=X+W-16;V=327;o+=P([(x,Y-3),(x,8),(V,8),(V,M-16)],None,1.5)+P([(x,Y+H),(x,162),(V,162),(V,M+16)],None,1.5)+C(V,M,16,None,1.6)+GC('uh',T(V,M+4,'_U_~{H}',None,13.5))
    s=svg(344,168,o,t('Una hoja de zinc vista de frente. La corriente I la recorre hacia la derecha y el campo magnético B entra en el papel. Las cargas positivas se acumulan en el borde superior, y el inferior queda negativo. Entre los dos hay un campo eléctrico E, hacia abajo, y una tensión UH.','A zinc foil seen from the front. The current I flows along it to the right and the magnetic field B goes into the page. The positive charges build up at the top edge, and the bottom edge is left negative. Between the two there is an electric field E, pointing down, and a voltage UH.'))
    return FIG(s,'hal',[t('Sin campo magnético, las cargas de la corriente avanzan rectas por la hoja.','Without a magnetic field, the charges of the current go straight along the foil.'),
      t('El campo magnético, %s, entra en el papel (%s) y las desvía hacia el borde superior, que queda positivo. El inferior queda negativo.','The magnetic field, %s, goes into the page (%s) and deflects them towards the top edge, which is left positive. The bottom edge is left negative.')%(it('B'),BEf),
      t('Entre los dos bordes se forma un campo eléctrico, %s, que crece hasta que su fuerza, %s, iguala a la magnética, %s. Queda una tensión, %s.','An electric field, %s, forms between the two edges and grows until its force, %s, equals the magnetic one, %s. A voltage, %s, remains.')%(it('E'),it('F','e'),it('F','m'),it('U','H'))],2)
DIB={'':d}
EXP=[('','',['Una corriente, <i>I</i>, recorre una hoja de zinc situada en un campo magnético, <i>B</i>, perpendicular a ella. La fuerza de Lorentz desvía las cargas que se mueven, y entre el borde superior y el inferior de la hoja aparece una tensión, <i>U</i><sub>H</sub>. Es el efecto Hall.',
  'Las cargas del dibujo son positivas (huecos). Con electrones, los signos de los dos bordes se invierten, y por eso el signo de <i>U</i><sub>H</sub> dice cuáles son. En un metal hay muchísimas y se mueven muy despacio, así que <i>U</i><sub>H</sub> es de unos microvoltios y hay que amplificarla.'],
  ['A current, <i>I</i>, flows along a zinc foil placed in a magnetic field, <i>B</i>, perpendicular to it. The Lorentz force deflects the moving charges, and a voltage, <i>U</i><sub>H</sub>, appears between the top edge and the bottom edge of the foil. This is the Hall effect.',
  'The charges in the drawing are positive (holes). With electrons, the signs of the two edges are reversed, and so the sign of <i>U</i><sub>H</sub> tells which they are. In a metal there are a great many and they move very slowly, so <i>U</i><sub>H</sub> is a few microvolts and has to be amplified.'])]
