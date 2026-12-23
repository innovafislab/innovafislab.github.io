const HEL=helmholtz('hel',{cl:{i1:['y',-112],i2:['b',-68],d1:['y',-60],d2:['r',-120]}}),MAG=magnetometro('mag'),SON1=sondaAx('sonda'),PSU=fuente({k:'psu',cl:{p:['r',-120],n:['b',-70]}}),TES=teslametro({k:'tes'});
HEL.sit(.02,-.08,.42);{const p=hacia(HEL.W,0,0,0);MAG.sit(p.x,p.z,.42);const q=hacia(HEL.W,.18,0,0);SON1.sit(q.x,q.z,.42)}PSU.sit(-.32,.02,.20);TES.sit(.44,.05,-.20);
const HZ=haz(SC,{A:['r',130]}),HS=haz(SC,{S:['s',160]},{r:.0028});HS.set('S',SON1.cab(),TES.son(),null,{});
