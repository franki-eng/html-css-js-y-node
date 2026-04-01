//filter
// miralo como un filtro, itera el array y por cada elemento que paso por la funcion
// cabe aclara que esta funcion tambien debe condicionar, con aquellos elementod que 
// pasaron la prueba son llevados a otro array nuevo con esos elementos
let numbers = [1,2,3,4,5,6,7,8,9,10];
console.log(numbers);
/* aca nos va a filtrar los numeros mayores a cuatro y si no pasan ahi noma quedan */
let evenNumbers = numbers.filter(number => number >4 ? number: null);
console.log(evenNumbers);
evenNumbers = numbers.filter(number => number%2 ===0);
console.log(evenNumbers);

// .reduce()  reduce un array a un solo valor
/*  acc = acumulador; (esta en ingles)
    current = valor actual del Array
    y el valor inicial es 0 */
    //   array.reduce((accumulator, currentValue, currentIndex, array) => {
   //           código que opera sobre accumulator y currentValue
    //  }, initialValue);
//    initialValue = es el valor con el que inicia el acc

let suma = numbers.reduce((acc, current) => acc+ current, 0);
console.log(suma);

// caso 2 

let words = ["ho yara", "ñawi", "casa", "fuchibol", "fuchibol"];
/* acc es un objeto vacio */
let wordFrecuency = words.reduce((acc, current) => {
    if (acc[current]){
        acc[current]++;
    } else{
        acc[current]= 1;
    }
    return acc;
}, {});
console.log(wordFrecuency);