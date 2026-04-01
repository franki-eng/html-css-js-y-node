const cargarJSONArray = document.querySelector("#cargarJsonArray");
const ubicationInsert = document.querySelector(".container_datos");
const table = document.querySelector(".table");

cargarJSONArray.addEventListener('click', cargarDatos);

function cargarDatos() {
    const url = './data/empleados.json';
    fetch(url)
        .then(resolve => resolve.json())
        .then(data => {
            mostrarDatos(data);
            console.log(data);
        })
        .catch(error => {
            console.log(error);
        });
}

function mostrarDatos(datos) {
    if (table) {
        // Mostrar el contenedor
        ubicationInsert.style.display = 'block';

        // Limpiar el contenido previo de la tabla
        table.innerHTML = '';

        // Crear las filas de la tabla con los datos del JSON
        datos.forEach(dato => {
            const elemento = document.createElement('tr');

            elemento.innerHTML = `
                <td>${dato.nombre}</td>
                <td>${dato.empresa}</td>
                <td>${dato.trabajo}</td>
            `;

            table.append(elemento);
        });
    } else {
        return;
    }
}
