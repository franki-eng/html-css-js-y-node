const parent = document.getElementById("parent");
console.log("este es el elemento padre:");
console.log(parent);

/* ingresando poco a poco a su hijo interno */
const children = parent.children;
console.log("este es el hijo");
console.log(children);

// para el prier elemento hijo
const firstChild = parent.firstElementChild;
console.log("Primer Elementon hijo");
console.log(firstChild);

// para el ultimo elemento hijo
const lastChild = parent.lastElementChild;
console.log("Ultimo elemeno hijo");
console.log(lastChild);

// para el hermano del padre, osea el tio de los hijos
const previousSibling = parent.previousElementSibling;
console.log("Para el hermano mayor del padre");
console.log(previousSibling);

// para el hermano continuo de este mismo
const nextSibling = parent.nextElementSibling;
console.log("Para el hermano menor del padre");
console.log(nextSibling);



// AHORA COMO NAVEGAR DESDE LOS HIJOS HASTA LOS PADRES
console.log("");
console.log("AHORA COMO NAVEGAR DESDE LOS HIJOS HASTA LOS PADRES");
// aca estoy seleccionando al primer hijo que sea un "li"
const children2 = document.querySelector("li");
console.log(children2);

// aca estoy seleccionando al padre del elemento anteriormente ubicado, en esta parte seria el eleemnto padre
const parent2 = children2.parentNode;
console.log(parent2);

// aca estoy buscando al nodo padre
const grandParent = children2.parentElement;
console.log(grandParent);
// y cac estoy buscando al bis abuelo, osea al osea el padre del padre y tengo que especificar cual seria ese elemento
const grandGrandParent = children2.closest("menu"); // este ulitmo es el mas utilizado
console.log(grandGrandParent);
