/* let user es la declaracion del objeto user, en los objetos
lo que esta dentro de los "{ }", son las propiedades, ellas estam igualadas
mediante los " : " y no por el " = " */

let user = {
    id:1,
    name:"ñawi",
    age: 25,    
};

/* el for in es para objetos y for off es para array */
/* se crea un variable prop, en el cual se guardara el valor del primer valor del Array
, el for in se caracterisa por iterar mediante las propiedades del objeto
el console.log(prop, user[prop]), primero se impreme el lugar en donde esta osea a que corresponde
y luego el valor de el mismo */
for(let prop in user){
    console.log(prop, user[prop]);
}
/* siempre es mejor hacerlo en for off para los arrays */
let animales = ["cancho","dragon", "canguro"]
for (let indice in animales){
    console.log(indice, animales[indice]);
}