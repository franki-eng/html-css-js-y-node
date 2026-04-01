// Slice es un metodo que se usa para extraer parte de un array sin modificar este mismo
// este retorna un nuevo array con los elementos seleccionados mediante el indice y hasta que termino llegar

/*    array.slice(startIndex, endIndex);
    startIndex = es donde incia el array (es el indice), si no se especifica comenzara desde el inicio
    endIndex = es donde termina la seleccion (sin incluir este indece del elemento), si no se especifica
    se recorre todo el array    */
// tambien acepta valores negativos, por ende estaria comenzando a contar desde el final para adelante
let fruits = ["apple", "banana", "cherry", "date", "elderberry"];
let slicedFruits = fruits.slice(1, 3);
console.log(slicedFruits); // ["banana", "cherry"]
console.log(fruits); // ["apple", "banana", "cherry", "date", "elderberry"]
let slicedFruits2 = fruits.slice(-3, -1);
console.log(slicedFruits2); // ["cherry", "date"]
        