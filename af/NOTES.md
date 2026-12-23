# Bloque de Acústica y Fluidos: notas de las apps
Desde el 23 dic 2026 estas prácticas usan el motor 2 (`af/motor/`, ver su LEEME.md). Lo que sigue sobre luz, sombras y fondo describe el antiguo, el de `af/common/`.
## Código común (af/common)
- build.py <app> [destino]: cabecera, diálogo y cola de app-amp-campo-magnetico.html + css.html + <app>/css.html + guia.html + scn.js (SCN y constantes de la mesa) + eng.js (motor de luz de bc) + lib_a/lib_b (materiales, clavijas, varillas, bases, mordazas, cables, cronómetro CHR, mesa FLOOR con canto) + wet.js (vidrio y líquidos con refracción real, segunda pasada en la capa 6) + a.js (piezas) + core.js (cámara, encuadre, recuadros, ventanas, arrastre por KEYS, resalte HLG, bucle con paso(dt), panel mcSl/mcActs/mcTabs, sesión) + c.js (estado, física, ventana, panel) + boot.js. API: window.__app.
- Pruebas (af/t): multi.js (varias vistas; P=página), err.js (arranque), ev.js (evalúa un guion), base.js + *_beh.js (comportamiento), sheet.py (hoja de imágenes). window.__draw=false: no dibuja (rápido); window.__frz: congela la física.
- Página de prueba: webrepo/_*.html (excluida de git). Servidor: python3 -m http.server 8790 en webrepo.
- Viñeta: vin/af (cfg.json por app; node cap.js k; node eq.js k; python3 mk.py ver|go k; node card.js k). eq en cfg cambia la ecuación de la ilustración antigua.
- Publicar: build.py al nombre definitivo, viñeta, commit, push; copiar a /home/claude/innovafislab.github.io con git pull; comprobar en el navegador del portátil.
## 1. Superficie de líquidos en rotación (app-flu-liquido-rotacion.html, commit dc0a48f, 22 dic 2026)
- Ficha nueva (N = 100). a = 0,069 m (PHYWE). Tensión 0 a 12 V: omega = k(V − V0), k = 3,15 ± 1 %, V0 = 0,9 a 1,05 V; c = −1 a −9 cm entre 4,5 y 11,6 V. Aguja: la línea de contacto del agua es la que se alinea con la marca. Cronómetro: arranca con el primer paso de la cartulina; se para a mano. Simulado con reacción de 0,17 s: g = 9,56 (todo el sesgo es de la reacción).
- UHD 620 del portátil de Rubén: pasada opaca 8 ms.
## 2. Vaciado de un depósito (app-flu-vaciado-deposito.html, commit e2b304a, 22 dic 2026)
- Ficha nueva. D = 120 ± 0,35 mm, d = 8 ± 0,07 mm, alfa = 0,43 ± 0,009 por sesión; dy/dt = −(d/D)²√(2 alfa g y). Depósito junto a fregadero (hueco en FLOOR con SCN.hole); jet.js (chorros, lámina de agua con ondas, cilindro de vidrio) y cal.js (calibre común, calSet(s), con las orejas para interiores). Medido como alumno: alfa = 0,4287 con 0,4300 real; 35 a 5 cm, 57 s.
- pub.sh <app> "<título>" "<texto>": publica (monta, viñeta, tarjeta, commit, push).
## 3. Viscosidad del agua (app-flu-viscosidad-agua.html, 22 dic 2026)
- Ficha de Word. Tubo l = 420 ± 1,5 mm, D = 1,40 ± 0,04 mm; mu = 1,002e-3 ± 1,5 %; Q de Hagen-Poiseuille con 1,16·ro·u² (mu sale un 12 % alta, dentro del error de D). Depósito RI = 70 mm sobre elevador (vas.js: labJack, probeta, regla, escala, aguaCil, nuez, pinza, gotas). D con lupa graduada (SVG). Con 20 mL: 67 s a 15 cm y 27 s a 40 cm.
- wet.js: en swiftshader, un bucle con «break» y lectura de la textura dentro del rastreo del líquido hacía perder el contexto WebGL en el segundo fotograma (no en el primero): sin «break» va bien. srf lleva el lado de partida (sg) para no cortar la superficie en el propio punto de salida (motas).
- Pruebas: ctx2.js (varios fotogramas seguidos, mira si se pierde el contexto), bis.js (qué malla lo provoca).
## 4. Ecuación de Darcy-Weisbach (app-flu-darcy-weisbach.html, 22 dic 2026)
- Ficha de Word. D = 7 ± 0,08 mm, L = 400 ± 1,2 mm, seis tubos; f = 64/Re (<2100), Blasius (>4000), paso gradual entre medias con columnas que oscilan más. Salida en cuello de cisne a 30 mm sobre el eje (HS): las columnas nunca quedan tapadas. Mando «Nivel» (el grifo se regula solo; con caudal fijo tardaría 1 min en estabilizarse). Medido como alumno con 11 alturas (8 min): Re 1600 a 9100, f a menos del 4 % de Blasius, pendiente −0,27.
- vas.js: vaso, fregadero, grifoLab, mangueraBorde. FLOOR con hueco lleva un faldón que tapa lo de debajo de la mesa. t/dup.py: nombres declarados dos veces.
## 5. Principio de Arquímedes (app-flu-arquimedes.html, commit c74986a, 22 dic 2026)
- Ficha nueva (5 esferas, dinamómetros de 1, 2 y 5 N). D = 42 ± 0,18 mm; PVC, aluminio, acero, latón y plomo. Dinamómetro tubular: el tubo interior lleva la escala y se lee en la línea roja; masa y muelle con amortiguamiento, empuje por el casquete sumergido, nivel del agua que sube. Medido como alumno: rho = 982 ± 23 kg/m³.
- wet.js: liquidMat admite un objeto sumergido (ob, obW, dif; en vas.js, obEsf y aguaCil({ob,u,head})): el rayo refractado lo busca dentro del líquido, y el fondo se toma sin él. escala admite dec (un decimal con coma).
- eng.js: los puntos de la mesa más allá del alcance de la luz salían en sombra (bandas oscuras a los lados); corregido en las cinco. core.js: el bucle sigue si queda pendiente un cálculo de luz.
- Pruebas: con swiftshader cada cálculo de luz son 6 s de GPU en cola; en base.js se anulan los que siguen al primero, y liveReq no se llama con __draw=false. cap.js espera a la luz antes de dibujar.
## 6. Tensión superficial (app-flu-tension-superficial.html, 22 dic 2026)
- Ficha de Word (PHYWE P2140500). 2R = 19,65 ± 0,05 mm; F = 4πRσ·(0,985 a 1 por ser de grifo)·(1,025 a 1,055 por el peso de la película), rotura ± 0,8 %; σ(T) de la IAPWS. Brazo muy blando (17 mN/m) entre topes de ± 4,2 mm; película 0 a 4,5 mm. Jeringuilla de 60 mL (12 mm de nivel). Placa: calienta a 2,2 °C/s y enfría a 1,1. Medido como alumno con 13 temperaturas (11 min): σ0 = 0,0741 (real 0,0726), a = −1,72e-4 N/(m K), r = −0,995.
- wet.js: liquidMat escribe gl_FragDepthEXT (profundidad de la superficie): lo que está por encima del agua la tapa; vale para todas. FIL (a.js): falda de agua alrededor del anillo, deformada en el vértice.
- rbox: el radio nunca mayor que la mitad del grosor (si no, la pieza engorda y tapa a las de delante).
## 7. Temperatura y densidad (app-flu-densidad-temperatura.html, 22 dic 2026)
- Ficha de Word (PHYWE P2140100). Balanza de Mohr: pesas 1, 1, 1/10, 1/100 y 1/1000 en diez muescas; sensibilidad 60 rad por g/cm³, topes ± 0,05 rad. rho_g = 1,27333 − 6,12e-4 T (por 0,9978 a 1), agua de Kell; flotador ± 0,02 %. Medido como alumno: α_g = 4,84e-4 K⁻¹ (r = −0,99999), α_a de 2,2 a 4,2e-4.
- Tubo, líquido y flotador van en la primera pasada (l0, capa 0) con glassMat: la cuba los refracta. wet.js: obW 'cil' con nOb cilindros uOc[] (x, z, radio, techo): el tubo y el serpentín se ven donde tocan. ter.js: termómetro digital común (TER, termo()).
- Arrastre de una pesa: la muesca se elige por cercanía en la pantalla (la pieza va en un plano hacia la cámara). En las pruebas sin dibujar, pick() actualiza las matrices.
## 8. Modos normales (app-flu-modos-normales.html, 22 dic 2026)
- Ficha nueva. m = 20 g, mu = 0,70 g/m ± 5 %, L = 0,5 a 0,63 m (vibrador móvil), anchura de cada resonancia 0,46 a 0,56 Hz: y = a0 sen(K(L−x))/sen(KL) con K compleja. Medido como alumno (tres búsquedas, 6 min): a = 0,999, mu = 0,676 (real 0,675) g/m. Botón naranja: cámara lenta con las dos ondas viajeras.
- cue.js: cuerda(par,{n,r,col}): env(x0,x1,y0,A) banda de la vibración; ins(...) cuerda en un instante; tb(material) otra línea con pon(x0,x1,y0,Y,r).
- Cables que siguen a una pieza móvil: CBW (peso por vértice).
9. vib (Vibración de cuerdas): ficha Word. Dinamómetro 50 N (1 N por raya) con tensor de palomilla, dos cuñas con raya roja (setL simétrico, setX suelta), lámpara y rendija con fotocélula, amplificador y contador (Hz enteros, lectura tras 1 s). Alumno: rho 8904 (CuNi real 8860) y 8719 (Cu 8800), pendiente -1,01. Naranja: cámara lenta con las dos ondas viajeras. En laboratorios.html hay OTRA «Vibración de cuerdas» (Mecánica, app-mec-vibracion-cuerdas.html): mk.py busca dentro de #fluidos.
- core.js `pisa()`: si el panel abajo a la derecha tapara una ventana de lectura, no se usa esa esquina.
10. ond (Ondas sonoras acopladas): dos partes, «7 pequeños» (acero, 256 a 480 Hz, soporte + regla + micrófono) y «2 grandes» (aluminio, 440 Hz, cajas de resonancia A y B, pesa en B). El programa del portátil es de verdad: genera las muestras (8192 Hz, 2 s), hace la FFT con ventana de Hann (0,5 Hz) y pinta la pantalla en un lienzo; «Pantalla» la abre con zoom y cursor. Alumno: E acero 193,6 (real 195), E aluminio 71,7 (72,8), batidos = |f1−f2| a ±0,02 Hz. Sonido con WebAudio (botón del altavoz; S.mu). Naranja: cámara lenta, barras en sentidos opuestos y aire de la caja (λ/4). Vale para la ficha nueva (7 + 2) y la de Word (uno de aluminio con L, b, f).
- lib_a.js: TALL0 admite SCN.tall (alto mínimo en px para la disposición vertical). LAY en ond/a.js: sitio de cada cosa en cada disposición.

