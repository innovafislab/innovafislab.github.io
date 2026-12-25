# Añade a dias.json lo que necesita la página: declinación del Sol y ecuación del tiempo de cada día y, el del eclipse, dónde están el Sol y la Luna (ephem, contrastado con las horas publicadas del eclipse)
import json,os,re,math,numpy as np
from lib import AQ,astro,luna
L=json.load(open(AQ+'/dias.json',encoding='utf8'))
for q in L:q['dec'],q['eot']=[round(v,3) for v in astro(q['d'])]
if os.environ.get('DIA')=='20260812':
    q=[q for q in L if q['d']=='20260812'][0];h=np.arange(15,20.6,.25);P=[luna(x) for x in h];o=[]
    for i in(0,1):   # ascensión (quitado el giro de la Tierra), declinación y distancia: a + bx + cx², con x = horas desde las 18
        v=np.array([p[i] for p in P]);d=np.linalg.norm(v,axis=1);a=np.unwrap(np.arctan2(v[:,1],v[:,0]))/math.pi*180+15.0410686*(h-18);e=np.arcsin(v[:,2]/d)/math.pi*180;c=[np.polyfit(h-18,z,2)[::-1] for z in(a,e,d)];o.append([[round(float(y),6) for y in z] for z in c]);r=[abs(np.polyval(z[::-1],h-18)-w).max() for z,w in zip(c,(a,e,d))];print('error del ajuste (°, °, radios)',r)
    q['ec']=o
t='[\n'+',\n'.join(json.dumps(q,ensure_ascii=False,separators=(',',':')) for q in L)+'\n]\n';open(AQ+'/dias.json','w',encoding='utf8').write(t);print(t)
