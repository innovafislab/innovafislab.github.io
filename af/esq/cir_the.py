# Teorema de Thévenin: el circuito de la ficha y su equivalente, con la misma carga. Lo mueve af/cir-the/dib.js
from mov import *
CAR='cir-the'
def d(en,p):
    t=lambda a,b:b if en else a;o='';r=lambda x,y,v=0:'<rect x="%s" y="%s" width="%s" height="%s" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/>'%(f(x-(4.5 if v else 10)),f(y-(10 if v else 4.5)),9 if v else 20,20 if v else 9)
    # la fuente, R1 a R6 y los dos puntos, como en la ficha
    yt,ym,yb=20,46,104;V0,M,A_,D_,X=16,58,100,126,146
    o+=P([(V0,yt),(48,yt)],None,1.6)+r(58,yt)+P([(68,yt),(A_,yt),(A_,ym)],None,1.6)+L(V0,yt,V0,71,None,1.6)+PI(V0,75)+L(V0,81,V0,yb,None,1.6)+L(V0,ym,27,ym,None,1.6)+r(37,ym)+L(47,ym,69,ym,None,1.6)+r(79,ym)+L(89,ym,X,ym,None,1.6)+L(V0,yb,X,yb,None,1.6)
    for x in (M,A_,D_):o+=L(x,ym,x,65,None,1.6)+r(x,75,1)+L(x,85,x,yb,None,1.6)+ND(x,yb)+ND(x,ym)
    o+=ND(V0,ym)+T(58,yt-8 if 0 else yt+16,'',None,11)+T(X-3,ym-8,'A',None,13)+T(X-3,yb+16,'B',None,13)
    # el equivalente
    x=214;o+=P([(x,71),(x,ym),(x+22,ym)],None,1.6)+R(x+22,ym-6,30,12,NA,1.8,'none',1.5)+T(x+37,ym-13,'_R_~{th}',NA,13)+P([(x+52,ym),(x+80,ym)],None,1.6)+PI(x,75)+P([(x,81),(x,yb),(x+80,yb)],None,1.6)+T(x+18,80,'_V_~{th}',NA,13,'start')+T(x+77,ym-8,'A',None,13)+T(x+77,yb+16,'B',None,13)+T(182,83,'=',None,24)
    # la misma carga en los dos, y lo que le llega
    for h,xx in (('a',X),('b',x+80)):o+=GC('ca',L(xx,ym,xx+12,ym,AZ,1.6)+L(xx,yb,xx+12,yb,AZ,1.6)+GC('rs',L(xx+12,ym,xx+12,62,AZ,1.6)+L(xx+12,88,xx+12,yb,AZ,1.6)+R(xx+7,62,10,26,AZ,1.8,'none',1.5))+PA('cc','M%s %sV%s'%(xx+12,ym,yb),AZ,2,None,NV))+Bc(xx,ym,2.8,'currentColor')+Bc(xx,yb,2.8,'currentColor')
    for h,xx in (('a',30),('b',216)):
        for i,(k,n,c) in enumerate((('bv','_V_',NA),('bi','_I_',AZ))):y=132+16*i;o+=T(xx-6,y+9,n,c,13,'end')+B(xx,y,100,10,GR,3,.18)+'<rect class="%s" x="%s" y="%s" width="50" height="10" rx="3" fill="%s"/>'%(k,xx,y,c)
    s=svg(344,162,o,t('A la izquierda, el circuito de la ficha, con una fuente y seis resistencias, y dos puntos, A y B. A la derecha, su equivalente: una sola fuente Vth con una sola resistencia Rth. Con la misma carga, los dos dan la misma tensión y la misma corriente.','On the left, the circuit of the worksheet, with a source and six resistors, and two points, A and B. On the right, its equivalent: a single source Vth with a single resistance Rth. With the same load, both give the same voltage and the same current.'))
    v,r_=it('V','th'),it('R','th')
    return FIG(s,'th%d'%p,[t('Con cualquier carga, el circuito de seis resistencias se comporta como uno con una sola.','With any load, the circuit of six resistors behaves like one with a single resistor.'),
      t('Los dos dan la misma tensión, %s, y la misma corriente, %s, sea cual sea la carga.','Both give the same voltage, %s, and the same current, %s, whatever the load.')%(it('V'),it('I')),
      t('Con la fuente y las seis resistencias, medidas por separado, se calculan %s y %s.','%s and %s are worked out from the source and the six resistors, measured separately.')%(v,r_) if p==1 else t('Sin carga, entre A y B hay %s. Al unir A y B pasa la corriente de cortocircuito.','Without a load, %s is found between A and B. On joining A and B, the short-circuit current flows.')%v],1)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
EXP=[('pp pp1','',['Un circuito de fuentes y resistencias, por complicado que sea, se comporta desde dos de sus puntos, A y B, como una sola fuente, <i>V</i><sub>th</sub>, en serie con una sola resistencia, <i>R</i><sub>th</sub>. Es el teorema de Thévenin, que evita resolver el circuito entero cada vez que cambia lo que se conecta entre A y B.',
  'En esta parte se miden por separado la fuente y las seis resistencias. Con esos valores se calculan después, a mano, <i>V</i><sub>th</sub> y <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors, however complicated, behaves from two of its points, A and B, like a single source, <i>V</i><sub>th</sub>, in series with a single resistor, <i>R</i><sub>th</sub>. This is Thévenin’s theorem, which saves solving the whole circuit each time what is connected between A and B changes.',
  'In this part the source and the six resistors are measured separately. With those values, <i>V</i><sub>th</sub> and <i>R</i><sub>th</sub> are worked out later, by hand.']),
 ('pp pp2','p2',['Un circuito de fuentes y resistencias, por complicado que sea, se comporta desde dos de sus puntos, A y B, como una sola fuente, <i>V</i><sub>th</sub>, en serie con una sola resistencia, <i>R</i><sub>th</sub>. Es el teorema de Thévenin, que evita resolver el circuito entero cada vez que cambia lo que se conecta entre A y B.',
  'En esta parte se mide en el circuito montado. La tensión entre A y B cuando no hay nada conectado entre los dos puntos es <i>V</i><sub>th</sub>. La corriente que circula al unir A y B en cortocircuito sirve para calcular <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors, however complicated, behaves from two of its points, A and B, like a single source, <i>V</i><sub>th</sub>, in series with a single resistor, <i>R</i><sub>th</sub>. This is Thévenin’s theorem, which saves solving the whole circuit each time what is connected between A and B changes.',
  'In this part the measurements are made on the built circuit. The voltage between A and B when nothing is connected between the two points is <i>V</i><sub>th</sub>. The current that flows when A and B are short-circuited is used to work out <i>R</i><sub>th</sub>.'])]
