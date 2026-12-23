#!/usr/bin/env python3
# cerca.py <app> nombre:az,el,dist,x,y,z[:js] ... : vistas de cerca; una imagen t/ce_<app>_<nombre>.png por vista. AF=1 espera a la imagen afinada; MOV=1 sirve para la app en marcha
import json,sys,subprocess,os
A=sys.argv[1];D='/home/claude/w/af';os.chdir(D+'/t');W=os.environ.get('W','1100');H=os.environ.get('H','860')
if not os.environ.get('NB'):
    r=subprocess.run(['python3','../common/build.py',A,f'/home/claude/w/webrepo/_{A}.html'],capture_output=True,text=True)
    if r.returncode: print(r.stderr[-800:]);sys.exit(1)
L=[]
for a in sys.argv[2:]:
    p=a.split(':',2);L.append([p[0],(p[2]+';' if len(p)>2 else '')+f'__app.view({p[1]})',700])
hid="document.querySelectorAll('#pinL,.mcp,#mcBox,.ctls').forEach(e=>e.style.opacity=0);const g=document.querySelector('#gbtn');if(g&&!window.__g0){window.__g0=1;g.click()};"
L=[['x0',hid,300]]+L
r=subprocess.run(['node','multi.js',W,H,'1',f'ce_{A}_',json.dumps(L)],capture_output=True,text=True,env=dict(os.environ,P=f'_{A}.html'));print('\n'.join(l for l in (r.stdout+r.stderr).split('\n') if l and 'proxy' not in l)[:1500])
