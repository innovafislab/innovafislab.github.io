#!/bin/bash
# cola.sh app 'js ventana' 'js naranja' [x y z]: vistas, comportamiento y giro de una app; resultados en res_<app>/
A=$1;R=res_$A;rm -rf $R;mkdir $R
rm -f v_*.png z1.png z2.png z3.png
./vistas.sh $A "$2" "$3" >$R/vistas.txt 2>&1;cp z1.png z2.png z3.png $R/
timeout 400 node ${A}_beh.js >$R/beh.txt 2>&1
P=_$A.html timeout 170 node gira.js $4 $5 $6 >$R/gira.txt 2>&1
echo fin >$R/fin
