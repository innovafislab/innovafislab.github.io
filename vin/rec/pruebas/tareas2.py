# tareas2.py: cables y mandos con la vista acercada
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8791/multimetro.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':1536,'height':730}).new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)));pg.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg.goto(U,wait_until='load');pg.wait_for_timeout(700)
    PAD=pg.evaluate("()=>{const t=[...document.scripts].map(s=>s.textContent).find(t=>t.includes('var PADS'));const m=t.match(/var PADS = (\\{[\\s\\S]*?\\n  \\});/);return Function('return '+m[1])()}")
    J={'A':(900,584),'mA':(985,584),'COM':(1070,584),'V':(1155,584)}
    S=lambda x,y:pg.evaluate("([x,y])=>{const s=document.getElementById('mm'),g=s.querySelector(':scope>g'),q=s.createSVGPoint();q.x=x;q.y=y;const r=q.matrixTransform(g.getScreenCTM());return [r.x,r.y]}",[x,y])
    L=lambda:pg.evaluate("JSON.parse(JSON.stringify(__mm.leads()))")
    Z=lambda:pg.evaluate("()=>{const t=document.querySelector('#mm>g').getAttribute('transform');return t?+t.slice(7).split(' ')[0]:1}")
    def arr(k,w,x,y,n=8):
        l=L()[k][w];d=20 if w=='plug' else -6;a=S(l['x'],l['y']+d);c=S(x,y+d);q=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);const t=e&&e.closest('[data-drag]');return t?t.dataset.drag:(e?e.tagName+'.'+e.className:'fuera')}",a);pg.mouse.move(*a);pg.mouse.down()
        for i in range(1,n+1):pg.mouse.move(a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n)
        pg.mouse.up();pg.wait_for_timeout(50);o=L()[k][w];return '%s (cogido: %s)'%(o.get('jack' if w=='plug' else 'pad'),q)
    def clic(q):
        r=pg.evaluate("q=>{const e=document.querySelector(q).getBoundingClientRect(),x=e.x+e.width/2,y=e.y+e.height/2,h=document.elementFromPoint(x,y);return[x,y,h?(h.closest(q)?'sí':h.tagName+'.'+(h.className.baseVal||h.className)):'fuera']}",q);pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(60);return r[2]
    pon=lambda k,i:arr(k,'probe',PAD[i]['x'],PAD[i]['y']);cl=lambda k,i:arr(k,'plug',*J[i]);v=lambda:pg.evaluate("document.getElementById('statusTx').textContent.slice(0,120)")
    def acerca(x,y,n):
        x,y=S(x,y);pg.mouse.move(x,y)
        for k in range(n):pg.mouse.wheel(0,-120);pg.wait_for_timeout(30)
        pg.wait_for_timeout(600)
    pg.evaluate("__mm.dial('Vdc','20')");print(cl('black','COM'),cl('red','V'),pon('black','G'),pon('red','A1'));pg.wait_for_timeout(200);print(v())
    acerca(380,190,2);print('zoom %.2f'%Z());print('punta roja a C →',pon('red','C'),'|',v());pg.screenshot(path='/tmp/ta1.png');print('y a B →',pon('red','B'),'|',v())
    print('S1',clic('[data-jumper=J1]'),pg.evaluate("__mm.st.J1"),'zoom %.2f'%Z())
    print('vista inicial',clic('.zini'));pg.wait_for_timeout(700);print('zoom',Z())
    acerca(140,190,4);print('zoom %.2f'%Z());v0=pg.evaluate("__mm.st.vdc");print('botón',clic('[data-vbtn="dc:1"]'));v1=pg.evaluate("__mm.st.vdc");k=pg.evaluate("()=>{const e=document.querySelector('[data-vknob=dc]').getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]}")
    pg.mouse.move(*k);pg.mouse.down();pg.mouse.move(k[0],k[1]-60,steps=5);pg.mouse.up();v2=pg.evaluate("__mm.st.vdc");z0=Z();pg.mouse.move(*k);pg.mouse.wheel(0,-120);pg.wait_for_timeout(400);v3=pg.evaluate("__mm.st.vdc");print('tensión',v0,'→ botón +',v1,'→ mando arrastrado',v2,'→ rueda encima (no debe cambiar)',v3,'zoom %.2f → %.2f'%(z0,Z()));pg.screenshot(path='/tmp/ta2.png')
    # doble clic en el multímetro, en el fondo del tablero y sobre un botón
    clic('.zini');pg.wait_for_timeout(700)
    for n,q in(('carcasa del multímetro',(1200,250)),('circuito de continua',(480,190)),('circuito de alterna',(480,420)),('componentes',(440,620))):
        x,y=S(*q);pg.mouse.dblclick(x,y);pg.wait_for_timeout(700);z=Z();pg.screenshot(path='/tmp/ta_%s.png'%n.split()[-1]);x,y=pg.evaluate("()=>{const s=document.getElementById('mm'),r=s.getBoundingClientRect();for(let y=r.top+60;y<r.bottom-10;y+=9)for(let x=r.left+130;x<r.right-10;x+=11){const e=document.elementFromPoint(x,y);if(e&&s.contains(e)&&!e.closest('[data-drag],[data-pos],[data-jumper],[data-switch],[data-vbtn],[data-vknob],#knob,#holdBtn'))return [x,y]}}");pg.mouse.dblclick(x,y);pg.wait_for_timeout(700);print('doble clic en',n,'%.2f'%z,'y otro','%.2f'%Z())
    x,y=S(1031,360);pg.mouse.dblclick(x,y);pg.wait_for_timeout(500);print('doble clic en la rueda: zoom',Z())
    print('errores',E);b.close()
