# marcas2.py: lo grabado en el calibre (blanco = grabado) y los roces del acero, a 60 puntos por milímetro. Las de la vista general llevan los trazos algo más gruesos que las del detalle (Z)
# La regla empieza a contar en x = D0 (como en un calibre de verdad, el cero no está en la boca) y el nonio, en x = D0 de la corredera
import cairocffi as c,math,random
from PIL import Image,ImageDraw,ImageFont
P=60;D0=8.0
F='/usr/share/fonts/truetype/google-fonts/ofl/roboto/Roboto[wdth,wght].ttf'
def fuente(h,wght=500,wdth=85):
    f=ImageFont.truetype(F,100);ej=[wdth,wght] if b'idth' in f.get_variation_axes()[0]['name'] else [wght,wdth];f.set_variation_by_axes(ej);b=f.getbbox('0');f=ImageFont.truetype(F,int(round(100*h*P/(b[3]-b[1]))));f.set_variation_by_axes(ej);return f
lienzo=lambda w,h:Image.new('L',(int(round(w*P)),int(round(h*P))),0)
def raya(d,x,y0,y1,w):
    # con las puntas algo redondeadas, como las deja la fresa
    a,b=(x-w/2)*P,(x+w/2)*P-1;d.rounded_rectangle([a,y0*P,b,y1*P],radius=(b-a)*.42,fill=255)
def texto(d,x,yb,s,f,an='ms'):d.text((x*P,yb*P),s,font=f,fill=255,anchor=an)
RX=(-14,167);RY=(-2.4,12.6);NX=(2.6,31.0);NY=(-7.2,0)
def hazlo(D='/home/claude/w/bl/tex/'):
    for z,g in(('',1.36),('Z',1.)):
        im=lienzo(RX[1]-RX[0],RY[1]-RY[0]);d=ImageDraw.Draw(im);f=fuente(1.95,520 if z else 580,84);yy=lambda y:RY[1]-y
        for mm in range(0,151):
            l=2.55 if mm%10==0 else 2.0 if mm%5==0 else 1.45;raya(d,mm+D0-RX[0],yy(l),yy(-.05),(.115 if mm%10==0 else .092)*g)
            if mm%10==0:texto(d,mm+D0-RX[0],yy(3.05),str(mm//10),f)
        texto(d,154.9+D0-RX[0],yy(3.05),'cm',fuente(1.62,480 if z else 540,86));im.save(D+'regla2%s.png'%z)
        im=lienzo(NX[1]-NX[0],NY[1]-NY[0]);d=ImageDraw.Draw(im);f=fuente(1.42,520 if z else 580,82)
        for i in range(21):
            x=i*.95+D0-NX[0];l=2.0 if i in(0,10,20) else 1.65 if i%2==0 else 1.15;raya(d,x,-.05,l,(.098 if i in(0,10,20) else .084)*g)
            if i%2==0:texto(d,x,2.34+1.42,str(i//2),f)
        texto(d,(NX[1]-NX[0])/2,6.55,'0,05 mm',fuente(1.02,480 if z else 540,92));im.save(D+'nonio2%s.png'%z)
def roces(f,W,H,n,sem,largo,ang=None,p=40):
    # rayitas finas y curvas del uso: blancas sobre negro, de fuerza muy distinta; se repite sin junta
    random.seed(sem);w,h=int(W*p),int(H*p);s=c.ImageSurface(c.FORMAT_A8,w,h);k=c.Context(s);k.set_line_cap(c.LINE_CAP_ROUND)
    for i in range(n):
        x,y=random.random()*w,random.random()*h;a=random.gauss(*ang) if ang and random.random()<.86 else random.random()*math.pi;L=min(W*.8,random.expovariate(1/largo)+.25)*p;b=random.gauss(0,.10)*L;ca,sa=math.cos(a),math.sin(a);k.set_line_width(random.choice((.9,1.1,1.4,2.0))*p/40);k.set_source_rgba(1,1,1,min(1,.10+random.expovariate(3.2)))
        for dx in(-w,0,w):
            for dy in(-h,0,h):
                X,Y=x+dx,y+dy;E=(X+L*ca,Y+L*sa)
                if max(X,E[0])<-20 or min(X,E[0])>w+20 or max(Y,E[1])<-20 or min(Y,E[1])>h+20:continue
                k.move_to(X,Y);k.curve_to(X+L*.33*ca-b*sa,Y+L*.33*sa+b*ca,X+L*.66*ca-b*sa,Y+L*.66*sa+b*ca,*E);k.stroke()
    Image.frombuffer('L',(w,h),bytes(s.get_data()),'raw','L',s.get_stride(),1).save(f)
if __name__=='__main__':
    hazlo();T='/home/claude/w/bl/tex/';roces(T+'roces.png',90,45,2600,5,3.2);roces(T+'desliza.png',120,30,2200,9,11,(0,.05));print('hecho')
