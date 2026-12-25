# cerca.py salida z x y [pagina] [dpr] : captura con la vista acercada z veces en el punto (x, y) del dibujo
import sys
from playwright.sync_api import sync_playwright
o,z,x,y=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]);pag=sys.argv[5] if len(sys.argv)>5 else 'multimetro.html';dpr=float(sys.argv[6]) if len(sys.argv)>6 else 1.5
i='mm' if 'multi' in pag else 'cal'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':1280,'height':590},device_scale_factor=dpr);pg=cx.new_page();pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg.goto('http://127.0.0.1:8791/'+pag,wait_until='load');pg.wait_for_timeout(700)
    X,Y=pg.evaluate("([i,x,y])=>{const s=document.getElementById(i),g=s.querySelector(':scope>g'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(g.getScreenCTM());return [q.x,q.y]}",[i,x,y]);pg.mouse.move(X,Y)
    import math
    n=round(math.log(z)/.216)
    for k in range(n):pg.mouse.wheel(0,-120);pg.wait_for_timeout(60)
    pg.wait_for_timeout(2500);print(pg.evaluate("i=>document.querySelector('#'+i+'>g').getAttribute('transform')",i));pg.locator('#'+i).screenshot(path=o);b.close()
