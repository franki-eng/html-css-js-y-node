/* personaje */
let nombre="frank";
let lugar="vida real";
let edad=17;

let personaje = {
    nombre: "frank",
    lugar:"vida real",
    edad:17,
}

/* para mostrar todo el objeto */
console.log(personaje); 
/* para mostrar una propiedad en especifico */
console.log(personaje.nombre); 
console.log(personaje["lugar"]);

/* este se usa si sabes el nombre de la propiedad */
/* para cambiar el valor de una propiedad */
personaje.edad=13;

let item="edad";
/* es lo mismo que  personaje.edad=13; */
personaje[item]=16;

/* como eliminar una propiedad de un objeto */
delete personaje.lugar;
console.log(personaje);