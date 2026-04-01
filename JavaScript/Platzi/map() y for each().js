//map es un metodo que tienen todas los arrays, este recorre la funcion y nos retorna toda la funcion mas los cambios
// en si permite aplicar una funcion a todos los elementos del array sin modificar el array original
// dados
// MAP()
/* funcion normal */
function square(item){
    return item*item;
}
/* con arrow function */
/* nos retorno la el array con sus cambios, todo mediante arrays */
let number = [1,2,3,4,5];
let newNumbers = number.map(item => item*item);
console.log(number);
console.log(newNumbers);
console.log("----------");

// forEach()
// es parecido al map() pero este forEach() aplica una funcion a cada elemento del array
// pero no retorna nada
let names = ["ñawi", "panzon","cerdo", "frank"];
let allNames = names.forEach(item => console.log(item));
/* console.log(names); */
console.log(allNames);

// ejercicio de conversion de grados fahrenheit a celsius

let grados = [125,54,128,752];
let celsius = grados.map(item => parseInt((item - 32)*5/9));
/* sin castear, nos mostraria todo con decimales */
/* let celsius = grados.map(item => (item - 32)*5/9); */
console.log(grados);
console.log(celsius);

// suma de los elementos de un array
let total=0;
let numeros = [1,2,3,4,5,6,7];
let nuevo = numeros.forEach(item => {
    total+=item;  
});
console.log(total);


/* .reduce(), es un metodo de los arrays que es mas poderos, nos permite recorer el array   */
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((acc, current) => acc + current,0);
console.log(sum);
