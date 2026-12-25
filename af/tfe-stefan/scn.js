/* ================= la escena: mesa azul de canto negro y pared de paneles, como en el laboratorio de Termodinámica ================= */
//@@FILE cua_luz.js
//@@FILE tfe_tono.js
Object.assign(CULUZ.mesa,AZUL);
const MESAZ=CULUZ.mesa.col===AZUL.col,SCN={get mesa(){return CULUZ.pon()},tbl:{x0:-1.02,x1:1.02,z0:-.53,z1:.50},ty:.08,piv:()=>TALL?[.0,.05,.02,.20]:[LY().ban[0]+.02,LY().ban[1]+.12,.03,.24],manga:MESAZ?null:[.33,.42,.54],panel:{x:-.06,y:.100,t:[[.215,.196]],tv:[]}}; // la manga: blanca sobre la mesa azul; sobre la blanca no se vería, y entonces es azul
