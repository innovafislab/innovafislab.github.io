# zoomt.py: gestos del zoom en calibre y multímetro
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8791/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);L=[]
    def nueva(W,H,**k):
        cx=b.new_context(viewport={'width':W,'height':H},**k);cx.route('**/*gc.zgo.at*',lambda r:r.abort());pg=cx.new_page();pg.on('pageerror',lambda e:L.append(str(e)));return pg
    PT="(id,x,y)=>{const s=document.getElementById(id),g=s.querySelector(':scope>g'),p=s.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(g.getScreenCTM().inverse());return [q.x,q.y]}"
    def dib(pg,i,x,y):return pg.evaluate("([i,x,y])=>(%s)(i,x,y)"%PT,[i,x,y])
    Z=lambda pg,i:pg.evaluate("i=>{const g=document.querySelector('#'+i+'>g'),t=g.getAttribute('transform');return t?+t.slice(7).split(' ')[0]:1}",i)
    for f,i in(('calibre.html','cal'),('multimetro.html','mm')):
        print('=====',f);pg=nueva(1280,590);pg.goto(B+f,wait_until='load');pg.wait_for_timeout(900);r=pg.locator('#'+i).bounding_box();print('caja',{k:round(v) for k,v in r.items()})
        x,y=r['x']+r['width']*.33,r['y']+r['height']*.30;pg.mouse.move(x,y);a=dib(pg,i,x,y)
        for n in range(5):pg.mouse.wheel(0,-120);pg.wait_for_timeout(30)
        pg.wait_for_timeout(600);c=dib(pg,i,x,y);print('rueda: zoom %.2f'%Z(pg,i),'el punto se mueve',[round(c[k]-a[k],3) for k in(0,1)],'página en',pg.evaluate('scrollY'),'botón',pg.locator('.zini').is_visible())
        pg.screenshot(path='/tmp/zo_%s_1.png'%i)
        r2=pg.locator('#'+i).bounding_box();print('el dibujo no cambia de tamaño',r==r2)
        # mover el fondo
        q=pg.evaluate("i=>{const s=document.getElementById(i),r=s.getBoundingClientRect();for(let y=r.top+20;y<Math.min(innerHeight,r.bottom)-20;y+=17)for(let x=r.left+130;x<r.right-60;x+=23){const e=document.elementFromPoint(x,y);if(e&&s.contains(e)&&!e.closest('.corr,[data-drag],[data-pos],[data-jumper],[data-switch],[data-vbtn],[data-vknob],#knob,#holdBtn'))return [x,y]}}",i)
        a=dib(pg,i,*q);pg.mouse.move(*q);pg.mouse.down();pg.mouse.move(q[0]+60,q[1]+25,steps=6);c=dib(pg,i,q[0]+60,q[1]+25);pg.mouse.up();print('arrastrar el fondo: lo cogido sigue bajo el ratón',[round(c[k]-a[k],2) for k in(0,1)])
        pg.locator('.zini').click();pg.wait_for_timeout(700);print('vista inicial',Z(pg,i),'botón',pg.locator('.zini').is_visible())
        # hacia fuera, entero: baja la página
        pg.mouse.move(x,y);pg.wait_for_timeout(400);pg.mouse.wheel(0,60);pg.wait_for_timeout(300);print('rueda hacia fuera, entero: página en',pg.evaluate('scrollY'),'zoom',Z(pg,i));pg.evaluate('scrollTo(0,0)');pg.wait_for_timeout(200)
        pg.mouse.dblclick(x,y);pg.wait_for_timeout(700);z=Z(pg,i);pg.screenshot(path='/tmp/zo_%s_2.png'%i);pg.mouse.dblclick(x,y);pg.wait_for_timeout(700);print('doble clic %.2f y otro %.2f'%(z,Z(pg,i)))
    # el multímetro, acercado: los mandos siguen funcionando
    pg.goto(B+'multimetro.html',wait_until='load');pg.wait_for_timeout(800)
    def pan(u,v):return pg.evaluate("([u,v])=>{const s=document.getElementById('mm'),g=s.querySelector(':scope>g'),p=s.createSVGPoint();p.x=u;p.y=v;const q=p.matrixTransform(g.getScreenCTM());return [q.x,q.y]}",[u,v])
    k=pan(1031,360);pg.mouse.move(*k)
    for n in range(4):pg.mouse.wheel(0,-120);pg.wait_for_timeout(30)
    pg.wait_for_timeout(600);print('===== rueda sobre el dial: zoom %.2f'%Z(pg,'mm'),'dial',pg.evaluate("document.getElementById('knob').getAttribute('aria-valuenow')"))
    q=pan(1031,300);s=pan(1100,330);pg.mouse.move(*q);pg.mouse.down();pg.mouse.move(*s,steps=8);pg.mouse.up();pg.wait_for_timeout(500);print('dial arrastrado',pg.evaluate("document.getElementById('knob').getAttribute('aria-valuetext')"));pg.screenshot(path='/tmp/zo_mm_3.png')
    v=pan(105,174);pg.locator('.zini').click();pg.wait_for_timeout(600)
    print('ERRORES',L);b.close()
