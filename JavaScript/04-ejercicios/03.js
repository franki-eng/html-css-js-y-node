function getbyIdx(array, idx){
    if (idx>=0){
        if (idx<=array.length){
            return(array[idx]);
        }
        else{
            return("No existe");
        }
    }
    return("NO existe");

}

let resultado = getbyIdx([1,2], 1);
console.log(resultado);

