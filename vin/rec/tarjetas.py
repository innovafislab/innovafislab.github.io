# tarjetas.py [solo-imagenes]: las dos viñetas de Recursos (bl/out/vin-*.png, hechas con Blender: bl/vinetas.py) a img/vinetas, y su sitio en laboratorios.html e index.html
import re,os,sys
from PIL import Image,ImageEnhance
O='/home/claude/w/bl/out/';W='/home/claude/w/webrepo/';V=(('aparatos','rec-instrumentos','calibre.html'),('errores','rec-errores','errores.html'))
for a,n,_ in V:
    if not os.path.exists(O+'vin-%s.png'%a):continue # solo las que se acaban de hacer
    im=Image.open(O+'vin-%s.png'%a).convert('RGB').resize((960,600),Image.LANCZOS)
    for s,k in(('',1),('-dk',.97)):f=W+'img/vinetas/%s%s.webp'%(n,s);(im if k==1 else ImageEnhance.Brightness(im).enhance(k)).save(f,quality=84,method=6);print(n+s,os.path.getsize(f)//1024,'kB')
if len(sys.argv)<2:
    for h in('laboratorios.html','index.html'):
        s=open(W+h).read();i,j=s.index('<!--auxcards-->'),s.index('<!--/auxcards-->');b=s[i:j]
        for _,n,u in V:
            t='<div class="fig shot" aria-hidden="true"><span class="sh">'+''.join('<img class="%s" src="img/vinetas/%s%s.webp" alt="" width="960" height="600" loading="lazy" decoding="async">'%(c,n,x) for c,x in(('lt',''),('dk','-dk')))+'</span></div>'
            b,k=re.subn(r'(<a class="lab aux" href="%s">\s*)<div class="fig[^>]*>.*?</div>'%re.escape(u),lambda m:m.group(1)+t,b,count=1,flags=re.S);assert k==1,(h,u)
        s=s[:i]+b+s[j:];open(W+h,'w').write(s);print('puesto',h)
