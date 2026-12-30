# Los dibujos de las guías rápidas. Cada práctica tiene aquí su archivo, <carpeta>.py, con una función por dibujo; esto son las piezas con que se hacen.
# python3 af/esq/esq.py carpeta… : escribe af/<carpeta>/esq.html y esq_en.html (o esq_<nombre>.html si hay varios), que la guía incluye con //@@FILE
# El profesor, 28 dic 2026: «un pequeño dibujo que no ocupe mucho, y a lo mejor eso es mejor que un párrafo de explicaciones […] trazos limpios y sin adornos».
# Medidas en puntos: la guía tiene unos 345 de ancho, así que un punto del dibujo es uno de la pantalla. Letra, 13; símbolos, 16. Los trazos y las letras toman el color del texto (currentColor); los colores valen con la página clara y con la oscura
import math,sys,os,html
AZ='#5583c4';NA='#23898a';RO='#c4625a';VE='#4f9160';GR='#8b98a6';AM='#b5862a';NJ='#c4722a';PZ='#64707d';MT='#d3dae1';HA='style="filter:drop-shadow(0 0 1px var(--bg,#fff)) drop-shadow(0 0 1px var(--bg,#fff)) drop-shadow(0 0 1px var(--bg,#fff))"'; # NJ, naranja, la corriente, como en el montaje; PZ, pizarra, la carga negativa, para que no se confunda con el azul del campo magnético; MT, un cuerpo de metal, claro: encima se dibujan flechas, y sobre un color fuerte no se ven; HA, un halo del color del papel, para lo que pasa por encima de otra cosa; azul, lo que actúa; naranja, lo que se mide; rojo y verde, si hacen falta; gris, los soportes
f=lambda v:('%.1f'%v).rstrip('0').rstrip('.') if v%1 else '%d'%v
def st(c=None,w=1.7,fi='none',d=None,op=None):
    return ' fill="%s" stroke="%s"%s%s%s'%(fi,c or 'currentColor',' stroke-width="%s"'%f(w) if w!=1 else '',' stroke-dasharray="%s"'%d if d else '',' opacity="%s"'%op if op else '')
# las frases, con aspecto de pie de figura: azul pizarra y algo más pequeña que el texto. El profesor, 29 dic 2026: «para que se vea visualmente que es un caption, no forma parte del texto de explicación»; la probó en Steiner y le gustó
FRN='display:grid;row-gap:5px;margin:10px 2px 6px;font-size:.88em;line-height:1.42;font-weight:500;color:#4f6f95;color:color-mix(in srgb,currentColor 40%,#5583c4)'
def L(x1,y1,x2,y2,c=None,w=1.7,d=None,op=None):return '<path d="M%s %sL%s %s"%s/>'%(f(x1),f(y1),f(x2),f(y2),st(c,w,'none',d,op))
def P(ps,c=None,w=1.7,fi='none',z=False,d=None,op=None):return '<path d="M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in ps)+('Z' if z else '')+'"%s/>'%st(c,w,fi,d,op)
def D(d,c=None,w=1.7,fi='none',ds=None,op=None):return '<path d="%s"%s/>'%(d,st(c,w,fi,ds,op))
def R(x,y,w,h,c=None,g=1.7,fi='none',r=2,op=None):return '<rect x="%s" y="%s" width="%s" height="%s" rx="%s"%s/>'%(f(x),f(y),f(w),f(h),f(r),st(c,g,fi,None,op))
def C(x,y,r,c=None,w=1.7,fi='none',d=None,op=None):return '<circle cx="%s" cy="%s" r="%s"%s/>'%(f(x),f(y),f(r),st(c,w,fi,d,op))
def E(x,y,a,b,c=None,w=1.7,fi='none',d=None,op=None):return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s"%s/>'%(f(x),f(y),f(a),f(b),st(c,w,fi,d,op))
# relleno sin borde
def B(x,y,w,h,c,r=2,op=None):return '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s"%s/>'%(f(x),f(y),f(w),f(h),f(r),c,' opacity="%s"'%op if op else '')
def Bc(x,y,r,c,op=None):return '<circle cx="%s" cy="%s" r="%s" fill="%s"%s/>'%(f(x),f(y),f(r),c,' opacity="%s"'%op if op else '')
# texto. Entre _ _, cursiva de fórmula; ^{…} y ~{…}, superíndice y subíndice
def T(x,y,t,c=None,s=13,a='middle',b=False):
    o='';i=0;it=False
    def sp(q,ex=''):
        return '<tspan%s%s>%s</tspan>'%(' font-family="KaTeX_Math,Times New Roman,serif" font-style="italic" font-size="%s"'%f(s*1.2) if it else '',ex,html.escape(q)) if it or ex else html.escape(q)
    buf='';dy=0
    while i<len(t):
        if t[i]=='_':
            if buf:o+=sp(buf);buf=''
            it=not it;i+=1;continue
        if t[i] in '^~' and t[i+1:i+2]=='{':
            if buf:o+=sp(buf);buf=''
            j=t.index('}',i);q=t[i+2:j];k=-.36*s if t[i]=='^' else .26*s;o+='<tspan dy="%s" font-size="%s">%s</tspan><tspan dy="%s">\u200b</tspan>'%(f(k),f(s*.76),html.escape(q),f(-k));i=j+1;continue
        buf+=t[i];i+=1
    if buf:o+=sp(buf)
    return '<text x="%s" y="%s" font-size="%s"%s%s fill="%s">%s</text>'%(f(x),f(y),f(s),' text-anchor="%s"'%a if a!='start' else '',' font-weight="600"' if b else '',c or 'currentColor',o)
