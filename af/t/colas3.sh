while [ ! -f res_den/fin ]; do sleep 3; done
for a in mod vib ond; do python3 ../common/build.py $a ../../webrepo/_$a.html; done
./cola.sh mod '__app.MED.show()' '__app.setAug(true);window.__frz=true' 0 0 .1
./cola.sh vib '__app.MED?__app.MED.show():0' '__app.setAug(true);window.__frz=true' .05 0 .07
./cola.sh ond '__app.pestana(1)' '__app.setAug(true);window.__frz=true' 0 0 .1
