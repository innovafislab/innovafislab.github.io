#!/usr/bin/env python3
"""Página de los profesores: documentos útiles, y ficha y fotos de cada práctica, en el equipo de Teams del grupo.

Desde el 26 de diciembre de 2026 la página no está en la web, que es pública: es la página «Profesores» del sitio de SharePoint del equipo,
y solo la abre quien tiene permiso con su cuenta de la URJC. profesores.html, en la web, solo lleva a ella: pone «Abriendo Profesores…» y pasa sola; el texto y el botón «Entrar» salen únicamente si a los ocho segundos sigue ahí.
Todo se hace desde la página: ningún botón acaba en la vista de carpetas de SharePoint (salvo en el móvil, donde no se puede arrastrar).
Los enlaces a las páginas llevan «?env=WebView», el modo ligero de SharePoint: carga la mitad de programas y se ve igual. Sin eso, o con «?env=Embedded», tarda más.

  · Arriba del todo, en todas las páginas, «Volver a la web» y el índice de los laboratorios.
  · Debajo, en una sola fila y en este orden: las fichas de laboratorio por curso, los horarios de laboratorio, la guía de los polímetros, lo que se vaya añadiendo,
    «Arrastra aquí un documento» y «Añade un enlace». Es la biblioteca «Documentos y enlaces» del sitio, aparte de los archivos del equipo. Un documento se añade arrastrándolo a esa fila; un enlace, en una
    ventanita con el enlace y el nombre. El lápiz de un enlace lo cambia (así se pone el horario del curso siguiente). Si el nombre acaba con algo entre paréntesis, sale debajo, en pequeño. Para quitar algo: botón derecho, «Eliminar».
  · Después, los laboratorios, cada uno bajo una franja azul con su nombre y el número de prácticas (la fila de arriba lleva otra gris, «Información»).
    El índice funciona como unas pestañas: «Todos» es la página entera, y cada laboratorio tiene además la suya
    (SitePages/Laboratorios). Cada práctica es una tarjeta: el nombre, hasta tres miniaturas y los botones. Es también su carpeta: una foto que se
    suelta encima entra en ella. Al pulsar una miniatura se abre visor.html, en la web del grupo y en otra pestaña, con todas las fotos y los vídeos de la práctica:
    se amplía con la rueda, se mueve arrastrando, tiene flechas y miniaturas, y su ✕ (o Escape) cierra la pestaña y deja la página donde estaba. Si hay más de tres fotos, el «+3» lo abre por la cuarta. En la página de fotos de cada práctica
    se abre igual, pero de una en una: allí cada foto es un archivo suelto y SharePoint no dice cuáles son las demás. (Encargo del 30 dic 2026: ampliar con la rueda, mover con la mano y una cruz arriba para cerrar.)
    El visor no lleva ninguna foto ni lista: se le dice en la dirección cuáles pedir, y las pide a SharePoint con la cuenta de quien mira. Tiene que estar en la web porque SharePoint no admite programas en sus páginas; hecho solo con
    sus «tarjetas» se probó el mismo día, y ni se podía mover con la mano ni poner una ✕. En el móvil no cambia: allí ya se veían grandes y se amplían con los dedos.
    Un vídeo del montaje va con las fotos, en la misma carpeta (encargo del 1 ene 2027): su miniatura lleva la señal de reproducir y se ve en el mismo visor, también desde el móvil. Valen mp4, m4v, mov y webm;
    en IFLFotos, el número de un vídeo lleva una «v» delante, y así se sabe cuál es cada cosa. Si el navegador no entiende el vídeo, el visor ofrece descargarlo.
  · En el móvil hay otra entrada, SitePages/Movil/Inicio.aspx, y profesores.html elige según el tamaño de la pantalla: los documentos y un menú con los once laboratorios, todo en una
    pantalla sin moverla. Cada laboratorio es una página (SitePages/Movil/<número de su carpeta>.aspx) con las prácticas en tarjetas bajas: una foto, el nombre y los mismos tres botones.
    Las fotos de cada práctica tienen su propia página (SitePages/Movil/F<número de su carpeta>.aspx), con el aspecto de una ventana: arriba, siempre a la vista, el nombre y una cruz;
    debajo, las fotos, que se van bajando con el dedo. La cruz y la flecha del móvil devuelven a la lista del laboratorio. (Al principio se abrían en una ventanita encima de la lista, y no
    había manera de salir de ella: SharePoint solo la cierra si se toca fuera, y la flecha saltaba al menú.) Para subir algo se abre la carpeta en SharePoint, porque en el móvil no se puede arrastrar.
  · «Ficha» abre el documento para leerlo (abierto para editar, Word guarda una versión nueva aunque no se toque nada), o una lista si hay varios
    (columna IFLDocs, puesta a mano en el equipo).
  · «Fotos» y «Otros» llevan cada uno a su página, y arriba pone qué va en ella y qué va en la otra. (Al principio era la misma para los dos, y confundía: se entraba
    en «Fotos» y lo primero era «Arrastra aquí un documento».) «Fotos» es solo para las fotos y los vídeos del montaje, que son lo que sale en las miniaturas: SitePages/Practicas/<número de su carpeta>.aspx.
  · «Otros» es el cajón de lo que no es ficha ni foto: el manual de un aparato, una referencia, un enlace a un vídeo… No se pregunta de qué tipo es: se ve por el icono y el nombre.
    Vacío, lleva a añadirlo a su página (SitePages/Otros/<el mismo número>.aspx), con la misma fila que la de arriba («Arrastra aquí un documento», «Añade un enlace»). Con algo
    dentro, dice cuántos hay y abre la lista, que acaba en «Añadir o quitar». Es otra biblioteca, «Otros documentos», con una carpeta por práctica. Un documento soltado encima de una tarjeta cae entre las fotos y pasa solo a «Otros».
  · Una foto nueva sale como «+1» en su tarjeta y se ve ya en su página. En el mosaico entra sola en cinco minutos como mucho, igual que el número de «Otros»:
    los pone la tarea «Miniaturas de la página Profesores» de Power Automate, en la cuenta del propietario del equipo (miniaturas.json es una copia de cómo está hecha), que es
    también la que pasa a «Otros» un documento soltado en una tarjeta. Si se parase, las tarjetas dejarían de cambiar y todo lo demás seguiría igual: se ponen al día volviendo
    a ejecutar el guion.
  · Las fichas de la web son una copia aparte y no cambian solas. La tarea «Avisar de cambios en las fichas» de Power Automate mira cada hora la carpeta compartida
    de las fichas y escribe al coordinador si alguien cambia, añade, mueve o borra alguna: cuál, quién y cuándo, con un enlace para verla y otro a sus versiones
    anteriores (avisos.json es una copia de cómo está hecha; lo que ya ha avisado lo apunta en la lista oculta «Avisos de las fichas»). Pasarla a la web lo decide él.
  · Las prácticas con el montaje de otra asignatura tienen su propia carpeta, que se estrena con una copia de aquellas fotos.

El guion se ejecuta si en laboratorios.html se añade una práctica o se le cambia el nombre:

  python3 profesores/gen.py RUTA_DE_LA_WEB > profesores/guion.js

y ejecutar guion.js (sp.js con los datos dentro) en una pestaña del equipo abierta por su propietario. Se puede repetir: no borra nada y no duplica nada.
Un cambio de diseño se prueba antes con el modo de ensayo, que lo monta en una página aparte (ver el principio de sp.js).
El programa se para con un aviso si falta decir en qué carpeta están la ficha o las fotos de una práctica (FICHAS, FICHA y FOTOS).
"""
import re, sys, os, html, json
from urllib.parse import quote

