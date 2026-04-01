/* let i=2;
while (i<2){
    if(i%2 ==0){
        console.log("Numero par: ",i);
    }
    i++;
} */

/* for (inicializacion; comparacion; terminar iteracion){

} */
/* solicitando su nombre al usuario */
/* let nombre = prompt("Por favor, ingresa tu nombre:");
console.log("Hola, " + nombre + "!");
let name1 = prompt("kaka especial: ");
console.log(name1); */


console.log("Bienvenido");
let nombre= prompt("Ingrese su nombre por favor");
console.log("Hola ", nombre);
let cantidad= prompt("Ingrese la cantidad de notas que desea ingresar: ");

let arreglo=[cantidad];
for (let i=0;i<cantidad;i++){
    arreglo[i]=prompt("Ingrese la nota: ");
}
console.log("Sus notas son");
for (let x=0; x<cantidad;x++){
    console.log("Su nota #",x+1, ": ", arreglo[x]);
}