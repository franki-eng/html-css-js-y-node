// ahora vamos a trabajar acerca de la delegacion de los eventos, una manera clara de verlo es como
// algo que se encargara de delegar el evento conforme suceda, osea a quien sucede

// en este caso, quiero agregar agregar un evento que para cada ves que de click en un li, cambie de color, o mejor
// dicho se le agregue un clase, la cual tiene ese conportamiento


// 1era forma y es la mas engorrosa, ya que estaria generando mucho consumo de memoria,ya que estaria dando es clase
// a cada uno de los li
/*
const listItem = document.querySelectorAll("li");

listItem.forEach((item) => {
    item.addEventListener("click", (event)=>{
        event.target.classList.toggle("highlight");
    })
});

*/

// 2da forma de hacerlo, es usando una delagacion de eventos, ya que este se encargaria de darle el evento a quien este
// interactuadno en el momento

const list = document.querySelector("ul");

list.addEventListener("click",(event) =>{
/*  closest te devuelve el elemento mas cercanos a un elemento dado, en mi caso es un li,
    con respecta a nuestro caso, osea si el event.target es un boton, el closest viajara sobre sus antepasados
    para encontrar el li, osea este se comporta igual que la etapa bubbling, en mi caso yo di click en un li, y yo le pido
    que busque un li mas cercano, pero si el elemento selccionado donde empezara a buscar es igual al elemento a buscar
    este se devolvera a si mismo */
    const li = event.target.closest("li");
    if(li){
/*      classList es facil de entender, ya que cuando colocamos esta nos da el acceso a la lista de clases que posee el
        elemento selecciona, entrando ahi podemos modificar todas sus clases, añadir, eleminar etc */
        li.classList.toggle("highlight");
    }
});