# MOTOR v2: REALISMO (22 dic 2026, noche; Rubén pidió el nivel del Borrador cuántico)
- Por qué parecían falsas: fondo blanco vacío, objetos pastel, agua azul de dibujo, vidrio perfilado y reflejos de focos rectangulares en las bolas. Lo que las arregla: fotografía esférica real de laboratorio (env.js, Poly Haven «lab», CC0, hecha con w/hdrt/mkenv.py) como luz, fondo desenfocado y reflejo; mesa de laboratorio (BANCO, lib_b.js); vidrio y agua que refractan ese fondo (wet.js); nada pulido como un espejo.
- Cada app fija en scn.js: tbl (tamaño real de la mesa), piv [x, z, y0, y1] (eje de giro: el del aparato principal), hole (fregadero), edge (canto con mordazas).
- Materiales comunes: M.pnt, INOX(), EPOX(), MANG() (lib_a.js), mat(...,{wood:{ax,k}}) para madera. glassMat con a 0,02 a 0,05 y e 0,6 a 0,85; {solid:true} para bordes y varillas macizas. liquidMat sin col ni sc sale agua clara.
- cau.js, caustica(): sombra y luz concentrada del recipiente sobre la mesa; se calcula a trozos de 3 ms con setTimeout (de una vez eran hasta 70 ms y daba tirones).
- frameSweep: el perfil va en sentido antihorario (de fuera abajo, arriba, hacia dentro); al revés salen las paredes negras.
- Rótulos de las lecturas en cápsula oscura (css.html): se leen sobre cualquier fondo. Lecturas a 0,9 por debajo de 340 px.
- Canto de la mesa: claro por arriba, para que el borde de detrás no se vea como una línea de puntos.
- t/cola.sh app 'js ventana' 'js naranja' x y z: vistas en todos los tamaños + comportamiento + giro → t/res_<app>/. t/anc.js: anchura de las lecturas en móvil. *_med.js se lanzan con P=_app.html node ev.js app_med.js. vin/af/prev.sh app: vista previa de la viñeta.
- Portátil (Intel UHD 620, 1548×975): 14 a 18 ms por fotograma, carga 1,3 a 5 s, sin errores en las diez.

