// en esta parte profundizaremos aun mas la parte de eventos y como se comportan, admeas de algunos
// metodos y cosas curiosas

const button = document.querySelector("button");
const container = document.querySelector(".container");

// debemos de saber que los eventos, regresan objetovos

const mencionar = (event)=>{
/*     cuando le doy click, este viene hacia la funcion llamada "mencionar", esta funcion recibe como parametro event,
    aunque en la inicializacion de la funcion no le este pasando ningun argumento, el navegar lo hace de manera automatica
    fuera de eso, debes de entender que target, es el objetivo y por ende cuando digo event.target, me refiero al objeto del evento
    y que este entre al target, osea el objetivo o desde donde se hizo el evento, en este caso el button, y lo mismo pasa
    con lo demas, doy .id, ingresando al id del target, y tambien con textContent */
    console.log(event.target.style);   
    console.log(event.target.id);   
    console.log(event.target.textContent);
    if(container.style.display === "none"){
        
        container.style.display= "block";
    }else{
        container.style.display= "none";
    }
    console.log(event);

}

button.addEventListener("click", mencionar);