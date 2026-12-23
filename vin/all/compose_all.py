# Viñetas de todas las prácticas con app: recorte 16:10 de la captura de cada app (solo el montaje, fondo blanco)
import json,re,numpy as np
from PIL import Image,ImageDraw,ImageFilter
CAP='/home/claude/w/vin/all/';AMP='/home/claude/innovafislab.github.io/img/vinetas/'
G3=(30,136,2822,1974); GF=(52,154,2450,1902)   # lienzo de las apps 3D con panel a la derecha y de las apps del laboratorio de Física
# name: archivo de salida; cap: captura; keep: zona de la captura que es escena; mask: zonas a blanquear (ventanas de detalle, lecturas sueltas);
# box: caja del montaje (None = se busca sola dentro de keep); exact: recorte 16:10 sin rellenar (escenas con pared o mesa de fondo)
IMG={
 'fis-rueda-maxwell':   dict(cap='app-fis-rueda-maxwell',keep=GF,mask=[(1760,440,2460,940)],box=(40,150,1730,1880),mb=0,ay=1,ax=0,mr=1400),
 'fis-newton':          dict(cap='simulador-newton',keep=(30,180,2500,1100),box=(30,215,2490,1095),mb=0,ay=1),
 'fis-pendulo-simple':  dict(cap='app-fis-pendulo-simple',keep=GF,mask=[(1675,150,2460,1310)],box=(225,160,1690,1850),mb=0,ay=1),
 'fis-hooke':           dict(cap='app-fis-hooke',keep=GF,mask=[(1700,150,2460,1910)],box=(45,250,1685,1880),mb=0,ay=1),
 'fis-plano-inclinado': dict(cap='app-fis-plano-inclinado',keep=(52,154,2450,1860),mask=[(55,150,810,470),(2090,230,2460,1480)],box=(315,1200,1725,1800)),
 'fis-arquimedes':      dict(cap='app-fis-arquimedes',keep=GF,mask=[(1665,150,2460,1910)],box=(45,140,1680,1880),mb=0,ay=1),
 'fis-caida-libre':     dict(cap='app-fis-caida-libre',keep=GF,mask=[(1840,150,2460,1910)],box=(45,160,1410,1880),mb=0,ay=1),
 'cua-zeeman':          dict(cap='app-cua-zeeman',keep=G3,mask=[(1700,1660,2300,1974)],box=None),
 'met-calorimetria':    dict(cap='app-calorimetria',keep=(1525,415,2240,1130),box=(1540,425,2230,1125),ax=1),
 'met-coef-adiabatico': dict(cap='app-met-coef-adiabatico',keep=G3,mask=[(40,1540,470,1974)],box=None,mt=250),
 'met-conveccion':      dict(cap='app-conveccion',keep=(1470,455,2285,900),box=(1478,463,2275,892)),
 'emo-campo-terrestre': dict(cap='app-emo-campo-terrestre',keep=G3,box=None),
 'emo-transformador':   dict(cap='app-emo-transformador',keep=G3,box=None),
 'fai-pendulo-simple':  dict(cap='app-fai-pendulo-simple',keep=(60,165,1640,1745),box=None),
 'fai-hooke':           dict(cap='app-fai-hooke',keep=(150,190,1010,1660),box=None),
 'fai-pohl':            dict(cap='app-fai-pohl-amortiguadas',keep=(100,450,1180,1490),box=None),
 'fai-rlc':             dict(cap='app-fai-rlc',keep=(110,320,2450,1580),box=None),
 'fai-modos-cuerda':    dict(cap='app-fai-modos-cuerda',keep=(80,360,2430,1620),mask=[(690,1375,1760,1470)],box=None),
 'fai-pendulos-acoplados':dict(cap='app-fai-pendulos-acoplados',keep=(70,340,1070,1570),box=None),
 'ioi-momento-angular': dict(cap='app-ioi-momento-angular',keep=GF,box=(45,175,2455,1690),exact=True),
 'ioi-steiner':         dict(cap='app-ioi-steiner',keep=GF,mask=[(1890,190,2460,690)],box=None,mt=250),
 'ioi-giroscopo':       dict(cap='app-ioi-giroscopo',keep=GF,box=None),
 'mec-oscilaciones-forzadas':dict(cap='app-mec-oscilaciones-forzadas',keep=GF,box=None,mt=300),
 'mec-vibracion-cuerdas':dict(cap='app-mec-vibracion-cuerdas',keep=GF,box=None),
 'mec-rueda-maxwell':   dict(cap='app-mec-rueda-maxwell',keep=GF,mask=[(1780,440,2460,930)],box=(40,150,1770,1902),mb=0,ay=1),
 'tfe-motor-stirling':  dict(cap='app-tfe-motor-stirling',keep=G3,box=None),
}
# recortes más cercanos (x0, y0, ancho; alto = ancho/1,6), para que en la viñeta pequeña se reconozca la práctica aunque se corte algún aparato
CROP={'fis-rueda-maxwell': (560, 165, 780), 'mec-rueda-maxwell': (560, 160, 800), 'fis-pendulo-simple': (280, 960, 1200), 'fai-pendulo-simple': (260, 880, 1200), 'fis-hooke': (600, 640, 1680), 'fis-arquimedes': (665, 1060, 1000), 'fis-caida-libre': (60, 700, 1680), 'ioi-giroscopo': (480, 160, 1504), 'tfe-motor-stirling': (735, 680, 1060), 'met-coef-adiabatico': (850, 150, 1900), 'mec-vibracion-cuerdas': (60, 570, 1950)}
REUSE={'app-amp-campo-magnetico':'amp-campo-magnetico','app-amp-induccion':'amp-induccion','app-amp-ley-ohm-3d':'amp-ley-ohm'}
def img_for(click):
    base=re.sub(r'\.html.*','',click)
    if base in REUSE:return REUSE[base]
    m={'app-fis-rueda-maxwell':'fis-rueda-maxwell','simulador-newton':'fis-newton','app-fis-pendulo-simple':'fis-pendulo-simple','app-fis-hooke':'fis-hooke','app-fis-plano-inclinado':'fis-plano-inclinado','app-fis-arquimedes':'fis-arquimedes','app-fis-caida-libre':'fis-caida-libre','app-cua-zeeman':'cua-zeeman','app-calorimetria':'met-calorimetria','app-met-coef-adiabatico':'met-coef-adiabatico','app-conveccion':'met-conveccion','app-emo-campo-terrestre':'emo-campo-terrestre','app-emo-transformador':'emo-transformador','app-fai-pendulo-simple':'fai-pendulo-simple','app-fai-hooke':'fai-hooke','app-fai-pohl-amortiguadas':'fai-pohl','app-fai-rlc':'fai-rlc','app-fai-modos-cuerda':'fai-modos-cuerda','app-fai-pendulos-acoplados':'fai-pendulos-acoplados','app-ioi-momento-angular':'ioi-momento-angular','app-ioi-steiner':'ioi-steiner','app-ioi-giroscopo':'ioi-giroscopo','app-mec-oscilaciones-forzadas':'mec-oscilaciones-forzadas','app-mec-vibracion-cuerdas':'mec-vibracion-cuerdas','app-mec-rueda-maxwell':'mec-rueda-maxwell','app-tfe-motor-stirling':'tfe-motor-stirling'}
    return m[base]
