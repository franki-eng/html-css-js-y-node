/* si definimos una constante con unos objetos como valores,
si podemos quitar o añadir objetos, pero no podemos modificar
el valor total de la contante */
const user = {id:1};

user.name = "frank";
user.guardar= function(){
    console.log("Guardando", user.name);
}

user.guardar();
delete user.name;
delete user.guardar;
console.log(user);

/* con el Object.freeze, podemos hacer que una costante con obejtos,
no se pueda añadir ni eliminar NamedNodeMap, mucho menos cambiar 
los valores ya dados. */
/* const user1 = Object.freeze({id:1}); */
/* con Object.seal, podemos hacer que no se puesa añadir ni eliminar nada 
pero si cambiar los obejtos existentes. */
const user1 = Object.seal({id:1});
user1.name= "Frank";
user1.id=3;
console.log(user1);