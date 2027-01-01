# monta.py : cámara quieta, sin las personas del fondo (se corta por encima de la mesa), y a MP4 sin datos del teléfono
import cv2,numpy as np,glob,os,subprocess,sys
D='/home/claude/w/vid/';A=np.load(D+'A.npy');B=A.copy();k=np.hanning(13);k/=k.sum()
for a in range(2):
    for b in range(3):x=np.r_[A[58:64,a,b][::-1],A[58:,a,b],A[-6:,a,b][::-1]];B[58:,a,b]=np.convolve(x,k,'valid')
X,Y,W,H=8,int(sys.argv[1]) if len(sys.argv)>1 else 300,696,960
fs=sorted(glob.glob(D+'fr2/*.png'));out=sys.argv[2] if len(sys.argv)>2 else D+'liquido-rotacion.mp4'
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(W,H),'-r','30','-i','-','-an','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryslow','-crf','21','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-map_metadata','-1','-movflags','+faststart',out],stdin=subprocess.PIPE)
falta=0
for i,f in enumerate(fs):
    M=B[i].copy();M[0,2]-=X;M[1,2]-=Y;o=cv2.warpAffine(cv2.imread(f),M,(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_CONSTANT,borderValue=(255,0,255))
    falta+=int(((o[...,0]>230)&(o[...,1]<30)&(o[...,2]>230)).sum());p.stdin.write(o.tobytes())
p.stdin.close();p.wait();print(len(fs),'fotogramas · píxeles sin imagen',falta,'·',os.path.getsize(out),'bytes')
