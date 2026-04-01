// crea un red social con una base de datos que valide si el usuario es  tiene una contraseña correcta
// si la contraseña o usuario es incorrecto no debe mostrar nada, si es correcto debera mostrar un Timeline

let baseUsuarios = [
    {
        username: "Cesar",
        contraseña: "123456",
    },
    {
        username: "Pedro",
        contraseña: "pedro123",
    },
    {
        username: "Frank",
        contraseña: "ayeda123456",
    },
];

let userTimeLine = [
    {
        username: "Ñawi",
        timeline: "Hoy te toca sobrino",
    },
    {
        username: "Pool",
        timeline: "Vamos a la loza",
    },
    {
        username: "Chavela",
        timeline: "Te sobo pie",
    },
];
console.log("Facebook");
let usuario = prompt("Username:  ").trim();
let usuarioContraseña = prompt("Contraseña:  ").trim();

let usuarioEncontrado = baseUsuarios.find(element => element.username === usuario);
if (usuarioEncontrado){
    if(usuarioEncontrado.contraseña === usuarioContraseña){
        console.log("Bienvenido "+usuarioEncontrado.username);
        userTimeLine.forEach(current => {
            console.log(current.username+" Dice: ");
            console.log(current.timeline);
            console.log(" ");
        });
    }
    else{
        console.log("Contraseña invalida")
    }
}
else {
    console.log("Username invalido");
}
