const fullScreen = document.querySelector("#abrirPantallaCompleta");
const exitFullScreen = document.querySelector("#salirPantallaCompleta");

fullScreen.addEventListener('click', pantallaCompleta);
exitFullScreen.addEventListener('click', salirPantallaCompleta);

function pantallaCompleta () {
    document.documentElement.requestFullscreen();
}

function salirPantallaCompleta () {
    document.exitFullscreen();
}