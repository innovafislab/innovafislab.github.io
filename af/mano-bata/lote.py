# lote.py out ncols vista AN MU  pose:taco ... : varias posturas de una vez
import subprocess,sys,os
out,nc,vi,AN,MU=sys.argv[1:6];L=[]
for i,q in enumerate(sys.argv[6:]):
    a=q.split(':');e=dict(os.environ,POSE=a[0],AN=AN,MU=MU);
    if len(a)>1:e['TACO']=a[1]
    subprocess.run(['/home/claude/w/bl/v/bin/python','mira.py',vi],env=e,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);d='/tmp/res/l_%d.png'%i;os.replace('/tmp/res/m_%s.png'%vi,d);L.append(d)
subprocess.run(['python3','junta.py',out,nc]+L)
