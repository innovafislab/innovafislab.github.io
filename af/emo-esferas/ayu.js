/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const V1=ayS('V',1),V2=ayS('V',2),Q=ayS('Q'),C=ayS('C'),Ca=ayS('C','ca'),AP={},L={},p=()=>S.part;
/* ----- fuente de alta tensión ----- */
{const e=ayEn(()=>mul(SAT.W,SAT.F)),x=v=>atX(v)*1e3,y=v=>atY(v)*1e3;
 ayAp(AP,L,'sat',{n:'Fuente de alta tensión',p:[SAT.g,PZ.ph.g,()=>S.part?[PZ.pr.g,PZ.pb.g,PZ.pf.g]:[]],i:p,d:['Da la tensión '+V2+', de 1 a 10 kV, a la que se carga la esfera. Se apaga antes de medir, para que el cable de alta tensión, que está cerca, no cambie la carga que se mide.','Da la tensión '+V2+' de la esfera interior, de 100 a 1000 V. Se apaga antes de medir, para que esa tensión no cambie la carga que se lleva al amplificador.']});
 L.sV={a:'sat',p:['sat','bV'],z:ayO(e,x(AT.kn[0]),y(AT.kn[1]),35,28),i:p,t:'Mando de la tensión',d:['Con él se elige '+V2+': de 1 kV en 1 kV, hasta 10 kV. Después de cada cambio hay que descargar la esfera y volver a cargarla.','Con él se elige '+V2+': de 100 V en 100 V, hasta 1000 V. Más tensión dañaría el polímetro naranja.']};
 L.sP={a:'sat',z:ayR(e,x(AT.dis[0]),y(AT.dis[1]),AT.dis[2]+6,AT.dis[3]+6,4),i:p,t:'Pantalla',d:['Aquí se lee '+V2+', en kilovoltios.','En esta parte no se usa: solo aprecia 0,1 kV, y aquí '+V2+' no pasa de 1 kV. Se lee en el polímetro naranja.']};
 L.sS={a:'sat',p:['sat','ssw'],z:ayO(e,x(AT.sw[0]),y(AT.sw[1]),18,22),t:'Selector de la pantalla',d:'Elige entre qué dos tomas mide la pantalla. En la parte I va en el centro, para medir entre la de arriba y la de abajo, donde hay hasta 10 kV.'};
 L.sT={a:'sat',z:ayR(e,x(AT.hx),y((AT.hy[0]+AT.hy[2])/2),30,AT.hy[0]-AT.hy[2]+30,80),i:p,t:'Tomas de alta tensión',d:['De la de arriba sale la tensión, hacia la caja de las resistencias. La de abajo, el polo negativo, está unida a tierra: '+V2+' se mide respecto a ella.','De la del centro sale la tensión, hacia la caja de las resistencias. La de abajo, el polo negativo, está unida a tierra: '+V2+' se mide respecto a ella.']}}
/* ----- lo que se carga ----- */
AP.esf={n:'Esferas metálicas'};
L.es={a:'esf',p:()=>ESM[S.sel].g,si:()=>!S.part,t:'Esfera que se mide',v:()=>S.sel?'<i>R</i> = 6 cm':'<i>R</i> = 1 cm',d:'Es el conductor cuya capacidad '+C+' se busca. Al ponerla a la tensión '+V2+' toma una carga '+Q+' = '+C+' '+V2+', y esa carga es lo que se mide. Su varilla es aislante, para que no se escape.'};
L.eo={a:'esf',p:()=>ESM[1-S.sel].g,si:()=>!S.part,t:'La otra esfera',d:'Se mide igual, con las mismas tensiones. Al comparar las capacidades de las dos, de 1 cm y 6 cm de radio, se ve cómo depende '+C+' del tamaño. Al tocarla pasa a ser la que se mide.'};
L.ep={a:'esf',p:ESM.map(o=>o.g),si:()=>!!S.part,t:'Esferas de la parte I',d:'En esta parte no se usan. Son los dos conductores cuya capacidad se mide en la parte I.'};
ayAp(AP,L,'cav',{n:'Condensador esférico',p:[CAV.g],i:p,d:['Es de la parte II. Lo forman una esfera pequeña y, alrededor, otra hueca hecha con dos hemisferios.','Es lo que se estudia: una esfera pequeña dentro de otra hueca, hecha con dos hemisferios. La de dentro, a la tensión '+V2+', hace que la de fuera, unida a tierra, tome una carga igual y de signo contrario.']});
L.pap={a:'cav',p:[CAV.g],z:zCil('y',HM.yc+HM.R-.0060,HM.yc+HM.R+.0650,.0110,0,0,()=>({matrixWorld:CAV.WT})),t:'Papel de aluminio',d:'Está unido a tierra y rodea el hilo que lleva la tensión a la esfera interior. Así la esfera exterior solo nota la carga de la interior, y no la del hilo.'};
L.tub={a:'cav',p:[CAV.g],z:zCil('y',HM.yc+HM.R+.0650,HM.yt+.0200,.0110,0,0,()=>({matrixWorld:CAV.WT})),t:'Tubo con el hilo de cobre',d:'El hilo sostiene la esfera interior y le lleva la tensión '+V2+'. El tubo lo aísla de la esfera exterior, por la que pasa sin tocarla.'};
/* ----- protección y clavijas que se llevan en la mano ----- */
AP.cja={n:'Resistencias de protección',p:[CJA.g],d:'Son dos, de 10 MΩ, entre la fuente y la clavija verde. Hacen que, si se toca la alta tensión, la corriente sea pequeña. Para cargar la esfera no estorban, porque la carga es muy pequeña.'};
AP.cla={n:'Clavijas que tocan la esfera'};
L.pg={a:'cla',p:[PZ.pg.g],i:p,t:'Clavija verde',d:['Lleva la alta tensión. Toca un momento la esfera, que queda a la tensión '+V2+', y se retira: la carga '+Q+' se queda en ella. Es lo que hace «Cargar esfera».','Lleva la tensión '+V2+' a la esfera interior. En esta parte se queda enganchada al hilo de cobre.']};
L.py={a:'cla',p:[PZ.py.g],i:p,t:'Clavija amarilla y verde',d:['Está unida a tierra. Toca la esfera antes de cada medida para quitarle la carga que le quede, y que todas empiecen desde cero.','Está unida a tierra. Al tocar la esfera exterior, deja que tome de la tierra la carga que atrae la interior; al retirarla, esa carga ya no se puede ir. Es la que se mide.']};
L.pn={a:'cla',p:[PZ.pn.g],t:'Clavija negra',d:'Recoge la carga. Al tocar la esfera, casi toda pasa al condensador del amplificador, que tiene una capacidad mucho mayor. Es lo que hace «Medir carga».'};
/* ----- amplificador ----- */
ayAmp(AP,L,AMP,{ap:{n:'Amplificador',d:'Sirve para medir una carga tan pequeña. La que trae la clavija negra queda en su condensador, a una tensión '+V1+', y el amplificador da esa tensión a su salida sin dejar que la carga se escape.'},
 ent:{z:(e,x,y)=>ayR(e,x(-45),y(19.8),36,42,40,5),t:'Condensador de la entrada',d:'Tiene una capacidad conocida, '+Ca+' = 10 nF, mucho mayor que la de la esfera. Recibe casi toda la carga, y por la tensión a la que queda, '+V1+', se sabe cuánta es: '+Q+' ≃ '+Ca+' '+V1+'.'},
 bo:{t:'Botón blanco',d:'Vacía el condensador de la entrada. Se aprieta antes de cada medida, para que '+V1+' empiece en cero. Al pulsar «Poner a tierra» ya se hace a la vez.'},
 mo:{t:'Electrómetro o deriva baja',v:()=>S.mo?'deriva baja':'electrómetro',d:'Va en electrómetro: la entrada casi no deja pasar corriente, y la carga se queda en el condensador mientras se lee. En la otra posición se iría en un instante.'},
 ze:{t:'Cero',d:'Se corrige con él si, después de apretar el botón blanco, el polímetro azul no marca cero.'},
 ga:{t:'Amplificación',v:()=>'× 10<sup>'+S.ga+'</sup>',d:'Va en 10<sup>0</sup>, es decir, en 1: a la salida hay la misma tensión que en el condensador, y '+V1+' se lee tal cual.'},
 tc:{t:'Constante de tiempo',d:'Suaviza la lectura: cuanto mayor es, menos tiembla la última cifra y más tarda en llegar a su valor. En la práctica no hace falta tocarla.'}});
