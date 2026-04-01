/*Crea un programa que permita administrar un sistema de inventario en una tienda. El programa debe permitir lo siguiente:
- Añadir un nuevo producto al inventario:
Cada producto tiene un nombre, un precio y una cantidad en stock.
Buscar un producto por su nombre:
Si el producto existe, mostrar su nombre, precio y cantidad en stock.
Si el producto no existe, mostrar un mensaje indicando que el producto no fue encontrado.
- Vender un producto:
El usuario podrá ingresar el nombre del producto y la cantidad a vender.
Si hay suficiente stock, reducir el stock en la cantidad vendida.
Si no hay suficiente stock, mostrar un mensaje indicando que no hay suficientes productos en stock.
- Mostrar todos los productos en el inventario:
Mostrar una lista de todos los productos con su nombre, precio y cantidad.
- Restricciones:
Utiliza un constructor para crear los productos.
Usa arrays y objetos para almacenar y manipular los productos.
No pierdas los datos cuando se añadan nuevos productos o se vendan productos (usa arrays para almacenar el inventario).*/

console.log("---------ADMINISTRAR TIENDA--------");

let opc = 0;
let productos = [];
let productoEncontrado=null;

function Productos(nombre, precio, cantidad) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
}

do {
    console.log("1. Añadir producto");
    console.log("2. Buscar producto");
    console.log("3. Vender producto");
    console.log("4. Mostrar inventario");
    console.log("5. Salir");
    opc = parseInt(prompt("Opción:  "));

    switch (opc) {
        case 1:
            console.log("---------Añadir Producto--------");
            let nombre = prompt("Ingrese el nombre del producto:  ");
            let precio = parseFloat(prompt("Ingrese el precio del " + nombre + ":  "));
            let cantidad = parseInt(prompt("Ingrese la cantidad del " + nombre + ":  "));
            let nuevoProducto = new Productos(nombre, precio, cantidad);
            productos.push(nuevoProducto);
            console.log("Producto añadido con éxito.");
            break;

        case 2:
            console.log("---------Buscar Producto--------");
            let busqueda = prompt("Ingrese el nombre del producto a buscar:  ");
            productoEncontrado = productos.find(item => item.nombre === busqueda);
            if (productoEncontrado) {
                console.log("-------Producto encontrado--------");
                console.log("Nombre:  " + productoEncontrado.nombre);
                console.log("Precio:  " + productoEncontrado.precio);
                console.log("Cantidad:  " + productoEncontrado.cantidad);
            } else {
                console.log("Producto no encontrado.");
            }
            break;

        case 3:
            console.log("---------Vender Producto--------");
            let busquedas = prompt("Ingrese el nombre del producto a vender:  ");
            let cantidadAVender = parseInt(prompt("Ingrese la cantidad que desea vender:  "));
            productoEncontrado = productos.find(item => item.nombre === busquedas);
            if (productoEncontrado) {
                if (productoEncontrado.cantidad >= cantidadAVender) {
                    productoEncontrado.cantidad -= cantidadAVender;
                    console.log("Venta exitosa. Quedan " + productoEncontrado.cantidad + " unidades de " + productoEncontrado.nombre);
                } else {
                    console.log("No hay suficiente stock para realizar la venta.");
                }
            } else {
                console.log("Producto no encontrado.");
            }
            break;

        case 4:
            console.log("---------Total de Productos--------");
            if (productos.length > 0) {
                productos.forEach(item => {
                    console.log("Nombre: " + item.nombre);
                    console.log("Precio: " + item.precio);
                    console.log("Cantidad: " + item.cantidad);
                    console.log("---------------");
                });
            } else {
                console.log("El inventario está vacío.");
            }
            break;

        case 5:
            console.log("Saliendo del programa...");
            break;

        default:
            console.log("Opción inválida. Por favor, intente de nuevo.");
    }
} while (opc != 5);
