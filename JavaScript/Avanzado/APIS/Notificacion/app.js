// en esta parte vamos a usar apis
const notificarBtn = document.querySelector("#notificar");
const verNotificacion = document.querySelector("#verNotificacion");

notificarBtn.addEventListener('click', () => {
    // esto es una api, la cual nos pregunta si deseamos recibir notificaciones, la cual nos retorna una promesa y como tal debe podemos usar then
    Notification
        .requestPermission()
        .then(resolve => {
            console.log(`El resultado es ${resolve}`);
        });
})

verNotificacion.addEventListener('click', () => {
    if(Notification.permission === 'granted'){
        const newNotification = new Notification('Esta es la notficacion',{
            // icon: podemos agregar una imagen,
            body: "messi",
        });
        newNotification.onclick = function () {
            window.open('https://www.google.com.pe/');
        }
    }
    else{
        console.log("error");
    }
});