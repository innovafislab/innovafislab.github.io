# pesa.py A.json B.json redes.json: los pesos, en el orden en que los lee la tarjeta gráfica (vivo.js, función red): 337 grupos de cuatro números, en base64
import sys,json,base64,numpy as np
def pesa(f):
    q=json.load(open(f));W=[np.array(w,np.float32) for w in q['W']];b=[np.array(w,np.float32) for w in q['b']];W0=np.zeros((24,32),np.float32);W0[:W[0].shape[0]]=W[0];L=[]
    for i in range(8):L.append(b[0][4*i:4*i+4]);L+=[W0[k,4*i:4*i+4] for k in range(24)]
    for i in range(4):L.append(b[1][4*i:4*i+4]);L+=[W[1][k,4*i:4*i+4] for k in range(32)]
    L.append(np.array([b[2][0],0,0,0],np.float32));L+=[W[2][4*i:4*i+4,0] for i in range(4)];a=np.array(L,np.float32);assert a.shape==(337,4);return base64.b64encode(a.astype('<f4').tobytes()).decode()
if __name__=='__main__':json.dump({'A':pesa(sys.argv[1]),'B':pesa(sys.argv[2])},open(sys.argv[3],'w'))
