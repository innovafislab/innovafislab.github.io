ev(){ curl -s localhost:${P:-8791}/ev --data-binary "$1"; }
cap(){ curl -s "localhost:${P:-8791}/cap?f=$1&c=${2:-}&t=${3:-120}"; }
ir(){ curl -s "localhost:${P:-8791}/ir?p=${1:-}"; }
vp(){ curl -s "localhost:${P:-8791}/vp?w=$1&h=$2"; }
