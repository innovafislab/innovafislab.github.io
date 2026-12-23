#!/bin/bash
# cmpini.sh app… : vista de partida, publicada (cp_) y de trabajo (ct_), a 1280×640 y densidad 1,5; mide la diferencia y deja las parejas en cd_<app>.png
q(){ grep -v "agent-proxy\|google\|llowed\|README\|same thing\|connect_rej\|zgo"; }
W=""; for a in "$@"; do W="$W _$a.html"; done
(MS=${MS:-16000} timeout 550 node ini10.js 1280 640 1.5 cp_ "$@" & MS=${MS:-16000} timeout 550 node ini10.js 1280 640 1.5 ct_ $W & wait) 2>&1 | q | grep -v " ok$"
python3 - "$@" <<'P'
import cv2,numpy as np,sys
for a in sys.argv[1:]:
    x,y=[cv2.imread(f) for f in(f'cp_{a}.png',f'ct__{a}.png')];d=cv2.absdiff(x,y).max(2);print(a,round(float(d.mean()),2),round(float((d>16).mean()*100),2),'%');cv2.imwrite(f'cd_{a}.png',np.hstack([x[90:,:1330],y[90:,:1330]]));cv2.imwrite(f'cx_{a}.png',np.clip(d.astype(int)*6,0,255).astype(np.uint8)[90:,:1330])
P