MARG=.035
def clean(c):
    im=Image.open(CAP+'c_'+c['cap']+'.png').convert('RGB');out=Image.new('RGB',im.size,(255,255,255));k=c['keep'];out.paste(im.crop(k),k[:2])
    d=ImageDraw.Draw(out)
    for r in c.get('mask',[]):d.rectangle(r,fill=(255,255,255))
    return out
def autobox(im,k):
    x=np.asarray(im.crop(k)).astype(int);d=(255-x).max(2)>40;rows=np.where(d.sum(1)>4)[0];cols=np.where(d.sum(0)>4)[0]
    return (k[0]+int(cols[0]),k[1]+int(rows[0]),k[0]+int(cols[-1]),k[1]+int(rows[-1]))
def frame(name):
    c=IMG[name];im=clean(c)
    if name in CROP:
        x0,y0,w=CROP[name];return im.crop((x0,y0,x0+w,int(round(y0+w/1.6)))).resize((960,600),Image.LANCZOS),(x0,y0,w)
    box=c['box'] or autobox(im,c['keep']);x0,y0,x1,y1=box;cw,ch=x1-x0,y1-y0
    if c.get('exact'):
        if cw/ch>1.6: W=cw;H=cw/1.6
        else: H=ch;W=ch*1.6
        fx=x0-(W-cw)/2;fy=y0-(H-ch)/2
    else:
        m=MARG*max(cw,ch*1.6)/1.6;ml,mr,mt,mb=c.get('ml',m),c.get('mr',m),c.get('mt',m),c.get('mb',m)
        cw2,ch2=cw+ml+mr,ch+mt+mb;W=max(cw2,ch2*1.6);H=W/1.6;ax,ay=c.get('ax',.5),c.get('ay',.5)
        fx=x0-ml-(W-cw2)*ax;fy=y0-mt-(H-ch2)*ay
    can=Image.new('RGB',(int(round(W)),int(round(H))),(255,255,255));can.paste(im,(int(round(-fx)),int(round(-fy))))
    return can.resize((960,600),Image.LANCZOS),box
K=.9;PX,PY=6,4;INS=16
def place(img,bw,bh,prefer=None):
    lw,lh=(bw*K+2*PX)*4,(bh*K+2*PY)*4;a=np.asarray(img).astype(float);g=a.mean(2)
    occ=(255-a).max(2)>10;gy,gx=np.gradient(g);edge=np.hypot(gx,gy)>8;H,W=g.shape;res=[]
    for n,(px,py) in {'TL':(INS,INS),'TC':((W-lw)/2,INS),'TR':(W-lw-INS,INS),'BL':(INS,H-lh-INS),'BC':((W-lw)/2,H-lh-INS),'BR':(W-lw-INS,H-lh-INS)}.items():
        s=12;sl=(slice(max(0,int(py-s)),int(py+lh+s)),slice(max(0,int(px-s)),int(px+lw+s)))
        res.append((round(float(occ[sl].mean()*.5+edge[sl].mean()*2),4),n,px/4,py/4))
    res.sort();
    if prefer:res=[r for r in res if r[1]==prefer]+[r for r in res if r[1]!=prefer]
    return res,(lw/4,lh/4)
