import cv2,numpy as np,sys
R=dict(arq=(820,150,460,330),vib=(560,330,460,330))
for a in sys.argv[1:]:
    I={k:cv2.imread(f'es_{a}_{k}.png') for k in'abcd'};print(a,{k:round(float(cv2.absdiff(I['d'],I[k]).mean()),2) for k in'abc'},{k:round(float(cv2.Laplacian(cv2.cvtColor(I[k][250:700,400:1300],6),cv2.CV_32F).std()),2) for k in'abcd'})
    x,y,w,h=R.get(a,(700,250,460,330))
    cv2.imwrite(f'es_{a}.png',np.vstack([np.hstack([cv2.resize(I[k][y:y+h,x:x+w],None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST) for k in q]) for q in('ab','cd')]))
