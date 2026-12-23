/* ================= el montaje: el mismo que en Acústica y Fluidos (af/mod/a.js) ================= */
// Los valores salen del código de FAI: mu, masa por unidad de longitud de la cuerda (kg/m); L, longitud que vibra (m); M, masa que cuelga (kg)
const HP=COD.ini('cuerda');
//@@FILE ../mod/a.js
SC.remove(RGG); // la regla de la ventana de medida no hace falta: aquí la longitud se da medida con la cinta, como en la ficha