# MOTOR v3: LA CÁMARA (23 dic 2026, madrugada; Rubén pidió «que uno dude si es una foto»)
- foto.js (nuevo, después de wet.js): (1) reflejo(): el montaje reflejado en el tablero; se dibuja a 0,36 de tamaño desde debajo de la mesa, solo capa 0, y el material de la mesa lo toma borroso (uFT.tRf, uRM). El rt lleva encoding sRGB y el mismo tone mapping para no recompilar materiales; la mesa deshace el tono. (2) AFI.step: con todo quieto promedia 16 imágenes con la cámara movida menos de un píxel y por el objetivo (AFI.th = abertura): bordes limpios y algo de profundidad de campo; después no gasta nada. (3) AFI.anda: con algo en marcha y la cámara quieta, mezcla temporal con recorte al entorno 3×3. (4) capa .foto: viñeteado y grano por CSS, sin coste.
- La mesa es transparent (renderOrder −1) y sus cantos lejanos se desvanecen según el desenfoque (dsf en LEJG); el canto de goma se descarta ahí. enfoca() fija uFo en FOC o en el eje SCN.piv.
- Luz: KEYL es la ventana que manda (lóbulo en ENVD.g); las demás bajan con la misma luz total. cau.js usa solo esa ventana y la zona se corre hacia la sombra. OJO: hasta hoy la sombra del agua caía hacia la luz (signo de b); corregido.
- mat(): opción wear (cantos gastados, por curvatura en pantalla) y dust (polvo en las caras de arriba, 0,055 por defecto).
- Agua sin colorante (era invención mía; las fichas no lo dicen), salvo en rot.
- fit.js: los cables que se van por detrás de la mesa ya no cuentan para el encuadre: montajes hasta un 30 % más grandes.
- lento(): si no llega a 43 fps quita primero la mezcla temporal (AFI.sinT) y luego baja resolución.
- Pruebas: t/sb.sh app nombre 'js' (vista grande afinada; AF= para no esperar), t/anda.js (app en marcha), t/todo.sh (todo de una app), t/fitdbg.js (qué frena el encuadre), t/info.js (triángulos y llamadas). El doble toque de det.js T=1 falla si la máquina está cargada.

