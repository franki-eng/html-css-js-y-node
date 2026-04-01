// usando push y pop

//push, es un metodo que añade elementos a un array, pero los añade al final
// al igual que una pila

let paises=["peru", "venezuela","argentina"];
paises.push("bolivia", "chile");

console.log(paises);
//son lo mismo
console.log(newCountry);
console.log(paises.length);

// elimina el ultimo elemento ingresado y nos retorna el elemento eliminado en cuestion
// el metodo paises.pop(); lo que hace es eliminar y retorna el valor elimiando
// y lo almacena en la variable deleteCountry
console.log("--------------");
console.log(paises);
let deleteCountry= paises.pop();
console.log(paises);
console.log(deleteCountry);