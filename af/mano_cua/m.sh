#!/bin/bash
# m.sh abre W H dpr | ev 'codigo' | foto archivo [x y w h]
case $1 in
abre) curl -s -X POST localhost:8791/abre -d "{\"url\":\"http://localhost:8790/${5:-_mano.html}\",\"w\":${2:-1280},\"h\":${3:-590},\"dpr\":${4:-1.5}}";;
ev) curl -s -X POST localhost:8791/ev --data-binary "$2";;
foto) if [ -n "$3" ]; then curl -s "localhost:8791/foto?f=$2&x=$3&y=$4&w=$5&h=$6"; else curl -s "localhost:8791/foto?f=$2"; fi;;
esac
