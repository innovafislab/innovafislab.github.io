# las imágenes de color natural del planeta de los cinco días
import sys,os,pathlib;sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent))
from baja_im import *
import datetime
J=[]
for d in('20241029','20250817','20251028','20260128','20260812'):
    D=datetime.datetime(int(d[:4]),int(d[4:6]),int(d[6:]))
    for h in range(0,25,3):J.append((d,h,(D+datetime.timedelta(hours=h)).strftime('%Y-%m-%dT%H:%M:%SZ')))
def uno(j):
    d,h,t=j;f=os.environ.get('TRABAJO','/home/claude/tmp/dias')+f'/{d}/nat-{h:02d}.jpg'
    if os.path.exists(f):return 1
    a=wms('mumi:wideareacoverage_rgb_natural',(-180,-75,180,75),2880,1200,t)
    if a is None:return 0
    cv2.imwrite(f,a,[1,97]);return 1
with ThreadPoolExecutor(6) as x:r=list(x.map(uno,J))
print('naturales',sum(r),'de',len(J))
