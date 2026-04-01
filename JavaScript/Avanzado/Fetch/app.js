const cargarTXTBtn = document.querySelector("#cargarTXT");

cargarTXTBtn.addEventListener('click', obtenerDatos);

function obtenerDatos () {
    const url = './data/data.txt'
    fetch(url)
        .then( resolve => {
            console.log(resolve);
            return resolve.text();
        })
        .then( datos => {
            console.log(datos);
        })
        .catch( error => {
            console.log(error);
        })
}