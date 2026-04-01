/* hay algunas formas de modificar los estilos en el html con js 
uno de ellos es usando el style*/
const titulo2 = document.querySelector("menu");
titulo2.style.backgroundColor="red";
// de esta forma si estamos modificando los estilos, pero no estamos cambiando nada dentro de una etiqueta
// style de CSS, sino estamos agregnado un style en la linea de codigo en el html. por ender
// lo estilos anteriores que habian, no haran nada, debido a que este estaria sobre escribiendo ellos.

/* algo curioso seria usar className, esta actua de la siguiente manera, esta agrega una nueva clase, ya existente,
si no existe una clase existente, se cambiara la clase por la nueva clase ingresada, por ejemplo, en el documento html
en la etiqueta de style hay una clase llamdad main-menu , este no existe en el html, usando  */

titulo2.className = "main-menu";

// la antigua clase llamada "menu", se estaria cambiando a "main-menu"
// en mi caso yo tengo el main-menu con unos estilos ya dados y por ende este se cambiara ,debido a que se cambio de
// nombre de clase

/* aparte de esas 2 formas de añadir estilos, hay uno que es mas faciltible de usar 
este es el "classList", este mismo posea 4 metodos, los cuales son muy faciles de usar
estos son 
.add que este añade una clase nueva
.remove esta elimina o remueve una clase
.replace remplaza una clase por otra
.length devuelve el numero de clases de esta
.toggle  este funciona como un if, debido a que si la clase que deseas ingresar, existe, esta clase se eliminara y 
si la clase no existe esta se añadera, cuando digo existe, es por que existe dentro del elemento, mas no a nivel global

.contains, este funciona igual a un if, debido a que si la clase existe, nos devolvera un true y si no existe nos da un false*/

console.log("Usando classList");
const menu = document.querySelector("menu");
/* ahora agrego un evento al boton, ya que quiero que cuando de click al boton este haga invisible a todo el menu */

const boton = document.querySelector("button");
boton.addEventListener("click", () =>{
    /*ahora que estoy agregando un evento, debo de agregar una clase cada que se de click, osea si doy click, se añade
    la clase y su vuelvo a dar click, este se eliminara, debido al toggle*/
    menu.classList.toggle("invisible");
    /* invisible es una clase que hace invisible al menu, este ya esta en el html */
});