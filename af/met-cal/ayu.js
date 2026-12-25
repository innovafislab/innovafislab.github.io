/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Sitios, en milímetros, en los ejes de cada aparato: los de a.js y met_fuente.js
/* ----- el calorímetro ----- */
{const HV=()=>S.f>0&&!(AN&&AN.k==='hielo');
 ayApa('cal','Calorímetro',[FIE,TAP,TAR],'Aquí se funde el hielo. Está aislado para que el único calor que reciba sea el de la resistencia, que es el que se mide. Son dos vasos de vidrio, uno dentro de otro, con fieltro entre ellos y una tapa de espuma.');
 ayPar('fie','cal','Fieltro','Impide que el calor de la sala llegue al hielo. Si entrara, el hielo se fundiría antes, y el calor latente saldría más bajo de lo que es. Aísla porque guarda entre sus fibras aire quieto, que conduce muy mal el calor.',{p:[FIE],z:ayZ(-90,90,97,125,-90,90)});
 ayPar('tap','cal','Tapa de espuma','Impide que el aire de la sala, que está a más de 20 °C, caliente el hielo por arriba. La atraviesan el termómetro, el agitador y las dos varillas que llevan la corriente a la resistencia.',{p:[TAP]});
 ayPar('vde','cal','Vaso de dentro','En él se funde el hielo y después se calienta el agua. El vaso se calienta con ella, y se queda con una pequeña parte del calor de la resistencia.',{sol:true,z:zCil('y',.0066,.1146,.0396,0,0,GK)});
 ayPar('hie','cal',['Hielo y agua','Agua del hielo'],['Es lo que se estudia. Mientras quede hielo, el calor de la resistencia se emplea en fundirlo, y la mezcla sigue a 0 °C. Cuanto mayor es el calor latente, más tarda en fundirse todo. Está picado para que se funda por igual.','Todo el hielo se ha fundido: acaba la primera parte de la práctica. Ahora el calor de la resistencia sube la temperatura del agua, y lo deprisa que sube depende de su calor específico.'],{sol:true,z:zCil('y',.0090,.0480,.0371,0,0,GK),i:()=>S.i>0?0:1,si:HV});
 const m=MX(BKX,0,BKZ,0,BKA);
 ayPar('var','cal','Varillas de latón','Llevan la corriente hasta la resistencia, en el fondo del vaso. Son gruesas para que casi no se calienten: el calor tiene que salir abajo, dentro del agua.',{p:[TAR],z:[-9.5,9.5].map(x=>ayZ(x-3.6,x+3.6,21.8,132.8,-3.6,3.6,undefined,m)),n:1});
 ayPar('res','cal','Resistencia','Da el calor que funde el hielo y, después, calienta el agua. Toda la energía eléctrica que recibe se convierte en calor: en cada segundo, <i>V</i>·<i>I</i> julios. Está siempre bajo el agua, para que todo ese calor se quede en ella.',{p:[TAR],mat:CS.hil,n:1});
 ayPar('agi','cal','Agitador','Mezcla el agua y el hielo para que todo esté a la misma temperatura. Hay que agitar antes de cada lectura: con la mezcla quieta, el termómetro marca la del agua que lo rodea, que no es la del resto.',{p:[GA],n:1})}
ayTer('ter',TER,{d:'Mide la temperatura de la mezcla, que se anota cada dos o tres minutos. Dice en qué parte de la práctica se está: mientras se funde el hielo marca 0 °C, y cuando se ha fundido todo, empieza a subir.'});
/* ----- la balanza y el vaso del hielo ----- */
ayApa('bal','Balanza',[GB],'Sirve para pesar el hielo que se va a fundir. Esa masa, <i>m</i>, hace falta para calcular el calor latente y el calor específico. Se puso a cero con el vaso vacío encima: por eso da solo la del hielo.');
ayPar('blt','bal','Teclas','En esta práctica no hace falta tocarlas: la balanza ya da gramos, y ya está a cero con el vaso vacío. Si se apaga, olvida ese cero y pesa también el vaso.',{p:['blt0','blt1','blt2','blt3']});
ayPar('cub','bal',['Hielo picado','Vaso vacío'],['Es el hielo que se va a fundir. Se pesa antes de echarlo al calorímetro, y se echa escurrido: el agua que llevara pegada contaría en la balanza, pero no gastaría calor en fundirse. Al tocarlo, se vuelca.','El hielo que llevaba ya está en el calorímetro.'],{sol:true,z:zCil('y',0,.0910,.0355,0,0,GC),i:()=>S.f===0?0:1});
/* ----- la fuente ----- */
{const z=(...b)=>ayZ(...b,undefined,SRC.F),p=[SRC.g];ayApa('src','Fuente de alimentación',p,'Da la corriente que calienta la resistencia. De aquí sale toda la energía que funde el hielo y calienta el agua.');
 ayPar('mv','src','Mando de la tensión','Fija la tensión de la resistencia y, con ella, el calor que da en cada segundo. Con 12 V, el hielo tarda unos 25 minutos en fundirse. No se toca durante la medida, para que la potencia sea siempre la misma.',{p:'mv',v:()=>S.U.toFixed(1).replace('.',',')+' V'});
 ayPar('ma','src','Límite de corriente','En esta práctica se deja al máximo. Es la mayor corriente que da la fuente: si la resistencia pidiera más, la tensión bajaría, y con ella el calor.',{p:'ma',v:()=>S.A.toFixed(2).replace('.',',')+' A'});
 ayPar('src_ac','src','Salida de alterna','En esta práctica no se usa: la resistencia se conecta a la salida continua.',{p,z:z(-82.6,-17.7,19.3,54.7,-1,16)});
 ayPar('src_li','src','Piloto del límite','Si se enciende en rojo, la corriente ha llegado al límite del mando «A», y la resistencia recibe menos tensión de la elegida. Hay que subir ese mando.',{p,z:z(58,68,103.5,114.5,-1,4),v:()=>D.cc?'encendido':'apagado'})}
/* ----- los polímetros y el cronómetro ----- */
ayPol(PV,{n:'Polímetro de la tensión',d:'Mide <i>V</i>, la tensión que recibe la resistencia. Multiplicada por la corriente da la potencia: el calor que reciben el hielo y el agua en cada segundo.',s:'Tiene que estar en V⎓, tensión continua, en el alcance de 20. Es el más pequeño en el que caben los 12 V de la fuente, y por eso el que da más decimales.'});
ayPol(PA,{n:'Polímetro de la corriente',d:'Mide <i>I</i>, la corriente que pasa por la resistencia. Con ella y con la tensión se calcula la potencia con la que se funde el hielo. Está en serie: toda la corriente de la resistencia pasa por él.',s:'Tiene que estar en A⎓, corriente continua, en el alcance de 10: por la resistencia pasan casi 2 A.',b:{'10A':'Por aquí entra la corriente que viene de la fuente. Se usa este borne porque pasan casi 2 A, y el de al lado solo admite 200 mA.'}});
ayCro(CRO,'Mide el tiempo desde que se conecta la resistencia. Con él se sabe cuánto tarda en fundirse todo el hielo y, después, lo deprisa que se calienta el agua. Con ×10 y ×30 corre más deprisa, como todo lo demás.');
/* ----- el circuito ----- */
AYA.cir={n:'Circuito'};
ayPar('clp','cir','Clavija roja','Al enchufarla se cierra el circuito, y la resistencia empieza a calentar. Ese es el comienzo de la medida: el cronómetro arranca a la vez.',{p:'clp',v:()=>S.f===2&&!S.z?'conectada':'suelta'});
ayuda({AP:AYA,L:AYL});
