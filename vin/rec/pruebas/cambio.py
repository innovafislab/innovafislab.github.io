# cambio.py pagina: la misma vista con las imágenes normales y con las grandes (¿se nota el cambio?), y un vídeo de fotogramas al acercar para ver si parpadea
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
pag=sys.argv[1];i='mm' if 'multi' in pag else 'cal';fx,fy=(float(sys.argv[2]),float(sys.argv[3])) if len(sys.argv)>3 else (.25,.4);N=int(sys.argv[4]) if len(sys.argv)>4 else 9
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);S={}
    for modo in('normal','grande'):
        cx=b.new_context(viewport={'width':1280,'height':590},device_scale_factor=1.5);pg=cx.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.route('**/*',lambda r:r.abort() if ('-g.webp' in r.request.url and modo=='normal') or '127.0.0.1' not in r.request.url else r.continue_())
        pg.goto('http://127.0.0.1:8791/'+pag,wait_until='load');pg.wait_for_timeout(600);r=pg.locator('#'+i).bounding_box();pg.mouse.move(r['x']+r['width']*fx,r['y']+r['height']*fy)
        for k in range(N):pg.mouse.wheel(0,-120);pg.wait_for_timeout(60)
        pg.wait_for_timeout(3000);print(modo,pg.evaluate("i=>document.querySelector('#'+i+'>g').getAttribute('transform')",i),pg.evaluate("i=>[...document.querySelectorAll('#'+i+' image')].filter(n=>getComputedStyle(n).display!='none').map(n=>n.getAttribute('href').split('/').pop()).join(' ')",i));f='/tmp/sw_%s_%s.png'%(i,modo);pg.locator('#'+i).screenshot(path=f);S[modo]=np.asarray(Image.open(f).convert('RGB')).astype(int);cx.close()
    d=(S['grande']-S['normal']);print('diferencia media',np.abs(d).mean().round(2),'por color',d.mean((0,1)).round(2),'brillo',S['normal'].mean().round(1),S['grande'].mean().round(1))
    b.close()
