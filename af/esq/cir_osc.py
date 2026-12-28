# Osciloscopio: la pantalla, con lo que vale cada cuadro y lo que se mide
from esq import *
CAR='cir-osc'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,y0,k=74,14,20;W,H=10*k,6*k
    o+=R(x0,y0,W,H,None,1.8,'none',3)+''.join(L(x0+k*i,y0,x0+k*i,y0+H,GR,.8,None,.6) for i in range(1,10))+''.join(L(x0,y0+k*i,x0+W,y0+k*i,GR,.8,None,.6) for i in range(1,6))
    ym=y0+H/2;A=2*k;T_=5*k;o+=P([(x0+i,ym-A*math.sin(2*math.pi*(i-k)/T_)) for i in range(0,W+1,2)],AM,2.6)
    # T y Vpp
    o+=K(x0+k,ym,x0+k+T_,ym,'',NA,0,0,'middle',13,1.8)+T(x0+k+T_*.62,ym-6,'_T_',NA,15)
    xv=x0+W+16;o+=K(xv,ym-A,xv,ym+A,'_V_~{pp}',NA,18,5)+L(x0+k+T_*1.25,ym-A,xv-4,ym-A,NA,1,'2 3')+L(x0+k+T_*.75,ym+A,xv-4,ym+A,NA,1,'2 3')
    # un cuadro
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0-9,y0+H-k,x0-9,y0+H,'',AZ)+T(x0-18,y0+H-5,'V/div',AZ,13,'end')
    o+=T(x0+k/2,y0+H+17,'s/div',AZ,13)
    return svg(344,154,o,t('Pantalla de un osciloscopio con una señal que sube y baja. En horizontal se mide el periodo T y en vertical la tensión de pico a pico. Cada cuadro vale unos voltios y unos segundos.','Oscilloscope screen with a signal that rises and falls. The period T is measured horizontally and the peak-to-peak voltage vertically. Each square is worth some volts and some seconds.'))
DIB={'':d}
EXP=[('','',['El osciloscopio dibuja cómo varía una tensión con el tiempo, de izquierda a derecha, un barrido tras otro. El disparo hace que todos los barridos empiecen en el mismo punto de la señal, y por eso la imagen de una señal periódica se ve quieta.',
  'La pantalla tiene una cuadrícula. La escala vertical (V/div) dice cuántos voltios vale cada cuadro de alto, y la escala horizontal (s/div), cuántos segundos vale cada cuadro de ancho. Contando cuadros se miden la tensión de pico a pico de la señal, <i>V</i><sub>pp</sub>, y su periodo, <i>T</i>.'],
  ['The oscilloscope draws how a voltage changes with time, from left to right, one sweep after another. The trigger makes all the sweeps start at the same point of the signal, and so the image of a periodic signal looks still.',
  'The screen has a grid. The vertical scale (V/div) says how many volts each square is worth in height, and the horizontal scale (s/div), how many seconds each square is worth in width. Counting squares gives the peak-to-peak voltage of the signal, <i>V</i><sub>pp</sub>, and its period, <i>T</i>.'])]
