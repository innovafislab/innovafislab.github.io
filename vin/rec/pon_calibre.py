# pon_calibre.py [ver]: pone en calibre.html el dibujo con las imágenes (vin/rec/calibre.js). Con «ver», en _calibre.html
import re,sys
W='/home/claude/w/webrepo/';s=open(W+'calibre.html').read();js=open('/home/claude/w/taller/vin/rec/calibre.js').read()
a=s.index('<script>\n(function () {\n  "use strict";');b=s.index('</script>',a);s=s[:a]+'<script>\n'+js.strip()+'\n'+s[b:]
css='''<style id="calreal">
#cal{touch-action:pan-y;-webkit-user-select:none;user-select:none;overflow:hidden;border-radius:10px;background:#d3d8dc url(img/recursos/calibre-mesa.webp) center/cover}
#cal .corr{cursor:grab;touch-action:none}#cal .corr.cogida{cursor:grabbing}
#cal .rotd{fill:#3f4a56}
#cal .rj{paint-order:stroke;stroke:#fff;stroke-opacity:.78;stroke-width:.17px;stroke-linejoin:round}
/* el deslizador y los signos, como en los simuladores */
.ctl{gap:10px!important}.ctl button{border:0!important;background:none!important;width:34px!important;height:34px!important;border-radius:8px!important;font-size:1.25rem!important;font-weight:500!important;line-height:1;color:#3f4a56!important}.ctl button:hover{color:#0f1720!important}.ctl button:focus-visible{outline:2px solid #1f6fd0;outline-offset:-2px}
#slide{-webkit-appearance:none;appearance:none;height:30px;margin:0;background:none;cursor:pointer}
#slide::-webkit-slider-runnable-track{height:2px;border-radius:2px;background:#4a525c}#slide::-moz-range-track{height:2px;border-radius:2px;background:#4a525c}
#slide::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;box-sizing:border-box;width:20px;height:20px;margin-top:-9px;border-radius:50%;background:radial-gradient(circle at 50% 28%,#fff 0,#f5f6f7 42%,#dde0e4 100%);border:1px solid rgba(45,52,62,.34);box-shadow:inset 0 0 0 2px rgba(255,255,255,.8),inset 0 0 0 3px rgba(45,52,62,.09),0 1px 2.5px rgba(20,30,45,.26)}
#slide::-moz-range-thumb{box-sizing:border-box;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 50% 28%,#fff 0,#f5f6f7 42%,#dde0e4 100%);border:1px solid rgba(45,52,62,.34);box-shadow:0 1px 2.5px rgba(20,30,45,.26)}
#slide:focus{outline:none}#slide:focus-visible::-webkit-slider-thumb{box-shadow:inset 0 0 0 2px rgba(255,255,255,.8),0 0 0 3px rgba(60,70,82,.2),0 1px 2.5px rgba(20,30,45,.26)}
html.dk .ctl button{color:#aeb8c3!important}html.dk #slide::-webkit-slider-runnable-track{background:#7c8794}html.dk #slide::-moz-range-track{background:#7c8794}
</style>'''
s=re.sub(r'<style id="calreal">.*?</style>','',s,flags=re.S);i=s.index('<script src="i18n.js" defer>');s=s[:i]+css+s[i:]
open(W+('_calibre.html' if 'ver' in sys.argv else 'calibre.html'),'w').write(s);print('puesto',len(s))