# punta de flecha en (x, y), hacia el ángulo a (rad)
def V(x,y,a,c=None,s=7):
    q=lambda d:(x-s*math.cos(a+d),y-s*math.sin(a+d));p1,p2=q(.42),q(-.42);return '<path d="M%s %sL%s %sL%s %sZ" fill="%s"/>'%(f(x),f(y),f(p1[0]),f(p1[1]),f(p2[0]),f(p2[1]),c or 'currentColor')
# flecha
def F(x1,y1,x2,y2,c=None,w=2,s=8):
    a=math.atan2(y2-y1,x2-x1);k=s*.8;return L(x1,y1,x2-k*math.cos(a),y2-k*math.sin(a),c,w)+V(x2,y2,a,c,s)
# cota: segmento con dos puntas. t: su rótulo, en (dx, dy) desde el centro
def K(x1,y1,x2,y2,t='',c=NA,dx=0,dy=0,a='middle',s=13,w=1.5):
    g=math.atan2(y2-y1,x2-x1);k=5;o=L(x1+k*math.cos(g),y1+k*math.sin(g),x2-k*math.cos(g),y2-k*math.sin(g),c,w)+V(x1,y1,g+math.pi,c,7)+V(x2,y2,g,c,7)
    return o+(T((x1+x2)/2+dx,(y1+y2)/2+dy,t,c,s,a) if t else '')
# cota de algo muy pequeño: dos flechas desde fuera, hacia (x1, y1) y (x2, y2), con el rótulo en (tx, ty)
def Ke(x1,y1,x2,y2,t='',tx=0,ty=0,c=NA,l=13,a='middle',s=13):
    g=math.atan2(y2-y1,x2-x1);u,v=math.cos(g),math.sin(g);return F(x1-l*u,y1-l*v,x1,y1,c,1.5,7)+F(x2+l*u,y2+l*v,x2,y2,c,1.5,7)+(T(tx,ty,t,c,s,a) if t else '')
# muelle vertical u horizontal, de (x1, y1) a (x2, y2), con n espiras de ancho h
def M(x1,y1,x2,y2,n=8,h=9,c=None,w=1.7):
    l=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/l,(y2-y1)/l;q=l*.10;p=[(x1,y1),(x1+ux*q,y1+uy*q)];s=(l-2*q)/(2*n)
    for i in range(2*n):
        e=h/2*(1 if i%2 else -1);u=q+s*(i+.5);p.append((x1+ux*u-uy*e,y1+uy*u+ux*e))
    return P(p+[(x2-ux*q,y2-uy*q),(x2,y2)],c,w)
# onda: de x1 a x2 a la altura y, con n periodos y amplitud a
def O(x1,x2,y,n,a,c=None,w=1.7,f0=0):
    N=int(n*16);return P([(x1+(x2-x1)*i/N,y-a*math.sin(2*math.pi*n*i/N+f0)) for i in range(N+1)],c,w)
