# saca_ag.py : los agarres, para mano.js. En los ejes de cada pieza: mechero y chimenea, los de GBQ (su y=0 está 17,1 mm por debajo de la base); encendedor, los de GEN; volante, su centro
import pickle,numpy as np
from coge import *
G=pickle.load(open('agarres.pkl','rb'));V=pickle.load(open('vol.pkl','rb'))
def js(n,c,a,dy):
    q=RO.from_matrix(c['R']).as_quat();f=lambda v,d:'['+','.join(('%.*f'%(d,x)).rstrip('0').rstrip('.') if '.' in '%.*f'%(d,x) else '%.*f'%(d,x) for x in v).replace('-0,','0,')+']'
    x=c['X'][:21];xa=a['X'][:21] if a else None;o=(c['o']+[0,dy,0])/1000;oa=(a['o']+[0,dy,0])/1000 if a else None
    s='%s:{x:%s'%(n,f(x,1))+(',xa:'+f(xa,1) if a else '')+',q:'+f(q,4)+',o:'+f(o,4)+(',oa:'+f(oa,4) if a else '')+',e:'+f(c['e'],3)+'}';return s
print('const AGM={'+',\n '.join([js(n,G[n]['c'],G[n]['a'],0 if n=='lig' else 17.1) for n in('bas','chi','rue','lig')]+[js('vol',V[0],None,0)])+'};')
print([c for c in V[0]['inf']['c']],V[0]['inf']['mu'],V[2]['inf']['mu'])
