# python3 mezcla.py oscura.png clara.png salida.png parte : suma en luz lineal una parte de la imagen con la luz dada a la de la luz apagada
import sys,cv2,numpy as np
a,b,o,k=sys.argv[1:5];k=float(k);L=lambda f:(cv2.imread(f).astype(np.float32)/255)**2.2
x=np.clip((1-k)*L(a)+k*L(b),0,1)**(1/2.2)*255;cv2.imwrite(o,(x+np.random.rand(*x.shape[:2],1)-.5).clip(0,255).round().astype(np.uint8))