WEB = sys.argv[1]
J = 'https://urjc-my.sharepoint.com/personal/javier_used_urjc_es/Documents/Fichas Laboratorio'
url = lambda b, s='': quote(b + ('/' + s if s else ''), safe=':/()')
F1, F2, CU, ME = '1 Curso/1-Física', '1 Curso/2-Ampliación de Física', '2 Curso/Cuantica', '2 Curso/Meteo'
FL, F3, EM, CI = '2 Curso/Fluidos', '3 Curso/Acústica y Fluidos', '2 Curso/FEM (ITI) y EMO', '2 Curso/FEM (IE) antigua FAIE'
# Carpeta de fichas de cada asignatura (None: todavía no tiene, y el botón abre la carpeta general)
FICHAS = {'fisica': F1, 'ampliacion': F2, 'cuantica': CU, 'fluidos': FL, 'meteo': ME, 'electromagnetismo': EM, 'circuitos': CI,
          'fai': '2 Curso/FAI (IMec)', 'faioi': '2 Curso/FAI (IOI)', 'mecanica': '2 Curso/Mecánica Clásica', 'termo': None}
# Prácticas con carpeta propia dentro de la de su asignatura
FICHA = {('fisica', 'Péndulo simple'): F1 + '/Péndulo simple', ('fisica', 'Caída libre'): F1 + '/Caída Libre',
         ('ampliacion', 'Resistencia interna'): F2 + '/Resistencia interna y f.e.m',
         ('ampliacion', 'Condensador de placas paralelas'): F2 + '/Capacidad Condensador',
         ('ampliacion', 'Campo magnético'): F2 + '/Campo magnético',
         ('ampliacion', 'Carga específica del electrón'): F2 + '/Carga Especifica Electron',
         ('meteo', 'Calor latente y calor específico'): ME + '/Nuevas/calor_latente', ('meteo', 'Efecto invernadero'): ME + '/Nuevas/Invernadero',
         ('meteo', 'Coeficiente adiabático de los gases'): ME + '/Nuevas/Coef_adiabatico', ('meteo', 'Irradiación solar'): ME + '/Nuevas/Irradiación_Solar',
         ('meteo', 'Curvas IDF'): ME + '/Nuevas/Curvas_IDF', ('meteo', 'Convección térmica'): ME + '/Nuevas/conveccion_termica',
         ('meteo', 'Observación con Earth y perfil vertical de temperatura'): ME + '/Nuevas/Observacion_earth'}
