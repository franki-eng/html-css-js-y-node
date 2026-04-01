
import { formulario, nombreGasto, categoriaGasto, fechaGasto, montoGasto} from "./varibles";

export function creacionGastos () {
    formulario.addEventListener("submit", ejecucionFormulario(event))
}


export function ejecucionFormulario (event) {
    event.preventDefault();
    if(!nombreGasto.value || !categoriaGasto.value || !fechaGasto.value || !montoGasto.value){
        console.log("Rellena todo los camnpos")
    }else{
        console.log(nombreGasto.value);
        console.log(categoriaGasto.value);
        console.log(fechaGasto.value);
        console.log(montoGasto.value);
    }
}