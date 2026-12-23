# Equivalente mecánico del calor: a medias, para quien siga en Termodinámica

Arranca sin errores y ya se ve entera: `bash af/t/ver.sh tfe-mec 1500 900 1 1 '[["a","",500]]'`. No está publicada.

Hecho: el montaje de la foto del guion (base, manivela, los tres cilindros, cinta, dinamómetros, pesas, sonda, pinza, mordazas), la física (la cinta se pega y luego resbala, calor, pérdidas y retraso de la sonda), los mandos, los recuadros y la ventana del calibre.

Falta: la guía (`guia.html` solo tiene el primer título), probarla en móvil, la comprobación física (`af/f/tfe-mec.json`), medirla como un alumno, la viñeta y publicar.

Medidas del fabricante: cilindros de 45 mm de diámetro; el latón de 0,64 kg mide 44 mm y el de 1,28 kg, 94 mm; el de aluminio pesa 0,39 kg. En su ejemplo, 200 vueltas con 5 kg suben 5,1 K el cilindro pequeño, con el dinamómetro en 3 N.

Módulos: `af/common/tfe_piezas.js` (dinamómetro de tubo verde, termómetro de mano con sonda, pesas de fundición, cinta, cordón, metal torneado `TORN`) y `af/common/tfe_vivo.js` (un toque en la mesa la hace temblar; `fundido` cambia una pieza por otra).
