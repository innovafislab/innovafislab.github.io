#!/bin/bash
# tarj.sh <clave>…: rehace las viñetas (captura y tarjeta) sin publicarlas; se suben con pubv o a mano
cd /home/claude/w/vin/emo; for K in "$@"; do timeout 900 node cap.js $K >/dev/null 2>&1; python3 mk.py go $K; done; echo FIN
