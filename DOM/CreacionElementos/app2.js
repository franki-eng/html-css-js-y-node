/* en esta parte vamos a ver como crear elementos con createElements */
// primero debemos de crear una variable para almacenar el elemento que insertaremos
// aca debo de poner que tipo de elemento voy a crear
const newParrafo = document.createElement("p");
// aqui estoy añadiendo el texto al elemento recien creado
newParrafo.textContent = "Este es un nuevo parrafo creado con createELement";
// ahora voy a buscar el lugar donde deseo colocar el elemento creado
const contentArea = document.getElementById("contentArea");
// ahora voy a insertar el elemento
contentArea.append(newParrafo);

const newLista = document.createElement("li");
newLista.textContent="item 5";

const listArea = document.getElementById("listArea");
listArea.append(newLista);
/* el append coloca el elemento como ultimo hijo */
/* existen 3 formas mas de agreagar elementos mediante create */
// prepend este es agrega el elemento como primer hijo
// before con este el elemento es agreagado antes de elementos seleccionado osea como hermano del padre
// after este ocurre lo mismo que el before, pero en vez de ser adelante, es ultimo, osea como hermano contiguo

listArea.prepend(newLista);
listArea.before(newLista);
listArea.after(newLista);