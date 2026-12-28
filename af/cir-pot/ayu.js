/* ================= la ayuda de esta práctica ================= */
// Primero, qué papel tiene cada cosa en la práctica; cómo es por dentro, al final y solo si ayuda. El formato, en common/cir_ayt.js
{const V=ayV,RE=V('R','e'),RT=V('R','th'),VT=V('V','th'),VAB=V('V','AB'),IC=V('I','cc'),I='<i>I</i>',PS=V('P','s'),Rn=n=>V('R',n),est=()=>S.m; // est: 0, abierto; 1, corto; 2, carga
ayFue(SRC,'Alimenta el circuito que va a entregar la potencia. Su tensión se elige una vez, entre 5 y 15 V, y no se vuelve a tocar: si cambiara a mitad de la práctica, los puntos de la curva no serían del mismo circuito.',{
 v:'Con él se elige la tensión al empezar. Con más tensión todas las potencias son mayores, pero el máximo sale para la misma '+RE+'. Su escala solo orienta: lo que se anota es la '+VT+' que mide el voltímetro.',
 a:'No se toca en esta práctica. La fuente no deja pasar más corriente que la que marca, y aquí pasan unos miliamperios, también en «Corto». Con el mando a cero, la fuente no da tensión.',
 la:'Si se enciende, la fuente está limitando la corriente y ya no mantiene su tensión: lo que se mida entonces no vale. Con este circuito solo pasa si el límite está a cero.',
 'p n':'Es la que usa el circuito. La corriente sale por el borne rojo, pasa por las resistencias y la caja, y vuelve por el azul. Los electrones, que tienen carga negativa, se mueven en sentido contrario.',
 ac:'No se usa en esta práctica: el circuito necesita una tensión que no cambie con el tiempo, y la de aquí es alterna.'});
/* ----- los dos polímetros ----- */
ayPol('am',AM,{n:'Polímetro naranja',t:'Amperímetro',i:est,d:['Ahora marca cero: con «Abierto» la caja está desconectada y no pasa corriente. Se usa en los otros dos pasos, para medir '+IC+' y la corriente de cada '+RE+'.','Mide '+IC+', la corriente de cortocircuito: con la caja a 0 Ω, A y B quedan unidos. Con ella y con '+VT+' se obtiene la resistencia de Thévenin, '+RT+'.','Mide '+I+', la corriente que recibe la caja. Multiplicada por la tensión '+VAB+' da la potencia, '+PS+'. Va en serie: toda la corriente de la caja pasa antes por él.']},{
 lcd:ayLcd(AM,'Aquí se lee '+I+' en cada fila de la tabla y, en «Corto», '+IC+'.',AYNO),
 sel:'Para '+I+' tiene que estar en A⎓. Al dar a '+RE+' valores de 0,1 a 10 veces '+RT+', la corriente cambia mucho: hay que ir eligiendo el alcance más pequeño en el que quepa, que da más cifras.',
 bmA:'Por aquí entra la corriente que viene del punto A. El amperímetro añade al circuito solo 1 Ω, así que la corriente casi no cambia por medirla.',
 bC:'Por aquí sale hacia la caja la misma corriente que ha entrado por mA.',
 bV:'No se usa en este polímetro. Con el cable aquí sería un voltímetro, de 10 MΩ, en serie con la caja, y casi no pasaría corriente.',
 b10:'No se usa en esta práctica: es para corrientes de amperios, y las de este circuito son de miliamperios.'});
ayPol('vm',VM,{n:'Polímetro azul',t:'Voltímetro',i:est,d:['Mide '+VT+': sin nada conectado entre A y B no pasa corriente, y la tensión que hay entre los dos puntos es la de Thévenin.','Marca casi cero: con la caja a 0 Ω no queda tensión entre A y B. Por eso en «Corto» la caja no recibe potencia, aunque la corriente sea la mayor posible.','Mide '+VAB+', la tensión en la caja. Multiplicada por la corriente '+I+' da la potencia que recibe, '+PS+'. Va en paralelo, de un borne de la caja al otro.']},{
 lcd:ayLcd(VM,'Aquí se lee '+VAB+' en cada fila de la tabla y, en «Abierto», '+VT+'.',AYNO),
 sel:'Para '+VAB+' tiene que estar en V⎓. La tensión sube con '+RE+', así que hay que ir pasando a un alcance mayor: si no cabe, en la pantalla queda solo un 1.',
 'bV bC':['Bornes de la tensión','Van a los dos bornes de la caja. Por dentro, entre los dos, hay 10 MΩ: por el polímetro se desvía tan poca corriente que la de la caja no cambia.'],
 bmA:'No se usa en este polímetro. Con el cable aquí sería un amperímetro, de 1 Ω, entre los dos bornes de la caja, y la dejaría en cortocircuito.'});
/* ----- la caja ----- */
ayCaj(CAJ,{i:est,d:['Es la carga, '+RE+'. Con «Abierto» está desconectada: así se mide la tensión que da el circuito cuando no entrega corriente, '+VT+'.','Con todos los interruptores arriba vale 0 Ω y deja A y B en cortocircuito. Así se mide la corriente '+IC+'.','Es la carga, '+RE+': la resistencia a la que el circuito entrega la potencia. Se le dan 21 valores, de 0,1 a 10 veces '+RT+', para ver con cuál recibe más potencia.']},
 (n,on)=>/k|M/.test(n)&&parseInt(n)*(n.includes('M')?1000:1)>=10?'Se queda en FUERA. El valor más grande de la tabla, 10 veces '+RT+', no llega a 10 kΩ, así que las tres columnas de la izquierda no hacen falta.':{i:()=>AUGON&&on()&&S.m>0?1:0,d:['Abajo, en DENTRO, suma '+n+' a '+RE+'; arriba, en FUERA, no cuenta. Cada valor de la tabla se forma con varios: 730 Ω son 400 + 300 + 20 + 10.','Abajo, en DENTRO, suma '+n+' a '+RE+'. El brillo representa la potencia que disipa su resistencia: una parte de la que recibe la caja.']},{
 pre:'Indica cuánto puede apartarse '+RE+' del valor puesto: un 1 %, más unos 0,3 Ω de los contactos, que solo se notan en los valores más pequeños de la tabla.',
 bt:'No se usa en esta práctica: está unido a la carcasa de la caja, no a sus resistencias.'});
{const r={t:'Clavijas del borne rojo',i:()=>S.m===0?0:1,d:['Están fuera, y la caja, desconectada del punto A. La verde sigue enchufada en la amarilla: por eso el voltímetro mide la tensión de A, que ahora es '+VT+'.','Unen la caja con el punto A: la amarilla trae la corriente y la verde lleva la tensión al voltímetro. Con «Abierto» salen las dos, para medir '+VT+'.']};aySue('cy',()=>[TOR.B],r);aySue('cg',()=>[TOR.G.B],r);
 const n=['Clavijas del borne negro','Unen la caja con el punto B: por la negra vuelve la corriente a la placa, y la verde va al voltímetro. Con la verde aquí, el voltímetro mide justo en la caja, sin contar lo que se pierda en los cables.'];aySue('ck',()=>[GK.B],n);aySue('cn',()=>[GN.B],n)}
/* ----- la placa ----- */
ayPla(PLA,['Placa con el circuito','Aquí está el circuito que entrega la potencia: la fuente con seis resistencias. Visto desde A y B equivale a una sola fuente, '+VT+', con una resistencia interna, '+RT+'. Por eso, antes de nada, se miden las dos.'],{V:{c:[34],h:'f'},M:{c:[41],h:'f'},A:{c:[48,54],h:'f'},B:{ti:[1,0]}},{
 V:['Entrada del circuito','Aquí entra la corriente de la fuente y se reparte entre '+Rn(1)+' y '+Rn(4)+'. Los cinco agujeros de una columna están unidos por dentro: todo lo que se enchufa en ella es el mismo punto.'],
 M:['Punto central','Aquí se juntan '+Rn(1)+', '+Rn(2)+' y '+Rn(3)+'. Es un punto interior del circuito: la caja no se conecta a él, sino entre A y B.'],
 A:['Punto A','Es uno de los dos puntos entre los que se conecta la caja. De aquí sale, por la pinza amarilla, la corriente '+I+' que va al amperímetro y a la caja.'],
 B:['Punto B','Es el otro punto entre los que se conecta la caja. A esta fila, unida por dentro, vuelven la corriente de la caja y la de '+Rn(2)+', '+Rn(5)+' y '+Rn(6)+', y de aquí regresan a la fuente.'],
 pue:'Une dos columnas para que las dos sean el punto A, porque a él llegan cuatro resistencias y la pinza amarilla.',
 col:'Sus cinco agujeros están unidos por dentro. Así se hacen los puntos del circuito: lo que va a un mismo punto se enchufa en la misma columna.',
 ran:'A un lado y a otro, los agujeros no están unidos. '+Rn(2)+', '+Rn(5)+' y '+Rn(6)+' la cruzan para llegar a la fila del punto B.'});
/* ----- la hoja ----- */
AYP.hoj={gr:1,t:'Esquema del circuito',m:()=>HOJ.W,B:()=>[HOJ.B],i:est,d:['Con «Abierto», la caja, '+RE+', está desconectada, y entre A y B solo queda el voltímetro.','Con «Corto», la caja, '+RE+', vale 0 Ω y une A con B.','El amperímetro va en serie con la caja, '+RE+', y el voltímetro, en paralelo.'].map(t=>'Es el circuito de la mesa, con cada cable de su color: sirve para comprobar las conexiones una a una. '+t)};
ayPon('hoj',{iz:{b:[-72,-2,-38.5,18.6,8,45],mi:2.1},de:{b:[19.2,-2,-13,72,8,38.5],mi:2.1}},{
 iz:['Lo que entrega la potencia','La fuente y las seis resistencias. Visto desde A y B, todo esto equivale a una sola fuente, '+VT+', en serie con una resistencia, '+RT+'.'],
 de:['Lo que la recibe, y cómo se mide','La caja, '+RE+'. El círculo naranja es el amperímetro, que da la corriente '+I+', y el azul, el voltímetro, que da la tensión '+VAB+'. Su producto es la potencia.']});
['Une la entrada con el punto central.','Va del punto central a B: por ella vuelve a la fuente parte de la corriente sin pasar por la caja.','Une el punto central con A.','Une directamente la entrada con A.','Va de A a B, en paralelo con la caja: una parte de la corriente pasa por ella y no por la caja.','Va de A a B, en paralelo con la caja: una parte de la corriente pasa por ella y no por la caja.'].forEach((d,i)=>aySue('r'+(i+1),()=>[RR[i].B],{t:'Resistencia '+Rn(i+1),v:()=>ayOh(RNO[i])+' ± 5 %',d:d+' Las seis, junto con la fuente, determinan '+VT+' y '+RT+', de los que depende la potencia que recibe la caja. '+ayTa(RNO[i])}));
/* ----- los cables, cada uno con su pinza ----- */
const cab=(id,H,k,p,T,o=1)=>{const q=o?ayAu(T,AYCOR,()=>(H===HF?COF:COM_).L[k].q.visible):T;ayCab(id,H,k,q);if(p)aySue('p'+p,()=>[PZ[p].B],q)};
cab('wr',HF,'R','r',['De la fuente al circuito','Lleva a la entrada toda la corriente que da la fuente. A la caja solo llega una parte, la que mide el amperímetro; el resto vuelve por '+Rn(2)+', '+Rn(5)+' y '+Rn(6)+'.']);
cab('wb',HF,'B','b',['Vuelta a la fuente','Cierra el circuito: por él regresa a la fuente toda la corriente, la de la caja y la de las resistencias. Si se soltara, los dos polímetros marcarían cero.']);
cab('w1',HM,'Y1','y',['Del punto A al amperímetro','Une el punto A con el amperímetro, que está en serie con la caja: la corriente que marca es la misma que pasa por ella.']);
cab('w2',HM,'Y2','',{t:'Del amperímetro a la caja',i:()=>S.m===0?0:1,d:['Lleva a la caja la corriente que mide el amperímetro. Ahora su clavija está fuera, y no pasa corriente.','Lleva a la caja la corriente que acaba de medir el amperímetro.']});
cab('wk',HM,'K','k',['De la caja al punto B','Por él vuelve al circuito la corriente que ha pasado por la caja. Es la misma que ha entrado: la caja no gasta corriente, lo que recibe es energía.']);
for(const k of['G1','G2'])cab('w'+k,HM,k,'',['Cables del voltímetro','Llevan al voltímetro la tensión que hay entre los dos bornes de la caja. Por ellos no pasa casi corriente, así que no cambian la que mide el amperímetro.'],0);
ayCir({sv:'src.v',re:'caj'})}