for p in ('Superficie de líquidos en rotación', 'Vaciado de un depósito', 'Densidad por el principio de Arquímedes', 'Modos normales de vibración',
          'Vibración de cuerdas', 'Ondas sonoras acopladas'): FICHA['fluidos', p] = F3   # fichas nuevas de 2026

BL = {'fisica': 'Física', 'ampliacion': 'Ampliación de Física', 'cuantica': 'Física Cuántica', 'fluidos': 'Acústica y Fluidos', 'meteo': 'Meteorología y Clima',
      'electromagnetismo': 'Electromagnetismo', 'circuitos': 'Circuitos Eléctricos', 'fai': 'Física Aplicada a la Ingeniería (IMec)',
      'faioi': 'Física Aplicada a la Ingeniería (IOI)', 'mecanica': 'Mecánica Clásica', 'termo': 'Termodinámica y Física Estadística'}
MX, IO, TE = 'Física/Rueda de Maxwell', BL['faioi'] + '/', BL['termo'] + '/'
# Prácticas cuyo montaje es el de otra asignatura (su carpeta se estrena con una copia de esas fotos), o cuya carpeta no se llama igual que la práctica (en SharePoint no valen los dos puntos)
FOTOS = {('cuantica', 'Experimento de Franck-Hertz: mercurio'): BL['cuantica'] + '/Experimento de Franck-Hertz', ('cuantica', 'Experimento de Franck-Hertz: neón'): BL['cuantica'] + '/Experimento de Franck-Hertz',
         ('cuantica', 'Ley de Stefan-Boltzmann'): TE + 'Ley de Stefan-Boltzmann', ('fluidos', 'Modos normales de vibración'): BL['fai'] + '/Modos normales de una cuerda tensa',
         ('ampliacion', 'Resistencia interna'): BL['ampliacion'] + '/Resistencia interna de una pila', # se llamaba así hasta el 30 dic 2026: la carpeta conserva aquel nombre
         ('meteo', 'Calor latente y calor específico'): TE + 'Calor latente y calor específico', ('meteo', 'Coeficiente adiabático de los gases'): TE + 'Coeficiente adiabático de los gases',
         ('electromagnetismo', 'Campo magnético de una bobina'): 'Ampliación de Física/Campo magnético', ('electromagnetismo', 'Inducción electromagnética'): 'Ampliación de Física/Inducción electromagnética',
         ('circuitos', 'Ley de Ohm y asociaciones de resistencias'): 'Ampliación de Física/Ley de Ohm', ('circuitos', 'Dinámica de circuitos RC'): 'Electromagnetismo/Dinámica de circuitos RC',
         ('fai', 'Péndulo simple'): 'Física/Péndulo simple', ('fai', 'Ley de Hooke: constante del muelle y periodo'): 'Física/Ley de Hooke',
         ('fai', 'Péndulo de Pohl I: oscilaciones amortiguadas'): BL['fai'] + '/Péndulo de Pohl', ('fai', 'Circuito RLC: oscilaciones amortiguadas y resistencia crítica'): BL['fai'] + '/Circuito RLC',
         ('fai', 'Péndulos acoplados: modos normales y batidos'): BL['fai'] + '/Péndulos acoplados',
         ('faioi', 'Momento de inercia y conservación de la energía mecánica'): IO + 'Momento de inercia y conservación de la energía mecánica I y II', # en la web eran dos tarjetas hasta el 28 dic 2026: la carpeta conserva aquel nombre
         ('mecanica', 'Momento y momento angular'): IO + 'Momento y momento angular', ('mecanica', 'Momento de inercia. Teorema de Steiner'): IO + 'Momento de inercia. Teorema de Steiner',
         ('mecanica', 'Oscilaciones forzadas'): BL['fai'] + '/Péndulo de Pohl', ('mecanica', 'Vibración de cuerdas'): 'Acústica y Fluidos/Vibración de cuerdas',
         ('mecanica', 'Conservación de la energía mecánica'): MX, ('mecanica', 'El giróscopo'): IO + 'El giróscopo'}

