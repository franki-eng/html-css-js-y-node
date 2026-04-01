// creando un constructor
function Personas (nombre, apellido, edad){
    this.nombre=nombre;
    this.apellido = apellido;
    this.edad = edad;
}

let persona = new Personas("frank", "De la cruz", 18);
console.log(persona);

let persona2 = new Personas("ñawi","De la cruz", 27);
console.log(persona2);

// si deseo añadir una propiedad mas al constructor
// lo debo de hacer mediante el prototipo
Personas.prototype.genero= "Masculino";
console.log(persona);

/* per si deseo agregar una propiedad solo a una instacia del constructor osea a solo un objeto
lo hago medainte esto */
persona.nacionalidad= "Peruano";

/* si deseo agregar un metodo a la funcion constructora lo hago asi */ 
/* para prototype se debe de usar las funciones normales, no las arrow function */
Personas.prototype.saludar= function(){
    console.log(`Mi nombre es ${this.nombre} ${this.apellido}`);
};
// comprobando si funcion la funcion
persona.saludar();
persona2.saludar();

