# lamina_cerca.py [bloque…] : lámina con las cinco propuestas de cerca (4 a 8) y, en el primer hueco, las cuatro anteriores en pequeño; lee P_<bloque>_<n>.png de la carpeta donde se ejecuta y usa lamina.py
import sys,os
from PIL import Image,ImageDraw,ImageFont
import lamina as L0
from lamina import F,V,W,M,G,CW,CH,S,HR,redondo,cabe
N={'fisica':[('Rueda de Maxwell','el eje, con el hilo enrollado'),('Plano inclinado','la rueda del carrito y las fuerzas'),('Péndulo simple','la bola, con la tensión y el peso'),('Caída libre','la bola, junto a la regla'),('Caída libre','la Luna, el martillo y la pluma')],
'ampliacion':[('Carga específica del electrón','el haz y el campo magnético'),('Inducción electromagnética','las bobinas de cobre'),('Campo eléctrico','el medidor de campo, de cerca'),('Resistencia interna de una pila','la pila, con la corriente'),('Campo magnético','el mando del polímetro')],
'fluidos':[('Vaciado de un depósito','el chorro y su velocidad'),('Tensión superficial','el anillo y las fuerzas'),('Principio de Arquímedes','las bolas de metal'),('Modos normales de vibración','el vibrador que mueve la cuerda'),('Ondas sonoras','el diapasón y las pulsaciones')],
'termo':[('Calor latente y calor específico','el hielo picado'),('Capacidad calorífica de los metales','el calor que entra en el cilindro'),('Ley de Stefan-Boltzmann','la bombilla y su radiación'),('Expansión de Joule-Thomson','el gas, a los dos lados del tapón'),('Motor de Stirling','la llama y el aire que calienta')],
'meteo':[('Curvas IDF','la lluvia sobre el pluviómetro'),('Irradiación solar','plantas copiadas con luz del sol'),('Irradiación solar','las células y la luz que reciben'),('Coeficiente adiabático de los gases','el barómetro'),('Observación con Earth','el viento del huracán Melissa')],
'cuantica':[('Difracción de electrones','los anillos, de cerca'),('Efecto Zeeman','la lámpara, entre los dos polos'),('Franck-Hertz con neón','el gas que se enciende'),('Series del hidrógeno','la lámpara, a oscuras'),('Constante de Planck','los filtros de color')],
'electromagnetismo':[('Esferas metálicas','las cargas, de cerca'),('Pérdidas por histéresis','las bobinas y el campo'),('Inductancia de solenoides','la bobina de cobre y su campo'),('Efecto Hall','la hoja de cinc, entre los polos'),('Transformador','el campo por el núcleo')],
'circuitos':[('Teorema de Thévenin','las resistencias y la corriente'),('Manejo del osciloscopio','la pantalla, de cerca'),('Máxima transferencia de potencia','la caja de resistencias'),('Teorema de Thévenin','el mando del polímetro'),('Medición de impedancias','las pinzas de cocodrilo')],
'fai':[('Péndulo de Pohl','el muelle espiral'),('Circuito RLC','la caja de resistencias y la onda'),('Péndulo simple','la bola y la barrera de luz'),('Ley de Hooke','el muelle, dentro de su tubo'),('Modos normales de una cuerda','la cuerda, vibrando')],
'faioi':[('Rueda de Maxwell','el eje, con el hilo enrollado'),('El giróscopo','la escala del ángulo'),('El giróscopo','el contrapeso'),('Momento y momento angular','las poleas y los vectores'),('Teorema de Steiner','el muelle espiral')],
'mecanica':[('Momento y momento angular','las poleas, de cerca'),('Oscilaciones forzadas','el muelle espiral'),('Oscilaciones forzadas','el motor que mueve la rueda'),('Vibración de cuerdas','la cuerda sobre la cuña'),('Teorema de Steiner','el muelle espiral')]}
def disco(o,x,y,d,n,t):
    e=Image.new('RGBA',(d*S,d*S));r=ImageDraw.Draw(e);r.ellipse((2,2,d*S-3,d*S-3),fill='#14283c',outline='white',width=5*S if t else 0);r.text((d*S/2,d*S/2-S),n,'white',F('Bold',round(d*.66)*S),'mm');e=e.resize((d,d),Image.LANCZOS);o.paste(e,(x,y),e)
def hoja(k,t,a,C,out):
    y0=M+100+30;H=y0+3*(CH+HR)+M-24;o=Image.new('RGB',(W,H),'#ffffff');d=ImageDraw.Draw(o);d.text((M,M+44),t,'#14283c',cabe(d,t,'Bold',84,W-2*M),'lm')
    # las de antes, en pequeño
    g=16;w=(CW-g)//2;h=(CH-g)//2
    for q,(n,f) in enumerate([('',V+a+'.webp')]+[(str(i),'P_%s_%d.png'%(k,i)) for i in (1,2,3)]):
        x=M+(q%2)*(w+g);y=y0+(q//2)*(h+g);i=Image.open(f).convert('RGB');z=i.width*h//w;i=i.crop((0,(i.height-z)//2,i.width,(i.height-z)//2+z)) if z<i.height else i;i=i.resize((w,h),Image.LANCZOS);o.paste(i,(x,y),redondo(i,22))
        if n:disco(o,x+12,y+12,66,n,True)
    x=M+4;yy=y0+CH+22;d.text((x,yy+30),'Las que ya has visto','#14283c',cabe(d,'Las que ya has visto','Bold',50,CW-8),'lm');s='la de ahora, y la 1, la 2 y la 3';d.text((x,yy+90),s,'#40566b',cabe(d,s,'Medium',45,CW-8),'lm')
    for j,(b,c) in enumerate(C):
        q=j+1;x=M+(q%2)*(CW+G);y=y0+(q//2)*(CH+HR);i=Image.open('P_%s_%d.png'%(k,j+4)).convert('RGB').resize((CW,CH),Image.LANCZOS);o.paste(i,(x,y),redondo(i,34));yy=y+CH+22;disco(o,x+2,yy,116,str(j+4),False);X=x+148;w=x+CW-X
        d.text((X,yy+30),b,'#14283c',cabe(d,b,'Bold',50,w),'lm');d.text((X,yy+90),c,'#40566b',cabe(d,c,'Medium',45,w),'lm')
    o.save(out);print(out,o.size)
if __name__=='__main__':
    os.makedirs('lam2',exist_ok=True);q=sys.argv[1:]
    for n,(k,t,a,ah,C) in enumerate(L0.B):
        if q and k not in q:continue
        f=[i for i in range(1,9) if not os.path.exists('P_%s_%d.png'%(k,i))]
        if f:print('faltan',k,f)
        else:hoja(k,t,a,N[k],'lam2/%02d %s.png'%(n+1,k))
