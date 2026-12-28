/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (el trípode, el mango del foco, los cables) no lleva texto propio: sale el del aparato al que pertenece
/* ----- los dos frascos ----- */
AYA.frs={n:'Los dos frascos'};
{const fr=g=>[zCil('y',0,.152,.0520,0,0,g),zCil('y',.152,.226,.0300,0,0,g)],[a,c]=[FA.g,FC.g];
 ayPar('fra','','Frasco con aire','Es el de comparación: igual que el otro y con la misma luz, pero solo con aire. Sin él no se sabría qué parte del calentamiento se debe al CO₂ y cuál habría ocurrido de todos modos.',{sol:true,z:fr(a)});
 ayPar('frc','','Frasco con CO₂',['Es el que se estudia. Por ahora solo tiene aire, como el otro: el CO₂ se forma dentro, al echar el bicarbonato y el vinagre con «Preparar el CO₂».','Es el que se estudia. Tiene cientos de veces más CO₂ que el aire atmosférico. Se trata de ver si, con la misma luz, se calienta y se enfría igual que el que solo tiene aire.'],{sol:true,z:fr(c),i:()=>S.f?1:0});
 ayPar('vid','frs','Vidrio','Deja pasar casi toda la luz del foco, pero no la radiación infrarroja que emite lo que hay dentro. Ocurre en los dos frascos: cuenta con ello en la conclusión.',{sol:true,z:[a,c].map(g=>zCil('y',.146,.196,.0500,0,0,g))});
 ayPar('tpo','frs','Tapón de goma','Impide que el gas caliente salga y se lleve el calor. En el del CO₂ se pone cuando deja de burbujear: antes, el gas que se forma lo haría saltar.',{p:[FA.T.B,FC.T.B],n:1});
 ayPar('esp','frs','Espuma','Son burbujas de CO₂: mientras salen, todavía se está formando gas. En menos de un minuto paran, y entonces se puede tapar el frasco.',{sol:true,z:zCil('y',.007,.055,.0474,0,0,c),si:()=>S.f===1&&S.q>.02});
 ayPar('moa','frs','Moléculas del aire','Son de nitrógeno y de oxígeno, que forman casi todo el aire. No absorben la radiación infrarroja: por eso no son gases de efecto invernadero.',{sol:true,z:zCil('y',.018,.140,.0420,0,0,a),si:()=>AUGON});
 ayPar('moc','frs','Moléculas de CO₂','Absorben radiación infrarroja y, al chocar con las demás, les pasan esa energía: así se calienta todo el gas. En la atmósfera ocurre lo mismo.',{sol:true,z:zCil('y',.018,.140,.0420,0,0,c),si:()=>AUGON});
 ayPar('inf','frs','Radiación infrarroja','En rojo, la que emiten los frascos, más cuanto más calientes están. Es una de las formas en que pierden calor al apagar el foco. La Tierra también la emite.',{sol:true,n:-1,z:[a,c].map(g=>zCil('y',0,.175,.085,0,0,g)),si:()=>AUGON})}
/* ----- los termómetros. Pasan por delante del vidrio. Escala: donde se lee en esta práctica; en el resto sale el papel del termómetro ----- */
for(const [id,f,n,q] of[['tea',FA,'Termómetro del aire','del frasco que solo tiene aire'],['tec',FC,'Termómetro del CO₂','del frasco con CO₂']]){const p=[f.T.ter.B],Y=t=>f.T.ter.y(t)*1000,c=(a,b)=>ayZ(-6,6,a,b,-6,6);AYA[id]={n};
 ayPar(id+'_','',n,'Da la temperatura '+q+'. Léelo a la vez que el otro: primero, antes de tocar nada, para anotar <i>T</i><sub>0</sub>, y después, cada vez que lo pida el cronómetro.',{p,n:1});
 ayPar(id+'_esc',id,'Escala','El error es media división, 0,5 °C. Lee los dos termómetros igual, con el ojo a la altura de la columna: si no, los dos frascos no se pueden comparar.',{p,z:c(Y(15),Y(55)),n:1});
 ayPar(id+'_dep',id,'Depósito','Mientras le da la luz del foco, marca algo más que el gas. Al apagarlo tarda uno o dos minutos en seguirlo: cuenta con ello al elegir el intervalo del ajuste.',{p,z:c(-1,15),n:1})}
/* ----- el foco ----- */
ayApa('foc','Foco',[FCO.B,FCO.Q,FCO.P,HL_.B,HR.B],'Hace de Sol: calienta los dos frascos a la vez y con la misma luz, y por eso están a la misma distancia. Para estudiar el enfriamiento se apaga y se aparta.');
ayPar('foc_bom','foc','Bombilla','Da luz visible y, sobre todo, radiación infrarroja, que no se ve, pero calienta. Las dos llegan por igual a los dos frascos.',{p:[FCO.B],mat:[FOM.bom,FOM.esp]});
ayPar('swi','foc','Interruptor','Al encender el foco empieza el calentamiento, y al apagarlo, el enfriamiento. Cada vez, el cronómetro arranca desde cero.',{p:[SWI.B,SWI.K],v:aySN(()=>S.on)});
ayPar('luz','foc','Luz del foco','En amarillo, lo que emite el foco. Llega por igual a los dos frascos: la parte que absorben el vidrio, el termómetro y el gas es la que los calienta.',{sol:true,z:zCil('z',.010,.090,.080,0,0,FCO.H),si:()=>AUGON&&S.on&&S.f!==4});
/* ----- el bicarbonato y el vinagre ----- */
ayApa('bic','Bicarbonato',[PET.g,CUC.B,CUC.Q],'De aquí sale el CO₂ que se estudia: el gas se forma al juntarlo con el vinagre dentro del frasco. Con media cucharada sobra, porque lo que se acaba antes es el vinagre.');
ayPar('pro','','Vinagre','Son 10 mL, y de ellos depende cuánto CO₂ se forma: unos 200 mL de gas. De un experimento a otro no sale exactamente la misma cantidad, y por eso cada uno se analiza aparte.',{sol:true,z:[zCil('y',-.001,.0150,.0215,0,0,PRO.g),zCil('y',.0150,.1400,.0090,0,0,PRO.g)]});
/* ----- la pizarra de la pared ----- */
ayApa('piz','Pizarra',[PIZA.B,PIZA.C],'Lo que imitan los frascos, a escala de la Tierra: el suelo, calentado por el Sol, emite infrarrojo; el CO₂ absorbe una parte, y la atmósfera emite a su vez hacia el espacio y hacia el suelo, que así se enfría menos.');
/* ----- el cronómetro ----- */
ayCro(CRO,'Dice cuándo leer los dos termómetros: cada 30 s los primeros 10 minutos y, después, cada minuto. Arranca solo al encender el foco, y vuelve a empezar al apagarlo.');
ayuda({R:{'Aire y CO₂':'tec_esc','Aire':'tea_esc','Cronómetro':'cro'},AP:AYA,L:AYL});
// al encenderla, el recuadro busca sitio sin contar los frascos, que son transparentes, y en una ventana baja se pondría encima del que se estudia: se señala un instante, para que lo deje libre desde el principio
{const f=AYU.bt.onclick;AYU.bt.onclick=()=>{f();if(AYU.on&&!PM()){AYU.va('frc');AYU.va('tec_');AYU.va('ini')}}}
