/* aca solo se crea los objetos, estas variables solo guardan
la direccion del objeto mas no sus valores */
let a = {};
let b = a;
/* cuando ahcemos esto, estamos accediendo al obejto y  eodificandolo,
y como estan igualados las varibles, al final se modificaran
en los 2 */
b.prop = 1;
console.log(a,b);

let c = {prop: 1};

function suma(n){
    n.prop++;
}
suma (c);
console.log(c);