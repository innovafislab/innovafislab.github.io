from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8791/calibre.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for W,H,dk in((1280,590,0),(1920,956,1)):
        cx=b.new_context(viewport={'width':W,'height':H},color_scheme='dark' if dk else 'light');pg=cx.new_page();pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        pg.goto(U,wait_until='load');pg.wait_for_timeout(600)
        if dk:pg.evaluate("document.documentElement.classList.add('dk')")
        Z=lambda:pg.evaluate("()=>{const t=document.querySelector('#cal>g').getAttribute('transform');return t?+t.slice(7).split(' ')[0]:1}")
        k=lambda:pg.evaluate("()=>{const g=document.querySelector('#cal .corr').parentNode.getScreenCTM();return g.a}")
        c=pg.evaluate("()=>{const r=document.querySelector('#cal .corr').getBoundingClientRect();return[r.x,r.y,r.width,r.height]}")
        v=lambda:float(pg.evaluate("document.getElementById('slide').value"))
        x,y=c[0]+c[2]*.6,c[1]+c[3]*.25;print(W,H,'elemento',pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e.closest('.corr')?'corredera':e.tagName}",[x,y]),'px por mm %.2f'%k())
        for nz in(0,4):
            pg.mouse.move(x,y)
            for n in range(nz):pg.mouse.wheel(0,-120);pg.wait_for_timeout(30)
            pg.wait_for_timeout(600);v0=v();kk=k();pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+70,y,steps=6);pg.mouse.up();v1=v();print('zoom %.2f: 70 px son %.2f mm; la corredera se mueve %.2f'%(Z(),70/kk,v1-v0));pg.mouse.move(x+70,y);pg.mouse.down();pg.mouse.move(x,y,steps=6);pg.mouse.up()
        pg.screenshot(path='/tmp/cz_%d.png'%W)
        # con el botón derecho se mueve aunque se pulse la corredera
        t0=pg.evaluate("document.querySelector('#cal>g').getAttribute('transform')");v0=v();pg.mouse.move(x,y);pg.mouse.down(button='right');pg.mouse.move(x+40,y+20,steps=4);pg.mouse.up(button='right');print('botón derecho:',t0,'→',pg.evaluate("document.querySelector('#cal>g').getAttribute('transform')"),'medida igual',v0==v())
        # cambio de tamaño de la ventana
        pg.set_viewport_size({'width':1000,'height':700});pg.wait_for_timeout(300);r=pg.evaluate("()=>{const s=document.getElementById('cal'),r=s.getBoundingClientRect(),g=s.querySelector(':scope>g').getScreenCTM(),v=s.viewBox.baseVal;return [g.a*v.x+g.e-r.left,g.d*v.y+g.f-r.top,r.right-(g.a*(v.x+v.width)+g.e),r.bottom-(g.d*(v.y+v.height)+g.f)]}");print('al cambiar la ventana, sin huecos (todo ≤ 0):',[round(q,1) for q in r],'zoom %.2f'%Z())
        cx.close()
    print('errores',E);b.close()
