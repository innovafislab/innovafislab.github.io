# marcas.py: lo grabado en el calibre, como máscaras en gris (blanco = grabado), a 90 puntos por milímetro. Las de la vista general llevan los trazos algo más gruesos que las del detalle (Z)
from PIL import Image,ImageDraw,ImageFont
P=90
F='/usr/share/fonts/truetype/google-fonts/ofl/roboto/Roboto[wdth,wght].ttf'
def fuente(h,wght=500,wdth=85):
    f=ImageFont.truetype(F,100);ej=[wdth,wght] if b'idth' in f.get_variation_axes()[0]['name'] else [wght,wdth];f.set_variation_by_axes(ej);b=f.getbbox('0');f=ImageFont.truetype(F,int(round(100*h*P/(b[3]-b[1]))));f.set_variation_by_axes(ej);return f
def lienzo(w,h):return Image.new('L',(int(round(w*P)),int(round(h*P))),0)
def raya(d,x,y0,y1,w):d.rectangle([(x-w/2)*P,y0*P,(x+w/2)*P-1,y1*P],fill=255)
def texto(d,x,yb,s,f):
    b=d.textbbox((0,0),s,font=f,anchor='ls');d.text((x*P-((b[2]-b[0])/2+b[0]),yb*P),s,font=f,fill=255,anchor='ls')
X0,X1,Y1,Y0=-14,160,12.6,-2.4;yy=lambda y:Y1-y;VX0,VX1,VY=-.9,28,7.6
for z,g in(('',1.42),('Z',1.)):
    # regla: x de -14 a 160; y de 12,6 (arriba) a -2,4 (abajo). La línea de unión con el nonio es y = 0
    im=lienzo(X1-X0,Y1-Y0);d=ImageDraw.Draw(im);f=fuente(1.85,540 if z else 600,90)
    for mm in range(0,157):
        l=2.10 if mm%10==0 else 1.62 if mm%5==0 else 1.15;raya(d,mm-X0,yy(l),yy(0),(.110 if mm%10==0 else .088)*g)
        if mm%10==0:texto(d,mm-X0,yy(2.50),str(mm//10),f)
    texto(d,155.4-X0,yy(2.50),'cm',fuente(1.55,520 if z else 580,92));im.save('/home/claude/w/bl/tex/regla%s.png'%z)
    # placa del nonio: x de -0,9 a 28; y de 0 a -7,6
    im=lienzo(VX1-VX0,VY);d=ImageDraw.Draw(im);f=fuente(1.32,540 if z else 600,86)
    for i in range(21):
        x=i*.95-VX0;l=1.70 if i in(0,10,20) else 1.45 if i%2==0 else .98;raya(d,x,0,l,(.095 if i in(0,10,20) else .080)*g)
        if i%2==0:texto(d,x,2.02+1.32,str(i//2),f)
    texto(d,22.9-VX0,2.02+1.32,'1/20',fuente(1.12,500 if z else 560,88));im.save('/home/claude/w/bl/tex/nonio%s.png'%z)
