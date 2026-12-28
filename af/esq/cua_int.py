# Interferencias y difracción: el láser atraviesa algo pequeño y en la pantalla sale una figura
from esq import *
CAR='cua-int'
RJ='#ff5a50'
def dib(en,k):
    t=lambda a,b:b if en else a;o=''
    Y=74
    # láser, placa y pantalla, de lado
    o+=R(8,60,56,28,None,1.7,'none',4)+T(36,79,t('láser','laser'))+F(68,Y,104,Y,RO,2.4,8)
    X=120;S=212
    # a, distancia de la placa a la pantalla
    o+=K(X,134,S,134,'_a_',NA,0,-6)
    if k=='p1':
        o+=P([(X,30),(X,65)],None,3.6)+P([(X,71),(X,77)],None,3.6)+P([(X,83),(X,118)],None,3.6)
        o+=Ke(X-9,68,X-9,80,'_g_',X-17,99,NA,12,'end')
        for q in (-30,-15,0,15,30):o+=L(X+3,Y+q*.03,S-3,Y+q,RO,1.4,None,.75)
        o+=T(X,22,t('doble rendija','double slit'))
    elif k=='p2':
        o+=P([(X,30),(X,68)],None,3.6)+P([(X,80),(X,118)],None,3.6)+Ke(X-9,68,X-9,80,'2_R_',X-17,99,NA,12,'end')
        for q in (-34,-20,0,20,34):o+=L(X+3,Y+q*.03,S-3,Y+q,RO,1.4,None,.75)
        o+=T(X,22,t('abertura','aperture'))
    else:
        o+=P([(X,30),(X,118)],None,1.2)+''.join(L(X-3,34+5*i,X+3,34+5*i,None,2) for i in range(17))
        for q in (-38,-19,0,19,38):o+=L(X+3,Y+q*.03,S-3,Y+q,RO,1.4,None,.75)
        o+=Ke(X-9,99,X-9,104,'_d_',X-17,107,NA,11,'end')+T(X,22,t('red','grating'))
    o+=L(S,28,S,120,None,3)+T(S,22,t('pantalla','screen'))
    # la pantalla, de frente
    x,y,w,h=236,30,102,88;cx,cy=x+w/2,y+h/2;o+=R(x,y,w,h,GR,1,'#1c1416',3)
    if k=='p1':
        for i in range(-3,4):o+=B(cx+13*i-3.2,cy-10,6.4,20,RJ,3,1-abs(i)*.18)
        o+=K(cx,cy+24,cx+26,cy+24,'','#ff9a5c')+T(cx+13,cy+38,'_d_~{2}','#ff9a5c',13)
    elif k=='p2':
        o+=Bc(cx,cy,9,RJ)+C(cx,cy,18,RJ,4,op=.75)+C(cx,cy,29,RJ,3,op=.45)+K(cx,cy,cx+29,cy,'','#ffd0b8')+T(cx+40,cy+4,'_r_~{n}','#ffd0b8',12)
    else:
        for i in range(-2,3):o+=Bc(cx+20*i,cy-6,4.4,RJ,1-abs(i)*.2)
        o+=K(cx,cy+12,cx+40,cy+12,'','#ff9a5c')+T(cx+20,cy+27,'_r_~{2}','#ff9a5c',13)
    o+=T(cx,134,t('lo que se ve','what is seen'))
    al={'p1':('Un láser atraviesa dos rendijas muy juntas, separadas una distancia g, y en una pantalla a una distancia a se ve una fila de manchas brillantes.','A laser goes through two slits very close together, a distance g apart, and on a screen at a distance a a row of bright spots is seen.'),'p2':('Un láser atraviesa un agujero de radio R y en una pantalla a una distancia a se ve una mancha rodeada de anillos.','A laser goes through a hole of radius R and on a screen at a distance a a spot surrounded by rings is seen.'),'p3':('Un láser atraviesa una red de líneas muy juntas y en una pantalla a una distancia a se ven puntos separados.','A laser goes through a grating of lines very close together and on a screen at a distance a separate dots are seen.')}[k]
    return svg(344,142,o,t(*al))
DIB={k:(lambda en,k=k:dib(en,k)) for k in ('p1','p2','p3')}
EXP=[('pp pp1','p1',['Un láser ilumina dos rendijas muy próximas, que por difracción se comportan como dos focos coherentes. En la pantalla se superponen las dos ondas. Hay un máximo donde la diferencia entre los dos caminos es un número entero de longitudes de onda, y un mínimo donde es un número semientero.',
 'Resulta una serie de máximos equidistantes, cuya separación es proporcional a la longitud de onda y a la distancia a la pantalla e inversamente proporcional a la distancia entre las rendijas. Midiéndola con una regla se obtiene la longitud de onda del láser, inferior a una milésima de milímetro.'],
 ['A laser lights two slits very close together, which behave by diffraction as two coherent sources. The two waves are superposed on the screen. There is a maximum where the difference between the two paths is a whole number of wavelengths, and a minimum where it is a half-integer number.',
 'The result is a series of equally spaced maxima, whose separation is proportional to the wavelength and to the distance to the screen and inversely proportional to the distance between the slits. Measuring it with a ruler gives the wavelength of the laser, less than a thousandth of a millimetre.']),
 ('pp pp2','p2',['Un láser atraviesa una abertura circular de unas décimas de milímetro. Según el principio de Huygens, cada punto de la abertura emite una onda secundaria, y todas ellas interfieren en la pantalla. El resultado es la figura de difracción de Airy, un disco central muy brillante rodeado de anillos cada vez más débiles.',
 'Cuanto menor es la abertura, más se abre la figura. Con una longitud de onda conocida, el radio de los anillos da el de la abertura.'],
 ['A laser goes through a circular aperture a few tenths of a millimetre wide. According to Huygens’ principle, each point of the aperture emits a secondary wave, and all of them interfere on the screen. The result is the Airy diffraction pattern, a very bright central disc surrounded by fainter and fainter rings.',
 'The smaller the aperture, the more the pattern opens. With a known wavelength, the radius of the rings gives that of the aperture.']),
 ('pp pp3','p3',['Una red de difracción es una placa con muchas líneas paralelas, todas a la misma distancia. Las ondas que salen de las rendijas que quedan entre ellas interfieren, y solo se refuerzan en las direcciones en las que la diferencia de camino entre dos contiguas es un número entero de longitudes de onda. Por eso en la pantalla se ven máximos estrechos y separados.',
 'Cuanto más juntas están las líneas, mayores son esos ángulos. Con una longitud de onda conocida, la posición de los máximos da la distancia entre líneas.'],
 ['A diffraction grating is a plate with many parallel lines, all at the same distance. The waves that come out of the slits left between them interfere, and only reinforce each other in the directions in which the path difference between two neighbouring ones is a whole number of wavelengths. That is why narrow, separate maxima are seen on the screen.',
 'The closer together the lines are, the larger those angles. With a known wavelength, the position of the maxima gives the distance between lines.'])]
