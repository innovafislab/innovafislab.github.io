import sys, json, time
from playwright.sync_api import sync_playwright
# cap.py url salida ancho alto [full] [dark] [en] [dpr=1] [y=0] [sel=...] [click=...] [touch]
a=sys.argv; url,out,W,H=a[1],a[2],int(a[3]),int(a[4]); op=a[5:]
g=lambda k,d=None: next((o.split('=',1)[1] for o in op if o.startswith(k+'=')),d)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--force-color-profile=srgb'])
    cx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=float(g('dpr','1')),color_scheme='dark' if 'dark' in op else 'light',has_touch='touch' in op,is_mobile='touch' in op,reduced_motion='reduce' if 'quieto' in op else 'no-preference')
    cx.route('**/*gc.zgo.at*',lambda r:r.abort()); cx.route('**/*goatcounter*',lambda r:r.abort())
    if 'en' in op: cx.add_init_script("try{localStorage.setItem('lang','en')}catch(e){}")
    if 'dark' in op: cx.add_init_script("try{localStorage.setItem('theme','dark')}catch(e){}")
    pg=cx.new_page(); logs=[]
    pg.on('console',lambda m:logs.append(m.type+': '+m.text)); pg.on('pageerror',lambda e:logs.append('ERR '+str(e)))
    pg.goto(url,wait_until='load'); pg.wait_for_timeout(int(g('w','700')))
    if g('js'): print('js',pg.evaluate(g('js'))); pg.wait_for_timeout(400)
    if g('y'): pg.evaluate('window.scrollTo(0,%s)'%g('y')); pg.wait_for_timeout(500)
    if g('sel'): pg.locator(g('sel')).first.screenshot(path=out)
    else: pg.screenshot(path=out,full_page='full' in op)
    print('alto',pg.evaluate('document.documentElement.scrollHeight'),'ancho',pg.evaluate('document.documentElement.scrollWidth'))
    for l in logs[:12]: print(l)
    b.close()
