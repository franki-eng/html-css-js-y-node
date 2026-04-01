/* en esta parte aprenderemos a como isnertar o añadior mas elemntos al html, en el caso mediante String
hay 2 formas de añadir elementos mediante el html String y CreateElements

dentro de html String, hay 2 formas de hacerlos
una es mas facil y la otra mas compleja */

const container = document.getElementById("contentArea");

/* 1.1 innerHTML   el de añade un elemento html, pero si dentro del elemento donde deseas añadirlo, ya tiene un elemento aparte
el innerHTML loq eu hara es que reemplazara el elemento existente 
ejemplo */
container.innerHTML="<P>Este es una nuevo parrafor</P>";

/* 1.2 insertAdjacentHTML este hace lo mismmo que el oto pero en ves de cambiarlo, este agrega una nuevo y ademas, podemos
pasar una referenciad de donde deseaemos que se iserte, al final, al inicio, en el medio etc */

container.insertAdjacentHTML("beforeend", "<p>Este es otro parrafo</p>");
/* debemos de saber tambien las posiciones de donde queres que se inserte el elemento */

/* ejemplo de todas las posiciones */
/*  element.insertAdjacentHTML(position, htmlString);
        "beforebegin": Antes del propio element.
        "afterbegin": Dentro de element, antes de su primer hijo.
        "beforeend": Dentro de element, después de su último hijo.
        "afterend": Después del propio element.
*/

/* podemos hacer tambien que usando el innerHTML no se cambie por el nuevo elemento, si no que se añada debajo;
usando el  += */

const listArea = document.getElementById("listArea");
listArea.innerHTML += "item 5";
/* esta forma de insertar, esta bien, pero no es la mejor debido a que cda que se añade un nuevo valor esta recargar todos los elementos
y esto esta del todo bien,debido a que si tenemos una gran cantidad de elementos estos se recargarian constantemente, o 
cada que añado elementos nuevos, por enede la mejor forma seria usando  insertAdjacentHTML */

listArea.insertAdjacentHTML("beforeend", "<li>item 6</li>");


