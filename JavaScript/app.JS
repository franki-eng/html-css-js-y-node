/* function Persona(nombre, apellido){
    this.nombre=nombre;
    this.apellido= apellido;
    this.yara= function(){
       return this.nombre +" "+ this.apellido;
    }
}

const persona = new Persona("frank", "De la cruz");
console.log(persona.yara()); */
console.log("1. SUMA");
console.log("Cuando desea ver el resultado presione = ")
do{
    numero = parseInt(prompt("Ingrese un numero"));
    if(numero/1===numero){
        console.log("Es un numero");
        console.log(numero);
    }
    else{
        numero="=";
    }
}while(numero!="=");