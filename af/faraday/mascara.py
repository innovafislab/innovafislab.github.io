# mascara.py: dónde nace el pelo, de la diferencia entre la piel con pelo rapado y la calva (las dos, CC0)
from PIL import Image,ImageFilter
import numpy as np
from scipy.ndimage import gaussian_filter,binary_opening
T='/home/claude/w/far/npm2/package/assets/textures/'
R=[]
for e in('old','middleage'):
    a,b=[np.asarray(Image.open(T+'skin_%s_caucasian_male%s.jpg'%(e,s)).convert('L')).astype(float) for s in('','_bare')];d=np.clip(gaussian_filter(b-a,5)/45,0,1);d[:, :1240]=0;R.append(d);print(e,d.mean(),d.max())
np.save('mas_old.npy',R[0].astype(np.float32));np.save('mas_mid.npy',R[1].astype(np.float32))
o=Image.new('L',(1640,820));[o.paste(Image.fromarray((r[380:1740,1240:2048]*255).astype('uint8')).resize((810,810)),(i*820,0)) for i,r in enumerate(R)];o.save('sal/mas.png')
