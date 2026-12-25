# Cuánto tarda en prepararse una página en un portátil con Windows, medido desde aquí

La primera vez que se abre una simulación, Windows traduce y compila cada programa de la tarjeta gráfica. Un programa con salidas a medias o varios bucles puede tardar segundos en un portátil sin tarjeta gráfica, y aquí no se nota. Con Wine se usa el mismo traductor y el mismo compilador que lleva el navegador en Windows (`libGLESv2.dll` y `d3dcompiler_47.dll`).

Preparar (una vez, en una carpeta aparte, fuera del repositorio):

    apt-get install -y --no-install-recommends wine64 wine xvfb gcc-mingw-w64-x86-64-win32
    mkdir -p /run/user/0 && chmod 700 /run/user/0
    mkdir -p /home/claude/win/el && cd /home/claude/win
    curl -sSL -o el.zip https://github.com/electron/electron/releases/download/v33.2.0/electron-v33.2.0-win32-x64.zip
    unzip -q el.zip -d el
    x86_64-w64-mingw32-gcc-win32 -O2 -o el/m.exe /home/claude/w/af/cir-banco/win/m.c

Medir, con el servidor local en marcha:

    node dump.js _cir-pot.html /home/claude/win/d      # guarda los programas de la página
    bash med.sh /home/claude/win/d 39                  # 39, los que haya dicho dump.js

Sale una línea por programa, con los milisegundos que tarda, y el total. De referencia, en este ordenador (25 dic 2026): el Transformador, 38 programas, 2,3 s; un material corriente del motor, unos 75 ms; el que más, 150 ms. En el portátil del profesor cada uno tarda bastante más, pero en la misma proporción: la primera versión de la placa de inserción daba aquí 350 ms y allí, de 5 a 8 s.
