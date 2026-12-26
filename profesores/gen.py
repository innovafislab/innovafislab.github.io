#!/usr/bin/env python3
"""Página «Profesores» de la web (profesores.html).

Uso:  python3 profesores/gen.py RUTA_DE_LA_WEB

Lee los bloques y las prácticas de laboratorios.html y pone en cada una dos botones, «Fichas» y «Fotos». Solo hay enlaces: ninguna foto y ningún
documento. Son direcciones normales de carpeta, sin enlaces para compartir: cada carpeta se abre solo a quien ya tiene permiso en ella.

  Fichas  carpeta «Fichas Laboratorio» del OneDrive de Javier Used (la subcarpeta de la práctica o, si no tiene, la de su asignatura)
  Fotos   equipo de Teams del grupo, canal General, carpeta «Fotos de prácticas»: una carpeta por montaje (las prácticas que se repiten en varias
          asignaturas comparten la suya)

Si se añade una práctica a laboratorios.html, hay que darle aquí su carpeta en FICHAS y en FOTOS (el programa avisa si falta) y volver a generar.
"""
import re, sys, os, html
from urllib.parse import quote

WEB = sys.argv[1]
J = 'https://urjc-my.sharepoint.com/personal/javier_used_urjc_es/Documents/Fichas Laboratorio'
S = '/sites/gr_doc.innova-fis-lab/Documentos compartidos'
T = S + '/General/Fotos de prácticas'
url = lambda b, s='': quote(b + ('/' + s if s else ''), safe=':/()')
# «Fotos» es una vista en mosaico de la biblioteca del equipo (Forms/Fotos.aspx), para que se vean las fotos y no una lista de nombres
foto = lambda s='': 'https://urjc.sharepoint.com' + quote(S) + '/Forms/Fotos.aspx?id=' + quote(T + ('/' + s if s else ''), safe='')

F1, F2, CU, ME = '1 Curso/1-Física', '1 Curso/2-Ampliación de Física', '2 Curso/Cuantica', '2 Curso/Meteo'
FL, F3, EM, CI = '2 Curso/Fluidos', '3 Curso/Acústica y Fluidos', '2 Curso/FEM (ITI) y EMO', '2 Curso/FEM (IE) antigua FAIE'
# Carpeta de fichas de cada asignatura (None: todavía no tiene, y el botón abre la carpeta general)
FICHAS = {'fisica': F1, 'ampliacion': F2, 'cuantica': CU, 'fluidos': FL, 'meteo': ME, 'electromagnetismo': EM, 'circuitos': CI,
          'fai': '2 Curso/FAI (IMec)', 'faioi': '2 Curso/FAI (IOI)', 'mecanica': '2 Curso/Mecánica Clásica', 'termo': None}