# DETALLE DE CADA PIEZA (23 dic 2026; Rubén: «que el alumno casi no sepa si es una foto o una simulación… los detalles finos»)
- common/fino.js: devanado() hilo en su carrete espira a espira; cordMat() cordón trenzado, con hebra de color para que se vea avanzar (la correa de rot); torcido() en cue.js, lo mismo para cuerdas que se deforman; tornC() tornillos de cruz, allen y ranura; rosca() rosca helicoidal; mangT() manguera transparente con agua dentro.
- mat(): opciones uv, vert, vhead, rad (código de reflexión propio) y bumpG(N,P,hx,hy) (relieve con las diferencias ya medidas, sin escalones).
- lib_b.js relaja(): ningún cable se dobla en ángulo ni se mete en la mesa (opción s: cuánto se suaviza). Un cable que cae a la mesa y se va hacia atrás se ve en V desde delante: que se tumbe hacia un lado y siga en una curva abierta (cae() en rot/a.js).
- Reflejos (eng.js): cubMake() pasa la luz a un cubo de 256 con 7 niveles difuminados; radi(v,n,rugosidad) lo lee de una vez. Si la tarjeta no deja dibujar en los niveles, se usa el atlas de three (CUBO=false).
- Reflejo del tablero (foto.js): en movimiento, uno de cada dos fotogramas; RF.v=0 obliga a rehacerlo. SCN.rfx limita el brillo reflejado (ond: pantalla del portátil).
- Medir en el portátil: con EXT_disjoint_timer_query_webgl2 (ms de tarjeta); el reloj de la tarjeta sube y baja, hay que alternar variantes y repetir. UHD 620, 1290×1230: 8 a 15 ms quieto y 11 a 18 en marcha.
- t/par.sh app vistas…: publicada frente a la de trabajo; t/parche.py app: diferencias como sustituciones, para probarlas en el portátil.
- build.py, mk.py y pub.sh aceptan otro bloque: lab y labn en app.json y cfg.json.

# LO QUE RUBÉN ENCONTRÓ AL USARLAS (23 dic 2026, 18 h) Y CÓMO SE EVITA
- «Hay puntos negros por todos lados» y la mesa casi blanca, solo en su portátil: en Intel (UHD 620, ANGLE D3D11), el bucle de 9 muestras del reflejo del tablero (`for(int i…)` con `mod` y `textureLod(tRf…)`) da valores mucho más altos de lo que toca cuando el mismo sombreador lleva `discard` (mesa con fregadero). Los puntos oscuros eran los únicos bien calculados. Arreglo: muestras escritas una a una, sin bucle (motor/eng.js). `common/eng.js` conserva el bucle porque otros módulos lo buscan por su texto: si una práctica del motor común tiene fregadero, hay que cambiarlo.
- «Cada vez que hay movimiento, todo se desenfoca y se pixela», «la imagen tiembla»: era la resolución variable y la mezcla de fotogramas. Quitadas. No se comprueba con imágenes fijas ni en el servidor: hay que mirarlo en su portátil y con la práctica en marcha.
- «Se ha agotado el agua y sigue saliendo»: todo proceso se lleva hasta el final antes de publicar (t/fin.js). Un tope puesto a mano (`cl(…,0,…)`) esconde estos fallos: el caudal tiene que salir del nivel, y el chorro, del caudal. `boca()` (motor/jet.js) da el chorro, las últimas gotas y el final.
