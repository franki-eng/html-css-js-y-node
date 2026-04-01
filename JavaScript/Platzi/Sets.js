// Aca vamos a ver que son los sets, los set son como los arrays, son una lista de elementos, pero estos elementos no pueden repetirse, osea no pueden haber 2 elementos con el mismo valor, cabe acalrar que deben de ser iguales, osea con el mismo valor, no es lo mismo tener un valor llamado "Camisa" que otro llamado "camisa", estos son distintos.

const carrito = new Set();

// con .add , se añade elementos al carrito
carrito.add("Camisa");
carrito.add("Disco #1");
carrito.add("Disco #2");
carrito.add("Disco #3");

// con el .size sabes la longuitud del set, es como el .length
console.log(carrito.size);

// con el .has(), podemos preguntar al set, si dentro de el, existe un valor con el nombre que le estamos pasando dentro de las comillas, este nos retornara true o false, true si existe y false si no existe
console.log(carrito.has("Disco #2"))
// en este caso devuelve true por que si existe ese valor

/* con .delete(), vamos a eliminar un elemento, este proceso nos devolvera bien un true o false, true si logro eliminar el elementos y false si no lo hizo */
console.log(carrito.delete("Disco #3"));

/* con .clear(), estaremos eliminando todos los elementos que existen dentro de ello 

    console.log(carrito.clear());

*/

/* podemos iterar un set, mediante forEach, es lo mismo que los arrays, pero esto no tendran una llave valor, osea no tiene indices */

/* carrito.forEach(producto => {
    console.log(producto);
}); */


console.log(carrito);

/* un ejemplo practico, seria, ejemplo, del siguiente arreglo eliminar todos lo elementos repetidos */
const arreglo = [10,20,30,40,50,10,20,50];

const noDuplicados = new Set(arreglo);
console.log(noDuplicados);


console.log("---------------------");
// en este apartado tambien tenemos los WeakSet, son parecidos a los sets, pero a diferencia de ellos estos solo pueden almacenar objetos

const weakSet = new WeakSet();

const cliente = {
    nombre: "Frank",
    dinero: 2000
};

// se usa la misma sintaxis para añadir elemtos al weakSet
weakSet.add(cliente);

// tambien podemos eliminar los elementos usando .delete(), ademas estos no son iterables con forEach

console.log(weakSet.has(cliente));