/* ================= el montaje de la foto de la ficha ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,aro( ,sondaH( ,teslametro( ,fuente12( ,polimetro( )
// La misma página sirve a dos laboratorios (…?lab=electromagnetismo): cambian la guía y los puntos marcados en la rejilla
const EMO=new URLSearchParams(location.search).get('lab')==='electromagnetismo';
const BOB=aro('bob',{cl:{1:['k',-90],2:['r',-90]}}),SNO=sondaH('son'),REG=reglaC('reg'),FU=fuente12({k:'fu',cl:{p:['r',-104],n:['b',-76]}}),AMM=polimetro({k:'amm',col:'am',pos:'DCA10',cl:{'10A':['k',-112],COM:['b',-62]}});
// el teslámetro, con la tecla de red, detrás, en su cuerpo aparte para que se pueda pulsar
const TES=(()=>{const g0=new THREE.Group(),g=new THREE.Group(),W=espaldaAZ.sw=new Cuerpo(g);g0.add(g);const O=teslametro({k:'tes'});espaldaAZ.sw=undefined;W.done();g0.applyMatrix4(mul(O.F,MX(0,0,-TE.D,0,Math.PI),MX(...W.sit)));O.g.add(g0);O.SW=W;O.pon=v=>{g.rotation.y=v?.10:-.10;O.B.enc(v)};
 O.detras=()=>{const m=mul(O.W,O.F),n=rumbo(m,0,0,-1);return [hacia(m,.0300,.090,-TE.D),.34,Math.atan2(n.x,n.z),.20]};return O})();
// puntos en los que la ficha pide las dos componentes, [z, ρ] en cm: en Ampliación, uno cada 5 cm; en Electromagnetismo, los de su tabla con ρ positiva (los de ρ negativa salen por simetría)
const FPTS=[];if(EMO){for(const z of[0,10,20])for(const r of[10,20])if(z||r<20)FPTS.push([z,r])}else for(let z=0;z<=RJ.z;z+=5)for(let r=5;r<=RJ.r;r+=5)if(!(r===20&&z===0))FPTS.push([z,r]);
const CUA=rejaM(FPTS,EMO?10:5);
/* ================= los cables ================= */
// P, del + de la fuente a la bobina; M, de la bobina al borne de 10 A del amperímetro; N, de su COM al − de la fuente. S, el de la sonda, hasta el teslámetro; R1 y R2, los de la red
const HZ=haz(SC,{P:['r',150],M:['k',130],N:['b',130]}),HS=haz(SC,{S:['h',170]},{r:.0026,mov:true}),HR=haz(SC,{R1:['n',110],R2:['n',110]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={tes:mesaT(0,0,0,'CAMPO A LO LARGO DEL EJE','B_z, en militeslas',.190,1900),amm:mesaT(0,0,0,'INTENSIDAD','I, en amperios',.150)};
/* ================= lo que se mueve ================= */
SOM.pieza(REG.B);
mueven(SNO.g,REG.g);
