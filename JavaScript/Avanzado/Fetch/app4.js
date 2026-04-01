const cargarBtn = document.querySelector("#cargarAPI");

cargarBtn.addEventListener('click', cargarDatos)

function cargarDatos () {
    const url = 'https://picsum.photos/list';
    fetch(url)
        .then( resolve => {
            return resolve.json();
        })
        .then( data => {
            console.log(data);
        })
}