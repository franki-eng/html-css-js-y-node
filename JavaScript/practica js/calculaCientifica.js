class AllNumeros{
    constructor(){
        this.id = 0;
        this.numeros=[];
        this.historial=[];
        this.operacion = "Nada";
        this.totalOperacion = 0;
    }
}

function sumar (numero){
    console.log("Suma");
    numero.id=1;
    numero.operacion=" SUMA"
    let total = numero.numeros.reduce((acc, num) => {
        return acc + num
    },0);
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}
/* cuando no especificas el valor de acc, toma el valor del primer elemento del Array */
function resta (numero){
    console.log("Resta");
    numero.id=2;
    numero.operacion="RESTA";
    let total = numero.numeros.reduce((acc, num) => {
        return acc -num;
    });
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function multiplicacion (numero){
    console.log("Mulplicacion");
    numero.id=3;
    numero.operacion= "MULTIPLICACION";
    let total = numero.numeros.reduce((acc, num) => {
        return acc*num;
    },1);
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function division (numero){
    console.log("Division");
    numero.id=4;
    numero.operacion= "DIVISION";
    let total = numero.numeros.reduce((acc, num) => {
        if(num === 0){
            console.warn("No se puede dividir entre 0");
            return;
        }
        else{
            return acc / num;
        }
    },1);
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function potencia (numero){
    console.log("Potencia");
    numero.id = 5;
    numero.operacion = "POTENCIA";
    let total = numero.numeros.reduce((acc, num) => {
       return Math.pow(acc, num);
    });
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function raiz (numero){
    console.log("Raiz");
    numero.id = 6;
    numero.operacion= "RAIZ";
    let total = numero.numeros.reduce((acc, num) =>{
        if(num>=0){
            console.warn("Numero 0 ingresado")
        }
        else{
            return Math.pow(acc, 1 /num);
        }
    });
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function logaritmos (numero){
    console.log("Logaritmos");
    numero.id = 7;
    numero.operacion = "LOGARITMOS";
    let total = numero.numeros.reduce((acc, num) => {
        if (num>1){
            return Math.log(acc) / Math.log(num);
        }
    });
    console.log(total);
    numero.totalOperacion= total;
    historialResultados.push(numero);
}

function funcionesTrigonometricas (opc2, grados, numero){
    console.log("Funciones Trigonometricas");
    numero.id = 8;
    numero.operacion = "FUNCIONES TRIGONOMETRICAS"
    numero.numeros[2];
    numero.funcion="Nada";
    let radianes = grados * (Math.PI / 180);
    let funciones=0;
    switch (opc2){
        case 1:
            console.log("Seno");
            funciones = Math.sin(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion= "Seno";
            historialResultados.push(numero);
            break;
        case 2:
            console.log("Coseno");
            funciones = Math.cos(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion="Coseno";
            historialResultados.push(numero);
            break;
        case 3:
            console.log("Tangente");
            funciones = Math.tan(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion="Tangente";
            historialResultados.push(numero);
            break;
        case 4:
            console.log("Cotangente");
            funciones = 1/Math.tan(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion="Cotangente";
            historialResultados.push(numero);
            break;
        case 5:
            console.log("Secante");
            funciones = 1/Math.cos(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion= "Secante";
            historialResultados.push(numero);
            break;
        case 6:
            console.log("Cosecante");
            funciones = 1/Math.sin(radianes);
            console.log(funciones);
            for(let i=0; i<2;i++){
                if(i===0){
                    numero.numeros[i]=grados;
                }else{
                    numero.numeros[i]=radianes;
                }
            }
            numero.totalOperacion=funciones;
            numero.funcion= "Cosecante";
            historialResultados.push(numero);
            break;
        default:
            console.log("Opcion no valida");
            break;
    }
}

function historialGeneral (opc3){
    let historialEncontrado;
    switch(opc3){
        case 1:
            historialEncontrado = historialResultados.find(item => item.id===1);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 2:
            historialEncontrado = historialResultados.find(item => item.id===2);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 3:
            historialEncontrado = historialResultados.find(item => item.id===3);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 4:
            historialEncontrado = historialResultados.find(item => item.id===4);
            if(historialEncontrado){
                console.log(historialEncontrado.operacion);
                historialEncontrado.historial.forEach(element => {
                    console.log(element);
                });
            }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 5:
            historialEncontrado = historialResultados.find(item => item.id===5);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 6:
            historialEncontrado = historialResultados.find(item => item.id===6);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
            console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 7:
            historialEncontrado = historialResultados.find(item => item.id===7);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
                console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 8:
            historialEncontrado = historialResultados.find(item => item.id===8);
                if(historialEncontrado){
                    console.log(historialEncontrado.operacion);
                    historialEncontrado.historial.forEach(element => {
                        console.log(element);
                    });
                }
                console.log("total = "+historialEncontrado.totalOperacion);
            break;
        case 9:
            console.log("Saliendo");
            break;
        default:
            console.log("Opcion no valida");
            break;
    }
}

let historialResultados = [];
let opc = 0, i=0, opc2=0, opc3=0, number;
let numero, grados=0;


do {
    console.log("----------------Calculadora Cientifica----------------");
    console.log("1. SUMA");
    console.log("2. RESTA");
    console.log("3. MULTIPLICACION");
    console.log("4. DIVISION");
    console.log("5. POTENCIA");
    console.log("6. RAICES");
    console.log("7. LOGARITMOS");
    console.log("8. FUNCIONES TRIGONOMETRICAS");
    console.log("9. HISTORIAL DE OPERACIONES");
    console.log("10. SALIR");
    opc = parseInt(prompt("Opcion: "));
    switch(opc){
        case 1:
            console.log("1. SUMA");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseInt(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            sumar(number);
            break;
        case 2:
            console.log(" ");
            console.log("2. RESTA");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseInt(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            resta(number);
            break;
        case 3:
            console.log("3. MULTIPLICACION");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseInt(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            multiplicacion(number);
            break;
        case 4:
            console.log("4. DIVISION");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseFloat(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            division(number);
            break;
        case 5:
            console.log("5. POTENCIA");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseFloat(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            potencia(number);
            break;
        case 6:
            console.log("6. RAICES");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseFloat(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            raiz(number);
            break;
        case 7:
            console.log("7. LOGARITMOS");
            console.log("Cuando desea ver el resultado presione = ");
            number = new AllNumeros();
            do{
                numero = parseFloat(prompt("Ingrese un numero"));
                if(numero/1===numero){
                    number.numeros[i]=numero;
                    number.historial[i]=numero;
                    i++;
                }
                else{
                    numero="=";
                }
            }while(numero!="=");
            logaritmos(number);
            break;
        case 8:
            console.log("8. FUNCIONES TRIGONOMETRICAS");
            console.log("Que Funcion trigonometrica desea realizar");
            console.log("1. Seno");
            console.log("2. Coseno");
            console.log("3. Tangente");
            console.log("4. Cotangente");
            console.log("5. Secante");
            console.log("6. Cosecante");
            opc2 = parseInt(prompt("Opcion: "));
            grados= parseInt(prompt("Ingrese los grados"));
            number = new AllNumeros();
            funcionesTrigonometricas(opc2, grados, number);
            break;
        case 9:
            console.log(" ");
            console.log("9. HISTORIAL DE OPERACIONES")
            console.log("Busqueda de historial");
            console.log("1. SUMA");
            console.log("2. RESTA");
            console.log("3. MULTIPLICACION");
            console.log("4. DIVISION");
            console.log("5. POTENCIA");
            console.log("6. RAICES");
            console.log("7. LOGARITMOS");
            console.log("8. FUNCIONES TRIGONOMETRICAS");
            console.log("9. SALIR");
            opc3= parseFloat(prompt("Opcion: "));
            historialGeneral(opc3);
            break;
        case 10:
            console.log("10. SALIENDO");
            break;
        default:
            console.log("Opcion no vlaida");
    }
}while(opc!=10);