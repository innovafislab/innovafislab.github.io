/* ================= el paso atrás del historial ================= */
// Al cerrar una capa (la guía, la medida del diámetro) la página deshace su paso en el historial, y eso tarda un poco. Si mientras tanto cambia otra cosa de la página, no se deshace otro paso, que sacaría de la práctica: se espera a que termine y se mira otra vez. En las demás prácticas esto lo pone build.py en la cola; esta es la plantilla de la que la saca (cierra.js)
{const ir=history.go.bind(history);let vu=0;const otra=()=>{vu=0;document.body.classList.toggle('_c')};history.go=k=>{if(vu)return;vu=setTimeout(otra,900);ir(k)};
addEventListener('popstate',e=>{if(!vu)return;clearTimeout(vu);e.stopImmediatePropagation();otra()},true)}
