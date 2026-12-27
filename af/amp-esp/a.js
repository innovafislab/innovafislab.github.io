paredLab();/* la pared de azulejo, la del motor */ /* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,bobinas( ,tuboHaz( ,fuente( ,fuente3( ,polimetro( )
// Bobinas de Helmholtz con el tubo de haz filiforme, sujeto a ellas por los dos cuellos. YT: altura del eje del tubo
const YT=.1620,BOB=bobinas('bob',{tubo:[YT,TB.rc],cl:{di:['r',-90],dd:['b',-90],ti:['b',-90],td:['b',-90]}});
const TUB=tuboHaz(BOB,YT,{K:['k',-90],W:['b',-90],A:['r',-90],H1:['y',-90],H2:['y',-90]});
// fuente de las bobinas (0…18 V, 0…5 A) y fuente del tubo: 0…50 V, cilindro de Wehnelt; 0…300 V, ánodo; 6,3 V, caldeo
const FL=fuente({k:'fl',cl:{p:['r',-150],n:['b',-120]}});
const FR=fuente3({k:'fr',cl:{p2:['k',-60],n2:['b',-130],p3:['r',-120],n3:['k',-150],te:['k',-120],h1:['y',-55],h2:['y',-130]},enc:{vr:['p3','r',-100],la:['n3','k',-30],vb:['n3','b',-110],kk:['te','k',-60]}});
const DA=polimetro({k:'da',col:'am',pos:'DCA10',cl:{'10A':['r',-120],COM:['r',-60]}}),DV=polimetro({k:'dv',col:'az',pos:'DCV200',cl:{V:['r',-60],COM:['b',-110]}});
/* ================= los cables ================= */
// Bobinas, en serie con el amperímetro: c1, + de la fuente al amperímetro; c2, a la bobina de delante; c3, de esta a la de detrás; c4, − de la fuente. Tubo: a, ánodo; w, cilindro de Wehnelt; k, cátodo; h1 y h2, caldeo; j y l, puentes entre bornes de la fuente; vr y vb, voltímetro
const HZ=haz(SC,{c1:['r',130],c2:['r',130],c3:['b',130],c4:['b',150],a:['r',130],w:['b',130],k:['k',130],h1:['y',130],h2:['y',130],j:['k',60],l:['k',60],vr:['r',130],vb:['b',130]}),HR=haz(SC,{RL:['s',110],RR:['s',110]},{r:.0031});
/* ================= rótulos en la mesa ================= */
const RT={da:mesaT(0,0,0,'INTENSIDAD I','en las bobinas',.250),dv:mesaT(0,0,0,'TENSIÓN V','de aceleración',.250)};
/* ================= lo que se mueve ================= */
mueven();
