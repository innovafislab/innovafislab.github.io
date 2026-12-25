# python3 ficha.py : escribe contraste-termometro.docx (al lado) a partir de la cabecera y los estilos de otra ficha del bloque. Ficha «Contraste de un termómetro», con las mismas piezas (estilos, cabecera, tablas, recuadros) que las demás del bloque. Las ecuaciones, con el editor de ecuaciones de Word
import os,re,shutil,datetime
from PIL import Image
import zipfile,sys
WEB='/home/claude/innovafislab.github.io/';FW,FH=Image.open('figura1.jpg').size
from xml.sax.saxutils import escape as E
B='/tmp/ficha_base';O='/tmp/ficha_nueva'
for q in(B,O):
    shutil.rmtree(q,ignore_errors=True);zipfile.ZipFile(WEB+'fichas/irradiacion-solar.docx').extractall(q)
TN='<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>'
# texto con marcas: *cursiva*, ~subíndice~, **negrita**
def runs(t,sz=19,b=False,col='000000',cur=False):
    o=''
    for m in re.finditer(r'\*\*(.+?)\*\*|\*(.+?)\*|~(.+?)~|([^*~]+)',t):
        neg,ita,sub,nor=m.groups();x=neg or ita or sub or nor;i=bool(ita) or cur
        o+='<w:r><w:rPr>%s%s%s<w:color w:val="%s"/><w:sz w:val="%d"/>%s</w:rPr><w:t xml:space="preserve">%s</w:t></w:r>'%(TN,'<w:b/>' if b or neg else '<w:b w:val="0"/>','<w:i/>' if i else '<w:i w:val="0"/>',col,sz,'<w:vertAlign w:val="subscript"/>' if sub else '',E(x))
    return o
H1=lambda t:'<w:p><w:pPr><w:pStyle w:val="Ttulo1"/><w:keepNext/><w:spacing w:after="80"/></w:pPr><w:r><w:rPr>'+TN+'<w:b/><w:i w:val="0"/><w:color w:val="000000"/><w:sz w:val="24"/></w:rPr><w:t>'+E(t)+'</w:t></w:r></w:p>'
H2=lambda t,pag=False:'<w:p><w:pPr><w:pStyle w:val="Ttulo2"/><w:keepNext/>'+('<w:pageBreakBefore/>' if pag else '')+'<w:spacing w:before="140" w:after="40"/></w:pPr><w:r><w:rPr><w:b/><w:i/><w:color w:val="000000"/><w:sz w:val="20"/></w:rPr><w:t>'+E(t)+'</w:t></w:r></w:p>'
P_=lambda t,af=80,kn=False:'<w:p><w:pPr><w:pStyle w:val="Textoindependiente"/><w:keepNext w:val="%d"/><w:spacing w:before="0" w:after="%d" w:line="240" w:lineRule="auto"/><w:ind w:firstLine="0"/><w:jc w:val="both"/></w:pPr>%s</w:p>'%(1 if kn else 0,af,runs(t))
AIRE=lambda h=60:'<w:p><w:pPr><w:pStyle w:val="Textoindependiente"/><w:keepNext w:val="0"/><w:spacing w:before="0" w:after="%d" w:line="240" w:lineRule="auto"/><w:ind w:firstLine="0"/><w:jc w:val="both"/></w:pPr></w:p>'%h
def borde(c='A6A6A6'):return '<w:tcBorders>'+''.join('<w:%s w:val="single" w:sz="8" w:space="0" w:color="%s"/>'%(k,c) for k in('top','left','bottom','right'))+'</w:tcBorders>'
MAR=lambda v=70:'<w:tcMar><w:top w:w="%d" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="%d" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tcMar>'%(v,v)
def celda(t,w,fondo=None,b=False,sz=17,jc='center',c='A6A6A6',va='center',mar=70):
    return '<w:tc><w:tcPr><w:tcW w:w="%d" w:type="dxa"/>%s%s%s<w:vAlign w:val="%s"/></w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="%s"/></w:pPr>%s</w:p></w:tc>'%(w,borde(c),'<w:shd w:val="clear" w:color="auto" w:fill="%s"/>'%fondo if fondo else '',MAR(mar),va,jc,runs(t,sz,b) if t else '')
def tabla(W,F):return '<w:tbl><w:tblPr><w:tblW w:w="%d" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid>%s</w:tblGrid>%s</w:tbl>'%(sum(W),''.join('<w:gridCol w:w="%d"/>'%w for w in W),''.join(F))
fila=lambda C,h=0,cab=False:'<w:tr><w:trPr><w:cantSplit/>%s%s</w:trPr>%s</w:tr>'%('<w:trHeight w:val="%d" w:hRule="atLeast"/>'%h if h else '','<w:tblHeader/>' if cab else '',''.join(C))
# tabla de datos: cabecera azul; la primera columna puede llevar texto
def datos(W,cab,F,h=420,sz=17,prim=None):
    R=[fila([celda(t,w,'D9EAF7',True,sz) for t,w in zip(cab,W)],0,True)]
    for f in F:R.append(fila([celda(t,w,prim if j==0 else None,j==0 and prim is not None,sz) for j,(t,w) in enumerate(zip(f,W))],h))
    return tabla(W,R)
