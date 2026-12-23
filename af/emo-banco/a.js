const HEL=helmholtz('hel',{cl:{i1:['r',-112],i2:['b',-68],d1:['r',-112],d2:['r',-68]}}),BAL=balanza('tor',{cl:{a:['r',-90],b:['b',-90]},tri:-1.05});
const SRC=fuente({k:'src',cl:{p:['r',-118],n:['b',-78]}}),STT=fuenteT({k:'stt',cl:{p:['r',-118],n:['b',-78]}}),A1=polimetro({k:'a1',pos:'DCA10',cl:{'10A':['r',-168],COM:['r',-12]}}),A2=polimetro({k:'a2',pos:'DCA10',cl:{'10A':['r',-168],COM:['r',-12]}});
const ES_=ESP.map((_,i)=>espiraE('es'+i,i));
const AC=.96,ZC=-.02;HEL.sit(0,ZC,AC);BAL.sit(0,ZC,AC-Math.PI/2);SRC.sit(-.375,-.10,.2);STT.sit(.42,-.06,-.22);A1.sit(-.30,.16,.06);A2.sit(.37,.15,-.1);
const pon_=(O,m)=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};
pon_(ES_[0],mul(BAL.W,MX(0,TB.yh,0,0,Math.PI/2+1.2)));BAL.orienta(1.2);
[[.10,.30],[.145,.285],[.19,.27],[.225,.25]].forEach(([x,z],j)=>pon_(ES_[j+1],ES_[j+1].pie(x,z,.6)));
const HZ=haz(SC,{A:['r']});
