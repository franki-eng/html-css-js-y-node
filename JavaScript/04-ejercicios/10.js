//crear un array con longitud N, y que sus elementos sean 
// numeros de 1 hasta N;

let longitud = 7;

function crear(n){
    let numeros=[];
    if (n<=0){
        return [];
    }else{
        
        for (let i=0;i < n; i++){
            numeros[i]=i+1
        }
    }
    return numeros;
}
let resultado = crear(longitud);
console.log(resultado);