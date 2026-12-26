# marcas3.py: lo grabado en el calibre de clase (blanco = grabado), a 60 puntos por milímetro, y los roces del acero. Cifras de un solo trazo, como las que deja el pantógrafo
# Regla: milímetros abajo (de 0 a 157), con los centímetros escritos encima, y pulgadas arriba. Nonio: 20 divisiones en 39 mm (0,05 mm). La regla empieza a contar en x = D0 y el nonio, en x = D0 de la corredera
# Las de la vista general llevan los trazos algo más gruesos que las del detalle (Z); las de la viñeta (V), más todavía, y las cifras algo mayores, porque se ve muy pequeña
import cairocffi as c,math,random
from PIL import Image
P=60;D0=2.0
RX=(-14,207);RY=(-3.,13.);NX=(0,56);NY=(-7.6,0);UX=(4,60);UY=(9.7,17.6)
# cifras y letras en una caja de alto 1: líneas ('l'), arcos (cx, cy, rx, ry, de, a, en grados) y curvas
def arc(cx,cy,rx,ry,a,b):return ('a',cx,cy,rx,ry,a,b)
G={
'0':(.56,[[(0,.28),(0,.72),arc(.28,.72,.28,.28,180,0),(.56,.28),arc(.28,.28,.28,.28,0,-180)]]),
'1':(.34,[[(.02,.74),(.26,1.),(.26,0)]]),
'2':(.56,[[(.02,.76),arc(.28,.735,.26,.265,172,-30),(.0,.0),(.57,.0)]]),
'3':(.56,[[arc(.27,.765,.235,.235,162,-90),arc(.27,.265,.285,.265,90,-164)]]),
'4':(.62,[[(.38,1.),(.0,.27),(.62,.27)],[(.43,.52),(.43,.0)]]),
'5':(.56,[[(.51,1.),(.09,1.),(.05,.56),arc(.26,.315,.29,.315,128,-160)]]),
'6':(.56,[[(.42,1.),('c',(.12,.72),(.0,.50),(.0,.29)),arc(.28,.29,.28,.29,180,-180)]]),
'7':(.54,[[(.0,1.),(.54,1.),(.17,.0)]]),
'8':(.56,[[(.28,.53),arc(.28,.765,.225,.235,-90,-450)],[(.28,.53),arc(.28,.265,.28,.265,90,450)]]),
'9':(.56,[[(.14,.0),('c',(.44,.28),(.56,.50),(.56,.71)),arc(.28,.71,.28,.29,0,360)]]),
',':(.12,[[(.09,.07),(.02,-.15)]]),'/':(.42,[[(.0,-.08),(.42,1.05)]]),' ':(.30,[]),
'c':(.44,[[(.42,.55),arc(.25,.34,.25,.34,52,308)]]),
'm':(.80,[[(.0,.68),(.0,.0)],[(.0,.46),arc(.2,.46,.2,.22,180,0),(.4,.0)],[(.4,.46),arc(.6,.46,.2,.22,180,0),(.8,.0)]]),
'n':(.42,[[(.0,.68),(.0,.0)],[(.0,.44),arc(.21,.44,.21,.24,180,0),(.42,.0)]]),
'i':(.10,[[(.05,.68),(.05,.0)],[(.05,.93),(.05,.94)]]),
'I':(.10,[[(.05,1.),(.05,.0)]]),'N':(.58,[[(.0,.0),(.0,1.),(.58,.0),(.58,1.)]]),'O':(.66,[[arc(.33,.5,.33,.5,90,450)]]),'X':(.60,[[(.0,1.),(.60,.0)],[(.60,1.),(.0,.0)]])}
class L:
    def __init__(s,x0,x1,y0,y1):s.x0,s.y1=x0,y1;s.w,s.h=int(round((x1-x0)*P)),int(round((y1-y0)*P));s.s=c.ImageSurface(c.FORMAT_A8,s.w,s.h);s.k=c.Context(s.s);s.k.scale(P,P);s.k.translate(-x0,y1);s.k.scale(1,-1);s.k.set_line_cap(c.LINE_CAP_ROUND);s.k.set_line_join(c.LINE_JOIN_ROUND);s.k.set_source_rgba(1,1,1,1)
    def raya(s,x,a,b,w):s.k.set_line_cap(c.LINE_CAP_BUTT);s.k.set_line_width(w);s.k.move_to(x,a);s.k.line_to(x,b);s.k.stroke();s.k.set_line_cap(c.LINE_CAP_ROUND)
    def ancho(s,t,h,e=.20):return h*(sum(G[q][0] for q in t)+e*(len(t)-1))
    def texto(s,x,y,t,h,w,an='m',e=.20):
        # y: pie de las cifras; w: grueso del trazo
        k=s.k;W=s.ancho(t,h,e);x-={'m':W/2,'i':0,'d':W}[an]
        for q in t:
            for tr in G[q][1]:
                k.new_path()
                for n,p in enumerate(tr):
                    if p[0]=='a':
                        _,cx,cy,rx,ry,a,b=p;N=48
                        for i in range(N+1):
                            u=math.radians(a+(b-a)*i/N);X,Y=x+h*(cx+rx*math.cos(u)),y+h*(cy+ry*math.sin(u));(k.move_to if n==0 and i==0 else k.line_to)(X,Y)
                    elif p[0]=='c':k.curve_to(*[v for g in p[1:] for v in(x+h*g[0],y+h*g[1])])
                    else:(k.move_to if n==0 else k.line_to)(x+h*p[0],y+h*p[1])
                k.set_line_width(w);k.stroke()
            x+=h*(G[q][0]+e)
    def guarda(s,f):Image.frombuffer('L',(s.w,s.h),bytes(s.s.get_data()),'raw','L',s.s.get_stride(),1).save(f)
