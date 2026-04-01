/* en esta parte nos toca eliminar los elementos o mejor dicho como remover
hay formas de hacerlo pero en este caso lo hare con 2 formas
 usnado 
.remove() es la forma mas directa de remover, solo ponemos el nombre del elemento y .remove() y ya se removera
.removeChild() esta formas es mas especifico, en el cual podemos jugar con los elemento a eliminar, osea que podemos escoger
y variar la seleccion de elementos a eliminar 
 */

// un ejemplo claro de esto seria usando remove()
/* const elementItem = document.querySelector("li");
elementItem.remove(); */  // en esta parte estoy removiendo el emento que yo seleccione, debido al querySelector me trae
// 

// ahora usando removeChild()

const newELementItem = document.getElementById("listArea");
/* newELementItem.removeChild(newELementItem.firstElementChild) */;
newELementItem.removeChild(newELementItem.children[1]); 

/* Otras propiedades con removeChild() */

/*     firstElementChild: 
    Selecciona el primer hijo de tipo elemento

    lastElementChild: 
    Selecciona el último hijo de tipo elemento

    childNodes[index]:
    Selecciona el hijo específico por su índice,
    este es mas complejo de lo que parece, debido a que este tambien
    toma en cuenta textos ect, mejor usa  children, este solo contara
    los nodos

    querySelector: 
    También se puede usar con removeChild() para seleccionar y eliminar 
    un elemento específico */

    
