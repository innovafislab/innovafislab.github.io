# La imagen del bloque en la portada: la viñeta de Difracción de electrones con la luz apagada (lo pidió el profesor el 26 dic 2026). Solo hace los dos archivos; la tarjeta de laboratorios.html se queda con la suya, con la luz encendida
# Antes, en vin/af: node cap.js cua-dif-osc (con el servidor de pruebas en el 8790).  python3 portada.py [carpeta de la web]
import json,sys
from PIL import Image
V='/home/claude/taller/vin/af/';W=sys.argv[1] if len(sys.argv)>1 else '/home/claude/innovafislab.github.io';C=json.load(open(V+'cfg.json',encoding='utf8'))['cua-dif-osc'];x,y,w=C['crop']
for k,f in(('l_',''),('k_','-dk')):
    im=Image.open(V+k+'cua-dif-osc.png').convert('RGB').crop((x,y,x+w,int(round(y+w/1.6)))).resize((960,600),Image.LANCZOS);o=W+'/img/vinetas/'+C['name']+f+'.webp';im.save(o,'WEBP',quality=84,method=6);print(o)
