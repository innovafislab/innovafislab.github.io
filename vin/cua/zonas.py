# zonas.py: recortes de cerca de cada dibujo, a doble tamaño
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
url=sys.argv[1];W=int(sys.argv[2]);sel=sys.argv[3].split('|');out=sys.argv[4];dk='dark' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':W,'height':900},device_scale_factor=2,reduced_motion='reduce',color_scheme='dark' if dk else 'light')
    cx.route('**/*gc.zgo.at*',lambda r:r.abort());pg=cx.new_page();pg.goto(url,wait_until='load');pg.wait_for_timeout(500)
    pg.evaluate("document.querySelectorAll('.sec').forEach(s=>{if(s.classList.contains('cl'))s.querySelector('.ab').click()})");pg.wait_for_timeout(400);im=[]
    for i,s in enumerate(sel):
        e=pg.locator(s).first;e.scroll_into_view_if_needed();r=e.bounding_box();m=10
        pg.screenshot(path='/tmp/z.png',clip={'x':max(0,r['x']-m),'y':max(0,r['y']-m),'width':r['width']+2*m,'height':r['height']+2*m});im.append(Image.open('/tmp/z.png').convert('RGB').copy())
    b.close()
X=0;Y=0;h=0;pos=[];LW=1900
for a in im:
    if X+a.size[0]>LW and X>0:X=0;Y+=h+16;h=0
    pos.append((X,Y));X+=a.size[0]+16;h=max(h,a.size[1])
o=Image.new('RGB',(max(x+a.size[0] for (x,y),a in zip(pos,im)),Y+h),'white')
for q,a in zip(pos,im):o.paste(a,q)
o.save(out);print(o.size)
