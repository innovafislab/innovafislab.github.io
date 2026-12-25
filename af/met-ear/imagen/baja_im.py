# Baja las imágenes de un día: EUMETView (WMS) y GIBS
import urllib.request,urllib.parse,sys,os,time
from concurrent.futures import ThreadPoolExecutor
import cv2,numpy as np
E='https://view.eumetsat.int/geoserver/wms?';N='https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?'
def pide(u,n=6):
    for i in range(n):
        try:
            r=urllib.request.urlopen(u,timeout=170);b=r.read();t=r.headers.get('Content-Type','')
            if 'image' not in t:raise ValueError(b[:300])
            return b
        except Exception as e:
            if i==n-1:print('FALLO',u[-160:],str(e)[:200]);return None
            time.sleep(2*(i+1))
def wms(capa,caja,w,h,t=None,fmt='image/jpeg',B=E,est=None):
    x0,y0,x1,y1=caja;q=dict(service='WMS',version='1.3.0',request='GetMap',layers=capa,styles='',crs='EPSG:4326',bbox=f'{y0},{x0},{y1},{x1}',width=w,height=h,format=fmt)
    if t:q['time']=t
    b=pide(B+urllib.parse.urlencode(q));return None if b is None else cv2.imdecode(np.frombuffer(b,np.uint8),cv2.IMREAD_COLOR)
