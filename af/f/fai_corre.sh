#!/bin/bash
# fai_corre.sh <práctica de FAI> <práctica de la que se copia el montaje> : el comprobador físico para las que toman el a.js de otro bloque con //@@FILE. Lo pone dentro, corre los números de línea de la configuración original y usa los estados de <práctica>.json si los hay
cd /home/claude/w/af; A=$1; O=$2; X=_x_$A; rm -rf $X; cp -r $A $X
python3 - $A $O $X <<'P'
import sys,re,json,pathlib
A,O,X=sys.argv[1:];p=pathlib.Path(X)/'a.js';L=p.read_text(encoding='utf8').split('\n');i=[k for k,l in enumerate(L) if l.startswith('//@@FILE ../'+O+'/a.js')][0]
L[i:i+1]=(pathlib.Path(O)/'a.js').read_text(encoding='utf8').rstrip('\n').split('\n');p.write_text('\n'.join(L),encoding='utf8')
j=json.load(open('f/'+O+'.json'));f=pathlib.Path('f/'+A+'.json');m=json.load(open(f)) if f.exists() else {}
cl=lambda t:re.sub(r'@a(\d*)\[(\d+)\](\d*)',lambda q:'@a('+'|'.join(q.group(1)+d+q.group(3) for d in q.group(2))+')',t)
sh=lambda t:re.sub(r'(?<=@a)\((\d+(?:\|\d+)*)\)|(?<=@a)(\d+)',lambda q:'('+'|'.join(str(int(v)+i) for v in q.group(1).split('|'))+')' if q.group(1) else str(int(q.group(2))+i),cl(t))
j['ok']=[[sh(a),sh(b),c] for a,b,c in j.get('ok',[])]+m.get('ok',[]);j['sujeto']=[[sh(a),c] for a,c in j.get('sujeto',[])]+m.get('sujeto',[]);j['estados']=m.get('estados',j['estados']);j['vistas']=[]
json.dump(j,open('f/'+X+'.json','w'),ensure_ascii=False)
P
bash f/corre.sh $X 2>&1 | grep -v "agent\|google\|llowed\|README\|same thing\|While this"; rm -rf $X f/$X.json /home/claude/w/webrepo/_f_$X.html
