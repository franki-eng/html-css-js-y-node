/* es una forma de trabajar las funciones asincronas, usando las promesas, estas promesas devuelven 2 valores, rejected y fulfilled,
ademas tiene 2 estados, pending y reject.
se usa el then para poder acceder al valor verdadero del valor del cual fue dado, el resolve, osea then es cuando
resolve es cuando la funcion es buena y reject cuando la funcion esta mal. */
const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        let verificacion =true;
        if(verificacion){
            resolve("La verificacion fue exitosa");
        }
        else{
            reject("Ups, ocurrio un error");
        }
    }, 2000);
});

promesa.then((successMessage)=> {
        console.log(successMessage);
});
promesa.catch((errorMessage)=> {
        console.log(errorMessage);
});