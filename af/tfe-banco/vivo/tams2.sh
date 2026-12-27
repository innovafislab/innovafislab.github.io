# tams2.sh salida "t1 t2 …" WxH[:dk] … : una tira por tamaño
O=$1; T=$2; shift 2; n=0; L=""
for v in "$@"; do z=${v%%:*}; k=""; [ "$z" != "$v" ] && k=dk; IFS=x read w h <<< "$z"; (setsid nohup node /tmp/vivo.js 8795 _t_sti.html $w $h $k > /tmp/v95.log 2>&1 &); for i in $(seq 1 60); do sleep 1; grep -q listo /tmp/v95.log 2>/dev/null && break; done
P=8795; . /tmp/h.sh; ev 'MBA.carga().then(b=>{if(b)fijaMano();window.__mb=b});1' >/dev/null; sleep 5; M=""; for t in $T; do ev "if(S.p!==2){setP(2)}D.mo=$t;QMO=D.mo;ponMano(D.mo);saltaUi(D.mo<9.48);__app.inv();1" >/dev/null; cap /tmp/res/q_${n}_$t.png "" 200 | grep -v "^/tmp"; M="$M /tmp/res/q_${n}_$t.png"; done
python3 /home/claude/w/hand/junta.py /tmp/res/q_$n.png $(echo $T | wc -w) $M >/dev/null; L="$L /tmp/res/q_$n.png"; n=$((n+1)); curl -s -m 5 localhost:8795/fin >/dev/null; rm -f /tmp/v95.log; sleep 1; done
python3 - $O $L <<'P'
from PIL import Image
import sys
I=[Image.open(f).convert('RGB') for f in sys.argv[2:]];W=1900;I=[a.resize((W,int(a.height*W/a.width)),Image.LANCZOS) for a in I];H=sum(a.height for a in I);o=Image.new('RGB',(W,H));y=0
for a in I:o.paste(a,(0,y));y+=a.height
o.save(sys.argv[1],quality=90);print(o.size)
P
