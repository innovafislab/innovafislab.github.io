# prueba.py: lo que se pulsa en la página de errores
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8791/errores.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);L=[]
    def nueva(W,H,**k):
        cx=b.new_context(viewport={'width':W,'height':H},**k);cx.route('**/*gc.zgo.at*',lambda r:r.abort());pg=cx.new_page();pg.on('pageerror',lambda e:L.append(str(e)));return pg
    pg=nueva(1280,590);pg.goto(U,wait_until='load');pg.wait_for_timeout(2600)
    q=lambda s:pg.evaluate(s)
    print('abiertos',q("[...document.querySelectorAll('.sec')].map(s=>s.id+':'+!s.classList.contains('cl')).join(' ')"))
    pg.click('#directo .ab');print('cerrar directo ->',q("document.querySelector('#directo').className"),pg.url);pg.click('#directo .ab');print('abrir ->',pg.url)
    pg.click('#escribir');pg.wait_for_timeout(1800);print('pulsar en la franja cerrada',q("document.querySelector('#escribir').classList.contains('cl')"),'vacíos',q("[...document.querySelectorAll('#escribir .cuad:not(.mues) path')].filter(p=>!p.getAttribute('d')).length"))
    for s in('#indirecto .vthumb','#media .xlf','#ajuste .xlf','#ajuste .ej .vthumb'):
        pg.click(s);pg.wait_for_timeout(500);print(s,q("document.querySelector('.vlb').className+' '+(document.querySelector('.vlb video').getAttribute('src'))"),'abierto sigue',q("!document.querySelector('#ajuste').classList.contains('cl')"));pg.keyboard.press('Escape');pg.wait_for_timeout(150)
    pg.click('#ejemplo .ab');pg.wait_for_timeout(500);pg.click('#ejemplo a.tag >> nth=1');pg.wait_for_timeout(1300);print('enlace a la media',pg.url,'arriba',q("Math.round(document.querySelector('#media').getBoundingClientRect().top)"))
    pg.click('.thm');print('noche',q("document.documentElement.className"));pg.click('.thm')
    pg.click('.lng');pg.wait_for_timeout(700);print('inglés',q("document.querySelector('#media .ab').innerText.replace(/\\s+/g,' ')"),q("[...document.querySelectorAll('[data-fig=gauss] .mt')].map(m=>m.textContent).join(' | ')"));pg.click('.lng');pg.wait_for_timeout(500);print('español',q("document.querySelector('#media .ab').innerText.replace(/\\s+/g,' ')"))
    for h in('ajuste','ejemplo'):
        pg=nueva(1280,590);pg.goto(U+'#'+h,wait_until='load');pg.wait_for_timeout(1500);print('#'+h,'arriba',pg.evaluate("Math.round(document.getElementById('%s').getBoundingClientRect().top)"%h),pg.evaluate("document.getElementById('%s').className"%h))
    pg=nueva(360,655,is_mobile=True,has_touch=True,device_scale_factor=2);pg.goto(U,wait_until='load');pg.wait_for_timeout(1500);print('móvil abiertos',pg.evaluate("document.querySelectorAll('.sec:not(.cl)').length"),'ancho',pg.evaluate("document.documentElement.scrollWidth"));pg.tap('#media .ab');pg.wait_for_timeout(900);print(' toca la media',pg.evaluate("document.querySelector('#media').className"),'ancho',pg.evaluate("document.documentElement.scrollWidth"))
    # lo que se ve al bajar deprisa: nada se queda sin escribir
    pg=nueva(1280,590);pg.goto(U,wait_until='load')
    for i in range(40):pg.mouse.wheel(0,120);pg.wait_for_timeout(40)
    pg.wait_for_timeout(2600);print('sin escribir a la vista',pg.evaluate("[...document.querySelectorAll('#cuaderno [data-g]')].filter(g=>{const r=g.getBoundingClientRect();return r.top<540&&r.bottom>60&&[...g.querySelectorAll('path')].some(p=>p._d!==undefined)}).length"))
    print('errores',L);b.close()
