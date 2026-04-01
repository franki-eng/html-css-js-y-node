// las clases son muy parecidas a las funciones constructoras, mira las cojas como si fueran un molde para
// todos los obejtos, las clases son mas faciles en sintaxis, a diferencia de las funciones constructoras, que esta crean los metodos
// cada uno para cada objeto, en cambio con las clases estas se crean en el prototipo y estas se comparten entre si 
// todos ellos usan el mismo metodo
class Persona {
    constructor(nombre, edad){
        this.nombre= nombre;
        this.edad= edad;
    }
    saludar(){
        console.log(`Hola mi nombre es ${this.nombre} y mi edad es de ${this.edad}`)
    }
}
const persona1 = new Persona("frank", 18);
persona1.saludar();
console.log(persona1);