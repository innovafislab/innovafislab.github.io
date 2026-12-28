# python3 luz.py página salida: el botón de la luz de todas las prácticas (common/luz_btn.js), en la página del borrador cuántico, que no se monta con build.py. Se puede repetir
import sys,os,re
H=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read();J=open(H+'/../common/luz_btn.js',encoding='utf8').read().rstrip('\n').replace('LNGU','LNG')
def uno(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
I,F='/*luz_btn.js*/','/*fin luz_btn.js*/'
if I in s:
    i=s.index(I);j=s.index(F,i)+len(F);s=s[:i]+I+'\n'+J+'\nLUZP=luzBtn(()=>!dark,v=>setDark(!v));'+F+s[j:]
else:
    i=s.index('<button class="fbtn" id="luzBtn"');j=s.index('</button>',i)+9;s=s[:i]+s[j:]
    uno("const b=$('#luzBtn');if(b){b.classList.toggle('on',dark);b.setAttribute('aria-pressed',dark)}","if(LUZP)LUZP();")
    uno('function setDark(v){','let LUZP=null; // pone al día el botón de la luz\nfunction setDark(v){')
    uno("$('#luzBtn').onclick=()=>setDark(!dark);",'')
    uno('window.__bc={',I+'\n'+J+'\nLUZP=luzBtn(()=>!dark,v=>setDark(!v));'+F+'\nwindow.__bc={')
open(sys.argv[2],'w',encoding='utf8').write(s)
