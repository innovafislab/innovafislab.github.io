# letras.py: las letras de la hoja de la pared (common/tfe_hoja.js). Compone cada frase con Caveat (Impallari Type, licencia OFL), que cambia la forma de una letra según las que tiene al lado, como al escribir a mano, y guarda el contorno de cada forma una sola vez
# python3 letras.py carpeta-con-@fontsource/caveat/files > letras.json
import sys,json,base64,io,numpy as np,uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
from fontTools.pens.qu2cuPen import Qu2CuPen
D=sys.argv[1]
F={'e':[('ti','Expansión de Joule-Thomson','b'),('di','disco poroso','f'),('ca','no entra ni sale calor','f'),('p1','mayor presión','f'),('q1','mayor temperatura','f'),('p2','menor presión','f'),('q2','menor temperatura','f'),('en','misma entalpía','f'),('m1','Al expandirse, las moléculas se alejan.','f'),('m2','Como se atraen, alejarse las frena,','f'),('m3','igual que a una piedra que sube.','f'),('m4','Más lentas: menos temperatura.','f'),('ga','gas','f')],
   'i':[('ti','Joule-Thomson expansion','b'),('di','porous disc','f'),('ca','no heat goes in or out','f'),('p1','higher pressure','f'),('q1','higher temperature','f'),('p2','lower pressure','f'),('q2','lower temperature','f'),('en','same enthalpy','f'),('m1','As it expands, its molecules move apart.','f'),('m2','They attract each other, so this slows','f'),('m3','them down, like a stone thrown upwards.','f'),('m4','Slower: lower temperature.','f'),('ga','gas','f')],
   'x':[(c,c,'b') for c in 'PTHJK12=,']}
Q=400 # partes de la altura de la letra en que se redondea
fo={}
for k,w in(('f','400'),('b','700')):
    f=TTFont(D+'/caveat-latin-%s-normal.woff2'%w);f.flavor=None;b=io.BytesIO();f.save(b);fo[k]=(f,hb.Font(hb.Face(b.getvalue())),f.getGlyphSet(),f['head'].unitsPerEm)
G={};O=[]
def forma(k,n):
    if (k,n) in G:return G[(k,n)]
    f,_,gs,u=fo[k];p=DecomposingRecordingPen(gs);gs[n].draw(Qu2CuPen(p,u*.0035,all_cubic=True));T='';V=[];x=y=0
    def pt(q):
        nonlocal x,y
        a,b=round(q[0]*Q/u),round(q[1]*Q/u);V.extend((a-x,b-y));x,y=a,b
    for c,a in p.value:
        if c=='moveTo':T+='M';pt(a[0])
        elif c=='lineTo':T+='L';pt(a[0])
        elif c=='curveTo':T+='C';[pt(q) for q in a]
        elif c=='qCurveTo':
            for s in decomposeQuadraticSegment(a):T+='Q';[pt(q) for q in s]
        elif c in('closePath','endPath'):T+='Z'
    v=np.array(V);assert np.abs(v).max()<=127 or True
    # las diferencias grandes, en dos pasos: -128 avisa de que sigue un número de dos cifras
    B=bytearray()
    for d in V:
        if -128<d<128:B.append(d&255)
        else:B+=bytes([128,(d>>8)&255,d&255])
    # la secuencia de trazos, abreviada
    s='';i=0
    while i<len(T):
        j=i
        while j<len(T) and T[j]==T[i]:j+=1
        s+=T[i]+(str(j-i) if j-i>1 else '');i=j
    G[(k,n)]=len(O);O.append([s,base64.b64encode(bytes(B)).decode()]);return G[(k,n)]
R={}
for l,L in F.items():
    R[l]={}
    for id_,t,k in L:
        b=hb.Buffer();b.add_str(t);b.guess_segment_properties();hb.shape(fo[k][1],b,{'calt':True,'liga':True,'kern':True});f,_,gs,u=fo[k];x=0;S=[]
        for i,p in zip(b.glyph_infos,b.glyph_positions):
            n=f.getGlyphName(i.codepoint)
            if n not in('space','uni00A0'):S.append([forma(k,n),round((x+p.x_offset)*Q/u)])
            x+=p.x_advance
        R[l][id_]=[round(x*Q/u),*sum(S,[])]
json.dump({'q':Q,'g':O,'t':R},sys.stdout,ensure_ascii=False,separators=(',',':'))
