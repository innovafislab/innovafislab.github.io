/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// Eje x: el camino de la luz. La placa está en XE; la pantalla, a la distancia a de ella
const XB=-.720,XE=XB+.240,YAX=.280,AMN=400,AMX=1600; // centro del banco, plano de la placa, altura del haz y distancias que admite la mesa (mm)
const SCN={viv:.10,get mesa(){return CULUZ.pon('madera')},tbl:{x0:-1.190,x1:1.290,z0:-.360,z1:.340},ty:.08,tres:1280,piv:()=>[XE+.30,0,.02,.30],lab:{az:298,el:14,p:.42}};
