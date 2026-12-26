# como parche.py, pero además mete módulos nuevos (nombre@antes_de) y resuelve las líneas //@@FILE: python3 parche2.py origen destino [--mod fichero@antes] fuente…
import sys,subprocess,difflib,re,pathlib
T='/home/claude/taller/';W='/home/claude/w/webrepo/';A=sys.argv[1:];o,d=A[:2];A=A[2:];s=open(W+o,encoding='utf8').read();n=0
def lee(t,dd):
    out=[]
    for l in t.rstrip('\n').split('\n'):
        m=re.match(r'^//@@FILE (\S+)\s*$',l)
        if m:
            f=next(q/m.group(1) for q in[dd,pathlib.Path(T+'af/motor'),pathlib.Path(T+'af/common')] if (q/m.group(1)).exists());out+=lee(f.read_text(encoding='utf8'),dd)
        else:out.append(l)
    return out
while A and A[0]=='--mod':
    f,b=A[1].split('@');A=A[2:];t=open(T+f,encoding='utf8').read().rstrip('\n');k=open(T+b,encoding='utf8').read().split('\n')[0]
    if t.split('\n')[0] in s:print(f,'ya está');continue
    assert s.count(k)==1,(b,s.count(k));s=s.replace(k,t+'\n'+k);n+=1
for f in A:
    a=subprocess.run(['git','-C',T,'show','HEAD:'+f],capture_output=True,text=True).stdout.split('\n');b=open(T+f,encoding='utf8').read().split('\n');dd=pathlib.Path(T+f).parent
    for t,i,j,k,l in difflib.SequenceMatcher(None,a,b,False).get_opcodes():
        if t=='equal':continue
        u=0
        while True:
            x=a[max(0,i-u):j+u];y=a[max(0,i-u):i]+[z for q in b[k:l] for z in(lee(q,dd) if q.startswith('//@@FILE') else [q])]+a[j:j+u];q='\n'.join(x)
            if x and q.strip() and s.count(q)==1:break
            u+=1
            if u>6:sys.exit('no encuentro en la página el trozo %s:%d-%d: %s'%(f,i+1,j,'\n'.join(a[i:j])[:200]))
        s=s.replace(q,'\n'.join(y));n+=1
open(W+d,'w',encoding='utf8').write(s);print(d,n,'trozos')
