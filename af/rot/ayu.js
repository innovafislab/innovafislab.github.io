/* ================= la ayuda: qué es cada cosa ================= */
// Mientras gira, la celda se señala por el sitio que barre: un aro que siguiera a la celda bailaría tres veces por segundo. Parada, o de frente en «Medir c», por su forma y con lo que lleva impreso
{const quie=()=>D.w<1||enC(),gir=()=>!quie(),corro=(r,y)=>Array.from({length:41},(_,i)=>[r*Math.cos(i*Math.PI/20),y,r*Math.sin(i*Math.PI/20)]),
 dCel='Contiene el agua que gira. Al girar, la superficie del agua toma la forma de una parábola, y de lo que desciende su punto más bajo, <i>c</i>, se obtiene <i>g</i>. Es muy estrecha para que la curva se vea de perfil. Tócala para medir <i>c</i>.',
 dBan='Corta el haz de la barrera de luz en cada vuelta, y así la barrera puede contar las vueltas de la celda.',
 para=k=>{const C=20*k*k,P=[];for(let i=0;i<=28;i++){const x=(i/14-1)*A0,y=.100+C/1000*(3*x*x/(A0*A0)-1);if(y<.290)P.push([x,YB+y,-HD])}return zHilo(P,.0016,ROT)},fl=j=>()=>ARR.filter((o,i)=>i%3===j).map(o=>o.g);
const X=ayCrT({});ayF12v(X,'fue',FU,'prt','sw',['Es la que alimenta el motor.','It is the one that powers the motor.']);
{const z=zCaja(-.0185,.0185,-.0390,-.0190,.0640,.1040,SC,MOM);X.mbo=Object.assign({a:'mot',p:[MOT],z,s:z},AYD('Bornes del motor','Sockets of the motor','Por ellos le llega la tensión continua de la fuente. Con los dos cables cambiados giraría al revés.','The DC voltage of the power supply reaches it through them. With the two leads swapped it would turn the other way.'))}
{const z=s=>ayPfz(SC,PFM,s),q=(k,t,Z)=>{X[k]=Object.assign({a:'bar',p:[BAR],z:Z,s:Z},ayPE(t))};q('bdc',AYPF.dc,[z(PFS.mas),z(PFS.men)]);q('bsa',AYPF.sal,z(PFS.sal));q('bdi',AYPF.dis,z(PFS.dis))}
ayuda({R:{Barrera:'bar',Cronómetro:'cro'},AP:{
 cel:{n:'Celda',sol:true,z:zCil('y',YC,YT+.007,A0+WL,0,0,SC),si:gir,d:dCel},
 ce2:{n:'Celda',p:[ROT],si:quie,d:dCel},
 mot:{n:'Motor',p:[MOT,MPU],d:'Hace girar la celda por medio de la correa. Su velocidad depende de la tensión que recibe de la fuente, y al cambiarla se consigue que el agua descienda más o menos en el centro.'},
 bar:{n:'Barrera de luz',p:[BAR,PFB,PFK],d:'Cuenta las vueltas de la celda. Con el número de vueltas y el tiempo que mide el cronómetro se calcula la velocidad angular <i>ω</i>. Suma una vuelta cada vez que la tira de cinta corta su haz de luz.'},
 fue:{n:'Fuente de alimentación',p:[FU.g],d:'Alimenta el motor con una tensión continua de entre 0 y 12 V. Sirve para elegir la velocidad de giro de la celda: a mayor tensión, el motor gira más deprisa y el agua desciende más en el centro.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide el tiempo que tarda la celda en dar 100 vueltas, del que se obtiene la velocidad angular <i>ω</i>. Se cuentan tantas para que el error al pulsar, de una o dos décimas de segundo, se reparta entre todas.'},
 reg:{n:'Regla',p:[RGL],d:'Mide la anchura interior de la celda, 2<i>a</i>, que interviene en la ecuación con la que se obtiene <i>g</i>. Al tocarla, el motor se para y la regla se coloca sobre la celda.'}},
L:{...X,
 lin:{a:'cel',sol:true,si:quie,z:zCaja(-A0,A0,YL-.0024,YL+.0024,-HD-.001,HD,ROT),t:'Nivel en reposo',d:'Marca la superficie del agua cuando la celda está parada. Es el origen desde el que se mide <i>c</i>, lo que desciende el punto más bajo del agua al girar.'},
 pab:{a:'cel',sol:true,si:quie,z:[1,1.5,2].map(para),t:'Parábolas',d:'Son la forma que tiene la superficie del agua a tres velocidades angulares: <i>ω</i>₀, 1,5 <i>ω</i>₀ y 2 <i>ω</i>₀. Permiten comprobar que el agua que gira forma una parábola, porque a esas velocidades coincide con ellas.'},
 esr:{a:'cel',sol:true,si:quie,n:1,z:zCaja(-.0045,.0105,YB,YB+.0960,-HD-.001,HD,ROT),t:'Escala roja',d:'Sirve para medir <i>c</i>. Da la altura sobre el fondo de la celda, en centímetros, y el nivel en reposo está en 10. Cuando el punto más bajo del agua llega a la marca 9, <i>c</i> = −1 cm.'},
 tar:{a:'cel',sol:true,si:quie,z:zCaja(-.0330,.0350,YB+.1280,YB+.1620,-HD-.001,HD,ROT),t:'Tabla roja',d:'Da, para cada parábola dibujada, lo que desciende el centro del agua y la altura a la que queda sobre el fondo, en centímetros. Es la ecuación de <i>c</i> aplicada a esas tres velocidades.'},
 ban:{a:'cel',sol:true,tam:.05,si:gir,z:zHilo(corro(.0925,FLY-.0015),.0085,SC),t:'Tira de cinta',d:dBan},
 ba2:{a:'cel',p:[FLG],si:quie,t:'Tira de cinta',d:dBan},
 bre:{a:'bar',p:[PFB],t:'Retorno a cero',d:'Pone a cero el contador de vueltas antes de cada medida. El botón «Contar vueltas» lo hace automáticamente.'},
 bco:{a:'bar',p:[PFK],t:'Conmutador',d:'Elige lo que hace la barrera: contar vueltas o medir tiempos. En esta práctica se usa para contar, y el tiempo se mide con el cronómetro.'},
 kv:{a:'fue',p:[FU.V.B],t:'Mando V',d:'Regula la tensión del motor. Se gira hasta que el punto más bajo del agua llega a la marca deseada de la escala roja. Después de cada cambio hay que esperar a que el agua se estabilice.'},
 ka:{a:'fue',p:[FU.A.B],t:'Mando A',d:'Limita la corriente que recibe el motor, para protegerlo. En esta práctica no hace falta cambiarlo. Si el límite es demasiado bajo, se enciende el piloto rojo y la celda gira más despacio.'},
 fpe:{a:'cel',p:fl(0),si:()=>AUGON,n:1,t:'El peso',d:'Fuerza con la que la Tierra atrae cada porción de agua. Es la misma en toda la superficie. De ella depende cuánto desciende el agua, y por eso esta práctica permite medir <i>g</i>.'},
 fce:{a:'cel',p:fl(1),si:()=>AUGON,n:1,t:'La fuerza centrífuga',d:'Fuerza que empuja el agua hacia fuera, vista desde la celda, que gira. Es proporcional a la distancia al eje, y por eso la superficie está más inclinada cuanto más lejos del centro.'},
 fre:{a:'cel',p:fl(2),si:()=>AUGON,n:1,t:'La fuerza <i>R</i>',d:'Fuerza que ejerce el resto del líquido sobre cada porción de la superficie. Es perpendicular a ella y equilibra el peso y la fuerza centrífuga. De esa condición sale la forma de parábola.'},
 pbo:{a:'cel',sol:true,tam:.25,si:()=>AUGON&&!enC(),z:Array.from({length:9},(_,i)=>{const y=r=>LQU.uPc.value+LQU.uPk.value*r*r,a=A0*i/9,b=A0*(i+1)/9;return zCil('y',0,1,1,0,0,SC,()=>MX(0,y(a),0).multiply(new THREE.Matrix4().makeScale(b,Math.max(1e-4,y(b)-y(a)),b)))}),t:'Paraboloide',d:'Superficie que tendría el agua si girase en un recipiente cilíndrico. La celda es tan estrecha que muestra solo un corte de ella, que es la parábola que se estudia.'}}});
}
