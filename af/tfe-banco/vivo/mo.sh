# mo.sh t salida [clip] : el montaje en el instante t (parte 2)
. /tmp/h.sh
ev "if(S.p!==2){setP(2)}D.mo=$1;QMO=D.mo;ponMano(D.mo);__app.inv();1" >/dev/null
cap $2 $3
