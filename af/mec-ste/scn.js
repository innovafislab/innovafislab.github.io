/* ================= la escena: mesa y luz ================= */
// plt, yp: la zona que barre el disco al oscilar y la altura de su cara de arriba, con su propia luz, que no gira con él
const SCN={tbl:{x0:-.50,x1:.53,z0:-.43,z1:.285},edge:{z:.285,t:.036},ty:.10,piv:[.115,0,.05,.24],luz:{reb:[.30,.10],sigue:true},mesa:{alb:[.345,.430,.610],col:'#9fb0cd'},plt:{x0:-.175,x1:.405,z0:-.290,z1:.290},yp:.2000,luzp:()=>DESK.more()};
