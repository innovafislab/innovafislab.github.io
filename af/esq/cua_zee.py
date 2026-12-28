# Efecto Zeeman: lámpara entre los polos, lámina, cámara, y los anillos sin campo y con él
from esq import *
def zee(en):
    t=lambda a,b:b if en else a;o=''
    # el imán, con la lámpara entre los polos; el campo, de un polo al otro
    o+=B(18,34,52,22,AZ,3,.85)+B(18,116,52,22,RO,3,.85)+T(44,50,'N','#fff',14,b=True)+T(44,132,'S','#fff',14,b=True)
    for x in (28,60):o+=F(x,61,x,111,GR,1.4,6)
    o+=Bc(44,86,8,RO)+T(44,26,t('imán','magnet'))+T(74,105,t('lámpara','lamp'),None,13,'start')+T(13,90,'_B_',None,14)
    # la luz roja
    o+=F(56,86,130,86,RO,2.2,8)+T(94,77,t('luz roja','red light'),RO)
    # la lámina: la luz rebota entre sus caras
    o+=B(138,52,26,68,AZ,1,.20)+L(138,52,138,120,None,2.4)+L(164,52,164,120,None,2.4)
    p=[(138,86)];y=86
    for i in range(6):y+=-4.2;p.append((164 if i%2==0 else 138,y))
    o+=P(p,RO,1.4)
    for i in (1,3,5):o+=F(164,p[i][1],196,p[i][1]-5.5,RO,1.4,5)
    o+=T(151,138,t('lámina','quartz'))+T(151,153,t('de cuarzo','plate'))
    # lo que ve la cámara: media imagen sin campo y media con él. Los anillos de un trío distan lo mismo en r²
    X,Y,W=276,88,64;o+='<clipPath id="zi"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath><clipPath id="zd"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath>'%(X-W,Y-W,W,2*W,X,Y-W,W,2*W)
    o+=R(X-W,Y-W,2*W,2*W,GR,1,'#1c1416',3)
    r=[25,44,57.5]
    o+='<g clip-path="url(#zi)">'+''.join(C(X,Y,q,'#ff5a50',2.4) for q in r)+'</g><g clip-path="url(#zd)">'
    for q in r:
        for s in (-1,0,1):o+=C(X,Y,math.sqrt(q*q+s*300),'#ff5a50',1.5)
    o+='</g>'+L(X,Y-W,X,Y+W,'#fff',1,None,.7)
    o+=T(X,16,t('en la cámara','on the camera'))+T(X-W-3,Y+W+16,t('sin campo','no field'),None,12.5,'start')+T(X+W+3,Y+W+16,t('con campo','with field'),None,12.5,'end')
    return svg(344,172,o,t('Una lámpara entre los polos de un imán emite luz roja, que rebota dentro de una lámina de cuarzo y forma anillos en la cámara. Sin campo, cada anillo es uno; con campo, tres.','A lamp between the poles of a magnet gives out red light, which bounces inside a quartz plate and forms rings on the camera. With no field, each ring is one; with field, three.'))
DIB={'':zee}
CAR='cua-zee'
