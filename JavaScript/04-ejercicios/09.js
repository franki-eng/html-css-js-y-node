let pairs = [
    [1, {name:"Nicolas"}],
    [2, {name: "Felipe"}],
    [3, {name: "Ñawi"}],
];

function coleccion(array){
let pairs=[];
    for (idx in array){
        let elemento= array[idx];
        pairs[idx]= elemento[1];
        pairs[idx].id= elemento[0];
    }
    return (pairs);
}

let resultado = coleccion(pairs);
console.log(resultado);