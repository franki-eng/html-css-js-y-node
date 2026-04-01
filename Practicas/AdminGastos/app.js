// En este proyecto voy a utilizar modolos

import { creacionGastos } from "./funciones";
// constructor

class Gastos{
    constructor(nombre, categoria, fecha, monto){
        this.nombre = nombre;
        this.categoria = categoria;
        this.fecha = fecha;
        this.monto = monto;
        this.listaGastos = [];
    }
}

// Eventos

window.addEventListener('DOMContentLoaded', creacionGastos);