s = open(os.path.join(WEB, 'laboratorios.html'), encoding='utf-8').read()
bloques = []
for i, b in re.findall(r'<details class="lab [^"]*" id="([^"]*)"(.*?)</details>', s, re.S):
    if i not in FICHAS: sys.exit(f'FALTA el bloque nuevo «{i}» en gen.py')
    h = re.search(r'<h3>(.*?)</h3>', b, re.S).group(1).strip()
    ps = [re.search(r'<h4[^>]*>(.*?)</h4>', a, re.S).group(1).strip() for a in re.findall(r'<article class="practice"[^>]*>(.*?)</article>', b, re.S)]
    ps = [re.sub(r'<span class="nuevo">.*?</span>', '', p).strip() for p in ps]
    bloques.append((i, h, ps))
usadas = {(i, p) for i, _, ps in bloques for p in ps}
for k in list(FICHA) + list(FOTOS):
    if k not in usadas: sys.exit(f'SOBRA o ha cambiado de nombre: {k}')


# varias prácticas seguidas con la misma ficha y las mismas fotos van en una sola tarjeta: «Experimento de Franck-Hertz: mercurio y neón»
def junta(ps):
    out = []
    for p, f, c in ps:
        q = out[-1] if out else None
        r = re.fullmatch(r'(.*?(?: (?=I{1,3}$)|: ))(.+)', p)
        if q and r and q[1] == f and q[2] == c and q[3] == r.group(1): q[4].append(r.group(2)); continue
        out.append([p, f, c, r.group(1) if r else p, [r.group(2)] if r else []])
    return [[b + (', '.join(n[:-1]) + ' y ' if len(n) > 1 else '') + (n[-1] if n else ''), f, c] for _, f, c, b, n in out]
D = []
for i, h, ps in bloques:
    L = []
    for p in ps:
        n = html.unescape(re.sub('<[^>]+>', '', p)); c = html.unescape(re.sub('<[^>]+>', '', FOTOS.get((i, p), BL[i] + '/' + p)))
        L.append((n, url(J, FICHA.get((i, p), FICHAS[i]) or ''), c))
    # [práctica, dirección de su ficha, su carpeta, carpeta de otra asignatura con el mismo montaje o '']
    ps = [[n, f, c.split('/')[1], ''] if c.startswith(BL[i] + '/') else [n, f, n.split(':')[0].strip(), c] for n, f, c in junta(L)]
    for x in ps:
        if re.search(r'["*:<>?\\|/]', x[2]): sys.exit(f'nombre no válido en SharePoint: {x[2]}')
    if len({x[2] for x in ps}) < len(ps): sys.exit(f'dos prácticas de «{BL[i]}» con la misma carpeta')
    D.append([BL[i], ps, len(L)])
print(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sp.js'), encoding='utf-8').read().replace('/*DATOS*/[]', json.dumps(D, ensure_ascii=False)))
