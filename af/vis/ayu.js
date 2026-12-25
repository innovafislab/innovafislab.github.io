/* ================= la ayuda: qué es cada cosa ================= */
{const YY=()=>YO+(D.as?D.y:S.y),CH=[[0,0,0],[0,0,.01]],hC=()=>{if(CM.u[0]>0)return false;const u=uM(caudal(D.as?D.y:S.y));AYT.chorro(CH,PB,V3(D.jet?u:0,-.02,0),D.z<.004?PRY+PR.y(S.V):.0072);return true};
ayuda({AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',YJ,YF,.088,TX,0,SC),zCil('y',YF,YT,RO,TX,0,SC)],d:'El agua que guarda empuja a la que hay dentro del tubo fino: cuanto más alto está el nivel, más fuerte. Es ancho para que, aunque salga agua, el nivel casi no baje mientras se mide.'},
 tuf:{n:'Tubo fino',sol:true,z:zHilo([[0,0,0],[TL,0,0]],.0036,TUB),d:'Un tubo de vidrio con un agujero de poco más de un milímetro. En uno tan estrecho casi toda el agua pasa cerca de la pared, que la frena: por eso aquí manda la viscosidad y no la inercia. Tócalo para medir su longitud.'},
 prb:{n:'Probeta',sol:true,z:[zCil('y',0,.0100,.0270,0,0,PRG),zCil('y',.0100,.1500,.0110,0,0,PRG)],d:'Recoge el agua durante un tiempo que se mide: el volumen entre el tiempo es el caudal. Es estrecha para que unos pocos mililitros suban mucho y se lean bien.'},
 gri:{n:'Grifo',p:[GR.B,GR.K],d:'Con él se sube el nivel del depósito. Se cierra antes de medir, para que la presión no cambie mientras recoges el agua.'},
 fre:{n:'Fregadero',sol:true,z:AYT.freg(SX0,SX1,SZ0,SZ1),d:'Recoge el agua que se vacía del depósito.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide cuánto tiempo recoges agua. Cuanto más, mejor: tu reacción tarda siempre lo mismo, y en un tiempo largo casi no se nota.'},
 reg:{n:'Regla',p:[RGL],d:'De plástico, de 50 cm, con divisiones de 1 mm. Con ella se mide la longitud del tubo, que antes hay que sacar de su sitio.'}},
L:{
 agu:{a:'dep',sol:true,tam:.30,z:AYT.agua(TX,RI,YF,YY),t:'Agua',d:'Lo que cuenta es su altura sobre el tubo, no la cantidad: un depósito el doble de ancho, con el agua igual de alta, empujaría lo mismo.'},
 ...AYT.cinta('dep',TX,RO,YO,.430,.0092,[5,10,15,20,25,30,35,40].map(h=>h/100),'De papel, con una raya por milímetro. El cero está en el eje del tubo fino: así se lee directamente la altura <i>h</i> del agua que empuja.'),
 pie:{a:'dep',p:[DEP],z:zCaja(TX-.13,TX+.13,-.01,YJ+.0002,-.13,.13,SC),t:'Elevador',d:'Una mesita que sube y baja al girar su tornillo, como el gato de un coche. Deja el depósito a la altura justa para que la probeta quepa debajo de la boca del tubo.'},
 lla:{a:'dep',p:[VLV,PAB],t:'Llave de vaciado',d:'Abierta, el agua sale por la manguera al fregadero. Sirve para bajar el nivel hasta la altura que quieras medir. La palanca, a lo largo del tubo, deja pasar; atravesada, cierra. Tócala.'},
 tag:{a:'tuf',p:[TBC],t:'Tapón de goma',d:'Aprieta el tubo contra la pared del depósito, para que el agua solo pueda salir por dentro de él.'},
 sop:{a:'tuf',p:[SOP],t:'Soporte',d:'Una pinza sujeta el tubo cerca de la boca para que quede horizontal. Si se inclinara hacia abajo, el propio peso del agua de dentro ayudaría, y saldría más de la que toca.'},
 cho:{a:'tuf',sol:true,n:1,si:hC,z:zHilo(CH,.0045,SC),i:()=>D.jet?1:0,t:['Goteo','Hilo de agua'],d:['La tensión superficial sujeta cada gota en la boca hasta que pesa demasiado. Las gotas salen casi iguales: más caudal quiere decir más gotas por segundo.','Con tanta presión el agua sale tan deprisa que la tensión superficial ya no puede sujetarla en la boca, y las gotas se unen en un hilo.']},
 ban:{a:'prb',p:[BAN],t:'Bandeja',d:'Recoge el agua que sale del tubo mientras no se mide, para no mojar la mesa.'},
 esp:{a:'prb',sol:true,n:1,z:zCaja(-.0100,.0100,PR.yb,PR.yb+25*PR.u/1000+.004,.0060,.0114,PRG),t:'Escala de la probeta',d:'En mililitros: cada raya son 0,5 mL. El agua moja el vidrio y sube un poco por los bordes; se lee en el punto más bajo de la curva.'},
 ...AYT.grifo('gri',GR,MGS[0],'Se gira para dar más o menos agua. Aquí se maneja arrastrándolo, o con el deslizador «Grifo».'),
 ...AYT.cro('cro',STW),
 lup:{a:'tuf',sol:true,n:1,si:()=>AUGON&&AG.visible,z:zCil('x',-AL/2,AL/2,AR,0,0,AG),t:'Dentro del tubo, ampliado',d:'El agua avanza en capas que resbalan unas sobre otras. La que toca el vidrio está quieta y la del centro es la más rápida: va al doble de la media. La viscosidad es el roce entre esas capas.'}}})}
