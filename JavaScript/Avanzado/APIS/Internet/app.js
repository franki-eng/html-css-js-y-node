window.addEventListener('online', actualizarEstado);
window.addEventListener('offline', actualizarEstado);

function actualizarEstado () {
    const estado = navigator.onLine;
    if(estado){
        console.log("Tienes conexion a internet");
    }
    else{
        console.log("No tienes acceso a internet");
    }
}

actualizarEstado();