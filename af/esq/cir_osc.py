# Osciloscopio: el punto que dibuja la señal y lo que se mide en la pantalla. Lo del disparo, solo en el texto: la señal sin disparo no se mide y lía. Lo mueve af/cir-osc/dib.js
from mov import *
from emo_equ import pan
CAR='cir-osc'
def d(en):
    t=lambda a,b:b if en else a;x0,y0,k=74,8,20;W,H=10*k,6*k;ym=y0+H/2;A=2*k;o=pan(x0,y0,k,'rgba(52,72,130,.07)')+'<defs><clipPath id="oscl"><rect x="%s" y="%s" width="%s" height="%s"/></clipPath></defs><g clip-path="url(#oscl)">'%(x0,y0,W,H)+PA('cv','',AM,2,None,'opacity=".32"')+PA('cu','',AM,2.6)+'</g><circle class="pu" r="0" fill="%s"/>'%AM
    o+=GC('dt',K(x0+k,ym,x0+6*k,ym,'',None,0,0,'middle',13,1.8)+T(x0+4.1*k,ym-6,'_T_',None,15))
    xv=x0+W+14;o+=GC('dv',K(xv,ym-A,xv,ym+A,'_V_~{pp}',None,18,5)+L(x0+k*7.25,ym-A,xv-4,ym-A,GR,1,'2 3')+L(x0+k*4.75,ym+A,xv-4,ym+A,GR,1,'2 3'))
    o+=B(x0,y0+H-k,k,k,AZ,1,.4)+K(x0-9,y0+H-k,x0-9,y0+H,'',AZ)+T(x0-18,y0+H-5,'V/div',AZ,12.5,'end')+T(x0+k/2,y0+H+16,'s/div',AZ,12.5)
    s=svg(344,148,o,t('Pantalla de un osciloscopio con una señal que sube y baja. En horizontal se mide el periodo T y en vertical la tensión de pico a pico. Cada cuadro vale unos voltios y unos segundos.','Oscilloscope screen with a signal that rises and falls. The period T is measured horizontally and the peak-to-peak voltage vertically. Each square is worth some volts and some seconds.'))
    return FIG(s,'osw',[t('El punto luminoso recorre la pantalla a velocidad constante, y la tensión lo mueve arriba y abajo.','The bright spot crosses the screen at constant speed, and the voltage moves it up and down.'),
      t('En horizontal, cada cuadro vale los segundos que marca s/div. Así se mide el periodo, %s.','Horizontally, each square is worth the seconds shown by s/div. That gives the period, %s.')%it('T'),
      t('En vertical, cada cuadro vale los voltios que marca V/div. Así se mide la tensión de pico a pico, %s.','Vertically, each square is worth the volts shown by V/div. That gives the peak-to-peak voltage, %s.')%it('V','pp')],2)
DIB={'':d}
EXP=[('','',['El osciloscopio dibuja cómo varía una tensión con el tiempo, de izquierda a derecha, un barrido tras otro. El disparo hace que todos los barridos empiecen en el mismo punto de la señal, y por eso la imagen de una señal periódica se ve quieta.',
  'La pantalla tiene una cuadrícula. La escala vertical (V/div) dice cuántos voltios vale cada cuadro de alto, y la escala horizontal (s/div), cuántos segundos vale cada cuadro de ancho. Contando cuadros se miden la tensión de pico a pico de la señal, <i>V</i><sub>pp</sub>, y su periodo, <i>T</i>.'],
  ['The oscilloscope draws how a voltage changes with time, from left to right, one sweep after another. The trigger makes all the sweeps start at the same point of the signal, and so the image of a periodic signal looks still.',
  'The screen has a grid. The vertical scale (V/div) says how many volts each square is worth in height, and the horizontal scale (s/div), how many seconds each square is worth in width. Counting squares gives the peak-to-peak voltage of the signal, <i>V</i><sub>pp</sub>, and its period, <i>T</i>.'])]
