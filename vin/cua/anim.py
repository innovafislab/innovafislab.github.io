import sys
from playwright.sync_api import sync_playwright
from PIL import Image
url=sys.argv[1];W,H=int(sys.argv[2]),int(sys.argv[3]);T=[int(x) for x in sys.argv[4].split(',')];y=int(sys.argv[5]) if len(sys.argv)>5 else 0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':W,'height':H});L=[]
    pg.on('pageerror',lambda e:L.append(str(e)));pg.route('**/*gc.zgo.at*',lambda r:r.abort())
    # reloj a mano: cada cuadro de la animación, cuando se le diga
    pg.clock.install();pg.goto(url,wait_until='load');im=[];t=0
    if y:pg.clock.run_for(3000);pg.evaluate('window.scrollTo(0,%d)'%y);pg.wait_for_timeout(200)
    for k in T:
        pg.clock.run_for(k-t);t=k;pg.wait_for_timeout(60);pg.screenshot(path='/tmp/an.png');im.append(Image.open('/tmp/an.png').convert('RGB').copy())
    b.close();print(L)
n=len(im);c=2;w,h=im[0].size;k=.62;o=Image.new('RGB',(int(w*k)*c+10,(int(h*k)+10)*((n+1)//c)),'white')
for i,a in enumerate(im):o.paste(a.resize((int(w*k),int(h*k))),((i%c)*(int(w*k)+10),(i//c)*(int(h*k)+10)))
o.save('/tmp/anim.png');print(o.size)