def hazlo(D='/home/claude/w/bl/tex/'):
    for z,g in(('',1.42),('Z',1.),('V',1.9)):
        v=z=='V';hc,wc=(2.45,.36) if v else (1.95,.185*(1.18 if g>1 else 1));hn,wn=(1.85,.29) if v else (1.62,.165*(1.18 if g>1 else 1))
        l=L(*RX,*RY)
        for mm in range(0,158):l.raya(mm+D0,-1.95,3.35 if mm%10==0 else 2.55 if mm%5==0 else 1.75,(.115 if mm%10==0 else .10)*g*((1.35 if mm%10==0 else 1.15 if mm%5==0 else .8) if v else 1))
        for cm in range(0,16):l.texto(cm*10+D0,3.95,str(cm),hc,wc)
        l.texto(154.6+D0,3.95,'cm',1.75,.16*(1.18 if g>1 else 1))
        for i in range(0,16*6+1):
            x=D0+i*25.4/16;l.raya(x,11.9,(8.5 if i%16==0 else 9.0 if i%8==0 else 9.0 if i%4==0 else 9.35),.09*g)
            if i%16==0 and i:l.texto(x+.75,7.35,str(i//16),1.45,.14*(1.15 if g>1 else 1),'i')
        l.texto(D0+6*25.4+4.2,7.35,'in',1.45,.14*(1.15 if g>1 else 1),'i');l.texto(192,4.3,'INOX',1.9,.17,e=.32);l.guarda(D+'regla3%s.png'%z)
        l=L(*NX,*NY)
        for i in range(21):l.raya(D0+i*1.95,.05,-(2.35 if i%2==0 else 1.55),(.112 if i%2==0 else .10)*g)
        for i in range(11):l.texto(D0+i*3.9,-4.42-(hn-1.62),str(i),hn,wn,e=.15)
        l.texto(49.2,-3.30,'0,05 mm',1.32,.135*(1.15 if g>1 else 1));l.guarda(D+'nonio3%s.png'%z)
        l=L(*UX,*UY)
        for i in range(9):l.raya(D0+i*25.4*7/16/8+0,9.6,(11.75 if i%4==0 else 11.1),.09*g)
        for i in(0,4,8):l.texto(D0+i*25.4*7/16/8,12.15,str(i),1.35,.135*(1.15 if g>1 else 1))
        l.texto(38,11.6,'1/128 in',1.25,.13*(1.15 if g>1 else 1));l.guarda(D+'pulg3%s.png'%z)
def roces(f,W,H,n,sem,largo,ang=None,p=40):
    # rayitas finas y curvas del uso: blancas sobre negro, de fuerza muy distinta; se repite sin junta
    random.seed(sem);w,h=int(W*p),int(H*p);s=c.ImageSurface(c.FORMAT_A8,w,h);k=c.Context(s);k.set_line_cap(c.LINE_CAP_ROUND)
    for i in range(n):
        x,y=random.random()*w,random.random()*h;a=random.gauss(*ang) if ang and random.random()<.86 else random.random()*math.pi;L_=min(W*.8,random.expovariate(1/largo)+.25)*p;b=random.gauss(0,.10)*L_;ca,sa=math.cos(a),math.sin(a);k.set_line_width(random.choice((.9,1.1,1.4,2.0))*p/40);k.set_source_rgba(1,1,1,min(1,.10+random.expovariate(3.2)))
        for dx in(-w,0,w):
            for dy in(-h,0,h):
                X,Y=x+dx,y+dy;E=(X+L_*ca,Y+L_*sa)
                if max(X,E[0])<-20 or min(X,E[0])>w+20 or max(Y,E[1])<-20 or min(Y,E[1])>h+20:continue
                k.move_to(X,Y);k.curve_to(X+L_*.33*ca-b*sa,Y+L_*.33*sa+b*ca,X+L_*.66*ca-b*sa,Y+L_*.66*sa+b*ca,*E);k.stroke()
    Image.frombuffer('L',(w,h),bytes(s.get_data()),'raw','L',s.get_stride(),1).save(f)
if __name__=='__main__':
    hazlo();T='/home/claude/w/bl/tex/';roces(T+'roces.png',90,45,2600,5,3.2);roces(T+'desliza.png',120,30,2200,9,11,(0,.05));print('hecho')
