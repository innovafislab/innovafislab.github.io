"""renum.py <práctica> [revisión]: los nombres de las piezas de af/f/<práctica>.json llevan el número de línea de a.js. Si a.js ha cambiado desde esa revisión (HEAD), los pone al día"""
import sys,subprocess,difflib,re,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));A=sys.argv[1];V=sys.argv[2] if len(sys.argv)>2 else 'HEAD';f=f'af/{A}/a.js'
o=subprocess.run(['git','-C',R,'show',f'{V}:{f}'],capture_output=True,text=True).stdout.split('\n');n=open(f'{R}/{f}').read().split('\n');M={}
for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,o,n,autojunk=False).get_opcodes():
    if t=='equal':
        for k in range(i2-i1):M[i1+k+1]=j1+k+1
    elif t=='replace':
        for k in range(i2-i1):M[i1+k+1]=min(j1+k,j2-1)+1
p=f'{R}/af/f/{A}.json';s=open(p).read();c=[0]
def q(m):
    a=int(m.group(1));b=M.get(a,a);c[0]+=a!=b;return '@a%d'%b
s=re.sub(r'@a(\d+)\b',q,s);open(p,'w').write(s);print(c[0],'cambiados')
