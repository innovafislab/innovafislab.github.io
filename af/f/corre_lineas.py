# corre_lineas.py <app> <n> [desde]: suma n a los números de línea de a.js en la lista de contactos admitidos de <app>.json (cuando se añaden o quitan líneas); desde: solo a partir de esa línea
import sys,re,json
a,n,d=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]) if len(sys.argv)>3 else 0
p=a+'.json';j=json.load(open(p));v=lambda x:str(int(x)+n) if int(x)>=d else x;f=lambda s:re.sub(r'\ba\((\d+(?:\|\d+)*)\)',lambda m:'a('+'|'.join(map(v,m[1].split('|')))+')',re.sub(r'\ba(\d+)\b',lambda m:'a'+v(m[1]),s))
j['ok']=[[f(x),f(y),*r] for x,y,*r in j['ok']];open(p,'w').write(json.dumps(j,ensure_ascii=False))
