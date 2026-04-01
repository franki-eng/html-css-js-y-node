// en essta parte profundisaremos mas en los eventos, algunos tipos y como remover eventos

// primero ubicamos un punto de trabajao en este caso container
const container = document.querySelector(".container");



// ahora hare lo que hace hoover, pero con js
// primero creo un evento para cambiar el color y luego otro evento donde devolver
// el color inicial

container.addEventListener("mouseover",()=>{
    container.style.backgroundColor="blue";
});

container.addEventListener("mouseout", () => {
    container.style.backgroundColor="red";
});

// ahora quiero que cada vez que de al boton aparezca una alerta
const button = document.querySelector("#btn");
// tambien puedo pasar una funcion anonima como parametro al addEventListener
const clickButton = () =>{
    alert("clicked Button");
    button.removeEventListener("click", clickButton);
}
button.addEventListener("click", clickButton);
// ahora vamos a remover ese evento
// aca le estamos enviando 2 parametros, de los cuales 1 es el tipo de evento que hace o mejor 
// dicho el evento a retirar y el otro es que callback o que funcion va a retirar

// esta es una forma usando setTimeout
/* setTimeout(()=>{
    button.removeEventListener("click", clickButton);
}, 2000); */