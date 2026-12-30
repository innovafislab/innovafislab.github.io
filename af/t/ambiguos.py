#!/usr/bin/env python3
"""ambiguos.py textos.json [principio de página…]: los textos de «Mostrar ayuda» que nombran una pieza sin decir cuál («la hoja», y no «la hoja de zinc»).
Lo pidió el profesor el 30 dic 2026, de Efecto Hall: «se mide I, la corriente que recorre la hoja. ¿Qué hoja?». Cada texto se lee solo, al pasar el ratón, sin haber leído los demás.
Los textos se sacan antes con   OUT=textos.json node af/tfe-banco/textos.js app-emo-hall app-…   (con las páginas en http://localhost:8790).
No todos los que salen están mal: «el péndulo», en Péndulo simple, no tiene pérdida. Hay que leerlos."""
import json,re,sys
PIEZA='hoja|placa|muestra|lámina|barra|varilla|pieza|bola|esfera|disco|hilo|cilindro|cristal|célula|pesa|masa|carro|bloque|muelle|aro|anillo|bobina|espira|imán|rejilla|película|abertura|red|rendija|frasco|botella|matraz|vaso|recipiente|depósito|cuerpo|objeto|aparato|conductor|sonda|electrodo|cuerda|cinta|líquido|gas|resistencia|condensador|filtro|soporte|eje|rueda|volante|figura|lente|prisma|borde|lado|extremo|péndulo|polea|brazo|oscilador|lámpara|motor|tubo|émbolo|perla|filamento|diodo|transistor|carga|contacto|núcleo|solenoide|puerta|sensor|serie'
# el nombre suelto: detrás no viene nada que diga cuál es
SUELTO=re.compile(r'\b(la|el|del|al|esa|ese|las|los) ('+PIEZA+r')(s|es)?\b(?=(?: (?:y|o|que|se|es|está|están|son|no|con|al|a|en|por|para|gira|sube|baja|da|mide|tiene|va|queda|hace|pasa|llega|sale|cambia|crece|cae|oscila|lo|la|le|ya|solo|sin|cuando|mientras|desde|hasta|frente|puede|debe)\b|[.,;:)]|$))',re.I)
llano=lambda s:re.sub(r'<[^>]+>','',s)
D=json.load(open(sys.argv[1],encoding='utf8'));vis=set();n=0
for p in D:
    if len(sys.argv)>2 and not p.startswith(tuple(sys.argv[2:])):continue
    o=[]
    for q in D[p]['es']:
        t,d=llano(q['t']),llano(q['d'])
        if (t,d) in vis:continue
        vis.add((t,d));r=[]
        for m in SUELTO.finditer(d):
            h=m.group(2).lower()
            if h in r or h in t.lower() or re.search(r'\b'+h+r'(?:s|es)? (de|del|fij|móv|pr|sec|int|ext|sup|inf|met|sol|Hall)',d[:m.start()],re.I):continue
            r.append(h)
        if r:o.append('%s (%s): %s'%(t,', '.join(r),d))
    if o:print('##',p);print('\n'.join(o));n+=len(o)
print(n,'por leer')