# suelo o mesa: una línea con su grueso
def ME(x1,x2,y,c=GR):return B(x1,y,x2-x1,5,c,1.5,.55)
# techo o soporte del que cuelga algo
def TE(x1,x2,y,c=GR):return B(x1,y-5,x2-x1,5,c,1.5,.55)
# aparato con pantalla: caja con su lectura
def AP(x,y,w,h,t,c=None,fi='none',s=13):return R(x,y,w,h,c,1.7,fi,4)+T(x+w/2,y+h/2+s*.36,t,c,s)
# puerta fotoeléctrica de canto: una caja con su haz, un punto rojo en (x, y)
def PU(x,y,w=26,h=20):return R(x-w/2,y-h/2,w,h,None,1.7,'none',3)+Bc(x,y,2.6,RO)
# dinamómetro vertical: gancho de arriba en (x, y), tubo de alto h, con el disco rojo a la fracción q; el gancho de abajo queda en y+h+16+q*10
def DN(x,y,h,q,c=RO):
    a=y+7;o=L(x,y,x,a)+R(x-7,a,14,h,None,1.6,'none',3)+''.join(L(x+7,a+6+i*(h-12)/6,x+2,a+6+i*(h-12)/6,GR,1) for i in range(7));yq=a+6+q*(h-12)
    return o+M(x,a+3,x,yq,6,8,GR,1.2)+L(x-6,yq,x+6,yq,c,3)+L(x,yq,x,a+h+9,None,1.3)
# vaso con agua: esquina de arriba a la izquierda, ancho, alto y altura del agua
def VA(x,y,w,h,ag):return B(x+1,y+h-ag,w-2,ag-1,AZ,2,.28)+L(x+1,y+h-ag,x+w-1,y+h-ag,AZ,1.6)+D('M%s %sV%sq0 4 4 4h%sq4 0 4 -4V%s'%(f(x),f(y),f(y+h-4),f(w-8),f(y)),None,1.7)
# arco con punta, de centro (x, y) y radio r, del ángulo a1 al a2 en grados (0, a la derecha; crece hacia abajo)
def AR(x,y,r,a1,a2,c=None,w=2,s=7):
    p,q=math.radians(a1),math.radians(a2);k=1 if a2>a1 else -1;e=q-k*s*.7/r;return D('M%s %sA%s %s 0 %d %d %s %s'%(f(x+r*math.cos(p)),f(y+r*math.sin(p)),f(r),f(r),abs(a2-a1)>180,k>0,f(x+r*math.cos(e)),f(y+r*math.sin(e))),c,w)+V(x+r*math.cos(q),y+r*math.sin(q),q+k*(math.pi/2-.5*s/r),c,s)
# circuitos. RE: resistencia, un rectángulo centrado en (x, y), tumbado o de pie (v), con su rótulo; ME_: medidor, un círculo con su letra; PI: pila o fuente continua en un cable vertical (v) u horizontal; AC: generador de alterna; ND: nudo
def RE(x,y,t='',v=0,c=None,l=36,h=14,s=13,d=0):
    w,k=(h,l) if v else (l,h);return R(x-w/2,y-k/2,w,k,c,1.7,'none',1.5)+(T(x+(k*0+h/2+8 if v else 0),y+(5 if v else -h/2-6+d),t,c,s,'start' if v else 'middle') if t else '')
def ME_(x,y,t,c=NA,r=12.5,s=13):return C(x,y,r)+T(x,y+s*.36,t,c,s)
def PI(x,y,v=1,c=None):return (L(x-13,y-4,x+13,y-4,c,1.8)+L(x-7,y+5,x+7,y+5,c,4)) if v else (L(x-4,y-13,x-4,y+13,c,1.8)+L(x+5,y-7,x+5,y+7,c,4))
def AC(x,y,r=12.5,c=None):return C(x,y,r,c)+O(x-r*.6,x+r*.6,y,1,r*.36,c,1.6)
# BO: bobina tumbada de x1 a x2 a la altura y (o de pie, de y1 a y2, con v=1: BO(x, y1, y2, v=1)); CN: condensador centrado en (x, y), en un cable horizontal o vertical (v); CU: generador de onda cuadrada
def BO(a,b,c,n=4,v=0,col=None,w=1.8):
    if v:r=(c-b)/n/2;return D('M%s %s'%(f(a),f(b))+('a%s %s 0 0 1 0 %s'%(f(r),f(r),f(2*r)))*n,col,w)
    r=(c-a)/n/2;return D('M%s %s'%(f(a),f(b))+('a%s %s 0 0 1 %s 0'%(f(r),f(r),f(2*r)))*n,col,w)
