let animales = ["ñawi", "dilan grande", "frank"];

/* for of es una escructura iterativa, la cual te se itera en base a un objeto
iterable. el let animal es la creacion de una variable que en cada posicion
del array se igual a la variable animal. */
for (let animal of animales){
    console.log(animal);
}
console.log("------------Con while------------");
let i=0;
/* animales.length es la cantidad de valores que tiene el array */
while (i<animales.length){
    console.log(animales[i]);
    i++;
}