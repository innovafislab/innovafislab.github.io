while pgrep -f "todo.sh" >/dev/null; do sleep 5; done
for q in "den|1|.02 0 .15" "mod|__app.MED.show()|0 0 .1" "vib|__app.MED.show()|.10 0 .07" "ond|__app.MED.show()|0 0 .1" "rot|1|0 0 .3"; do IFS="|" read a j p <<< "$q"; ./todo.sh $a "$j" $p; done
