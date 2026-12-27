#!/usr/bin/env python3
"""fondo.py página.html "az" [destino] : pone el laboratorio abierto detrás de la mesa en una página ya publicada, sin volver a montarla.
Añade los módulos tfe_canto.js, fai_mueble.js, lab3d_d.js, lab3d.js y tfe_lab.js delante del montaje de la práctica y SCN.lab con el ángulo (un número, o una lista [portátil, móvil de pie]). Es lo mismo que ponerlos en mods y en scn.js"""
import sys, pathlib, re
C = pathlib.Path(__file__).resolve().parent.parent/'common'
f, az = sys.argv[1:3]; dst = sys.argv[3] if len(sys.argv) > 3 else f
s = open(f, encoding='utf8').read(); assert 'const LAB3=' not in s and 'const LABO=' not in s, 'ya lo lleva'
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
sub('const SCN={', 'const SCN={lab:{az:'+az+'},')
m = re.findall(r'^/\* =+ el montaje de la (?:foto de la )?ficha =+ \*/', s, re.M); assert len(m) == 1, m
i = s.index('\n'+m[0])+1
s = s[:i]+''.join((C/n).read_text(encoding='utf8').rstrip('\n')+'\n' for n in ('tfe_canto.js', 'fai_mueble.js', 'lab3d_d.js', 'lab3d.js', 'tfe_lab.js') if n != 'tfe_canto.js' or 'el canto de la mesa, del derecho' not in s)+s[i:]
open(dst, 'w', encoding='utf8').write(s); print(dst, len(s.encode()), 'bytes')
