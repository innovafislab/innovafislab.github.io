# La mano que pone el medidor de par (Motor de Stirling)

De aquí sale `common/tfe_mano_sti.js`: dos posturas de la mano de Física (`common/fis_mano2.js`), la que trae la escala, cogida por su pie, y la que trae el freno, cogido por la pesa. Cada una lleva la mano cerrada y la mano abierta. La malla, la piel y las uñas son las de `af/mano_fis`, que no se toca.

Los guiones esperan estar junto a los de `af/mano_fis`, con lo que allí se dice que hay que preparar antes (`mano_R.npz`, `base.npz`, `joints_rigify.npz`, `hueso.npz`). `ext_vit.py` saca la malla de Vitruvian (CC0) de su `char.blend`, y `caso.py` y `foto2.py` son lo que pedían esos guiones y no estaba en el repositorio.

1. `stirling.py`: las piezas, como distancias a su superficie, y cada postura. `python3 stirling.py pieB "semillas=1,yi=12"` y `python3 stirling.py pesa "semillas=1,DD=(-.40,.10,-.91),PP=(-.25,.96,.10),FA=(.52,.08,.85),wfa=160.,W0=(0,0,0),px=(9.5,10.5),pix=(4.5,7),pco=(-8,6),nom='pe'"`. Tardan casi dos minutos cada una. El resultado, en `posturas_st.pkl`.
2. `mira_st.py`: ¿entra algún dedo en una pieza?
3. `expo_st.py` (con el Python de Blender): escribe `common/tfe_mano_sti.js`.
4. `ruta_st.py`: lo que queda libre entre la mano y todo lo demás a lo largo de los caminos de `tfe-stirling/mano.js`.

`common/tfe_brazo.js` alarga la manga hasta el codo y el brazo, para que nunca se vea dónde acaba, y le pone los pliegues y las arrugas de la tela. Sirve para cualquier mano hecha con `fis_mano2.js`: `brazo(mano, hacia dónde queda el hombro)`.
