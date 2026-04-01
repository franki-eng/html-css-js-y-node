
function crearUsuario (name, email) {
    return {
        email,
        name,
        activo: true,
        recuperarClave: function(){
            console.log("recuperando clave ...");
        },
    }
}

let user = crearUsuario("frank", "yara@gamil.com")
let user2 = crearUsuario("ñawi", "ñawi@gamil.com")

console.log(user, user2);

