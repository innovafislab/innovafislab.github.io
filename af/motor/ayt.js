/* ================= la ayuda de lo que se repite ================= */
// Para los ayu.js de Acústica y Fluidos. Qué se explica (el profesor, 25 de diciembre de 2026): el papel que tiene cada cosa en la práctica, qué se mide o se cambia con ella y para qué, con los símbolos de la ficha; cómo está hecha, solo si ayuda y al final. Un aparato de medida, una sola explicación. Lo que se ve a simple vista (un chorro, una manguera, un soporte, un cable) no se explica
// cinta graduada pegada a un depósito. x: su eje; R, radio de fuera; y0, el cero de la cinta; m, hasta dónde llega; w, la mitad de su ancho (m)
const AYT={cinta:(x,R,y0,m,w)=>zCaja(-w,w,y0-.004,y0+m+.002,R-.004,R+.0015,SC,MX(x,0,0))};
