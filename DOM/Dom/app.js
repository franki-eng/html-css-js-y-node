/* para poder modificar o agregar o hacer cualquier cosa con el DOMException, debemos de poner 
"document", el document se refiere al DOMException, osea una copia ya renderizada del documento html,
para poder seleccionar una parter del documento, hay varias formas de hacerlo

id
1 document.getElementById("app-title")  dentro de este hay varias formas mas, como por id, clase,etiqueta o atributo
clases
1.1 document.getElementByClassName("menu-items");
etiquetas o tipos
1.2 document.getElementoByTagName("p");




2 document.querySelector("#app-title") en este mismo tambien hay varias formas, como id, clases, etiquetas, pero si son
etiquetas, este mismo no te regresa todas las etiquetas del tipo dado si no la primero de ellas */

document.querySelectorAll(".menu-items");