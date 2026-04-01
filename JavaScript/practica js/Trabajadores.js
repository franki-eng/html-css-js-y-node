/* debo de crear un programa que guarde usuarios, y que pueda añadir y eliminar, ademas de que esas opciones solo sean aptas
para una sola persona la cual tendra que pasar un login para poder hacer eso.ademas */
const owner = {
    id:70504318,
    name:"Frank",
};


class Trabajadores {
    constructor(id, name, apellido, cargo){
        this.id = id;
        this.name = name;
        this.apellido = apellido;
        this.cargo = cargo;
    }
    buscar(id, trabajadores){
        let idEncontrado = trabajadores.find(element => element.id ===id);
        if(idEncontrado){
            console.log("Trabajador Encontrado");
            console.log(idEncontrado.name);
            console.log(idEncontrado.apellido);
            console.log(idEncontrado.cargo);
        }else{
            console.log("Trabajador no encontrado o inexistente");
        }
    }
    eliminar (id, trabajadores){
        let idEncontrado = trabajadores.find(element => element.id ===id);
        if(idEncontrado){
            console.log("Trabajador Encontrado");
            let index = trabajadores.indexOf(idEncontrado);
            if(index!=null){
                trabajadores.splice(index,1);
                console.log("Trabajador eliminar exitosamente");
            }
        }else{
            console.log("Trabajdor no encontrado");
        }
    }
    modificar(id, trabajadores){
        let idEncontrado = trabajadores.find(element => element.id === id);
        if(idEncontrado);{
            console.log("Trabajador Encontrado")
            console.log(idEncontrado.name);
            console.log(idEncontrado.apellido);
            console.log(idEncontrado.cargo);
            let newDate;
            let dataModificada = prompt("Ingrese el dato que desea modificar");
            if(dataModificada ==="Nombre"){
                let newDate = prompt("Ingrese el nuevo Nombre");
                idEncontrado.name = newDate;
                console.log("Nombre modificado exitosamente");
            } else if(dataModificada === "Apellido"){
                let newDate = prompt("Ingrese el nuevo Apellido");
                idEncontrado.apellido = newDate;
                console.log("Apellido modificado exitosamente");
            }
            else if(dataModificada === "Cargo"){
                let newDate = prompt("Ingrese el nuevo Cargo");
                idEncontrado.cargo = newDate;
                console.log("Cargo modificado exitosamente");
            }
        }
    }
}
let accesName, accesId, opc, trabajadorEncontrado;
let nombre, apellido, id, cargo, trabajadores=[];
console.log("-----------------Hola-----------------");
accesName = prompt("Ingrese su nombre");


if(accesName === owner.name){
    accesId = parseInt(prompt("Ingrese su ID"));
        if(accesId === owner.id){
            do{
                console.log("Bienvenido "+owner.name);
                console.log("1. Añadir trabajador");
                console.log("2. Eliminar trabajador");
                console.log("3. Modificar Trabajador");
                console.log("4. Buscar Trabajador");
                console.log("5. Salir");
                opc = parseInt(prompt("Opcion: "));
                switch(opc){
                    case 1:
                        console.log("----------------Añadir Trabajador----------------");
                        nombre=prompt("Ingrese el Nombre");
                        apellido=prompt("Ingrese el Apellido");
                        cargo=prompt("Ingrese el Cargo");
                        id=parseInt(prompt("Ingrese el ID"));
                        trabajadorEncontrado = trabajadores.find(element => element.id === id);
                        if(trabajadorEncontrado){
                            console.log("ID de trabajdor encontrado");
                        }
                        else{
                            let trabajador = new Trabajadores(id, name, apellido, cargo);
                            trabajadores.push(trabajador);
                            console.log("Trabajador añadido exitosamente");
                        }
                        break;
                    case 2:
                        console.log("----------------Eliminar Trabajador----------------");
                        id=parseInt(prompt("Ingrese el ID del trabajador"));
                        trabajadorEncontrado = trabajadores.find(element => element.id === id);
                        if(trabajadorEncontrado){
                            trabajadorEncontrado.eliminar(id, trabajadores);
                        }
                        else{
                            console.log("Trabajador no encontrado");
                        }
                        break;
                    case 3:
                        console.log("----------------Modificar Trabajador----------------");
                        id=parseInt(prompt("Ingrese el ID del trabajador"));
                        trabajadorEncontrado = trabajadores.find(element => element.id === id);
                        if(trabajadorEncontrado){
                            trabajadorEncontrado.modificar(id, trabajadores);
                        }
                        else{
                            console.log("Trabajador no encontrado");
                        }
                        break;
                    case 4:
                        console.log("----------------Buscar Trabajador----------------");
                        id=parseInt(prompt("Ingrese el ID del trabajador"));
                        trabajadorEncontrado = trabajadores.find(element => element.id === id);
                        if(trabajadorEncontrado){
                            trabajadorEncontrado.buscar(id, );
                        }
                        else{
                            console.log("Trabajador no encontrado ");
                        }
                        break;
                    case 5:
                        console.log("Saliendo");
                        break;
                    default:
                        break;
                }
            }while(opc!=5);
        }
        else{
            console.log("ID invalido");
        }
}
else{
    console.log("Nombre Invalido");
}
