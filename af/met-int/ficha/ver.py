# ver.py: la misma ficha, como página para verla en la web (fichas/ver). Toma el contenido de ficha.py, para que no puedan ser distintas
import re,subprocess,json
from xml.sax.saxutils import escape as E
from PIL import Image
FW,FH=Image.open('figura1.jpg').size
R='/home/claude/innovafislab.github.io/';src=open('ficha.py',encoding='utf8').read();cont=src[src.index("x=r('x');xi="):src.index("s=open(B+'/word/document.xml'")]
def inl(t):
    t=E(t);t=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t);t=re.sub(r'\*(.+?)\*',r'<i>\1</i>',t);return re.sub(r'~(.+?)~',r'<sub>\1</sub>',t)
EC=[]
G=dict(FW=FW,FH=FH,
 H1=lambda t:'<h2><b>%s</b></h2>\n'%inl(t),H2=lambda t,pag=False:'<h3><i><b>%s</b></i></h3>\n'%inl(t),P_=lambda t,af=0,kn=False:'<p>%s</p>\n'%inl(t),AIRE=lambda h=0:'',
 r=lambda t,ita=True:{'=':'=','−':'-','+':'+','−1':'-1','2':'2','3':'3\\,'}.get(t) or (t.replace('ε','\\varepsilon ') if ita else '\\mathrm{%s}'%t),
 fr=lambda a,b:'\\dfrac{%s}{%s}'%(a,b),rz=lambda a:'\\sqrt{%s}'%a,sb=lambda a,b:'%s_{%s}'%(a,b),sp=lambda a,b:'%s^{%s}'%(a,b),br=lambda a:'\\bar{%s}'%a,pa=lambda a:'\\left(%s\\right)'%a,su=lambda s,e:'\\sum_{%s}%s'%(s,e),
 grafica=lambda h:'<div class="tw"><table><tr><td><p class="c"><i>Espacio para insertar la gráfica</i></td></tr></table></div>\n',
 pregunta=lambda t,h:'<div class="tw"><table><tr><td><b>%s</b></td></tr></table></div>\n'%inl(t),
 PIE=lambda t:'<p class="cap"><i>%s</i></p>\n'%inl(t),figura=lambda rid,cx,cy,d:'<div class="fig"><img src="contraste-termometro-img1.jpg" alt="%s"></div>\n'%E(d,{'"':'&quot;'}))
def ec(x,n):EC.append(x+'\\tag{%s}'%n);return '<div class="eq">@@EC%d@@</div>\n'%(len(EC)-1)
def datos(W,cab,F,h=0,sz=0,prim=None):return '<div class="tw"><table><tr>'+''.join('<td><p class="c"><b>%s</b></td>'%inl(c) for c in cab)+'</tr>'+''.join('<tr>'+''.join('<td>%s</td>'%('<p class="c">'+('<b>%s</b>'%inl(c) if j==0 else inl(c)) if c else '') for j,c in enumerate(f))+'</tr>' for f in F)+'</table></div>\n'
def parejas(W,F,h=0,sz=0):return '<div class="tw"><table>'+''.join('<tr>'+''.join('<td>%s</td>'%('<p class="c"><b>%s</b>'%inl(c) if c else '') for c in f)+'</tr>' for f in F)+'</table></div>\n'
G.update(ec=ec,datos=datos,parejas=parejas)
exec(cont,G);cuerpo=''.join(G['C'])
js="const k=require('%slib/katex/0.16.9/katex.min.js');const L=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(JSON.stringify(L.map(x=>k.renderToString(x,{displayMode:true,throwOnError:true}))))"%R
H=json.loads(subprocess.run(['node','-e',js],input=json.dumps(EC),capture_output=True,text=True,check=True).stdout)
for i,h in enumerate(H):cuerpo=cuerpo.replace('@@EC%d@@'%i,h)
assert '@@' not in cuerpo
m=open(R+'fichas/ver/conveccion-termica.html',encoding='utf8').read();cab=m[:m.index('<body>')+6];fin=m[m.index('<script id="fitkx">'):]
open(R+'fichas/ver/contraste-termometro.html','w',encoding='utf8').write(cab+cuerpo.rstrip('\n')+fin)
Image.open('figura1.jpg').resize((1085,835),Image.LANCZOS).save(R+'fichas/ver/contraste-termometro-img1.jpg',quality=88)
print(EC,len(cuerpo))
