# zoomd.py: el zoom con los dedos (toques de verdad, por CDP) y las vistas de móvil
import sys
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8791/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);L=[]
    for W,H in((360,655),(752,280)):
        for f,i in(('calibre.html','cal'),('multimetro.html','mm')):
            cx=b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True,device_scale_factor=2);cx.route('**/*gc.zgo.at*',lambda r:r.abort());pg=cx.new_page();pg.on('pageerror',lambda e:L.append(str(e)));pg.goto(B+f,wait_until='load');pg.wait_for_timeout(700)
            c=cx.new_cdp_session(pg)
            def T(tipo,*P):c.send('Input.dispatchTouchEvent',{'type':tipo,'touchPoints':[{'x':x,'y':y,'id':n} for n,(x,y) in enumerate(P)]});pg.wait_for_timeout(18)
            Z=lambda:pg.evaluate("i=>{const t=document.querySelector('#'+i+'>g').getAttribute('transform');return t?+t.slice(7).split(' ')[0]:1}",i)
            dib=lambda x,y:pg.evaluate("([i,x,y])=>{const s=document.getElementById(i),g=s.querySelector(':scope>g'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(g.getScreenCTM().inverse());return [q.x,q.y]}",[i,x,y])
            pan=lambda x,y:pg.evaluate("([i,x,y])=>{const s=document.getElementById(i),g=s.querySelector(':scope>g'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(g.getScreenCTM());return [q.x,q.y]}",[i,x,y])
            pg.evaluate("i=>document.getElementById(i).scrollIntoView({block:'center'})",i);pg.wait_for_timeout(300);r=pg.locator('#'+i).bounding_box();print('=====',f,W,H,{k:round(v) for k,v in r.items()},'página',pg.evaluate('scrollY'),'ancho de más',pg.evaluate('document.documentElement.scrollWidth-innerWidth'));pg.screenshot(path='/tmp/zd_%s_%d_0.png'%(i,W))
            mx,my=r['x']+r['width']*.5,max(r['y'],0)+min(r['height'],H)*.5
            # pellizco
            a=dib(mx,my);T('touchStart',(mx-20,my-8));T('touchStart',(mx-20,my-8),(mx+20,my+8))
            for n in range(1,9):T('touchMove',(mx-20-6*n,my-8-2*n),(mx+20+6*n,my+8+2*n))
            z=dib(mx,my);T('touchEnd');pg.wait_for_timeout(200);print('pellizco: zoom %.2f'%Z(),'centro movido',[round(z[k]-a[k],2) for k in(0,1)],'escala de la página',pg.evaluate('visualViewport.scale'),'página',pg.evaluate('scrollY'));pg.screenshot(path='/tmp/zd_%s_%d_1.png'%(i,W))
            # un dedo mueve
            q=pg.evaluate("i=>{const s=document.getElementById(i),r=s.getBoundingClientRect();for(let y=Math.max(0,r.top)+50;y<Math.min(innerHeight,r.bottom)-20;y+=11)for(let x=r.left+60;x<r.right-60;x+=13){const e=document.elementFromPoint(x,y);if(e&&s.contains(e)&&!e.closest('.corr,[data-drag],[data-pos],[data-jumper],[data-switch],[data-vbtn],[data-vknob],#knob,#holdBtn'))return [x,y]}}",i)
            if q:
                a=dib(*q);T('touchStart',tuple(q))
                for n in range(1,7):T('touchMove',(q[0]-5*n,q[1]-3*n))
                z=dib(q[0]-30,q[1]-18);T('touchEnd');print('un dedo mueve, lo cogido se separa',[round(z[k]-a[k],2) for k in(0,1)],'página',pg.evaluate('scrollY'))
            pg.locator('.zini').tap();pg.wait_for_timeout(700);print('vista inicial',Z(),'visible',pg.locator('.zini').is_visible())
            # entero, un dedo en el fondo baja la página
            y0=pg.evaluate('scrollY');T('touchStart',(mx,my+20))
            for n in range(1,10):T('touchMove',(mx,my+20-8*n))
            T('touchEnd');pg.wait_for_timeout(500);print('entero, un dedo: página de',y0,'a',pg.evaluate('scrollY'),'zoom',Z())
            pg.evaluate("i=>document.getElementById(i).scrollIntoView({block:'center'})",i);pg.wait_for_timeout(300)
            # doble toque
            for k in(1,2):
                for n in(1,2):T('touchStart',(mx,my));T('touchEnd');pg.wait_for_timeout(60)
                pg.wait_for_timeout(800);print('doble toque',k,'zoom %.2f'%Z());pg.screenshot(path='/tmp/zd_%s_%d_%d.png'%(i,W,k+1))
            if Z()!=1:pg.locator('.zini').tap();pg.wait_for_timeout(700)
            if i=='mm':
                S="JSON.stringify([...document.querySelectorAll('[data-drag]')].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.drag,Math.round(r.x),Math.round(r.y)]}))"
                s0=pg.evaluate(S);k=pg.evaluate("()=>{const r=document.querySelector('[data-drag=\"red:probe\"]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}")
                e0=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y),d=e&&e.closest('[data-drag]');return d?d.dataset.drag:(e&&e.outerHTML.slice(0,90))}",k);T('touchStart',tuple(k));T('touchMove',(k[0]-12,k[1]-6));T('touchMove',(k[0]-24,k[1]-12));s1=pg.evaluate(S);T('touchStart',(k[0]-24,k[1]-12),(k[0]-90,k[1]-20));T('touchMove',(k[0]-24,k[1]-12),(k[0]-120,k[1]-20));s2=pg.evaluate(S) if 0 else None;T('touchEnd');pg.wait_for_timeout(100)
                if Z()!=1:pg.locator('.zini').tap();pg.wait_for_timeout(700)
                print('cable cogido (%s) y llega otro dedo: se movía'%e0,s0!=s1,', vuelve a su sitio',s0==pg.evaluate(S))
                # toque en un interruptor: cambia al levantar; con dos dedos, no
                J="document.querySelector('[data-jumper]').getAttribute('aria-pressed')||document.querySelector('[data-jumper]').getAttribute('aria-checked')||document.querySelector('[data-jumper]').outerHTML.length"
                k=pg.evaluate("()=>{const r=document.querySelector('[data-jumper]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}");j0=pg.evaluate(J);T('touchStart',tuple(k));T('touchEnd');pg.wait_for_timeout(80);j1=pg.evaluate(J);T('touchStart',tuple(k));T('touchStart',tuple(k),(k[0]+40,k[1]+10));T('touchMove',tuple(k),(k[0]+70,k[1]+20));T('touchEnd');pg.wait_for_timeout(80);j2=pg.evaluate(J);print('interruptor',j0,'→ toque',j1,'→ dos dedos',j2)
            cx.close()
    print('ERRORES',L);b.close()
