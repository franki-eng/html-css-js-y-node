
/* El operador spread (operador de propagación) en JavaScript es una herramienta poderosa y versátil 
representada por tres puntos (...). Se utiliza para expandir o "esparcir" los elementos 
de un iterable (como un array, cadena de texto, u objeto) en elementos individuales o propiedades. */

/* en este saco saco los elementos del Array, los saca de los [] */
const numeros = [1, 2, 3];
console.log(...numeros); // Imprime: 1 2 3

const arrayOriginal = [1, 2, 3];
const arrayCopiado = [...arrayOriginal];
console.log(arrayCopiado); // Imprime: [1, 2, 3]

/* aca unio unos arrays, los junto en uno solo */
/* junto 2 array separados y los unio en uno solo */
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const arrayUnido = [...array1, ...array2];
console.log(arrayUnido); // Imprime: [1, 2, 3, 4, 5, 6]

/* permite pasar elementos de un array como argumentos para una funcion */
function sumar(x, y, z) {
    return x + y + z;
}

const numeros2 = [1, 2, 3];
console.log(sumar(...numeros)); // Imprime: 6

//tambien se puede usar con obejtos y unir objetos
const objeto1 = { a: 1, b: 2 };
const objeto2 = { c: 3, d: 4 };
const objetoUnido = { ...objeto1, ...objeto2 };
console.log(objetoUnido); // Imprime: { a: 1, b: 2, c: 3, d: 4 }



