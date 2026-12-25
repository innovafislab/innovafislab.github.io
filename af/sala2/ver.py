# ver.py in.exr out.png [exposición] : con la curva de película de la simulación
import bpy,cv2,numpy as np,sys
def lee(f):
    g=bpy.data.images.load(f);g.colorspace_settings.name='Non-Color';w,h=g.size;a=np.empty(w*h*4,np.float32);g.pixels.foreach_get(a);return a.reshape(h,w,4)[::-1,:,:3].astype(np.float64)
if __name__!='__main__':sys.argv=['','','']
i=lee(sys.argv[1]) if sys.argv[1] else np.ones((2,2,3));k=float(sys.argv[3]) if len(sys.argv)>3 else 1.
def ton(c,ex=.90,sat=1.10,con=.20):
    c=c*ex/.6;A=np.array([[.59719,.35458,.04823],[.07600,.90834,.01566],[.02840,.13383,.83777]]);c=c@A.T;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);B=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]]);c=np.clip(c@B.T,0,1);l=(c@np.array([.2126,.7152,.0722]))[...,None];c=np.maximum(l+(c-l)*sat,0);c=np.minimum(1.055*np.power(c,.41667)-.055,1);c=np.maximum(c,0);return c+(c*c*(3-2*c)-c)*con
if sys.argv[1]:print('media',i.mean((0,1)),'p50',np.percentile(i.mean(2),50));cv2.imwrite(sys.argv[2],(ton(i*k)[...,::-1]*255).round().astype(np.uint8))
