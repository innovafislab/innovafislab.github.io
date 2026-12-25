# hojas.py carpeta prefijo salida ancho columnas filas: hojas de contacto de las fotos de la ayuda
import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
d,pre,out,w,cc,ff=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
L=sorted(glob.glob(d+'/'+pre+'*.jpg'),key=os.path.getmtime);n=0
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
for k in range(0,len(L),cc*ff):
    I=[Image.open(f).convert('RGB') for f in L[k:k+cc*ff]];h=round(I[0].height*w/I[0].width);S=Image.new('RGB',(cc*(w+6)-6,((len(I)+cc-1)//cc)*(h+6)-6),'#444');D=ImageDraw.Draw(S)
    for j,i in enumerate(I):
        x,y=j%cc*(w+6),j//cc*(h+6);S.paste(i.resize((w,h),Image.LANCZOS),(x,y));t=os.path.basename(L[k+j])[len(pre):-4].lstrip('_');D.rectangle((x+w-12-9*len(t),y+h-22,x+w,y+h),fill='#111');D.text((x+w-6-9*len(t),y+h-20),t,fill='#ffd36b',font=F)
    f=out+'_%d.jpg'%n;S.save(f,quality=88);print(f,S.size);n+=1