# Prácticas con carpeta propia dentro de la de su asignatura
FICHA = {('fisica', 'Péndulo simple'): F1 + '/Péndulo simple', ('fisica', 'Caída libre'): F1 + '/Caída Libre',
         ('ampliacion', 'Resistencia interna de una pila'): F2 + '/Resistencia interna y f.e.m',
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
# Prácticas cuyo montaje es el de otra asignatura, o cuya carpeta no se llama igual que la práctica (en SharePoint no valen los dos puntos)
FOTOS = {('cuantica', 'Ley de Stefan-Boltzmann'): TE + 'Ley de Stefan-Boltzmann', ('fluidos', 'Modos normales de vibración'): BL['fai'] + '/Modos normales de una cuerda tensa',
         ('meteo', 'Calor latente y calor específico'): TE + 'Calor latente y calor específico', ('meteo', 'Coeficiente adiabático de los gases'): TE + 'Coeficiente adiabático de los gases',
         ('electromagnetismo', 'Campo magnético de una bobina'): 'Ampliación de Física/Campo magnético', ('electromagnetismo', 'Inducción electromagnética'): 'Ampliación de Física/Inducción electromagnética',
         ('circuitos', 'Ley de Ohm y asociaciones de resistencias'): 'Ampliación de Física/Ley de Ohm', ('circuitos', 'Dinámica de circuitos RC'): 'Electromagnetismo/Dinámica de circuitos RC',
         ('fai', 'Péndulo simple'): 'Física/Péndulo simple', ('fai', 'Ley de Hooke: constante del muelle y periodo'): 'Física/Ley de Hooke',
         ('fai', 'Péndulo de Pohl I: oscilaciones amortiguadas'): BL['fai'] + '/Péndulo de Pohl', ('fai', 'Circuito RLC: oscilaciones amortiguadas y resistencia crítica'): BL['fai'] + '/Circuito RLC',
         ('fai', 'Péndulos acoplados: modos normales y batidos'): BL['fai'] + '/Péndulos acoplados',
         ('faioi', 'Momento y momento angular I'): IO + 'Momento y momento angular', ('faioi', 'Momento y momento angular II'): IO + 'Momento y momento angular', ('faioi', 'Momento y momento angular III'): IO + 'Momento y momento angular',
         ('faioi', 'Momento de inercia y conservación de la energía mecánica I'): MX, ('faioi', 'Momento de inercia y conservación de la energía mecánica II'): MX,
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

W = re.search(r'<svg class="wd".*?</svg>', s, re.S).group(0)
CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 4.5 7.2 6.6H4.4A2.4 2.4 0 0 0 2 9v8.6A2.4 2.4 0 0 0 4.4 20h15.2a2.4 2.4 0 0 0 2.4-2.4V9a2.4 2.4 0 0 0-2.4-2.4h-2.8l-1.4-2.1zM12 9a4.2 4.2 0 1 1 0 8.4A4.2 4.2 0 0 1 12 9zm0 1.8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"/></svg>'
CHEV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>'
bot = lambda c, u, ic, t, a='': f'<a class="{c}" href="{html.escape(u)}" target="_blank" rel="noopener"{a}>{ic}{t}</a>'

carpetas = set(); L = []
for i, h, ps in bloques:
    L.append(f'''    <details class="lab" id="{i}">
      <summary><span class="bar" aria-hidden="true"></span><h2>{h}</h2><span class="count"><span>{len(ps)} prácticas</span><span class="chev" aria-hidden="true">{CHEV}</span></span></summary>
      <ul class="pr">''')
    for p in ps:
        ft = FOTOS.get((i, p), BL[i] + '/' + p)
        if re.search(r'["*:<>?\\|]', ft): sys.exit(f'nombre no válido en SharePoint: {ft}')
        carpetas.add(ft); fc = FICHA.get((i, p), FICHAS[i])
        n = html.escape(re.sub('<[^>]+>', '', p), quote=True)
        L.append(f'        <li><h3>{p}</h3><div class="plinks">{bot("ficha", url(J, fc or ""), W, "Fichas")}{bot("simlink", foto(ft), CAM, "Fotos")}</div></li>')
    L.append('      </ul>\n    </details>')

b = open(os.path.join(WEB, 'colaboracion.html'), encoding='utf-8').read()
b = re.sub(r'  @font-face \{ font-family: "CMMath".*?\n', '', b, count=1)
b = re.sub(r'<title>.*?</title>', '<title>Profesores · INNOVA-FIS-LAB</title>', b, count=1)
b = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Fichas y fotos de las prácticas para el profesorado de los laboratorios de Física de la URJC.">', b, count=1)
CSS = '''<style id="colcss">.clead{font-size:1.05rem;color:var(--slate);max-width:75ch;margin:0 0 14px}
.plinks.todo{margin:0 0 26px}
.plinks{display:flex;flex-wrap:wrap;gap:6px}.simlink,.ficha{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-weight:600;font-size:.9rem;white-space:nowrap;text-decoration:none;background:#fff;color:#17324d;border:1.5px solid #c9d3de}.simlink:hover{background:#f1f4f8;border-color:#17324d}.simlink svg{width:15px;height:15px;fill:currentColor}.ficha{color:#2b579a;border-color:#c5d3ea}.ficha:hover{background:#eef3fb;border-color:#2b579a}.ficha .wd{width:16px;height:16px}
details.lab{border:1px solid var(--line);border-radius:18px;background:var(--bg);margin-bottom:14px;overflow:hidden;scroll-margin-top:80px;display:block;padding:0}
details.lab:hover{border-color:var(--line)}
details.lab>summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:8px minmax(0,1fr) auto;gap:22px;align-items:center;padding:16px 22px 16px 0}
details.lab>summary::-webkit-details-marker{display:none}
details.lab>summary .bar{align-self:stretch;background:var(--c);border-radius:0 6px 6px 0}
details.lab>summary h2{margin:0;font-size:clamp(1.12rem,2vw,1.32rem);line-height:1.2}
details.lab>summary:hover h2{color:var(--c-ink)}
details.lab>summary:focus-visible{outline:2px solid var(--c);outline-offset:-3px;border-radius:18px}
details.lab .count{display:flex;align-items:center;gap:14px;color:var(--c-ink);font-weight:600;font-size:.95rem;white-space:nowrap}
details.lab .chev{width:34px;height:34px;border-radius:50%;background:var(--c-soft);display:grid;place-items:center;transition:transform .2s ease}
details.lab[open] .chev{transform:rotate(180deg)}
details.lab[open]>summary{border-bottom:1px solid var(--line)}
.pr{list-style:none;margin:0;padding:22px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;background:var(--paper)}
.pr li{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px 18px 16px;display:flex;flex-direction:column;gap:12px}
.pr h3{font-size:1.06rem;line-height:1.3;letter-spacing:0;text-wrap:pretty}
.pr .plinks{margin-top:auto}
@media (max-width:980px){.pr{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){details.lab{border-radius:14px;margin-bottom:10px}details.lab>summary{gap:12px;padding:12px 12px 12px 0}details.lab .count{font-size:.86rem;gap:10px}details.lab .chev{width:30px;height:30px}
.pr{grid-template-columns:minmax(0,1fr);padding:0;gap:0}.pr li{flex-direction:row;align-items:center;justify-content:space-between;gap:12px;border:0;border-top:1px solid var(--line);border-radius:0;padding:11px 12px 11px 16px}.pr li:first-child{border-top:0}.pr h3{font-size:.98rem;min-width:0}.pr .plinks{margin:0;flex-wrap:nowrap;flex:none}.pr .plinks a{padding:5px 10px;font-size:.86rem;gap:5px}}
@media (max-width:640px){details.lab .count>span:first-child{display:none}}
@media (prefers-reduced-motion:reduce){details.lab .chev{transition:none}}
html.dk .simlink,html.dk .ficha{background:var(--bg)!important;border-color:#33475c!important;color:var(--acc-ink)!important}html.dk .simlink:hover,html.dk .ficha:hover{background:var(--paper)!important;border-color:var(--acc-ink)!important}
</style>'''
b = re.sub(r'<style id="colcss">.*?</style>', lambda m: CSS, b, count=1, flags=re.S)
EN = {'Profesores · INNOVA-FIS-LAB': 'Teachers · INNOVA-FIS-LAB', 'Fichas y fotos de las prácticas para el profesorado de los laboratorios de Física de la URJC.': 'Worksheets and photos of the experiments for the teachers of the URJC Physics laboratories.',
      'Fichas': 'Worksheets', 'Fotos': 'Photos', 'Todas las fichas': 'All worksheets', 'Todas las fotos': 'All photos',
      'Fichas y fotos del montaje de cada práctica. Las carpetas se abren con la cuenta de la URJC y solo las ve el profesorado con permiso.': 'Worksheets and photos of the set-up of each experiment. The folders open with a URJC account and only teachers with permission can see them.'}
import json
b = b.replace('<script src="i18n.js" defer></script>', '<script>window.I18N=' + json.dumps(EN, ensure_ascii=False) + '</script><script src="i18n.js" defer></script>', 1)
m0, m1 = b.index('<main>'), b.index('</main>')
b = b[:m0] + f'''<main>
  <section class="intro">
    <div class="wrap">
      <h1 class="ttl" style="margin-bottom:12px">Profesores</h1>
      <p class="clead">Fichas y fotos del montaje de cada práctica. Las carpetas se abren con la cuenta de la URJC y solo las ve el profesorado con permiso.</p>
      <div class="plinks todo">{bot("ficha", url(J), W, "Todas las fichas")}{bot("simlink", foto(), CAM, "Todas las fotos")}</div>
''' + '\n'.join(L) + '''
    </div>
  </section>
''' + b[m1:]
b = b.replace(' aria-current="page">Colaboración</a>', '>Colaboración</a>').replace('<a href="profesores.html">Profesores</a>', '')
b = b.replace('>Colaboración</a></nav>', '>Colaboración</a><a href="profesores.html" aria-current="page">Profesores</a></nav>', 1)
open(os.path.join(WEB, 'profesores.html'), 'w', encoding='utf-8').write(b)
print(len(bloques), 'bloques,', sum(len(p) for _, _, p in bloques), 'prácticas,', len(carpetas), 'carpetas de fotos,', len(b), 'bytes')
if '--carpetas' in sys.argv: print('\n'.join(sorted(carpetas)))
