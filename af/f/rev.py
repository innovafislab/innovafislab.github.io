#!/usr/bin/env python3
# rev.py <app> [cols] : repaso visual; saca las vistas de <app>.json ("vistas": [nombre, az, el, dist, x, y, z, js?]) y las junta en t/rev_<app>_N.png, de seis en seis
import json,sys,subprocess,os,glob
A=sys.argv[1];D='/home/claude/w/af';c=json.load(open(f'{D}/f/{A}.json'));V=c['vistas'];os.chdir(D+'/t')
for f in glob.glob('rv_*.png')+glob.glob(f'rev_{A}_*.png'): os.remove(f)
subprocess.run(['python3','../common/build.py',A,f'/home/claude/w/webrepo/_{A}.html'],capture_output=True)
L=[[f'v{i:02d}',(v[7]+';' if len(v)>7 and v[7] else '')+f'__app.view({",".join(map(str,v[1:7]))})',700] for i,v in enumerate(V)]
hid="document.querySelectorAll('#pinL,.mcp,#mcBox,.ctls').forEach(e=>e.style.opacity=0);const g=document.querySelector('#gbtn');if(g&&!window.__g0){window.__g0=1;g.click()};"
L[0][1]=hid+L[0][1]
r=subprocess.run(['node','multi.js','1000','760','1','rv_',json.dumps(L)],capture_output=True,text=True,env=dict(os.environ,P=f'_{A}.html'));print('\n'.join(l for l in r.stdout.split('\n') if l)[:600])
from PIL import Image,ImageDraw
F=[f'rv_v{i:02d}.png' for i in range(len(V))]
for n in range(0,len(F),6):
    I=[Image.open(f).convert('RGB').crop((8,56,992,752)) for f in F[n:n+6]];w,h=I[0].size;S=Image.new('RGB',(3*w+8,2*h+4),'red')
    for i,im in enumerate(I):
        d=ImageDraw.Draw(im);d.text((10,10),V[n+i][0],fill='yellow');S.paste(im,((i%3)*(w+4),(i//3)*(h+4)))
    S.save(f'rev_{A}_{n//6}.png');print(f'rev_{A}_{n//6}.png')
