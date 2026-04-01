// crear un programa que almacene libros de una biblioteca

class Libro {
    constructor(titulo, autor, isbn, disponibilidad) {
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this.disponibilidad = disponibilidad;
    }
}

class Usuario {
    constructor(nombre, usuarioId) {
        this.nombre = nombre;
        this.usuarioId = usuarioId;
        this.librosPrestados = []; // Inicializa como un array vacío para cada usuario
    }

    prestar(nombre, isbn) {
        let libroEncontrado = libros.find(element => element.isbn === isbn);
        if (libroEncontrado) {
            if (libroEncontrado.disponibilidad) {
                this.librosPrestados.push(libroEncontrado);
                libroEncontrado.disponibilidad = false; // Cambia disponibilidad a false
                console.log("El libro se ha prestado exitosamente.");
            } else {
                console.log("Libro no disponible para préstamo.");
            }
        } else {
            console.log("Libro no encontrado.");
        }
    }

    devolver(isbn) {
        let libroEncontrado = this.librosPrestados.find(element => element.isbn === isbn);
        if (libroEncontrado) {
            libroEncontrado.disponibilidad = true; // Cambia disponibilidad a true
            let index = this.librosPrestados.indexOf(libroEncontrado);
            this.librosPrestados.splice(index, 1); // Elimina libro de la lista de prestados
            console.log("Libro devuelto exitosamente.");
        } else {
            console.log("Libro no encontrado en los libros prestados.");
        }
    }
}

// Listas para almacenar libros y usuarios
let libros = [];
let usuarios = [];
let nombre, autor, isbn, usuario;
let nuevoLibro, nuevoUsuario, idUsuario, usuarioExistente;
let libroExistente;

let opc = 0;
do {
    console.log("-----------------BIBLIOTECA-----------------");
    console.log("1. Agregar Libro");
    console.log("2. Agregar Usuario");
    console.log("3. Solicitar Libro");
    console.log("4. Devolver Libro");
    console.log("5. Salir");
    opc = parseInt(prompt("Opcion: "));

    switch (opc) {
        case 1:
            console.log("--------Agregar Libro--------");
            nombre = prompt("Ingrese el titulo del libro: ");
            autor = prompt("Ingrese el nombre del autor: ");
            isbn = parseInt(prompt("Ingrese el ISBN: "));
            nuevoLibro = new Libro(nombre, autor, isbn, true);
            libros.push(nuevoLibro);
            console.log("Libro agregado exitosamente.");
            break;
        case 2:
            console.log("--------Agregar Usuario--------");
            nuevoUsuario = prompt("Ingrese el nombre del Usuario: ");
            idUsuario = parseInt(prompt("Ingrese su Id Usuario: "));
            usuarioExistente = usuarios.find(element => element.usuarioId === idUsuario);
            if (usuarioExistente) {
                console.log("Id de Usuario existente.");
            } else {
                let creandoUsuario = new Usuario(nuevoUsuario, idUsuario);
                usuarios.push(creandoUsuario);
                console.log("Usuario agregado exitosamente.");
            }
            break;
        case 3:
            console.log("--------Solicitar Libro--------");
            idUsuario = parseInt(prompt("Ingrese el ID Usuario: "));
            usuarioExistente = usuarios.find(element => element.usuarioId === idUsuario);
            if (usuarioExistente) {
                console.log("Usuario encontrado exitosamente.");
                isbn = parseInt(prompt("Ingrese el ISBN del libro: "));
                usuarioExistente.prestar(usuarioExistente.nombre, isbn);
            } else {
                console.log("Usuario inexistente.");
            }
            break;
        case 4:
            console.log("--------Devolver Libro--------");
            idUsuario = parseInt(prompt("Ingrese el ID Usuario: "));
            usuarioExistente = usuarios.find(element => element.usuarioId === idUsuario);
            if (usuarioExistente) {
                isbn = parseInt(prompt("Ingrese el ISBN del libro: "));
                usuarioExistente.devolver(isbn);
            } else {
                console.log("Usuario inexistente.");
            }
            break;
        case 5:
            console.log("--------Saliendo--------");
            break;
        default:
            console.log("Opcion no valida.");
    }
} while (opc != 5);