def CN(x,y,v=0,c=None):return (L(x-12,y-4,x+12,y-4,c,2.4)+L(x-12,y+4,x+12,y+4,c,2.4)) if v else (L(x-4,y-12,x-4,y+12,c,2.4)+L(x+4,y-12,x+4,y+12,c,2.4))
def CU(x,y,r=12.5,c=None):return C(x,y,r,c)+P([(x-7,y+4),(x-7,y-4),(x,y-4),(x,y+4),(x+7,y+4),(x+7,y-4)],c,1.5)
def ND(x,y,c=None):return Bc(x,y,2.6,c or 'currentColor')
def G(o,x=0,y=0):return '<g transform="translate(%s %s)">%s</g>'%(f(x),f(y),o)
def svg(w,h,o,t):return '<figure class="esq" style="margin:2px 0 14px"><svg viewBox="0 0 %s %s" role="img" aria-label="%s" style="display:block;width:100%%;max-width:%spx;height:auto;margin:0 auto" stroke-linecap="round" stroke-linejoin="round">%s</svg></figure>\n'%(f(w),f(h),html.escape(t,True),f(w*1.12),o)
# Lo que cada archivo dice de su práctica: CAR, su carpeta; DIB, {nombre: función(en)}; EXP, los trozos de «El experimento», [(clase, dibujo, [párrafos en español], [en inglés])]: clase, la de la parte a la que corresponde ('p1', 'pp pp2'…), o nada si es para todas; dibujo, su nombre en DIB, o None
INI,FIN='<!--exp-->','<!--/exp-->'
def bloque(m,en):
    o=INI+'\n<h2>'+('The experiment' if en else 'El experimento')+'</h2>\n'
    for c,d,es,ing in m.EXP:
        t=('' if d is None else '//@@FILE esq%s%s.html\n'%('_'+d if d else '','_en' if en else ''))+''.join('<p>%s</p>\n'%q for q in (ing if en else es))
        o+='<div class="%s">\n%s</div>\n'%(c,t) if c else t
    return o+FIN+'\n'
# «El experimento» va entre «Objetivo» y «Fundamento» (el profesor, 28 dic 2026, 16:28: «habría que poner el objetivo antes que el experimento. Igual es mejor para entender qué estamos haciendo»)
def mete(s,b,desde=0):
    import re
    if INI in s[desde:]:
        i=s.index(INI,desde);j=s.index(FIN,i)+len(FIN)+1;s=s[:i]+s[j:]
    i=re.compile('<h2[^>]*>(Fundamento|Theory)').search(s,desde).start();return s[:i]+b+s[i:]
if __name__=='__main__':
    H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);sys.modules['esq']=sys.modules['__main__'];import importlib
    for k in sys.argv[1:]:
        m=importlib.import_module(k.replace('-','_'));d='%s/../%s/'%(H,m.CAR)
        for n,fn in m.DIB.items():
            for en in (0,1):open(d+'esq%s%s.html'%('_'+n if n else '','_en' if en else ''),'w',encoding='utf8').write(fn(en))
        if hasattr(m,'EXP') and os.path.exists(d+'guia.html'): # el borrador cuántico no la tiene: su guía va en la propia página (cua-bor/guia.py, o pon.py)
            s=open(d+'guia.html',encoding='utf8').read()
            if os.path.exists(d+'guia_en.html'):
                e=open(d+'guia_en.html',encoding='utf8').read();open(d+'guia_en.html','w',encoding='utf8').write(mete(e,bloque(m,1)));s=mete(s,bloque(m,0))
            else:
                q=s.index('<template id="guiaEN"');a,b=s[:q],s[q:];s=mete(a,bloque(m,0))+mete(b,bloque(m,1))
            open(d+'guia.html','w',encoding='utf8').write(s)
        print(m.CAR,', '.join(m.DIB) or 'sin dibujo')
