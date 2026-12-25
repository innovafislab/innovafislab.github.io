# tareas.py: las nueve tareas del multímetro, arrastrando de verdad
from playwright.sync_api import sync_playwright
import sys
U='http://127.0.0.1:8791/multimetro.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':1536,'height':730}).new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg.goto(U,wait_until='load');pg.wait_for_timeout(700)
    PAD=pg.evaluate("()=>{const t=[...document.scripts].map(s=>s.textContent).find(t=>t.includes('var PADS'));const m=t.match(/var PADS = (\\{[\\s\\S]*?\\n  \\});/);return Function('return '+m[1])()}")
    J={'A':(900,584),'mA':(985,584),'COM':(1070,584),'V':(1155,584)}
    S=lambda x,y:pg.evaluate("([x,y])=>{const s=document.getElementById('mm'),g=s.querySelector(':scope>g'),q=s.createSVGPoint();q.x=x;q.y=y;const r=q.matrixTransform(g.getScreenCTM());return [r.x,r.y]}",[x,y])
    L=lambda:pg.evaluate("JSON.parse(JSON.stringify(__mm.leads()))")
    def arr(k,w,x,y,n=8):
        l=L()[k][w];d=20 if w=='plug' else -6;a=S(l['x'],l['y']+d);c=S(x,y+d);pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,n+1):pg.mouse.move(a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n)
        pg.mouse.up();pg.wait_for_timeout(50);o=L()[k][w];return o.get('jack' if w=='plug' else 'pad')
    def clic(q):r=pg.evaluate("q=>{const e=document.querySelector(q).getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]}",q);pg.mouse.click(*r);pg.wait_for_timeout(60)
    pon=lambda k,i:arr(k,'probe',PAD[i]['x'],PAD[i]['y']);cl=lambda k,i:arr(k,'plug',*J[i])
    def dial(f,r):pg.evaluate("([f,r])=>__mm.dial(f,r)",[f,r]);pg.wait_for_timeout(80)
    def fin(n):pg.wait_for_timeout(150);print(n,pg.evaluate("document.getElementById('statusTx').textContent.slice(0,110)"));pg.wait_for_timeout(2600)
    cl('black','COM');cl('red','V');dial('Vdc','20');pon('black','G');pon('red','A1');fin(1);pon('red','C');fin(2)
    cl('red','A');clic('[data-jumper=J1]');dial('Adc','10A');pon('black','B');pon('red','A1');fin(3)
    clic('[data-jumper=J1]');cl('red','V');dial('Vac','20');pon('red','P');pon('black','N');fin(4);pon('red','S');fin(5)
    cl('red','mA');clic('[data-jumper=J3]');dial('Aac','20m');pon('black','Q');pon('red','P');fin(6)
    cl('red','V');dial('Ohm','200k');pon('red','K1');pon('black','K2');fin(7);dial('F','200n');pon('red','L1');pon('black','L2');fin(8);dial('F','20µ');pon('red','M1');pon('black','M2');fin(9)
    print('hechas',pg.evaluate("document.querySelectorAll('#tasks li.done').length"),'errores',E)
    b.close()
