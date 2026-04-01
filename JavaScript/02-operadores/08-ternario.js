// expresion ?  "si es true" : "si es falso"
let edad=19;
/* el funcionamiento de ? es igual al de if, pero en una misma linea de codigo
y los  :  significa que separa 2 soluciones */
let acceso =edad >17 ? "permitir ingreso": "no puede ingresar";
console.log(acceso);
/* es lo mismo que el de arriba pero usando if() */
if(edad>=18){
    console.log("permitir ingreso");
}
else{
    console.log("no puede ingresar")
}