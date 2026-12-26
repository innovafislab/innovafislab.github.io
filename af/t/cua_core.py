# cua_core.py página… : pone en una página recién montada los tres arreglos del motor común que el repaso general hizo el 26 dic 2026 en las páginas publicadas y que common/core.js no trae todavía: la pregunta de ↺ por encima del panel, la rueda sobre un recuadro se queda en él, y «Vista inicial» y ↺ devuelven los recuadros a su tamaño. Si la página ya los trae, no hace nada; cuando core.js los tenga, este archivo sobra
import sys
E=[(".dlg{position:fixed;inset:0;background:#0006;display:grid;place-items:center;z-index:20}",".dlg{position:fixed;inset:0;background:#0006;display:grid;place-items:center;z-index:70}"),
("// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo\n","// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo. La rueda sobre un recuadro se queda en él: no mueve la escena de detrás\n"),
("for(const k of['pointerdown','dblclick'])el.addEventListener(k,e=>e.stopPropagation());const p=Object.assign({el},o);PINS.push(p);return p}\n","for(const k of['pointerdown','dblclick'])el.addEventListener(k,e=>e.stopPropagation());el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation()},{passive:false});const p=Object.assign({el},o);PINS.push(p);return p}\n// «Vista inicial» y ↺ devuelven también los recuadros a su tamaño: _ini lo pone quien los amplía\nconst pinIni=()=>{for(const p of PINS)for(const e of p.el.querySelectorAll('*'))if(e._ini)e._ini()};\n"),
("Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);ap()};\n","Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);ap()};\n el._ini=()=>{if(fg.classList.contains('gra'))gran();else if(Z.z>1){Z.z=1;ap()}};\n"),
("$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();","$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();pinIni();")]
for f in sys.argv[1:]:
    s=open(f).read();n=f.rsplit('/',1)[-1]
    if 'pinIni' in s:print(n,'ya los trae');continue
    for a,b in E:
        assert s.count(a)==1,(n,s.count(a),a[:90]);s=s.replace(a,b)
    open(f,'w').write(s);print(n,'puestos')
