// creando un array con objetos y que pueda buscar las notas de cada uno
// creando un programa que pueda añadir las notas de alumnos y que pueda buscar los alumnos por sus nombre
// y mostrar sus notas
console.log("¿Qué opción desea realizar?");
console.log("1. Añadir Alumno");
console.log("2. Buscar alumno");

// Recuperar la lista de alumnos de LocalStorage o inicializarla si no existe
let listaAlumnos = JSON.parse(localStorage.getItem('listaAlumnos')) || [];

let opc = parseInt(prompt("Opción: "));  // Convertir a número

switch(opc){
    case 1:
        let cantidadAlumnos = parseInt(prompt("Ingrese la cantidad de alumnos que desea añadir"));

        for(let i = 0; i < cantidadAlumnos; i++) {
            let nombre = prompt("Ingrese el nombre del alumno #" + (i + 1));
            let numberNotes = parseInt(prompt("Ingrese la cantidad de notas de " + nombre + " : "));
            
            let notas = [];
            for(let j = 0; j < numberNotes; j++) {
                let nota = parseFloat(prompt("Ingrese la nota #" + (j + 1) + " : "));
                notas.push(nota);
            }

            // Crear el objeto Alumno y añadirlo a la lista
            let alumno = { nombre: nombre, notas: notas };
            listaAlumnos.push(alumno);
        }

        // Guardar la lista de alumnos actualizada en LocalStorage
        localStorage.setItem('listaAlumnos', JSON.stringify(listaAlumnos));
        break;

    case 2:
        let nombreBusqueda = prompt("Ingrese el nombre del alumno que desea buscar");
        let encontrado = false;

        for(let alumno of listaAlumnos) {
            if(alumno.nombre === nombreBusqueda) {
                console.log("Alumno encontrado:");
                console.log("Nombre: " + alumno.nombre);
                console.log("Notas: " + alumno.notas.join(", "));
                encontrado = true;
                break;
            }
        }

        if(!encontrado) {
            console.log("Alumno no encontrado");
        }
        break;

    default:
        console.log("Opción no válida");
}








