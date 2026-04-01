const cargarJSONBtn = document.querySelector("#cargarJson");

cargarJSONBtn.addEventListener('click',obtenerDatos);

function obtenerDatos () {
    fetch('./data/empleado.json')
        .then( resolve => {
            return resolve.json();
        })
        .then( datos => {
            console.log(datos);
        })
}