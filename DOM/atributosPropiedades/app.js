const inputModified = document.querySelector("#input-id");
console.log(inputModified);
/* el dir es para poder ver todos los metodos y propiedades que estan activos y los inactivos */
console.dir(inputModified);

// cambiando una propiedad en JS que se mire en el html,
inputModified.value;  // con esto veo el valor del input, todos los atributos en el html, los puedo ver en js,
//  solo uisando el "."
console.log(inputModified.value);
// cambie el valor al vacio y ademas modificare el placeholder
inputModified.value="";
inputModified.placeholder="Nombre";
/* pero algo a tener en cuenta es que estos cambios solo se veran afectados en el DOM mas no en el html,
osea que solo seran visibles mediante la pantalla final, no dentro del codigo */