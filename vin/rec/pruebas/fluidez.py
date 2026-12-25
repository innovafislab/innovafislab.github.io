# fluidez.py: tiempo entre imágenes mientras se acerca y se mueve la vista
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for pag,i in(('multimetro.html','mm'),('calibre.html','cal')):
        for modo in('normal','grande'):
            cx=b.new_context(viewport={'width':1280,'height':590},device_scale_factor=1.5);pg=cx.new_page();pg.route('**/*',lambda r:r.abort() if ('-g.webp' in r.request.url and modo=='normal') or '127.0.0.1' not in r.request.url else r.continue_())
            pg.goto('http://127.0.0.1:8791/'+pag,wait_until='load');pg.wait_for_timeout(600);r=pg.locator('#'+i).bounding_box();x,y=r['x']+r['width']*.4,r['y']+r['height']*.4;pg.mouse.move(x,y)
            for k in range(8):pg.mouse.wheel(0,-120);pg.wait_for_timeout(40)
            pg.wait_for_timeout(2500)
            pg.evaluate("()=>{window.F=[];let a=performance.now();(function s(t){F.push(t-a);a=t;requestAnimationFrame(s)})(a)}")
            for k in range(24):pg.mouse.wheel(0,120 if (k//6)%2==0 else -120);pg.wait_for_timeout(50)
            pg.wait_for_timeout(300);f=sorted(pg.evaluate("F.slice(5)"));print(pag,modo,'imágenes',len(f),'mediana %.0f ms, la peor de cada diez %.0f ms, máximo %.0f ms'%(f[len(f)//2],f[int(len(f)*.9)],f[-1]));cx.close()
    b.close()
