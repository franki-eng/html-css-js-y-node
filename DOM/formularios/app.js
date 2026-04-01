// ahora ya comenzamos con la parte de los formularios, una parte muy inetesante, la cual nos va a ayudar
// mucho1

// primero debemos de tener en cuanta de que el comportamiento del boton submit, ya que este lo que hace es refrescar
// la pagina, y se pierden todos los datos. pero si se envian

const form = document.getElementById("myForm");
// ahora voy a crear un evento para ello
form.addEventListener("submit",(event) =>{
    event.preventDefault();
/*     elements, trabaja de la siguiente manera, esta se usa para recorrer entre elementos interactivos dentro de los forms
    solo elementos de formularios, nada de p, divs, etc. cuando colocamos ["name"]; este va a buscar los elementos interactivos
    dentro del form el name que tenga adrento de el el valor "name", el name es un atributo de esos elementos, ese se usa para poder
    ubicar los elementos */
    const name = form.elements["name"].value;
    // cuando coloco name, este me saldra todo el input, pero si deseo saber el valor, osea que es lo que hay adentro
    // del input, de id name, debo de usar value-
    console.log(name);
})