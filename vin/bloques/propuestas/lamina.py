# lamina.py : una lámina por bloque con la viñeta de ahora y las tres propuestas, numeradas; las imágenes, limpias, y el número debajo
import sys,os
from PIL import Image,ImageDraw,ImageFont
V='/home/claude/innovafislab.github.io/img/vinetas/'
F=lambda n,s:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%n,s)
B=[('fisica','Física','bloque-fisica','Rueda de Maxwell',[('Rueda de Maxwell','el peso y la tensión de los hilos'),('Caída libre','el peso y la velocidad de la bola'),('Plano inclinado','el peso y sus componentes')]),
('ampliacion','Ampliación de Física','bloque-ampliacion','Carga específica del electrón',[('Campo magnético','las líneas de campo de la bobina'),('Campo eléctrico','las cargas y el campo entre las placas'),('Inducción electromagnética','el campo de la bobina')]),
('fluidos','Acústica y Fluidos','bloque-fluidos','Principio de Arquímedes',[('Líquidos en rotación','la superficie y las fuerzas'),('Viscosidad del agua','la velocidad dentro del tubo'),('Ondas sonoras','el aire que vibra en las cajas')]),
('termo','Termodinámica y Física Estadística','bloque-termo','Motor de Stirling',[('Joule-Thomson','el gas se enfría en el tapón poroso'),('Motor de Stirling','el aire caliente y el frío'),('Capacidad calorífica de los gases','las moléculas del aire')]),
('meteo','Meteorología y Clima','bloque-meteo','Efecto invernadero',[('Observación con Earth','el huracán Melissa desde el espacio'),('Irradiación solar','la luz que llega a la célula'),('Efecto invernadero','las moléculas y el infrarrojo')]),
('cuantica','Física Cuántica','bloque-cuantica','Difracción de electrones',[('Borrador cuántico','la luz por los dos caminos'),('Efecto Zeeman','el haz de luz y sus anillos'),('Series del hidrógeno','un rayo de cada color')]),
('electromagnetismo','Electromagnetismo','bloque-electromagnetismo','Pérdidas por histéresis',[('Esferas metálicas','las cargas y el campo eléctrico'),('Efecto Hall','el campo magnético y las cargas'),('Espiras en campos magnéticos','las líneas de campo')]),
('circuitos','Circuitos Eléctricos','cir-bloque-rc','Circuito RC',[('Circuito RC','las cargas del condensador'),('Medición de impedancias','el campo magnético de la bobina'),('Teorema de Thévenin','la corriente por el circuito')]),
('fai','Física Aplicada a la Ingeniería (IMec)','bloque-fai','Modos normales de una cuerda',[('Circuito RLC','el campo de la bobina y la onda'),('Péndulo de Pohl','la rueda y el momento del muelle'),('Péndulo simple','la mano, antes de soltarlo')]),
('faioi','Física Aplicada a la Ingeniería (IOI)','bloque-faioi','El giróscopo',[('El giróscopo','desde el otro lado, con sus vectores'),('Rueda de Maxwell','el peso y la tensión de los hilos'),('Teorema de Steiner','los dos ejes')]),
('mecanica','Mecánica Clásica','bloque-mecanica','Momento angular',[('Momento angular','el disco, con sus vectores'),('Oscilaciones forzadas','la rueda de Pohl'),('El giróscopo','de lado, con sus vectores')])]
W=1920;M=52;G=48;CW=(W-2*M-G)//2;CH=round(CW/1.6);S=2;HR=190
def redondo(i,r):
    m=Image.new('L',(i.width*S,i.height*S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,i.width*S-1,i.height*S-1),r*S,fill=255);return m.resize(i.size,Image.LANCZOS)
def cabe(d,t,p,s,w):
    f=F(p,s)
    while d.textlength(t,f)>w:s-=1;f=F(p,s)
    return f
def hoja(k,t,a,ah,C,out):
    P=[(None,V+a+'.webp','La de ahora',ah)]+[(str(i+1),'P_%s_%d.png'%(k,i+1),*c) for i,c in enumerate(C)]
    y0=M+100+30;H=y0+2*(CH+HR)+M-24;o=Image.new('RGB',(W,H),'#ffffff');d=ImageDraw.Draw(o);d.text((M,M+44),t,'#14283c',cabe(d,t,'Bold',84,W-2*M),'lm')
    for q,(n,g,b,c) in enumerate(P):
        x=M+(q%2)*(CW+G);y=y0+(q//2)*(CH+HR);i=Image.open(g).convert('RGB').resize((CW,CH),Image.LANCZOS);o.paste(i,(x,y),redondo(i,34));X=x+4;yy=y+CH+22
        if n:
            e=Image.new('RGB',(116*S,116*S),'white');r=ImageDraw.Draw(e);r.ellipse((2,2,116*S-3,116*S-3),fill='#14283c');r.text((58*S,57*S),n,'white',F('Bold',76*S),'mm');o.paste(e.resize((116,116),Image.LANCZOS),(x+2,yy));X=x+144
        w=x+CW-X;d.text((X,yy+30),b,'#14283c',cabe(d,b,'Bold',50,w),'lm');d.text((X,yy+90),c,'#40566b',cabe(d,c,'Medium',45,w),'lm')
    o.save(out);print(out,o.size)
if __name__=='__main__':
    q=sys.argv[1:]
    for n,(k,t,a,ah,C) in enumerate(B):
        if q and k not in q:continue
        if all(os.path.exists('P_%s_%d.png'%(k,i)) for i in (1,2,3)):hoja(k,t,a,ah,C,'lam/%02d %s.png'%(n+1,k))
        else:print('faltan fotos de',k)
