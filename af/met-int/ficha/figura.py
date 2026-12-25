# python3 figura.py : de fig0.png (fig.js) a figura1.jpg. La figura de la ficha: el montaje, recortado y con sus rótulos (letra de 9,5 puntos al tamaño en que se imprime)
from PIL import Image, ImageDraw, ImageFont
im=Image.open('fig0.png').convert('RGB');x0,y0,x1,y1=330,110,2500,1780;im=im.crop((x0,y0,x1,y1));W,H=im.size;d=ImageDraw.Draw(im)
F=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf',80)
def rot(t,x,y,p,al='l',a=None):
    L=t.split('\n');hs=88;w=max(d.textlength(q,font=F) for q in L)
    for i,q in enumerate(L):
        xx=x if al=='l' else x-d.textlength(q,font=F)
        for dx in range(-4,5,2):
            for dy in range(-4,5,2):d.text((xx+dx,y+i*hs+dy),q,font=F,fill='#ffffff')
        d.text((xx,y+i*hs),q,font=F,fill='#10181f')
    q=a or ((x+w+16 if al=='l' and p[0]>x else x-16 if al=='l' else x+16),y+hs*len(L)/2+4)
    d.line([q,p],fill='#ffffff',width=11);d.line([q,p],fill='#10181f',width=5);d.ellipse([p[0]-9,p[1]-9,p[0]+9,p[1]+9],fill='#10181f',outline='#ffffff',width=3)
S=lambda x,y:(x*2-x0,y*2-y0) # de la miniatura de 1500 x 1000 a la figura
rot('Termostato',S(176,200)[0],S(176,200)[1],S(424,232))
rot('Cuba con\nagua',S(176,515)[0],S(176,515)[1],S(420,590))
rot('Termómetro\nde vidrio',S(638,60)[0],S(638,60)[1],S(664,150),'r')
rot('Sonda',S(742,196)[0],S(742,196)[1],S(706,262))
rot('Tapón',S(722,346)[0],S(722,346)[1],S(713,436),a=(S(722,372)[0]+40,S(722,391)[1]))
rot('Termómetro\ndigital',S(1022,462)[0],S(1022,462)[1],S(966,560))
im.save('figura1.jpg',quality=93,dpi=(500,500));print(im.size)