# parejas rótulo y hueco
def parejas(W,F,h=0,sz=18):return tabla(W,[fila([celda(t,w,'EAF2F8' if j%2==0 else None,j%2==0,sz) for j,(t,w) in enumerate(zip(f,W))],h) for f in F])
grafica=lambda h:tabla([8800],['<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="%d" w:hRule="exact"/></w:trPr><w:tc><w:tcPr><w:tcW w:w="8800" w:type="dxa"/>%s%s</w:tcPr><w:p><w:pPr><w:spacing w:before="%d"/><w:jc w:val="center"/></w:pPr><w:r><w:rPr>%s<w:b w:val="0"/><w:i/><w:color w:val="A6A6A6"/><w:sz w:val="16"/></w:rPr><w:t>Espacio para insertar la gráfica</w:t></w:r></w:p></w:tc></w:tr>'%(h,borde('BFBFBF'),MAR(90),h//2-260,TN)])
pregunta=lambda t,h:tabla([8800],[fila([celda(t,8800,'F7F7F7',True,18,'left',va='top',mar=100)],h)])
# ecuaciones (OMML)
r=lambda t,ita=True:'<m:r><m:rPr><m:sty m:val="%s"/></m:rPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:sz w:val="21"/></w:rPr><m:t xml:space="preserve">%s</m:t></m:r>'%('i' if ita else 'p',E(t))
CP='<m:ctrlPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:sz w:val="21"/></w:rPr></m:ctrlPr>'
fr=lambda a,b:'<m:f><m:fPr>%s</m:fPr><m:num>%s</m:num><m:den>%s</m:den></m:f>'%(CP,a,b)
rz=lambda a:'<m:rad><m:radPr><m:degHide m:val="1"/>%s</m:radPr><m:deg/><m:e>%s</m:e></m:rad>'%(CP,a)
sb=lambda a,b:'<m:sSub><m:sSubPr>%s</m:sSubPr><m:e>%s</m:e><m:sub>%s</m:sub></m:sSub>'%(CP,a,b)
sp=lambda a,b:'<m:sSup><m:sSupPr>%s</m:sSupPr><m:e>%s</m:e><m:sup>%s</m:sup></m:sSup>'%(CP,a,b)
br=lambda a:'<m:bar><m:barPr><m:pos m:val="top"/>%s</m:barPr><m:e>%s</m:e></m:bar>'%(CP,a)
pa=lambda a:'<m:d><m:dPr>%s</m:dPr><m:e>%s</m:e></m:d>'%(CP,a)
su=lambda s,e:'<m:nary><m:naryPr><m:chr m:val="∑"/><m:limLoc m:val="undOvr"/><m:supHide m:val="1"/>%s</m:naryPr><m:sub>%s</m:sub><m:sup/><m:e>%s</m:e></m:nary>'%(CP,s,e)
NIL='<w:tcBorders>'+''.join('<w:%s w:val="nil"/>'%k for k in('top','left','bottom','right'))+'</w:tcBorders><w:tcMar><w:top w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tcMar><w:vAlign w:val="center"/>'
def ec(x,n):return '<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid><w:gridCol w:w="900"/><w:gridCol w:w="7200"/><w:gridCol w:w="900"/></w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="900" w:type="dxa"/>%s</w:tcPr><w:p/></w:tc><w:tc><w:tcPr><w:tcW w:w="7200" w:type="dxa"/>%s</w:tcPr><w:p><w:pPr><w:spacing w:before="60" w:after="60"/><w:jc w:val="center"/></w:pPr><m:oMathPara><m:oMathParaPr><m:jc m:val="center"/></m:oMathParaPr><m:oMath>%s</m:oMath></m:oMathPara></w:p></w:tc><w:tc><w:tcPr><w:tcW w:w="900" w:type="dxa"/>%s</w:tcPr><w:p><w:pPr><w:jc w:val="right"/></w:pPr>%s</w:p></w:tc></w:tr></w:tbl>'%(NIL,NIL,x,NIL,runs('('+n+')'))
def figura(rid,cx,cy,desc):return '<w:p><w:pPr><w:keepNext/><w:spacing w:before="80" w:after="20"/><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="%d" cy="%d"/><wp:docPr id="1" name="Figura 1" descr="%s"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="figura1.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="%s"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="%d" cy="%d"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>'%(cx,cy,E(desc,{'"':'&quot;'}),rid,cx,cy)
PIE=lambda t:'<w:p><w:pPr><w:pStyle w:val="Descripcin"/><w:spacing w:after="80"/><w:jc w:val="center"/></w:pPr><w:r><w:rPr>'+TN+'<w:b w:val="0"/><w:i/><w:color w:val="000000"/><w:sz w:val="17"/></w:rPr><w:t>'+E(t)+'</w:t></w:r></w:p>'
x=r('x');xi=sb(r('x'),r('i'));Tv=sb(r('T'),r('v',0))
C=[]
C+=[H1('Contraste de un termómetro'),H2('Objetivo'),
 P_('Contrastar un termómetro es comprobar cuánto se desvían sus lecturas. En esta práctica se contrasta uno de vidrio con otro digital de precisión, metidos los dos en la misma agua, entre 25 y 60 °C, y se obtiene la recta que corrige las lecturas del de vidrio. De paso se distinguen los tres tipos de error de una medida: de escala, aleatorio y sistemático.'),
 H2('Fundamento teórico'),
 P_('El **error de escala** depende del aparato. Si tiene rayas, es media división; si es digital, una unidad de la última cifra.'),
 P_('El **error aleatorio** se ve al repetir la medida: las lecturas se dispersan alrededor de su media. La desviación típica de *n* lecturas es',40,True),
 ec(r('s')+r('=',0)+rz(fr(su(r('i'),sp(pa(xi+r('−',0)+br(x)),r('2',0))),r('n')+r('−1',0))),'1'),
 P_('y el error aleatorio de su media,',40,True),
 ec(sb(r('ε'),r('aleatorio',0))+r('=',0)+fr(r('3',0)+r('s'),rz(r('n'))),'2'),
 P_('Como error de la medida se toma el mayor de los dos, el de escala o el aleatorio.'),
 P_('El **error sistemático** desvía todas las lecturas hacia el mismo lado y no disminuye al repetirlas. Se descubre comparando con un aparato mejor. Si el termómetro de vidrio marca *T*~v~ cuando el digital marca *T*, los puntos se ajustan a la recta',40,True),
 ec(Tv+r('=',0)+r('mT')+r('+',0)+r('b'),'3'),
 P_('Así se contrastan cada cierto tiempo los termómetros de las estaciones meteorológicas, para que los datos de unas y otras se puedan comparar.'),
 H2('Montaje'),
 P_('El termostato calienta el agua de la cuba, unos cinco litros, y la remueve para que esté igual de caliente en todas partes. Un tapón sujeta juntos el termómetro de vidrio y la sonda del digital, con las puntas a la misma altura. El mando del termostato solo orienta: la temperatura se lee en los dos termómetros. El de vidrio se lee con el ojo a la altura de la columna.'),
 figura('rId17',3337560,int(3337560*FH/FW),'Montaje: una cuba con agua, un termostato de inmersión, un termómetro de vidrio y la sonda de un termómetro digital sujetos por el mismo tapón'),
 PIE('Figura 1. Los dos termómetros, sujetos por el mismo tapón, miden la temperatura de la misma agua.')]
W1=[1700,1180,1180,1180,1180,1180,1200]
C+=[H2('Parte 1. Lecturas a 25 °C',True),
 P_('Ponga el termostato a 25 °C y espere a que las lecturas dejen de subir. Lea los dos termómetros a la vez, cinco veces, con unos diez segundos entre una lectura y la siguiente. Calcule la media de cada fila.'),
 datos(W1,['Lectura','1','2','3','4','5','Media'],[['*T*~v~ (°C), vidrio']+['']*6,['*T* (°C), digital']+['']*6],500,17,'EAF2F8'),AIRE(),
 P_('Con esas lecturas, calcule los dos errores de cada termómetro, tome el mayor y escriba el resultado redondeado.'),
 datos([1500,1350,1250,1500,1600,1600],['Termómetro','Error de escala (°C)','*s* (°C)','*ε*~aleatorio~ (°C)','El mayor de los dos (°C)','Media ± error (°C)'],[['De vidrio']+['']*5,['Digital']+['']*5],500,17,'EAF2F8'),AIRE(),
 pregunta('1. ¿Son compatibles los dos resultados, es decir, se solapan sus intervalos? Si no lo son, diga qué tipo de error lo explica.',1500),
 H2('Parte 2. Contraste entre 25 y 60 °C'),
 P_('Suba el termostato de 5 en 5 °C. En cada paso, espere a que el agua se caliente y a que los dos termómetros dejen de subir, y léalos a la vez. Como error de cada lectura ponga el que ha tomado para ese termómetro en la parte 1. La última columna se rellena después del ajuste: el residuo *r* es la *T*~v~ medida menos la que da la recta para esa *T*.'),
 datos([1500,1460,1460,1460,1460,1460],['Mando (°C)','*T* (°C)','*ε*~T~ (°C)','*T*~v~ (°C)','*ε*~Tv~ (°C)','*r* (°C)'],[[str(v)]+['']*5 for v in range(25,61,5)],440,17,'EAF2F8')]
C+=[H2('Ajuste lineal',True),
 P_('Represente *T*~v~ frente a *T*, con sus barras de error, y ajuste la recta *T*~v~ = *mT* + *b*. Escriba en la gráfica la ecuación del ajuste.'),
 grafica(5700),AIRE(),
 parejas([1900,2500,1900,2500],[['*m* ± *ε*~m~','','*b* ± *ε*~b~ (°C)',''],['*R*²','','Mayor residuo (°C)','']],460),AIRE(),
 pregunta('2. ¿Cuánto valdrían *m* y *b* si el termómetro de vidrio no se desviara nada? Diga si los suyos son compatibles con esos valores.',1500),AIRE(),
 pregunta('3. Mire los residuos de la tabla: ¿cambian de signo sin orden, o hay varios seguidos con el mismo signo? Diga si basta una recta para corregir este termómetro.',1500),
 H2('Corrección de la lectura de la parte 1',True),
 P_('Con su recta, calcule qué temperatura *T* corresponde a la media de *T*~v~ de la parte 1, y propague su error a partir de los de *T*~v~, *m* y *b*. Escriba las dos cuentas en el recuadro.'),
 pregunta('Cálculo de la temperatura corregida y de su error:',3300),AIRE(),
 parejas([2600,1800,2600,1800],[['*T*~v~ de la parte 1 (°C)','','*T* corregida (°C)',''],['*T* del digital, parte 1 (°C)','','¿Son ya compatibles? (sí o no)','']],500),
 H2('Cuestiones finales'),
 pregunta('4. En una estación meteorológica, un termómetro marca siempre 1 °C de más. ¿Se arregla haciendo la media de las lecturas de todo un mes? Justifique la respuesta con lo que ha visto en la parte 1.',2100),AIRE(),
 pregunta('5. Conclusión: diga cuánto se desvía este termómetro a 25 °C y a 60 °C, cuál de sus tres errores es el mayor y qué hay que hacer para seguir usándolo.',2400)]
s=open(B+'/word/document.xml',encoding='utf8').read()
cab=s[:s.index('<w:body>')+8];sec=re.search(r'<w:sectPr.*?</w:sectPr>',s[s.rindex('<w:sectPr'):],re.S).group(0)
if 'xmlns:m=' not in cab:cab=cab.replace('<w:document ','<w:document xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" ',1)
open(O+'/word/document.xml','w',encoding='utf8').write(cab+''.join(C)+sec+'</w:body></w:document>')
# la figura; fuera las imágenes de la otra ficha
for f in os.listdir(O+'/word/media'):os.remove(O+'/word/media/'+f)
shutil.copy('figura1.jpg',O+'/word/media/figura1.jpg')
R=O+'/word/_rels/document.xml.rels';q=open(R,encoding='utf8').read();q=re.sub(r'<Relationship Id="rId8"[^>]*/>','',q).replace('media/image2.jpg','media/figura1.jpg');open(R,'w',encoding='utf8').write(q)
# datos del documento
os.remove(O+'/docProps/core0.xml');T=O+'/[Content_Types].xml';q=open(T,encoding='utf8').read();q=re.sub(r'<Override PartName="/docProps/core0.xml"[^>]*/>','',q);open(T,'w',encoding='utf8').write(q)
R=O+'/_rels/.rels';q=open(R,encoding='utf8').read();q=re.sub(r'<Relationship [^>]*core0\.xml"[^>]*/>','',q);open(R,'w',encoding='utf8').write(q)
now=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
open(O+'/docProps/core.xml','w',encoding='utf8').write('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Contraste de un termómetro</dc:title><dc:creator>INNOVA-FIS-LAB</dc:creator><cp:lastModifiedBy>INNOVA-FIS-LAB</cp:lastModifiedBy><cp:revision>1</cp:revision><dcterms:created xsi:type="dcterms:W3CDTF">%s</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">%s</dcterms:modified></cp:coreProperties>'%(now,now))
# el archivo: sin entradas de carpeta, que a Word no le gustan
N='contraste-termometro.docx'
if os.path.exists(N):os.remove(N)
with zipfile.ZipFile(N,'w',zipfile.ZIP_DEFLATED) as z:
    for d,_,F in os.walk(O):
        for f in sorted(F):z.write(os.path.join(d,f),os.path.relpath(os.path.join(d,f),O))