/* ----- polímetros ----- */
ayPol(AP,L,MV1,{n:'Polímetro azul',i:p,d:['Mide '+V1+', la tensión a la salida del amplificador. Se anota junto a '+V2+', y con ella se calcula la carga que tenía la esfera.','Mide '+V1+', la tensión a la salida del amplificador, y con ella se calcula la carga. En esta parte sale negativa, porque la esfera exterior toma carga negativa.']},
 {sel:{d:'Va en V⎓. El alcance de 20 V vale para la esfera de 6 cm. Con la de 1 cm y con el condensador esférico, '+V1+' es menor, y en el de 2 V se lee una cifra más.'}});
ayPol(AP,L,MV2,{n:'Polímetro naranja',i:p,d:['En esta parte no se usa: '+V2+' es de miles de voltios y lo dañaría. Se conecta en la parte II.','Mide '+V2+', la tensión de la esfera interior. Aprecia 1 V, mucho mejor que la pantalla de la fuente, pero no aguanta más de 1000 V.']});
/* ----- cables ----- */
AP.cab={n:'Cables'};
L.ch=Object.assign(ayCa(HZ,'H','G'),{a:'cab',t:'Cables de la alta tensión',d:'Llevan la tensión '+V2+' de la fuente a las resistencias de protección, y de ellas a la clavija verde.'});
L.ct=Object.assign(ayCa(HZ,'J','Y'),{a:'cab',t:'Cables de tierra',d:'Unen el polo negativo de la fuente y la clavija amarilla y verde con la toma de tierra. La tierra es el cero desde el que se mide '+V2+', y a ella va la carga cuando se descarga la esfera.'});
L.cn=Object.assign(ayCa(HN,'N'),{a:'cab',t:'Cable de medida',d:'Lleva la carga de la esfera al amplificador. Es coaxial: la malla que lo rodea, unida a tierra, evita que las cargas cercanas cambien la medida.'});
L.cr=Object.assign(ayCa(HZ,'R1','R2'),{a:'cab',t:'Salida del amplificador',d:'Llevan al polímetro azul la tensión '+V1+', la misma que hay en el condensador de la entrada.'});
L.cv=Object.assign(ayCa(HP,'V1','V2'),{a:'cab',si:()=>!!S.part,t:'Cables del polímetro naranja',d:'Lo ponen entre la toma del centro de la fuente y tierra. Así mide '+V2+', la tensión a la que está la esfera interior.'});
L.cf=Object.assign(ayCa(HP,'F'),{a:'cab',si:()=>!!S.part,t:'Tierra del papel de aluminio',d:'Mantiene a cero el papel de aluminio. Si quedara suelto, el papel tomaría parte de la tensión del hilo y cambiaría la carga de la esfera exterior.'});
ayPon({AP,L,ini:ayIni('Se pone un conductor a una tensión conocida, '+V2+', y se mide la carga que toma, pasándola al condensador del amplificador. Con las dos se obtiene su capacidad.')})}
