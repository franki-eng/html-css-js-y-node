// En este proyecto voy a utilizar modolos
// variables
let DB;
const formulario = document.querySelector(".formulario_total");
const ubicationAlert = document.querySelector(".ubicacion_alertas");
const ubicacionTable = document.querySelector(".table");
const buttonReset = document.querySelector('.formulario button[type="reset"]');
let gastoGeneral = {
    nombre,
    categoria,
    fecha,
    monto: 0,
}
// constructor

class Gastos{
    constructor(id, nombre, categoria, fecha, monto){
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.fecha = fecha;
        this.monto = monto;
    }
}

// Eventos

window.addEventListener('DOMContentLoaded', creacionAll);

// funciones
function creacionAll () {
    formulario.addEventListener("submit", ejecucionFormulario);
    creationDB();
    
    if(window.indexedDB.open('crm',1)){
        obtenerGastos();
    }

    buttonReset.addEventListener('click', function (event) {
        event.preventDefault();
        resetCampos();
    });
    
}


function ejecucionFormulario(event) {
    event.preventDefault();
    const nombreGasto = document.querySelector("#nombre").value;
    const categoriaGasto = document.querySelector("#categoria").value;
    const fechaGasto = document.querySelector("#fecha").value;
    const montoGasto = document.querySelector("#gasto").value;

    const gasto = {
        nombreGasto,
        categoriaGasto,
        fechaGasto,
        montoGasto,
    };

    if (!nombreGasto || !categoriaGasto || !fechaGasto || !montoGasto) {
        alertas("Rellena todos los campos", "error");
    } else {
        if (montoGasto > 0) {
            crearGasto(gasto);
            alertas("Tarea añadida correctamente", "exito"); // Muestra la alerta aquí
            gastoGeneral = gasto;
        } else {
            alertas("Ingresa datos válidos", "error");
        }
    }
}


function alertas (mensaje, tipo) {
    if(ubicationAlert.firstChild){
        return
    }else{
        const alerta = document.createElement("div");

        alerta.classList.add(tipo);
        alerta.textContent = mensaje;
        ubicationAlert.append(alerta);

        setTimeout(() => {
            alerta.remove();
        }, 3000);
        
    }
}

function crearGasto (contentGasto) {
    const id = Date.now();
    const {nombreGasto, categoriaGasto, fechaGasto, montoGasto} = contentGasto;
    const gasto = new Gastos(id ,nombreGasto, categoriaGasto, fechaGasto, montoGasto);
    creacionGasto(gasto);

}

function creationDB () {
    let crmDB = window.indexedDB.open('tareas', 1);
    

    console.log(crmDB)
    crmDB.onerror = function () {
        console.log("Ocurrio un error");
    }

    crmDB.onsuccess = function () {
        console.log("Todo esta okey");
        DB = crmDB.result;
    }

    crmDB.onupgradeneeded = function (event) {
        const db = event.target.result;

        const objectStore = db.createObjectStore('tareas', {
            keyPath: "id",
            autoIncrement: true
        });

        objectStore.createIndex('id', 'id', {unique: true})
        objectStore.createIndex('nombre', 'nombre', {unique: false})
        objectStore.createIndex('categoria', 'categoria', {unique: false})
        objectStore.createIndex('fecha', 'fecha', {unique: false})
        objectStore.createIndex('gasto', 'gasto', {unique: false})
    }
}
function obtenerGastos () {
    const abrirConexion = window.indexedDB.open('tareas',1);
    abrirConexion.onerror = function (event) {
        console.log(`Hubo un error ${event.target.erro}`)
    }
    abrirConexion.onsuccess = function () {
        DB = abrirConexion.result;
        
        const objectStore = DB.transaction('tareas').objectStore('tareas');
        
        objectStore.openCursor().onsuccess = function (event) {
            const cursor = event.target.result;
            if(cursor){
                const {nombre, categoria, fecha, monto} = cursor.value;
                const nuevoGasto = {
                    nombre,
                    categoria,
                    fecha,
                    monto,
                };
                cargarGasto(nuevoGasto);

                cursor.continue();
            }else{
                console.log('No hay mas recursos')
            }
        }
    }
}
function crearGastoDB (gasto) {
    let transaction = DB.transaction(['tareas'], 'readwrite');
    
    transaction.oncomplete = function () {
        console.log("Transacción Completada");
    }
    
    transaction.onerror = function (event) {
        console.log("Hubo un error en la transaccion"+ event.target.error);
    }

    const objectStore = transaction.objectStore('tareas');

    const nuevoCliente = {
        id: gasto.id,
        nombre: gasto.nombre,
        categoria: gasto.categoria,
        fecha: gasto.fecha,
        monto :gasto.monto,
    };

    objectStore.add(nuevoCliente);
}


function creacionGasto(contentGasto) {
    ubicacionTable.innerHTML += `
        <tr class="table_row">
            <td class="table_date">${contentGasto.nombre}</td>           
            <td class="table_date">${contentGasto.categoria}</td>
            <td class="table_date">${contentGasto.fecha}</td>
            <td class="table_date">${contentGasto.monto}</td>
        </tr>
    `;
    crearGastoDB(contentGasto);
    if(ubicationAlert.lastChild){
        alertas('Gasto añadido Correctamente', 'exito');
    }
    else{
        return
    }
    resetCampos();
    
}


function cargarGasto(contentGasto) {
    ubicacionTable.innerHTML += `
        <tr class="table_row" data-id="${contentGasto.id}">
            <td class="table_date">${contentGasto.nombre}</td>           
            <td class="table_date">${contentGasto.categoria}</td>
            <td class="table_date">${contentGasto.fecha}</td>
            <td class="table_date">${contentGasto.monto}</td>
        </tr>
    `;
}

function resetCampos () {
    gastoGeneral.nombre = ''
    gastoGeneral.categoria = ''
    gastoGeneral.fecha = ''
    gastoGeneral.monto = ''
    buttonReset.onclick = function() {
        formulario.reset();
    }
}
