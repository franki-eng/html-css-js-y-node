class Trabajadores {
    constructor(id, nombre, cargo) {
        this.id = id;
        this.nombre = nombre;
        this.cargo = cargo;
        this.tareas = []; // Inicializar un array para almacenar tareas del trabajador
    }
}

class TareasTrabajador {
    constructor(id, nombreTarea, trabajadorId) {
        this.id = id;
        this.nombreTarea = nombreTarea;
        this.estado = "Pendiente"; // Inicializar el estado por defecto como "Pendiente"
        this.trabajadorId = trabajadorId;
    }
}

let tareas = [], opc = 0, opc2 = 0;
let trabajadores = [], i = 1;

do {
    console.log("---- Mini Sistema de Control de Trabajadores ----");
    console.log("1. Añadir Trabajador");
    console.log("2. Listar Trabajadores");
    console.log("3. Añadir Tarea");
    console.log("4. Marcar Tarea como Completa");
    console.log("5. Listar Tareas");
    console.log("6. Salir");
    opc = parseInt(prompt("Opcion: "));

    switch (opc) {
        case 1:
            console.log("--------------Añadir trabajador--------------");
            do {
                let nombre = prompt("Ingrese el nombre del trabajador:");
                let cargo = prompt("Ingrese el puesto del trabajador:");
                let trabajador = new Trabajadores(i, nombre, cargo);
                trabajadores.push(trabajador);
                i++;
                console.log("¿Desea seguir añadiendo trabajadores?");
                console.log("1. SI");
                console.log("2. NO");
                opc2 = parseInt(prompt(""));
            } while (opc2 != 2);
            break;
        case 2:
            console.log("--------------Listar Trabajadores--------------");
            trabajadores.forEach(item => {
                console.log(`ID: ${item.id}, Nombre: ${item.nombre}, Cargo: ${item.cargo}`);
            });
            break;
        case 3:
            console.log("--------------Añadir Tarea--------------");
            do {
                let nombreTrabajador = prompt("Ingrese el nombre del trabajador:");
                let trabajadorEncontrado = trabajadores.find(element => element.nombre === nombreTrabajador);
                if (trabajadorEncontrado) {
                    let nombreTarea = prompt("Ingrese el nombre de la tarea:");
                    let nuevaTarea = new TareasTrabajador(tareas.length + 1, nombreTarea, trabajadorEncontrado.id);
                    tareas.push(nuevaTarea);
                    trabajadorEncontrado.tareas.push(nuevaTarea); // Añadir tarea al array del trabajador
                } else {
                    console.log("Trabajador no encontrado");
                }
                console.log("¿Desea seguir añadiendo tareas?");
                console.log("1. SI");
                console.log("2. NO");
                opc2 = parseInt(prompt(""));
            } while (opc2 != 2);
            break;
        case 4:
            console.log("--------------Marcar Tarea como Completa--------------");
            let nombreTrabajador2 = prompt("Ingrese el nombre del trabajador:");
            let trabajadorEncontrado2 = trabajadores.find(item => item.nombre === nombreTrabajador2);
            if (trabajadorEncontrado2) {
                let nombreTarea = prompt("Ingrese el nombre de la tarea:");
                let tareaEncontrada = tareas.find(element => element.nombreTarea === nombreTarea && element.trabajadorId === trabajadorEncontrado2.id);
                if (tareaEncontrada) {
                    tareaEncontrada.estado = "Completa";
                    console.log("Tarea marcada como completa.");
                } else {
                    console.log("Tarea no encontrada");
                }
            } else {
                console.log("Trabajador no encontrado");
            }
            break;
        case 5:
            console.log("--------------Listar Tareas--------------");
            trabajadores.forEach(item => {
                console.log(`Trabajador: ${item.nombre}, Cargo: ${item.cargo}`);
                item.tareas.forEach(element => {
                    console.log(`   - Tarea: ${element.nombreTarea}, Estado: ${element.estado}`);
                });
            });
            break;
        case 6:
            console.log("--------------Saliendo--------------");
            break;
        default:
            console.log("Opción no válida");
    }
} while (opc != 6);



