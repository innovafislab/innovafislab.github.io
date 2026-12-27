# zo.sh t salida az el dist x y z [clip]: el instante t visto de cerca, en metros y grados
. /tmp/h.sh
ev "if(S.p!==2){setP(2)}D.mo=$1;QMO=D.mo;ponMano(D.mo);__app.view($3*Math.PI/180,$4*Math.PI/180,$5,$6,$7,$8);1" >/dev/null
cap $2 "${9:-15,68,1006,818}" 200
