. /tmp/h.sh
ev 'MBA.carga().then(b=>{if(b)fijaMano();window.__mb=b});1' >/dev/null; for i in 1 2 3 4 5 6 7 8 9 10; do sleep 1; r=$(ev 'String(window.__mb)'); [ "$r" = "true" ] && break; done; echo "mano: $r"; ev '1' | tail -2
