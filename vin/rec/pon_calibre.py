# pon_calibre.py [ver]: pone en calibre.html el dibujo con las imágenes (vin/rec/calibre.js). Con «ver», en _calibre.html
import re,sys
W='/home/claude/w/webrepo/';s=open(W+'calibre.html').read();js=open('/home/claude/w/taller/vin/rec/calibre.js').read()
a=s.index('<script>\n(function () {\n  "use strict";');b=s.index('</script>',a);s=s[:a]+'<script>\n'+js.strip()+'\n'+s[b:]
css='''<style id="calreal">
#cal{touch-action:pan-y;-webkit-user-select:none;user-select:none;overflow:hidden;border-radius:10px;background:#d3d8dc url(img/recursos/cal-mesa.webp) center/cover}
#cal .corr{cursor:grab;touch-action:none}#cal .corr.cogida{cursor:grabbing}
#cal .rotd{fill:#3f4a56}
#cal .rj{paint-order:stroke;stroke:#fff;stroke-opacity:.78;stroke-width:.17px;stroke-linejoin:round}
</style>'''
s=re.sub(r'<style id="calreal">.*?</style>','',s,flags=re.S);i=s.index('<script src="i18n.js" defer>');s=s[:i]+css+s[i:]
open(W+('_calibre.html' if 'ver' in sys.argv else 'calibre.html'),'w').write(s);print('puesto',len(s))
