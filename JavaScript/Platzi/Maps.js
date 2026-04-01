/* los maps, son muy parecidos a los arreglos o arraya, pero a distinto de estos los maps, tiene llave como un valor que puede ser de distinto tipo de dato, osea en los arreglos las llaves eran los indices, pero aca puden ser cualquier tipo de dato, string, numero, array, objeto etc, */

const cliente = new Map();
// estos son las llaves y valor, se usa set para añadirlo al map
// como mencione cualquier valor puede ser la llave como igualemente el valor
cliente.set("nombre", "Frank")
cliente.set("tipo", "Backend")
cliente.set("Salario", "Undefined")

// para saber la longuitud del map
console.log(cliente.size);

// de esta forma preguntamos si existe una llave llamada "nombre"
console.log(cliente.has("nombre"));
// para saber si existe un valor dentro del Map
console.log(cliente.get("nombre"));
// podemos eliminar elementos usando el delete(), aca adentro de pone la llave, mas no el valor a eliminar, al eliminar la llave se estari eliminando la llave y el valor los 2 al mismo tiempó
console.log(cliente.delete("nombre"));
// para eliminar todo el map
// cliente.clear();

const pacientes = new Map([['nombre', 'Frank'], ['cuarto', 'numero 2']]);

// para reemplazar un valor del map podemos seleccionar la llave y cambiar el valor de ello
pacientes.set("nombre", "Ñawi");
pacientes.set("Dr", "Especial");

pacientes.forEach((datos, index) => {
    console.log(`${index}: ${datos}`);
});
