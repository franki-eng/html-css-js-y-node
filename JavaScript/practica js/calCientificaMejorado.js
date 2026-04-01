class AllNumeros {
    constructor() {
        this.id = 0;
        this.numeros = [];
        this.historial = [];
        this.operacion = "Nada";
        this.totalOperacion = 0;
    }
}

function sumar(numero) {
    console.log("Suma");
    numero.id = 1;
    numero.operacion = "SUMA";
    let total = numero.numeros.reduce((acc, num) => acc + num, 0);
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function resta(numero) {
    console.log("Resta");
    numero.id = 2;
    numero.operacion = "RESTA";
    let total = numero.numeros.reduce((acc, num) => acc - num);
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function multiplicacion(numero) {
    console.log("Multiplicacion");
    numero.id = 3;
    numero.operacion = "MULTIPLICACION";
    let total = numero.numeros.reduce((acc, num) => acc * num, 1);
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function division(numero) {
    console.log("Division");
    numero.id = 4;
    numero.operacion = "DIVISION";
    let total = numero.numeros.reduce((acc, num) => {
        if (num === 0) {
            console.warn("No se puede dividir entre 0");
            return acc;
        }
        return acc / num;
    });
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function potencia(numero) {
    console.log("Potencia");
    numero.id = 5;
    numero.operacion = "POTENCIA";
    let total = numero.numeros.reduce((acc, num) => Math.pow(acc, num));
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function raiz(numero) {
    console.log("Raiz");
    numero.id = 6;
    numero.operacion = "RAIZ";
    let total = numero.numeros.reduce((acc, num) => {
        if (num <= 0) {
            console.warn("Número no válido para raíz");
            return acc;
        }
        return Math.pow(acc, 1 / num);
    });
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function logaritmos(numero) {
    console.log("Logaritmos");
    numero.id = 7;
    numero.operacion = "LOGARITMOS";
    let total = numero.numeros.reduce((acc, num) => {
        if (num <= 1) {
            console.warn("Base no válida para logaritmo");
            return acc;
        }
        return Math.log(acc) / Math.log(num);
    });
    console.log(total);
    numero.totalOperacion = total;
    historialResultados.push({ ...numero });
}

function funcionesTrigonometricas(opc2, grados, numero) {
    console.log("Funciones Trigonometricas");
    numero.id = 8;
    numero.operacion = "FUNCIONES TRIGONOMETRICAS";
    let radianes = grados * (Math.PI / 180);
    let funciones = 0;

    switch (opc2) {
        case 1:
            funciones = Math.sin(radianes);
            numero.funcion = "Seno";
            break;
        case 2:
            funciones = Math.cos(radianes);
            numero.funcion = "Coseno";
            break;
        case 3:
            funciones = Math.tan(radianes);
            numero.funcion = "Tangente";
            break;
        case 4:
            funciones = 1 / Math.tan(radianes);
            numero.funcion = "Cotangente";
            break;
        case 5:
            funciones = 1 / Math.cos(radianes);
            numero.funcion = "Secante";
            break;
        case 6:
            funciones = 1 / Math.sin(radianes);
            numero.funcion = "Cosecante";
            break;
        default:
            console.log("Opcion no valida");
            return;
    }

    numero.numeros = [grados, radianes];
    numero.totalOperacion = funciones;
    historialResultados.push({ ...numero });
    console.log(numero.funcion + ": " + funciones);
}

function historialGeneral(opc3) {
    let historialEncontrado = historialResultados.filter(item => item.id === opc3);
    if (historialEncontrado.length > 0) {
        historialEncontrado.forEach((element, index) => {
            console.log(`Operación ${index + 1}: ${element.operacion}`);
            console.log(`Historial: ${element.historial.join(', ')}`);
            console.log(`Total: ${element.totalOperacion}`);
        });
    } else {
        console.log("No hay operaciones registradas para esta opción.");
    }
}

let historialResultados = [];
let opc = 0, i = 0, opc2 = 0, opc3 = 0, numero;
let number, grados = 0;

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
    
    if (opc >= 1 && opc <= 7) {
        console.log(`Seleccionaste la opción ${opc}`);
        console.log("Cuando desees ver el resultado, presiona '='");
        number = new AllNumeros();
        do {
            numero = prompt("Ingrese un número o '=' para calcular:");
            if (!isNaN(numero)) {
                number.numeros.push(parseFloat(numero));
                number.historial.push(parseFloat(numero));
            }
        } while (numero !== "=");

        switch (opc) {
            case 1:
                sumar(number);
                break;
            case 2:
                resta(number);
                break;
            case 3:
                multiplicacion(number);
                break;
            case 4:
                division(number);
                break;
            case 5:
                potencia(number);
                break;
            case 6:
                raiz(number);
                break;
            case 7:
                logaritmos(number);
                break;
        }
    } else if (opc === 8) {
        console.log("8. FUNCIONES TRIGONOMETRICAS");
        console.log("Seleccione la función trigonométrica:");
        console.log("1. Seno");
        console.log("2. Coseno");
        console.log("3. Tangente");
        console.log("4. Cotangente");
        console.log("5. Secante");
        console.log("6. Cosecante");
        opc2 = parseInt(prompt("Opcion: "));
        grados = parseFloat(prompt("Ingrese los grados:"));
        number = new AllNumeros();
        funcionesTrigonometricas(opc2, grados, number);
    } else if (opc === 9) {
        console.log("9. HISTORIAL DE OPERACIONES");
        console.log("Seleccione el tipo de operación para ver el historial:");
        console.log("1. SUMA");
        console.log("2. RESTA");
        console.log("3. MULTIPLICACION");
        console.log("4. DIVISION");
        console.log("5. POTENCIA");
        console.log("6. RAICES");
        console.log("7. LOGARITMOS");
        console.log("8. FUNCIONES TRIGONOMETRICAS");
        opc3 = parseInt(prompt("Opcion: "));
        historialGeneral(opc3);
    } else if (opc === 10) {
        console.log("Saliendo...");
    } else {
        console.log("Opción no válida");
    }
} while (opc !== 10);
