#!/usr/bin/env python3
# parche.py <app>: diferencias entre la página publicada y la de trabajo, como lista de sustituciones para medirlas en el portátil
import sys,json,difflib,re
A=sys.argv[1];W='/home/claude/w/webrepo/';F=json.load(open(f'/home/claude/w/af/{A}/app.json'))['file']
a=open(sys.argv[2] if len(sys.argv)>2 else W+F,encoding='utf8').read();b=open(W+f'_{A}.html',encoding='utf8').read()
La,Lb=a.split('\n'),b.split('\n');P=[]
for t,i,j,k,l in difflib.SequenceMatcher(None,La,Lb,autojunk=False).get_opcodes():
    if t=='equal': continue
    x='\n'.join(La[i:j]);y='\n'.join(Lb[k:l])
    if t=='insert': x=La[i-1];y=x+'\n'+y
    p=0
    while p<min(len(x),len(y)) and x[p]==y[p]: p+=1
    q=0
    while q<min(len(x),len(y))-p and x[-1-q]==y[-1-q]: q+=1
    p=max(0,p-12);q=max(0,q-12)
    while a.count(x[p:len(x)-q])>1 and (p or q): p=max(0,p-10);q=max(0,q-10)
    P.append([x[p:len(x)-q],y[p:len(y)-q]])
s=a
for x,y in P: assert s.count(x)==1,(s.count(x),x[:80]); s=s.replace(x,y)
assert s==b
print(json.dumps(P,ensure_ascii=False))
