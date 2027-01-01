/* ================= la escena: mesa y luz ================= */
// en el móvil, la fuente va detrás de la correa, entre la celda y el motor, y no más a la derecha: así la celda se ve más grande
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const ZF=-.0192,TH=.028; // canto de la mesa, por delante, y grosor del tablero: el cojinete y el motor se sujetan a él con mordazas
const SCN={tbl:{x0:-1.05,x1:1.25,z0:-.85,z1:ZF},tres:1180,mesa:{alb:[.170,.242,.330],col:'#7489a0'},fov:40,edge:{z:ZF,t:TH},ty:.18,piv:[0,0,.10,.47]};
