/* en esta ocasion vamos a clonar y tambine vamos a reemplazar algunos elementos del html
para clonar se debe de uar el metodo  .cloneNode(true); el true que esta adentro es muy importante
, este funciona de la siguiente manera, del lador izquierdo va el elemento que vamos a clonar ejmplo
element.cloneNode(true);

y para reemplazar vamos a usar el metodo  .replaceWith(elementClone);, funciona de la siguiente manera
de la derecha va el elemento donde se quiere reemplazar y en la izquierda va el elemento por el cual vas a reemplazar
ejemplo
oldElement.replaceWith(newElement); */

// -----clonacion
// primero para clonar debemos de seleccionar un elemento en html o sino una direccion de donde queremos trabajar
// aca le estoy entrando al id de contentArea y dentro de el selccionar al primer elemento p
/* const contentArea = document.querySelector("#contentArea");
const oldElementP = document.querySelector("p");
console.log(oldElementP); */

// podemos hacerlo de esa manera, pero podemos ahorrar codigo y simplificarlo
/* podemos usar el " " osea usando el espacio, como en el CSS, o tambien el querySelector
de hermano contiguo en este caso se usa como hijo directo del tipo selccionado por
> */
const oldElement = document.querySelector("#contentArea > p");
console.log(oldElement);
// aca guardamos el clon en una variable
const newElement = oldElement.cloneNode(true);
// ahora lop inyectamos
const contentArea = document.querySelector("#contentArea");
contentArea.append(newElement);

// ahora podemos cambiar el contenido del texto
newElement.textContent = "este es un clon del anterior Elemento de tipo P";


// --- ahora vamos con el remplazo
// aca debo de seleccionar el 3er elemento en la lista de "li"
// hay 2 formas practica y potentes y por ultimo estaria la forma mas simple y de menos level
// 1era
const oldItem = document.querySelector("#listArea").children[2];
// 2da
// const oldItem = document.querySelectXor("#listArea li")[2];
// la mas larga y demorada
// const listArea = document.querySelectXor("#listArea");
// const oldItem = listArea.children[2];

// cualquiera de las 3 formas es valida
oldElement.replaceWith(oldItem);
oldItem.textContent = "este es un li reemplazado usando replaceWith";
