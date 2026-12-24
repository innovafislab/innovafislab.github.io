#!/bin/bash
# Monta todas las apps (o las que se digan) sin publicar y comprueba que ningún nombre choca con otro del motor:
#   bash af/t/sintaxis.sh [app…]
cd "$(dirname "$0")/../.."; D=$(mktemp -d)
for a in ${@:-$(ls af/*/app.json | cut -d/ -f2)}; do python3 af/common/build.py $a $D/$a.html >/dev/null 2>$D/e || { echo "NO MONTA $a: $(tail -1 $D/e)"; continue; }
node -e 'const fs=require("fs"),vm=require("vm"),f=process.argv[1],h=fs.readFileSync(f,"utf8");let n=0;for(const m of h.matchAll(/<script(?![^>]*src=)(?![^>]*type="(?!text\/javascript|module))[^>]*>([\s\S]*?)<\/script>/g)){n++;try{new vm.Script(m[1])}catch(e){console.log("FALLA",process.argv[2]+":",e.message)}}if(!n)console.log("SIN SCRIPT",process.argv[2])' $D/$a.html $a; done
rm -r "$D"; echo "sintaxis: revisadas"
