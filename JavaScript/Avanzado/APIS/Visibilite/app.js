// esto se ejecuta cuando cambiamos de pagina o mejor dicho cuando no estamos en la pagina, un ejemplo es cuando hay videos donde salimos de la pagina y el video se pausa

document.addEventListener('visibilitychange', () => {
    console.log(document.visibilityState);
});