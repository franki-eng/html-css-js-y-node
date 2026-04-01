function Punto(x, y) {
    this.x = x;
    this.y = y;
    this.dibujar = function(){
        console.log("Dibujando ...");
    }
}

/* aca estamos creando una nueva propiedad a este obejto de tipo Punto */
let punto = {z: 7 }
/* call y apply funcionan igual, la cosa es que estos invocan a la funcion acordada y crean un this
y como en este ejemplos se crea una nueva propiedad que es pasada por "punto" */
Punto.call(punto, 1 , 2);
/* lo mismo que call pero los parametros se le pasa como array */
Punto.apply(punto, [1 , 2]);

console.log(punto);

/* function Personas(nombre, apellido){
    this.nombre= nombre;
    this.apellido = apellido;
    this.name = function(name){
        this.nombre=name;
    }
    this.metodo= function(){
        return this.nombre;
    }
}
let user = new Personas("frank", "De la cruz Linarez");
user.metodo();
let user1 = new Personas("frank", "De la cruz Linarez");
user1.metodo();
user1.name("ñawi");
user1.metodo();
console.log(user1.metodo()); */


/* const Point = new Function("x", "y", `this.x = x;
this.y = y;
this.dibujar = function(){
    console.log("Dibujando ...");
}`);

const p = new Point(1,2);
console.log(p); */