# lee.py: lee los archivos .pack (CC0, MakeHuman) de ara3d-data
import gzip,json,struct,numpy as np
A='/home/claude/w/far/npm2/package/assets/'
def pack(f):
    b=gzip.decompress(open(A+f,'rb').read());assert b[:4]==b'MHP1';n=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+n]);o=8+n;R={}
    T=dict(Uint32Array='<u4',Float32Array='<f4',Uint8Array='u1',Uint16Array='<u2',Int32Array='<i4',Int16Array='<i2',Int8Array='i1')
    for a in h['arrays']:R[a['name']]=np.frombuffer(b,T[a['type']],a['length'],o+a['offset'])
    return h['meta'],R
if __name__=='__main__':
    for f in ('base.pack','targets.pack','proxies/eyes_high-poly.pack','proxies/outfit_toigo_suit_with_jacket_and_bowtie.pack'):
        m,a=pack(f);print(f,{k:(v if len(str(v))<200 else type(v).__name__+str(len(v))) for k,v in m.items()});print({k:(v.dtype.str,v.shape,(v.min(),v.max()) if v.size else 0) for k,v in a.items()})
