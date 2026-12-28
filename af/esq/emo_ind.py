# Inducción (Electromagnetismo): el dibujo de amp_ind.py; en las partes 3 y 4, la bobina pequeña que cambia
from esq import *
import amp_ind
CAR='emo-ind'
def bob(en,p):
    t=lambda a,b:b if en else a;o='';Y=66
    # tres secundarias: mismas medidas y distinto número de vueltas, o las mismas vueltas y distinto diámetro
    for i,X in enumerate((58,170,282)):
        n=(5,10,15)[i] if p==3 else 15;h=30 if p==3 else (19,24,30)[i];w=74 if p==3 else 62
        o+=R(X-w/2-5,Y-h,w+10,2*h,GR,1.3,'none',4)
        for j in range(n):x=X-w/2+(w-4)*(j+.5)/n;o+=L(x,Y+h,x+3.4,Y-h,AZ,2)
        if p==3:o+=T(X,Y+h+22,'_N_~{2} = %d'%(100*(i+1)),None,13)
        else:o+=K(X+w/2+13,Y-h,X+w/2+13,Y+h,'',NA)+(T(X,Y+30+22,(t('26 mm','26 mm'),'33 mm','41 mm')[i],None,13))
    if p==4:o+=T(58+31+18,Y+5,'2_R_',NA,13,'start')
    return svg(344,126,o,t('Las tres bobinas pequeñas, con '+('el mismo diámetro y 100, 200 y 300 vueltas.' if p==3 else 'las mismas vueltas y 26, 33 y 41 milímetros de diámetro.'),'The three small coils, with '+('the same diameter and 100, 200 and 300 turns.' if p==3 else 'the same turns and diameters of 26, 33 and 41 millimetres.')))
DIB={'':lambda en:amp_ind.d(en,1),'p3':lambda en:bob(en,3),'p4':lambda en:bob(en,4)}
A=amp_ind.A;B_=amp_ind.B_
EXP=[('p1','',[A,'En esta parte se cambia la intensidad de la primaria con la frecuencia fija. El campo es proporcional a ella, y también la tensión inducida.'],
 [B_,'In this part the current of the primary is changed with a fixed frequency. The field is proportional to it, and so is the induced voltage.']),
 ('p2','',[A,'En esta parte se cambia la frecuencia con la intensidad fija. Cuanto mayor es, más deprisa varía el flujo y mayor es la tensión inducida.'],
 [B_,'In this part the frequency is changed with a fixed current. The higher it is, the faster the flux changes and the higher the induced voltage.']),
 ('p3','',[A],[B_]),('p3','p3',['En esta parte se cambia el número de vueltas de la secundaria. En cada una se induce la misma tensión, y todas están en serie.'],['In this part the number of turns of the secondary is changed. The same voltage is induced in each one, and they are all in series.']),
 ('p4','',[A],[B_]),('p4','p4',['En esta parte se cambia el diámetro de la secundaria. El flujo que la atraviesa es proporcional a su sección, <i>A</i>.'],['In this part the diameter of the secondary is changed. The flux through it is proportional to its cross-section, <i>A</i>.'])]
