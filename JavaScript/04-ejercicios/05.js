// crea un algoritmo que devuelva un numero menor
// y mayor de un array;

let array =[2, 5, 7, 15, -5, -100, 55];

function getMenorMayor(array){
    let mayor, menor=0;
    for (let i=0; i<=array.length;i++){
        if(menor>=array[i]){
            menor=array[i];
        }else if(menor<=array[i]){
            mayor=array[i];
        }
    }
    return[mayor,menor];
}
let numeros =getMenorMayor(array);
console.log(numeros);