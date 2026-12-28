# Difracción de electrones: un haz atraviesa grafito y en la pantalla del tubo salen dos anillos
from esq import *
CAR='cua-dif'
def d(en):
    t=lambda a,b:b if en else a;o=''
    Y=76
    # el tubo
    o+=D('M20 58h112q18 0 28 -14q22 -28 40 -28h6a16 60 0 0 1 0 120h-6q-18 0 -40 -28q-10 -14 -28 -14h-112q-8 0 -8 -8v-20q0 -8 8 -8Z',GR,1.6)
    # filamento, ánodo, grafito
    o+=P([(34,66),(40,71),(34,76),(40,81),(34,86)],RO,2)+T(37,110,t('filamento','filament'))
    o+=L(84,62,84,71,None,3.4)+L(84,81,84,90,None,3.4)
    o+=F(46,Y,112,Y,AZ,2.2,7)+B(116,62,6,28,'currentColor',1)+T(119,51,t('grafito','graphite'))
    o+=P([(37,60),(37,30),(54,30)],None,1.5)+P([(84,60),(84,30),(67,30)],None,1.5)+L(58,22,58,38,None,1.7)+L(64,26,64,34,None,4)+T(61,17,'_U_~{A}',NA,13)
    # el haz se abre en dos conos
    for q,c in ((44,AZ),(24,AZ)):
        for s in (-1,1):o+=L(124,Y,214,Y+s*q,c,1.5,None,.8)
    o+=K(124,150,218,150,'_L_',NA,0,-5)+L(124,94,124,144,NA,1,'2 3')+L(218,132,218,144,NA,1,'2 3')
    # la pantalla de frente
    X=290;o+=C(X,Y,50,GR,1,'#10201a')+C(X,Y,34,'#6fe39a',3.4)+C(X,Y,19,'#6fe39a',3.4)+Bc(X,Y,4,'#c8ffd8')
    o+=K(X-34,136,X+34,136,'_D_~{1}',NA,0,16)+L(X-34,Y+4,X-34,130,NA,1,'2 3')+L(X+34,Y+4,X+34,130,NA,1,'2 3')
    o+=T(X,18,t('en la pantalla','on the screen'))
    return svg(344,158,o,t('Dentro de un tubo sin aire, un filamento suelta electrones, una tensión los acelera y atraviesan una lámina de grafito. En la pantalla, a una distancia L, dibujan dos anillos.','Inside a tube without air, a filament releases electrons, a voltage accelerates them and they go through a graphite foil. On the screen, at a distance L, they draw two rings.'))
DIB={'':d}
EXP=[('','',['En un tubo de vacío, un filamento caliente emite electrones, que una tensión <i>U</i><sub>A</sub> acelera hacia una lámina muy fina de grafito. Según de Broglie, a cada electrón le corresponde una onda, tanto más corta cuanto mayor es su cantidad de movimiento. Aquí mide unas centésimas de nanómetro, menos que la distancia entre los átomos del grafito.',
 'Por eso el grafito difracta los electrones, como una red difracta la luz. Está formado por muchos cristales pequeños orientados al azar, y cada distancia entre planos de átomos da en la pantalla fluorescente un anillo completo, no un punto. Al aumentar la tensión, la longitud de onda disminuye y los anillos se cierran.'],
 ['In a vacuum tube, a hot filament emits electrons, which a voltage <i>U</i><sub>A</sub> accelerates towards a very thin graphite foil. According to de Broglie, each electron has an associated wave, which is shorter the larger its momentum. Here it measures a few hundredths of a nanometre, less than the distance between the atoms of the graphite.',
 'That is why graphite diffracts the electrons, as a grating diffracts light. It is made of many small crystals oriented at random, and each distance between planes of atoms gives a whole ring on the fluorescent screen, not a dot. As the voltage is raised, the wavelength drops and the rings close.'])]
