//crea un algoritmo que devuelva la cantidad de numeros
//postivos que hay en el array

let array =[2, 5, 7, 15, -5, -100, 55];

function positivos(array){
    let i=0;
    for(numero of array){
        if(numero>0){
            i++
        }
    }
    return(i);
}

let numeros =positivos(array);
console.log(numeros);