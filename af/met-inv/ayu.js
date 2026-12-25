/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
/* ----- los dos frascos ----- */
AYA.frs={n:'Frascos'};
{const fr=g=>[zCil('y',0,.152,.0520,0,0,g),zCil('y',.152,.226,.0300,0,0,g)],[a,c]=[FA.g,FC.g];
 ayPar('fra','frs','Frasco con aire','Solo tiene aire: casi todo, nitrógeno y oxígeno, y apenas un 0,04 % de CO₂. Sirve de comparación. Sin él no se sabría si lo que pasa en el otro se debe al CO₂ o habría pasado igual.',{sol:true,z:fr(a)});
 ayPar('frc','frs','Frasco con CO₂',['Todavía solo tiene aire. Al mezclar en él bicarbonato y vinagre se forma el CO₂, que pesa una vez y media lo que el aire: por eso se queda dentro aunque el frasco esté abierto.','Tiene cientos de veces más CO₂ que el aire de la calle, donde no llega al 0,05 %. Como el CO₂ pesa una vez y media lo que el aire, tarda mucho en salirse aunque el frasco esté abierto.'],{sol:true,z:fr(c),i:()=>S.f?1:0});
 ayPar('vid','frs','Vidrio','Deja pasar casi toda la luz visible, pero absorbe la radiación infrarroja que emiten los cuerpos a estas temperaturas. Un coche al sol se calienta en parte por esto.',{sol:true,z:[a,c].map(g=>zCil('y',.146,.196,.0500,0,0,g))});
 ayPar('tpo','frs','Tapón de goma','Sin él, el gas caliente se iría hacia arriba y entraría aire frío. Si se pone mientras aún se forma CO₂, la presión sube y lo hace saltar.',{p:[FA.T.B,FC.T.B],n:1});
 ayPar('esp','frs','Espuma','Son burbujas de CO₂. El ácido del vinagre y el bicarbonato reaccionan deprisa: en menos de un minuto deja de burbujear.',{sol:true,z:zCil('y',.007,.055,.0474,0,0,c),si:()=>S.f===1&&S.q>.02});
 ayPar('moa','frs','Moléculas del aire','Las de nitrógeno y las de oxígeno tienen dos átomos iguales. Así no absorben la radiación infrarroja: pasa entre ellas de largo.',{sol:true,z:zCil('y',.018,.140,.0420,0,0,a),si:()=>AUGON});
 ayPar('moc','frs','Moléculas de CO₂','Son las negras y rojas. Al absorber radiación infrarroja se doblan y vibran, y después pasan esa energía a las demás al chocar con ellas. Las del aire, con dos átomos iguales, no la absorben.',{sol:true,z:zCil('y',.018,.140,.0420,0,0,c),si:()=>AUGON})}
for(const [id,f,n] of[['tea',FA,'Termómetro del aire'],['tec',FC,'Termómetro del CO₂']])ayTer(id,f.T.ter,{n,dep:'Queda en medio del frasco. Mientras luce el foco, su luz también lo calienta, y marca algo más que el gas.'});
/* ----- el foco ----- */
ayFoc(FCO,SWI,[HL_.B,HR.B],{d:'Hace de Sol: con la misma luz calienta los dos frascos a la vez. Para que la comparación valga, los dos tienen que estar a la misma distancia de él.',on:()=>S.on});
ayPar('luz','foc','Luz del foco','En amarillo, lo que emite la bombilla, visible e infrarrojo. Una parte la absorben el vidrio, el termómetro y lo que hay dentro del frasco: ahí deja de ser luz y se convierte en calor.',{sol:true,z:zCil('z',.010,.090,.080,0,0,FCO.H),si:()=>AUGON&&S.on&&S.f!==4});
ayPar('inf','frs','Radiación infrarroja','En rojo, la que emiten los frascos. Todos los cuerpos la emiten, también una persona, y más cuanto más calientes están. Es una de las formas en que los frascos pierden calor.',{sol:true,n:-1,z:[FA.g,FC.g].map(g=>zCil('y',0,.175,.085,0,0,g)),si:()=>AUGON});
/* ----- el bicarbonato y el vinagre ----- */
AYA.rea={n:'Para formar el CO₂'};
ayPar('bic','rea','Bicarbonato','Es bicarbonato de sodio, NaHCO₃, el mismo de la cocina. El carbono del CO₂ que se va a formar está ya aquí dentro.',{p:[PET.B]});
ayPar('pla','rea','Placa de vidrio','Es una placa de Petri: un plato de vidrio de laboratorio, que se lava bien y no reacciona con lo que lleva.',{sol:true,z:zCil('y',0,.0155,.0468,0,0,PET.g),n:-1});
ayPar('cuc','rea','Cucharilla','Mide media cucharada de bicarbonato. Sobra: lo que limita el CO₂ que se forma es el vinagre.',{p:[CUC.B,CUC.Q],n:1});
ayPar('pro','rea','Probeta','Mide 10 mL de vinagre, que es agua con un 6 % de ácido acético. Al mezclarlo con bicarbonato se forman CO₂, agua y acetato de sodio: unos 200 mL de gas.',{sol:true,z:[zCil('y',0,.0150,.0180,0,0,PRO.g),zCil('y',.0150,.1400,.0090,0,0,PRO.g)]});
ayCro(CRO,'Cuenta el tiempo desde que se enciende el foco y, después, otra vez desde cero, desde que se apaga. Con ×10 y ×30 corre más deprisa, como todo lo demás.');
ayuda({AP:AYA,L:AYL});
