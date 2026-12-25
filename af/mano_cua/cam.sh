#!/bin/bash
# cam.sh archivo az el dist x y z : pone la cámara y hace la foto del recuadro de la escena
cd /home/claude/w/mano; ./m.sh ev "az=$2;el=$3;dist=$4;TG.set($5,$6,$7);camSet();window.__draw=true;for(let i=0;i<2;i++){CAM.updateMatrixWorld();R3.setClearColor(SC.background,1);drawView(CAM,null);insDraw()}return 1" >/dev/null; sleep .4; ./m.sh foto $1 ${8:-15} ${9:-68} ${10:-853} ${11:-510} >/dev/null
