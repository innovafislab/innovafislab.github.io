# guarda la opacidad final del disco de Meteosat (F, tras arregla) de un día ya hecho: es lo que aprende la red
import sys,os,pathlib;sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent))
from mundo import *
z_=np.load('N/disco.npz');A={h:z_['A'+nom(h)].astype(np.float32) for h in HD}
busca_luces(C,E);F=arregla({h:(A[h],E[h],t) for h in HD},C,yb,mar,11.,6)
tapa_huecos('disco',F);eclipse('disco',F,LO,LA,lambda h:rd(f'irdisco-{nom(h)}.png').mean(2))
np.savez_compressed(os.environ.get('RED','/home/claude/tmp/red')+'/F_'+DIA+'.npz',luz=LUZ[C[HD[0]].shape[:2]],**{nom(h):(F[h]*255+.5).clip(0,255).astype(np.uint8) for h in F});print(DIA,sorted(F))
