# par.py práctica "trozo"… : las parejas español → inglés (con su HTML) del en.js de esa práctica que llevan ese trozo; sin trozos, todas las de más de 40 letras
import sys,re,json
d=sys.argv[1]; T=sys.argv[2:]; s=open(f'/home/claude/taller/af/{d}/en.js',encoding='utf8').read(); dec=json.JSONDecoder(); n=0
for m in re.finditer(r'LNG\.mas\((?=\{)',s):
    try: o,e=dec.raw_decode(s[m.end():])
    except Exception as x: print('no JSON',x); continue
    for k,v in o.items():
        if (T and any(t in re.sub('<[^>]+>','',k) or t in k for t in T)) or (not T and len(k)>40): print('ES',k); print('EN',v); n+=1
print(n)
