function Usuario(nombre){
    this.nombre =nombre;
}
/* me duvuelve el nombre de la funcion */
console.log(Usuario.name);
/* aca te da el nuemero de parametros que tiene la function */
console.log(Usuario.length);

const U = Usuario;
let user = new U("frank");
console.log(user);

function of(Fn, arg){
    return new Fn(arg);
}

let user1= of(Usuario, "ñawi");
console.log(user1);

function returned(){
    let yara = 0;
    return function(){
        console.log("hola mundo");
        console.log("1");
        
    }
}
let saludo = returned();
saludo();
