// En este apartado vamos a crear y aprender a usar bases de Datos, en este caso usaremos IndexDB, que es una bases de datos, mas robustas y mejor que LocalStorage

let DB;

document.addEventListener('DOMContentLoaded', () => {
    crmDB();
    setTimeout(() => {
        crearCliente();
    }, 5000);

    // aca verificas si la base de datos existe, o podemos ingresar a ella
    if(window.indexedDB.open('crm',1)){
        obtenerClientes();
    }
});

function crmDB () {
    // creando la base de datos version 1.0
    let crmDB = window.indexedDB.open('crm', 1);

    // si hay un error 
    crmDB.onerror = function ()  {
        console.log("Hubo un erro");
    }

    // si se creo bien 
    crmDB.onsuccess = function () {
        console.log("Todo bien :)");
        DB = crmDB.result;
    }

    // Configuracion de la base de datos 
    crmDB.onupgradeneeded = function (event) {
        const db = event.target.result;
        // aca estamos creando la tabla, el keyPath, es la llave o mejor dicho el indentificador, el primer argumento es el id de cada campo de registro, dentro de cada registro hay varios campos que serian los que esopecifico mas abajo
        const objectStore = db.createObjectStore('crm', {
            keyPath: 'crm',
            // esto es para incrementar el id automatico que genera la base de datos
            autoIncrement: true
        });

        // Definir las columnas
        objectStore.createIndex('nombre', 'nombre', {unique: false});
        objectStore.createIndex('email', 'email', {unique: true});
        objectStore.createIndex('telefono', 'telefono', {unique: false});
        console.log("Columnas Creadas");
    }

}
function crearCliente () {
    let transaction = DB.transaction(['crm'], 'readwrite');
    
    transaction.oncomplete = function () {
        console.log("Transacción Completada");
    }
    
    transaction.onerror = function (event) {
        console.log("Hubo un error en la transaccion"+ event.target.error);
    }

    const objectStore = transaction.objectStore('crm');

    const nuevoCliente = {
        telefono: 987654321,
        nombre: "frank",
        email: 'kaka@gmail.com'
    };

    const peticion = objectStore.add(nuevoCliente);
    console.log(peticion);
}

function  obtenerClientes(){
    // aca estamos haciendo conexion con la base de datos
    const abrirConexion = window.indexedDB.open('crm',1);
    // y aca como es un request, osea tiene 2 posibles soluciones, que funcione todo bien o que haya alguen error, por ende debde de ser 2 funciones
    abrirConexion.onerror = function (event) {
        console.log(`Hubo un error ${event.target.erro}`)
    }
    abrirConexion.onsuccess = function () {
        // aca estamos entrando al resultado del request
        DB = abrirConexion.result;
        
        // aca estamos ingresando al objectStore 
        const objectStore = DB.transaction('crm').objectStore('crm');
        
        objectStore.openCursor().onsuccess = function (event) {
            // aca estamos entrado al objectStore, osea ingresando a los resultados y para recorrer todo ello se usa cursor
            const cursor = event.target.result;
            if(cursor){
                // aca estamos usando destructuring, para poder sacar todos los elementos que hay dentro de la base de datos
                const {nombre, email, telefono} = cursor.value;

                console.log(nombre);
                console.log(email);
                console.log(telefono);
                // con esto esta iterando los valores de cursor, osea estare recorriendo la base de datos
                cursor.continue();
            }else{
                console.log('No hay mas recursos')
            }
        }
    }
}