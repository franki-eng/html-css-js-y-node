// crea un programa, que tenga una lista de tareas, las cuales pueda añandir tareas, pueda eliminar, marcar
// como completado y mostrar cada una si esta completa o no 
class Tareas {
    constructor(id, nombre, validacion){
        this.id = id;
        this.nombre= nombre;
        this. validacion = validacion;
    }
}

class Añadir extends Tareas {
    constructor(id, nombre){
        super(id, nombre, 'desconocido');
    }
}
let arrayTareas = [];
let i = 0, opc = 0, buscar, tareaEncontrada;
do {
    console.log("---------------Bienvenido al Organizador de tareas---------------");
    console.log("1.Añadir tarea");
    console.log("2.Eliminar tarea");
    console.log("3.Marcar tarea");
    console.log("4.Mostar todas las tarea");
    console.log("5.Salir")
    opc = parseInt(prompt("Opcion: "));
    switch(opc){
        case 1:
            console.log("---------------Añadir Tarea---------------");
            let opc2 = 0;
            do{
                let tarea = prompt("Ingresar el nombre de la tarea:");
                let nuevaTarea =new Añadir(i, tarea);
                arrayTareas.push(nuevaTarea);
                i++;
                console.log("Desea continuar añadiendo mas tareas");
                console.log("1.SI");
                console.log("2.NO");
                opc2 = parseInt(prompt("Opcion: "));
            }while(opc2!=2)
            break;
        case 2:
            console.log("---------------Eliminar Tarea---------------");
            buscar = prompt("Ingrese el nombre de la Tarea que desea eliminar:");
            tareaEncontrada = arrayTareas.filter(element => element.nombre != buscar);
            console.log("Tarea eliminada correctamente");
            break;
        case 3:
            console.log("---------------Marcar Tarea---------------");
            buscar = prompt("Ingrese el nombre de la Tarea que desea marcar:");
            console.log("¿Como desea marcarlo");
            console.log("1.Completo");
            console.log("2.Falta completar");
            let band;
            let marca = parseInt(prompt("Opcion:"));
            if (marca === 1){
                band = true;
            }else{
                band = false;
            }
            tareaEncontrada = arrayTareas.find(element => element.nombre === buscar);
            if (tareaEncontrada){
                tareaEncontrada.validacion = band; 
                console.log("La tarea fue marcada exitosamente");
            }else {
                console.log("Tarea no encontrada");
            }

            break;
        case 4:
            console.log("---------------Mostrar todas las Tarea---------------");
            arrayTareas.forEach(item => {console.log(`${item.nombre} : ${item.validacion === true ? "completo" : "Falta completar"}`)});
            break;
        case 5:
            console.log("---------------Saliendo---------------");
            break;
        default:
            console.log("Opcion invalida")
    }
} while (opc!=5);