/* ================= la ayuda: qué es cada cosa ================= */
const X=ayCrT({});
ayuda({R:{Altura:'dec',Probeta:'prb',Cronómetro:'cro'},AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',YJ,YF,.088,TX,0,SC),zCil('y',YF,YT,RO,TX,0,SC)],d:'Proporciona la presión que empuja el agua por el tubo fino. Esa presión depende de la altura <i>h</i> del nivel, que se cambia de una medida a otra para ver cómo varía el caudal.'},
 tuf:{n:'Tubo fino',sol:true,z:zHilo([[0,0,0],[TL,0,0]],.0036,TUB),d:'Es donde se mide el efecto de la viscosidad. Como es muy estrecho, el rozamiento interno del agua la frena mucho. Su longitud <i>l</i> y su radio <i>r</i> intervienen en la ley de Hagen-Poiseuille. Tócalo para medir <i>l</i>.'},
 prb:{n:'Probeta',sol:true,z:[zCil('y',0,.0100,.0270,0,0,PRG),zCil('y',.0100,.1500,.0110,0,0,PRG)],d:'Recoge el agua que sale del tubo fino para medir el caudal, <i>Q</i> = <i>V</i>/<i>t</i>. El volumen <i>V</i> se lee en el punto más bajo de la superficie del agua, con una raya cada 0,5 mL.'},
 gri:{n:'Mando del grifo',p:[GR.K],d:'Sirve para subir el nivel del agua hasta la altura <i>h</i> de cada medida. Se cierra antes de recoger el agua, para que la presión no cambie mientras se mide el caudal.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide el tiempo <i>t</i> durante el que cae agua en la probeta, para calcular el caudal. Conviene que sea largo, para que el error al pulsar, de una o dos décimas de segundo, influya poco.'},
 reg:{n:'Regla',p:[RGL],d:'Mide la longitud <i>l</i> del tubo fino, que interviene en la ley de Hagen-Poiseuille. Para medirlo, el tubo se saca de su sitio y se coloca junto a la regla.'}},
L:{...X,
 dec:{a:'dep',sol:true,z:AYT.cinta(TX,RO,YO,.430,.0092),t:'Cinta graduada',d:'Sirve para leer la altura <i>h</i> del agua, con la que se calcula la diferencia de presión entre los extremos del tubo fino. El cero está en el eje del tubo.'},
 lla:{a:'dep',p:[VLV,PAB],t:'Llave de vaciado',d:'Deja salir agua del depósito para bajar el nivel hasta la altura <i>h</i> con la que se quiere medir. Tócala para abrirla o cerrarla.'},
 lup:{a:'tuf',sol:true,n:1,si:()=>AUGON&&AG.visible,z:zCil('x',-AL/2,AL/2,AR,0,0,AG),t:'Dentro del tubo, ampliado',d:'Así se mueve el agua dentro del tubo fino: en capas que resbalan unas sobre otras. La que toca el vidrio está quieta y la del centro es la más rápida. El rozamiento entre ellas es la viscosidad que se quiere medir.'}}});
