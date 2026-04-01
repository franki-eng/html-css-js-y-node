// crear un algoritmo que tome un array de 
// obejtos y devuelva un array de pares

let array = [{
    id: 1,
    name: "Nicolas",
},{
    id: 2,
    name: "Felipe",
},{
    id: 3,
    name: "Ñawi",
}];

function pares(array){
    let pairs =[];
    /* el indx = 0, ya que el array comienza en 0 */
    /* elemento guarda el valor de array[0] osea id: 1,
    name: "Nicolas"
    y el array pairs en la posicion [0], guarda el valor de
    elemento.id osea =1; y luego iguala el valor de 
    id: 1,
    name: "Nicolas", */
    for(idx in array){
        let elemento =array[idx];
        pairs[idx] = [elemento.id, elemento];
    }
    return(pairs);
}
let resultado = pares(array);
console.log(resultado);
console.log(array[0]);