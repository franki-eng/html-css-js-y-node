// crear un algoritmo que devuelva el precio
// del producto mas el impuesto

function completo(precio, impuesto){
    /* es mas complejo */
    /* let respuesta, total;
    respuesta= precio*impuesto;
    total=respuesta+precio;
    return(total); */
    /* algo mas facil */
    return precio+(precio*impuesto);
}

let resultado= completo(19.90, 0.15);
console.log(resultado);