#!/bin/bash
# med.sh carpeta n: tiempos de compilación en Windows de los programas de la carpeta
unset MALLOC_TRIM_THRESHOLD_ MALLOC_MMAP_THRESHOLD_ NODE_OPTIONS
export WINEPREFIX=/home/claude/win/pfx WINEDEBUG=${WD:--all} WINEDLLOVERRIDES="d3dcompiler_47=n;mscoree=;mshtml=" LIBGL_ALWAYS_SOFTWARE=1 GALLIUM_DRIVER=llvmpipe
cd /home/claude/win/el; timeout ${TO:-300} xvfb-run -a -s "-screen 0 1280x800x24 +extension GLX" /usr/lib/wine/wine64 m.exe "Z:$(echo $1 | tr / '\\')" $2 2>/tmp/med_err.txt
