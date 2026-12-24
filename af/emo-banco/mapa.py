#!/usr/bin/env python3
# mapa.py <app>[_v] [estado] [x0 x1 z0 z1 (mm)] : plano del montaje visto desde arriba, con cuadrícula en milímetros, a partir de lo que saca fis.js (f/out). Los cables, encima y con su nombre de color → /tmp/mapa.png
import sys,json,struct,numpy as np,math
import cairocffi as cairo
A=sys.argv[1];E=sys.argv[2] if len(sys.argv)>2 else 'inicial';D=f'/home/claude/w/af/f/out/{A}/{E}';P=json.load(open(D+'.json'));B=open(D+'.bin','rb').read()
n=struct.unpack_from('<i',B,0)[0];o=4;T=[]
for _ in range(n):
    i,ob,k,m=struct.unpack_from('<4i',B,o);o+=16;T.append((i,np.frombuffer(B,'<f4',9*m,o).reshape(-1,3,3)));o+=36*m
S=[t for t in T if P[t[0]]['obj']!='MESA'];X=np.concatenate([t[1].reshape(-1,3) for t in S if 'haz' not in P[t[0]]['obj']])*1000
W=[float(v) for v in sys.argv[3:7]] if len(sys.argv)>6 else [np.percentile(X[:,0],.2)-40,np.percentile(X[:,0],99.8)+40,np.percentile(X[:,2],.2)-20,np.percentile(X[:,2],99.8)+60]
x0,x1,z0,z1=W;K=min(1500/(x1-x0),1300/(z1-z0));w,h=int((x1-x0)*K),int((z1-z0)*K);s=cairo.ImageSurface(cairo.FORMAT_RGB24,w,h);c=cairo.Context(s);c.set_source_rgb(.93,.95,.97);c.paint()
def col(q):
    a=q.get('col') or '#888888';a=a if isinstance(a,str) and a.startswith('#') else '#888888';return tuple(int(a[i:i+2],16)/255 for i in(1,3,5))
def tri(t,rgb,al):
    c.set_source_rgba(*rgb,al)
    for q in t:
        if (q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])<0: q=q[[0,2,1]]
        c.move_to((q[0][0]*1000-x0)*K,(q[0][2]*1000-z0)*K);c.line_to((q[1][0]*1000-x0)*K,(q[1][2]*1000-z0)*K);c.line_to((q[2][0]*1000-x0)*K,(q[2][2]*1000-z0)*K);c.close_path()
    c.fill()
R=sorted([t for t in S if 'haz' not in P[t[0]]['obj']],key=lambda t:t[1][...,1].max() if len(t[1]) else 0)
for i,t in R: tri(t,(.45,.5,.58),.10)
for i,t in S:
    if 'haz' in P[i]['obj']:
        rgb=col(P[i]);tri(t,rgb if sum(rgb)<2.6 else (.6,.6,.6),1)
st=20 if (x1-x0)<900 else 50
for v in range(int(math.ceil(x0/st)*st),int(x1)+1,st):
    c.set_source_rgba(0,0,0,.35 if v%100==0 else .13);c.set_line_width(1);c.move_to((v-x0)*K,0);c.line_to((v-x0)*K,h);c.stroke()
    if v%(100 if st==50 else 40)==0: c.set_source_rgb(0,0,0);c.set_font_size(13);c.move_to((v-x0)*K+2,12);c.show_text(str(v))
for v in range(int(math.ceil(z0/st)*st),int(z1)+1,st):
    c.set_source_rgba(0,0,0,.35 if v%100==0 else .13);c.move_to(0,(v-z0)*K);c.line_to(w,(v-z0)*K);c.stroke()
    if v%(100 if st==50 else 40)==0: c.set_source_rgb(0,0,0);c.move_to(2,(v-z0)*K-2);c.show_text(str(v))
s.write_to_png('/tmp/mapa.png');print(w,h,[round(v) for v in W])
